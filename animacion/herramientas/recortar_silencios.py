"""Acorta los silencios de DENTRO de cada frase (las voces eleven_v3 dejan pausas largas en los «…»). Gratis.

En el Short 27 quitó 4,5 s sin tocar una palabra. Guarda los originales en public/<EP>/frases_orig/ y parte siempre de
ellos, así que se puede repetir con otros valores. Después hay que volver a pasar armar_dialogo.py.

Uso: python3 animacion/herramientas/recortar_silencios.py short-28 [--k 0.2] [--mas 09:0.28,17:0.36]
  --umbral  dB por debajo de los que cuenta como silencio (-40; con voces susurradas, -34: el aire de la respiración no baja de -40)
  --k    segundos que se dejan en cada silencio · --mas  frases donde la pausa es dramática y se deja más larga
"""
import argparse
import shutil
import subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]


def dura(p: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True, check=True)
    return float(r.stdout)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episodio")
    ap.add_argument("--k", type=float, default=0.2)
    ap.add_argument("--mas", default="")
    ap.add_argument("--umbral", type=int, default=-40)
    a = ap.parse_args()
    mas = {q.split(":")[0].zfill(2): float(q.split(":")[1]) for q in a.mas.split(",") if q}
    fr = RAIZ / "animacion/public" / a.episodio / "frases"
    orig = fr.parent / "frases_orig"
    orig.mkdir(exist_ok=True)
    antes = despues = 0.0
    for p in sorted(fr.glob("[0-9][0-9].mp3")):
        o = orig / p.name
        if not o.exists():
            shutil.copy2(p, o)
        k = mas.get(p.stem, a.k)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(o), "-af",
                        f"silenceremove=stop_periods=-1:stop_duration={k}:stop_silence={k}:stop_threshold={a.umbral}dB:detection=rms:window=0.02",
                        "-b:a", "192k", str(p)], check=True)
        x, y = dura(o), dura(p)
        antes, despues = antes + x, despues + y
        print(f"{p.stem}  {x:5.2f} → {y:5.2f} s")
    print(f"total {antes:.1f} → {despues:.1f} s (originales en {orig.relative_to(RAIZ)})")


if __name__ == "__main__":
    main()
