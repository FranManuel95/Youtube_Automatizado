#!/usr/bin/env bash
# Render reanudable de varias tomas: render_tomas.sh CARPETA pct muestras toma [toma …]   (salta los fotogramas que ya existen)
# Si una toma falla, sigue con la siguiente y lo dice al final.
set -u
cd "$(dirname "$0")"; PY="${BPY:-python}"; D="$1"; P="$2"; M="$3"; shift 3; mkdir -p "$D"; MAL=""
for t in "$@"; do "$PY" short13.py render "$t" "$D/$t" "$P" "$M" 2>&1 | grep --line-buffered "^$t \|Error\|Traceback" >> "$D/registro.txt"
  [ "${PIPESTATUS[0]}" = 0 ] || MAL="$MAL $t"; done
[ -z "$MAL" ] && echo "tomas listas" || { echo "fallaron:$MAL"; exit 1; }
