"""Portada del Short 18: Topo cayendo atado a los asientos sobre la selva, «3 KM» + sello «¿Y VIVIÓ?».

Uso: python portada.py SALIDA.png "¿Y VIVIÓ?" CARPETA
CARPETA tiene topo102.png: fotograma 102 de un episodio temporal (copia de short-18 con fondo #FF00FF en el
reparto, solo Topo con asiento_avion, acción «sorpresa» en 1+92, toma general, subtitulos_y 9000) sacado con
`node herramientas/hoja_contactos.mjs Mascotas "102" CARPETA/topo102.png 2 1 '{"episodio":"_portada18"}'`.
"""
import math
import random
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

S = sys.argv[3] if len(sys.argv) > 3 else "."  # carpeta con topo102.png
SALIDA = sys.argv[1] if len(sys.argv) > 1 else f"{S}/portada18_v1.png"
SUB = sys.argv[2] if len(sys.argv) > 2 else "¿Y VIVIÓ?"
W, H = 1080, 1920
TINTA = (28, 27, 58)
FUENTE = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
random.seed(7)


def fuente(t):
    return ImageFont.truetype(FUENTE, t)


# ---------- Topo recortado del fondo magenta ----------
def recorte_topo():
    im = Image.open(f"{S}/topo102.png").convert("RGB")
    im = im.crop((0, 24, im.width, im.height))
    a = np.asarray(im).astype(np.float32) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1e-6)
    # magenta: R y B altos y parecidos, G muy por debajo
    magenta = (np.minimum(r, b) - g) / np.maximum(mx, 1e-6)
    parecido = np.abs(r - b) < 0.22
    alfa = np.clip(1 - (magenta - 0.30) / 0.25, 0, 1)
    alfa = np.where(parecido & (sat > 0.3), alfa, 1.0)
    # quitar el tinte magenta de los bordes
    spill = np.clip(np.minimum(r, b) - g, 0, None)
    a2 = a.copy()
    borde = (alfa < 1) & parecido
    a2[..., 0] = np.where(borde, r - spill * 0.8, r)
    a2[..., 2] = np.where(borde, b - spill * 0.8, b)
    rgba = np.dstack([np.clip(a2, 0, 1), alfa])
    out = Image.fromarray((rgba * 255).astype(np.uint8), "RGBA")
    al = out.getchannel("A").filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    out.putalpha(al)
    al2 = out.getchannel("A").point(lambda v: 255 if v > 128 else 0)
    al2 = al2.crop((0, 0, out.width, int(out.height * 0.7)))
    return out.crop(al2.getbbox())


# ---------- selva vista desde arriba ----------
def selva_cenital(w=2600, h=1700):
    t = Image.new("RGB", (w, h), (24, 70, 40))
    d = ImageDraw.Draw(t)
    # río
    pts = [(int(w * 0.30 + 260 * math.sin(y / 260)), y) for y in range(-50, h + 50, 20)]
    d.line(pts, fill=(140, 190, 205), width=38)
    verdes = [(46, 125, 62), (60, 150, 70), (38, 108, 55), (76, 170, 80), (52, 138, 66)]
    for _ in range(3600):
        x, y = random.randint(-60, w + 60), random.randint(-60, h + 60)
        rr = random.randint(22, 46)
        if abs(x - (w * 0.30 + 260 * math.sin(y / 260))) < 55 + rr * 0.3:
            continue
        c = random.choice(verdes)
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c, outline=(20, 55, 32), width=4)
        for _k in range(3):
            ox, oy, r2 = random.randint(-rr // 2, rr // 2), random.randint(-rr // 2, rr // 2), rr // 2
            c2 = tuple(min(255, v + 18) for v in c)
            d.ellipse([x + ox - r2, y + oy - r2, x + ox + r2, y + oy + r2], fill=c2, outline=(30, 80, 42), width=2)
    return t


def coef_perspectiva(dst, src):
    m = []
    for (x, y), (u, v) in zip(dst, src):
        m.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        m.append([0, 0, 0, x, y, 1, -v * x, -v * y])
    A = np.array(m, dtype=float)
    B = np.array([p for s in src for p in s], dtype=float)
    return np.linalg.solve(A, B).tolist()


def fondo():
    base = Image.new("RGB", (W, H))
    arr = np.zeros((H, W, 3), np.float32)
    y = np.linspace(0, 1, H)[:, None]
    arriba, medio, horizonte = np.array([20, 52, 170]), np.array([64, 150, 238]), np.array([200, 235, 255])
    HZ = 1430 / H
    c = np.where(y < 0.5, arriba + (medio - arriba) * (y / 0.5), medio + (horizonte - medio) * np.clip((y - 0.5) / (HZ - 0.5), 0, 1))
    arr[:] = c[:, None, :] if c.ndim == 2 else c
    base = Image.fromarray(arr.astype(np.uint8))
    # suelo en perspectiva
    tex = selva_cenital()
    hz = 1430
    dst = [(-900, hz), (W + 900, hz), (W + 700, H + 120), (-700, H + 120)]
    src = [(0, 0), (tex.width, 0), (tex.width, tex.height), (0, tex.height)]
    suelo = tex.transform((W, H), Image.PERSPECTIVE, coef_perspectiva(dst, src), Image.BICUBIC)
    masc = Image.new("L", (W, H), 0)
    ImageDraw.Draw(masc).rectangle([0, hz, W, H], fill=255)
    base.paste(suelo, (0, 0), masc)
    # neblina de altura sobre el suelo (más lejos = más claro)
    neb = np.zeros((H, W), np.float32)
    yy = np.arange(H)[:, None]
    neb[:] = np.clip(1 - (yy - hz) / 600, 0, 1) ** 1.3 * 0.9
    neb[:hz] = 0
    capa = Image.new("RGB", (W, H), (200, 232, 255))
    base = Image.composite(capa, base, Image.fromarray((neb * 255).astype(np.uint8)))
    return base


def nube(d, cx, cy, esc, color=(255, 255, 255), borde=None):
    bolas = [(-1.0, 0.15, 0.55), (-0.45, -0.25, 0.7), (0.2, -0.35, 0.8), (0.8, -0.05, 0.6), (1.2, 0.2, 0.45), (0.1, 0.2, 0.7)]
    for bx, by, br in bolas:
        r = br * esc
        x, y = cx + bx * esc, cy + by * esc
        d.ellipse([x - r, y - r, x + r, y + r], fill=color, outline=borde, width=8 if borde else 0)


def capa_nubes(lista, desenfoque=0, alfa=255):
    c = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    for cx, cy, esc in lista:
        nube(d, cx, cy, esc, (255, 255, 255, alfa))
    if desenfoque:
        c = c.filter(ImageFilter.GaussianBlur(desenfoque))
    return c


def lineas_velocidad(cx, ytop, ancho):
    c = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    for _ in range(26):
        x = cx + random.uniform(-ancho / 2, ancho / 2)
        largo = random.uniform(160, 420)
        y1 = ytop - random.uniform(-40, 140)
        g = random.uniform(5, 13)
        d.rounded_rectangle([x - g / 2, y1 - largo, x + g / 2, y1], radius=g / 2, fill=(255, 255, 255, random.randint(110, 200)))
    return c.filter(ImageFilter.GaussianBlur(1.2))


def texto_contorno(img, txt, cx, cy, tam, relleno, borde=TINTA, grosor=16, sombra=12, rot=0):
    f = fuente(tam)
    tmp = Image.new("RGBA", (W * 2, tam * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(tmp)
    bb = d.textbbox((0, 0), txt, font=f, stroke_width=grosor)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    tmp = Image.new("RGBA", (tw + 60, th + 60 + sombra), (0, 0, 0, 0))
    d = ImageDraw.Draw(tmp)
    ox, oy = 30 - bb[0], 30 - bb[1]
    d.text((ox, oy + sombra), txt, font=f, fill=borde, stroke_width=grosor, stroke_fill=borde)
    d.text((ox, oy), txt, font=f, fill=relleno, stroke_width=grosor, stroke_fill=borde)
    if rot:
        tmp = tmp.rotate(rot, resample=Image.BICUBIC, expand=True)
    img.alpha_composite(tmp, (int(cx - tmp.width / 2), int(cy - tmp.height / 2)))


def sello(img, txt, cx, cy, tam=118, rot=-4):
    f = fuente(tam)
    d0 = ImageDraw.Draw(img)
    bb = d0.textbbox((0, 0), txt, font=f)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    pw, ph = tw + 90, th + 70
    tmp = Image.new("RGBA", (pw + 40, ph + 50), (0, 0, 0, 0))
    d = ImageDraw.Draw(tmp)
    d.rounded_rectangle([20, 32, 20 + pw, 32 + ph], radius=34, fill=TINTA)
    d.rounded_rectangle([20, 20, 20 + pw, 20 + ph], radius=34, fill=(232, 36, 56), outline=TINTA, width=10)
    d.text((20 + pw / 2 - tw / 2 - bb[0], 20 + ph / 2 - th / 2 - bb[1]), txt, font=f, fill=(255, 255, 255))
    tmp = tmp.rotate(rot, resample=Image.BICUBIC, expand=True)
    img.alpha_composite(tmp, (int(cx - tmp.width / 2), int(cy - tmp.height / 2)))


def main():
    img = fondo().convert("RGBA")
    img.alpha_composite(capa_nubes([(150, 1420, 95), (930, 1405, 120), (560, 1440, 70)], desenfoque=3, alfa=235))
    img.alpha_composite(capa_nubes([(980, 760, 110), (90, 880, 90)], desenfoque=2, alfa=210))

    topo = recorte_topo()
    esc = 980 / topo.width
    topo = topo.resize((int(topo.width * esc), int(topo.height * esc)), Image.LANCZOS)
    topo = topo.rotate(-9, resample=Image.BICUBIC, expand=True)
    cx, cy = 545, 1010
    img.alpha_composite(lineas_velocidad(cx, cy - topo.height / 2 + 120, 900))
    # sombra suave para separarlo del cielo
    sombra = Image.new("RGBA", topo.size, (10, 20, 60, 0))
    sombra.putalpha(topo.getchannel("A").point(lambda v: v * 0.35).filter(ImageFilter.GaussianBlur(18)))
    img.alpha_composite(sombra, (int(cx - topo.width / 2 + 14), int(cy - topo.height / 2 + 26)))
    img.alpha_composite(topo, (int(cx - topo.width / 2), int(cy - topo.height / 2)))

    # nubes de primer término desenfocadas (profundidad)
    img.alpha_composite(capa_nubes([(-60, 1830, 170), (1150, 1860, 190)], desenfoque=10, alfa=240))

    texto_contorno(img, "3 KM", W / 2, 330, 330, (255, 225, 77), grosor=18, sombra=16, rot=0)
    sello(img, SUB, W / 2, 575, 112, rot=-4)
    img.convert("RGB").save(SALIDA, optimize=True)
    print("ok", SALIDA)


main()
