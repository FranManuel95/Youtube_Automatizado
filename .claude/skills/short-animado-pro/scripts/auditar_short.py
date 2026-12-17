#!/usr/bin/env python3
"""Auditoría técnica objetiva de un Short renderizado (solo ffmpeg/ffprobe, sin red).

Mide lo que se puede medir sin oídos ni ojos humanos:
  - formato (1080x1920, fps, duración ≤ 60 s)
  - sonoridad integrada (LUFS) y pico real
  - tramos visualmente estáticos (freezedetect): el enemigo nº 1 de la retención
  - intervalo máximo entre cambios visuales fuertes (detección de escena)
  - silencios largos en el audio
Si se pasa la línea de tiempo de la voz, comprueba también el arranque del gancho.

Uso: python auditar_short.py VIDEO.mp4 [--lt linea_tiempo.json] [--json salida.json]
Sale con código 1 si algún criterio BLOQUEANTE falla.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

# Umbrales "nivel pro" (ajustar en references/rubrica.md si cambian, y documentar por qué)
MAX_DURACION = 180.0     # límite de Shorts (desde oct-2024)
DURACION_IDEAL = 60.0    # por encima, aviso: cada segundo extra debe ganarse su sitio
LUFS_OBJ, LUFS_TOL = -14.0, 1.5
PICO_MAX = -1.0
MAX_ESTATICO = 2.5        # s sin movimiento apreciable
MAX_SIN_CAMBIO = 3.0      # s sin un cambio fuerte de plano/escena (plantilla de retención, dic-2026)
MAX_SILENCIO = 0.9        # s de silencio total (con música debería ser ~0)
MAX_ARRANQUE_VOZ = 0.6    # s hasta la primera palabra


def ff(args: list[str]) -> str:
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *args], capture_output=True, text=True)
    return r.stderr


def probe(video: Path) -> dict:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(video)],
                       capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("video", type=Path)
    ap.add_argument("--lt", type=Path, help="linea_tiempo.json de la locución")
    ap.add_argument("--json", type=Path)
    a = ap.parse_args()

    info = probe(a.video)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    tiene_audio = any(s["codec_type"] == "audio" for s in info["streams"])
    dur = float(info["format"]["duration"])
    num, den = v["r_frame_rate"].split("/")
    fps = float(num) / float(den)

    res: list[tuple[str, bool, str, bool]] = []  # (criterio, ok, detalle, bloqueante)
    res.append(("Formato 1080x1920", (v["width"], v["height"]) == (1080, 1920), f"{v['width']}x{v['height']} @ {fps:.0f} fps", True))
    res.append(("Duración ≤ 180 s (límite Shorts)", dur <= MAX_DURACION, f"{dur:.1f} s", True))
    res.append((f"Duración ≤ {DURACION_IDEAL:.0f} s (ideal)", dur <= DURACION_IDEAL, f"{dur:.1f} s", False))

    if tiene_audio:
        e = ff(["-i", str(a.video), "-af", "ebur128=peak=true", "-f", "null", "-"])
        lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
        pico = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1])
        res.append((f"Sonoridad {LUFS_OBJ:.0f}±{LUFS_TOL} LUFS", abs(lufs - LUFS_OBJ) <= LUFS_TOL, f"{lufs:.1f} LUFS", True))
        res.append((f"Pico real ≤ {PICO_MAX} dBTP", pico <= PICO_MAX, f"{pico:.1f} dBTP", False))
        s = ff(["-i", str(a.video), "-af", f"silencedetect=n=-45dB:d={MAX_SILENCIO}", "-f", "null", "-"])
        silencios = [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", s)]
        res.append(("Sin silencios largos", not silencios, f"{len(silencios)} tramo(s) > {MAX_SILENCIO} s", False))
    else:
        res.append(("Tiene audio", False, "sin pista de audio", True))

    # tramos estáticos (escala pequeña para ir rápido)
    fz = ff(["-i", str(a.video), "-vf", f"scale=270:-2,freezedetect=n=0.003:d={MAX_ESTATICO}", "-an", "-f", "null", "-"])
    ini = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", fz)]
    dfz = [float(x) for x in re.findall(r"freeze_duration: ([\d.]+)", fz)]
    if len(dfz) < len(ini):  # congelado hasta el final
        dfz.append(dur - ini[-1])
    estaticos = [f"{t:.1f}s (+{d:.1f})" for t, d in zip(ini, dfz)]
    res.append((f"Nada estático > {MAX_ESTATICO} s", not estaticos, ", ".join(estaticos) or "ninguno", True))

    # cambios fuertes de escena
    sc = ff(["-i", str(a.video), "-vf", "scale=270:-2,select='gt(scene,0.22)',showinfo", "-an", "-f", "null", "-"])
    cortes = [0.0] + [float(x) for x in re.findall(r"pts_time:([\d.]+)", sc)] + [dur]
    huecos = [(cortes[k], cortes[k + 1] - cortes[k]) for k in range(len(cortes) - 1)]
    t_max, h_max = max(huecos, key=lambda x: x[1])
    res.append((f"Cambio visual fuerte cada ≤ {MAX_SIN_CAMBIO:.0f} s", h_max <= MAX_SIN_CAMBIO,
                f"{len(cortes) - 2} cortes · mayor hueco {h_max:.1f} s desde {t_max:.1f} s", False))

    if a.lt and a.lt.exists():
        lt = json.loads(a.lt.read_text(encoding="utf-8"))
        arr = lt["frases"][0]["inicio"]
        res.append((f"Voz arranca ≤ {MAX_ARRANQUE_VOZ} s", arr <= MAX_ARRANQUE_VOZ, f"{arr:.2f} s", False))
        largas = [f"#{f['i']} ({f['fin'] - f['inicio']:.1f}s)" for f in lt["frases"] if f["fin"] - f["inicio"] > 7.0]
        res.append(("Frases ≤ 7 s", not largas, ", ".join(largas) or "todas", False))

    ancho = max(len(c) for c, *_ in res)
    falla = False
    print(f"\nAuditoría: {a.video.name}")
    for c, ok, det, bloq in res:
        marca = "OK  " if ok else ("FALLA" if bloq else "AVISO")
        falla |= (not ok and bloq)
        print(f"  [{marca}] {c.ljust(ancho)}  {det}")
    print("\nResultado:", "BLOQUEADO (corregir antes de revisión humana)" if falla else "apto para revisión humana")
    if a.json:
        a.json.write_text(json.dumps([{"criterio": c, "ok": ok, "detalle": d, "bloqueante": b} for c, ok, d, b in res],
                                     ensure_ascii=False, indent=1), encoding="utf-8")
    return 1 if falla else 0


if __name__ == "__main__":
    sys.exit(main())
