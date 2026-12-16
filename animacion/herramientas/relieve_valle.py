"""Relieve 3D del valle (Short 02): descarga Terrain Tiles y genera relieve.bin, relieve.json e inundacion.png.

Fuente: Terrain Tiles en AWS Open Data (formato Terrarium, z11; datos USGS NED/3DEP en EE. UU.).
Sale del PC: solo peticiones GET anónimas a elevation-tiles-prod.s3.amazonaws.com (48 teselas, ~5 MB, gratis).

Salidas (misma proyección que valle.json, a 10 px/km = píxeles de valle.json / 4):
  relieve.bin     Uint16 little-endian, metros, ancho×alto
  relieve.json    {ancho, alto, pxkm, hmax, fuente}
  inundacion.png  R/G = fracción a lo largo del cauce (16 bits), B = intensidad dentro de la zona inundable

Uso: python relieve_valle.py VALLE.json DIR_TESELAS DIR_SALIDA
"""
from __future__ import annotations

import json
import math
import sys
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image

OESTE, ESTE, SUR, NORTE = -119.42, -118.15, 33.98, 34.62
Z, X0, X1, Y0, Y1 = 11, 344, 351, 813, 818
PX = 10
URL = "https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png"


def descargar(dir_teselas: Path) -> None:
    dir_teselas.mkdir(parents=True, exist_ok=True)
    for x in range(X0, X1 + 1):
        for y in range(Y0, Y1 + 1):
            f = dir_teselas / f"{x}_{y}.png"
            if not f.exists():
                urllib.request.urlretrieve(URL.format(z=Z, x=x, y=y), f)


def mosaico(dir_teselas: Path) -> np.ndarray:
    mos = np.zeros(((Y1 - Y0 + 1) * 256, (X1 - X0 + 1) * 256))
    for x in range(X0, X1 + 1):
        for y in range(Y0, Y1 + 1):
            a = np.asarray(Image.open(dir_teselas / f"{x}_{y}.png").convert("RGB"), float)
            mos[(y - Y0) * 256:(y - Y0 + 1) * 256, (x - X0) * 256:(x - X0 + 1) * 256] = (
                a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768)
    return mos


def relieve(mos: np.ndarray, V: dict) -> np.ndarray:
    esc = V["pxkm"] / PX
    W, H = round(V["ancho"] / esc), round(V["alto"] / esc)
    lat0 = (SUR + NORTE) / 2
    kx, ky = 111.32 * math.cos(math.radians(lat0)), 111.32
    lon = OESTE + (np.arange(W) + 0.5) / PX / kx
    lat = NORTE - (np.arange(H) + 0.5) / PX / ky
    n = 2 ** Z
    tx = ((lon + 180) / 360 * n - X0) * 256
    ty = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - Y0) * 256
    TX, TY = np.meshgrid(tx, ty)
    ix = np.clip(TX.astype(int), 0, mos.shape[1] - 2)
    iy = np.clip(TY.astype(int), 0, mos.shape[0] - 2)
    fx, fy = TX - ix, TY - iy
    h = (mos[iy, ix] * (1 - fx) * (1 - fy) + mos[iy, ix + 1] * fx * (1 - fy)
         + mos[iy + 1, ix] * (1 - fx) * fy + mos[iy + 1, ix + 1] * fx * fy)
    return np.clip(h, 0, 65000)


def inundacion(V: dict, W: int, H: int) -> np.ndarray:
    esc = V["pxkm"] / PX
    P = np.array(V["cauce"]) / esc
    seg = np.hypot(*np.diff(P, axis=0).T)
    acc = np.concatenate([[0], np.cumsum(seg)])
    L = acc[-1]
    GX, GY = np.meshgrid(np.arange(W) + 0.5, np.arange(H) + 0.5)
    best = np.full((H, W), 1e9)
    frac = np.zeros((H, W))
    for k in range(len(P) - 1):
        a, b = P[k], P[k + 1]
        d = b - a
        l2 = max(1e-9, d @ d)
        t = np.clip(((GX - a[0]) * d[0] + (GY - a[1]) * d[1]) / l2, 0, 1)
        dist = np.hypot(GX - a[0] - t * d[0], GY - a[1] - t * d[1])
        m = dist < best
        best[m] = dist[m]
        frac[m] = ((acc[k] + t * np.sqrt(l2)) / L)[m]
    ancho = (0.45 + 1.35 * np.clip((frac - 0.08) / 0.3, 0, 1)) * PX  # semiancho 0,45 → 1,8 km
    dentro = best < ancho
    q = (frac * 65535).astype(int)
    img = np.zeros((H, W, 3), np.uint8)
    img[..., 0] = q >> 8
    img[..., 1] = q & 255
    img[..., 2] = np.where(dentro, np.clip(255 * (1 - best / np.maximum(ancho, 1e-6)), 1, 255), 0).astype(np.uint8)
    return img


def main(valle: str, dir_teselas: str, salida: str) -> None:
    V = json.loads(Path(valle).read_text())
    descargar(Path(dir_teselas))
    h = relieve(mosaico(Path(dir_teselas)), V)
    dst = Path(salida)
    h.astype("<u2").tofile(dst / "relieve.bin")
    Image.fromarray(inundacion(V, h.shape[1], h.shape[0])).save(dst / "inundacion.png")
    (dst / "relieve.json").write_text(json.dumps({
        "ancho": h.shape[1], "alto": h.shape[0], "pxkm": PX, "hmax": float(h.max()),
        "fuente": "Terrain Tiles (AWS Open Data · Mapzen) · USGS NED/3DEP"}))
    print("ok", h.shape, "altura max", round(float(h.max())))


if __name__ == "__main__":
    main(*sys.argv[1:4])
