"""Voice the script sentence by sentence with Kokoro and write timings.

Outputs:
  work/vo/s####.wav       one file per sentence (cached by text hash)
  work/voice.wav          full voiceover with pauses
  work/timeline.json      [{i, sec, para, text, start, end}] in seconds
"""
import json, re, hashlib, os, sys
import numpy as np, soundfile as sf
from num2words import num2words as _n2w

def num2words(*a, **k):
    return _n2w(*a, **k).replace(" and ", " ").replace(",", "")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = os.environ.get("VOICE", "am_michael")
SPEED = float(os.environ.get("SPEED", "1.12"))
SR = 24000
GAP_SENT, GAP_PARA, GAP_SEC = 0.30, 0.65, 1.10
STING_AFTER = {"open": 2.6}   # extra silence for the logo sting

def year(m):
    y = int(m.group(0))
    if 2000 <= y <= 2009:
        return num2words(y)
    return num2words(y, to="year")

from direct import clean  # strips delivery markup (| || *stress* [mood]) for captions

def decimal(m):
    """1.05 -> 'one point zero five' (digit by digit after the point)."""
    whole, frac = m.group(0).split(".")
    return num2words(int(whole)) + " point " + " ".join(num2words(int(d)) for d in frac)

def money(m):
    """$29.99 -> 'twenty-nine ninety-nine', $3 -> 'three dollars', $1.05 billion -> 'one point zero five billion dollars'."""
    whole = int(m.group(1).replace(",", "")); cents = m.group(2); scale = (m.group(3) or "").strip()
    if scale:
        n = decimal(re.match(r".*", f"{whole}.{cents}")) if cents else num2words(whole)
        return f"{n} {scale} dollars"
    if cents and len(cents) == 2 and cents != "00":
        if whole == 0:
            return f"{num2words(int(cents))} cents"
        return f"{num2words(whole)} {num2words(int(cents))}" if whole < 100 else f"{num2words(whole)} dollars and {num2words(int(cents))} cents"
    return f"{num2words(whole)} dollar" + ("" if whole == 1 else "s")

def normalize(t):
    t = t.replace("CDK", "C D K").replace("CARS Rule", "Cars Rule").replace("CEO", "C E O").replace("GM ", "G M ").replace("AutoNation", "Auto Nation").replace("pretax", "pre-tax")
    t = t.replace("U.S.", "U S").replace("FTC", "F T C").replace("IPO", "I P O")
    t = t.replace("SUVs", "S U Vs").replace("Take 5", "Take Five").replace("CoStar", "Co-Star")
    t = t.replace("Worldpac", "World Pac").replace("Carquest", "Car Quest").replace("AutoZone", "Auto Zone").replace("NAPA", "Napa").replace("S and P", "S and P")
    t = t.replace("…", ".").replace("—", ", ")
    t = re.sub(r"(\d)%", r"\1 percent", t)
    t = re.sub(r"\$(\d[\d,]*)(?:\.(\d+))?(\s+(?:million|billion|trillion))?", money, t)
    t = re.sub(r"\b\d+\.\d+\b", decimal, t)
    t = re.sub(r"\b(\d+)(st|nd|rd|th)\b", lambda m: num2words(int(m.group(1)), to="ordinal"), t)
    t = re.sub(r"\b(19|20)\d{2}\b", year, t)
    t = re.sub(r"\b\d{1,3}(,\d{3})+\b", lambda m: num2words(int(m.group(0).replace(",", ""))), t)
    t = re.sub(r"\b\d+\.\d+\b", lambda m: num2words(float(m.group(0))).replace(" zero", ""), t)
    t = re.sub(r"\b\d+\b", lambda m: num2words(int(m.group(0))), t)
    return t.replace("-", " ") if False else t

def main():
    sarvam = VOICE.startswith("svc-")  # owner's Sarvam AI cloned voice: clips come from sarvam_vo.py
    if not sarvam:
        from kokoro_onnx import Kokoro
        k = Kokoro(f"{ROOT}/models/kokoro-v1.0.onnx", f"{ROOT}/models/voices-v1.0.bin")
    spd = os.environ.get("SARVAM_PACE", "1.1") if sarvam else SPEED  # must match sarvam_vo.py
    script = json.load(open(f"{ROOT}/script/narration.json"))
    os.makedirs(f"{ROOT}/work/vo", exist_ok=True)
    out, tl, t, i = [], [], 0.0, 0
    for sec in script["sections"]:
        for pi, para in enumerate(sec["paras"]):
            for si, text in enumerate(para):
                say = normalize(clean(text))
                h = hashlib.md5(f"{VOICE}{spd}{say}".encode()).hexdigest()[:10]
                fn = f"{ROOT}/work/vo/s{i:04d}_{h}.wav"
                if not os.path.exists(fn) and sarvam:
                    raise SystemExit(f"missing Sarvam clip {fn}: run the sarvam-voice GitHub Action (or sarvam_vo.py) first")
                if not os.path.exists(fn):
                    a, sr = k.create(say, voice=VOICE, speed=SPEED, lang="en-us")
                    sf.write(fn, a, sr)
                a, sr = sf.read(fn, dtype="float32")
                # trim leading/trailing near-silence so gaps are controlled by us
                nz = np.where(np.abs(a) > 0.01)[0]
                if len(nz):
                    a = a[max(0, nz[0] - 240): nz[-1] + 1200]
                tl.append({"i": i, "sec": sec["id"], "para": f"{sec['id']}.{pi}", "text": clean(text), "say": say,
                           "start": round(t, 3), "end": round(t + len(a) / SR, 3)})
                out.append(a); t += len(a) / SR
                last_s = si == len(para) - 1
                last_p = pi == len(sec["paras"]) - 1
                gap = GAP_SEC if (last_s and last_p) else GAP_PARA if last_s else GAP_SENT
                if last_s and last_p:
                    gap += STING_AFTER.get(sec["id"], 0)
                out.append(np.zeros(int(gap * SR), dtype="float32")); t += gap
                i += 1
                print(f"\r{i} sentences, {t/60:.2f} min", end="", flush=True)
    full = np.concatenate([np.zeros(int(0.6 * SR), dtype="float32")] + out)
    for e in tl:
        e["start"] = round(e["start"] + 0.6, 3); e["end"] = round(e["end"] + 0.6, 3)
    sf.write(f"{ROOT}/work/voice.wav", full, SR)
    json.dump({"duration": round(len(full) / SR, 3), "sentences": tl}, open(f"{ROOT}/work/timeline.json", "w"), indent=1)
    words = sum(len(e["text"].split()) for e in tl)
    print(f"\nDONE {len(tl)} sentences, {words} words, {len(full)/SR/60:.2f} min, {words/(len(full)/SR/60):.0f} wpm")

if __name__ == "__main__":
    main()
