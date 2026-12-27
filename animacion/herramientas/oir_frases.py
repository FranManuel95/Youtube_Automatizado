"""Escucha con Whisper lo que se entiende de verdad: cada frase suelta, o la mezcla final de un vídeo.

El agente no oye: esto solo señala sospechosas. La última palabra la tiene el usuario.
Uso (con .venv-voz):
  .venv-voz/bin/python animacion/herramientas/oir_frases.py short-28            # todas las frases contra frases.json
  .venv-voz/bin/python animacion/herramientas/oir_frases.py short-28 1 7 12     # solo esas
  .venv-voz/bin/python animacion/herramientas/oir_frases.py short28_final.mp4   # la mezcla, con tiempos
Con MODELO=medium oye mejor (más lento): úsalo solo con las dudosas.
Las frases de menos de 1 s (gritos, «¿Y el niño?») se le dan mal a Whisper: si salen marcadas, compruébalas también en la mezcla.
"""
import json
import os
import re
import subprocess
import sys
import unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

RAIZ = Path(__file__).resolve().parents[2]


def leer(p: Path, retraso_ms: int = 0) -> np.ndarray:
    f = ["-af", f"adelay={retraso_ms}:all=1"] if retraso_ms else []
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), *f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32)


def palabras(s: str) -> list[str]:
    s = re.sub(r"\[[^\]]*\]", " ", s.lower())
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")
    return re.findall(r"[a-z0-9]+", s)


def main() -> None:
    que = sys.argv[1]
    if Path(que).suffix:
        m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4)
        for q in m.transcribe(leer(Path(que)), language="es", beam_size=3)[0]:
            print(f"{q.start:5.1f} {q.text.strip()}")
        return
    guion = json.loads(next((RAIZ / "episodios").glob(f"{que}-*/frases.json")).read_text(encoding="utf-8"))
    nums = [int(n) for n in sys.argv[2:]] or list(range(1, len(guion) + 1))
    m = WhisperModel(os.environ.get("MODELO", "small"), device="cpu", compute_type="int8", cpu_threads=1, num_workers=4)

    def una(n: int) -> str:
        p = RAIZ / "animacion/public" / que / "frases" / f"{n:02d}.mp3"
        oido = " ".join(q.text.strip() for q in m.transcribe(leer(p, 500), language="es", beam_size=3)[0])
        dicho = guion[n - 1][2]
        faltan = [w for w in palabras(dicho) if w not in palabras(oido)]
        return f"{n:02d} {'REVISAR ' + str(faltan) if faltan else 'ok'}\n   guion: {dicho}\n   oído:  {oido}"

    with ThreadPoolExecutor(4) as ex:
        for r in ex.map(una, nums):
            print(r, flush=True)


if __name__ == "__main__":
    main()
