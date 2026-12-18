"""Portada del Short 21 (la botella de luz de Alfredo Moser), con el flujo desde cero del canal.

1) Recorte de Topo (sorpresa, mirando hacia arriba):
   python animacion/herramientas/portada_personaje.py short-21 30 output/portadas/recortes/topo_21.png \
          --ajustes episodios/short-21-botella-luz/portada_personaje.json
2) Composición: python episodios/short-21-botella-luz/portada.py [SALIDA.png] ["1 BOTELLA"] ["¿Y DA LUZ?"]
"""

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_21_botella_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "1 BOTELLA"
SUB = sys.argv[3] if len(sys.argv) > 3 else "¿Y DA LUZ?"
RECORTE = RAIZ / "output/portadas/recortes/topo_21.png"
BX, TECHO = 540, 175  # botella: centro x y línea del tejado


def capa() -> Image.Image:
    return Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))


def tejado(img: Image.Image) -> None:
    """Tejado de chapa ondulada visto desde dentro, con la viga de madera."""
    c = capa()
    d = ImageDraw.Draw(c)
    d.rectangle([0, 0, K.W, TECHO], fill=(58, 56, 66))
    for x in range(-40, K.W + 40, 54):
        d.rectangle([x, 0, x + 24, TECHO], fill=(74, 72, 84))
    d.rectangle([0, TECHO - 26, K.W, TECHO + 12], fill=(92, 58, 34), outline=K.TINTA, width=6)
    img.alpha_composite(c)


def haz(img: Image.Image) -> None:
    """Cono de luz que baja de la botella, con núcleo más brillante y motas de polvo."""
    for ancho, alfa, blur, col in ((560, 130, 40, (255, 214, 120)), (330, 130, 26, (255, 236, 170)), (150, 100, 16, (255, 250, 220))):
        c = capa()
        ImageDraw.Draw(c).polygon([(BX - 100, TECHO + 330), (BX + 100, TECHO + 330), (BX + ancho, K.H), (BX - ancho, K.H)],
                                  fill=(*col, alfa))
        img.alpha_composite(c.filter(ImageFilter.GaussianBlur(blur)))
    c = capa()
    d = ImageDraw.Draw(c)
    rnd = random.Random(21)
    for _ in range(110):
        y = rnd.uniform(TECHO + 260, K.H - 80)
        x = BX + rnd.uniform(-1, 1) * (70 + (y - TECHO) * 0.28)
        r = rnd.uniform(2, 5)
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 246, 200, rnd.randint(90, 200)))
    img.alpha_composite(c)


def botella(img: Image.Image) -> None:
    """Botella de 2 L encendida atravesando el tejado (como la de Moser), con halo y rayos."""
    top, base, an = TECHO - 10, TECHO + 360, 124
    cy = (top + base) / 2 + 40
    halo = capa()
    ImageDraw.Draw(halo).ellipse([BX - 330, cy - 300, BX + 330, cy + 300], fill=(255, 236, 150, 200))
    img.alpha_composite(halo.filter(ImageFilter.GaussianBlur(70)))
    rayos = capa()
    dr = ImageDraw.Draw(rayos)
    for k in range(14):
        ang = math.radians(15 + k * (150 / 13))
        x0, y0 = BX + math.cos(ang) * 170, cy + math.sin(ang) * 210
        x1, y1 = BX + math.cos(ang) * 330, cy + math.sin(ang) * 380
        dr.line([(x0, y0), (x1, y1)], fill=(255, 246, 190, 210), width=12)
    img.alpha_composite(rayos.filter(ImageFilter.GaussianBlur(3)))
    c = capa()
    d = ImageDraw.Draw(c)
    cuerpo = [(BX - 30, top), (BX + 30, top), (BX + 36, top + 42), (BX + an, top + 135), (BX + an, base - 34),
              (BX + an - 30, base), (BX - an + 30, base), (BX - an, base - 34), (BX - an, top + 135), (BX - 36, top + 42)]
    d.polygon(cuerpo, fill=(230, 250, 255), outline=K.TINTA, width=9)
    d.polygon([(BX - an + 18, top + 165), (BX + an - 18, top + 165), (BX + an - 18, base - 24), (BX - an + 18, base - 24)],
              fill=(255, 250, 205))
    d.ellipse([BX - 70, cy - 60, BX + 70, cy + 80], fill=(255, 255, 245))
    d.rectangle([BX - an + 34, top + 180, BX - an + 58, base - 56], fill=(255, 255, 255))
    for y in (top + 205, top + 275):
        d.line([(BX - an + 10, y), (BX + an - 10, y)], fill=(170, 210, 230), width=5)
    d.ellipse([BX - 150, TECHO - 30, BX + 150, TECHO + 18], fill=(150, 150, 158), outline=K.TINTA, width=7)
    img.alpha_composite(c)


def main() -> None:
    img = K.degradado([(0.0, (22, 20, 38)), (0.45, (44, 34, 40)), (1.0, (74, 52, 34))])
    tejado(img)
    haz(img)
    botella(img)
    topo = Image.open(RECORTE)
    K.pegar_figura(img, topo, BX + 10, 1530, 860, rot=4)
    tam = 190 if len(CIFRA) <= 9 else 142
    K.texto_contorno(img, CIFRA, K.W / 2, 760, tam)
    K.sello(img, SUB, K.W / 2, 965, 112, rot=-4)
    K.guardar(img, SALIDA)


main()
