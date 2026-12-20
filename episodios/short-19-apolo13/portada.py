"""Portada del Short 19 v2 (Apolo 13: el «buzón» de cinta que salvó a los tres astronautas), desde cero.

1) Recorte de Chispa con casco de astronauta (sorpresa, mirando arriba a la izquierda, hacia la caja):
   cd animacion && python3 herramientas/portada_personaje.py short-19 30 ../output/portadas/recortes/chispa_19.png \
          --ajustes ../episodios/short-19-apolo13/portada_personaje.json
2) Composición: python3 episodios/short-19-apolo13/portada.py [SALIDA.png] ["3 VIDAS"] ["CON CINTA"] ["¿EN EL ESPACIO?"]

El fondo es la cabina del módulo lunar de `apolo.tsx` (dibujo por código, sin IA) con la alarma roja a tope y el buzón
flotando, sacado limpio (sin subtítulos ni mascotas) con hoja_contactos.mjs; luego más color y un resplandor rojo. Es el mismo misterio del fotograma 0: la
portada y el gancho coinciden. Encima: «3 VIDAS / CON CINTA», sello «¿EN EL ESPACIO?» y Chispa asombrada.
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

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_19_apolo13_v1.png"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "3 VIDAS"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "CON CINTA"
SUB = sys.argv[4] if len(sys.argv) > 4 else "¿EN EL ESPACIO?"
RECORTE = RAIZ / "output/portadas/recortes/chispa_19.png"
NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}


def fondo() -> Image.Image:
    """La cabina con la alarma a tope (fase 15, fotograma 0) y la caja grande en el centro."""
    origen = ANIM / "public/short-19"
    carpeta = "_portada_fondo19"
    tmp_pub = ANIM / "public" / carpeta
    shutil.rmtree(tmp_pub, ignore_errors=True)
    tmp_pub.mkdir()
    try:
        for f in origen.iterdir():  # copias reales: el bundler no sirve enlaces simbólicos
            if f.is_file():
                shutil.copy2(f, tmp_pub / f.name)
        ep = json.loads((origen / "episodio.json").read_text(encoding="utf-8"))
        ep.update({
            "voz": f"{carpeta}/voz.wav", "subtitulos_y": 9000, "golpes": [], "estados": [], "pantallas": [],
            "elementos": [{"tipo": "cabina_lm", "desde": "0", "hasta": "3", "alarma": True, "co2": 0.9, "buzon": True, "fase": 15}],
            "luz": [{"t": "0", "hasta": "3", "tipo": "alarma", "nivel": 0.85, "fase": 15}],
            # la caja (mundo y 1150) queda hacia el y 900 de la portada, entre el texto y el sello
            "tomas": [{"t": "0", "tam": "medio", "x": 470, "y": 1190, "mov": "mano", "pos": NADIE}],
        })
        (tmp_pub / "episodio.json").write_text(json.dumps(ep, ensure_ascii=False), encoding="utf-8")
        with tempfile.TemporaryDirectory() as td:
            crudo = Path(td) / "fondo.png"
            subprocess.run(["node", "herramientas/hoja_contactos.mjs", "Mascotas", "0", str(crudo), "1", "1",
                            json.dumps({"episodio": carpeta})], cwd=ANIM, check=True)
            im = Image.open(crudo).convert("RGBA")
            im = im.crop((0, im.height - K.H, K.W, im.height))  # quita la cabecera de la hoja
            return im.copy()
    finally:
        shutil.rmtree(tmp_pub, ignore_errors=True)


def vineta(img: Image.Image) -> Image.Image:
    """Más color y contraste, el resplandor rojo de la alarma desde arriba y la franja del texto oscurecida."""
    rgb = ImageEnhance.Contrast(ImageEnhance.Color(img.convert("RGB")).enhance(1.45)).enhance(1.12)
    img = rgb.convert("RGBA")
    rojo = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))
    ImageDraw.Draw(rojo).ellipse([-200, -500, K.W + 200, 900], fill=(255, 30, 30, 95))
    img.alpha_composite(rojo.filter(ImageFilter.GaussianBlur(120)))
    v = Image.new("RGBA", (K.W, K.H), (0, 0, 0, 0))
    ImageDraw.Draw(v).rectangle([0, -100, K.W, 600], fill=(20, 2, 4, 110))
    img.alpha_composite(v.filter(ImageFilter.GaussianBlur(80)))
    return img


def main() -> None:
    img = vineta(fondo())
    # Chispa abajo a la izquierda, mirando arriba a la derecha (hacia la caja): el recorte mira a la izquierda, se voltea
    K.pegar_figura(img, Image.open(RECORTE).transpose(Image.FLIP_LEFT_RIGHT), 300, 1530, 480, rot=-6)
    K.texto_contorno(img, CIFRA, K.W / 2, 330, 210, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 510, 120, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2, 1270, 86, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
