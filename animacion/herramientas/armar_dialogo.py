"""Monta la pista de diálogo de un episodio con mascotas a partir de las frases sueltas (mp3 de ElevenLabs).

Uso: python armar_dialogo.py EPISODIO [--tempo 1.07] [--max 60]
  EPISODIO   nombre de la carpeta (p. ej. short-04). Lee:
               episodios/<EPISODIO-*>/frases.json   [[pausa_s, personaje, texto], ...]
               animacion/public/<EPISODIO>/frases/NN.mp3  (01.mp3, 02.mp3…, en el orden de frases.json)
             La pausa es el hueco ANTES de la frase; negativa = la frase pisa a la anterior (interrupción).
  --tempo    acelera la voz (1.0 = natural; hasta ~1.08 no se nota)
  --max      avisa si la duración supera estos segundos

Escribe en animacion/public/<EPISODIO>/:
  voz.wav              diálogo completo (48 kHz, -16 LUFS)
  linea_tiempo.json    [{i, quien, texto, ini, fin}] en segundos
  envolventes.json     {personaje: [0..1 por fotograma]} — cada mascota mueve la boca solo con su voz
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from envolvente import envolvente  # noqa: E402

RAIZ = Path(__file__).resolve().parents[2]
SILENCIO = "silenceremove=start_periods=1:start_threshold=-45dB"


def ffmpeg(*args: str) -> None:
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *args], check=True)


def duracion(ruta: Path) -> float:
    return float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ruta)]))


def mezclar(partes: list[tuple[Path, float]], salida: Path, extra: str = "") -> None:
    entradas: list[str] = []
    filtros = []
    for k, (f, t) in enumerate(partes):
        entradas += ["-i", str(f)]
        ms = int(round(t * 1000))
        filtros.append(f"[{k}]adelay={ms}|{ms}[a{k}]")
    filtros.append("".join(f"[a{k}]" for k in range(len(partes))) + f"amix=inputs={len(partes)}:normalize=0{extra}[o]")
    ffmpeg(*entradas, "-filter_complex", ";".join(filtros), "-map", "[o]", "-ar", "48000", "-ac", "1", str(salida))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episodio")
    ap.add_argument("--tempo", type=float, default=1.0)
    ap.add_argument("--max", type=float, default=60.0)
    a = ap.parse_args()

    dirs = sorted((RAIZ / "episodios").glob(f"{a.episodio}*"))
    if not dirs:
        sys.exit(f"No existe episodios/{a.episodio}*")
    frases = json.loads((dirs[0] / "frases.json").read_text())
    pub = RAIZ / "animacion" / "public" / a.episodio
    tmp = Path(tempfile.mkdtemp())

    linea, partes = [], []
    t = 0.0
    for i, (pausa, quien, texto) in enumerate(frases, 1):
        src = pub / "frases" / f"{i:02d}.mp3"
        if not src.exists():
            sys.exit(f"Falta {src}")
        out = tmp / f"{i:02d}.wav"
        filtro = f"{SILENCIO},areverse,{SILENCIO},areverse"
        if a.tempo != 1.0:
            filtro += f",atempo={a.tempo}"
        ffmpeg("-i", str(src), "-af", filtro, "-ar", "48000", "-ac", "1", str(out))
        d = duracion(out)
        t = max(0.0, t + pausa)
        linea.append({"i": i, "quien": quien, "texto": texto, "ini": round(t, 3), "fin": round(t + d, 3)})
        partes.append((out, t))
        t += d

    mezclar(partes, pub / "voz.wav", ",apad=pad_dur=0.5,loudnorm=I=-16:TP=-1.5")
    total = duracion(pub / "voz.wav")
    (pub / "linea_tiempo.json").write_text(json.dumps(linea, ensure_ascii=False, indent=1))

    envs = {}
    for quien in dict.fromkeys(x["quien"] for x in linea):
        solo = tmp / f"solo_{quien}.wav"
        mezclar([p for p, x in zip(partes, linea) if x["quien"] == quien], solo, f",apad=whole_dur={total}")
        envs[quien] = envolvente(str(solo), 30)
    (pub / "envolventes.json").write_text(json.dumps(envs))

    print(f"ok {pub}/voz.wav · {len(linea)} frases · {total:.1f} s")
    for x in linea:
        print(f"  {x['i']:2d} {x['quien']:<7} {x['ini']:6.2f}-{x['fin']:6.2f}  {x['texto'][:60]}")
    if total > a.max:
        print(f"AVISO: {total:.1f} s > {a.max} s. Prueba --tempo 1.05-1.08 o pausas negativas en las interrupciones.")


if __name__ == "__main__":
    main()
