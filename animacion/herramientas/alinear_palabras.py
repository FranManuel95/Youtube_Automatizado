#!/usr/bin/env python3
"""Tiempos por palabra para los subtítulos, con el TEXTO DEL GUION como verdad.

faster-whisper (local, MIT) transcribe cada frase con marcas de tiempo por palabra; luego se
alinean sus palabras con las del guion (difflib sobre formas normalizadas). Las palabras del
guion que Whisper no reconoce (p. ej. «Coteaba») toman el tiempo de su pareja más cercana o se
interpolan entre anclas, así que nunca se muestra el error de Whisper, solo su reloj.

Uso: python alinear_palabras.py VOZ.wav linea_tiempo.json SALIDA.json [--modelo small]
Salida: {"frases": [{"i": 0, "palabras": [{"w": "En", "ini": 0.41, "fin": 0.52}, ...]}, ...]}
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import unicodedata
from pathlib import Path

import numpy as np

# cifras que Whisper escribe con dígitos → palabras tal como están en los guiones
CIFRAS = {"1919": "mil novecientos diecinueve", "1915": "mil novecientos quince", "21": "veintiuna",
          "15": "quince", "9": "nueve", "5": "cinco", "150": "ciento cincuenta"}


def norm(w: str) -> str:
    w = "".join(c for c in unicodedata.normalize("NFD", w.lower()) if unicodedata.category(c) != "Mn")
    w = re.sub(r"[^a-z0-9]", "", w)
    w = w.replace("z", "s")
    w = re.sub(r"ientas$", "ientos", w)  # género de las cifras: «cuatrocientas» = «cuatrocientos»
    w = "veintiuno" if w == "veintiuna" else w
    return re.sub(r"c([ei])", r"s\1", w)


IDIOMA = "es"  # lo cambia armar_dialogo.py --idioma


def letras(w: str) -> str:
    """«1928» → «mil novecientos veintiocho» (num2words; si no está, tabla CIFRAS)."""
    if w in CIFRAS and IDIOMA == "es":
        return CIFRAS[w]
    if w.isdigit():
        try:
            from num2words import num2words
            if IDIOMA == "en" and len(w) == 4 and w[2:] != "00":  # 1752 → seventeen fifty-two (como se dice)
                return f"{num2words(int(w[:2]), lang='en')} {num2words(int(w[2:]), lang='en')}"
            if IDIOMA == "en" and len(w) == 4 and w[1:] != "000":  # 1900 → nineteen hundred
                return f"{num2words(int(w[:2]), lang='en')} hundred"
            return num2words(int(w), lang=IDIOMA)
        except ImportError:
            pass
    return ""


def expandir(palabras: list[tuple[str, float, float]]) -> list[tuple[str, float, float]]:
    """«1919» (una palabra de Whisper) → «mil novecientos diecinueve», repartiendo su tiempo."""
    out = []
    for w, a, b in palabras:
        trozos = letras(norm(w)).split() or [w]
        n = len(trozos)
        for k, t in enumerate(trozos):
            out.append((t, a + (b - a) * k / n, a + (b - a) * (k + 1) / n))
    return out


def alinear(guion: list[str], oidas: list[tuple[str, float, float]], ini: float, fin: float) -> list[dict]:
    g = [norm(w) for w in guion]
    o = [norm(w) for w, _, _ in oidas]
    t: list[tuple[float, float] | None] = [None] * len(guion)
    sm = difflib.SequenceMatcher(None, g, o, autojunk=False)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            for k in range(i2 - i1):
                t[i1 + k] = oidas[j1 + k][1:]
        elif op == "replace" and j2 > j1:
            # mismo hueco con distinto texto («Coteaba» por «Goteaba»): reparte el tramo oído
            a, b = oidas[j1][1], oidas[j2 - 1][2]
            pesos = np.cumsum([0] + [len(x) + 1 for x in guion[i1:i2]], dtype=float)
            pesos /= pesos[-1]
            for k in range(i2 - i1):
                t[i1 + k] = (a + (b - a) * pesos[k], a + (b - a) * pesos[k + 1])
    # interpolar lo que quede sin ancla, por longitud de palabra, entre la anterior y la siguiente
    k = 0
    while k < len(t):
        if t[k] is not None:
            k += 1
            continue
        j = k
        while j < len(t) and t[j] is None:
            j += 1
        a = t[k - 1][1] if k > 0 else ini
        b = t[j][0] if j < len(t) else fin
        pesos = np.cumsum([0] + [len(x) + 1 for x in guion[k:j]], dtype=float)
        pesos /= pesos[-1]
        for m in range(k, j):
            t[m] = (a + (b - a) * pesos[m - k], a + (b - a) * pesos[m - k + 1])
        k = j
    return [{"w": w, "ini": round(x[0], 3), "fin": round(x[1], 3)} for w, x in zip(guion, t)]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("voz", type=Path)
    ap.add_argument("lt", type=Path)
    ap.add_argument("salida", type=Path)
    ap.add_argument("--modelo", default="small")
    a = ap.parse_args()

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
    salida = []
    for f in lt["frases"]:
        base = max(0.0, f["inicio"] - 0.1)
        trozo = np.ascontiguousarray(audio[int(base * sr): int((f["fin"] + 0.2) * sr)])
        segs, _ = modelo.transcribe(trozo, language="es", word_timestamps=True, beam_size=5)
        oidas = [(w.word.strip(), base + w.start, base + w.end) for s in segs for w in (s.words or [])]
        guion = f["texto"].split()
        pal = alinear(guion, expandir(oidas), f["inicio"], f["fin"])
        # nunca fuera de la frase
        for p in pal:
            p["ini"] = round(min(max(p["ini"], f["inicio"]), f["fin"]), 3)
            p["fin"] = round(min(max(p["fin"], p["ini"]), f["fin"]), 3)
        salida.append({"i": f["i"], "palabras": pal})
        print(f"#{f['i']:>2} {len(oidas)} oídas → {len(pal)} del guion", flush=True)
    a.salida.write_text(json.dumps({"frases": salida}, ensure_ascii=False, indent=1), encoding="utf-8")
    print("ok", a.salida)


if __name__ == "__main__":
    main()
