"""Portada del Short 23 (Harrison Okene: casi tres días en una burbuja de aire), desde cero.

1) Recorte de Chispa con traje de buzo (sorpresa, mirando a la mano):
   cd animacion && python3 herramientas/portada_personaje.py short-23 30 ../output/portadas/recortes/chispa_23.png \
          --ajustes ../episodios/short-23-okene/portada_personaje.json
2) Composición: python3 episodios/short-23-okene/portada.py [SALIDA.png] ["3 DÍAS"] ["BAJO EL MAR"] ["¿Y SEGUÍA VIVO?"]

Composición: agua oscura, el haz de una linterna en diagonal desde abajo a la derecha, y en la luz una mano que sale de
la negrura (izquierda); burbujas que suben; Chispa (buzo) abajo a la derecha, asustada.
"""

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_23_okene_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "3 DÍAS"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "BAJO EL MAR"
SUB = sys.argv[4] if len(sys.argv) > 4 else "¿Y SEGUÍA VIVO?"
RECORTE = RAIZ / "output/portadas/recortes/chispa_23.png"
PIEL, PIEL_D, MANGA = (122, 74, 46), (90, 50, 29), (233, 226, 210)
LINTERNA = (1000, 1700)
MANO = (330, 930)


def capa() -> Image.Image:
    return Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))


def haz(img: Image.Image) -> None:
    ang = math.atan2(MANO[1] - LINTERNA[1], MANO[0] - LINTERNA[0])
    largo, abre = 1500, 0.2
    p1 = (LINTERNA[0] + largo * math.cos(ang - abre), LINTERNA[1] + largo * math.sin(ang - abre))
    p2 = (LINTERNA[0] + largo * math.cos(ang + abre), LINTERNA[1] + largo * math.sin(ang + abre))
    c = capa()
    ImageDraw.Draw(c).polygon([LINTERNA, p1, p2], fill=(210, 240, 250, 95))
    img.alpha_composite(c.filter(ImageFilter.GaussianBlur(18)))
    b = capa()
    ImageDraw.Draw(b).ellipse([MANO[0] - 260, MANO[1] - 220, MANO[0] + 260, MANO[1] + 220], fill=(255, 246, 200, 110))
    img.alpha_composite(b.filter(ImageFilter.GaussianBlur(60)))
    # la linterna
    d = ImageDraw.Draw(img)
    ex, ey = LINTERNA[0] + 120 * math.cos(ang + math.pi), LINTERNA[1] + 120 * math.sin(ang + math.pi)
    d.line([(ex, ey), LINTERNA], fill=(43, 43, 51), width=70)
    d.ellipse([LINTERNA[0] - 42, LINTERNA[1] - 42, LINTERNA[0] + 42, LINTERNA[1] + 42], fill=(255, 243, 176), outline=K.TINTA, width=8)


def mano(img: Image.Image) -> None:
    """Una mano abierta que sale de la oscuridad (izquierda) y se estira hacia la luz (arriba a la derecha)."""
    m = capa()
    d = ImageDraw.Draw(m)
    x, y = MANO
    # manga
    d.polygon([(-60, y - 60), (x - 70, y - 55), (x - 70, y + 55), (-60, y + 75)], fill=MANGA, outline=K.TINTA, width=8)
    # dedos: bases repartidas por el borde de la palma, en abanico hacia la derecha
    for by, tx, ty in [(-48, x + 175, y - 120), (-16, x + 200, y - 50), (16, x + 200, y + 18), (46, x + 170, y + 78)]:
        d.line([(x + 40, y + by), (tx, ty)], fill=K.TINTA, width=50)
    d.line([(x - 10, y - 50), (x + 60, y - 160)], fill=K.TINTA, width=52)  # pulgar
    d.rounded_rectangle([x - 80, y - 70, x + 70, y + 75], radius=50, fill=PIEL, outline=K.TINTA, width=8)
    for by, tx, ty in [(-48, x + 175, y - 120), (-16, x + 200, y - 50), (16, x + 200, y + 18), (46, x + 170, y + 78)]:
        d.line([(x + 40, y + by), (tx, ty)], fill=PIEL, width=34)
        d.ellipse([tx - 17, ty - 17, tx + 17, ty + 17], fill=PIEL)
    d.line([(x - 10, y - 50), (x + 60, y - 160)], fill=PIEL, width=36)
    d.ellipse([x + 60 - 18, y - 160 - 18, x + 60 + 18, y - 160 + 18], fill=PIEL)
    d.arc([x - 50, y - 40, x + 50, y + 60], 200, 330, fill=PIEL_D, width=7)
    img.alpha_composite(m)


def burbujas(img: Image.Image) -> None:
    d = ImageDraw.Draw(img)
    rnd = random.Random(23)
    for _ in range(26):
        x, y, r = rnd.randint(380, 760), rnd.randint(500, 980), rnd.randint(6, 24)
        d.ellipse([x - r, y - r, x + r, y + r], outline=(200, 236, 248), width=5)
    for _ in range(60):
        x, y, r = rnd.randint(0, K.W), rnd.randint(0, K.H), rnd.randint(2, 5)
        d.ellipse([x - r, y - r, x + r, y + r], fill=(160, 205, 225))


def main() -> None:
    img = K.degradado([(0.0, (26, 76, 112)), (0.5, (12, 40, 66)), (1.0, (4, 14, 26))])
    burbujas(img)
    haz(img)
    mano(img)
    K.pegar_figura(img, Image.open(RECORTE), 770, 1560, 560, rot=-5)
    K.texto_contorno(img, CIFRA, K.W / 2, 200, 200, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 390, 120, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 1215, 90, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
