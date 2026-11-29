"""Cut a vertical #shorts from a finished Lived It video.
usage: python3 make_short.py <project> <t_end_seconds> "<TOP TITLE>"
- 0..t_end of out/final.mp4 (cold open), blurred fill behind, video centred and cropped to fill 1080 width,
  yellow word-chunk captions (1-3 words) from work/timeline.json, end card for the last 3 s.
"""
import json, os, subprocess, sys, re
P, T_END, TITLE = sys.argv[1], float(sys.argv[2]), sys.argv[3]
TL = json.load(open(f'{P}/work/timeline.json'))['sentences']
END_CARD = 3.0
DUR = T_END + END_CARD


def ts(t):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f'{h}:{m:02d}:{s:05.2f}'


ev = []
for s in TL:
    if s['start'] >= T_END:
        break
    words = s['text'].split()
    chunks, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or re.search(r'[,.?!:]$', w):
            chunks.append(cur); cur = []
    if cur:
        chunks.append(cur)
    tot = sum(len(' '.join(c)) for c in chunks)
    t = s['start']
    for c in chunks:
        d = (s['end'] - s['start']) * len(' '.join(c)) / tot
        txt = ' '.join(c).upper().strip(',;:')
        ev.append(f"Dialogue: 0,{ts(t)},{ts(min(t + d, T_END))},Cap,,0,0,0,,{{\\fad(40,0)}}{txt}")
        t += d
ass = f"""[Script Info]
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Fredoka,108,&H001AE2FF,&H001AE2FF,&H00080B17,&H96000000,1,0,0,0,100,100,0,0,1,9,4,2,60,60,520,1
Style: Top,Anton,92,&H00FFFFFF,&H00FFFFFF,&H00080B17,&H96000000,0,0,0,0,100,100,1,0,1,8,4,8,50,50,170,1
Style: End,Anton,120,&H001AE2FF,&H001AE2FF,&H00080B17,&H96000000,0,0,0,0,100,100,1,0,1,10,5,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,{ts(0)},{ts(T_END)},Top,,0,0,0,,{TITLE}
""" + '\n'.join(ev) + f"\nDialogue: 0,{ts(T_END)},{ts(DUR)},End,,0,0,0,,{{\\fad(150,0)}}FULL LIFE\\NON THE CHANNEL\n"
os.makedirs(f'{P}/short', exist_ok=True)
open(f'{P}/short/caps.ass', 'w').write(ass)
fc = (f"[0:v]trim=0:{T_END},setpts=PTS-STARTPTS,split[a][b];"
      f"[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=24:3,eq=brightness=-0.18[bg];"
      f"[b]scale=-2:860,crop=1080:860[fg];[bg][fg]overlay=0:(H-h)/2-60,tpad=stop_mode=clone:stop_duration={END_CARD},"
      f"subtitles={P}/short/caps.ass:fontsdir=/root/.fonts[v];"
      f"[0:a]atrim=0:{T_END},asetpts=PTS-STARTPTS,afade=t=out:st={T_END - 0.6}:d=0.6,apad=pad_dur={END_CARD}[aud]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{P}/out/final.mp4', '-filter_complex', fc, '-map', '[v]', '-map', '[aud]',
                '-c:v', 'libx264', '-preset', 'veryfast', '-b:v', '4500k', '-maxrate', '6000k', '-bufsize', '9000k', '-pix_fmt', 'yuv420p', '-r', '30',
                '-c:a', 'aac', '-b:a', '160k', '-t', str(DUR), '-movflags', '+faststart', f'{P}/short/short.mp4'], check=True)
print('short', DUR, 's')
