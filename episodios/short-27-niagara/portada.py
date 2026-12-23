"""Portada del Short 27 (el niño que cayó por el Niágara), dibujada por código (sin IA).

1) Fondo: el plano «nia_portada» de animacion/src/mascotas/niagara_abajo.tsx (la imagen del gancho).
2) Encima, el texto con portada_kit (zona segura vigilada, regla 11).

Uso: python3 episodios/short-27-niagara/portada.py [SALIDA.png] ["50 METROS"] ["Y SOLO 7 AÑOS"] ["¿SE SALVA?"]
"""

import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
ANIM = RAIZ / "animacion"
sys.path.insert(0, str(ANIM / "herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_27_niagara_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "50 METROS"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "Y SOLO 7 AÑOS"
SUB = sys.argv[4] if len(sys.argv) > 4 else "¿SE SALVA?"


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["node", "herramientas/foto2d.mjs", "PlanoPintado", "20", td, "1", '{"plano":"nia_portada","dur":60}'], cwd=ANIM, check=True)
        img = Image.open(next(Path(td).glob("*.png"))).convert("RGB").resize((K.W, K.H), Image.Resampling.LANCZOS)
    img = ImageEnhance.Contrast(ImageEnhance.Color(img).enhance(1.12)).enhance(1.05).convert("RGBA")
    v = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))  # cielo oscurecido para que salte el amarillo
    ImageDraw.Draw(v).rectangle([0, -200, K.W, 560], fill=(6, 40, 110, 110))
    img.alpha_composite(v.filter(ImageFilter.GaussianBlur(100)))
    K.texto_contorno(img, CIFRA, K.W / 2, 366, 134, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 522, 98, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 702, 80, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
