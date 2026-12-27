# Hoja de fotos de planos sueltos, para mirar el dibujo sin renderizar (≈20 s). Máximo cómodo: 12 fotos. SIN_TSC=1: sin comprobar tipos (para lanzar dos hojas a la vez).
#   S=CARPETA_TEMPORAL bash animacion/herramientas/ver_planos.sh NOMBRE COLUMNAS plano:duracion:fotograma,fotograma …   → $S/NOMBRE.png
cd "$(dirname "$0")/.."; mkdir -p "${S:-/tmp/fotos}"; S=${S:-/tmp/fotos}; o=$1; c=$2; shift 2
[ -n "$SIN_TSC" ] || npx tsc --noEmit 2>&1 | head -8; node herramientas/fotos_planos.mjs $S/$o 0.3 "$@" 2>&1 | grep -E "ERROR" ; python3 herramientas/hoja_planos.py $S/$o $S/$o.png $c $(for i in "$@"; do echo ${i%%:*}; done)
