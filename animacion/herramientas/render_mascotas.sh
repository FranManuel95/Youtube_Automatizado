#!/usr/bin/env bash
# Render completo de un episodio con mascotas: sonido → vídeo → mezcla → auditoría.
# Uso: herramientas/render_mascotas.sh short-04 [SALIDA.mp4]
# Requisitos previos: public/<EP>/{episodio.json, voz.wav, linea_tiempo.json, envolventes.json} (armar_dialogo.py)
set -euo pipefail
EP=$1
RAIZ=$(cd "$(dirname "$0")/../.." && pwd)
OUT=${2:-$RAIZ/${EP//-/}_final.mp4}
TMP=$(mktemp -d)
PY=/home/user/.venv-voz/bin/python; [ -x "$PY" ] || PY=python3
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cd "$RAIZ/animacion"
$PY herramientas/sonido_mascotas.py "$EP" "$TMP/son"
npx remotion bundle --out-dir="$TMP/bundle" >/dev/null 2>&1
npx remotion render "$TMP/bundle" Mascotas "$TMP/video.mp4" --props="{\"episodio\":\"$EP\"}" \
  --browser-executable=$B --concurrency=4 --crf=20 --muted --log=error
bash herramientas/mezclar_short.sh "public/$EP/voz.wav" "$TMP/son/musica.wav" "$TMP/son/efectos.wav" "$TMP/video.mp4" "$TMP/mezcla.mp4"
ffmpeg -loglevel error -y -i "$TMP/mezcla.mp4" -c:v libx264 -crf 23 -preset medium -c:a copy -movflags +faststart "$OUT"
python3 "$RAIZ/.claude/skills/short-animado-pro/scripts/auditar_short.py" "$OUT" || true
rm -rf "$TMP"
echo "ok $OUT"
