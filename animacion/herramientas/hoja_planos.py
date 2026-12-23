"""Junta en una hoja las fotos de `fotos_planos.mjs`, con el nombre de cada una encima.

Uso: python3 herramientas/hoja_planos.py CARPETA SALIDA.png COLUMNAS plano [plano…]
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

carpeta, salida, cols, orden = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3]), sys.argv[4:]
fotos = [p for o in orden for p in sorted(carpeta.glob(f"{o}_[0-9]*.png"))]
if not fotos:
    sys.exit(f"No hay fotos de {orden} en {carpeta}")
w, h = Image.open(fotos[0]).size
hoja = Image.new("RGB", (cols * (w + 6), -(-len(fotos) // cols) * (h + 22)), "white")
d = ImageDraw.Draw(hoja)
for i, p in enumerate(fotos):
    x, y = (i % cols) * (w + 6), (i // cols) * (h + 22)
    hoja.paste(Image.open(p).convert("RGB"), (x, y + 20))
    d.text((x + 4, y + 4), p.stem, fill="black")
hoja.save(salida)
print("ok", salida, hoja.size)
