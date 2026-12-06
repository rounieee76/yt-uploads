"""Delivery direction for the Sarvam voice: pauses, stressed words, per-line mood.

Sarvam's cloned-voice API has no emotion, pitch or tag controls; only `pace`. So direction
is written into each script sentence with light markup and performed here:

  [slow] [fast] [soft] [punch] [calm]   one mood tag at the start of a sentence
  |      short beat  (0.18 s)           "Every single month, | 2.3 million members..."
  ||     long pause  (0.55 s); "..." and "…" count as ||   "the company keeps about || *$3*."
  *x*    stressed words: said slower and louder             "You *are* the system."

The text Sarvam reads and the captions are the same words with the markup removed.
Each sentence is voiced as phrases (split at | and || and around *stress*); the phrases are
joined with exactly the pause written, Sarvam's own random mid-phrase gaps are shortened,
and the result is one WAV per sentence, which voice.py then times and assembles.
"""
import re
import numpy as np

SR = 24000
BEAT, LONG, JOIN = 0.18, 0.55, 0.05      # seconds between phrases
MAX_INNER_GAP, KEEP_GAP = 0.30, 0.20      # Sarvam's own silences longer than this are cut to KEEP_GAP

MOODS = {  # pace multiplier, gain in dB
    None:    (1.00, 0.0),
    "slow":  (0.88, 0.0),
    "calm":  (0.94, -1.0),
    "soft":  (0.90, -3.0),
    "fast":  (1.10, 0.0),
    "punch": (0.97, 2.0),
}
STRESS = {"": (1.0, 0.0), "lean": (0.94, 1.5), "full": (0.88, 2.5)}  # pace, dB

MARK = re.compile(r"\[(slow|fast|soft|punch|calm)\]\s*")


def clean(text):
    """The words only: what captions show and what Sarvam reads."""
    t = MARK.sub("", text)
    t = re.sub(r"\[[a-z][a-z ]*\]\s*", "", t)  # ElevenLabs v4 audio tags
    t = t.replace("||", " ").replace("|", " ").replace("*", "")
    return re.sub(r"\s{2,}", " ", t).strip()


def parse(text):
    """-> mood, [(phrase, stress "" | "lean" | "full", pause_after_seconds), ...]"""
    m = MARK.match(text)
    mood = m.group(1) if m else None
    t = MARK.sub("", text).replace("…", "||").replace("...", "||")
    parts, out = re.split(r"(\|\||\|)", t), []
    for i in range(0, len(parts), 2):
        chunk = parts[i]
        gap = {"||": LONG, "|": BEAT}.get(parts[i + 1], JOIN) if i + 1 < len(parts) else 0.0
        bits = [b for b in re.split(r"(\*[^*]+\*)", chunk) if b.strip()]
        words = "".join(b.strip("*") for b in bits).strip()
        if not re.search(r"\w", words):          # a lone comma/period: glue to previous phrase
            if out:
                out[-1] = (out[-1][0] + words, out[-1][1], out[-1][2])
            continue
        # Splitting mid-line makes each piece sound like its own sentence (choppy), so a phrase
        # is never cut around a stressed word: a phrase that IS the stress (after a pause) gets
        # full stress; stress inside a phrase leans the whole phrase (a little slower and louder).
        real = [b for b in bits if b.startswith("*") or re.search(r"\w", b)]
        whole = len(real) == 1 and real[0].startswith("*")
        lean = not whole and any(b.startswith("*") for b in bits)
        out.append((words, "full" if whole else "lean" if lean else "", gap))
    return mood, out


def tighten(a, sr=SR):
    """Trim the ends and shorten any inner silence longer than MAX_INNER_GAP."""
    frame = int(0.02 * sr)
    n = len(a) // frame
    if n == 0:
        return a
    rms = np.sqrt((a[: n * frame].reshape(n, frame) ** 2).mean(axis=1) + 1e-12)
    loud = 20 * np.log10(rms) > -40
    if not loud.any():
        return a
    first, last = np.argmax(loud), n - 1 - np.argmax(loud[::-1])
    keep, run = [], []
    for k in range(first, last + 1):
        if loud[k]:
            if len(run) * 0.02 > MAX_INNER_GAP:
                run = run[: int(KEEP_GAP / 0.02)]
            keep += run + [k]; run = []
        else:
            run.append(k)
    seg = np.concatenate([a[k * frame:(k + 1) * frame] for k in keep])
    pad = np.zeros(int(0.03 * sr), dtype=seg.dtype)
    return np.concatenate([pad, seg, pad])


def fade(a, ms=8, sr=SR):
    n = min(len(a) // 2, int(ms / 1000 * sr))
    if n:
        r = np.linspace(0, 1, n, dtype=a.dtype)
        a[:n] *= r; a[-n:] *= r[::-1]
    return a


def assemble(pieces, sr=SR):
    """pieces: [(audio, gain_db, pause_after)] -> one sentence clip."""
    out = []
    for a, gain, pause in pieces:
        a = fade(tighten(a.astype("float32"), sr) * (10 ** (gain / 20)), sr=sr)
        out += [a, np.zeros(int(pause * sr), dtype="float32")]
    y = np.concatenate(out)
    peak = np.abs(y).max()
    return y / peak * 0.95 if peak > 0.99 else y
