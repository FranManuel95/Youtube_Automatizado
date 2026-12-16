"""Música sintetizada por código (gratis y sin licencias) para los episodios con mascotas.

Estilos (cada uno con capas que se suman según el `nivel` 0-1 de la sección):
  comedia   · do mayor, 132 bpm: pizzicato + bajo «oom-pah» + caja china + charles
  aventura  · re menor, 116 bpm: cuerdas + ostinato grave + timbales y caja militar + metales (≥ 0.7)
  tension   · 100 bpm: pedal grave oscuro + latido + trémolo agudo que sube (cámara lenta, «esperad…»)
  misterio  · la menor, 84 bpm: colchón oscuro + carillón + pulso grave
  epica     · do mayor, 117 bpm, F–Fm–C–G: cuerdas en semicorcheas + taikos + platillo + metales heroicos (≥ 0.7) + coro (≥ 0.85)
Secciones: [(t_seg, estilo, nivel)]; cada sección arranca su propio compás en t (los cambios caen en el corte).
"""

from __future__ import annotations

import numpy as np

import sonido_short as S

SR, seg, env, filtro, ruido, poner, sierra = S.SR, S.seg, S.env, S.filtro, S.ruido, S.poner, S.sierra


def hz(m: float) -> float:
    return 440.0 * 2 ** ((m - 69) / 12)


def _t(dur: float) -> np.ndarray:
    return np.arange(seg(dur)) / SR


# --- instrumentos ---
def pizz(m: float, dur: float = 0.3) -> np.ndarray:
    t = _t(dur)
    f = hz(m)
    x = sum(np.sin(2 * np.pi * f * k * t) * a for k, a in ((1, 1), (2, 0.35), (3, 0.15), (4, 0.06)))
    return x * env(len(t), 0.003, 0.14)


def bajo(m: float, dur: float = 0.3) -> np.ndarray:
    t = _t(dur)
    f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(4 * np.pi * f * t) + 0.15 * np.sin(6 * np.pi * f * t)
    return x * env(len(t), 0.004, 0.2)


def cuerdas(notas: list[float], dur: float, brillo: float = 1800, ataque: float = 0.25) -> np.ndarray:
    n = seg(dur)
    x = np.zeros(n)
    for m in notas:
        for d in (-0.1, 0.0, 0.11):
            x += sierra(hz(m) * 2 ** (d / 12), n, 12)
    x = filtro(x, "lowpass", brillo, 2) / (len(notas) * 3 * 1.6)
    t = np.arange(n) / SR
    return x * np.minimum(1, t / ataque) * np.clip((dur - t) / 0.15, 0, 1)


def metales(notas: list[float], dur: float, brillo: float = 3200) -> np.ndarray:
    n = seg(dur)
    x = sum(sierra(hz(m), n, 16) + sierra(hz(m) * 1.004, n, 16) for m in notas) / (len(notas) * 3)
    t = np.arange(n) / SR
    claro, oscuro = filtro(x, "lowpass", brillo, 2), filtro(x, "lowpass", brillo * 0.45, 2)
    b = np.exp(-t / 0.12)  # el brillo del ataque se cierra: «¡pa-a!»
    return (claro * b + oscuro * (1 - b)) * np.minimum(1, t / 0.03) * np.clip((dur - t) / 0.08, 0, 1)


def timbal(m: float) -> np.ndarray:
    t = _t(1.0)
    f = hz(m) * (1 + 0.08 * np.exp(-t / 0.04))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.35)
    golpe = filtro(ruido(len(t)), "lowpass", 500, 2) * np.exp(-t / 0.03) * 0.5
    return x + golpe


def caja(fuerte: float = 1.0) -> np.ndarray:
    n = seg(0.2)
    x = filtro(ruido(n), "bandpass", [1500, 7000], 2) * env(n, 0.001, 0.09) * 0.8
    t = np.arange(n) / SR
    return fuerte * (x + 0.5 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.04))


def bombo() -> np.ndarray:
    t = _t(0.35)
    f = 45 + 80 * np.exp(-t / 0.04)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.18)


def charles() -> np.ndarray:
    n = seg(0.05)
    return filtro(ruido(n), "highpass", 7000) * env(n, 0.0005, 0.02, 6) * 0.4


def caja_china() -> np.ndarray:
    t = _t(0.08)
    return np.sin(2 * np.pi * 1250 * t) * np.exp(-t / 0.015)


def carillon(m: float) -> np.ndarray:
    t = _t(1.4)
    f = hz(m)
    return sum(np.sin(2 * np.pi * f * k * t) * a * np.exp(-t / (0.6 / k)) for k, a in ((1, 1), (2.76, 0.4), (5.4, 0.2)))


def tremolo(m0: float, m1: float, dur: float) -> np.ndarray:
    t = _t(dur)
    f = hz(m0) * (hz(m1) / hz(m0)) ** (t / dur)
    fase = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(fase) + 0.3 * np.sin(2 * fase)
    return x * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t)) * np.minimum(1, t / 0.4) * np.clip((dur - t) / 0.1, 0, 1)


# --- estilos: cada función escribe un compás en `out` desde t (b = duración de negra, k = nº de compás) ---
def comedia(out: np.ndarray, t: float, b: float, k: int, nivel: float) -> None:
    acordes = [[60, 64, 67], [57, 60, 64], [62, 65, 69], [55, 59, 62]]  # C Am Dm G
    raiz = [48, 45, 50, 43][k % 4]
    a = acordes[k % 4]
    for i, nota in enumerate([0, 2, 1, 2, 0, 2, 1, 2]):
        poner(out, 0.3 * pizz(a[nota] + 12), t + i * b / 2)
    for i in range(4):
        poner(out, 0.5 * bajo(raiz + (7 if i % 2 else 0)), t + i * b)
        if nivel >= 0.5 and i % 2:
            poner(out, 0.22 * caja_china(), t + i * b)
    for i in range(8):
        poner(out, 0.12 * charles(), t + i * b / 2 + b / 4)


def aventura(out: np.ndarray, t: float, b: float, k: int, nivel: float) -> None:
    acordes = [[62, 65, 69], [58, 62, 65], [65, 69, 72], [60, 64, 67]]  # Dm Bb F C
    raiz = [38, 34, 41, 36][k % 4]
    poner(out, 0.5 * cuerdas(acordes[k % 4], 4 * b + 0.05), t)
    if nivel >= 0.3:  # ostinato grave de corcheas
        for i in range(8):
            poner(out, 0.26 * bajo(raiz + (12 if i % 4 == 3 else 0), b / 2), t + i * b / 2)
    if nivel >= 0.5:
        poner(out, 0.55 * timbal(raiz), t)
        poner(out, 0.4 * timbal(raiz), t + 2 * b)
        for x in (1, 1.75, 3, 3.5, 3.75):  # caja militar
            poner(out, 0.2 * caja(), t + x * b)
    if nivel >= 0.7:
        poner(out, 0.32 * metales([m - 12 for m in acordes[k % 4]], 0.55 * b), t)
        if k % 4 == 3:  # remate de frase: ta-ta-TAAA
            for x, d in ((2.5, 0.3), (3, 0.3), (3.5, 0.9)):
                poner(out, 0.3 * metales([acordes[0][0], acordes[0][2]], d * b), t + x * b)


def tension(out: np.ndarray, t: float, b: float, k: int, nivel: float) -> None:
    poner(out, 0.45 * cuerdas([38, 45], 4 * b + 0.05, brillo=700, ataque=0.5), t)
    for i in range(4):  # latido
        poner(out, 0.5 * bombo(), t + i * b)
        poner(out, 0.3 * bombo(), t + i * b + 0.18)
    poner(out, 0.12 * tremolo(74 + k, 75 + k, 4 * b), t)


def misterio(out: np.ndarray, t: float, b: float, k: int, nivel: float) -> None:
    acordes = [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]]  # Am F Dm E
    poner(out, 0.4 * cuerdas(acordes[k % 4], 4 * b + 0.05, brillo=900, ataque=0.6), t)
    a = acordes[k % 4]
    for i, nota in enumerate([0, 1, 2, 1]):
        poner(out, 0.1 * carillon(a[nota] + 24), t + i * b)
    if nivel >= 0.5:
        poner(out, 0.35 * bombo(), t)
        poner(out, 0.25 * bombo(), t + 2 * b)


# --- épica orquestal (imita la pista de ElevenLabs del Short 04: ~117 bpm, do mayor, F–Fm–C–G «heroico») ---
def spiccato(m: float, dur: float) -> np.ndarray:
    n = seg(dur)
    x = sierra(hz(m), n, 10) + 0.6 * sierra(hz(m) * 1.003, n, 10)
    return filtro(x, "lowpass", 6000, 2) * env(n, 0.003, 0.07) * 0.5


def taiko(m: float = 33) -> np.ndarray:
    t = _t(1.2)
    f = hz(m) * (1 + 0.25 * np.exp(-t / 0.03))
    cuerpo = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.4)
    piel = filtro(ruido(len(t)), "lowpass", 900, 2) * np.exp(-t / 0.05)
    return cuerpo + 0.6 * piel


def platillo(dur: float = 2.2) -> np.ndarray:
    n = seg(dur)
    x = filtro(ruido(n), "highpass", 4000, 2) + 0.4 * filtro(ruido(n), "bandpass", [2500, 5000], 2)
    return x * env(n, 0.002, dur * 0.45, 3) * 0.5


def coro(notas: list[float], dur: float) -> np.ndarray:
    """Colchón «aaah»: sierras filtradas por formantes de la vocal a."""
    n = seg(dur)
    x = sum(sierra(hz(m) * 2 ** (d / 12), n, 24) for m in notas for d in (-0.08, 0.09))
    x = sum(g * filtro(x, "bandpass", [f * 0.85, f * 1.15], 2) for f, g in ((750, 1.0), (1150, 0.6), (2700, 0.25)))
    t = np.arange(n) / SR
    x = x * (1 + 0.04 * np.sin(2 * np.pi * 5.2 * t))  # vibrato de volumen
    return x / (np.max(np.abs(x)) + 1e-9) * np.minimum(1, t / 0.35) * np.clip((dur - t) / 0.2, 0, 1)


def epica(out: np.ndarray, t: float, b: float, k: int, nivel: float) -> None:
    acordes = [[65, 69, 72], [65, 68, 72], [64, 67, 72], [62, 67, 71]]  # F  Fm  C  G
    raices = [41, 41, 36, 43]
    melodia = [  # (pulso, duración en pulsos, nota) — línea heroica de metales, una frase de 4 compases
        [(0, 1.5, 72), (1.5, 0.5, 69), (2, 2, 77)],
        [(0, 1.5, 75), (1.5, 0.5, 72), (2, 2, 68)],
        [(0, 1, 67), (1, 1, 72), (2, 2, 76)],
        [(0, 1.5, 74), (1.5, 0.5, 71), (2, 1, 67), (3, 1, 74)],
    ]
    c, r = acordes[k % 4], raices[k % 4]
    poner(out, 0.6 * cuerdas(c + [m + 12 for m in c], 4 * b + 0.05, brillo=5000, ataque=0.08), t)
    for i in range(16):  # semicorcheas de cuerda: el «motor» de la persecución (chelos + violines una octava arriba)
        nota = r + 12 + [0, 0, 7, 0, 12, 0, 7, 0][i % 8]
        poner(out, 0.22 * spiccato(nota, b / 4 + 0.02), t + i * b / 4)
        poner(out, 0.3 * spiccato(nota + 24, b / 4 + 0.02), t + i * b / 4)
        poner(out, (0.4 if i % 2 else 0.22) * charles(), t + i * b / 4)
    for i in range(4):
        poner(out, 0.1 * bajo(r + 12, b * 0.9), t + i * b)
        poner(out, 0.12 * bajo(r, b * 0.9), t + i * b)
    for x, g in ((0, 1.0), (1.5, 0.6), (2, 0.9), (3, 0.6), (3.5, 0.8)):
        poner(out, 0.3 * g * taiko(38), t + x * b)
    for x in (1, 3):
        poner(out, 0.5 * caja(), t + x * b)
    if k % 4 == 3:  # redoble que empuja al siguiente compás
        for i in range(8):
            poner(out, 0.12 * (0.5 + i / 8) * caja(), t + 3 * b + i * b / 8)
    if k % 2 == 0:  # platillo de choque cada 2 compases (aire y brillo, como en la orquesta grabada)
        poner(out, (1.3 if k % 4 == 0 else 0.8) * platillo(3.0), t)
    if nivel >= 0.7:
        for x, d, m in melodia[k % 4]:
            poner(out, 0.8 * metales([m - 12, m], d * b * 0.95, brillo=6000), t + x * b)
    if nivel >= 0.85:
        poner(out, 0.22 * coro(c, 4 * b + 0.05), t)


ESTILOS = {"comedia": (comedia, 132), "aventura": (aventura, 116), "tension": (tension, 100), "misterio": (misterio, 84), "epica": (epica, 117)}


def componer(dur: float, secciones: list[tuple[float, str, float]], tempo: float | None = None) -> np.ndarray:
    """Devuelve la pista mono (normalizada a pico 0.9) siguiendo las secciones."""
    out = np.zeros(seg(dur) + seg(3))
    secs = sorted(secciones) or [(0.0, "comedia", 0.6)]
    for j, (t0, estilo, nivel) in enumerate(secs):
        fn, bpm = ESTILOS[estilo]
        b = 60 / (tempo or bpm)
        fin = secs[j + 1][0] if j + 1 < len(secs) else dur
        if nivel <= 0:
            continue
        trozo = np.zeros(seg(fin - t0 + 1.2))
        k, t = 0, 0.0
        while t < fin - t0:
            fn(trozo, t, b, k, nivel)
            t += 4 * b
            k += 1
        # la sección termina en seco en el corte (con 40 ms de fundido) salvo la cola del último golpe
        n = seg(fin - t0)
        cola = np.ones(len(trozo))
        cola[n:] = np.exp(-np.arange(len(trozo) - n) / seg(0.04))
        poner(out, trozo * cola * (0.55 + 0.45 * nivel), t0)
    out = out[: seg(dur)]
    out = S.reverb(out, 1.8, 0.18)
    return out / (np.max(np.abs(out)) + 1e-9) * 0.9
