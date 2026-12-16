"""Genera las frases de un episodio con las voces de las mascotas usando la API de ElevenLabs (sin MCP).

Sirve para cualquier agente (Claude, ChatGPT/Codex, Cursor…) o para usarlo a mano. Necesita ELEVENLABS_API_KEY
en el .env de la raíz del repo (o en el entorno). Las voces son las de voces_mascotas.json (cuenta del usuario).

Uso:
  python voces_elevenlabs.py short-04            # SOLO estima: caracteres, créditos aprox. y frases pendientes
  python voces_elevenlabs.py short-04 --si       # genera las frases que falten (nunca regenera las existentes)
  python voces_elevenlabs.py short-04 --si --rehacer 7,13   # regenera solo esas frases (gasta créditos)

Lee episodios/<EP>-*/frases.json ([pausa, personaje, texto]) y escribe animacion/public/<EP>/frases/NN.mp3.
Después: python armar_dialogo.py <EP> --tempo 1.07
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import time
from pathlib import Path

import httpx

RAIZ = Path(__file__).resolve().parents[2]
VOCES = RAIZ / "animacion" / "public" / "personajes" / "voces_mascotas.json"
MODELO = os.environ.get("ELEVENLABS_MODEL_ID_MASCOTAS", "eleven_v3")


def clave() -> str:
    k = os.environ.get("ELEVENLABS_API_KEY", "")
    env = RAIZ / ".env"
    if not k and env.exists():
        for linea in env.read_text().splitlines():
            if linea.startswith("ELEVENLABS_API_KEY="):
                k = linea.split("=", 1)[1].strip().strip('"').strip("'")
    return k


def sintetizar(cli: httpx.Client, voice_id: str, texto: str) -> bytes:
    for intento in range(4):
        r = cli.post(f"/v1/text-to-speech/{voice_id}", params={"output_format": "mp3_44100_192"},
                     json={"text": texto, "model_id": MODELO}, headers={"accept": "audio/mpeg"})
        if r.status_code == 200:
            return r.content
        if r.status_code in (429, 500, 502, 503, 504) and intento < 3:  # reintento solo si NO se ha generado nada
            time.sleep(2 ** (intento + 1))
            continue
        sys.exit(f"ElevenLabs {r.status_code}: {r.text[:300]}")
    raise RuntimeError("inalcanzable")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episodio")
    ap.add_argument("--si", action="store_true", help="generar de verdad (gasta créditos)")
    ap.add_argument("--rehacer", default="", help="números de frase a regenerar, p. ej. 7,13")
    a = ap.parse_args()

    dirs = sorted((RAIZ / "episodios").glob(f"{a.episodio}*"))
    if not dirs:
        sys.exit(f"No existe episodios/{a.episodio}*")
    frases = json.loads((dirs[0] / "frases.json").read_text())
    voces = json.loads(VOCES.read_text())
    salida = RAIZ / "animacion" / "public" / a.episodio / "frases"
    salida.mkdir(parents=True, exist_ok=True)
    rehacer = {int(x) for x in a.rehacer.split(",") if x.strip()}

    pendientes = []
    for i, (_, quien, texto) in enumerate(frases, 1):
        if quien not in voces:
            sys.exit(f"Frase {i}: personaje «{quien}» sin voz en {VOCES.name}")
        if i in rehacer or not (salida / f"{i:02d}.mp3").exists():
            pendientes.append((i, quien, texto))
    chars = sum(len(t) for _, _, t in pendientes)
    print(f"{len(pendientes)} frase(s) pendientes · {chars} caracteres · ≈{chars // 2}-{chars} créditos (modelo {MODELO})")
    if not a.si:
        print("Solo estimación. Añade --si para generar (díselo antes al usuario: gasta créditos).")
        return
    k = clave()
    if not k:
        sys.exit("Falta ELEVENLABS_API_KEY (en .env o en el entorno)")
    with httpx.Client(base_url="https://api.elevenlabs.io", timeout=120, headers={"xi-api-key": k}) as cli:
        for i, quien, texto in pendientes:
            (salida / f"{i:02d}.mp3").write_bytes(sintetizar(cli, voces[quien]["voice_id"], texto))
            print(f"  {i:02d} {quien:<7} ok  {texto[:60]}")
    print(f"ok → {salida}\nSiguiente: python animacion/herramientas/armar_dialogo.py {a.episodio} --tempo 1.07")


if __name__ == "__main__":
    main()
