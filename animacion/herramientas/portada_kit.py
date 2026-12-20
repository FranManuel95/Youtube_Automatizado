"""Piezas reutilizables para las portadas del canal (estilo del Short 18: «3 KM ¿Y SOBREVIVIÓ?").

Receta (skill `thumbnail-checklist` § «Flujo del canal»):
  1. Fondo de la historia dibujado (cielo, selva, mar, ciudad…): `degradado` + formas propias del episodio.
  2. Mascota protagonista recortada con `portada_personaje.py` (pose extrema: miedo, grito, brazos arriba),
     grande y algo girada, con `sombra_suave` para despegarla del fondo y `lineas_velocidad` si hay movimiento.
  3. Cifra gigante amarilla con contorno (`texto_contorno`) + sello rojo con la pregunta (`sello`).
  4. `guardar`: 1080×1920, < 2 MB. Revisar a 108 px de ancho (móvil).
     Avisa si un texto queda fuera de `ZONA_SEGURA` y deja en `vista_canal/` cómo se verá en el canal.
"""

from __future__ import annotations

import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1080, 1920
TINTA = (28, 27, 58)
AMARILLO = (255, 225, 77)
ROJO = (232, 36, 56)
FUENTE = "/usr/share/fonts/opentype/inter/Inter-Black.otf"

# La cuadrícula «Shorts» del canal (app del iPhone) NO enseña la portada entera: hace zoom.
# Medido el 20-dic sobre una captura real: se ve x 54-1026, y 150-1767; los «⋯» tapan la esquina de
# arriba a la derecha y «N visualizaciones» la franja de abajo. Los textos van dentro de ZONA_SEGURA.
VISIBLE_CANAL = (54, 150, 1026, 1767)
ZONA_SEGURA = (80, 185, 1000, 1560)
MENU_CANAL = (850, 235, 1000, 330)
_CAJAS: list[tuple[str, tuple[int, int, int, int]]] = []


def fuente(tam: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FUENTE, tam)


def recortar_magenta(ruta: Path, cabecera: int = 0) -> Image.Image:
    """Quita el fondo magenta (#FF00FF y sus rayos) de un fotograma, con despill del halo; recorta a la figura."""
    im = Image.open(ruta).convert("RGB")
    if cabecera:
        im = im.crop((0, cabecera, im.width, im.height))
    a = np.asarray(im).astype(np.float32) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1e-6)
    magenta = (np.minimum(r, b) - g) / np.maximum(mx, 1e-6)
    parecido = np.abs(r - b) < 0.22
    alfa = np.clip(1 - (magenta - 0.30) / 0.25, 0, 1)
    alfa = np.where(parecido & (sat > 0.3), alfa, 1.0)
    spill = np.clip(np.minimum(r, b) - g, 0, None)
    a2 = a.copy()
    borde = (alfa < 1) & parecido
    a2[..., 0] = np.where(borde, r - spill * 0.8, r)
    a2[..., 2] = np.where(borde, b - spill * 0.8, b)
    rgba = (np.dstack([np.clip(a2, 0, 1), alfa]) * 255).astype(np.uint8)
    out = Image.fromarray(rgba)
    al = out.getchannel("A").filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    out.putalpha(al)
    # recorte a la figura (ignora restos sueltos de la sombra del suelo, en el 30 % inferior)
    duro = out.getchannel("A").point(lambda v: 255 if v > 128 else 0)
    caja = duro.crop((0, 0, out.width, int(out.height * 0.7))).getbbox()
    return out.crop(caja) if caja else out


def degradado(paradas: list[tuple[float, tuple[int, int, int]]]) -> Image.Image:
    """Degradado vertical a pantalla completa. paradas = [(0.0, color), (0.5, color), (1.0, color)]."""
    y = np.linspace(0, 1, H)
    canales = [np.interp(y, [p for p, _ in paradas], [c[i] for _, c in paradas]) for i in range(3)]
    col = np.stack(canales, -1)[:, None, :].repeat(W, 1)
    return Image.fromarray(col.astype(np.uint8)).convert("RGBA")


def _coef_perspectiva(dst: list, src: list) -> list[float]:
    m = []
    for (x, y), (u, v) in zip(dst, src, strict=True):
        m.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        m.append([0, 0, 0, x, y, 1, -v * x, -v * y])
    b = np.array([p for s in src for p in s], dtype=float)
    return np.linalg.solve(np.array(m, dtype=float), b).tolist()


def suelo_lejano(img: Image.Image, textura: Image.Image, horizonte: int = 1430,
                 neblina=(200, 232, 255), fuerza: float = 0.9) -> Image.Image:
    """Pone una textura vista desde arriba (selva, mar, ciudad…) como suelo muy lejano en perspectiva bajo el
    horizonte, con neblina de altura. Da la sensación de «estar a kilómetros» (portada del Short 18)."""
    dst = [(-900, horizonte), (W + 900, horizonte), (W + 700, H + 120), (-700, H + 120)]
    src = [(0, 0), (textura.width, 0), (textura.width, textura.height), (0, textura.height)]
    suelo = textura.convert("RGB").transform((W, H), Image.PERSPECTIVE, _coef_perspectiva(dst, src), Image.BICUBIC)
    masc = Image.new("L", (W, H), 0)
    ImageDraw.Draw(masc).rectangle([0, horizonte, W, H], fill=255)
    base = img.convert("RGB")
    base.paste(suelo, (0, 0), masc)
    yy = np.arange(H, dtype=np.float32)[:, None].repeat(W, 1)
    neb = np.clip(1 - (yy - horizonte) / 600, 0, 1) ** 1.3 * fuerza
    neb[:horizonte] = 0
    capa = Image.new("RGB", (W, H), neblina)
    return Image.composite(capa, base, Image.fromarray((neb * 255).astype(np.uint8))).convert("RGBA")


def nubes(lista: list[tuple[float, float, float]], desenfoque: float = 0, alfa: int = 255) -> Image.Image:
    """Capa de nubes blancas redondeadas; lista = [(cx, cy, escala)]."""
    c = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    bolas = [(-1.0, 0.15, 0.55), (-0.45, -0.25, 0.7), (0.2, -0.35, 0.8), (0.8, -0.05, 0.6), (1.2, 0.2, 0.45),
             (0.1, 0.2, 0.7)]
    for cx, cy, esc in lista:
        for bx, by, br in bolas:
            r = br * esc
            x, y = cx + bx * esc, cy + by * esc
            d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, alfa))
    return c.filter(ImageFilter.GaussianBlur(desenfoque)) if desenfoque else c


def lineas_velocidad(cx: float, ytop: float, ancho: float, n: int = 26, semilla: int = 7) -> Image.Image:
    """Estelas verticales por encima de algo que cae (o por debajo si se voltea la capa)."""
    rnd = random.Random(semilla)
    c = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    for _ in range(n):
        x = cx + rnd.uniform(-ancho / 2, ancho / 2)
        largo, y1, g = rnd.uniform(160, 420), ytop - rnd.uniform(-40, 140), rnd.uniform(5, 13)
        d.rounded_rectangle([x - g / 2, y1 - largo, x + g / 2, y1], radius=g / 2,
                            fill=(255, 255, 255, rnd.randint(110, 200)))
    return c.filter(ImageFilter.GaussianBlur(1.2))


def pegar_figura(img: Image.Image, fig: Image.Image, cx: float, cy: float, ancho: float, rot: float = 0,
                 sombra: float = 0.35) -> None:
    """Escala la figura a `ancho`, la gira y la pega centrada en (cx, cy) con una sombra suave detrás."""
    esc = ancho / fig.width
    fig = fig.resize((int(fig.width * esc), int(fig.height * esc)), Image.LANCZOS)
    if rot:
        fig = fig.rotate(rot, resample=Image.BICUBIC, expand=True)
    x, y = int(cx - fig.width / 2), int(cy - fig.height / 2)
    if sombra:
        s = Image.new("RGBA", fig.size, (10, 20, 60, 0))
        s.putalpha(fig.getchannel("A").point(lambda v: int(v * sombra)).filter(ImageFilter.GaussianBlur(18)))
        img.alpha_composite(s, (x + 14, y + 26))
    img.alpha_composite(fig, (x, y))


def texto_contorno(img: Image.Image, txt: str, cx: float, cy: float, tam: int, relleno=AMARILLO, borde=TINTA,
                   grosor: int = 18, sombra: int = 16, rot: float = 0,
                   ancho_max: float = ZONA_SEGURA[2] - ZONA_SEGURA[0]) -> None:
    """Texto gordo con contorno y sombra desplazada (la cifra gigante de las portadas).
    Si no cabe en `ancho_max` (por defecto, el ancho de la zona segura), encoge la letra."""
    while True:
        f = fuente(tam)
        bb = ImageDraw.Draw(img).textbbox((0, 0), txt, font=f, stroke_width=grosor)
        tw, th = bb[2] - bb[0], bb[3] - bb[1]
        if tw + 40 <= ancho_max or tam <= 40:
            break
        tam -= 4
    tmp = Image.new("RGBA", (tw + 60, th + 60 + sombra), (0, 0, 0, 0))
    d = ImageDraw.Draw(tmp)
    ox, oy = 30 - bb[0], 30 - bb[1]
    d.text((ox, oy + sombra), txt, font=f, fill=borde, stroke_width=grosor, stroke_fill=borde)
    d.text((ox, oy), txt, font=f, fill=relleno, stroke_width=grosor, stroke_fill=borde)
    if rot:
        tmp = tmp.rotate(rot, resample=Image.BICUBIC, expand=True)
    _pegar_texto(img, tmp, txt, cx, cy)


def _pegar_texto(img: Image.Image, tmp: Image.Image, txt: str, cx: float, cy: float) -> None:
    x, y = int(cx - tmp.width / 2), int(cy - tmp.height / 2)
    img.alpha_composite(tmp, (x, y))
    b = tmp.getbbox() or (0, 0, tmp.width, tmp.height)
    _CAJAS.append((txt, (x + b[0], y + b[1], x + b[2], y + b[3])))


def avisos_zona_segura() -> list[str]:
    """Textos pegados con `texto_contorno`/`sello` que se cortan o quedan tapados en el canal."""
    x0, y0, x1, y1 = ZONA_SEGURA
    mx0, my0, mx1, my1 = MENU_CANAL
    avisos = []
    for txt, (a, b, c, d) in _CAJAS:
        fuera = [n for n, v in (("arriba", y0 - b), ("abajo", d - y1), ("izquierda", x0 - a), ("derecha", c - x1)) if v > 0]
        if fuera:
            avisos.append(f"«{txt}» sale de la zona segura por {', '.join(fuera)} (caja {a},{b}-{c},{d})")
        if a < mx1 and c > mx0 and b < my1 and d > my0 and d - b < 110:  # sobre una cifra gorda se lee bien
            avisos.append(f"«{txt}» queda bajo los «⋯» del canal (caja {a},{b}-{c},{d})")
    return avisos


def vista_canal(img: Image.Image, ancho: int = 374) -> Image.Image:
    """Cómo se ve la portada en la cuadrícula del canal: recorte real + «⋯» + «1 K visualizaciones»."""
    v = img.convert("RGB").crop(VISIBLE_CANAL)
    v = v.resize((ancho, round(ancho * v.height / v.width)), Image.LANCZOS)
    d = ImageDraw.Draw(v)
    k = ancho / (VISIBLE_CANAL[2] - VISIBLE_CANAL[0])
    for i in range(3):
        cx = (MENU_CANAL[0] - VISIBLE_CANAL[0] + 40 + i * 34) * k
        cy = (MENU_CANAL[1] + MENU_CANAL[3]) / 2 * k - VISIBLE_CANAL[1] * k
        d.ellipse([cx - 4, cy - 4, cx + 4, cy + 4], fill=(255, 255, 255))
    d.text((20, v.height - 62), "1 K visualizaciones", font=fuente(int(30 * ancho / 374)), fill=(255, 255, 255))
    return v


def sello(img: Image.Image, txt: str, cx: float, cy: float, tam: int = 112, rot: float = -4, fondo=ROJO,
          color=(255, 255, 255)) -> None:
    """Cartel redondeado (rojo por defecto) con la pregunta, ligeramente girado; encoge si no cabe."""
    while True:
        f = fuente(tam)
        bb = ImageDraw.Draw(img).textbbox((0, 0), txt, font=f)
        tw, th = bb[2] - bb[0], bb[3] - bb[1]
        if tw + 150 <= ZONA_SEGURA[2] - ZONA_SEGURA[0] or tam <= 40:
            break
        tam -= 4
    pw, ph = tw + 90, th + 70
    tmp = Image.new("RGBA", (pw + 40, ph + 50), (0, 0, 0, 0))
    d = ImageDraw.Draw(tmp)
    d.rounded_rectangle([20, 32, 20 + pw, 32 + ph], radius=34, fill=TINTA)
    d.rounded_rectangle([20, 20, 20 + pw, 20 + ph], radius=34, fill=fondo, outline=TINTA, width=10)
    d.text((20 + pw / 2 - tw / 2 - bb[0], 20 + ph / 2 - th / 2 - bb[1]), txt, font=f, fill=color)
    tmp = tmp.rotate(rot, resample=Image.BICUBIC, expand=True)
    _pegar_texto(img, tmp, txt, cx, cy)


def guardar(img: Image.Image, salida: Path) -> None:
    """PNG 1080×1920; si pasa de 2 MB (límite de YouTube) se guarda como JPG de alta calidad.
    Avisa de los textos fuera de la zona segura y guarda la vista del canal en `vista_canal/`."""
    salida = Path(salida)
    for aviso in avisos_zona_segura():
        print("AVISO", aviso)
    _CAJAS.clear()
    (salida.parent / "vista_canal").mkdir(exist_ok=True)
    vista_canal(img).save(salida.parent / "vista_canal" / f"{salida.stem}.png")
    rgb = img.convert("RGB")
    rgb.save(salida, optimize=True)
    if salida.stat().st_size > 2_000_000:
        salida.unlink()
        salida = salida.with_suffix(".jpg")
        rgb.save(salida, quality=92, optimize=True)
    print(f"ok {salida} ({salida.stat().st_size // 1024} KB)")
