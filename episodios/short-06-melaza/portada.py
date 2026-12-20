"""Portada del Short 06 (la ola de melaza de Boston, 1919), desde cero.

1) Recorte de Topo huyendo, asustado y mirando atrás:
   python animacion/herramientas/portada_personaje.py short-06 40 output/portadas/recortes/topo_06.png \
          --ajustes episodios/short-06-melaza/portada_personaje.json
2) Composición: python episodios/short-06-melaza/portada.py [SALIDA.png]

Datos (tabla de verificación de guion.md): 2,3 millones de galones ≈ 8,7 millones de litros (boston.gov).
Se pone «8,7 MILLONES» y no «9» para no redondear al alza. Sin víctimas en pantalla.
"""

import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_06_melaza_v2.png"
RECORTE = RAIZ / "output/portadas/recortes/topo_06.png"
SUELO = 1640
MELAZA_OSC, MELAZA, MELAZA_CLARA, BRILLO = (58, 26, 10), (104, 50, 18), (160, 86, 34), (232, 168, 96)


def capa() -> Image.Image:
    return Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))


def bezier(p0, p1, p2, p3, n: int = 40) -> list[tuple[float, float]]:
    pts = []
    for i in range(n + 1):
        t = i / n
        u = 1 - t
        pts.append((u**3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t**3 * p3[0],
                    u**3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t**3 * p3[1]))
    return pts


def ciudad(img: Image.Image) -> None:
    """North End de 1919: bloques de ladrillo al fondo, la calle y el tren elevado (verde) con un tramo doblado."""
    c = capa()
    d = ImageDraw.Draw(c)
    rnd = random.Random(1919)
    x = -30
    while x < K.W:
        w, h = rnd.randint(170, 280), rnd.randint(520, 860)
        col = rnd.choice([(178, 86, 62), (160, 98, 72), (192, 120, 84), (146, 74, 58)])
        d.rectangle([x, SUELO - h, x + w, SUELO], fill=col, outline=K.TINTA, width=6)
        d.rectangle([x - 8, SUELO - h - 18, x + w + 8, SUELO - h + 10], fill=(110, 60, 46), outline=K.TINTA, width=5)
        for yy in range(SUELO - h + 50, SUELO - 120, 92):
            for xx in range(x + 24, x + w - 44, 62):
                d.rectangle([xx, yy, xx + 34, yy + 52], fill=(255, 226, 150) if rnd.random() < 0.3 else (84, 96, 118),
                            outline=K.TINTA, width=4)
        x += w + rnd.randint(4, 24)
    img.alpha_composite(c.filter(ImageFilter.GaussianBlur(1.5)))
    # calle
    d = ImageDraw.Draw(img)
    d.rectangle([0, SUELO, K.W, K.H], fill=(118, 104, 92))
    d.rectangle([0, SUELO, K.W, SUELO + 26], fill=(170, 156, 136))
    rnd = random.Random(5)
    for yy in range(SUELO + 50, K.H, 46):
        for xx in range(-40 + (yy // 46 % 2) * 40, K.W, 80):
            d.rounded_rectangle([xx, yy, xx + 70, yy + 36], radius=10, fill=(132, 118, 104), outline=(96, 84, 74), width=3)
    # tren elevado: viga de celosía sobre pilares; el tramo de la izquierda, doblado por la ola
    e = capa()
    d = ImageDraw.Draw(e)
    VERDE, VERDE_OSC = (70, 128, 92), (44, 90, 64)
    y0, y1 = 860, 960
    for px in (140, 520, 900):
        d.rectangle([px - 22, y1, px + 22, SUELO], fill=VERDE_OSC, outline=K.TINTA, width=6)
    d.rectangle([-20, y0, K.W + 20, y0 + 26], fill=VERDE, outline=K.TINTA, width=6)
    d.rectangle([-20, y1 - 26, K.W + 20, y1], fill=VERDE, outline=K.TINTA, width=6)
    for xx in range(-20, K.W + 20, 70):
        d.line([(xx, y0 + 20), (xx + 35, y1 - 20)], fill=VERDE_OSC, width=9)
        d.line([(xx + 35, y1 - 20), (xx + 70, y0 + 20)], fill=VERDE_OSC, width=9)
    img.alpha_composite(e)


def ola(img: Image.Image) -> None:
    """La ola de melaza: masa marrón brillante con la cresta rizada (remolino), franjas de brillo, goterones y
    salpicaduras. Rompe de izquierda a derecha sobre la calle."""
    cx, cy = 640, 690  # centro del rizo de la cresta
    cuerpo = ([(-80, SUELO + 140), (-80, 760)]
              + bezier((-80, 760), (120, 600), (360, 470), (600, 500))
              + bezier((600, 500), (760, 520), (850, 640), (830, 760))
              + bezier((830, 760), (815, 860), (740, 900), (690, 880))
              + bezier((690, 880), (760, 1100), (800, 1420), (1020, SUELO + 140)))
    masc = Image.new("L", (K.W, K.H), 0)
    ImageDraw.Draw(masc).polygon(cuerpo, fill=255)
    grad = K.degradado([(0.0, BRILLO), (0.25, MELAZA_CLARA), (0.5, MELAZA), (1.0, MELAZA_OSC)])
    sombra = Image.new("RGBA", (K.W, K.H), (20, 10, 4, 0))
    sombra.putalpha(masc.point(lambda v: int(v * 0.45)).filter(ImageFilter.GaussianBlur(26)))
    img.alpha_composite(sombra, (30, 30))
    img.paste(grad, (0, 0), masc)
    # franjas de brillo que siguen el lomo de la ola (capas de líquido espeso)
    c = capa()
    d = ImageDraw.Draw(c)
    for k, off in enumerate((70, 150, 240, 340)):
        pts = bezier((-80, 760 + off), (120, 600 + off), (330, 480 + off * 0.9), (560 + off * 0.2, 520 + off * 0.8), 30)
        d.line(pts, fill=(*BRILLO, 200 - k * 35), width=18 - k * 3, joint="curve")
    img.alpha_composite(Image.composite(c, capa(), masc))
    d = ImageDraw.Draw(img)
    # el rizo: tubo oscuro y remolino de bandas claras
    d.ellipse([cx - 150, cy - 140, cx + 150, cy + 150], fill=MELAZA_OSC, outline=K.TINTA, width=9)
    for r, col, w, a0 in ((118, MELAZA_CLARA, 26, 160), (78, BRILLO, 20, 200), (40, MELAZA_CLARA, 16, 240)):
        d.arc([cx - r, cy - r, cx + r, cy + r], a0, a0 + 250, fill=col, width=w)
    # labio de la cresta: media luna que envuelve el rizo por arriba y cae por delante, con espuma clara
    import math
    def arco(r: float, a0: float, a1: float, n: int = 40) -> list[tuple[float, float]]:
        return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * k / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * k / n)))
                for k in range(n + 1)]
    labio = arco(180, 185, 445) + arco(112, 445, 185)
    d.polygon(labio, fill=MELAZA_CLARA)
    d.line(arco(160, 200, 400, 30), fill=BRILLO, width=18, joint="curve")
    d.line(labio + [labio[0]], fill=K.TINTA, width=9, joint="curve")
    d.line(cuerpo + [cuerpo[0]], fill=K.TINTA, width=10, joint="curve")
    # goterones que cuelgan del labio
    for gx, gl in ((700, 90), (660, 60), (740, 130)):
        d.rounded_rectangle([gx - 13, 830, gx + 13, 830 + gl], radius=13, fill=MELAZA_CLARA, outline=K.TINTA, width=5)
        d.ellipse([gx - 19, 820 + gl, gx + 19, 858 + gl], fill=MELAZA_CLARA, outline=K.TINTA, width=5)
    # salpicaduras que salen disparadas hacia delante (derecha) desde la cresta y el pie
    rnd = random.Random(11)
    for _ in range(22):
        x, y, r = rnd.uniform(840, 1070), rnd.uniform(470, 900), rnd.uniform(9, 28)
        d.ellipse([x - r, y - r, x + r * 1.4, y + r], fill=rnd.choice([MELAZA, MELAZA_CLARA]), outline=K.TINTA, width=4)
    for _ in range(10):
        x, y, r = rnd.uniform(960, 1080), rnd.uniform(SUELO - 160, SUELO + 40), rnd.uniform(10, 24)
        d.ellipse([x - r, y - r, x + r * 1.4, y + r], fill=MELAZA, outline=K.TINTA, width=4)


def estela(img: Image.Image, cx: float, cy: float) -> None:
    """Líneas de movimiento horizontales detrás de Topo (corre hacia la derecha)."""
    c = capa()
    d = ImageDraw.Draw(c)
    rnd = random.Random(3)
    for _ in range(12):
        y = cy + rnd.uniform(-260, 240)
        largo, g = rnd.uniform(140, 300), rnd.uniform(9, 16)
        x1 = cx - 230 - rnd.uniform(0, 80)
        d.rounded_rectangle([x1 - largo, y - g / 2, x1, y + g / 2], radius=g / 2, fill=(255, 250, 235, rnd.randint(170, 240)))
    img.alpha_composite(c.filter(ImageFilter.GaussianBlur(1.5)))


def main() -> None:
    img = K.degradado([(0.0, (96, 170, 222)), (0.45, (170, 214, 236)), (0.8, (250, 226, 176)), (1.0, (250, 226, 176))])
    sol = capa()
    ImageDraw.Draw(sol).ellipse([800, 520, 1000, 720], fill=(255, 238, 170, 235))
    img.alpha_composite(sol.filter(ImageFilter.GaussianBlur(5)))
    img.alpha_composite(K.nubes([(870, 470, 70), (180, 430, 60)], desenfoque=2, alfa=230))
    ciudad(img)
    ola(img)
    estela(img, 800, 1500)
    K.pegar_figura(img, Image.open(RECORTE), 800, 1500, 540, rot=-7)
    K.texto_contorno(img, "8,7 MILLONES", K.W / 2, 292, 150, rot=-3)
    K.texto_contorno(img, "DE LITROS", K.W / 2, 452, 118, relleno=(255, 255, 255), rot=-3)
    K.sello(img, "¿DE MELAZA?", K.W / 2, 1110, 104, rot=-5)
    K.guardar(img, SALIDA)


main()
