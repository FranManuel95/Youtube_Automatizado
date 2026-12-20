"""Portada del Short 24 (Alvarenga: más de un año a la deriva cruzando el Pacífico), desde cero.

1) Recorte de Chispa con chubasquero (sorpresa, mirando arriba a la izquierda, hacia el náufrago):
   cd animacion && python3 herramientas/portada_personaje.py short-24 30 ../output/portadas/recortes/chispa_24.png \
          --ajustes ../episodios/short-24-alvarenga/portada_personaje.json
2) Composición: python3 episodios/short-24-alvarenga/portada.py [SALIDA.png] ["+1 AÑO"] ["A LA DERIVA"] ["SIN PISAR TIERRA"]

El fondo es la playa del atolón de `alvarenga.tsx` (dibujo por código, sin IA): el hombre con el pelo y la barba
larguísimos junto a la barca llena de lapas, sacado limpio (sin subtítulos ni mascotas) con hoja_contactos.mjs; luego
más color y la franja del texto oscurecida. Es el mismo misterio del fotograma 0: la portada y el gancho coinciden.
Encima: «+1 AÑO / A LA DERIVA», sello «SIN PISAR TIERRA» y Chispa asombrada.
"""

import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
ANIM = RAIZ / "animacion"
sys.path.insert(0, str(ANIM / "herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_24_alvarenga_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "+1 AÑO"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "A LA DERIVA"
SUB = sys.argv[4] if len(sys.argv) > 4 else "SIN PISAR TIERRA"
RECORTE = RAIZ / "output/portadas/recortes/chispa_24.png"
NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}


def fondo() -> Image.Image:
    """La playa del fotograma 0, más cerca: el náufrago y la barca con lapas en la mitad de abajo."""
    origen = ANIM / "public/short-24"
    carpeta = "_portada_fondo24"
    tmp_pub = ANIM / "public" / carpeta
    shutil.rmtree(tmp_pub, ignore_errors=True)
    tmp_pub.mkdir()
    try:
        for f in origen.iterdir():  # copias reales: el bundler no sirve enlaces simbólicos
            if f.is_file():
                shutil.copy2(f, tmp_pub / f.name)
        ep = json.loads((origen / "episodio.json").read_text(encoding="utf-8"))
        ep.update({
            "voz": f"{carpeta}/voz.wav", "subtitulos_y": 9000, "golpes": [], "estados": [], "pantallas": [], "atmosfera": [],
            "relampagos": [], "pausas": [],
            "elementos": [{"tipo": "atolon", "desde": "0", "hasta": "3", "naufrago": "baja"}],
            # el hombre (mundo x 470, de 1200 a 1452) queda hacia x 340, y 915-1480 (bajo el sello); la barca a su derecha
            "tomas": [{"t": "0", "tam": "primer", "x": 560, "y": 1220, "mov": "fijo", "pos": NADIE}],
        })
        (tmp_pub / "episodio.json").write_text(json.dumps(ep, ensure_ascii=False), encoding="utf-8")
        with tempfile.TemporaryDirectory() as td:
            crudo = Path(td) / "fondo.png"
            subprocess.run(["node", "herramientas/hoja_contactos.mjs", "Mascotas", "20", str(crudo), "1", "1",
                            json.dumps({"episodio": carpeta})], cwd=ANIM, check=True)
            im = Image.open(crudo).convert("RGBA")
            im = im.crop((0, im.height - K.H, K.W, im.height))  # quita la cabecera de la hoja
            return im.copy()
    finally:
        shutil.rmtree(tmp_pub, ignore_errors=True)


def vineta(img: Image.Image) -> Image.Image:
    """Más color y contraste, el cielo de arriba oscurecido para el texto y un viñeteado suave."""
    rgb = ImageEnhance.Contrast(ImageEnhance.Color(img.convert("RGB")).enhance(1.35)).enhance(1.1)
    img = rgb.convert("RGBA")
    v = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))
    ImageDraw.Draw(v).rectangle([0, -100, K.W, 640], fill=(6, 22, 48, 120))
    img.alpha_composite(v.filter(ImageFilter.GaussianBlur(80)))
    borde = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))
    d = ImageDraw.Draw(borde)
    d.rectangle([0, 0, K.W, K.H], fill=(0, 0, 0, 90))
    d.ellipse([-120, 200, K.W + 120, K.H - 120], fill=(0, 0, 0, 0))
    img.alpha_composite(borde.filter(ImageFilter.GaussianBlur(110)))
    return img


def main() -> None:
    img = vineta(fondo())
    # Chispa abajo a la derecha, mirando arriba a la izquierda (hacia el náufrago); el recorte ya mira a la izquierda
    K.pegar_figura(img, Image.open(RECORTE), 800, 1540, 440, rot=5)
    K.texto_contorno(img, CIFRA, K.W / 2, 340, 205, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 510, 116, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 700, 78, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
