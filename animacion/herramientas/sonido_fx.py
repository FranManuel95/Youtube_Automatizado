"""Efectos sueltos por nombre para «sonido.sfx» del episodio: [{"t": "12", "fx": "onda_expansiva", "vol": 0.8, "dur": 4}].

Pensado para las tomas 3D (planos3d), donde no hay elementos 2D de los que deducir el sonido. Todo sintetizado, sin licencias.
Prueba: python sonido_fx.py NOMBRE salida.wav [dur]
"""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import sonido_short as S  # noqa: E402

SR, seg, env, filtro, ruido = S.SR, S.seg, S.env, S.filtro, S.ruido


def _t(dur: float) -> np.ndarray:
    return np.arange(seg(dur)) / SR


def _lento(n: int, hz: float, semilla: int) -> np.ndarray:
    """Vaivén aleatorio suave entre 0 y 1."""
    k = max(4, int(n / SR * hz) + 3)
    p = np.random.default_rng(semilla).random(k)
    return np.interp(np.linspace(0, k - 1, n), np.arange(k), p)


def meteoro(dur: float = 3.6) -> np.ndarray:
    """Soplo ardiente que crece: aire + llama crepitando, con el tono bajando al pasar."""
    t, n = _t(dur), seg(dur)
    sube = np.clip(t / (dur * 0.62), 0, 1) ** 2.2 * np.clip((dur - t) / (dur * 0.20), 0, 1)
    aire = filtro(ruido(n), "bandpass", [250, 2600], 2) * (0.65 + 0.35 * _lento(n, 18, 3))
    grave = filtro(ruido(n), "lowpass", 160, 2) * 2.2
    silbo = np.sin(2 * np.pi * np.cumsum(820 - 430 * (t / dur) ** 2 + 14 * np.sin(2 * np.pi * 9 * t)) / SR) * 0.10
    r = np.random.default_rng(5)
    crep = np.zeros(n)
    for x in r.random(int(dur * 60)):
        i = int(x * (n - 400))
        crep[i:i + 400] += r.uniform(0.2, 1) * r.choice([-1, 1]) * np.exp(-np.arange(400) / 45)
    return (aire + grave + silbo + 0.35 * crep) * sube * 0.8


def estallido_lejano(dur: float = 3.0) -> np.ndarray:
    """El fogonazo a 20 km: no hay estruendo (aún no ha llegado). Un «fsss» luminoso que se apaga."""
    t, n = _t(dur), seg(dur)
    brillo = sum(np.sin(2 * np.pi * f * t + k) * g for k, (f, g) in enumerate([(1320, .5), (1980, .35), (2640, .2), (3300, .12)]))
    return (0.16 * brillo * np.exp(-t / 0.9) + 0.6 * filtro(ruido(n), "highpass", 2500, 2) * np.exp(-t / 0.5)) * np.clip(t / 0.05, 0, 1)


def onda_expansiva(dur: float = 4.5) -> np.ndarray:
    """¡BUUUM!: chasquido de choque, sub-grave que cae y trueno que rueda."""
    t, n = _t(dur), seg(dur)
    choque = ruido(n) * np.exp(-t / 0.035) * 1.1
    sub = np.sin(2 * np.pi * np.cumsum(30 + 62 * np.exp(-t / 0.16)) / SR) * np.exp(-t / 0.85) * 1.5
    rueda = filtro(ruido(n), "lowpass", 240, 2) * 3.4 * np.exp(-t / 1.5) * (0.45 + 0.55 * _lento(n, 7, 11))
    eco = np.zeros(n)
    i = seg(0.42)  # el doble estampido que se oye en los vídeos
    eco[i:] = (choque * 0.7 + sub * 0.6)[:n - i]
    return np.tanh((choque + sub + rueda + eco) * 0.9)


def cristales(dur: float = 2.6, piezas: int = 90) -> np.ndarray:
    """Ventanal que revienta: golpe agudo y lluvia de trozos (parciales inarmónicos) que caen al suelo."""
    t, n = _t(dur), seg(dur)
    o = filtro(ruido(n), "highpass", 3200, 2) * np.exp(-t / 0.11) * 1.0
    r = np.random.default_rng(21)
    for k in range(piezas):
        t0 = 0.02 + (r.random() ** 1.7) * (dur - 0.5)
        f0 = r.uniform(2300, 7600)
        d = r.uniform(0.05, 0.28)
        m = seg(d)
        tt = np.arange(m) / SR
        g = r.uniform(0.05, 0.20) * np.exp(-t0 / 1.3)
        w = sum(np.sin(2 * np.pi * f0 * q * tt) * a for q, a in ((1, 1), (1.47, .55), (2.09, .35))) * np.exp(-tt / (d / 4)) * g
        i = seg(t0)
        o[i:i + m] += w[:max(0, n - i)]
    return o


def viento(dur: float = 3.0) -> np.ndarray:
    n, t = seg(dur), _t(dur)
    v = _lento(n, 1.6, 8)
    b = np.clip(t / 0.4, 0, 1) * np.clip((dur - t) / 0.5, 0, 1)
    return (filtro(ruido(n), "bandpass", [220, 900], 2) * (0.35 + 0.65 * v) + 0.25 * filtro(ruido(n), "bandpass", [900, 2200], 2) * v ** 2) * b


def alarma_coche(dur: float = 3.0) -> np.ndarray:
    """Alarma lejana (en los vídeos del 15-2-2013 se oyen decenas)."""
    t = _t(dur)
    f = np.where((t * 2.6) % 1 < 0.5, 690.0, 920.0)
    w = np.sin(2 * np.pi * np.cumsum(f) / SR)
    w = filtro(np.tanh(3 * w), "bandpass", [500, 1900], 2)
    return 0.35 * w * np.clip(t / 0.15, 0, 1) * np.clip((dur - t) / 0.6, 0, 1)


def pitido_oidos(dur: float = 2.2) -> np.ndarray:
    t = _t(dur)
    return 0.16 * np.sin(2 * np.pi * 3150 * t) * np.exp(-t / (dur / 2.6)) * np.clip(t / 0.05, 0, 1)


def latido(dur: float = 3.0) -> np.ndarray:
    """Corazón que late despacio: tensión del silencio."""
    n = seg(dur)
    o = np.zeros(n)
    t0 = 0.0
    while t0 + 0.4 < dur:
        for d, g in ((0, 1.0), (0.17, 0.7)):
            m = seg(0.2)
            tt = np.arange(m) / SR
            i = seg(t0 + d)
            w = np.sin(2 * np.pi * np.cumsum(42 + 38 * np.exp(-tt / 0.02)) / SR) * np.exp(-tt / 0.06) * g
            o[i:i + m] += w[:max(0, n - i)]
        t0 += 0.86
    return o


def tic_tac(dur: float = 3.0) -> np.ndarray:
    n = seg(dur)
    o = np.zeros(n)
    for k in range(int(dur / 0.5)):
        m = seg(0.05)
        tt = np.arange(m) / SR
        i = seg(k * 0.5)
        o[i:i + m] += (np.sin(2 * np.pi * (2100 if k % 2 else 1500) * tt) * np.exp(-tt / 0.008))[:max(0, n - i)]
    return o


def pupitres(dur: float = 1.2) -> np.ndarray:
    """Patas de mesas y sillas que se arrastran."""
    n, t = seg(dur), _t(dur)
    r = np.random.default_rng(3)
    o = np.zeros(n)
    for _ in range(9):
        d = r.uniform(0.10, 0.28)
        m = seg(d)
        i = int(r.random() * max(1, n - m))
        tt = np.arange(m) / SR
        f0 = r.uniform(170, 420)
        w = filtro(np.sign(np.sin(2 * np.pi * f0 * tt)) * 0.4 + ruido(m) * 0.5, "bandpass", [200, 1800], 2) * np.sin(np.pi * tt / d) * r.uniform(0.3, 0.8)
        o[i:i + m] += w
    return o * np.clip((dur - t) / 0.2, 0, 1)


def vitores(dur: float = 2.5) -> np.ndarray:
    """Algarabía de niños (formantes de «eee» muy mezclados): alegría lejana, sin palabras."""
    n, t = seg(dur), _t(dur)
    r = np.random.default_rng(12)
    o = np.zeros(n)
    for _ in range(16):
        f0 = r.uniform(330, 560)
        fr = f0 * (1 + 0.10 * np.sin(2 * np.pi * r.uniform(1.2, 3) * t + r.uniform(0, 6)))
        ph = 2 * np.pi * np.cumsum(fr) / SR
        w = sum(np.sin(k * ph) / k for k in range(1, 8))
        o += w * (0.2 + 0.8 * _lento(n, 3.5, int(r.integers(1e6)))) ** 2
    o = filtro(o, "bandpass", [500, 3000], 2) / 9
    return o * np.clip(t / 0.25, 0, 1) * np.clip((dur - t) / 0.7, 0, 1)


def campana(dur: float = 2.0) -> np.ndarray:
    t = _t(dur)
    return 0.3 * sum(np.sin(2 * np.pi * 880 * q * t) * a * np.exp(-t / d) for q, a, d in ((1, 1, .8), (2.76, .4, .4), (5.4, .2, .2)))


def golpe_seco(dur: float = 0.5) -> np.ndarray:
    t, n = _t(dur), seg(dur)
    return np.sin(2 * np.pi * np.cumsum(55 + 120 * np.exp(-t / 0.02)) / SR) * np.exp(-t / 0.10) + 0.3 * filtro(ruido(n), "lowpass", 900, 2) * np.exp(-t / 0.03)


FX = {f.__name__: f for f in (meteoro, estallido_lejano, onda_expansiva, cristales, viento, alarma_coche, pitido_oidos, latido, tic_tac, pupitres,
                              vitores, campana, golpe_seco)}


def hacer(x: dict) -> np.ndarray:
    """x = {fx, vol?, dur?}. Error claro si el nombre no existe."""
    if x["fx"] not in FX:
        raise SystemExit(f"sfx desconocido: {x['fx']} (hay: {', '.join(FX)})")
    w = FX[x["fx"]](**({"dur": x["dur"]} if x.get("dur") else {}))
    return x.get("vol", 0.6) * w


if __name__ == "__main__":
    import soundfile as sf
    a = hacer({"fx": sys.argv[1], "vol": 0.8, **({"dur": float(sys.argv[3])} if len(sys.argv) > 3 else {})})
    sf.write(sys.argv[2], a.astype(np.float32), SR)
    print(sys.argv[1], f"{len(a) / SR:.2f}s pico {np.abs(a).max():.2f} rms {np.sqrt((a ** 2).mean()):.3f}")
