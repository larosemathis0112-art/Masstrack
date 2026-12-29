#!/usr/bin/env bash
# ./fabriquer.sh ep01  -> ep01/ep01.mp4 (prérequis : npm install, playwright, ffmpeg, python3 + numpy)
set -euo pipefail
cd "$(dirname "$0")"; EP=${1:-ep01}; export EP OUT=${OUT:-$(mktemp -d)}; mkdir -p "$OUT"; M=4
D=$(grep -oP '(?<=const FIN=)[0-9.]+' "$EP/episode.js")
if [ -z "${SANS_RENDU:-}" ]; then pids=(); for ((i=0;i<M;i++)); do node moteur/rendu.mjs video $i $M 1 & pids+=($!); done; for p in "${pids[@]}"; do wait "$p"; done; fi
python3 "$EP/son.py" "$OUT/son.wav"
: > "$OUT/liste.txt"; for ((i=0;i<M;i++)); do printf "file '%s/m%02d.mp4'\n" "$OUT" $i >> "$OUT/liste.txt"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$OUT/liste.txt" -i "$EP/voix.mp3" -i "$OUT/son.wav" -filter_complex \
 "[1:a]aresample=44100,aformat=channel_layouts=mono,volume=1.6,apad=whole_dur=$D,asplit[v][k];[2:a]volume=0.55[m];[m][k]sidechaincompress=threshold=0.05:ratio=4:attack=15:release=220[d];[v][d]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ac 2 -t $D -movflags +faststart "$EP/$EP.mp4"
