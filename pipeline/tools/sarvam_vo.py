"""Voice every sentence of script/narration.json with the owner's Sarvam AI cloned voice.

Runs where api.sarvam.ai is reachable (the GitHub Action .github/workflows/sarvam-voice.yml,
or the owner's own computer). Needs SARVAM_API_KEY in the environment; never hard-code it.

Writes work/vo/s####_<hash>.wav (24 kHz mono WAV) with exactly the names voice.py looks for,
so afterwards `VOICE=<voice id> python voice.py` builds work/voice.wav + work/timeline.json
from these files without calling Kokoro.

Usage: python sarvam_vo.py <project dir containing script/narration.json>
Env:   SARVAM_API_KEY (required), SARVAM_VOICE (default: owner's voice),
       SARVAM_PACE (default 1.0), SARVAM_LANG (default en-IN)
"""
import base64, hashlib, io, json, os, sys, time
import requests, soundfile as sf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice import normalize  # same text normalisation as the Kokoro path

VOICE = os.environ.get("SARVAM_VOICE", "svc-f196aeee-d970-4c31-9628-ff0c2fe591f2")
PACE = os.environ.get("SARVAM_PACE", "1.0")
LANG = os.environ.get("SARVAM_LANG", "en-IN")
URL = "https://api.sarvam.ai/voices/clone"


def say_one(text, key):
    for attempt in range(5):
        r = requests.post(URL, headers={"api-subscription-key": key},
                          files={"voice_id": (None, VOICE), "text": (None, text),
                                 "language_code": (None, LANG), "pace": (None, PACE),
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
    root = os.path.abspath(sys.argv[1])
    key = os.environ.get("SARVAM_API_KEY")
    if not key:
        raise SystemExit("SARVAM_API_KEY is not set (add it as a repo secret)")
    speed = os.environ.get("SPEED", "1.12")  # voice.py hashes with SPEED; keep the default in step
    script = json.load(open(f"{root}/script/narration.json"))
    os.makedirs(f"{root}/work/vo", exist_ok=True)
    i, made, chars = 0, 0, 0
    for sec in script["sections"]:
        for para in sec["paras"]:
            for text in para:
                say = normalize(text)
                if len(say) > 1000:
                    raise SystemExit(f"sentence {i} is {len(say)} chars; Sarvam allows 1000. Split it.")
                h = hashlib.md5(f"{VOICE}{speed}{say}".encode()).hexdigest()[:10]
                fn = f"{root}/work/vo/s{i:04d}_{h}.wav"
                if not os.path.exists(fn):
                    a, sr = sf.read(io.BytesIO(say_one(say, key)), dtype="float32")
                    if a.ndim > 1:
                        a = a.mean(axis=1)
                    assert sr == 24000, f"expected 24 kHz, got {sr}"
                    sf.write(fn, a, sr)
                    made += 1; chars += len(say)
                i += 1
                print(f"\r{i} sentences ({made} new, {chars} chars billed)", end="", flush=True)
    print(f"\nDONE {i} sentences, {made} generated, {chars} characters sent to Sarvam")


if __name__ == "__main__":
    main()
