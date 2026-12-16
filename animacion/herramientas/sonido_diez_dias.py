"""Música y efectos sintetizados (propios, sin licencias) del Short 03 «diez días».

Uso: python sonido_diez_dias.py LINEA_TIEMPO.json SALIDA_DIR
Los instantes de los efectos replican los de src/short03/DiezDias.tsx (fotogramas a 30 fps).
Música: bucle cómico de pizzicato + bajo saltarín (Do mayor), con silencio corto en el clímax y noche suave al final.
"""

import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).parent))
import sonido_short as S  # noqa: E402

SR, seg, env, filtro, ruido, poner = S.SR, S.seg, S.env, S.filtro, S.ruido, S.poner
F = lambda fr: fr / 30  # noqa: E731


def tono(fr: float, dur: float, a: float = 0.004, d: float = 0.2, arm: tuple = ((1, 1), (2, 0.3), (3, 0.12))) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * fr * k * t) * g for k, g in arm) * env(n, a, d, 5)


def pop() -> np.ndarray:
    n = seg(0.12)
    t = np.arange(n) / SR
    fr = 300 + 900 * np.exp(-t / 0.02)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.001, 0.08, 6)


def boing() -> np.ndarray:
    n = seg(0.45)
    t = np.arange(n) / SR
    fr = 180 + 220 * (1 - np.exp(-t / 0.06)) + 25 * np.sin(2 * np.pi * 14 * t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.003, 0.35, 4)


def sello() -> np.ndarray:  # golpe de tampón: grave seco + clic
    n = seg(0.35)
    t = np.arange(n) / SR
    grave = np.sin(2 * np.pi * np.cumsum(110 * np.exp(-t / 0.08) + 45) / SR) * env(n, 0.001, 0.2, 5)
    clic = filtro(ruido(n), "bandpass", [1500, 6000], 2) * env(n, 0.0005, 0.03, 8)
    return np.tanh(1.6 * grave) + 0.5 * clic


def bip() -> np.ndarray:
    return 0.5 * np.concatenate([tono(1320, 0.07, d=0.06, arm=((1, 1),)), np.zeros(seg(0.03)), tono(1760, 0.07, d=0.06, arm=((1, 1),))])


def musica(dur: float) -> np.ndarray:
    n = seg(dur)
    out = np.zeros(n)
    bpm = 132
    paso = 60 / bpm / 2  # corcheas
    acordes = [[261.6, 329.6, 392.0], [293.7, 349.2, 440.0], [246.9, 293.7, 392.0], [261.6, 329.6, 392.0]]  # C Dm G/B C
    bajos = [130.8, 146.8, 98.0, 130.8]
    patron = [0, 2, 1, 2, 0, 2, 1, 2]
    k = 0
    t = 0.0
    while t < dur:
        compas = int(t / (paso * 8)) % 4
        ac = acordes[compas]
        poner(out, 0.16 * tono(ac[patron[k % 8]] * 2, 0.25, d=0.12), t)
        if k % 2 == 0:
            b = bajos[compas] * (1.5 if k % 8 == 4 else 1)
            poner(out, 0.28 * tono(b, 0.3, a=0.002, d=0.18, arm=((1, 1), (2, 0.5))), t)
        if k % 4 == 2:
            poner(out, 0.05 * filtro(ruido(seg(0.05)), "highpass", 6000) * env(seg(0.05), 0.0005, 0.02, 6), t)
        t += paso
        k += 1
    tt = np.arange(n) / SR
    g = np.ones(n)
    g *= np.clip(np.abs(tt - F(898)) / 0.25, 0.0, 1.0) ** 0.5  # hueco antes del salto
    noche = (tt > F(1676)) & (tt < F(1758))
    g[noche] *= 0.35
    g *= np.minimum(1, tt / 0.3)
    return out * g


def main() -> None:
    tl = json.load(open(sys.argv[1]))
    salida = Path(sys.argv[2])
    salida.mkdir(parents=True, exist_ok=True)
    dur = tl[-1]["fin"] + 1.0
    efx = np.zeros(seg(dur))
    for l in tl[1:]:
        poner(efx, 0.35 * S.zumbido(0.35), max(0, l["ini"] - 0.2))  # whoosh en cada cambio de turno
    for fr in (0, 128, 205):
        poner(efx, 0.8 * boing(), F(fr + 10))  # aterrizan
    for fr in (98, 369, 627, 1311, 1440, 1758):
        poner(efx, 0.5 * boing(), F(fr + 4))  # saltos de sorpresa
    for fr in (160, 290, 455, 945, 1330, 1762):
        poner(efx, 0.9 * sello(), F(fr))
    poner(efx, 0.8 * S.papel(0.4), F(104))
    for k in range(11):
        poner(efx, 0.55 * S.papel(0.18), F(900 + k * 4))
    for fr in (372, 420, 491, 569, 627, 670, 721, 730, 987, 1010, 1060, 1110, 1169, 1195, 1225, 1540, 1585, 1630):
        poner(efx, 0.4 * pop(), F(fr))
    for k in range(10):
        poner(efx, 0.25 * tono(880, 0.06, d=0.04), F(761 + k * 5))  # tachones del calendario
    for fr in (136, 1311):
        poner(efx, 0.35 * bip(), F(fr))
    poner(efx, 0.6 * S.caida_subgrave(1.2), F(944))
    mus = musica(dur)
    sf.write(salida / "musica.wav", np.stack([mus, mus], 1).astype(np.float32), SR)
    sf.write(salida / "efectos.wav", np.stack([efx, efx], 1).astype(np.float32), SR)
    print("ok", salida)


if __name__ == "__main__":
    main()
