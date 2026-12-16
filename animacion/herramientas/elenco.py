"""Recorta un personaje dibujado en varias poses (una imagen por pose y estado de boca) para el componente PresentadorPoses.

Lee DIR/elenco.json:
  {"fuente": "carpeta con los PNG generados (relativa a DIR o absoluta)", "suelo_y": 905,
   "poses": {"reposo": {"media": "reposo.png", "cerrada": "reposo__cerrada_2.png", "abierta": "reposo__abierta_1.png"}, ...}}
y escribe en DIR:
  <pose>_<estado>.webp  sin fondo, todas con el mismo recorte (la figura no salta al cambiar de imagen)
  rig_poses.json        lienzo tras el recorte, suelo_y y la lista de imágenes por pose

La silueta de cada pose se calcula sobre la imagen "media" y se reutiliza en sus variantes de boca: así el borde
no parpadea al hablar (las variantes solo cambian por dentro de la cara).
Uso: python elenco.py DIR   (con /home/user/.venv-gen: numpy, scipy, opencv, PIL)
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage

sys.path.insert(0, str(Path(__file__).parent))
from marioneta import quitar_fondo  # noqa: E402

MARGEN = 12


def silueta(rgb: np.ndarray, suelo_y: int) -> np.ndarray:
    alfa = quitar_fondo(rgb)
    # sombra del suelo: azulada y oscura, por debajo de los zapatos
    bajo = rgb[suelo_y:].astype(int)
    sombra = (bajo[..., 2] > bajo[..., 0] + 10) & (bajo.mean(axis=2) < 120)
    alfa[suelo_y:][sombra] = 0
    # contorno de la sombra (líneas finas a la altura de los pies): apertura morfológica solo en esa franja
    franja = alfa[suelo_y:]
    gruesa = cv2.dilate(cv2.erode((franja > 128).astype(np.uint8), np.ones((9, 9), np.uint8)), np.ones((13, 13), np.uint8))
    alfa[suelo_y:] = np.where(gruesa > 0, franja, 0)
    # huecos de fondo encerrados (entre brazo y cuerpo, entre las piernas)
    borde = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]]).astype(float)
    parecido = np.linalg.norm(rgb.astype(float) - np.median(borde, axis=0), axis=2) < 22
    etq, n = ndimage.label(parecido)
    if n:
        tam = ndimage.sum(np.ones_like(etq), etq, range(1, n + 1))
        grandes = [i + 1 for i, t in enumerate(tam) if t > 400]
        alfa[np.isin(etq, grandes)] = 0
    # pieza principal
    etq, n = ndimage.label(alfa > 128)
    if n > 1:
        tam = ndimage.sum(np.ones_like(etq), etq, range(1, n + 1))
        alfa[etq != int(np.argmax(tam)) + 1] = 0
    return alfa


def main(d: str) -> None:
    D = Path(d)
    spec = json.loads((D / "elenco.json").read_text())
    fuente = Path(spec["fuente"]) if Path(spec["fuente"]).is_absolute() else D / spec["fuente"]
    suelo = spec["suelo_y"]
    capas: dict[str, dict[str, tuple[np.ndarray, np.ndarray]]] = {}
    caja = [10**9, 10**9, 0, 0]
    for pose, est in spec["poses"].items():
        base = np.asarray(Image.open(fuente / est["media"]).convert("RGB"))
        alfa = silueta(base, suelo)
        ys, xs = np.nonzero(alfa > 20)
        caja = [min(caja[0], int(xs.min())), min(caja[1], int(ys.min())), max(caja[2], int(xs.max())), max(caja[3], int(ys.max()))]
        capas[pose] = {e: (np.asarray(Image.open(fuente / f).convert("RGB")), alfa) for e, f in est.items()}
    H, W = next(iter(capas.values()))["media"][0].shape[:2]
    x0, y0 = max(0, caja[0] - MARGEN), max(0, caja[1] - MARGEN)
    x1, y1 = min(W, caja[2] + MARGEN), min(H, caja[3] + MARGEN)
    rig = {"lienzo": [x1 - x0, y1 - y0], "suelo_y": suelo - y0, "poses": {}}
    for pose, est in capas.items():
        rig["poses"][pose] = {}
        for e, (rgb, alfa) in est.items():
            nombre = f"{pose}_{e}.webp"
            Image.fromarray(np.dstack([rgb, alfa])[y0:y1, x0:x1]).save(D / nombre, quality=92, alpha_quality=100, method=6)
            rig["poses"][pose][e] = nombre
    (D / "rig_poses.json").write_text(json.dumps(rig, indent=1, ensure_ascii=False))
    print("ok", D, "lienzo", rig["lienzo"], "suelo", rig["suelo_y"])


if __name__ == "__main__":
    main(sys.argv[1])
