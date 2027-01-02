"""Portada del Short 37 (la lotería entera), dibujada por código (sin IA).

1) Fondo: el plano «lo_portada» de animacion/src/mascotas/loteria_planos.tsx (el fotograma 0 más bajo, con sitio para el texto).
2) Encima, el texto con portada_kit (zona segura vigilada, regla 11).

Uso: python3 episodios/short-37-loteria-entera/portada.py [SALIDA.png] ["7 MILLONES"] ["¿Y SI FALTA UNO?"] [PLANO]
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

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_37_loteria_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "7 MILLONES"
SUB = sys.argv[3] if len(sys.argv) > 3 else "¿Y SI FALTA UNO?"
PLANO = sys.argv[4] if len(sys.argv) > 4 else "lo_portada"


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["node", "herramientas/foto2d.mjs", "PlanoPintado", "20", td, "1", f'{{"plano":"{PLANO}","dur":60}}'], cwd=ANIM, check=True)
        img = Image.open(next(Path(td).glob("*.png"))).convert("RGB").resize((K.W, K.H), Image.Resampling.LANCZOS)
    img = ImageEnhance.Contrast(ImageEnhance.Color(img).enhance(1.12)).enhance(1.05).convert("RGBA")
    v = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))  # cielo más oscuro arriba para que salte el amarillo
    ImageDraw.Draw(v).rectangle([-200, -400, K.W + 200, 600], fill=(22, 26, 88, 105))
    img.alpha_composite(v.filter(ImageFilter.GaussianBlur(130)))
    K.texto_contorno(img, CIFRA, K.W / 2, 436, 146, rot=-3)
    K.sello(img, SUB, K.W / 2, 640, 80, rot=-3)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
