"""Auditor de CINE: comprueba la planificación de cámara («tomas») de un episodio antes de gastar el render.

Uso: python auditar_cine.py short-18 [--raiz animacion/public]
Solo se aplica si episodio.json tiene «tomas» (los episodios antiguos pasan sin mirar). FALLA si:
  - hay menos de 4 tamaños de plano distintos (gran_general · general · medio · primer · detalle)
  - no hay ningún plano detalle (inserto de objeto)
  - más de 4 s seguidos de plano «teatral»: general/medio frontal (ángulo normal), cámara quieta y todos en fila
  - una pausa dramática dura más de 0,8 s (24 fotogramas)
  - en los episodios de planos pintados, las mascotas mandan demasiado (Short 29 v1, 25-dic-2026: «le sigue dando mucho protagonismo a los tres
    personajes»): más de 4 planos con ellas, más del 12 % del tiempo, o más de 1 antes del segundo 15. SIN_AUDITAR_MASCOTAS=1 para saltarlo.
AVISA (no falla) si una toma quieta dura más de 3 s (la plantilla pide un cambio fuerte cada ≤ 3 s).
render_mascotas.sh lo lanza solo; SIN_AUDITAR_CINE=1 para saltarlo.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from collections import Counter
from pathlib import Path

FPS = 30
TAMANOS = ("gran_general", "general", "medio", "primer", "detalle")


def resolver(m: str, tl: list[dict]) -> int:
    r = re.match(r"^\s*(\d+)\s*(>)?\s*([+-]\s*\d+)?\s*$", str(m))
    if not r:
        raise ValueError(f"Marca no válida: {m}")
    desp = int(r.group(3).replace(" ", "")) if r.group(3) else 0
    if int(r.group(1)) == 0:
        return desp
    li = tl[int(r.group(1)) - 1]
    return round((li["fin"] if r.group(2) else li["ini"]) * FPS) + desp


def teatral(t: dict) -> bool:
    """Plano «de teatro»: general/medio, frontal, quieto, sin recolocar a nadie ni hombro/subjetivo."""
    mov = t.get("mov") or []
    mov = [mov] if isinstance(mov, str) else mov
    return (t.get("tam") in ("general", "medio") and t.get("angulo", "normal") == "normal" and not [m for m in mov if m != "fijo"]
            and not t.get("pos") and not t.get("hombro"))


def auditar(datos: dict, tl: list[dict]) -> tuple[list[str], list[str], str]:
    fallos: list[str] = []
    avisos: list[str] = []
    tomas = sorted(({**t, "f0": resolver(t["t"], tl)} for t in datos.get("tomas", [])), key=lambda t: t["f0"])
    total = round(tl[-1]["fin"] * FPS) + datos.get("cola", 15)
    for k, t in enumerate(tomas):
        t["f1"] = tomas[k + 1]["f0"] if k + 1 < len(tomas) else total
        if t.get("tam") not in TAMANOS:
            fallos.append(f"toma {k + 1} ({t['t']}): tamaño «{t.get('tam')}» no existe ({', '.join(TAMANOS)})")
    tams = Counter(t.get("tam") for t in tomas)
    if len(tams) < 4:
        fallos.append(f"solo {len(tams)} tamaños de plano distintos ({', '.join(tams)}); mínimo 4")
    if not tams.get("detalle"):
        fallos.append("ningún plano detalle: inserta al menos un objeto en detalle (tam: detalle)")
    racha, ini = 0, None
    for t in tomas:
        if teatral(t):
            if ini is None:
                ini = t
            racha += t["f1"] - t["f0"]
            if racha > 4 * FPS:
                fallos.append(f"{racha / FPS:.1f} s seguidos de plano teatral desde la toma «{ini['t']}» (máx. 4 s): "
                              "cambia tamaño, ángulo, mueve la cámara o recoloca a los personajes")
                racha, ini = -10**9, None  # un aviso por racha
        else:
            racha, ini = 0, None
        mov = t.get("mov") or []
        if (t["f1"] - t["f0"]) > 3 * FPS and not mov:
            avisos.append(f"toma «{t['t']}» quieta {(t['f1'] - t['f0']) / FPS:.1f} s (> 3 s): ¿falta un movimiento o un corte?")
    for p in datos.get("pausas", []):
        if p.get("dur", 18) > 24:
            fallos.append(f"pausa en «{p['t']}» de {p['dur'] / FPS:.2f} s (máx. 0,8 s)")
    angs = Counter(t.get("angulo", "normal") for t in tomas)
    movs = Counter(m for t in tomas for m in ([t["mov"]] if isinstance(t.get("mov"), str) else t.get("mov") or []))
    dur_media = sum(t["f1"] - t["f0"] for t in tomas) / max(1, len(tomas)) / FPS
    resumen = (f"{len(tomas)} tomas (media {dur_media:.1f} s) · tamaños {dict(tams)} · ángulos {dict(angs)} · movimientos {dict(movs)}"
               f" · pausas {len(datos.get('pausas', []))}")
    return fallos, avisos, resumen


MAX_PLANOS, MAX_PARTE, MAX_PRONTO, PRONTO = 4, 0.12, 1, 15  # 25: 3 planos, 10 %; 26: 5, 14 %; 27: 4, 11 %; todos 0-1 antes del segundo 15


def planos_con_mascota(carpeta: Path) -> set[str]:
    """Nombres de plano cuyo componente dibuja una mascota (<Bicho> o <Mascota>), leídos de los .tsx."""
    con: set[str] = set()
    for p in carpeta.glob("*.tsx"):
        txt = p.read_text()
        trozos = re.split(r"(?m)^(?:export )?const (\w+)", txt)
        comps = {n for n, cuerpo in zip(trozos[1::2], trozos[2::2]) if re.search(r"<(Bicho|Mascota)\b", cuerpo)}
        for registro in re.findall(r"PLANOS_\w+: Record<[^=]*= \{(.*?)\};", txt, re.S):
            con |= {clave for clave, comp in re.findall(r"(\w+): (\w+)", registro) if comp in comps}
    return con


def protagonismo(datos: dict, tl: list[dict], con: set[str]) -> tuple[list[str], str]:
    """La historia es de quien está en peligro: las mascotas, un momento."""
    pintados = sorted((resolver(p["t"], tl), p["plano"]) for p in datos.get("pintados", []))
    if not pintados:
        return [], ""
    total = round(tl[-1]["fin"] * FPS) + datos.get("cola", 15)
    finales = [f for f, _ in pintados[1:]] + [total]
    suyos = [(ini, fin - ini, n) for (ini, n), fin in zip(pintados, finales) if n in con]
    parte = sum(d for _, d, _ in suyos) / total
    pronto = [n for ini, _, n in suyos if ini < PRONTO * FPS]
    fallos = []
    if len(suyos) > MAX_PLANOS:
        fallos.append(f"{len(suyos)} planos con mascota (máx. {MAX_PLANOS} EN TOTAL): {', '.join(n for *_, n in suyos)}. Deja su pregunta en off sobre el protagonista")
    if parte > MAX_PARTE:
        fallos.append(f"las mascotas salen el {parte:.0%} del tiempo (máx. {MAX_PARTE:.0%})")
    if len(pronto) > MAX_PRONTO:
        fallos.append(f"{len(pronto)} planos con mascota antes del segundo {PRONTO} (máx. {MAX_PRONTO}): {', '.join(pronto)}")
    voces = sum(li["quien"] != "bit" for li in tl if "quien" in li)
    return fallos, f"mascotas: {len(suyos)} planos, {parte:.0%} del tiempo, {len(pronto)} antes del segundo {PRONTO}, {voces} de {len(tl)} frases"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("ep")
    ap.add_argument("--raiz", default=str(Path(__file__).resolve().parents[4] / "animacion" / "public"))
    a = ap.parse_args()
    pub = Path(a.raiz) / a.ep
    datos = json.loads((pub / "episodio.json").read_text())
    if not datos.get("tomas"):
        print(f"auditar_cine: {a.ep} sin «tomas» → no aplica")
        return
    tl = json.loads((pub / "linea_tiempo.json").read_text())
    fallos, avisos, resumen = auditar(datos, tl)
    print(f"auditar_cine {a.ep}: {resumen}")
    if not os.environ.get("SIN_AUDITAR_MASCOTAS"):
        mas, dato = protagonismo(datos, tl, planos_con_mascota(Path(a.raiz).parent / "src/mascotas"))
        fallos += mas
        if dato:
            print(" ", dato)
    for x in avisos:
        print("  AVISO", x)
    for x in fallos:
        print("  FALLA", x)
    if fallos:
        sys.exit(1)
    print("  APTA: planificación de cine correcta")


if __name__ == "__main__":
    main()
