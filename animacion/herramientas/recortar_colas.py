"""Recorta la cola que Chatterbox a veces añade tras la última palabra (respiración, ruido).

Chatterbox puede generar 1-2 s de sonido a -20/-30 dB después de la frase; `librosa.trim`
no lo quita porque no es silencio. Whisper da el final real de la última palabra y se
corta ahí + MARGEN. Trabaja sobre la caché de `voz_frases.py` (guarda el original en
`*.orig.wav`, así que es idempotente) y después hay que volver a montar con voz_frases.

Uso (venv de la voz):
  python recortar_colas.py FRASES.json REFERENCIA.wav CACHE_DIR [--umbral 0.35]
"""

from __future__ import annotations

import argparse
import json
import shutil
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).parent))
from voz_frases import clave  # noqa: E402

MARGEN = 0.15  # s tras la última palabra


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("frases")
    ap.add_argument("referencia")
    ap.add_argument("cache")
    ap.add_argument("--umbral", type=float, default=0.35, help="solo recorta si sobra más de N s")
    a = ap.parse_args()

    import librosa
    from faster_whisper import WhisperModel

    modelo = WhisperModel("small", device="cpu", compute_type="int8")
    frases = json.loads(Path(a.frases).read_text(encoding="utf-8"))
    for i, f in enumerate(frases):
        opc = f[2] if len(f) > 2 else {}
        p = Path(a.cache) / f"{clave(f[1], a.referencia, opc)}.wav"
        orig = p.with_suffix(".orig.wav")
        fuente = orig if orig.exists() else p
        w, sr = sf.read(fuente, dtype="float32")
        x16 = librosa.resample(w, orig_sr=sr, target_sr=16000)
        seg, _ = modelo.transcribe(x16, language="es", word_timestamps=True)
        palabras = [p_ for s in seg for p_ in s.words]
        if not palabras:
            print(f"{i}: sin palabras (no se toca)")
            continue
        fin = palabras[-1].end
        sobra = len(w) / sr - fin
        if sobra <= a.umbral:
            print(f"{i}: ok (sobra {sobra:.2f} s)")
            continue
        if not orig.exists():
            shutil.copy(p, orig)
        corte = int((fin + MARGEN) * sr)
        rampa = np.linspace(1, 0, int(0.03 * sr), dtype=np.float32)
        y = w[:corte].copy()
        y[-len(rampa):] *= rampa
        sf.write(p, y, sr)
        print(f"{i}: recortada {sobra - MARGEN:.2f} s tras «{palabras[-1].word.strip()}»")


if __name__ == "__main__":
    main()
