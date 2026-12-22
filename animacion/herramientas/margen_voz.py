"""Margen voz/efectos por frase: avisa si un efecto tapa la voz en la mezcla final (sin render, en segundos).

Uso (desde animacion/): .venv-voz/bin/python herramientas/margen_voz.py short-14 CARPETA_SON [--min 7]
CARPETA_SON es la salida de `sonido_mascotas.py short-14 CARPETA_SON` (efectos.wav).
"""
import argparse
import json
from pathlib import Path

import numpy as np
import soundfile as sf

GANANCIA_EFECTOS = 0.55  # la misma que mezclar_short.sh


def leer(p: Path) -> tuple[np.ndarray, int]:
    a, sr = sf.read(p)
    return (a if a.ndim == 1 else a.mean(1)), sr


def db(x: np.ndarray) -> float:
    return float(20 * np.log10(np.sqrt((x**2).mean()) + 1e-9))


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("episodio")
    ap.add_argument("son", type=Path)
    ap.add_argument("--min", type=float, default=7.0, help="margen mínimo en dB")
    a = ap.parse_args()
    pub = Path(__file__).resolve().parent.parent / "public" / a.episodio
    voz, sv = leer(pub / "voz.wav")
    efx, se = leer(a.son / "efectos.wav")
    efx = efx * GANANCIA_EFECTOS
    malas = 0
    for li in json.loads((pub / "linea_tiempo.json").read_text()):
        m = db(voz[int(li["ini"] * sv): int(li["fin"] * sv)]) - db(efx[int(li["ini"] * se): int(li["fin"] * se)])
        malas += m < a.min
        print(f"{'AVISO' if m < a.min else 'ok':5} {li['i']:>2} {m:5.1f} dB  {li['texto'][:60]}")
    print(f"{malas} frase(s) por debajo de {a.min:g} dB")


if __name__ == "__main__":
    main()
