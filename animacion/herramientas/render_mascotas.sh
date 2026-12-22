#!/usr/bin/env bash
# Render completo de un episodio con mascotas: sonido → vídeo → mezcla → auditoría.
# Uso: herramientas/render_mascotas.sh short-04 [SALIDA.mp4]
#   BORRADOR=1  → 540×960, x264 veryfast (~3× más rápido) para revisar; salida <ep>_borrador.mp4. El final, sin BORRADOR.
#   PERFIL=1    → imprime los fotogramas más lentos (para localizar efectos caros).
# Una sola codificación de vídeo (Remotion → mp4; la mezcla pega el audio con -c:v copy) y un render a la vez (flock).
# Requisitos previos: public/<EP>/{episodio.json, voz.wav, linea_tiempo.json, envolventes.json} (armar_dialogo.py)
set -euo pipefail
EP=$1
RAIZ=$(cd "$(dirname "$0")/../.." && pwd)
SUFIJO=final; [ -n "${BORRADOR:-}" ] && SUFIJO=borrador
OUT=${2:-$RAIZ/${EP//-/}_$SUFIJO.mp4}
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
# un render a la vez: dos en paralelo se reparten los núcleos y ninguno acaba antes
exec 9>/tmp/render_mascotas.lock
flock -n 9 || { echo "Esperando a que termine otro render…"; flock 9; }
cd "$RAIZ/animacion"
# Python con numpy/scipy/soundfile: variable PY_VOZ, o .venv-voz del proyecto, o el del entorno en la nube, o python3
PY=${PY_VOZ:-}
for c in "$RAIZ/.venv-voz/bin/python" /home/user/.venv-voz/bin/python; do [ -z "$PY" ] && [ -x "$c" ] && PY=$c; done
PY=${PY:-python3}
NAV=$(node -e "import('./herramientas/navegador.mjs').then(m=>process.stdout.write(m.navegador()??''))" 2>/dev/null || true)
[ -n "$NAV" ] && NAV="--browser-executable=$NAV"
# anti-repetición (gags, reacciones, efectos) antes de gastar el render; SIN_AUDITAR_GAGS=1 para episodios antiguos
if [ -z "${SIN_AUDITAR_GAGS:-}" ]; then
  python3 "$RAIZ/.claude/skills/short-animado-pro/scripts/auditar_gags.py" "$EP" || { echo "Corrige la repetición (o SIN_AUDITAR_GAGS=1)"; exit 1; }
fi
# planificación de cámara (solo episodios con «tomas»): ≥ 4 tamaños, ≥ 1 detalle, ≤ 4 s de plano teatral; SIN_AUDITAR_CINE=1 la salta
if [ -z "${SIN_AUDITAR_CINE:-}" ]; then
  python3 "$RAIZ/.claude/skills/short-animado-pro/scripts/auditar_cine.py" "$EP" || { echo "Corrige la planificación (o SIN_AUDITAR_CINE=1)"; exit 1; }
fi
$PY herramientas/sonido_mascotas.py "$EP" "$TMP/son"
# avisa si un efecto tapa la voz (se corrige sin repetir el vídeo: mezclar_short.sh); no bloquea
$PY herramientas/margen_voz.py "$EP" "$TMP/son" | grep -v "^ok" || true
# bundle solo con los recursos de ESTE episodio (copiar los de todos tardaba ~40 s; así ~4 s): enlaces a lo común
# (lottie, personajes…) y a public/$EP; se excluyen las demás carpetas de episodio (las que tienen voz.wav o episodio.json)
mkdir -p "$TMP/public"
for d in public/*; do
  n=$(basename "$d")
  if [ "$n" != "$EP" ] && { [ -e "$d/episodio.json" ] || [ -e "$d/voz.wav" ]; }; then continue; fi
  ln -s "$PWD/$d" "$TMP/public/$n"
done
npx remotion bundle --public-dir="$TMP/public" --out-dir="$TMP/bundle" >/dev/null 2>&1
CALIDAD="--crf=23 --x264-preset=medium --max-rate=8M --buffer-size=16M" # tope: grano/lluvia de cine dispararían el tamaño (>250 MB)
[ -n "${BORRADOR:-}" ] && CALIDAD="--scale=0.5 --crf=28 --x264-preset=veryfast"
LOG=error; [ -n "${PERFIL:-}" ] && LOG=verbose
npx remotion render "$TMP/bundle" Mascotas "$TMP/video.mp4" --props="{\"episodio\":\"$EP\"}" \
  $NAV ${GL:+--gl=$GL} --concurrency="$(nproc)" $CALIDAD --muted --log=$LOG > "$TMP/render.log" 2>&1 || { tail -30 "$TMP/render.log"; exit 1; }
[ -n "${PERFIL:-}" ] && grep -A11 "Slowest frames" "$TMP/render.log" || true
# la mezcla ya pega el audio con -c:v copy y +faststart: sin segunda codificación (ahorra ~30 s por Short)
bash herramientas/mezclar_short.sh "public/$EP/voz.wav" "$TMP/son/musica.wav" "$TMP/son/efectos.wav" "$TMP/video.mp4" "$OUT"
python3 "$RAIZ/.claude/skills/short-animado-pro/scripts/auditar_short.py" "$OUT" || true
[ -n "${BORRADOR:-}" ] && echo "(borrador: el «FALLA Formato 540x960» es esperado; para publicar, render sin BORRADOR)"
echo "ok $OUT"
