import sys, wave, numpy as np, torch
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
torch.set_num_threads(4)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
frases = [
 (0.5, "En mil novecientos diecinueve, una ola mató a veintiuna personas en Boston."),
 (0.7, "Y no era de agua."),
 (0.4, "Quince de enero. Un mediodía templado, raro en pleno invierno."),
 (0.6, "Junto al puerto, un tanque de quince metros guardaba casi nueve millones de litros de melaza."),
]
out=[]
for p,t in frases:
    w = m.generate(t, language_id="es", exaggeration=0.6, cfg_weight=0.4)
    out += [w.squeeze().numpy().astype(np.float32), np.zeros(int(p*m.sr),np.float32)]
a=(np.clip(np.concatenate(out),-1,1)*32767).astype(np.int16)
with wave.open(sys.argv[1],"wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(m.sr); f.writeframes(a.tobytes())
print("ok", len(a)/m.sr)
