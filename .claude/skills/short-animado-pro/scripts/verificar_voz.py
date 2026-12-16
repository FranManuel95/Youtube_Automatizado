#!/usr/bin/env python3
"""Comprueba con reconocimiento de voz (faster-whisper, local, MIT) que cada frase de la
locución dice lo que pone el guion. Detecta finales cortados, palabras repetidas o inventadas:
lo que Claude no puede oír.

Uso: python verificar_voz.py VOZ.wav linea_tiempo.json [--modelo small] [--umbral 0.85]
Requiere: pip install faster-whisper (modelo descargado de Hugging Face; con proxy Xet bloqueado,
HF_HUB_DISABLE_XET=1). Sale con 1 si alguna frase queda por debajo del umbral.
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
import unicodedata
from pathlib import Path

NUM = {"mil novecientos diecinueve": "1919", "mil novecientos quince": "1915", "veintiuna": "21",
       "quince": "15", "nueve": "9", "cinco": "5", "ciento cincuenta": "150"}


def normal(t: str) -> list[str]:
    """Minúsculas, sin tildes, números en cifras y seseo neutralizado (z/ce/ci → s), para que
    las diferencias de ortografía de Whisper no cuenten como errores de la voz."""
    t = t.lower()
    t = "".join(c for c in unicodedata.normalize("NFD", t) if unicodedata.category(c) != "Mn")
    try:  # cualquier cifra que escriba Whisper («400», «1928») → letras, como en el guion
        from num2words import num2words
        t = re.sub(r"\d+", lambda m: num2words(int(m.group()), lang="es"), t)
        t = re.sub(r"ientas\b", "ientos", t)  # género: «cuatrocientas» = «cuatrocientos»
        t = re.sub(r"\bveintiuna\b", "veintiuno", t)
    except ImportError:  # sin num2words: tabla fija del episodio 01
        for k, v in sorted(NUM.items(), key=lambda kv: -len(kv[0])):
            t = re.sub(rf"\b{k}\b", v, t)
    t = re.sub(r"z", "s", t)
    t = re.sub(r"c([ei])", r"s\1", t)
    t = re.sub(r"\bde prisa\b", "deprisa", t)
    return re.findall(r"[a-z0-9]+", t)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("voz", type=Path)
    ap.add_argument("lt", type=Path)
    ap.add_argument("--modelo", default="small")
    ap.add_argument("--umbral", type=float, default=0.85)
    a = ap.parse_args()

    import numpy as np
    import soundfile as sf
    from faster_whisper import WhisperModel

    audio, sr = sf.read(a.voz, dtype="float32", always_2d=True)
    audio = audio.mean(axis=1)
    if sr != 16000:
        import librosa
        audio = librosa.resample(audio, orig_sr=sr, target_sr=16000)
        sr = 16000
    lt = json.loads(a.lt.read_text(encoding="utf-8"))
    modelo = WhisperModel(a.modelo, device="cpu", compute_type="int8")

    malas = 0
    for f in lt["frases"]:
        trozo = audio[int((f["inicio"] - 0.1) * sr): int((f["fin"] + 0.25) * sr)]
        segs, _ = modelo.transcribe(np.ascontiguousarray(trozo), language="es", beam_size=5, vad_filter=False)
        oido = " ".join(s.text for s in segs).strip()
        r = difflib.SequenceMatcher(None, normal(f["texto"]), normal(oido)).ratio()
        esperado, real = normal(f["texto"]), normal(oido)
        cola = esperado[-2:] == real[-2:]
        ok = r >= a.umbral and cola
        malas += not ok
        print(f"[{'OK  ' if ok else 'REVISAR'}] #{f['i']:>2} {r:.2f}{'' if cola else ' · final distinto'}")
        if not ok:
            print(f"      guion: {f['texto']}\n      oído:  {oido}")
    print("\nResultado:", "todas las frases coinciden" if not malas else f"{malas} frase(s) a revisar (¿final cortado?)")
    return 1 if malas else 0


if __name__ == "__main__":
    sys.exit(main())
