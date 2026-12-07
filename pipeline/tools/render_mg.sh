#!/usr/bin/env bash
# Render every money-animation window of the Money composition into ce/hf/a/vid/mg_<name>.mp4 (1920x1080).
cd /home/claude/mg/edit
python3 -c "
import json;d=json.load(open('/home/claude/ce/work/mg_cues.json'))
for k,(a,b) in d['WIN'].items(): print(k,int(a*30),int(b*30)+15)" | while read n a b; do
  [ -n "$1" ] && [ "$1" != "$n" ] && continue
  npx remotion render src/index.ts Money /home/claude/ce/hf/a/vid/mg_$n.tmp.mp4 --frames=$a-$b --scale=0.5 --crf=16 --log=error && mv /home/claude/ce/hf/a/vid/mg_$n.tmp.mp4 /home/claude/ce/hf/a/vid/mg_$n.mp4 && echo "done $n"
done
