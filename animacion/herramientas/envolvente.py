"""Envolvente de la voz por fotograma (0..1), para mover la boca de los personajes.

Uso: python envolvente.py VOZ.wav SALIDA.json [fps=30]
Misma normalización que preparar_voz.py (percentil 90 de los tramos con voz = 1).
"""
from __future__ import annotations

import json
import sys
import wave

import numpy as np


def envolvente(ruta: str, fps: int = 30) -> list[float]:
    with wave.open(ruta) as w:
        sr, canales, ancho = w.getframerate(), w.getnchannels(), w.getsampwidth()
        datos = np.frombuffer(w.readframes(w.getnframes()), dtype={2: np.int16, 4: np.int32}[ancho])
    x = datos.reshape(-1, canales).mean(axis=1).astype(np.float32) / (2 ** (8 * ancho - 1))
    paso = sr // fps
    n = len(x) // paso
    rms = np.sqrt(np.mean(x[: n * paso].reshape(n, paso) ** 2, axis=1))
    ref = np.percentile(rms[rms > 0.01], 90) if np.any(rms > 0.01) else 1.0
    return [round(float(v), 3) for v in np.clip(rms / ref, 0, 1)]


if __name__ == "__main__":
    fps = int(sys.argv[3]) if len(sys.argv) > 3 else 30
    e = envolvente(sys.argv[1], fps)
    with open(sys.argv[2], "w") as f:
        json.dump(e, f)
    print("ok", len(e), "fotogramas")
