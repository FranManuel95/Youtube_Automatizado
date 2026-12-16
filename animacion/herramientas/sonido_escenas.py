"""Música y efectos sintetizados a partir de la sección «sonido» de escenas.json (plantilla genérica).

Uso: python sonido_escenas.py ESCENAS.json LINEA_TIEMPO.json SALIDA_DIR
Lee palabras.json junto a la línea de tiempo. Además de los eventos declarados, añade solos:
  - whoosh + papel en cada escena con entrada «hoja» y fogonazo de flash en cada FotoArchivo;
  - silencio total (música y efectos) en sonido.silencio y reverb amplia en sonido.reverb_mapa.
Las piezas de síntesis se reutilizan de sonido_short.py (Short 01).
"""

import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).parent))
import sonido_short as S  # noqa: E402
from anclas import Anclas  # noqa: E402

seg, env, filtro, ruido, poner, pad = S.seg, S.env, S.filtro, S.ruido, S.poner, S.pad
SR = S.SR


def tic() -> np.ndarray:
    n = seg(0.08)
    return filtro(ruido(n), "bandpass", [1800, 5000], 2) * env(n, 0.0005, 0.02, 8)


def tecla() -> np.ndarray:
    n = seg(0.09)
    t = np.arange(n) / SR
    golpe = np.sin(2 * np.pi * 180 * t) * env(n, 0.001, 0.03, 8)
    return 0.6 * filtro(ruido(n), "highpass", 2500) * env(n, 0.0005, 0.015, 8) + 0.5 * golpe


def timbre(dur: float = 1.0) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    f = np.where((t * 20).astype(int) % 2 == 0, 1180.0, 1460.0)  # campanilla eléctrica que alterna
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(2 * np.pi * np.cumsum(2.7 * f) / SR)
    return x * np.minimum(1, t / 0.01) * np.minimum(1, (dur - t) / 0.1).clip(0, 1) * 0.6


def flash() -> np.ndarray:
    n = seg(0.35)
    return filtro(ruido(n), "lowpass", 1800) * env(n, 0.004, 0.12)


def sfx(nombre: str, dur: float | None) -> np.ndarray:
    d = dur or 1.0
    return {
        "golpe": lambda: S.golpe(), "remache": lambda: S.remache(), "zumbido": lambda: S.zumbido(dur or 0.5),
        "papel": lambda: S.papel(dur or 0.4), "rugido": lambda: S.rugido_liquido(d), "chirrido": lambda: S.chirrido_hierro(d),
        "gota": lambda: S.gota(), "burbuja": lambda: S.burbuja(), "riser": lambda: S.riser(d),
        "subgrave": lambda: S.caida_subgrave(d), "campana": lambda: S.campana(), "ambiente": lambda: S.ambiente_puerto(d),
        "tic": tic, "tecla": tecla, "timbre": lambda: timbre(d), "flash": flash,
    }[nombre]()


def main() -> None:
    guion = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    ltp = Path(sys.argv[2])
    sal = Path(sys.argv[3])
    A = Anclas(ltp, ltp.with_name("palabras.json"), guion["cola"])
    total = A.total
    N = seg(total)
    escenas = guion["escenas"]
    # instantes de cada escena (igual que ShortEscenas.tsx)
    ini = [A(e["de"]) for e in escenas]
    fin = [A(e["a"]) if "a" in e else (ini[k + 1] if k + 1 < len(escenas) else total) for k, e in enumerate(escenas)]

    def T(a: dict) -> float:
        if "escena" in a:
            k = a["escena"]
            return ini[k] + a.get("frac", 0) * (fin[k] - ini[k]) + a.get("s", 0)
        return A(a)

    son = guion["sonido"]
    m = np.zeros(N)
    for ev in son["musica"]:
        g = ev.get("g", 0.3)
        if ev["tipo"] == "dron":
            poner(m, g * pad(ev["notas"], total, ataque=2.5, brillo=300), 0)
            continue
        t0, t1 = T(ev["de"]), T(ev["a"])
        if ev["tipo"] == "pad":
            poner(m, g * pad(ev["notas"], t1 - t0 + 0.6, ataque=ev.get("ataque", 1.0), brillo=ev.get("brillo", 1400),
                             tremolo=ev.get("tremolo", 0)), t0)
        elif ev["tipo"] == "progresion":
            acordes = [["D3", "F3", "A3"], ["Bb2", "D3", "F3"], ["G2", "Bb2", "D3"], ["A2", "C#3", "E3"]]
            t, k = t0, 0
            while t < t1:
                d = min(4.0, t1 - t)
                poner(m, g * pad(acordes[k % 4], d + 0.6, ataque=1.0), t)
                t += 4.0
                k += 1
        elif ev["tipo"] == "latido":
            t = t0
            while t < t1:
                frac = (t - t0) / max(0.1, t1 - t0)
                poner(m, g * S.latido(ev.get("f0", 85), ev.get("f1", 42)), t)
                t += 60 / (ev["bpm0"] + (ev["bpm1"] - ev["bpm0"]) * frac)
    m = S.reverb(m, 2.8, 0.35)
    m[-seg(1.0):] *= np.linspace(1, 0, seg(1.0))

    e = np.zeros(N)
    for ev in son["efectos"]:
        g = ev.get("g", 0.5)
        if "cada" in ev:
            t, t1 = T(ev["de"]), T(ev["a"])
            while t < t1:
                poner(e, g * sfx(ev["sfx"], ev.get("dur")), t)
                t += ev["cada"]
            continue
        t0 = T(ev["en"])
        dur = T(ev["dur_hasta"]) - t0 if "dur_hasta" in ev else ev.get("dur")
        poner(e, g * sfx(ev["sfx"], dur), t0)
    for k, esc in enumerate(escenas):  # transiciones automáticas
        if esc.get("entrada") == "hoja":
            poner(e, 0.45 * S.zumbido(0.5), ini[k] - 0.1)
            poner(e, 0.35 * S.papel(0.4), ini[k] + 0.05)
        if esc["id"] == "FotoArchivo":
            poner(e, 0.5 * flash(), ini[k])
            poner(e, 0.25 * S.remache(), ini[k])

    mapa = np.zeros(N)
    for a, b in son.get("reverb_mapa", []):
        mapa[seg(T(a)):seg(T(b))] = 1.0
    mapa = np.convolve(mapa, np.ones(seg(0.25)) / seg(0.25), mode="same")
    e = e * (1 - 0.35 * mapa) + S.reverb(e, 2.2, 1.0) * 0.35 * mapa
    if "silencio" in son:
        s0, s1 = T(son["silencio"]["de"]), T(son["silencio"]["a"])
        for x in (m, e):
            x[seg(s0):seg(s1)] = 0.0
            x[seg(s0) - seg(0.03):seg(s0)] *= np.linspace(1, 0, seg(0.03))

    sal.mkdir(parents=True, exist_ok=True)
    for nombre, x, ancho in (("musica.wav", m, 0.25), ("efectos.wav", e, 0.1)):
        x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
        d = int(0.012 * SR * ancho * 4)
        izq, der = x, np.concatenate([np.zeros(d), x[:-d]]) if d else x
        sf.write(sal / nombre, np.stack([izq, der], 1).astype(np.float32), SR)
    print("ok", round(total, 2), "s ·", len(son["efectos"]), "efectos declarados")


if __name__ == "__main__":
    main()
