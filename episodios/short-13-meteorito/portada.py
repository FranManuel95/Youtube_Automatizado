"""Portada del Short 13 (Cheliábinsk: 44 niños bajo las mesas), desde cero y en 3D por código (sin IA).

1) Fondo (Blender/Cycles, toma «portada» de animacion/blender/short13.py):
   cd animacion/blender && $BPY short13.py foto portada 0.20 ../../output/portadas/recortes/fondo_13.png 100 40
2) Composición: python3 episodios/short-13-meteorito/portada.py [SALIDA.png] ["44 NIÑOS"] ["BAJO LAS MESAS"] ["¿QUÉ PASÓ?"]

La imagen es el momento de la frase 12: los ventanales estallan y los niños (y Chispa) ya están a cubierto. Yulia no sale: a
ella los cristales la hirieron en unas puertas de dentro, no en el aula. El texto va sobre el techo del aula (zona segura).
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_13_meteorito_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "44 NIÑOS"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "BAJO LAS MESAS"
SUB = sys.argv[4] if len(sys.argv) > 4 else "¿QUÉ PASÓ?"
FONDO = RAIZ / "output/portadas/recortes/fondo_13.png"


def main() -> None:
    img = Image.open(FONDO).convert("RGB").resize((K.W, K.H), Image.Resampling.LANCZOS)
    img = ImageEnhance.Contrast(ImageEnhance.Color(img).enhance(1.28)).enhance(1.12).convert("RGBA")
    # techo oscurecido (azul noche) para que el amarillo salte, y viñeteado suave
    v = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))
    ImageDraw.Draw(v).rectangle([0, -200, K.W, 470], fill=(14, 20, 58, 205))
    img.alpha_composite(v.filter(ImageFilter.GaussianBlur(110)))
    b = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))
    d = ImageDraw.Draw(b)
    d.rectangle([0, 0, K.W, K.H], fill=(10, 8, 30, 120))
    d.ellipse([-160, 240, K.W + 160, K.H - 60], fill=(0, 0, 0, 0))
    img.alpha_composite(b.filter(ImageFilter.GaussianBlur(120)))
    K.texto_contorno(img, CIFRA, K.W / 2, 340, 168, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 510, 94, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 690, 84, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
