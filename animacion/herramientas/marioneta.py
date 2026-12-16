"""Convierte el diseño de un personaje (una imagen) en capas para animarlo como marioneta en Remotion.

Lee DIR/rig.json y DIR/original.png y escribe:
  DIR/cuerpo.png   personaje sin fondo, sin cabeza (conserva una franja de solape bajo el cuello)
  DIR/cabeza.png   solo la cabeza, con la boca original borrada (la boca se dibuja animada en el componente)
  DIR/<brazo>.png  un brazo articulado (rig.brazos), con su hueco relleno en cuerpo.png
  DIR/piel.json    color de piel medido junto a la boca (para párpados y boca cerrada)

Fondo: relleno por inundación desde los bordes con tolerancia de color (el generador pinta un fondo liso).
Uso: python marioneta.py DIR   (con /home/user/.venv-gen: numpy, scipy, opencv, PIL)
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage


def quitar_fondo(rgb: np.ndarray, tol: float = 30.0) -> np.ndarray:
    """Máscara alfa (0-255) del personaje: fuera todo lo parecido al color del borde y conectado con él."""
    borde = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]]).astype(float)
    fondo = np.median(borde, axis=0)
    parecido = np.linalg.norm(rgb.astype(float) - fondo, axis=2) < tol
    etiquetas, _ = ndimage.label(parecido)
    tocan = set(np.unique(np.concatenate([etiquetas[0], etiquetas[-1], etiquetas[:, 0], etiquetas[:, -1]]))) - {0}
    es_fondo = np.isin(etiquetas, list(tocan))
    alfa = (~es_fondo).astype(np.uint8) * 255
    alfa = cv2.morphologyEx(alfa, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    return cv2.GaussianBlur(alfa, (3, 3), 0)


def poligono(tam: tuple[int, int], pts: list[list[int]], dy: int = 0) -> np.ndarray:
    m = Image.new("L", tam, 0)
    ImageDraw.Draw(m).polygon([(x, y + dy) for x, y in pts], fill=255)
    return np.asarray(m) > 0


def main(d: str) -> None:
    D = Path(d)
    rig = json.loads((D / "rig.json").read_text())
    rgb = np.asarray(Image.open(D / "original.png").convert("RGB")).copy()
    H, W = rgb.shape[:2]
    alfa = quitar_fondo(rgb)

    # zonas a borrar (objetos flotantes): solo los píxeles claros, no la manga que pueda asomar
    for b in rig.get("borrar", []):
        x0, y0, x1, y1 = b["caja"]
        zona = rgb[y0:y1, x0:x1].astype(int)
        claro = zona.mean(axis=2) > 150
        alfa[y0:y1, x0:x1][claro] = 0
    # sombra del suelo: oscura y por debajo de los zapatos
    y = rig["suelo_y"]
    bajo = rgb[y:].astype(int)
    sombra = (bajo[..., 2] > bajo[..., 0] + 15) & (bajo.mean(axis=2) < 110)
    alfa[y:][sombra] = 0
    # huecos de fondo encerrados (entre las piernas, tras quitar la sombra): parecidos al fondo y pegados a lo transparente
    borde = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]]).astype(float)
    parecido = np.linalg.norm(rgb.astype(float) - np.median(borde, axis=0), axis=2) < 30
    etq, _ = ndimage.label(parecido)
    vacio = cv2.dilate((alfa < 20).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
    alfa[np.isin(etq, list(set(np.unique(etq[vacio & parecido])) - {0}))] = 0
    # quedarse con la pieza principal (descarta restos sueltos)
    etiquetas, n = ndimage.label(alfa > 128)
    if n > 1:
        tam = ndimage.sum(np.ones_like(etiquetas), etiquetas, range(1, n + 1))
        alfa[etiquetas != (int(np.argmax(tam)) + 1)] = 0

    # boca: borrar la original con un degradado de la piel de arriba a la de abajo (la boca se dibuja animada)
    cx, cy, rx, ry = rig["boca"]["elipse"]
    piel = np.median(rgb[cy - ry - 8:cy - ry - 2, cx - rx // 2:cx + rx // 2].reshape(-1, 3), axis=0).astype(int)
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=255)
    abajo = np.median(rgb[cy + ry + 2:cy + ry + 8, cx - rx // 2:cx + rx // 2].reshape(-1, 3), axis=0)
    t = np.clip((np.arange(H) - (cy - ry)) / (2 * ry), 0, 1)[:, None, None]
    degradado = piel[None, None, :] * (1 - t) + abajo[None, None, :] * t  # de la piel de arriba a la de abajo
    m = cv2.GaussianBlur(np.asarray(m).astype(float) / 255, (11, 11), 0)[..., None]
    rgb_cabeza = (rgb * (1 - m) + degradado * m).astype(np.uint8)

    cab = poligono((W, H), rig["corte_cabeza"])
    cab_sube = poligono((W, H), rig["corte_cabeza"], dy=-rig["solape"])
    a_cab = np.where(cab, alfa, 0).astype(np.uint8)
    a_cuerpo = np.where(cab_sube, 0, alfa).astype(np.uint8)
    # brazos articulados: capa propia y, en el cuerpo, el hueco que dejan relleno con el color de la chaqueta
    rgb_cuerpo = rgb.copy()
    for br in rig.get("brazos", []):
        en_brazo = poligono((W, H), br["poligono"]) & (alfa > 0)
        Image.fromarray(np.dstack([rgb, np.where(en_brazo, alfa, 0).astype(np.uint8)])).save(D / f"{br['nombre']}.png", optimize=True)
        (x0, y0), (x1, y1) = br["muestra_color"]
        color = np.median(rgb[y0:y1, x0:x1].reshape(-1, 3), axis=0).astype(np.uint8)
        relleno = poligono((W, H), br["relleno"]) & en_brazo
        rgb_cuerpo[relleno] = color
        a_cuerpo[en_brazo & ~relleno] = 0
        alfa_relleno = np.zeros((H, W), np.uint8)
        alfa_relleno[relleno] = 255
        trazo = Image.new("L", (W, H), 0)
        ImageDraw.Draw(trazo).line([tuple(p) for p in br["borde"]], fill=255, width=6, joint="curve")
        tinta = (np.asarray(trazo) > 0) & (en_brazo | (alfa_relleno > 0))
        rgb_cuerpo[tinta] = (34, 30, 48)
        a_cuerpo[tinta] = 255
    # restos sueltos que quedan en el cuerpo al sacar los brazos
    etq, n = ndimage.label(a_cuerpo > 128)
    if n > 1:
        tam = ndimage.sum(np.ones_like(etq), etq, range(1, n + 1))
        a_cuerpo[(etq > 0) & (etq != int(np.argmax(tam)) + 1)] = 0
    Image.fromarray(np.dstack([rgb_cabeza, a_cab])).save(D / "cabeza.png", optimize=True)
    Image.fromarray(np.dstack([rgb_cuerpo, a_cuerpo])).save(D / "cuerpo.png", optimize=True)
    hexa = "#%02X%02X%02X" % tuple(int(v) for v in piel)
    (D / "piel.json").write_text(json.dumps({"piel": hexa}))
    print("ok", D, "piel", hexa, "píxeles personaje", int((alfa > 128).sum()))


if __name__ == "__main__":
    main(sys.argv[1])
