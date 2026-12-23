"""Descarga las frases generadas con el conector de ElevenLabs (sin clave de API) a public/<EP>/frases/NN.mp3.

El conector devuelve enlaces firmados larguísimos en `creative_get_flow_run_status`. En vez de copiarlos a mano, este
script los lee de la transcripción de la sesión de Claude Code (donde ya están) buscando cada `session_id`.

Uso (en el orden de frases.json, tras ver `all_completed: true` en creative_get_flow_run_status):
  python3 animacion/herramientas/bajar_voces.py short-28 ID_FRASE_1 ID_FRASE_2 …
  python3 animacion/herramientas/bajar_voces.py short-28 --desde 5 ID_FRASE_5      # solo una, regenerada (la pisa)
Los enlaces caducan: descargar en la misma sesión. No gasta créditos.
"""
import argparse
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episodio")
    ap.add_argument("ids", nargs="+", help="session_id de cada frase, en orden")
    ap.add_argument("--desde", type=int, default=1, help="número de la primera frase")
    ap.add_argument("--transcripcion", type=Path, help="JSONL de la sesión (por defecto, la más reciente)")
    a = ap.parse_args()
    t = a.transcripcion
    if t is None:
        todas = sorted((Path.home() / ".claude/projects").glob("*/*.jsonl"), key=lambda p: p.stat().st_mtime)
        if not todas:
            sys.exit("No encuentro la transcripción: pasa --transcripcion RUTA.jsonl")
        t = todas[-1]
    texto = t.read_text(encoding="utf-8", errors="ignore")
    dest = RAIZ / "animacion/public" / a.episodio / "frases"
    dest.mkdir(parents=True, exist_ok=True)
    mal = 0
    for n, s in enumerate(a.ids, a.desde):
        enlaces = re.findall(r'https://elevenlabsusercontent\.com/[^"\\ ]*?/' + re.escape(s) + r'/[^"\\ ]*?content\.mp3\?[^"\\ ]*?Expires=[^"\\ ]+', texto)
        p = dest / f"{n:02d}.mp3"
        ok = bool(enlaces) and subprocess.run(["curl", "-sf", "-m", "30", "-o", str(p), enlaces[-1]]).returncode == 0
        ok = ok and p.stat().st_size > 2000
        mal += not ok
        print(f"{n:02d} {'ok' if ok else 'FALTA (¿sin enlace todavía, o caducado?)'}")
    sys.exit(1 if mal else 0)


if __name__ == "__main__":
    main()
