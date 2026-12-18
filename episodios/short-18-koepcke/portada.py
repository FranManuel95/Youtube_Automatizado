"""Portada del Short 18 (la publicada: «3 KM ¿Y SOBREVIVIÓ?»). Ejemplo de referencia del flujo de portadas.

1) Recorte de Topo (fotograma 102: grito con los brazos arriba, atado a la fila de asientos):
   python animacion/herramientas/portada_personaje.py short-18 102 output/portadas/recortes/topo_18.png \
          --ajustes episodios/short-18-koepcke/portada_personaje.json
2) Composición: python episodios/short-18-koepcke/portada.py [SALIDA.png] ["¿Y SOBREVIVIÓ?"]
"""

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_18_koepcke_v2b.png"
SUB = sys.argv[2] if len(sys.argv) > 2 else "¿Y SOBREVIVIÓ?"
RECORTE = RAIZ / "output/portadas/recortes/topo_18.png"


def selva_cenital(w: int = 2600, h: int = 1700) -> Image.Image:
    """Selva vista desde arriba: copas redondas con contorno y un río serpenteante."""
    rnd = random.Random(7)
    t = Image.new("RGB", (w, h), (24, 70, 40))
    d = ImageDraw.Draw(t)
    rio = lambda y: w * 0.30 + 260 * math.sin(y / 260)  # noqa: E731
    d.line([(int(rio(y)), y) for y in range(-50, h + 50, 20)], fill=(140, 190, 205), width=38)
    verdes = [(46, 125, 62), (60, 150, 70), (38, 108, 55), (76, 170, 80), (52, 138, 66)]
    for _ in range(3600):
        x, y, rr = rnd.randint(-60, w + 60), rnd.randint(-60, h + 60), rnd.randint(22, 46)
        if abs(x - rio(y)) < 55 + rr * 0.3:
            continue
        c = rnd.choice(verdes)
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c, outline=(20, 55, 32), width=4)
        for _k in range(3):
            ox, oy, r2 = rnd.randint(-rr // 2, rr // 2), rnd.randint(-rr // 2, rr // 2), rr // 2
            c2 = tuple(min(255, v + 18) for v in c)
            d.ellipse([x + ox - r2, y + oy - r2, x + ox + r2, y + oy + r2], fill=c2, outline=(30, 80, 42), width=2)
    return t


def main() -> None:
    img = K.degradado([(0.0, (20, 52, 170)), (0.5, (64, 150, 238)), (1430 / K.H, (200, 235, 255)),
                       (1.0, (200, 235, 255))])
    img = K.suelo_lejano(img, selva_cenital(), horizonte=1430)
    img.alpha_composite(K.nubes([(150, 1420, 95), (930, 1405, 120), (560, 1440, 70)], desenfoque=3, alfa=235))
    img.alpha_composite(K.nubes([(980, 760, 110), (90, 880, 90)], desenfoque=2, alfa=210))
    topo = Image.open(RECORTE)
    cx, cy, ancho = 545, 1010, 980
    e = ancho / topo.width  # alto de la figura ya girada 9°, para colocar las estelas encima
    alto_girado = e * (topo.height * math.cos(math.radians(9)) + topo.width * math.sin(math.radians(9)))
    img.alpha_composite(K.lineas_velocidad(cx, cy - alto_girado / 2 + 120, 900))
    K.pegar_figura(img, topo, cx, cy, ancho, rot=-9)
    img.alpha_composite(K.nubes([(-60, 1830, 170), (1150, 1860, 190)], desenfoque=10, alfa=240))
    K.texto_contorno(img, "3 KM", K.W / 2, 330, 330)
    K.sello(img, SUB, K.W / 2, 575, 112, rot=-4)
    K.guardar(img, SALIDA)


main()
