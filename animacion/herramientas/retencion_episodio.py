"""Cruza la curva de retención de YouTube Studio con el guion y los elementos de un episodio.

Uso:
    python herramientas/retencion_episodio.py short-03 curva.csv [--top 6] [--umbral 2.0]

`curva.csv`: exportación de «Retención de la audiencia» de YouTube Studio (o cualquier CSV con
dos columnas: posición y % de audiencia). La posición puede venir en segundos, en mm:ss o en
porcentaje del vídeo (0-100); se detecta sola. Las filas de cabecera o no numéricas se ignoran.

Salida: un informe en texto con
  - retención a los 3 s (el "deslizar" de Shorts) y al final (el bucle);
  - las caídas más fuertes por segundo, cada una con la frase que sonaba, quién la decía y los
    elementos en pantalla (rótulos, cuadros, efectos, planos) en ese instante;
  - las subidas (relecturas: alguien vuelve atrás o el bucle engancha).
Cada caída es una hipótesis para `references/lecciones.md`, no un veredicto.
"""

from __future__ import annotations

import argparse
import csv
import json
import re
from collections.abc import Callable
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FPS = 30


def resolver(tl: list[dict]) -> Callable[[str], float]:
    def T(m: str) -> float:
        r = re.match(r"^\s*(\d+)\s*(>)?\s*([+-]\s*\d+)?\s*$", str(m))
        if not r:
            raise ValueError(f"Marca no válida: {m}")
        l = tl[int(r.group(1)) - 1]
        base = round((l["fin"] if r.group(2) else l["ini"]) * FPS)
        return (base + (int(r.group(3).replace(" ", "")) if r.group(3) else 0)) / FPS

    return T


def num(s: str) -> float | None:
    s = s.strip().replace("%", "").replace(",", ".")
    if re.fullmatch(r"\d+:\d{1,2}(\.\d+)?", s):
        m, sg = s.split(":")
        return int(m) * 60 + float(sg)
    try:
        return float(s)
    except ValueError:
        return None


def leer_curva(ruta: Path, dur: float) -> list[tuple[float, float]]:
    filas = []
    with ruta.open(newline="", encoding="utf-8-sig") as f:
        for fila in csv.reader(f):
            if len(fila) < 2:
                continue
            x, y = num(fila[0]), num(fila[1])
            if x is not None and y is not None:
                filas.append((x, y))
    if not filas:
        raise SystemExit("No hay filas numéricas en el CSV.")
    filas.sort()
    xmax = filas[-1][0]
    # Posición en % del vídeo (0-100) cuando el máximo no cuadra con la duración en segundos.
    if xmax > dur * 1.3 and xmax <= 100.5:
        filas = [(x / 100 * dur, y) for x, y in filas]
    elif 0.9 < xmax <= 1.01 and dur > 2:  # fracción 0-1
        filas = [(x * dur, y) for x, y in filas]
    if max(y for _, y in filas) <= 1.5:  # retención como fracción
        filas = [(x, y * 100) for x, y in filas]
    return filas


def valor(curva: list[tuple[float, float]], t: float) -> float:
    if t <= curva[0][0]:
        return curva[0][1]
    for (x0, y0), (x1, y1) in zip(curva, curva[1:]):
        if x0 <= t <= x1:
            return y0 if x1 == x0 else y0 + (y1 - y0) * (t - x0) / (x1 - x0)
    return curva[-1][1]


def contexto(t: float, tl: list[dict], datos: dict, T) -> dict:
    linea = next((l for l in tl if l["ini"] - 0.1 <= t <= l["fin"] + 0.1), None)
    if linea is None:
        linea = min(tl, key=lambda l: min(abs(l["ini"] - t), abs(l["fin"] - t)))
    sig = {l["i"]: l for l in tl}
    en_pantalla = []
    for e in datos.get("elementos", []):
        try:
            ini = T(e["desde"])
            if e.get("hasta"):
                fin = T(e["hasta"])
            else:
                n = int(re.match(r"\s*(\d+)", e["desde"]).group(1))
                fin = sig[n + 1]["ini"] - 3 / FPS if n + 1 in sig else tl[-1]["fin"] + 1
        except (ValueError, KeyError, AttributeError):
            continue
        if ini <= t <= fin:
            nombre = e.get("texto") or e.get("titulo") or e.get("etiqueta") or e.get("efecto") or e.get("src", "").split("/")[-1]
            en_pantalla.append(f"{e['tipo']}:{nombre}" if nombre else e["tipo"])
    plano = None
    for p in sorted(datos.get("planos", []), key=lambda p: T(p["t"])):
        if T(p["t"]) <= t:
            plano = p
    acciones = []
    for q, lista in datos.get("acciones", {}).items():
        actual = None
        for a in lista:
            if T(a["t"]) <= t:
                actual = a["accion"]
        if actual and actual != "reposo":
            acciones.append(f"{q}:{actual}")
    return {"linea": linea, "elementos": en_pantalla, "plano": plano, "acciones": acciones}


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episodio")
    ap.add_argument("csv", type=Path)
    ap.add_argument("--top", type=int, default=6, help="número de caídas a listar")
    ap.add_argument("--umbral", type=float, default=2.0, help="caída mínima (puntos %/s) a reportar")
    a = ap.parse_args()

    pub = RAIZ / "public" / a.episodio
    datos = json.loads((pub / "episodio.json").read_text())
    tl = json.loads((pub / "linea_tiempo.json").read_text())
    T = resolver(tl)
    dur = tl[-1]["fin"] + datos.get("cola", 15) / FPS
    curva = leer_curva(a.csv, dur)

    print(f"Retención · {a.episodio} · {dur:.1f} s · {len(curva)} puntos")
    print(f"  a los 3 s: {valor(curva, 3):.0f} %   (lo que no desliza)")
    print(f"  al final:  {valor(curva, dur - 0.5):.0f} %   (>100 % en algún tramo = relecturas/bucle)")
    print(f"  media:     {sum(valor(curva, s) for s in range(int(dur))) / max(1, int(dur)):.0f} %")

    pasos = [(s, valor(curva, s) - valor(curva, s + 1)) for s in range(int(dur) - 1)]
    caidas = sorted((p for p in pasos if p[1] >= a.umbral), key=lambda p: -p[1])[: a.top]
    subidas = [p for p in pasos if p[1] <= -a.umbral]

    print(f"\nCaídas más fuertes (≥ {a.umbral} puntos por segundo):")
    if not caidas:
        print("  ninguna: curva sin cortes bruscos")
    for s, d in sorted(caidas):
        c = contexto(s + 0.5, tl, datos, T)
        l = c["linea"]
        print(f"\n  {s:>3}-{s + 1} s  −{d:.1f} pts   frase {l['i']} ({l['quien']}): «{l['texto']}»")
        if c["plano"]:
            p = c["plano"]
            print(f"           plano: zoom {p['zoom']}" + (f" a {p['quien']}" if p.get("quien") else ""))
        if c["acciones"]:
            print(f"           actuando: {', '.join(c['acciones'])}")
        print(f"           en pantalla: {', '.join(c['elementos']) or '— nada más que los muñecos'}")
    if subidas:
        print("\nSubidas (la gente vuelve a ver ese tramo):")
        for s, d in subidas:
            l = contexto(s + 0.5, tl, datos, T)["linea"]
            print(f"  {s:>3}-{s + 1} s  +{-d:.1f} pts   frase {l['i']}: «{l['texto'][:60]}»")
    print("\nAnota cada caída como hipótesis en .claude/skills/short-animado-pro/references/lecciones.md")


if __name__ == "__main__":
    main()
