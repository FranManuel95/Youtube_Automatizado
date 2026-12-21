"""Acabado de una toma 3D: sube a 1080×1920, resplandor, viñeta y grano fino; codifica a mp4 (15 fps).

Uso: python acabar.py CARPETA_PNG SALIDA.mp4 [--reves N]   (--reves: solo los N primeros fotogramas y al revés, para volver al fotograma 0 en bucle)
     python acabar.py foto.png salida.png                (una sola imagen)
"""

from __future__ import annotations

import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

W, H = 1080, 1920
_y, _x = np.mgrid[0:H, 0:W].astype(np.float32)
_d = np.hypot((_x - W / 2) / (W * 0.80), (_y - H / 2) / (H * 0.68))
VIN = (1 - 0.16 * np.clip(_d - 0.45, 0, 1) ** 1.6)[..., None]


def acabado(im: Image.Image, semilla: int = 0) -> Image.Image:
    im = im.convert('RGB')
    if im.size != (W, H):
        im = im.resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 70, 2))
    a = np.asarray(im, np.float32) / 255
    peq = im.resize((W // 6, H // 6), Image.BILINEAR)
    b = np.asarray(peq, np.float32) / 255
    lum = b.max(axis=2, keepdims=True)
    b = b * np.clip((lum - 0.80) / 0.20, 0, 1)
    br = Image.fromarray((b * 255).astype(np.uint8))
    halo = sum(np.asarray(br.filter(ImageFilter.GaussianBlur(r)).resize((W, H), Image.BILINEAR), np.float32) / 255 * k for r, k in ((3, 0.16), (10, 0.13), (28, 0.10)))
    a = 1 - (1 - a) * (1 - np.clip(halo, 0, 1))
    a = np.clip(a * VIN, 0, 1)
    a = np.clip(a + (a - a * a) * (a - 0.5) * 0.35, 0, 1)  # contraste en S suave
    g = np.random.default_rng(semilla).normal(0, 0.007, (H // 2, W // 2, 1)).repeat(2, 0).repeat(2, 1)
    return Image.fromarray((np.clip(a + g * (0.4 + 0.6 * (1 - a)), 0, 1) * 255).astype(np.uint8))


def main() -> None:
    ent, sal = Path(sys.argv[1]), sys.argv[2]
    if ent.is_file():
        acabado(Image.open(ent)).save(sal)
        return
    fs = sorted(ent.glob('*.png'))
    if '--reves' in sys.argv:
        fs = fs[:int(sys.argv[sys.argv.index('--reves') + 1])][::-1]
    if not fs:
        raise SystemExit(f'sin fotogramas en {ent}')
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '15', '-i', '-', '-c:v', 'libx264',
                          '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-g', '15', '-movflags', '+faststart', sal], stdin=subprocess.PIPE)
    with ThreadPoolExecutor(3) as ex:
        for im in ex.map(lambda x: acabado(Image.open(x[1]), x[0]).tobytes(), enumerate(fs)):
            p.stdin.write(im)
    p.stdin.close()
    if p.wait():
        raise SystemExit('ffmpeg falló')
    print('ok', sal, len(fs), 'fotogramas')


if __name__ == '__main__':
    main()
