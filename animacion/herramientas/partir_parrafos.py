"""Parte los párrafos de voz del narrador en una pista por frase, cortando en el punto más silencioso cerca de cada frontera.

El narrador suena más natural si se genera por párrafos (varias frases seguidas, una sola petición). Este script los separa en
`animacion/public/EP/frases/NN.mp3` y copia las frases sueltas de las mascotas (`parrafos/mNN.mp3`).

Uso (desde la raíz): python3 animacion/herramientas/partir_parrafos.py short-37 "A=2,4,6,7@4.32,8.45,13.62" "B=8,9,10,12@4.25,7.78,11.83"
  letra del mp3 = números de frase @ segundos aproximados donde acaba cada una menos la última (salen en `words` del estado del flujo).
"""
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 48000
RAIZ = Path(__file__).resolve().parents[1] / "public"


def leer(p: Path) -> np.ndarray:
    orden = ["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(orden, capture_output=True, check=True).stdout, np.float32)


def escribir(p: Path, s: np.ndarray) -> None:
    orden = ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "192k", str(p)]
    subprocess.run(orden, input=s.astype(np.float32).tobytes(), check=True)


def main() -> None:
    ep = RAIZ / sys.argv[1]
    (ep / "frases").mkdir(exist_ok=True)
    for arg in sys.argv[2:]:
        letra, resto = arg.split("=")
        nums, cortes = resto.split("@")
        frases = [int(n) for n in nums.split(",")]
        x = leer(ep / f"parrafos/{letra}.mp3")
        lim = [0]
        for t in (float(c) for c in cortes.split(",")):
            a, b = int((t - 0.13) * SR), int((t + 0.13) * SR)
            # media de 15 ms con muestras reales a los dos lados: con «same» los bordes salían falsamente silenciosos
            e = np.convolve(x[a - 360:b + 359] ** 2, np.ones(720) / 720, "valid")
            lim.append(a + int(np.argmin(e)))
            print(f"{letra} {t:6.2f} -> {lim[-1] / SR:6.3f} s, nivel {10 * np.log10(e.min() + 1e-9):6.1f} dB")
        lim.append(len(x))
        assert len(frases) == len(lim) - 1, "sobran o faltan cortes"
        for n, a, b in zip(frases, lim, lim[1:]):
            s = x[a:b].copy()
            s[:240] *= np.linspace(0, 1, 240)
            s[-240:] *= np.linspace(1, 0, 240)
            escribir(ep / f"frases/{n:02d}.mp3", s)
    for m in sorted((ep / "parrafos").glob("m[0-9]*.mp3")):
        (ep / f"frases/{m.stem[1:]}.mp3").write_bytes(m.read_bytes())


if __name__ == "__main__":
    main()
