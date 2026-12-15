"""Chatterbox: una frase por archivo + linea_tiempo.json (inicio/fin de cada frase)."""
import json, sys, wave, numpy as np, torch, librosa
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
frases_p, ref, out = sys.argv[1:4]
torch.set_num_threads(4)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
frases = json.load(open(frases_p, encoding="utf-8"))
sr = m.sr; t = 0.4; audio = [np.zeros(int(0.4*sr), np.float32)]; tl = []
for i, (pausa, texto) in enumerate(frases):
    w = m.generate(texto, language_id="es", audio_prompt_path=ref, exaggeration=0.5, cfg_weight=0.5)
    w = w.squeeze().numpy().astype(np.float32)
    w, _ = librosa.effects.trim(w, top_db=40)
    tl.append({"i": i, "texto": texto, "inicio": round(t, 3), "fin": round(t + len(w)/sr, 3)})
    audio += [w, np.zeros(int(pausa*sr), np.float32)]; t += len(w)/sr + pausa
    print(f"frase {i+1}/{len(frases)} {len(w)/sr:.1f}s", flush=True)
a = np.concatenate(audio); a = a/np.max(np.abs(a))*0.89
with wave.open(out + "/voz.wav", "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((a*32767).astype(np.int16).tobytes())
json.dump({"duracion": round(t, 3), "frases": tl}, open(out + "/linea_tiempo.json", "w"), ensure_ascii=False, indent=1)
print("ok", round(t, 1))
