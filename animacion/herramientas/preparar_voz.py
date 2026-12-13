"""Genera la locución de un episodio con Piper (local) y su línea de tiempo.

Uso:
    python preparar_voz.py GUION.md CARPETA_SALIDA --modelo ruta/voz.onnx

Produce en CARPETA_SALIDA:
    voz.wav              locución completa (mono 22.05 kHz)
    linea_tiempo.json    escenas -> frases -> palabras con tiempos (s)
    envolvente.json      volumen por fotograma (30 fps), para mover la boca

Los tiempos de palabra se reparten dentro de cada frase según su longitud
(Piper no da alineación); bastan para subtítulos de 1-3 palabras.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np

FPS = 30
PAUSA_FRASE = 0.45
PAUSA_ESCENA = 1.3
CABECERA = re.compile(r"^\[ESCENA (\d+) · ([^\]]+)\]\s*$")


def leer_escenas(guion: Path) -> list[dict]:
    texto = guion.read_text(encoding="utf-8")
    bloque = texto.split("## Guion (locución)", 1)[1].split("## Fuentes", 1)[0]
    escenas: list[dict] = []
    for linea in bloque.splitlines():
        m = CABECERA.match(linea.strip())
        if m:
            escenas.append({"id": int(m.group(1)), "nombre": m.group(2).strip(), "texto": ""})
        elif linea.strip() and escenas:
            escenas[-1]["texto"] += (" " if escenas[-1]["texto"] else "") + linea.strip()
    for e in escenas:
        e["frases"] = [f.strip() for f in re.split(r"(?<=[.!?¿:])\s+(?=[¿¡A-ZÁÉÍÓÚÑ])", e["texto"]) if f.strip()]
    return escenas


def sintetizar(frase: str, modelo: Path, destino: Path, escala: float) -> np.ndarray:
    subprocess.run(
        ["piper", "-m", str(modelo), "-f", str(destino), "--length-scale", str(escala), "--sentence-silence", "0"],
        input=frase.encode("utf-8"),
        check=True,
        capture_output=True,
    )
    with wave.open(str(destino)) as w:
        datos = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
        return datos, w.getframerate()


def recortar_silencio(audio: np.ndarray, umbral: int = 300) -> np.ndarray:
    idx = np.where(np.abs(audio) > umbral)[0]
    if len(idx) == 0:
        return audio
    return audio[max(0, idx[0] - 400) : idx[-1] + 800]


def repartir_palabras(frase: str, inicio: float, fin: float) -> list[dict]:
    palabras = frase.split()
    pesos = [len(re.sub(r"[^\wáéíóúñü]", "", p, flags=re.I)) + 2 for p in palabras]
    total = sum(pesos)
    t = inicio
    salida = []
    for p, peso in zip(palabras, pesos):
        d = (fin - inicio) * peso / total
        salida.append({"w": p, "s": round(t, 3), "e": round(t + d, 3)})
        t += d
    return salida


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("guion", type=Path)
    ap.add_argument("salida", type=Path)
    ap.add_argument("--modelo", type=Path, required=True)
    ap.add_argument("--escala", type=float, default=1.05, help="length-scale de Piper (>1 más lento)")
    args = ap.parse_args()
    args.salida.mkdir(parents=True, exist_ok=True)

    escenas = leer_escenas(args.guion)
    trozos: list[np.ndarray] = []
    sr = 22050
    t = 0.6  # respiro inicial
    trozos.append(np.zeros(int(sr * 0.6), dtype=np.int16))
    with tempfile.TemporaryDirectory() as tmp:
        for e in escenas:
            e["inicio"] = round(t, 3)
            frases_out = []
            for i, frase in enumerate(e["frases"]):
                audio, sr = sintetizar(frase, args.modelo, Path(tmp) / "f.wav", args.escala)
                audio = recortar_silencio(audio)
                dur = len(audio) / sr
                frases_out.append({"texto": frase, "s": round(t, 3), "e": round(t + dur, 3), "palabras": repartir_palabras(frase, t, t + dur)})
                trozos.append(audio)
                t += dur
                pausa = PAUSA_FRASE if i < len(e["frases"]) - 1 else PAUSA_ESCENA
                trozos.append(np.zeros(int(sr * pausa), dtype=np.int16))
                t += pausa
            e["fin"] = round(t, 3)
            e["frases"] = frases_out
            del e["texto"]

    voz = np.concatenate(trozos)
    with wave.open(str(args.salida / "voz.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(voz.tobytes())

    # envolvente por fotograma (0..1) para la boca
    paso = sr // FPS
    n = len(voz) // paso
    rms = np.sqrt(np.mean((voz[: n * paso].astype(np.float32).reshape(n, paso) / 32768) ** 2, axis=1))
    rms = np.clip(rms / (np.percentile(rms[rms > 0.01], 90) if np.any(rms > 0.01) else 1), 0, 1)
    (args.salida / "envolvente.json").write_text(json.dumps([round(float(x), 3) for x in rms]))

    duracion = round(len(voz) / sr, 3)
    (args.salida / "linea_tiempo.json").write_text(
        json.dumps({"fps": FPS, "duracion": duracion, "escenas": escenas}, ensure_ascii=False, indent=1), encoding="utf-8"
    )
    print(f"{len(escenas)} escenas, {duracion:.1f} s ({duracion / 60:.1f} min)")


if __name__ == "__main__":
    main()
