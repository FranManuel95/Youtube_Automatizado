"""Recorta una frase ya generada (mp3 de ElevenLabs) y deja solo su principio, SIN gastar créditos.

Uso: python recortar_frase.py EPISODIO NN --hasta PALABRA [--cola 0.12]
  Ej.: python recortar_frase.py short-15 02 --hasta pasó
       → «Bip. Ya pasó.» (quita «Valdivia, Chile, … Abriendo portal»)

Localiza la primera aparición de PALABRA con los tiempos por palabra de faster-whisper y corta
justo después (+ `cola` s y un fundido de 40 ms). Guarda el original como NN_original.mp3 (no se
versiona); si ya existe, recorta siempre a partir de él (idempotente). Después: cambiar el texto
en frases.json y volver a pasar armar_dialogo.py. Necesita $PY_VOZ (faster-whisper, numpy).
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import unicodedata
from pathlib import Path

import numpy as np

RAIZ = Path(__file__).resolve().parents[2]


def normal(s: str) -> str:
    """Minúsculas, sin tildes ni signos («¡Pasó!» → «paso»)."""
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if c.isalnum() and unicodedata.category(c) != "Mn")


def pcm16k(ruta: Path) -> np.ndarray:
    """Audio mono 16 kHz float32 (faster-whisper falla con algunas versiones de av con la ruta)."""
    cmd = ["ffmpeg", "-loglevel", "error", "-i", str(ruta),
           "-ac", "1", "-ar", "16000", "-f", "f32le", "-"]
    crudo = subprocess.run(cmd, check=True, capture_output=True).stdout
    return np.frombuffer(crudo, dtype="float32")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episodio")
    ap.add_argument("nn")
    ap.add_argument("--hasta", required=True, help="palabra tras la que se corta (1.ª aparición)")
    ap.add_argument("--cola", type=float, default=0.12, help="segundos que quedan tras la palabra")
    a = ap.parse_args()

    carpeta = RAIZ / "animacion" / "public" / a.episodio / "frases"
    mp3 = carpeta / f"{a.nn}.mp3"
    orig = carpeta / f"{a.nn}_original.mp3"
    if not orig.exists():
        shutil.copy(mp3, orig)

    from faster_whisper import WhisperModel

    modelo = WhisperModel("small", device="cpu", compute_type="int8")
    segs, _ = modelo.transcribe(pcm16k(orig), language="es", word_timestamps=True, beam_size=5)
    palabras = [w for s in segs for w in (s.words or [])]
    fin = next((w.end for w in palabras if normal(w.word) == normal(a.hasta)), None)
    if fin is None:
        oidas = " ".join(w.word for w in palabras)
        raise SystemExit(f"No encuentro «{a.hasta}» en {orig.name}: {oidas}")
    corte = fin + a.cola
    fundido = f"afade=t=out:st={max(0.0, corte - 0.04):.3f}:d=0.04"
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-i", str(orig), "-t", f"{corte:.3f}",
         "-af", fundido, "-c:a", "libmp3lame", "-q:a", "2", str(mp3)],
        check=True,
    )
    print(f"ok {mp3.name}: corte en {corte:.2f} s (tras «{a.hasta}»)")


if __name__ == "__main__":
    main()
