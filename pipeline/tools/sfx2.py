"""Lay real sound effects on the picture's own events.

Events come from the edit itself, so sound and picture share one clock:
  work/sfx_events.json  [t, sound, class] registered by scenes_storage.mjs (cuts, tags, documents, comments, footage)
  work/mg_cues.json     SFX list registered by the Remotion money animations (mg/edit/src/scenes/cues.ts)
Sounds live in audio/sfx/<name>.wav (Mixkit, real recordings; manifest.json for the skill's starter library).
Each sound is placed so its loudest moment lands on the event (lead = time from file start to peak), peak-normalised
by class: A -12 dB, B -14.5, C -17.5, D -21. No more than one sound per 0.22 s (the higher class wins).
Writes work/sfx.wav and research/sfx_cues.json."""
import json, numpy as np, soundfile as sf

ROOT = '/home/claude/ce'; SR = 48000
LEVEL = {'A': -12.0, 'B': -14.5, 'C': -17.5, 'D': -21.0}
MAN = json.load(open(f'{ROOT}/audio/sfx/manifest.json'))
TL = json.load(open(f'{ROOT}/work/timeline.json'))
ev = [tuple(e) for e in json.load(open(f'{ROOT}/work/sfx_events.json'))]
mg = json.load(open(f'{ROOT}/work/mg_cues.json'))
ev += [tuple(e) for e in mg['SFX']]
ev.sort()

# thin: within 0.22 s keep the strongest class
rank = {'A': 0, 'B': 1, 'C': 2, 'D': 3}
kept = []
for e in ev:
    if kept and e[0] - kept[-1][0] < 0.22:
        if rank[e[2]] < rank[kept[-1][2]]: kept[-1] = e
        continue
    kept.append(e)

cache = {}
def load(name):
    if name not in cache:
        a, sr = sf.read(f'{ROOT}/audio/sfx/{name}.wav', dtype='float32', always_2d=True)
        if a.shape[1] == 1: a = np.repeat(a, 2, 1)
        assert sr == SR, name
        if name in MAN and MAN[name].get('lead') is not None:
            lead = float(MAN[name]['lead'])
        else:
            env = np.abs(a).max(1); lead = float(np.argmax(env)) / SR
        a = a[: int(SR * 2.5)]  # nothing long: no beds, no tails over the next line
        fade = min(len(a), int(SR * .25)); a[-fade:] *= np.linspace(1, 0, fade)[:, None]
        cache[name] = (a / (np.abs(a).max() + 1e-9), lead)
    return cache[name]

dur = TL['duration'] + 2
out = np.zeros((int(dur * SR) + SR * 4, 2), 'float32'); log = []
for t, name, cls in kept:
    a, lead = load(name)
    st = max(0, int((t - lead) * SR))
    out[st:st + len(a)] += a * 10 ** (LEVEL[cls] / 20)
    log.append({'t': round(t, 2), 'sound': name, 'class': cls})
sf.write(f'{ROOT}/work/sfx.wav', out[: int(dur * SR)], SR)
json.dump({'sources': 'Mixkit Sound Effects Free License (mixkit.co); see audio/sfx/manifest.json', 'cues': log}, open(f'{ROOT}/research/sfx_cues.json', 'w'), indent=0)
print('events', len(ev), 'placed', len(kept), 'peak dBFS', round(20 * np.log10(np.abs(out).max() + 1e-9), 1))
