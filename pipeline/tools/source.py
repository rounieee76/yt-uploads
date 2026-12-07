"""Find and download real, reusable visuals and sounds, logging source + licence for every file.

  python3 source.py commons "<query>" [n]          list Wikimedia Commons photos (title, size, licence)
  python3 source.py commons-get "<File:Title>" <name>   download 1920px version -> hf/a/img/<name>.jpg
  python3 source.py mixkit-video <tag> [n]          list Mixkit stock clips on a tag page (free licence)
  python3 source.py mixkit-video-get <id> <name>    download 720p clip -> hf/a/vid/<name>.mp4
  python3 source.py mixkit-sfx <tag> [n]            list Mixkit sound effects on a tag page
  python3 source.py mixkit-sfx-get <id> <name>      download -> audio/sfx/<name>.mp3
  python3 source.py archive "<query>" [n]           list archive.org public-domain films (Prelinger etc.)
  python3 source.py archive-get <identifier> <name> [start] [dur]   cut a clip -> hf/a/vid/<name>.mp4

Every download is appended to research/assets.json {name, kind, source, url, licence, author}.
"""
import json, os, re, subprocess, sys, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {"User-Agent": "MoneyEncodeResearch/1.0 (https://github.com/rounieee76/yt-uploads) python-urllib"}
LOG = f"{ROOT}/research/assets.json"


def get(url, raw=False):
    import time, urllib.error
    for k in range(5):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
            return r if raw else r.decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            if e.code != 429 or k == 4: raise
            time.sleep(int(e.headers.get("Retry-After") or 0) or 5 * (k + 1))


def log(entry):
    os.makedirs(os.path.dirname(LOG), exist_ok=True)
    d = json.load(open(LOG)) if os.path.exists(LOG) else []
    d = [x for x in d if x["name"] != entry["name"]] + [entry]
    json.dump(d, open(LOG, "w"), indent=1)


def strip(h):
    return re.sub(r"<[^>]+>", "", h or "").strip()


def commons(q, n=12):
    u = ("https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&format=json"
         f"&gsrlimit={n}&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1920&gsrsearch={urllib.parse.quote(q)}")
    d = json.loads(get(u)).get("query", {}).get("pages", {})
    for p in sorted(d.values(), key=lambda p: p.get("index", 0)):
        ii = p["imageinfo"][0]; m = ii["extmetadata"]
        print(f'{ii["width"]}x{ii["height"]}  {m.get("LicenseShortName", {}).get("value", "?"):14}  {p["title"]}')


def commons_get(title, name):
    u = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata"
         f"&iiurlwidth=1920&titles={urllib.parse.quote(title)}")
    p = next(iter(json.loads(get(u))["query"]["pages"].values()))
    ii = p["imageinfo"][0]; m = ii["extmetadata"]
    lic = m.get("LicenseShortName", {}).get("value", "")
    if not re.search(r"CC0|Public domain|CC BY|PD|No restrictions", lic, re.I):
        sys.exit(f"licence not reusable: {lic}")
    os.makedirs(f"{ROOT}/hf/a/img", exist_ok=True)
    out = f"{ROOT}/hf/a/img/{name}.jpg"
    data = get(ii.get("thumburl") or ii["url"], raw=True)
    tmp = out + ".src"; open(tmp, "wb").write(data)
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", tmp, "-q:v", "3", out], check=True); os.remove(tmp)
    log({"name": name, "kind": "photo", "source": "Wikimedia Commons", "url": ii["descriptionurl"], "licence": lic,
         "author": strip(m.get("Artist", {}).get("value"))[:120], "title": title})
    print(out, lic, strip(m.get("Artist", {}).get("value"))[:60])


def mixkit_list(kind, tag, n=20):
    path = "free-stock-video" if kind == "video" else "free-sound-effects"
    h = get(f"https://mixkit.co/{path}/{tag}/")
    if kind == "video":
        items = re.findall(r'href="/free-stock-video/([a-z0-9-]+)-(\d+)/"', h)
    else:
        items = re.findall(r'href="/free-sound-effects/[a-z0-9-]+/"[^>]*>|data-audio-player-preview-url-value="https://assets\.mixkit\.co/active_storage/sfx/(\d+)/', h)
        titles = re.findall(r'class="item-grid-card__title">\s*([^<]+?)\s*<', h)
        ids = re.findall(r'active_storage/sfx/(\d+)/\d+-preview\.mp3', h)
        seen = []
        for i in ids:
            if i not in seen: seen.append(i)
        for i, t in list(zip(seen, titles))[:n]:
            print(i, t)
        return
    seen = []
    for slug, i in items:
        if i not in [s[1] for s in seen]: seen.append((slug, i))
    for slug, i in seen[:n]:
        print(i, slug)


def mixkit_video_get(i, name):
    os.makedirs(f"{ROOT}/hf/a/vid", exist_ok=True)
    out = f"{ROOT}/hf/a/vid/{name}.mp4"
    open(out, "wb").write(get(f"https://assets.mixkit.co/videos/{i}/{i}-720.mp4", raw=True))
    log({"name": name, "kind": "video", "source": "Mixkit", "url": f"https://mixkit.co/free-stock-video/{i}/",
         "licence": "Mixkit Stock Video Free License", "author": "Mixkit"})
    print(out)


def mixkit_sfx_get(i, name):
    os.makedirs(f"{ROOT}/audio/sfx", exist_ok=True)
    out = f"{ROOT}/audio/sfx/{name}.mp3"
    open(out, "wb").write(get(f"https://assets.mixkit.co/active_storage/sfx/{i}/{i}-preview.mp3", raw=True))
    log({"name": name, "kind": "sfx", "source": "Mixkit", "url": f"https://mixkit.co/free-sound-effects/ (id {i})",
         "licence": "Mixkit Sound Effects Free License", "author": "Mixkit"})
    print(out)


def archive(q, n=15):
    u = ("https://archive.org/advancedsearch.php?output=json&rows=%d&fl[]=identifier&fl[]=title&fl[]=year&fl[]=licenseurl"
         "&q=%s" % (n, urllib.parse.quote(f'({q}) AND mediatype:movies AND (collection:prelinger OR collection:fedflix OR licenseurl:*publicdomain*)')))
    for d in json.loads(get(u))["response"]["docs"]:
        print(d["identifier"], "|", d.get("year", ""), "|", d.get("title", "")[:80], "|", d.get("licenseurl", ""))


def archive_get(ident, name, start="0", dur="20"):
    meta = json.loads(get(f"https://archive.org/metadata/{ident}"))
    files = [f for f in meta["files"] if f["name"].lower().endswith((".mp4", ".mpeg4"))]
    files.sort(key=lambda f: int(f.get("size", 0)))
    f = files[len(files) // 2] if files else None
    if not f: sys.exit("no mp4")
    url = f"https://archive.org/download/{ident}/{urllib.parse.quote(f['name'])}"
    os.makedirs(f"{ROOT}/hf/a/vid", exist_ok=True)
    out = f"{ROOT}/hf/a/vid/{name}.mp4"
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-ss", start, "-t", dur, "-user_agent", UA["User-Agent"], "-i", url,
                    "-an", "-vf", "scale=1280:-2", "-c:v", "libx264", "-crf", "20", "-preset", "veryfast", out], check=True)
    md = meta.get("metadata", {})
    log({"name": name, "kind": "video", "source": "Internet Archive", "url": f"https://archive.org/details/{ident}",
         "licence": md.get("licenseurl", "Public domain (Prelinger/US Gov)"), "author": str(md.get("creator", ""))[:120],
         "title": str(md.get("title", ""))[:120]})
    print(out)


if __name__ == "__main__":
    a = sys.argv[1:]
    {"commons": lambda: commons(a[1], int(a[2]) if len(a) > 2 else 12),
     "commons-get": lambda: commons_get(a[1], a[2]),
     "mixkit-video": lambda: mixkit_list("video", a[1], int(a[2]) if len(a) > 2 else 20),
     "mixkit-video-get": lambda: mixkit_video_get(a[1], a[2]),
     "mixkit-sfx": lambda: mixkit_list("sfx", a[1], int(a[2]) if len(a) > 2 else 20),
     "mixkit-sfx-get": lambda: mixkit_sfx_get(a[1], a[2]),
     "archive": lambda: archive(a[1], int(a[2]) if len(a) > 2 else 15),
     "archive-get": lambda: archive_get(*a[1:]),
     }[a[0]]()
