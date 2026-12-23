"""Tiempos de cada frase y palabra en fotogramas (30 fps), para poner las marcas de generar_episodio.py.

Uso: python3 animacion/herramientas/tiempos.py short-28
Salida: nº · quién · inicio-fin · palabra:fotogramas desde el inicio de su frase  («9+58» en el generador = frase 9, 58 fotogramas después)
"""
import json
import sys
from pathlib import Path

lineas = json.loads((Path(__file__).resolve().parents[1] / "public" / sys.argv[1] / "linea_tiempo.json").read_text(encoding="utf-8"))
for n, ln in enumerate(lineas, 1):
    pal = " ".join(f"{w}:{round((p[0] - ln['ini']) * 30)}" for w, p in zip(ln["texto"].split(), ln.get("palabras", [])))
    print(f"{n:2d} {ln['quien']:6s} {round(ln['ini'] * 30):4d}-{round(ln['fin'] * 30):4d}  {pal}")
print(f"voz: {lineas[-1]['fin']:.1f} s")
