"""Portada del Short 35 (el ala delta sin enganchar), dibujada por código (sin IA).

1) Fondo: el plano «ala_portada» de animacion/src/mascotas/ala_planos2.tsx (el fotograma 0 con sitio arriba).
2) Encima, el texto con portada_kit (zona segura vigilada, regla 11).

Uso: python3 episodios/short-35-ala-delta/portada.py [SALIDA.png] ["¡SUELTO!"] ["NADIE LO ENGANCHÓ"]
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

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_35_ala_delta_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "¡SUELTO!"
SUB = sys.argv[3] if len(sys.argv) > 3 else "NADIE LO ENGANCHÓ"


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["node", "herramientas/foto2d.mjs", "PlanoPintado", "20", td, "1", '{"plano":"ala_portada","dur":60}'], cwd=ANIM, check=True)
        img = Image.open(next(Path(td).glob("*.png"))).convert("RGB").resize((K.W, K.H), Image.Resampling.LANCZOS)
    img = ImageEnhance.Contrast(ImageEnhance.Color(img).enhance(1.12)).enhance(1.05).convert("RGBA")
    v = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))  # cielo más oscuro arriba para que salte el amarillo
    ImageDraw.Draw(v).rectangle([-200, -400, K.W + 200, 600], fill=(22, 26, 88, 105))
    img.alpha_composite(v.filter(ImageFilter.GaussianBlur(130)))
    K.texto_contorno(img, CIFRA, K.W / 2, 436, 224, rot=-3)
    K.sello(img, SUB, K.W / 2, 648, 80, rot=-3)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
