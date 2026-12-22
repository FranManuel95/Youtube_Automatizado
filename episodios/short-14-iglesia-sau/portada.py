"""Portada del Short 14 (la iglesia de Sau, 60 años bajo el agua), desde cero y dibujada por código (sin IA).

1) Fondo: el plano «sau_portada» de animacion/src/mascotas/sau_planos.tsx (media iglesia fuera del agua, media dentro, y Chispa buceando).
2) Encima, el texto con portada_kit (zona segura vigilada, regla 11).

Uso: python3 episodios/short-14-iglesia-sau/portada.py [SALIDA.png] ["60 AÑOS"] ["BAJO EL AGUA"] ["Y SIGUE EN PIE"]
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

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_14_sau_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "60 AÑOS"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "BAJO EL AGUA"
SUB = sys.argv[4] if len(sys.argv) > 4 else "Y SIGUE EN PIE"


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["node", "herramientas/foto2d.mjs", "PlanoPintado", "20", td, "1", '{"plano":"sau_portada","dur":60}'], cwd=ANIM, check=True)
        img = Image.open(next(Path(td).glob("*.png"))).convert("RGB").resize((K.W, K.H), Image.Resampling.LANCZOS)
    img = ImageEnhance.Contrast(ImageEnhance.Color(img).enhance(1.28)).enhance(1.1).convert("RGBA")
    v = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))  # cielo oscurecido para que salte el amarillo
    ImageDraw.Draw(v).rectangle([0, -200, K.W, 560], fill=(8, 20, 58, 150))
    img.alpha_composite(v.filter(ImageFilter.GaussianBlur(100)))
    K.texto_contorno(img, CIFRA, K.W / 2, 340, 190, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 510, 112, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 680, 76, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
