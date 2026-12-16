#!/usr/bin/env bash
# Instala todo lo necesario para trabajar con este repo (Linux, macOS o Windows con WSL2).
# Uso: bash scripts/setup.sh [--chatterbox] [--manim] [--imagen] [--comprobar]
#   (sin opciones) núcleo: yt-auto (.venv) + voz/audio (.venv-voz) + Remotion (animacion/node_modules) + comprobaciones
#   --chatterbox   voz local gratuita (pesado)      --manim   animaciones Manim      --imagen   SDXL local (pesado)
#   --comprobar    solo comprueba qué hay instalado, sin instalar nada
set -euo pipefail
RAIZ=$(cd "$(dirname "$0")/.." && pwd); cd "$RAIZ"
OPC=" $* "
ok() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
falta() { printf '  \033[31m✗\033[0m %s\n' "$1"; FALLOS=$((FALLOS+1)); }
FALLOS=0
PY=$(command -v python3.13 || command -v python3.12 || command -v python3.11 || command -v python3 || true)

comprobar() {
  echo "Comprobando herramientas del sistema:"
  [ -n "$PY" ] && ok "Python $($PY -V 2>&1 | cut -d' ' -f2) ($PY)" || falta "Python ≥ 3.11 (python.org o el gestor de paquetes)"
  command -v node >/dev/null && ok "Node $(node -v)" || falta "Node.js ≥ 20 (nodejs.org)"
  command -v ffmpeg >/dev/null && ok "ffmpeg" || falta "ffmpeg (apt install ffmpeg / brew install ffmpeg)"
  echo "Comprobando entornos del proyecto:"
  [ -x .venv/bin/yt-auto ] && ok ".venv con yt-auto" || falta ".venv (yt-auto)"
  [ -x .venv-voz/bin/python ] && .venv-voz/bin/python -c "import numpy,scipy,soundfile,httpx,faster_whisper" 2>/dev/null \
    && ok ".venv-voz (audio + whisper + API ElevenLabs)" || falta ".venv-voz"
  [ -d animacion/node_modules/remotion ] && ok "Remotion (animacion/node_modules)" || falta "animacion/node_modules (npm ci)"
  [ -f .env ] && ok ".env presente" || falta ".env (cp .env.example .env y rellenar claves)"
  if [ -f .env ]; then grep -q '^ELEVENLABS_API_KEY=.\+' .env && ok "ELEVENLABS_API_KEY definida" || echo "  · ELEVENLABS_API_KEY vacía (solo hace falta para generar voces)"; fi
  [ -x .venv-manim/bin/manim ] && ok "Manim (opcional)" || echo "  · Manim no instalado (opcional: --manim)"
}

if [[ "$OPC" == *" --comprobar "* ]]; then comprobar; exit $(( FALLOS > 0 )); fi
[ -z "$PY" ] && { echo "Falta Python ≥ 3.11"; exit 1; }

echo "1/4 yt-auto (.venv)"
[ -d .venv ] || $PY -m venv .venv
.venv/bin/pip install -q --upgrade pip && .venv/bin/pip install -q -e ".[dev]"

echo "2/4 voz/audio (.venv-voz)"
[ -d .venv-voz ] || $PY -m venv .venv-voz
.venv-voz/bin/pip install -q --upgrade pip && .venv-voz/bin/pip install -q -r requirements-voz.txt
[[ "$OPC" == *" --chatterbox "* ]] && .venv-voz/bin/pip install -q -r requirements-chatterbox.txt

echo "3/4 Remotion (animacion/)"
(cd animacion && npm ci --no-audit --no-fund)

echo "4/4 opcionales"
if [[ "$OPC" == *" --manim "* ]]; then [ -d .venv-manim ] || $PY -m venv .venv-manim; .venv-manim/bin/pip install -q -r requirements-manim.txt; fi
if [[ "$OPC" == *" --imagen "* ]]; then [ -d .venv-gen ] || $PY -m venv .venv-gen; .venv-gen/bin/pip install -q -r requirements-imagen.txt; fi
[ -f .env ] || { cp .env.example .env; echo "  creado .env desde .env.example: rellena las claves que necesites"; }

comprobar
echo "Listo. Exporta PY_VOZ=$RAIZ/.venv-voz/bin/python para los comandos de las skills."
