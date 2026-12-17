"""Quita frases enteras de un episodio ya locutado y renumera los mp3, SIN gastar créditos.

Uso: python quitar_frase.py EPISODIO N [N ...]
  Ej.: python quitar_frase.py short-08 12   → borra la frase 12 de frases.json y renumera 13.mp3→12.mp3, 14→13…

La primera vez copia frases.json y la carpeta frases/ completas a `frases_v1.json` y `frases_v1/` (no se versionan
los mp3) y trabaja SIEMPRE a partir de esa copia, así que es idempotente: los números se refieren al guion v1.
Repite la orden con la lista completa si cambias de idea. Después: armar_dialogo.py EPISODIO --tempo 1.1.
Orden: primero recortar_frase.py (numeración v1) y luego esto; la copia v1 se hace en la primera llamada.
"""

from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episodio")
    ap.add_argument("quitar", nargs="*", type=int, help="números de frase (del guion v1) que se quitan")
    a = ap.parse_args()
    dirs = sorted((RAIZ / "episodios").glob(f"{a.episodio}*"))
    if not dirs:
        raise SystemExit(f"No existe episodios/{a.episodio}*")
    guion = dirs[0] / "frases.json"
    v1 = dirs[0] / "frases_v1.json"
    car = RAIZ / "animacion" / "public" / a.episodio / "frases"
    car_v1 = car.parent / "frases_v1"
    if not v1.exists():
        shutil.copy(guion, v1)
    if not car_v1.exists():
        shutil.copytree(car, car_v1)
    frases = json.loads(v1.read_text())
    nuevas = []
    for i, fr in enumerate(frases, 1):
        if i in a.quitar:
            continue
        nuevas.append((i, fr))
    tmp = car.parent / "frases_tmp"
    if tmp.exists():
        shutil.rmtree(tmp)
    tmp.mkdir()
    for j, (i, _) in enumerate(nuevas, 1):
        shutil.copy(car_v1 / f"{i:02d}.mp3", tmp / f"{j:02d}.mp3")
    shutil.rmtree(car)
    tmp.rename(car)
    guion.write_text(json.dumps([fr for _, fr in nuevas], ensure_ascii=False, indent=1) + "\n")
    print(f"ok {len(nuevas)} frases (quitadas: {sorted(a.quitar) or 'ninguna'})")
    for j, (i, fr) in enumerate(nuevas, 1):
        print(f"  {j:2d} (v1 {i:2d}) {fr[1]:<7} {fr[2][:70]}")


if __name__ == "__main__":
    main()
