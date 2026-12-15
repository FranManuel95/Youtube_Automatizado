"""Chatterbox por frases, con caché: solo sintetiza las frases nuevas o cambiadas.

Uso: python voz_frases.py FRASES.json REFERENCIA.wav SALIDA_DIR [--cache DIR]
FRASES.json: [[pausa_despues_s, "texto"], ...]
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


def clave(texto: str, ref: str) -> str:
    return hashlib.sha1(f"{Path(ref).name}|{texto}".encode()).hexdigest()[:16]


def leer(p: Path) -> np.ndarray:
    import soundfile as sf
    x, sr = sf.read(p, dtype="float32")
    assert sr == SR_SALIDA, f"{p}: {sr} Hz"
    return x


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("frases")
    ap.add_argument("referencia")
    ap.add_argument("salida")
    ap.add_argument("--cache", default=None)
    a = ap.parse_args()
    frases = json.loads(Path(a.frases).read_text(encoding="utf-8"))
    out = Path(a.salida)
    out.mkdir(parents=True, exist_ok=True)
    cache = Path(a.cache) if a.cache else out / "cache_frases"
    cache.mkdir(parents=True, exist_ok=True)

    modelo = None
    trozos = []
    for i, (_, texto) in enumerate(frases):
        p = cache / f"{clave(texto, a.referencia)}.wav"
        if not p.exists():
            if modelo is None:
                import torch
                from chatterbox.mtl_tts import ChatterboxMultilingualTTS
                torch.set_num_threads(4)
                modelo = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
                assert modelo.sr == SR_SALIDA
            import librosa
            import soundfile as sf
            w = modelo.generate(texto, language_id="es", audio_prompt_path=a.referencia,
                                exaggeration=0.5, cfg_weight=0.5).squeeze().numpy().astype(np.float32)
            w, _ = librosa.effects.trim(w, top_db=40)
            sf.write(p, w, SR_SALIDA)
            print(f"frase {i + 1}/{len(frases)} NUEVA {len(w) / SR_SALIDA:.1f}s", flush=True)
        else:
            print(f"frase {i + 1}/{len(frases)} caché", flush=True)
        w = leer(p)
        trozos.append(w * (RMS_OBJETIVO / (np.sqrt(np.mean(w ** 2)) + 1e-9)))

    t = 0.4
    audio = [np.zeros(int(0.4 * SR_SALIDA), np.float32)]
    tl = []
    for i, ((pausa, texto), w) in enumerate(zip(frases, trozos)):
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
