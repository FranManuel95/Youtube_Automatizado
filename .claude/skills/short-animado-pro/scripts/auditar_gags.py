"""Auditor anti-repetición de gags de un episodio con mascotas (contra la «plantilla» y el contenido inauténtico).

Uso: python auditar_gags.py short-15 [--raiz animacion/public]
Lee public/<ep>/episodio.json y los 5 episodios anteriores (short-NN con número menor) y avisa si:
  1. una misma reacción, efecto o gag sale más de 2 veces en el vídeo (reacciones vigiladas: golpeado, triste, enfada;
     efectos: gota, vena, estrellas, rayos, signo; todos los gags de la biblioteca);
  2. hay menos de 2 gags exclusivos de la historia («gag» con "propio": true);
  3. un gag de la biblioteca ya salió en ≥ 3 de los 5 episodios anteriores (sobreusado);
  4. un gag de pantalla de Bit (pantallazo_azul, escaneo, descargando) se le pone a otra mascota.
También cuenta (máx. 2 por vídeo) las reacciones de actuación nuevas (asustado, llora, facepalm, encoge), las
interacciones entre mascotas («interaccion») y los efectos de golpe de la biblioteca (fx explosion, impacto, rayo, temblor).
Además informa (sin suspender) de cuántas veces cada mascota usa «sorpresa».
Sale con código 1 si algo no es apto (render_mascotas.sh lo ejecuta antes de renderizar).
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

REACCIONES = {"golpeado", "triste", "enfada", "asustado", "llora", "facepalm", "encoge"}
FX_GOLPE = {"explosion", "impacto", "rayo", "temblor"}
SOLO_BIT = {"pantallazo_azul", "escaneo", "descargando"}
MAX_POR_VIDEO = 2
MIN_PROPIOS = 2
SOBREUSO = 3  # en los últimos 5 episodios


def piezas(datos: dict) -> Counter:
    c: Counter = Counter()
    for acc in datos.get("acciones", {}).values():
        for a in acc:
            if a["accion"] in REACCIONES:
                c[f"accion:{a['accion']}"] += 1
    for e in datos.get("elementos", []):
        if e["tipo"] == "efecto":
            c[f"efecto:{e['efecto']}"] += 1
        elif e["tipo"] == "gag":
            c[f"gag:{e['gag']}"] += 1
        elif e["tipo"] == "interaccion":
            c[f"interaccion:{e['clase']}"] += 1
        elif e["tipo"] == "fx" and e.get("fx") in FX_GOLPE:
            c[f"fx:{e['fx']}"] += 1
    return c


def numero(ep: str) -> int | None:
    r = re.fullmatch(r"short-(\d+)", ep)
    return int(r.group(1)) if r else None


def auditar(ep: str, raiz: Path) -> list[str]:
    datos = json.loads((raiz / ep / "episodio.json").read_text())
    fallos: list[str] = []
    c = piezas(datos)
    for k, v in sorted(c.items()):
        if v > MAX_POR_VIDEO:
            fallos.append(f"«{k}» sale {v} veces (máx. {MAX_POR_VIDEO} por vídeo)")
    for e in datos.get("elementos", []):
        if e["tipo"] == "gag" and e["gag"] in SOLO_BIT and e.get("quien") != "bit":
            fallos.append(f"«{e['gag']}» es un gag de la pantalla de Bit y está puesto a {e.get('quien')}")
    propios = [e["gag"] for e in datos.get("elementos", []) if e["tipo"] == "gag" and e.get("propio")]
    if len(propios) < MIN_PROPIOS:
        fallos.append(f"solo {len(propios)} gag(s) exclusivo(s) de la historia (\"propio\": true); mínimo {MIN_PROPIOS}")
    n = numero(ep)
    previos = []
    if n is not None:
        for d in sorted(raiz.glob("short-*")):
            m = numero(d.name)
            if m is not None and n - 5 <= m < n and (d / "episodio.json").exists():
                previos.append(d.name)
    uso: Counter = Counter()
    for p in previos:
        gags = {k for k in piezas(json.loads((raiz / p / "episodio.json").read_text())) if k.startswith("gag:")}
        uso.update(gags)
    for k in c:
        if k.startswith("gag:") and uso[k] >= SOBREUSO:
            fallos.append(f"«{k}» ya salió en {uso[k]} de los últimos {len(previos)} episodios (sobreusado)")
    sorpresas = {q: sum(a["accion"] == "sorpresa" for a in acc) for q, acc in datos.get("acciones", {}).items()}
    gags = sorted(k[4:] + ("*" if k[4:] in propios else "") for k in c if k.startswith("gag:"))
    print(f"gags ({len(gags)}, * = propio): {', '.join(gags) or '—'}")
    print(f"reacciones/efectos: {dict((k, v) for k, v in c.items() if not k.startswith('gag:')) or '—'}  ·  sorpresa por mascota: {sorpresas}")
    return fallos


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episodio")
    ap.add_argument("--raiz", default=str(Path(__file__).resolve().parents[4] / "animacion" / "public"))
    a = ap.parse_args()
    fallos = auditar(a.episodio, Path(a.raiz))
    if fallos:
        print("ANTI-REPETICIÓN: NO APTO")
        for f in fallos:
            print("  ✗", f)
        sys.exit(1)
    print("ANTI-REPETICIÓN: APTO")


if __name__ == "__main__":
    main()
