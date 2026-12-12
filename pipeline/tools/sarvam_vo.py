"""Voice every sentence of script/narration.json with the owner's Sarvam AI cloned voice.

Runs where api.sarvam.ai is reachable (the GitHub Action .github/workflows/sarvam-voice.yml,
or the owner's own computer). Needs SARVAM_API_KEY in the environment; never hard-code it.

Writes work/vo/s####_<hash>.wav (24 kHz mono WAV) with exactly the names voice.py looks for,
so afterwards `VOICE=<voice id> python voice.py` builds work/voice.wav + work/timeline.json
from these files without calling Kokoro.

Usage: python sarvam_vo.py <project dir containing script/narration.json>
Env:   SARVAM_API_KEY (required), SARVAM_VOICE (default: owner's voice),
       SARVAM_PACE (default 1.1), SARVAM_LANG (default en-IN)
"""
import base64, hashlib, io, json, os, sys, time
import requests, soundfile as sf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice import normalize  # same text normalisation as the Kokoro path

VOICE = os.environ.get("SARVAM_VOICE", "svc-f196aeee-d970-4c31-9628-ff0c2fe591f2")
PACE = os.environ.get("SARVAM_PACE", "1.1")
LANG = os.environ.get("SARVAM_LANG", "en-IN")
URL = "https://api.sarvam.ai/voices/clone"


def say_one(text, key, pace=None):
    for attempt in range(5):
        r = requests.post(URL, headers={"api-subscription-key": key},
                          files={"voice_id": (None, VOICE), "text": (None, text),
                                 "language_code": (None, LANG), "pace": (None, str(pace or PACE)),
                                 "output_audio_codec": (None, "wav"),
                                 "speech_sample_rate": (None, "24000")},
                          timeout=120)
        if r.status_code == 200:
            return base64.b64decode(r.json()["audio_b64"])
        if r.status_code in (429, 500, 502, 503, 504):
            time.sleep(3 * (attempt + 1)); continue
        raise SystemExit(f"Sarvam error {r.status_code}: {r.text[:300]}")
    raise SystemExit("Sarvam kept failing after 5 tries")


def main():
    from direct import parse, assemble, MOODS, STRESS, clean
    root = os.path.abspath(sys.argv[1])
    key = os.environ.get("SARVAM_API_KEY")
    if not key:
        raise SystemExit("SARVAM_API_KEY is not set (add it as a repo secret)")
    speed = PACE  # voice.py hashes Sarvam clips with SARVAM_PACE; keep the defaults in step
    script = json.load(open(f"{root}/script/narration.json"))
    os.makedirs(f"{root}/work/vo/ph", exist_ok=True)
    i, made, chars = 0, 0, 0
    for sec in script["sections"]:
        for para in sec["paras"]:
            for text in para:
                say = normalize(clean(text))  # same hash key as voice.py
                h = hashlib.md5(f"{VOICE}{speed}{say}".encode()).hexdigest()[:10]
                fn = f"{root}/work/vo/s{i:04d}_{h}.wav"
                if not os.path.exists(fn):
                    mood, phrases = parse(text)
                    mp, mg = MOODS[mood]
                    pieces = []
                    for words, stressed, pause in phrases:
                        sp, sg = STRESS[stressed]
                        p = round(float(PACE) * mp * sp, 2)
                        p = min(2.0, max(0.5, p))
                        spoken = normalize(words)
                        if pause > 0 and not spoken.rstrip()[-1:] in ",.?!:;":
                            spoken = spoken.rstrip() + ","  # unfinished thought: keep the voice up, not a full stop
                        ph = hashlib.md5(f"{VOICE}{p}{spoken}".encode()).hexdigest()[:12]
                        pf = f"{root}/work/vo/ph/{ph}.wav"
                        if not os.path.exists(pf):
                            a, sr = sf.read(io.BytesIO(say_one(spoken, key, p)), dtype="float32")
                            if a.ndim > 1:
                                a = a.mean(axis=1)
                            assert sr == 24000, f"expected 24 kHz, got {sr}"
                            sf.write(pf, a, sr); made += 1; chars += len(spoken)
                        a, _ = sf.read(pf, dtype="float32")
                        pieces.append((a, mg + sg, pause))
                    sf.write(fn, assemble(pieces), 24000)
                i += 1
                print(f"{i} sentences ({made} phrases generated, {chars} chars billed)", flush=True)
    print(f"DONE {i} sentences, {made} phrases generated, {chars} characters sent to Sarvam")


if __name__ == "__main__":
    main()
