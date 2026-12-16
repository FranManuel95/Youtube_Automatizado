"""Descarga animaciones gratuitas de LottieFiles (Lottie Simple License: uso comercial permitido, sin atribución
obligatoria; las copias y modificaciones siguen bajo la misma licencia) y las deja listas para @remotion/lottie.

Uso:
  python lottie_bajar.py buscar TEMA            -> lista páginas de animaciones gratuitas de ese tema
  python lottie_bajar.py bajar URL_PAGINA NOMBRE -> public/lottie/NOMBRE.json + entrada en public/lottie/registro.json

El archivo .lottie es un zip con la animación en JSON: se extrae solo ese JSON (es un dato, no se ejecuta nada).
"""
from __future__ import annotations

import datetime as dt
import io
import json
import re
import sys
import urllib.request
import zipfile
from pathlib import Path

DESTINO = Path(__file__).resolve().parent.parent / "public" / "lottie"
LICENCIA = "Lottie Simple License (FL 9.13.21) · https://lottiefiles.com/page/license"
UA = {"User-Agent": "Mozilla/5.0 (generic client)"}


def _get(url: str) -> bytes:
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def buscar(tema: str) -> list[str]:
    html = _get(f"https://lottiefiles.com/free-animations/{tema}").decode("utf-8", "replace")
    return sorted(set(re.findall(r"https://lottiefiles\.com/free-animation/[A-Za-z0-9_-]+", html)))


def bajar(pagina: str, nombre: str) -> Path:
    html = _get(pagina).decode("utf-8", "replace")
    m = re.search(r"https://assets-v2\.lottiefiles\.com/[^\"\\ ]+\.(?:lottie|json)", html)
    if not m:
        raise SystemExit(f"no encuentro el archivo de animación en {pagina}")
    datos = _get(m.group(0))
    if m.group(0).endswith(".lottie"):
        z = zipfile.ZipFile(io.BytesIO(datos))
        anim = [n for n in z.namelist() if n.startswith("animations/") and n.endswith(".json")]
        datos = z.read(anim[0])
    animacion = json.loads(datos)  # valida que es JSON
    DESTINO.mkdir(parents=True, exist_ok=True)
    salida = DESTINO / f"{nombre}.json"
    salida.write_text(json.dumps(animacion, separators=(",", ":")))
    reg_ruta = DESTINO / "registro.json"
    reg = json.loads(reg_ruta.read_text()) if reg_ruta.exists() else {}
    reg[nombre] = {"pagina": pagina, "archivo": m.group(0), "licencia": LICENCIA, "fecha": dt.date.today().isoformat(),
                   "ancho": animacion.get("w"), "alto": animacion.get("h"), "fps": animacion.get("fr"),
                   "fotogramas": (animacion.get("op", 0) - animacion.get("ip", 0))}
    reg_ruta.write_text(json.dumps(reg, indent=1, ensure_ascii=False))
    print("ok", salida, reg[nombre]["ancho"], "x", reg[nombre]["alto"], reg[nombre]["fotogramas"], "fot. a", reg[nombre]["fps"], "fps")
    return salida


if __name__ == "__main__":
    if sys.argv[1] == "buscar":
        print("\n".join(buscar(sys.argv[2])))
    else:
        bajar(sys.argv[2], sys.argv[3])
