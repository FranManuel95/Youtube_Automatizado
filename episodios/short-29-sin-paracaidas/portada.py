"""Portada del Short 29 (el salto sin paracaídas), dibujada por código (sin IA).

1) Fondo: el plano «sal_portada» de animacion/src/mascotas/salto_planos.tsx (la imagen del gancho).
2) Encima, el texto con portada_kit (zona segura vigilada, regla 11).

Uso: python3 episodios/short-29-sin-paracaidas/portada.py [SALIDA.png] ["5.500 METROS"] ["SIN PARACAÍDAS"] ["¿SE SALVA?"]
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

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_29_salto_v2.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "5.500 METROS"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "SIN PARACAÍDAS"
SUB = sys.argv[4] if len(sys.argv) > 4 else "¿SE SALVA?"


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["node", "herramientas/foto2d.mjs", "PlanoPintado", "20", td, "1", '{"plano":"sal_portada","dur":60}'], cwd=ANIM, check=True)
        img = Image.open(next(Path(td).glob("*.png"))).convert("RGB").resize((K.W, K.H), Image.Resampling.LANCZOS)
    img = ImageEnhance.Contrast(ImageEnhance.Color(img).enhance(1.12)).enhance(1.05).convert("RGBA")
    v = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))  # cielo oscurecido para que salte el amarillo
    ImageDraw.Draw(v).rectangle([0, -200, K.W, 560], fill=(14, 18, 80, 120))
    img.alpha_composite(v.filter(ImageFilter.GaussianBlur(100)))
    K.texto_contorno(img, CIFRA, K.W / 2, 366, 112, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 522, 98, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 702, 80, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
