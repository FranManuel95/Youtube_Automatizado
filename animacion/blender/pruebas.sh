#!/usr/bin/env bash
# Previa rápida de varias tomas: pruebas.sh carpeta pct muestras toma:segundo [toma:segundo …]
set -u
cd "$(dirname "$0")"; PY="${BPY:-python}"; D="$1"; P="$2"; M="$3"; shift 3; mkdir -p "$D"
for x in "$@"; do t="${x%%:*}"; s="${x##*:}"; "$PY" short13.py foto "$t" "$s" "$D/${t}_$s.png" "$P" "$M" 2>&1 | grep -v "Fra:\|CUEW\|Saved" | sed "s/^/$t $s · /" | tail -4; done
