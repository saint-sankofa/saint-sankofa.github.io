#!/bin/bash
# usage: promo.sh FFMPEG CLIP START DUR OUT [QUOTE_PNG]
# Builds a 1080x1920 IG Story promo: Sun-Day overlay + 16:9 clip in the middle (+ optional quote layer).
set -e
FF="$1"; CLIP="$2"; SS="$3"; D="$4"; OUT="$5"; Q="$6"; DIR="$(cd "$(dirname "$0")" && pwd)"
FO=$(echo "$D - 0.7" | bc)
if [ -n "$Q" ]; then QIN=(-loop 1 -framerate 30 -t "$D" -i "$Q"); QF="[c][2:v]overlay=0:0:shortest=1[d];[d]"; else QIN=(); QF="[c]"; fi
"$FF" -y -loglevel error -loop 1 -framerate 30 -t "$D" -i "$DIR/overlay.png" -ss "$SS" -t "$D" -i "$CLIP" "${QIN[@]}" \
 -filter_complex "[1:v]scale=1080:608:force_original_aspect_ratio=increase,crop=1080:608,fps=30,format=yuva420p,fade=in:st=0.4:d=0.8:alpha=1[v];[0:v]format=yuva420p[bg];[bg][v]overlay=0:560:shortest=1[c];${QF}fade=in:st=0:d=0.6,fade=out:st=${FO}:d=0.7,format=yuv420p[out];[1:a]afade=in:st=0:d=0.5,afade=out:st=${FO}:d=0.7[aout]" \
 -map "[out]" -map "[aout]" -c:v libx264 -preset medium -crf 22 -r 30 -c:a aac -b:a 128k -movflags +faststart "$OUT"
