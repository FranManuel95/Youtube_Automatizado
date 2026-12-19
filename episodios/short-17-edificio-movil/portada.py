"""Portada del Short 17 (el edificio de Indiana Bell que movieron con la gente dentro), desde cero.

1) Recorte de Topo con casco de obrero (sorpresa, mirando al edificio):
   python animacion/herramientas/portada_personaje.py short-17 30 output/portadas/recortes/topo_17.png \
          --ajustes episodios/short-17-edificio-movil/portada_personaje.json
2) Composición: python episodios/short-17-edificio-movil/portada.py [SALIDA.png] ["600"] ["PERSONAS DENTRO"] ["¿Y LO MOVIERON?"] [--flecha]
   Variante A: 600 · PERSONAS DENTRO     Variante B: 11.000 · TONELADAS
   --flecha (v3, 19-dic): flecha de giro gigante alrededor del edificio, para que a tamaño móvil se lea que se mueve.
"""

import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

FLECHA = "--flecha" in sys.argv
sys.argv = [a for a in sys.argv if a != "--flecha"]
SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_17_edificio_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "600"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "PERSONAS DENTRO"
SUB = sys.argv[4] if len(sys.argv) > 4 else "¿Y LO MOVIERON?"
RECORTE = RAIZ / "output/portadas/recortes/topo_17.png"

# edificio: 8 pisos, centro x, base (sobre los rodillos)
EX, BASE, ANCHO, PISO, PISOS = 470, 1450, 640, 104, 8
FACHADA, BORDE_F, VENTANA, LUZ = (214, 176, 128), (150, 108, 70), (64, 78, 96), (255, 214, 110)
PIELES = [(255, 214, 170), (224, 170, 120), (180, 120, 80), (250, 196, 150)]
ROPA = [(60, 90, 160), (170, 60, 60), (60, 130, 90), (90, 70, 130), (200, 140, 40)]


def capa() -> Image.Image:
    return Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))


def ciudad(img: Image.Image) -> None:
    """Calle de 1930 al fondo: siluetas de edificios en tono sepia y la acera."""
    c = capa()
    d = ImageDraw.Draw(c)
    rnd = random.Random(17)
    x = -40
    while x < K.W:
        w, h = rnd.randint(150, 260), rnd.randint(380, 760)
        d.rectangle([x, BASE + 20 - h, x + w, BASE + 40], fill=(120, 96, 78), outline=(70, 52, 44), width=5)
        for yy in range(BASE - h + 60, BASE - 20, 70):
            for xx in range(x + 22, x + w - 30, 52):
                d.rectangle([xx, yy, xx + 26, yy + 36], fill=(150, 124, 98) if rnd.random() < 0.7 else (220, 180, 110))
        x += w + rnd.randint(10, 40)
    img.alpha_composite(c.filter(ImageFilter.GaussianBlur(3)))
    d = ImageDraw.Draw(img)
    d.rectangle([0, BASE + 40, K.W, K.H], fill=(84, 74, 70))
    d.rectangle([0, BASE + 40, K.W, BASE + 70], fill=(150, 136, 120))
    for xx in range(-40, K.W, 150):
        d.rectangle([xx, BASE + 300, xx + 80, BASE + 318], fill=(214, 206, 180))


def estela(img: Image.Image) -> None:
    """Líneas de movimiento a la izquierda del edificio (se desplaza hacia la derecha) y polvo en la base."""
    c = capa()
    d = ImageDraw.Draw(c)
    rnd = random.Random(7)
    izq = EX - ANCHO / 2
    for _ in range(16):
        y = rnd.uniform(BASE - PISO * PISOS + 40, BASE - 30)
        largo, g = rnd.uniform(120, 260), rnd.uniform(8, 16)
        x1 = izq - rnd.uniform(20, 60)
        d.rounded_rectangle([x1 - largo, y - g / 2, x1, y + g / 2], radius=g / 2, fill=(255, 250, 230, rnd.randint(150, 230)))
    for _ in range(26):
        x, y, r = rnd.uniform(izq - 120, izq + 260), BASE + rnd.uniform(-10, 60), rnd.uniform(26, 62)
        d.ellipse([x - r, y - r * 0.7, x + r, y + r * 0.7], fill=(226, 206, 170, rnd.randint(120, 200)))
    img.alpha_composite(c.filter(ImageFilter.GaussianBlur(2)))


def gente(d: ImageDraw.ImageDraw, x0: float, y0: float, w: float, h: float, rnd: random.Random) -> None:
    """Dos o tres personas en la ventana (cabeza y hombros), para que se lea «con gente dentro»."""
    n = rnd.choice([2, 2, 3])
    for k in range(n):
        cx = x0 + w * (k + 0.5) / n + rnd.uniform(-4, 4)
        r = min(w / (n * 2.6), 15)
        cy = y0 + h - 18 - r
        d.rounded_rectangle([cx - r * 1.5, cy + r * 0.7, cx + r * 1.5, y0 + h], radius=8, fill=rnd.choice(ROPA))
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=rnd.choice(PIELES), outline=K.TINTA, width=3)


def edificio(img: Image.Image) -> None:
    """Edificio de 8 pisos con ventanas encendidas y gente, montado sobre rodillos y algo inclinado (va rodando)."""
    alto = PISO * PISOS + 90
    w, h = ANCHO + 80, alto + 160
    c = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    x0, top = 40, 40
    d.rectangle([x0, top + 60, x0 + ANCHO, top + alto], fill=FACHADA, outline=K.TINTA, width=9)
    d.rectangle([x0 - 20, top + 40, x0 + ANCHO + 20, top + 80], fill=BORDE_F, outline=K.TINTA, width=8)  # cornisa
    d.rectangle([x0 + ANCHO / 2 - 110, top, x0 + ANCHO / 2 + 110, top + 44], fill=BORDE_F, outline=K.TINTA, width=7)
    d.text((x0 + ANCHO / 2, top + 22), "BELL", font=K.fuente(34), fill=(255, 240, 200), anchor="mm")
    rnd = random.Random(1930)
    vw, vh = 96, 70
    for p in range(PISOS):
        y = top + 100 + p * PISO
        for k in range(5):
            x = x0 + 34 + k * (vw + 26)
            luz = rnd.random() < 0.8
            d.rectangle([x, y, x + vw, y + vh], fill=LUZ if luz else VENTANA, outline=K.TINTA, width=6)
            if luz:
                gente(d, x + 6, y + 6, vw - 12, vh - 8, rnd)
            d.line([(x + vw / 2, y), (x + vw / 2, y + vh)], fill=K.TINTA, width=4)
        d.line([(x0, y + vh + 16), (x0 + ANCHO, y + vh + 16)], fill=BORDE_F, width=6)
    # rodillos y la viga que los une
    yb = top + alto
    d.rectangle([x0 - 10, yb, x0 + ANCHO + 10, yb + 34], fill=(110, 80, 56), outline=K.TINTA, width=7)
    for k in range(8):
        cx = x0 + 30 + k * (ANCHO - 60) / 7
        d.ellipse([cx - 34, yb + 34, cx + 34, yb + 102], fill=(150, 110, 70), outline=K.TINTA, width=7)
        d.line([(cx - 22, yb + 50), (cx + 22, yb + 86)], fill=K.TINTA, width=5)
    c = c.rotate(3, resample=Image.BICUBIC, expand=True, center=(w / 2, h))
    sombra = Image.new("RGBA", c.size, (20, 14, 30, 0))
    sombra.putalpha(c.getchannel("A").point(lambda v: int(v * 0.35)).filter(ImageFilter.GaussianBlur(20)))
    px, py = int(EX - c.width / 2), int(BASE + 70 - c.height)
    img.alpha_composite(sombra, (px + 22, py + 26))
    img.alpha_composite(c, (px, py))


def flecha_giro(img: Image.Image) -> None:
    """Flecha curva gigante (blanca con contorno de tinta) que rodea el edificio por la derecha: «lo están girando»."""
    import math
    c = capa()
    d = ImageDraw.Draw(c)
    cx, cy, r = EX, 1000, 455
    a0, a1 = -56, -12  # grados (0 = derecha, positivo hacia abajo)
    caja = [cx - r, cy - r, cx + r, cy + r]
    d.arc(caja, a0, a1, fill=K.TINTA, width=100)
    d.arc(caja, a0 + 1, a1, fill=(255, 255, 255), width=68)
    # punta en a1, apuntando en la dirección del giro (tangente, sentido horario)
    t = math.radians(a1 - 2)
    px, py = cx + r * math.cos(t), cy + r * math.sin(t)
    tx, ty = -math.sin(t), math.cos(t)          # tangente
    nx, ny = math.cos(t), math.sin(t)           # normal hacia fuera
    def tri(L: float, A: float) -> list[tuple[float, float]]:
        return [(px + tx * L, py + ty * L), (px + nx * A, py + ny * A), (px - nx * A, py - ny * A)]
    d.polygon(tri(190, 120), fill=K.TINTA)
    d.polygon([(x + tx * 6, y + ty * 6) for x, y in tri(150, 86)], fill=(255, 255, 255))
    sombra = Image.new("RGBA", c.size, (20, 14, 30, 0))
    sombra.putalpha(c.getchannel("A").point(lambda v: int(v * 0.35)).filter(ImageFilter.GaussianBlur(14)))
    img.alpha_composite(sombra, (14, 18))
    img.alpha_composite(c.rotate(0))


def main() -> None:
    img = K.degradado([(0.0, (36, 92, 120)), (0.5, (92, 150, 160)), (1.0, (226, 186, 132))])
    sol = capa()
    ImageDraw.Draw(sol).ellipse([760, 420, 1000, 660], fill=(255, 226, 150, 230))
    img.alpha_composite(sol.filter(ImageFilter.GaussianBlur(6)))
    ciudad(img)
    estela(img)
    edificio(img)
    if FLECHA:
        flecha_giro(img)
    K.pegar_figura(img, Image.open(RECORTE), 790, 1570, 540, rot=-6)
    tam = 250 if len(CIFRA) <= 4 else 210
    K.texto_contorno(img, CIFRA, K.W / 2, 205, tam, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 395, 112 if len(LINEA) <= 11 else 92, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 1180, 98, rot=-4)
    K.guardar(img, SALIDA)


main()
