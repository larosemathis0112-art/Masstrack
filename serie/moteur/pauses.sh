#!/usr/bin/env bash
# ./moteur/pauses.sh ep03/voix.mp3 -> segments parlés (début-fin)
ffmpeg -hide_banner -i "$1" -af silencedetect=noise=-38dB:d=0.13 -f null - 2>&1 | grep -oE "silence_(start|end): [0-9.]+" | awk '{print $2}' | python3 -c "
import sys;v=[0]+[float(x)for x in sys.stdin]
if v[1]<.05:v=v[2:]
print(' '.join(f'{a:.2f}-{b:.2f}' for a,b in zip(v[::2],v[1::2])))"
