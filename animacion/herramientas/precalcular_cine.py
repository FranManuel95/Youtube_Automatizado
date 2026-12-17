"""Texturas PRECALCULADAS del motor de cine (public/cine/): grano, niebla, lluvia, hojas y bokeh desenfocados.

El desenfoque de profundidad de campo se hace UNA vez aquí (Gaussian de PIL) y en el vídeo solo se mueven PNG:
nunca un filtro blur() por fotograma. Uso: $PY_VOZ herramientas/precalcular_cine.py  (idempotente, semilla fija).
"""
from __future__ import annotations

import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SAL = Path(__file__).resolve().parent.parent / "public" / "cine"


def _ruido_suave(w: int, h: int, escala: int, semilla: int) -> np.ndarray:
    """Ruido de valor suave y periódico en x (se puede repetir en horizontal), 0-1."""
    rng = np.random.default_rng(semilla)
    gw, gh = max(2, w // escala), max(2, h // escala)
    g = rng.random((gh + 1, gw))
    g = np.concatenate([g, g[:, :1]], axis=1)  # periódico en x
    im = Image.fromarray((g * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(im, dtype=np.float32) / 255.0


def grano() -> None:
    """4 teselas de grano de película (256², gris con alfa) para alternar cada fotograma."""
    for k in range(4):
        rng = np.random.default_rng(100 + k)
        n = rng.normal(0.5, 0.22, (256, 256)).clip(0, 1)
        a = (np.abs(n - 0.5) * 2 * 255).astype(np.uint8)
        c = np.where(n > 0.5, 255, 0).astype(np.uint8)
        Image.fromarray(np.dstack([c, c, c, a])).save(SAL / f"grano_{k}.png", optimize=True)


def niebla() -> None:
    """Banda de niebla (2048×512) periódica en x, bordes verticales suaves."""
    w, h = 2048, 512
    n = 0.55 * _ruido_suave(w, h, 256, 7) + 0.3 * _ruido_suave(w, h, 96, 8) + 0.15 * _ruido_suave(w, h, 40, 9)
    y = np.linspace(-1, 1, h)[:, None]
    perfil = np.exp(-(y ** 2) / 0.18)
    a = ((n - 0.25).clip(0, 1) * 1.6 * perfil).clip(0, 1)
    rgba = np.dstack([np.full((h, w), 235), np.full((h, w), 242), np.full((h, w), 238), a * 255]).astype(np.uint8)
    Image.fromarray(rgba).save(SAL / "niebla.png", optimize=True)


def lluvia(nombre: str, n: int, largo: tuple[int, int], grosor: int, alfa: int, desenfoque: float, semilla: int) -> None:
    """Tesela de lluvia 512×1024 repetible en ambos ejes (las gotas que salen por un borde entran por el otro)."""
    w, h = 512, 1024
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    r = random.Random(semilla)
    for _ in range(n):
        x, y, L = r.uniform(0, w), r.uniform(0, h), r.uniform(*largo)
        dx = L * 0.12  # algo inclinada (viento)
        for ox, oy in ((0, 0), (0, -h), (0, h), (-w, 0), (w, 0)):
            d.line([(x + ox, y + oy), (x + ox - dx, y + oy - L)], fill=(215, 230, 245, alfa), width=grosor)
    if desenfoque:
        im = im.filter(ImageFilter.GaussianBlur(desenfoque))
    im.save(SAL / f"{nombre}.png", optimize=True)


def hoja(nombre: str, semilla: int, desenfoque: float, color: tuple[int, int, int]) -> None:
    """Grupo de hojas tropicales grandes en primer término, desenfocadas (bokeh de cerca), 900×900."""
    w = h = 900
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    r = random.Random(semilla)
    for _ in range(5):
        cx, cy = r.uniform(250, 650), r.uniform(250, 650)
        ang, L, A = r.uniform(0, math.tau), r.uniform(260, 420), r.uniform(80, 140)
        tono = tuple(max(0, min(255, int(c * r.uniform(0.7, 1.1)))) for c in color)
        pts = []
        for k in range(40):  # hoja lanceolada
            t = k / 39
            pts.append((t * L, A * math.sin(math.pi * t) ** 0.8))
        pts += [(x, -y) for x, y in reversed(pts)]
        rot = [(cx + x * math.cos(ang) - y * math.sin(ang), cy + x * math.sin(ang) + y * math.cos(ang)) for x, y in pts]
        d.polygon(rot, fill=(*tono, 255))
        nx, ny = cx + L * math.cos(ang), cy + L * math.sin(ang)
        d.line([(cx, cy), (nx, ny)], fill=(*[min(255, c + 40) for c in tono], 255), width=6)
    im.filter(ImageFilter.GaussianBlur(desenfoque)).save(SAL / f"{nombre}.png", optimize=True)


def bokeh() -> None:
    """Discos de luz desenfocados (sol entre las hojas al fondo), 1080×1080."""
    w = h = 1080
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    r = random.Random(21)
    for _ in range(38):
        x, y, rad = r.uniform(0, w), r.uniform(0, h), r.uniform(14, 60)
        d.ellipse([x - rad, y - rad, x + rad, y + rad], fill=(255, 250, 205, r.randint(40, 110)))
    im.filter(ImageFilter.GaussianBlur(6)).save(SAL / "bokeh.png", optimize=True)


def selva_borrosa() -> None:
    """Plano subjetivo de miope: selva totalmente desenfocada (troncos, copas y claros), 1080×1920."""
    w, h = 1080, 1920
    im = Image.new("RGB", (w, h), (46, 84, 52))
    d = ImageDraw.Draw(im)
    for y in range(h):  # degradado: claro arriba (cielo entre copas), oscuro abajo
        t = y / h
        d.line([(0, y), (w, y)], fill=(int(120 - 80 * t), int(160 - 95 * t), int(110 - 70 * t)))
    r = random.Random(5)
    for _ in range(26):  # copas
        x, y, rad = r.uniform(-100, w + 100), r.uniform(-100, 900), r.uniform(120, 300)
        g = r.randint(70, 130)
        d.ellipse([x - rad, y - rad, x + rad, y + rad * 0.8], fill=(int(g * 0.45), g, int(g * 0.5)))
    for _ in range(9):  # troncos
        x, ancho = r.uniform(0, w), r.uniform(50, 140)
        d.rectangle([x, 500, x + ancho, h], fill=(58, 46, 36))
    for _ in range(14):  # claros de luz
        x, y, rad = r.uniform(0, w), r.uniform(0, 1100), r.uniform(40, 110)
        d.ellipse([x - rad, y - rad, x + rad, y + rad], fill=(235, 240, 190))
    d.rectangle([0, 1500, w, h], fill=(52, 44, 30))  # suelo embarrado
    im.filter(ImageFilter.GaussianBlur(38)).save(SAL / "selva_borrosa.jpg", quality=85)


def main() -> None:
    SAL.mkdir(parents=True, exist_ok=True)
    grano()
    niebla()
    lluvia("lluvia_lejos", 520, (40, 80), 1, 120, 0, 31)
    lluvia("lluvia_medio", 170, (90, 150), 2, 150, 0.6, 32)
    lluvia("lluvia_cerca", 34, (220, 360), 5, 120, 2.2, 33)
    hoja("hojas_cerca_1", 41, 14, (34, 92, 44))
    hoja("hojas_cerca_2", 42, 18, (24, 70, 36))
    hoja("hojas_cerca_3", 43, 10, (52, 110, 50))
    bokeh()
    selva_borrosa()
    tot = sum(p.stat().st_size for p in SAL.iterdir())
    print(f"ok {SAL} · {len(list(SAL.iterdir()))} texturas · {tot / 1e6:.2f} MB")


if __name__ == "__main__":
    main()
