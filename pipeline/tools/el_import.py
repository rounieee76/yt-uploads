"""Use ElevenLabs section takes (audio/el/<section id>.mp3) as the voiceover.

Each section file is kept whole (natural pacing). Sentence start/end times inside it are found from
silences: the N-1 boundaries are chosen among detected pauses by dynamic programming, closest to where
each sentence should fall by its share of characters. Writes work/voice.wav and work/timeline.json
in the same format as voice.py, so build.mjs re-times every scene.
"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from direct import clean

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 24000
GAP_SEC, STING_AFTER, LEAD = 1.10, {"open": 2.6}, 0.6


def load(fn):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", fn, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def load16(fn):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", fn, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def pauses(a, min_len=0.12):
    hop = int(SR * .01)
    rms = np.sqrt(np.convolve(a ** 2, np.ones(hop) / hop, mode="same")[::hop] + 1e-12)
    db = 20 * np.log10(rms / (rms.max() + 1e-9))
    quiet = db < -38
    out, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            if (j - i) * .01 >= min_len:
                out.append(((i + j) / 2 * .01, (j - i) * .01, i * .01, j * .01))
            i = j
        else:
            i += 1
    return out  # (mid, length, start, end) in seconds


def split(a, texts):
    dur = len(a) / SR
    ps = pauses(a)
    lead = ps[0][3] if ps and ps[0][2] < .05 else 0.0
    tail = ps[-1][2] if ps and ps[-1][3] > dur - .05 else dur
    cands = [p for p in ps if lead + .3 < p[0] < tail - .3]
    n = len(texts)
    if n == 1:
        return [(lead, tail)]
    w = np.array([len(t) for t in texts], float); cum = np.cumsum(w)[:-1] / w.sum()
    exp = lead + cum * (tail - lead)
    m = len(cands)
    if m < n - 1:
        raise SystemExit(f"only {m} pauses for {n} sentences")
    INF = 1e18
    # cost of using candidate j as boundary k: distance to expected, minus bonus for long pauses
    cost = lambda k, j: abs(cands[j][0] - exp[k]) - 8 * min(cands[j][1], .8)
    dp = np.full((n - 1, m), INF); bk = np.zeros((n - 1, m), int)
    for j in range(m):
        dp[0, j] = cost(0, j)
    for k in range(1, n - 1):
        best, bj = INF, -1
        for j in range(m):
            if j - 1 >= 0 and dp[k - 1, j - 1] < best:
                best, bj = dp[k - 1, j - 1], j - 1
            if bj >= 0:
                dp[k, j] = best + cost(k, j); bk[k, j] = bj
    j = int(np.argmin(dp[n - 2])); sel = [j]
    for k in range(n - 2, 0, -1):
        j = bk[k, j]; sel.append(j)
    sel = sel[::-1]
    spans, s = [], lead
    for j in sel:
        c = cands[j]; spans.append((s, c[2])); s = c[3]
    spans.append((s, tail))
    return spans


def main():
    script = json.load(open(f"{ROOT}/script/narration.json"))
    out, tl, t, i = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD, 0
    for sec in script["sections"]:
        a = load(f"{ROOT}/audio/el/{sec['id']}.mp3")
        texts, paras = [], []
        for pi, para in enumerate(sec["paras"]):
            for text in para:
                texts.append(text); paras.append(pi)
        try:
            from align_ps import align
            a16 = load16(f"{ROOT}/audio/el/{sec['id']}.mp3")
            spans = align(a16, [clean(x) for x in texts])
            how = "aligned"
        except Exception as e:
            spans = split(a, [clean(x) for x in texts]); how = f"pause-split ({e})"
        print(sec['id'], how)
        for (s0, s1), text, pi in zip(spans, texts, paras):
            tl.append({"i": i, "sec": sec["id"], "para": f"{sec['id']}.{pi}", "text": clean(text), "say": clean(text),
                       "start": round(t + s0, 3), "end": round(t + s1, 3)}); i += 1
        out.append(a); t += len(a) / SR
        g = GAP_SEC + STING_AFTER.get(sec["id"], 0)
        out.append(np.zeros(int(g * SR), np.float32)); t += g
        print(f"{sec['id']}: {len(a)/SR:.1f}s, {len(texts)} sentences")
    full = np.concatenate(out)
    sf.write(f"{ROOT}/work/voice.wav", full, SR)
    json.dump({"duration": round(len(full) / SR, 3), "sentences": tl}, open(f"{ROOT}/work/timeline.json", "w"), indent=1)
    words = sum(len(e["text"].split()) for e in tl)
    print(f"DONE {len(tl)} sentences, {words} words, {len(full)/SR/60:.2f} min, {words/(len(full)/SR/60):.0f} wpm")


if __name__ == "__main__":
    main()
