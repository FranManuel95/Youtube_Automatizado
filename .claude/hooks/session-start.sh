#!/bin/bash
# Arranque de sesión (Claude Code en la nube): instala el entorno núcleo si falta y muestra ESTADO.md al agente.
# Idempotente: cada instalación solo se repite si cambian los archivos que la definen (hash guardado dentro de lo instalado).
set -euo pipefail
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}"

if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ]; then
  # Herramientas del sistema (solo si faltan)
  if ! command -v ffmpeg >/dev/null; then
    apt-get update -qq >/dev/null && apt-get install -y -qq ffmpeg >/dev/null
  fi

  # 1) yt-auto en el Python del sistema (editable: los cambios del código no requieren reinstalar)
  pyhashes="$(python3 -I -c 'import sysconfig; print(sysconfig.get_path("purelib"))')/.yt-auto-session-start.sha256"
  if ! sha256sum --check --status "$pyhashes" 2>/dev/null; then
    rm -f "$pyhashes"
    python3 -m pip install -q -e ".[dev]" >&2
    sha256sum .claude/hooks/session-start.sh pyproject.toml > "$pyhashes"
  fi

  # 2) Entorno de audio .venv-voz (mezcla, sonido sintetizado, Whisper de control, voces por API)
  voz=.venv-voz/.session-start.sha256
  if ! sha256sum --check --status "$voz" 2>/dev/null; then
    rm -f "$voz"
    [ -x .venv-voz/bin/python ] || python3 -m venv .venv-voz
    .venv-voz/bin/pip install -q -r requirements-voz.txt >&2
    sha256sum .claude/hooks/session-start.sh requirements-voz.txt > "$voz"
  fi

  # 3) Remotion (animacion/node_modules)
  nm=animacion/node_modules/.session-start.sha256
  if ! sha256sum --check --status "$nm" 2>/dev/null; then
    rm -f "$nm"
    (cd animacion && npm install --no-audit --no-fund --loglevel=error >&2)
    sha256sum .claude/hooks/session-start.sh animacion/package.json animacion/package-lock.json > "$nm"
  fi

  echo "Entorno listo (yt-auto, PY_VOZ=.venv-voz, Remotion)."
  if [ -n "${CLAUDE_ENV_FILE:-}" ]; then
    echo "export PY_VOZ=\"$PWD/.venv-voz/bin/python\"" >> "$CLAUDE_ENV_FILE"
  fi
fi

# Contexto inicial para el agente (lo que se imprime aquí lo recibe al empezar)
echo "Contexto del proyecto (ESTADO.md):"
cat ESTADO.md 2>/dev/null || true
