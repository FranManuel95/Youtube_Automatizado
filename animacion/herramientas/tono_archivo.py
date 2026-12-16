#!/usr/bin/env python3
"""Tono de grabado sepia para fotos de archivo: gris → autocontraste → degradado de 3 puntos
(tinta · ámbar medio · papel) con la paleta del canal. Amplía ×2 las fotos pequeñas.

Uso: python tono_archivo.py ENTRADA SALIDA.jpg
"""
import sys

import numpy as np
from PIL import Image, ImageFilter, ImageOps

OSCURO = np.array([0x2A, 0x1A, 0x0E], float)
MEDIO = np.array([0x8A, 0x63, 0x3E], float)
CLARO = np.array([0xF1, 0xE4, 0xC8], float)


def tono(entrada: str, salida: str) -> None:
    im = ImageOps.autocontrast(Image.open(entrada).convert("L"), cutoff=1)
    if im.width < 1200:
        im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 80, 2))
    lum = np.clip((np.asarray(im, float) / 255 - 0.5) * 1.12 + 0.52, 0, 1)[..., None]
    rgb = np.where(lum < 0.5, OSCURO + (MEDIO - OSCURO) * (lum / 0.5), MEDIO + (CLARO - MEDIO) * ((lum - 0.5) / 0.5))
    Image.fromarray(rgb.astype(np.uint8)).save(salida, quality=90)


if __name__ == "__main__":
    tono(sys.argv[1], sys.argv[2])
