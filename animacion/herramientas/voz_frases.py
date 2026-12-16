"""Chatterbox por frases, con caché: solo sintetiza las frases nuevas o cambiadas.

Uso: python voz_frases.py FRASES.json REFERENCIA.wav SALIDA_DIR [--cache DIR] [--tempo 1.04] [--compactar 0.6]
FRASES.json: [[pausa_despues_s, "texto"], ...] o [pausa, "texto", {"toma": 2, "exaggeration": 0.7}]
  toma: otra semilla (otra interpretación de la misma frase); exaggeration: más intención (0.5 = normal).
--tempo: acelera cada frase con ffmpeg atempo (sin cambiar el tono); los tiempos salen ya ajustados.
Salida: SALIDA_DIR/voz.wav + SALIDA_DIR/linea_tiempo.json ({duracion, frases:[{i,texto,inicio,fin}]}).
Caché: un wav por frase, nombrado por hash(texto + referencia). Cada frase se iguala en volumen
(RMS) para que las reutilizadas y las nuevas suenen igual.
"""

import argparse
import hashlib
import json
import wave
from pathlib import Path

import numpy as np

SR_SALIDA = 24_000
RMS_OBJETIVO = 0.08


def clave(texto: str, ref: str, opc: dict | None = None) -> str:
    extra = "" if not opc else "|" + json.dumps(opc, sort_keys=True)  # sin opciones: misma clave que antes
    return hashlib.sha1(f"{Path(ref).name}|{texto}{extra}".encode()).hexdigest()[:16]


def acelerar(w: np.ndarray, tempo: float) -> np.ndarray:
    import subprocess
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(SR_SALIDA), "-ac", "1", "-i", "-",
                        "-af", f"atempo={tempo}", "-f", "f32le", "-"], input=w.astype(np.float32).tobytes(),
                       capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()


def leer(p: Path) -> np.ndarray:
    import soundfile as sf
    x, sr = sf.read(p, dtype="float32")
    assert sr == SR_SALIDA, f"{p}: {sr} Hz"
    return x


def compactar(w: np.ndarray, max_hueco: float = 0.7, umbral_db: float = -32.0) -> np.ndarray:
    """Quita la cola/arranque mudos (respiración, ruido) y acorta los huecos internos a max_hueco s.

    Ventanas de 20 ms; «mudo» = RMS por debajo de umbral_db respecto a la ventana más fuerte.
    Las pausas dramáticas se escriben en FRASES.json, no las decide el modelo.
    """
    v = int(0.02 * SR_SALIDA)
    n = len(w) // v
    if n < 3:
        return w
    rms = np.sqrt(np.mean(w[: n * v].reshape(n, v) ** 2, axis=1)) + 1e-9
    voz = 20 * np.log10(rms / rms.max()) > umbral_db
    idx = np.where(voz)[0]
    if len(idx) == 0:
        return w
    ini, fin = max(0, idx[0] - 2), min(n, idx[-1] + 5)  # 40 ms antes, 100 ms después
    partes, k, tope = [], ini, int(max_hueco / 0.02)
    while k < fin:
        j = k
        while j < fin and voz[j] == voz[k]:
            j += 1
        largo = j - k
        if not voz[k] and largo > tope:  # hueco largo: conserva los bordes y quita el centro
            partes.append(w[k * v:(k + tope // 2) * v])
            partes.append(w[(j - tope // 2) * v:j * v])
        else:
            partes.append(w[k * v:j * v])
        k = j
    return np.concatenate(partes)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("frases")
    ap.add_argument("referencia")
    ap.add_argument("salida")
    ap.add_argument("--cache", default=None)
    ap.add_argument("--tempo", type=float, default=1.0)
    ap.add_argument("--compactar", type=float, default=0.0,
                    help="acorta huecos internos a N s y quita colas mudas (0 = no tocar)")
    a = ap.parse_args()
    frases = json.loads(Path(a.frases).read_text(encoding="utf-8"))
    out = Path(a.salida)
    out.mkdir(parents=True, exist_ok=True)
    cache = Path(a.cache) if a.cache else out / "cache_frases"
    cache.mkdir(parents=True, exist_ok=True)

    modelo = None
    trozos = []
    frases = [(f[0], f[1], f[2] if len(f) > 2 else {}) for f in frases]
    for i, (_, texto, opc) in enumerate(frases):
        p = cache / f"{clave(texto, a.referencia, opc)}.wav"
        if not p.exists():
            if modelo is None:
                import torch
                from chatterbox.mtl_tts import ChatterboxMultilingualTTS
                torch.set_num_threads(4)
                modelo = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
                assert modelo.sr == SR_SALIDA
            import librosa
            import soundfile as sf
            import torch
            torch.manual_seed(1000 + int(opc.get("toma", 0)))
            w = modelo.generate(texto, language_id="es", audio_prompt_path=a.referencia,
                                exaggeration=float(opc.get("exaggeration", 0.5)),
                                cfg_weight=float(opc.get("cfg_weight", 0.5))).squeeze().numpy().astype(np.float32)
            w, _ = librosa.effects.trim(w, top_db=40)
            sf.write(p, w, SR_SALIDA)
            print(f"frase {i + 1}/{len(frases)} NUEVA {len(w) / SR_SALIDA:.1f}s", flush=True)
        else:
            print(f"frase {i + 1}/{len(frases)} caché", flush=True)
        w = leer(p)
        if a.compactar > 0:
            w = compactar(w, a.compactar)
        if a.tempo != 1.0:
            w = acelerar(w, a.tempo)
        trozos.append(w * (RMS_OBJETIVO / (np.sqrt(np.mean(w ** 2)) + 1e-9)))

    t = 0.4
    audio = [np.zeros(int(0.4 * SR_SALIDA), np.float32)]
    tl = []
    for i, ((pausa, texto, _), w) in enumerate(zip(frases, trozos)):
        tl.append({"i": i, "texto": texto, "inicio": round(t, 3), "fin": round(t + len(w) / SR_SALIDA, 3)})
        audio += [w, np.zeros(int(pausa * SR_SALIDA), np.float32)]
        t += len(w) / SR_SALIDA + pausa
    x = np.concatenate(audio)
    x = x / np.max(np.abs(x)) * 0.89
    with wave.open(str(out / "voz.wav"), "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(SR_SALIDA)
        f.writeframes((x * 32767).astype(np.int16).tobytes())
    (out / "linea_tiempo.json").write_text(
        json.dumps({"duracion": round(t, 3), "frases": tl}, ensure_ascii=False, indent=1), encoding="utf-8")
    print("ok", round(t, 1))


if __name__ == "__main__":
    main()
