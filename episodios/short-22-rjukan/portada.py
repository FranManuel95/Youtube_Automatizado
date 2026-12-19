"""Portada del Short 22 (Rjukan: el pueblo sin sol que se lo trajo con espejos), desde cero.

1) Recorte de Chispa con gorro y bufanda (sorpresa, brazos arriba, mirando al haz):
   python3 animacion/herramientas/portada_personaje.py short-22 30 output/portadas/recortes/chispa_22.png \
          --ajustes episodios/short-22-rjukan/portada_personaje.json      (desde animacion/, con ../ en las rutas)
2) Composición: python3 episodios/short-22-rjukan/portada.py [SALIDA.png] ["6 MESES"] ["SIN SOL"] ["¿Y CON ESPEJOS?"]

Composición: valle en sombra azul (dos montañas en V con nieve), arriba a la derecha los espejos brillando en la ladera
soleada, un haz dorado que baja en diagonal hasta un óvalo de sol en la plaza nevada, y Chispa dentro del óvalo.
"""

import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_22_rjukan_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "6 MESES"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "SIN SOL"
SUB = sys.argv[4] if len(sys.argv) > 4 else "¿Y CON ESPEJOS?"
RECORTE = RAIZ / "output/portadas/recortes/chispa_22.png"

ROCA, ROCA_D, BOSQUE, NIEVE = (86, 104, 124), (70, 86, 106), (52, 84, 74), (242, 246, 250)
OVALO = (540, 1640, 430, 120)  # cx, cy, rx, ry
ESPEJO = (900, 700)


def capa() -> Image.Image:
    return Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))


def valle(img: Image.Image) -> None:
    d = ImageDraw.Draw(img)
    # montaña del fondo, la del sur (izquierda) y la del norte (derecha, con la parte alta al sol)
    d.polygon([(260, 1500), (420, 860), (560, 720), (720, 880), (860, 1500)], fill=(64, 80, 100), outline=K.TINTA)
    d.polygon([(0, 520), (200, 470), (380, 620), (500, 980), (590, 1500), (0, 1500)], fill=ROCA, outline=K.TINTA, width=8)
    d.polygon([(0, 520), (200, 470), (380, 620), (320, 660), (230, 590), (120, 650), (0, 600)], fill=NIEVE)
    d.polygon([(1080, 420), (900, 500), (790, 800), (700, 1180), (650, 1500), (1080, 1500)], fill=ROCA_D, outline=K.TINTA, width=8)
    d.polygon([(1080, 420), (900, 500), (850, 620), (930, 590), (1000, 650), (1080, 600)], fill=NIEVE)
    sol = capa()
    ImageDraw.Draw(sol).polygon([(1080, 420), (900, 500), (790, 800), (760, 930), (1080, 830)], fill=(255, 205, 90, 130))
    img.alpha_composite(sol)
    d.polygon([(0, 1050), (520, 1130), (590, 1500), (0, 1500)], fill=BOSQUE)
    d.polygon([(1080, 1120), (690, 1240), (650, 1500), (1080, 1500)], fill=BOSQUE)
    # casas con nieve
    rnd = random.Random(22)
    x = -20
    for c in [(184, 58, 46), (225, 178, 62), (244, 241, 234), (47, 110, 155), (184, 58, 46), (244, 241, 234), (225, 178, 62)]:
        w, h = rnd.randint(130, 160), rnd.randint(110, 150)
        d.rectangle([x, 1500 - h, x + w, 1500], fill=c, outline=K.TINTA, width=7)
        d.polygon([(x - 14, 1500 - h), (x + w / 2, 1500 - h - 70), (x + w + 14, 1500 - h)], fill=NIEVE, outline=K.TINTA, width=7)
        d.rectangle([x + w / 2 - 20, 1500 - h + 30, x + w / 2 + 20, 1500 - h + 74], fill=(255, 233, 166), outline=K.TINTA, width=5)
        x += w + 18
    d.rectangle([0, 1500, K.W, K.H], fill=(232, 238, 245))
    d.line([(0, 1500), (K.W, 1500)], fill=K.TINTA, width=8)
    # la sombra del invierno sobre todo el valle (menos la ladera soleada)
    sombra = capa()
    ImageDraw.Draw(sombra).polygon([(0, 700), (1080, 900), (1080, K.H), (0, K.H)], fill=(24, 52, 110, 120))
    img.alpha_composite(sombra)


def haz(img: Image.Image) -> None:
    cx, cy, rx, ry = OVALO
    c = capa()
    d = ImageDraw.Draw(c)
    d.polygon([(ESPEJO[0] - 40, ESPEJO[1]), (ESPEJO[0] + 40, ESPEJO[1]), (cx + rx, cy), (cx - rx, cy)], fill=(255, 236, 150, 120))
    img.alpha_composite(c.filter(ImageFilter.GaussianBlur(10)))
    brillo = capa()
    ImageDraw.Draw(brillo).ellipse([cx - rx * 1.15, cy - ry * 1.5, cx + rx * 1.15, cy + ry * 1.5], fill=(255, 210, 80, 170))
    img.alpha_composite(brillo.filter(ImageFilter.GaussianBlur(40)))
    d = ImageDraw.Draw(img)
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=(255, 222, 96), outline=(240, 170, 40), width=8)
    d.ellipse([cx - rx * 0.6, cy - ry * 0.55, cx + rx * 0.6, cy + ry * 0.55], fill=(255, 244, 190))
    # los tres espejos brillando en la ladera
    for i, (x, y) in enumerate([(ESPEJO[0] - 60, ESPEJO[1] + 26), ESPEJO, (ESPEJO[0] + 60, ESPEJO[1] - 26)]):
        d.line([(x, y), (x, y + 40)], fill=K.TINTA, width=7)
        d.polygon([(x - 34, y - 8), (x + 24, y - 30), (x + 34, y + 12), (x - 24, y + 30)], fill=(230, 244, 255), outline=K.TINTA)
    destello = capa()
    dd = ImageDraw.Draw(destello)
    dd.ellipse([ESPEJO[0] - 110, ESPEJO[1] - 110, ESPEJO[0] + 110, ESPEJO[1] + 110], fill=(255, 255, 230, 150))
    img.alpha_composite(destello.filter(ImageFilter.GaussianBlur(30)))
    d = ImageDraw.Draw(img)
    for a in range(0, 360, 45):
        import math
        r1, r2 = 50, 120 if a % 90 == 0 else 85
        d.line([(ESPEJO[0] + r1 * math.cos(math.radians(a)), ESPEJO[1] + r1 * math.sin(math.radians(a))),
                (ESPEJO[0] + r2 * math.cos(math.radians(a)), ESPEJO[1] + r2 * math.sin(math.radians(a)))], fill=(255, 255, 255), width=8)


def main() -> None:
    img = K.degradado([(0.0, (70, 130, 196)), (0.55, (150, 194, 230)), (1.0, (214, 232, 246))])
    valle(img)
    haz(img)
    K.pegar_figura(img, Image.open(RECORTE), 470, 1430, 560, rot=4)
    K.texto_contorno(img, CIFRA, K.W / 2, 200, 190 if len(CIFRA) <= 7 else 160, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 385, 130, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 1030, 92, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
