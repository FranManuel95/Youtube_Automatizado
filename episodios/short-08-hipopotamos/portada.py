"""Portada del Short 08 (los hipopótamos de Colombia), desde cero.

1) Recortes (hipopótamo embistiendo con la boca abierta y Chispa huyendo):
   python animacion/herramientas/portada_personaje.py short-08 10 output/portadas/recortes/hipo_08.png \
          --ajustes episodios/short-08-hipopotamos/portada_hipo.json
   python animacion/herramientas/portada_personaje.py short-08 40 output/portadas/recortes/chispa_08.png \
          --ajustes episodios/short-08-hipopotamos/portada_personaje.json
2) Composición: python episodios/short-08-hipopotamos/portada.py [SALIDA.png]

Datos (tabla de verificación de guion.md): cuatro hipopótamos introducidos en los años ochenta (Rev. Acad. Colomb.
Cienc. 2024, MinAmbiente) y hoy «cerca de 260» (MinAmbiente, 24-nov-2026, estimación). El sello «¿EN COLOMBIA?»
completa el título («¿Y si asoma un hipopótamo en tu río?») sin repetirlo.
"""

import random
import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_08_hipopotamos_v2.png"
HIPO = RAIZ / "output/portadas/recortes/hipo_08.png"
CHISPA = RAIZ / "output/portadas/recortes/chispa_08.png"
AGUA = 1300  # línea del agua


def capa() -> Image.Image:
    return Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))


def solo_lo_grande(fig: Image.Image) -> Image.Image:
    """Quita los restos sueltos del recorte (polvo de la carrera): deja solo la mancha opaca más grande."""
    paso = 4
    a = np.asarray(fig.getchannel("A"))[::paso, ::paso] > 60
    h, w = a.shape
    etiqueta = np.zeros((h, w), np.int32)
    tam = [0]
    for y0 in range(h):
        for x0 in range(w):
            if a[y0, x0] and not etiqueta[y0, x0]:
                n = len(tam)
                tam.append(0)
                cola = deque([(y0, x0)])
                etiqueta[y0, x0] = n
                while cola:
                    y, x = cola.popleft()
                    tam[n] += 1
                    for yy, xx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                        if 0 <= yy < h and 0 <= xx < w and a[yy, xx] and not etiqueta[yy, xx]:
                            etiqueta[yy, xx] = n
                            cola.append((yy, xx))
    grande = int(np.argmax(tam))
    masc = Image.fromarray(((etiqueta == grande) * 255).astype(np.uint8)).resize(fig.size, Image.NEAREST)
    masc = masc.filter(ImageFilter.MaxFilter(9))
    out = fig.copy()
    out.putalpha(Image.fromarray(np.minimum(np.asarray(fig.getchannel("A")), np.asarray(masc))))
    return out.crop(out.getchannel("A").getbbox())


def selva(img: Image.Image) -> None:
    """Orilla del Magdalena: dos capas de selva redondeada y alguna palmera, detrás del río."""
    for capa_n, (y_base, col, borde, semilla) in enumerate(((AGUA - 180, (64, 150, 92), (40, 110, 70), 2),
                                                            (AGUA - 40, (44, 128, 74), (28, 92, 56), 9))):
        c = capa()
        d = ImageDraw.Draw(c)
        rnd = random.Random(semilla)
        x = -60
        while x < K.W + 60:
            r = rnd.randint(70, 130)
            d.ellipse([x - r, y_base - r * 1.6, x + r, y_base + r], fill=col, outline=borde, width=6)
            x += rnd.randint(60, 110)
        d.rectangle([0, y_base, K.W, AGUA + 10], fill=col)
        img.alpha_composite(c.filter(ImageFilter.GaussianBlur(2.5 - capa_n)))
    d = ImageDraw.Draw(img)
    for px, alto in ((930, 520), (130, 430)):  # palmeras
        d.line([(px, AGUA - 60), (px + 30, AGUA - alto)], fill=(120, 86, 56), width=22)
        for ang in range(0, 360, 60):
            import math
            ex = px + 30 + 150 * math.cos(math.radians(ang))
            ey = AGUA - alto + 70 * math.sin(math.radians(ang)) + 40
            d.line([(px + 30, AGUA - alto), (ex, ey)], fill=(52, 140, 70), width=26)


def rio(img: Image.Image) -> None:
    agua = K.degradado([(0.0, (70, 170, 200)), (0.68, (70, 170, 200)), (1.0, (36, 112, 150))])
    masc = Image.new("L", (K.W, K.H), 0)
    ImageDraw.Draw(masc).rectangle([0, AGUA, K.W, K.H], fill=255)
    img.paste(agua, (0, 0), masc)
    d = ImageDraw.Draw(img)
    rnd = random.Random(4)
    for _ in range(34):
        x, y, l = rnd.uniform(-40, K.W), rnd.uniform(AGUA + 30, K.H), rnd.uniform(60, 180)
        d.rounded_rectangle([x, y, x + l, y + 9], radius=4, fill=(190, 236, 246))


def orilla(img: Image.Image) -> None:
    """Orilla de barro abajo a la derecha, por donde huye Chispa (va por delante del agua)."""
    d = ImageDraw.Draw(img)
    borde = [(600, K.H), (720, 1730), (900, 1660), (K.W, 1640)]
    d.polygon(borde + [(K.W, K.H)], fill=(170, 128, 86))
    d.line(borde, fill=K.TINTA, width=8)
    rnd = random.Random(8)
    for _ in range(12):
        x, y = rnd.uniform(760, 1060), rnd.uniform(1720, 1900)
        d.ellipse([x - 16, y - 7, x + 16, y + 7], fill=(140, 102, 66))


def agua_delante(img: Image.Image, frente: float, y: float) -> None:
    """Agua que tapa las patas del hipopótamo, corona de salpicadura en la línea del agua y gotas que saltan por
    delante de la boca (sale del río embistiendo)."""
    c = capa()
    d = ImageDraw.Draw(c)
    d.rectangle([0, y, K.W, K.H], fill=(70, 170, 200, 240))
    d.line([(x, y + 12 * ((x // 45) % 2)) for x in range(0, K.W + 45, 45)], fill=(220, 246, 252), width=10)
    rnd = random.Random(21)
    # corona: puntas blancas que suben desde el agua alrededor del pecho y las patas
    for k in range(16):
        x = frente - 520 + k * 46 + rnd.uniform(-10, 10)
        alto = rnd.uniform(60, 170) * (1.4 if k > 10 else 1)
        d.polygon([(x - 26, y + 16), (x + rnd.uniform(-12, 12), y - alto), (x + 26, y + 16)], fill=(240, 252, 255))
        d.ellipse([x - 13, y - alto - 30, x + 13, y - alto - 4], fill=(240, 252, 255))
    # gotas que saltan por delante (hacia la derecha) y algo por detrás
    for _ in range(18):
        x, yy, r = rnd.uniform(frente - 60, frente + 230), rnd.uniform(y - 380, y - 40), rnd.uniform(8, 22)
        d.ellipse([x - r, yy - r, x + r, yy + r], fill=(240, 252, 255), outline=(110, 180, 210), width=3)
    for _ in range(6):
        x, yy, r = rnd.uniform(0, 140), rnd.uniform(y - 200, y - 30), rnd.uniform(8, 18)
        d.ellipse([x - r, yy - r, x + r, yy + r], fill=(240, 252, 255), outline=(110, 180, 210), width=3)
    img.alpha_composite(c)


def main() -> None:
    img = K.degradado([(0.0, (62, 160, 226)), (0.4, (150, 214, 240)), (0.62, (226, 240, 220)), (1.0, (226, 240, 220))])
    sol = capa()
    ImageDraw.Draw(sol).ellipse([780, 470, 990, 680], fill=(255, 236, 150, 235))
    img.alpha_composite(sol.filter(ImageFilter.GaussianBlur(5)))
    img.alpha_composite(K.nubes([(240, 560, 64), (860, 760, 52)], desenfoque=2, alfa=230))
    selva(img)
    rio(img)
    hipo = solo_lo_grande(Image.open(HIPO))
    K.pegar_figura(img, hipo, 410, 1290, 1040, rot=8)
    agua_delante(img, 720, 1500)
    orilla(img)
    K.pegar_figura(img, Image.open(CHISPA), 910, 1680, 330, rot=-8)
    K.texto_contorno(img, "DE 4 A 260", K.W / 2, 294, 190, rot=-3)
    K.texto_contorno(img, "HIPOPÓTAMOS", K.W / 2, 479, 116, relleno=(255, 255, 255), rot=-3)
    K.sello(img, "¿EN COLOMBIA?", K.W / 2, 800, 100, rot=-4)
    K.guardar(img, SALIDA)


main()
