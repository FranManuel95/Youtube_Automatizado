"""Recorta una mascota (con su vestuario y props) de un episodio para componer la PORTADA desde cero.

Uso: python animacion/herramientas/portada_personaje.py short-18 102 SALIDA.png \
         --ajustes episodios/short-18-koepcke/portada_personaje.json [--escala 2]

1. Copia public/EPISODIO a una carpeta temporal (public/_portada_EPISODIO) y deja la escena «limpia»: estudio
   liso de color magenta #FF00FF, sin subtítulos, sin atmósfera, luz, golpes ni estados.
2. Aplica los ajustes del JSON (fusión profunda; las listas se sustituyen): qué mascotas se ven, su acción
   y pose, props (p. ej. asiento_avion) y la toma.
3. Saca el fotograma FOTOGRAMA con hoja_contactos.mjs, quita el magenta (con su halo) y guarda un PNG con
   transparencia, recortado a la figura. Borra la carpeta temporal.

La composición (fondo de la historia, cifra gigante y sello) la hace el `portada.py` de cada episodio con
`portada_kit.py`. Flujo completo: skill `thumbnail-checklist` § «Flujo del canal».
"""

from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ANIM = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from portada_kit import recortar_magenta  # noqa: E402

MAGENTA = "#FF00FF"
QUITAR = ["atmosfera", "primer_termino", "relampagos", "pausas", "golpes", "luz_cine", "estados", "pantallas"]


def fusionar(base: dict, extra: dict) -> dict:
    """Fusión profunda: los diccionarios se mezclan y el resto (listas incluidas) se sustituye."""
    for k, v in extra.items():
        if isinstance(v, dict) and isinstance(base.get(k), dict):
            fusionar(base[k], v)
        else:
            base[k] = v
    return base


def escena_limpia(ep: dict, carpeta: str) -> dict:
    ep["voz"] = f"{carpeta}/voz.wav"
    ep["subtitulos_y"] = 9000
    for k in QUITAR:
        ep.pop(k, None)
    ep["mundos"] = [{"t": "0", "tipo": "estudio"}]
    ep["estudio"] = []
    ep["grado"] = [{"t": "0", "preset": "estudio", "fundido": 0}]
    ep["elementos"] = []
    for datos in ep.get("reparto", {}).values():
        datos["color"] = MAGENTA
        datos["aparece"] = "0-20"
    return ep


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episodio")
    ap.add_argument("fotograma", type=int)
    ap.add_argument("salida", type=Path)
    ap.add_argument("--ajustes", type=Path, help="JSON con reparto/acciones/elementos/tomas para la pose")
    ap.add_argument("--escala", type=float, default=2.0)
    a = ap.parse_args()

    origen = ANIM / "public" / a.episodio
    carpeta = f"_portada_{a.episodio}"
    tmp_pub = ANIM / "public" / carpeta
    shutil.rmtree(tmp_pub, ignore_errors=True)
    tmp_pub.mkdir()
    try:
        for f in origen.iterdir():  # copias reales: el bundler no sirve enlaces simbólicos
            if f.is_file():
                shutil.copy2(f, tmp_pub / f.name)
        ep = escena_limpia(json.loads((origen / "episodio.json").read_text(encoding="utf-8")), carpeta)
        if a.ajustes:
            fusionar(ep, json.loads(a.ajustes.read_text(encoding="utf-8")))
        (tmp_pub / "episodio.json").write_text(json.dumps(ep, ensure_ascii=False), encoding="utf-8")
        with tempfile.TemporaryDirectory() as td:
            crudo = Path(td) / "fotograma.png"
            subprocess.run(["node", "herramientas/hoja_contactos.mjs", "Mascotas", str(a.fotograma), str(crudo),
                            str(a.escala), "1", json.dumps({"episodio": carpeta})], cwd=ANIM, check=True)
            recorte = recortar_magenta(crudo, cabecera=24)
        a.salida.parent.mkdir(parents=True, exist_ok=True)
        recorte.save(a.salida)
        print(f"ok {a.salida} {recorte.size}")
    finally:
        shutil.rmtree(tmp_pub, ignore_errors=True)


if __name__ == "__main__":
    main()
