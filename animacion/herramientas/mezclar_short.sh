#!/usr/bin/env bash
# Limitador final a 0.66 (-3.6 dBFS): con 0.75 el sub-grave de la rotura dejaba -0.5 dBTP tras el AAC (v8).
# Mezcla voz + música (con ducking bajo la voz) + efectos, normaliza a -14 LUFS y la pega al vídeo.
# Uso: mezclar_short.sh VOZ.wav MUSICA.wav EFECTOS.wav VIDEO.mp4 SALIDA.mp4
set -euo pipefail
VOZ=$1; MUS=$2; EFX=$3; VID=$4; OUT=$5
TMP=$(mktemp -d)
GRAFO="[0:a]aformat=channel_layouts=stereo,asplit=2[v][sc];[1:a]volume=0.32[m];\
[m][sc]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=400[md];[2:a]volume=0.55[e];\
[v][md][e]amix=inputs=3:normalize=0:duration=longest,alimiter=limit=0.9"
ffmpeg -loglevel error -y -i "$VOZ" -i "$MUS" -i "$EFX" -filter_complex "$GRAFO" -ar 48000 "$TMP/pre.wav"
I=$(ffmpeg -hide_banner -i "$TMP/pre.wav" -af ebur128 -f null - 2>&1 | grep -E '^\s+I:' | tail -1 | awk '{print $2}')
G=$(python3 -c "print(round(-14-($I),2))")
# fundido de salida de 0.5 s al final del vídeo: la música/ambiente no se corta en seco
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VID")
FIN=$(python3 -c "print(max(0, round($D - 0.5, 3)))")
ffmpeg -loglevel error -y -i "$TMP/pre.wav" -af "volume=${G}dB,alimiter=limit=0.66:level=false,afade=t=out:st=${FIN}:d=0.5" "$TMP/mezcla.wav"
ffmpeg -loglevel error -y -i "$VID" -i "$TMP/mezcla.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k \
  -shortest -movflags +faststart "$OUT"
rm -rf "$TMP"
echo "ok $OUT (ganancia ${G} dB)"
