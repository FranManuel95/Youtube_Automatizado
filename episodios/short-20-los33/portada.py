"""Portada del Short 20 v2 (los 33: la nota que subió desde 700 m bajo tierra).

1) Fondo: fotograma 12 del episodio sin subtítulos (la sonda sale con la nota):
   copia animacion/public/short-20 a short-20p con "subtitulos_y": 9000 y
   node herramientas/hoja_contactos.mjs Mascotas "12" ../output/portadas/recortes/fondo_20.png 1 1 '{"episodio":"short-20p"}'
2) Recorte de Chispa minera, asustada:
   cd animacion && python3 herramientas/portada_personaje.py short-20 30 ../output/portadas/recortes/chispa_20.png \
          --ajustes ../episodios/short-20-los33/portada_personaje.json
3) python3 episodios/short-20-los33/portada.py [SALIDA.png] ["700 m"] ["BAJO TIERRA"] ["¿Y ESTABAN VIVOS?"]
"""

import sys
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "animacion/herramientas"))
import portada_kit as K  # noqa: E402

SALIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "output/portadas/portada_20_los33_v2.jpg"
CIFRA = sys.argv[2] if len(sys.argv) > 2 else "700 m"
LINEA = sys.argv[3] if len(sys.argv) > 3 else "BAJO TIERRA"
SUB = sys.argv[4] if len(sys.argv) > 4 else "¿Y ESTABAN VIVOS?"
FONDO = RAIZ / "output/portadas/recortes/fondo_20.png"
RECORTE = RAIZ / "output/portadas/recortes/chispa_20.png"


def main() -> None:
    f = Image.open(FONDO).convert("RGBA")
    f = f.crop((0, f.height - 1920, 1080, f.height))  # quita la cabecera de la hoja de contactos
    # baja el fondo 110 px para que la nota quede debajo del texto (el canal recorta la parte de arriba de la portada)
    img = Image.new("RGBA", (K.W, K.H), f.crop((0, 0, 1080, 60)).resize((1, 1), Image.BOX).getpixel((0, 0)))  # color medio del cielo
    pieza = f.crop((0, 0, 1080, 1920 - 110))
    rampa = Image.linear_gradient("L").resize((1080, 160)).crop((0, 0, 1080, 160))  # fundido de 160 px: sin costura
    alfa = Image.new("L", pieza.size, 255)
    alfa.paste(rampa, (0, 0))
    pieza.putalpha(alfa)
    img.alpha_composite(pieza, (0, 110))
    K.pegar_figura(img, Image.open(RECORTE), 790, 1560, 520, rot=6)
    K.texto_contorno(img, CIFRA, K.W / 2, 330, 210, rot=-3)
    K.texto_contorno(img, LINEA, K.W / 2, 510, 120, relleno=(255, 255, 255), rot=-3)
    K.sello(img, SUB, K.W / 2 - 90, 1250, 84, rot=-4)
    K.guardar(img, SALIDA)


if __name__ == "__main__":
    main()
