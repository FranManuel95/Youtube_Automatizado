"""Monta la pista de diálogo de un episodio con mascotas a partir de las frases sueltas (mp3 de ElevenLabs).

Uso: python armar_dialogo.py EPISODIO [--tempo 1.07] [--max 60] [--sin-palabras] [--idioma en]
  EPISODIO   nombre de la carpeta (p. ej. short-04). Lee:
               episodios/<EPISODIO-*>/frases.json   [[pausa_s, personaje, texto], ...]
               animacion/public/<EPISODIO>/frases/NN.mp3  (01.mp3, 02.mp3…, en el orden de frases.json)
             La pausa es el hueco ANTES de la frase; negativa = la frase pisa a la anterior (interrupción).
  --tempo    acelera la voz (1.0 = natural; hasta ~1.08 no se nota)
  --max      avisa si la duración supera estos segundos
  --sin-palabras  no calcula los tiempos por palabra (faster-whisper); el subtítulo los reparte por longitud

Etiquetas de actuación de eleven_v3 («[laughs]», «[sighs]», «[clears throat]»…): van en frases.json para que
voces_elevenlabs.py las mande a la API, pero se quitan del texto de linea_tiempo.json (no salen en el subtítulo).

Escribe en animacion/public/<EPISODIO>/:
  voz.wav              diálogo completo (48 kHz, -16 LUFS)
  linea_tiempo.json    [{i, quien, texto, ini, fin}] en segundos
  envolventes.json     {personaje: [0..1 por fotograma]} — cada mascota mueve la boca solo con su voz
  visemas.json         {personaje: "texto con una letra por fotograma"} — forma de la boca según el sonido
                       (A E I O U · M = labios cerrados m/b/p · F = f/v · C = otra consonante · espacio = calla).
                       Sale de los tiempos por palabra; sin ellos no se escribe y la boca usa solo la envolvente.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from envolvente import envolvente  # noqa: E402
import numpy as np  # noqa: E402

RAIZ = Path(__file__).resolve().parents[2]
ETIQUETA = re.compile(r"\[[^\]]*\]\s*")


def sin_etiquetas(texto: str) -> str:
    return re.sub(r"\s+", " ", ETIQUETA.sub("", texto)).strip()


VISEMA = {"a": "A", "á": "A", "e": "E", "é": "E", "i": "I", "í": "I", "y": "I", "o": "O", "ó": "O", "u": "U", "ú": "U",
          "ü": "U", "m": "M", "b": "M", "p": "M", "v": "M", "f": "F"}


def visemas(linea: list[dict], total: float, fps: int = 30) -> dict[str, str]:
    """Una letra de visema por fotograma y personaje, repartiendo cada palabra entre sus letras (vocales pesan doble)."""
    n = int(total * fps) + 2
    out: dict[str, list[str]] = {}
    for x in linea:
        v = out.setdefault(x["quien"], [" "] * n)
        for palabra, (a, b) in zip(x["texto"].split(), x.get("palabras", [])):
            letras = [c for c in palabra.lower() if c.isalpha() and c != "h"]
            if not letras:
                continue
            pesos = [2 if VISEMA.get(c, "C") in "AEIOU" else 1 for c in letras]
            t, tot = a, sum(pesos)
            for c, w in zip(letras, pesos):
                t1 = t + (b - a) * w / tot
                for f in range(int(round(t * fps)), max(int(round(t1 * fps)), int(round(t * fps)) + 1)):
                    if 0 <= f < n:
                        v[f] = VISEMA.get(c, "C")
                t = t1
    return {q: "".join(v) for q, v in out.items()}


def tiempos_palabras(linea: list[dict], wavs: list[Path], idioma: str = "es") -> bool:
    """Añade a cada frase «palabras»: [[ini, fin], ...] (s absolutos), una por palabra del texto, con faster-whisper.
    El texto del guion manda; Whisper solo pone el reloj (ver alinear_palabras.py)."""
    try:
        import soundfile as sf
        from faster_whisper import WhisperModel
        import alinear_palabras
        from alinear_palabras import alinear, expandir
        alinear_palabras.IDIOMA = idioma
    except ImportError as e:
        print(f"(sin tiempos por palabra: falta {e.name}; instala requirements-voz.txt)")
        return False
    modelo = WhisperModel("small", device="cpu", compute_type="int8")
    for x, wav in zip(linea, wavs):
        audio, sr = sf.read(str(wav), dtype="float32")
        if sr != 16000:
            audio = np.interp(np.arange(0, len(audio), sr / 16000), np.arange(len(audio)), audio).astype("float32")
        segs, _ = modelo.transcribe(audio, language=idioma, word_timestamps=True, beam_size=5)
        oidas = [(w.word.strip(), w.start, w.end) for s in segs for w in (s.words or [])]
        d = x["fin"] - x["ini"]
        pal = alinear(x["texto"].split(), expandir(oidas), 0.0, d)
        x["palabras"] = [[round(x["ini"] + min(max(p["ini"], 0), d), 3), round(x["ini"] + min(max(p["fin"], p["ini"], 0), d), 3)]
                         for p in pal]
    return True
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
    ap.add_argument("--sin-palabras", action="store_true")
    ap.add_argument("--idioma", default="es", help="idioma de las voces para Whisper (es, en…)")
    ap.add_argument("--pausa-max", type=float, default=0.45,
                    help="acorta a 0,3 s los silencios internos de una frase más largos que esto (0 = no tocar)")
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
        if a.pausa_max > 0:  # p. ej. Bit se quedaba 1,2 s callado a mitad de la frase 4 del Short 04
            filtro += f",silenceremove=stop_periods=-1:stop_duration={a.pausa_max}:stop_threshold=-40dB:stop_silence=0.3"
        if a.tempo != 1.0:
            filtro += f",atempo={a.tempo}"
        ffmpeg("-i", str(src), "-af", filtro, "-ar", "48000", "-ac", "1", str(out))
        d = duracion(out)
        t = max(0.0, t + pausa)
        linea.append({"i": i, "quien": quien, "texto": sin_etiquetas(texto), "ini": round(t, 3), "fin": round(t + d, 3)})
        partes.append((out, t))
        t += d

    mezclar(partes, pub / "voz.wav", ",apad=pad_dur=0.5,loudnorm=I=-16:TP=-1.5")
    total = duracion(pub / "voz.wav")
    if not a.sin_palabras and tiempos_palabras(linea, [p for p, _ in partes], a.idioma):
        (pub / "visemas.json").write_text(json.dumps(visemas(linea, total)))
        print("tiempos por palabra y visemas: ok (faster-whisper)")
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
