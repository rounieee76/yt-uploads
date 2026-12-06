"""Forced alignment with PocketSphinx: returns sentence start/end times for a section audio."""
import os, re, numpy as np
from pocketsphinx import Decoder
import pocketsphinx
from voice import normalize
MD = os.path.join(os.path.dirname(pocketsphinx.__file__), 'model', 'en-us')
DICT = set(l.split()[0].split('(')[0] for l in open(os.path.join(MD, 'cmudict-en-us.dict'), encoding='latin-1'))
SUB = {"somnigroup": "psalm nee group", "steinhoff": "stine hoff", "serta": "sir ta", "tempur": "temper", "pedic": "pa medic",
       "sleepy's": "sleepy", "mattresses": "mattresses", "firms": "firms", "stearns": "stearns", "dholakia": "dough lack ya"}

def words_of(text):
    t = normalize(text).lower().replace('-', ' ')
    t = re.sub(r"[^a-z' ]", " ", t)
    out = []
    for w in t.split():
        w = w.strip("'")
        if not w: continue
        if w in DICT: out.append(w)
        elif w in SUB: out += [x for x in SUB[w].split() if x in DICT]
        elif w.endswith("'s") and w[:-2] in DICT: out.append(w[:-2])
        else:
            out.append(None)  # unknown: skip
    return [w for w in out if w], out

def align(a16, sentences):
    """a16: float32 mono 16 kHz. sentences: list of clean texts. -> list of (start, end) seconds."""
    ws, counts = [], []
    for s in sentences:
        w, _ = words_of(s); ws += w; counts.append(len(w))
    d = Decoder(bestpath=False, hmm=os.path.join(MD, 'en-us'), dict=os.path.join(MD, 'cmudict-en-us.dict'), samprate=16000, loglevel='FATAL')
    d.set_align_text(" ".join(ws))
    pcm = (np.clip(a16, -1, 1) * 32767).astype(np.int16).tobytes()
    d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
    wt = [(g.word, g.start_frame / 100, g.end_frame / 100) for g in d.seg() if g.word not in ('<s>', '</s>', '<sil>', '[NOISE]')]
    if len(wt) != len(ws):
        raise RuntimeError(f"aligned {len(wt)} of {len(ws)} words")
    spans, k = [], 0
    for c in counts:
        spans.append((wt[k][1], wt[k + c - 1][2])); k += c
    return spans
