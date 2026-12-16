#!/usr/bin/env bash
# Rehace solo el sonido (música + efectos) de un episodio ya renderizado y lo vuelve a mezclar sin renderizar el vídeo.
# Útil tras cambiar «sonido» en episodio.json (¡no cambies tiempos ni elementos visuales!). Tarda ~1 min.
# Uso: herramientas/remezclar_mascotas.sh short-04 VIDEO_RENDERIZADO.mp4 [SALIDA.mp4]
set -euo pipefail
EP=$1; VID=$(realpath "$2"); OUT=${3:-$VID}
RAIZ=$(cd "$(dirname "$0")/../.." && pwd)
TMP=$(mktemp -d)
cd "$RAIZ/animacion"
PY=${PY_VOZ:-}
for c in "$RAIZ/.venv-voz/bin/python" /home/user/.venv-voz/bin/python; do [ -z "$PY" ] && [ -x "$c" ] && PY=$c; done
PY=${PY:-python3}
$PY herramientas/sonido_mascotas.py "$EP" "$TMP/son"
bash herramientas/mezclar_short.sh "public/$EP/voz.wav" "$TMP/son/musica.wav" "$TMP/son/efectos.wav" "$VID" "$TMP/mezcla.mp4"
mv "$TMP/mezcla.mp4" "$OUT"
python3 "$RAIZ/.claude/skills/short-animado-pro/scripts/auditar_short.py" "$OUT" || true
rm -rf "$TMP"
echo "ok $OUT"
