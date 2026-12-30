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


# ---------- Short 14: agua, sequía y tormenta ----------
def gota(dur: float = 0.9) -> np.ndarray:
    """Una gota en un cubo de zinc: «plic» que sube de tono y el eco metálico."""
    t = _t(dur)
    plic = np.sin(2 * np.pi * np.cumsum(620 + 1500 * np.clip(t / 0.05, 0, 1) ** 2) / SR) * np.exp(-t / 0.035)
    eco = sum(np.sin(2 * np.pi * f * t) * a * np.exp(-t / d) for f, a, d in ((512, .30, .30), (1187, .18, .18), (2140, .08, .10)))
    return plic + eco


def _pico(x: np.ndarray) -> np.ndarray:
    return x / (np.max(np.abs(x)) + 1e-9)


def _burb(o: np.ndarray, t0: float, f0: float, d: float, g: float) -> None:
    m, i = seg(d), seg(t0)
    tt = np.arange(m) / SR
    w = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 0.9 * (tt / d) ** 2)) / SR) * np.sin(np.pi * tt / d) ** 0.6 * np.exp(-tt / (d * 0.7)) * g
    o[i:i + m] += w[:max(0, len(o) - i)]


def burbujas(dur: float = 2.0) -> np.ndarray:
    n, r = seg(dur), np.random.default_rng(31)
    o = np.zeros(n)
    for _ in range(int(dur * 24)):
        _burb(o, r.random() * (dur - 0.1), r.uniform(260, 1100), r.uniform(0.03, 0.09), r.uniform(0.1, 0.5))
    return filtro(o, "lowpass", 2200, 2)


def riada(dur: float = 3.0) -> np.ndarray:
    """Agua que entra con fuerza: masa grave, espuma arriba y borbotones."""
    n, t = seg(dur), _t(dur)
    b = np.clip(t / (dur * 0.25), 0, 1) ** 1.4 * np.clip((dur - t) / min(0.7, dur * 0.3), 0, 1)
    masa = filtro(ruido(n), "lowpass", 420, 2) * 2.4 * (0.6 + 0.4 * _lento(n, 5, 41))
    espuma = filtro(ruido(n), "bandpass", [900, 5200], 2) * (0.35 + 0.65 * _lento(n, 9, 42)) * 0.7
    return _pico((masa + espuma + 0.7 * burbujas(dur)[:n]) * b)


def chorreo(dur: float = 2.0) -> np.ndarray:
    """Lo que escurre de la piedra al salir del agua: hilos y goterones que se van espaciando."""
    n, t, r = seg(dur), _t(dur), np.random.default_rng(17)
    o = filtro(ruido(n), "bandpass", [1400, 6000], 2) * np.exp(-t / (dur * 0.45)) * (0.4 + 0.6 * _lento(n, 14, 18)) * 0.6
    for x in np.sort(r.random(int(dur * 20))) ** 1.3:
        _burb(o, x * (dur - 0.08), r.uniform(700, 2100), r.uniform(0.02, 0.05), r.uniform(0.15, 0.5))
    return _pico(o)


def desague(dur: float = 2.6) -> np.ndarray:
    """El nivel que baja: remolino grave que cae de tono, con gorgoteo."""
    n, t = seg(dur), _t(dur)
    f = 210 - 130 * (t / dur) + 26 * np.sin(2 * np.pi * (5 + 4 * t / dur) * t)
    g = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.35 + 0.65 * _lento(n, 11, 51))
    return (0.6 * g + filtro(ruido(n), "bandpass", [180, 900], 2) * 0.7 + 0.5 * burbujas(dur)[:n]) * np.clip(t / 0.3, 0, 1) * np.clip((dur - t) / 0.4, 0, 1)


def crujido(dur: float = 2.2) -> np.ndarray:
    """Barro que se abre: chasquidos secos que se aceleran, con cuerpo de tierra."""
    n, r = seg(dur), np.random.default_rng(61)
    o = np.zeros(n)
    for _ in range(int(dur * 34)):
        i, d = seg(r.random() ** 0.8 * (dur - 0.1)), r.uniform(0.008, 0.05)
        m = seg(d * 3)
        tt = np.arange(m) / SR
        w = (ruido(m) * 0.8 + np.sin(2 * np.pi * r.uniform(90, 420) * tt)) * np.exp(-tt / d) * r.uniform(0.15, 1) ** 2
        o[i:i + m] += w[:max(0, n - i)]
    return filtro(o, "bandpass", [70, 3400], 2)


def obra(dur: float = 2.2) -> np.ndarray:
    """La presa: bloques que asientan, martillos y un motor de fondo."""
    n, t, r = seg(dur), _t(dur), np.random.default_rng(71)
    o = filtro(np.tanh(3 * np.sin(2 * np.pi * 46 * t)), "lowpass", 260, 2) * 0.22
    for k in range(int(dur / 0.27)):
        i = seg(k * 0.27 + r.uniform(0, 0.03))
        w = golpe_seco(0.5) * r.uniform(0.35, 0.75)
        o[i:i + len(w)] += w[:max(0, n - i)]
        j, m = seg(k * 0.27 + 0.14), seg(0.16)
        tt = np.arange(m) / SR
        c = sum(np.sin(2 * np.pi * r.uniform(0.98, 1.02) * q * tt) for q in (1730, 2910, 4120)) * np.exp(-tt / 0.03) * 0.10
        if j < n:
            o[j:j + m] += c[:n - j]
    return o * np.clip((dur - t) / 0.2, 0, 1)


def motor(dur: float = 2.4) -> np.ndarray:
    """Camión viejo que se aleja."""
    t, n = _t(dur), seg(dur)
    f = 31 - 3 * t / dur
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.02 * np.sin(2 * np.pi * 6 * t))) / SR
    w = np.tanh(2.6 * (np.sin(ph) + 0.6 * np.sin(2 * ph + 0.6) + 0.45 * np.sin(4 * ph) + 0.25 * np.sin(7 * ph)))
    return (filtro(w, "lowpass", 620, 2) * 0.55 + filtro(ruido(n), "bandpass", [300, 1500], 2) * 0.18 * _lento(n, 12, 5)) * np.clip(t / 0.15, 0, 1) * np.exp(-t / (dur * 0.9))


def bocinas(dur: float = 1.7) -> np.ndarray:
    n = seg(dur)
    o = np.zeros(n)
    for t0, d, a, b, g in ((0.0, .16, 415, 523, .9), (.24, .34, 415, 523, .9), (.55, .22, 349, 440, .6), (.86, .14, 494, 622, .7), (1.06, .42, 494, 622, .7), (1.2, .3, 330, 415, .45)):
        if t0 + 0.02 > dur:
            continue
        m, i = seg(d), seg(t0)
        tt = np.arange(m) / SR
        w = np.tanh(2.2 * (np.sin(2 * np.pi * a * tt) + np.sin(2 * np.pi * b * tt))) * np.clip(tt / 0.012, 0, 1) * np.clip((d - tt) / 0.03, 0, 1) * g
        o[i:i + m] += w[:max(0, n - i)]
    return filtro(o, "bandpass", [320, 3200], 2) * 0.5


def clic_movil(dur: float = 0.25) -> np.ndarray:
    """Obturador de móvil: dos chasquidos."""
    n = seg(dur)
    o = np.zeros(n)
    for t0, f in ((0.0, 3600), (0.07, 2500)):
        m, i = seg(0.05), seg(t0)
        tt = np.arange(m) / SR
        o[i:i + m] += (ruido(m) * 0.7 + np.sin(2 * np.pi * f * tt) * 0.5) * np.exp(-tt / 0.008)
    return filtro(o, "highpass", 900, 2)


def gentio(dur: float = 2.0) -> np.ndarray:
    """Murmullo de gente al aire libre, sin palabras."""
    n, t, r = seg(dur), _t(dur), np.random.default_rng(81)
    o = np.zeros(n)
    for _ in range(14):
        f0 = r.uniform(110, 260)
        ph = 2 * np.pi * np.cumsum(f0 * (1 + 0.08 * np.sin(2 * np.pi * r.uniform(1, 3) * t + r.uniform(0, 6)))) / SR
        o += sum(np.sin(k * ph) / k for k in range(1, 9)) * np.clip(_lento(n, 5, int(r.integers(1e6))) * 1.8 - 0.6, 0, 1)
    return filtro(o, "bandpass", [280, 2200], 2) / 6 * np.clip(t / 0.2, 0, 1) * np.clip((dur - t) / 0.4, 0, 1)


def trueno(dur: float = 3.2) -> np.ndarray:
    n, t = seg(dur), _t(dur)
    raja = filtro(ruido(n), "highpass", 1400, 2) * np.exp(-t / 0.09) * (0.3 + 0.7 * _lento(n, 60, 91)) * 1.1
    rueda = filtro(ruido(n), "lowpass", 190, 2) * 4.2 * np.exp(-t / (dur * 0.36)) * (0.25 + 0.75 * _lento(n, 6, 92)) * np.clip(t / 0.03, 0, 1)
    return np.tanh(1.8 * _pico(0.25 * _pico(raja) + _pico(rueda)))


def campana_hundida(dur: float = 3.4) -> np.ndarray:
    """Campana grande oída desde debajo del agua (o desde muy lejos): grave, sin ataque."""
    t = _t(dur)
    w = sum(np.sin(2 * np.pi * 196 * q * t + k) * a * np.exp(-t / d) for k, (q, a, d) in enumerate(((1, 1, 1.5), (2.0, .5, 1.1), (2.4, .45, .9), (3.0, .2, .6), (4.1, .1, .3))))
    return filtro(w * np.clip(t / 0.03, 0, 1), "lowpass", 900, 2) * 0.5 * np.clip((dur - t) / 0.5, 0, 1)


def hielo(dur: float = 1.2) -> np.ndarray:
    """Losa de hielo que se parte: chasquido seco, grietas que corren y un cuerpo grave."""
    n, t = seg(dur), _t(dur)
    raja = filtro(ruido(n), "highpass", 2200, 2) * np.exp(-t / 0.035)
    cuerpo = np.sin(2 * np.pi * (70 + 90 * np.exp(-t / 0.03)) * t) * np.exp(-t / 0.11)
    grietas = np.zeros(n)
    r = np.random.default_rng(26)
    for t0 in np.sort(r.uniform(0.05, dur * 0.7, 16)):
        a, m = seg(t0), seg(0.05)
        q = filtro(r.standard_normal(m), "highpass", 2600, 2) * np.exp(-np.arange(m) / SR / 0.008) * r.uniform(0.15, 0.5) * np.exp(-t0 / (dur * 0.4))
        grietas[a: a + m] += q[: max(0, min(m, n - a))]
    return np.tanh(1.5 * (0.6 * _pico(raja) + 0.9 * cuerpo + 0.5 * _pico(grietas))) * np.clip((dur - t) / 0.08, 0, 1)


def chapuzon(dur: float = 1.2) -> np.ndarray:
    """Cuerpo que atraviesa el agua: golpe grave, salpicadura y gotas que caen."""
    n, t = seg(dur), _t(dur)
    golpe = np.sin(2 * np.pi * (55 + 120 * np.exp(-t / 0.05)) * t) * np.exp(-t / 0.13)
    agua = filtro(filtro(ruido(n), "highpass", 500, 2), "lowpass", 5200, 2) * np.clip(t / 0.02, 0, 1) * np.exp(-t / (dur * 0.26)) * (0.45 + 0.55 * _lento(n, 24, 57))
    return np.tanh(1.3 * (0.8 * golpe + 0.8 * _pico(agua))) * np.clip((dur - t) / 0.15, 0, 1)


def monitor_plano(dur: float = 1.4) -> np.ndarray:
    """Pitido continuo del monitor: la línea plana."""
    t = _t(dur)
    return (np.sin(2 * np.pi * 880 * t) + 0.12 * np.sin(2 * np.pi * 1760 * t)) * 0.6 * np.clip(t / 0.02, 0, 1) * np.clip((dur - t) / 0.2, 0, 1)


def monitor_pip(dur: float = 0.16) -> np.ndarray:
    """Un latido en el monitor: ¡pip!"""
    t = _t(dur)
    return np.sin(2 * np.pi * 988 * t) * 0.8 * np.clip(t / 0.004, 0, 1) * np.clip((dur - t) / 0.06, 0, 1)


def corazon(dur: float = 0.5) -> np.ndarray:
    """Un solo latido (pum-pum), para poder pararlo donde toque."""
    t = _t(dur)
    un = lambda a, f0, g: g * np.where(t >= a, np.sin(2 * np.pi * (f0 + 40 * np.exp(-np.maximum(t - a, 0) / 0.02)) * (t - a)) * np.exp(-np.maximum(t - a, 0) / 0.06), 0)  # noqa: E731
    return np.tanh(1.6 * (un(0.0, 58, 1.0) + un(0.17, 72, 0.7))) * np.clip((dur - t) / 0.08, 0, 1)


def bocina_tren(dur: float = 1.6) -> np.ndarray:
    """Bocina de locomotora: acorde de cinco trompetas."""
    t, n = _t(dur), seg(dur)
    o = np.zeros(n)
    for k, f in enumerate((311, 370, 415, 494, 622)):
        o += np.tanh(2.2 * np.sin(2 * np.pi * f * (1 + 0.0015 * k) * t + k)) * (1 - 0.1 * k)
    return filtro(o, "bandpass", [240, 2600], 2) * 0.24 * np.clip(t / 0.07, 0, 1) * np.clip((dur - t) / 0.3, 0, 1)


def frenazo(dur: float = 1.6) -> np.ndarray:
    """Hierro contra hierro: chirrido agudo que baja, con aspereza."""
    t, n = _t(dur), seg(dur)
    ph = 2 * np.pi * np.cumsum(2300 - 500 * t / dur + 60 * _lento(n, 30, 8)) / SR
    x = (np.sin(ph) + 0.5 * np.sin(1.51 * ph)) * (0.5 + 0.5 * _lento(n, 26, 9)) * 0.35 + filtro(ruido(n), "bandpass", [1800, 5200], 2) * 0.35
    return x * np.clip(t / 0.05, 0, 1) * np.clip((dur - t) / 0.4, 0, 1) * 0.7


def enganche(dur: float = 0.9) -> np.ndarray:
    """Dos enganches que se cierran: golpe grave + campanazo de hierro sordo."""
    t = _t(dur)
    hierro = sum(g * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, g, d in ((183, 0.9, 0.16), (447, 0.6, 0.12), (811, 0.4, 0.08), (1390, 0.25, 0.05)))
    return np.tanh(1.5 * (hierro + 1.1 * np.sin(2 * np.pi * (52 + 60 * np.exp(-t / 0.02)) * t) * np.exp(-t / 0.13)))


def disparo(dur: float = 0.5) -> np.ndarray:
    """Petardazo corto de dibujo animado."""
    t, n = _t(dur), seg(dur)
    return np.tanh(2 * (filtro(ruido(n), "bandpass", [200, 3200], 2) * np.exp(-t / 0.035) + 0.6 * np.sin(2 * np.pi * 95 * t) * np.exp(-t / 0.05)))


def bufido(dur: float = 0.8) -> np.ndarray:
    """Respiración honda de un animal grande: aire grave que entra o sale."""
    t, n = _t(dur), seg(dur)
    b = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.4
    return (filtro(ruido(n), "bandpass", [140, 520], 2) + 0.45 * filtro(ruido(n), "bandpass", [600, 1500], 2)) * b * (0.8 + 0.2 * _lento(n, 18, 5))


def grunido(dur: float = 0.9) -> np.ndarray:
    """Gruñido grave de gorila: voz ronca de 70-95 Hz que aletea, con garganta."""
    t, n = _t(dur), seg(dur)
    ph = 2 * np.pi * np.cumsum(92 - 22 * t / dur + 9 * _lento(n, 14, 3)) / SR
    voz = sum(np.sin(k * ph) / k ** 0.8 for k in range(1, 9)) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 27 * t)) * _lento(n, 40, 6))
    x = filtro(voz + 0.5 * ruido(n), "bandpass", [70, 900], 2)
    return np.tanh(1.3 * x) * np.clip(t / 0.06, 0, 1) * np.clip((dur - t) / 0.25, 0, 1) * 0.8


def llamarada(dur: float = 1.2) -> np.ndarray:
    """¡FUUUM!: algo que prende de golpe. Soplo grave que se abre y se queda crepitando."""
    t, n = _t(dur), seg(dur)
    cuerpo = filtro(ruido(n, "marron"), "lowpass", 380, 2)
    aire = filtro(ruido(n), "bandpass", [350, 2600], 2)
    b = np.clip(t / 0.05, 0, 1) * np.exp(-t / (dur * 0.38))
    return np.tanh(1.6 * (cuerpo / (np.abs(cuerpo).max() + 1e-9) * 1.1 + 0.5 * aire / (np.abs(aire).max() + 1e-9) * np.exp(-t / 0.22) + 0.6 * np.sin(2 * np.pi * (46 + 50 * np.exp(-t / 0.07)) * t)) * b)


def chamusca(dur: float = 0.8) -> np.ndarray:
    """¡Tsss!: carne o goma contra metal al rojo."""
    t, n = _t(dur), seg(dur)
    x = filtro(ruido(n), "highpass", 2600, 2) * (0.65 + 0.35 * _lento(n, 45, 8))
    return x / (np.abs(x).max() + 1e-9) * np.clip(t / 0.015, 0, 1) * np.exp(-t / (dur * 0.33)) * 0.8


def mosqueton(dur: float = 0.35) -> np.ndarray:
    """¡Clic-clac! de un mosquetón que se cierra."""
    t = _t(dur)
    def tin(t0: float, g: float) -> np.ndarray:
        u = np.clip(t - t0, 0, None)
        return (t >= t0) * g * sum(a * np.sin(2 * np.pi * f * u) * np.exp(-u / d) for f, a, d in ((1870, 0.7, 0.03), (3120, 0.5, 0.022), (5230, 0.35, 0.012), (640, 0.5, 0.02)))
    return tin(0.0, 0.6) + tin(0.085, 1.0)


def acero(dur: float = 1.4) -> np.ndarray:
    """Estructura de acero que se queja: gemido grave que resbala, con chirrido."""
    t, n = _t(dur), seg(dur)
    ph = 2 * np.pi * np.cumsum(118 - 34 * (t / dur) ** 2 + 7 * _lento(n, 9, 11)) / SR
    x = sum(np.sin(k * ph) / k ** 0.6 for k in (1, 2.02, 3.1, 4.7, 6.3)) * (0.5 + 0.5 * _lento(n, 26, 12))
    return np.tanh(filtro(x, "bandpass", [80, 1500], 2)) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.7 * 0.7


def quemador(dur: float = 1.6) -> np.ndarray:
    """¡FRRRR!: el quemador del globo, un chorro de gas ardiendo que se mantiene."""
    t, n = _t(dur), seg(dur)
    x = filtro(ruido(n, "marron"), "lowpass", 420, 2)
    y = filtro(ruido(n), "bandpass", [500, 2400], 2)
    x = x / (np.abs(x).max() + 1e-9) + 0.4 * y / (np.abs(y).max() + 1e-9)
    return np.tanh(1.4 * x * (0.75 + 0.25 * _lento(n, 18, 21))) * np.clip(t / 0.08, 0, 1) * np.clip((dur - t) / 0.18, 0, 1) * 0.8


def sin_gas(dur: float = 1.4) -> np.ndarray:
    """El quemador que tose: ¡frr!… ¡fr!… y un siseo que se muere."""
    t, n = _t(dur), seg(dur)
    r = filtro(ruido(n), "bandpass", [300, 1900], 2)
    tos = sum(g * np.exp(-((t - a * dur) / 0.045) ** 2) for a, g in ((0.05, 1.0), (0.24, 0.8), (0.4, 0.45)))
    s = filtro(ruido(n), "highpass", 3600, 2)
    return _pico(r / (np.abs(r).max() + 1e-9) * tos + 0.28 * s / (np.abs(s).max() + 1e-9) * np.exp(-t / (dur * 0.35)))


def papel(dur: float = 0.6) -> np.ndarray:
    """Una hoja de periódico que se abre."""
    t, n = _t(dur), seg(dur)
    x = filtro(ruido(n), "bandpass", [1500, 7000], 2) * _lento(n, 60, 31) ** 3
    return _pico(x * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.6)


def maquina_coser(dur: float = 1.6) -> np.ndarray:
    """¡Tacatacatá!: la aguja (15 puntadas por segundo) y el pedal."""
    t, n = _t(dur), seg(dur)
    u = (t * 15) % 1 / 15
    x = np.exp(-u / 0.008) * (0.7 * filtro(ruido(n), "bandpass", [900, 4200], 2) * 3 + 0.5 * np.sin(2 * np.pi * 310 * u))
    return _pico(x + 0.18 * np.sin(2 * np.pi * 95 * t)) * np.clip(t / 0.05, 0, 1) * np.clip((dur - t) / 0.1, 0, 1)


def tela(dur: float = 0.9) -> np.ndarray:
    """¡Flap, flap!: la tela del globo, floja, sacudida por el aire."""
    t, n = _t(dur), seg(dur)
    x = filtro(ruido(n), "bandpass", [140, 1500], 2)
    g = np.clip(np.sin(2 * np.pi * 7.5 * t + 1.6 * np.sin(2 * np.pi * 1.3 * t)), 0, 1) ** 3
    return _pico(x * g * np.clip((dur - t) / 0.15, 0, 1))


def extintor(dur: float = 0.9) -> np.ndarray:
    """¡PSSSHHH!: el chorro del extintor."""
    t, n = _t(dur), seg(dur)
    x = filtro(ruido(n), "bandpass", [900, 6500], 2)
    return _pico(x * np.clip(t / 0.02, 0, 1) * np.clip((dur - t) / 0.3, 0, 1) * (0.8 + 0.2 * _lento(n, 20, 6)))


def buho(dur: float = 1.1) -> np.ndarray:
    """Uh-uuuh: un búho, lejos."""
    t = _t(dur)
    def uh(a: float, d: float) -> np.ndarray:
        u = t - a
        return np.where((u > 0) & (u < d), np.sin(2 * np.pi * (352 * u - 26 * u * u)) * np.sin(np.pi * np.clip(u / d, 0, 1)) ** 0.8, 0)
    return 0.6 * uh(0.0, 0.2) + 0.75 * uh(0.36, 0.6)


def rugido_osa(dur: float = 1.2) -> np.ndarray:
    """¡GRRROAR!: rugido de oso. Voz ronca de 60-130 Hz que se abre y se cierra, con mucho aire de garganta (Short 34)."""
    t, n = _t(dur), seg(dur)
    u = np.clip(t / dur, 0, 1)
    ph = 2 * np.pi * np.cumsum(78 + 58 * np.sin(np.pi * u ** 0.7) + 10 * _lento(n, 24, 5)) / SR
    voz = sum(np.sin(k * ph) / k ** 0.6 for k in range(1, 14)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 34 * t + 3 * _lento(n, 9, 6))))
    abre = np.clip(np.sin(np.pi * u) * 1.5, 0, 1)
    x = filtro(voz, "bandpass", [80, 620], 2) + abre * (0.75 * filtro(voz, "bandpass", [620, 1500], 2) + 1.3 * filtro(ruido(n), "bandpass", [300, 2400], 2))
    return _pico(np.tanh(1.8 * _pico(x)) * np.clip(t / 0.07, 0, 1) * np.clip((dur - t) / 0.35, 0, 1))


def zancadas(dur: float = 0.9) -> np.ndarray:
    """Un animal de 200 kilos al galope: golpes graves en tierra, de dos en dos, cada vez más fuertes."""
    x = np.zeros(seg(dur))
    a = 0.0
    while a < dur - 0.16:
        for d, v in ((0.0, 1.0), (0.085, 0.72)):
            g = _t(0.15)
            w = (np.sin(2 * np.pi * (58 * g + 1.6 * (1 - np.exp(-g / 0.02)))) * np.exp(-g / 0.05) + 0.35 * filtro(ruido(len(g)), "lowpass", 700, 2) * np.exp(-g / 0.03)) * v * (0.45 + 0.55 * a / dur)
            i = int((a + d) * SR)
            w = w[:max(0, len(x) - i)]
            x[i:i + len(w)] += w
        a += 0.27
    return _pico(x)


def pasos(dur: float = 1.0) -> np.ndarray:
    """Pasos en un sendero de tierra y hojas, a paso rápido (uno cada 0,38 s)."""
    x = np.zeros(seg(dur))
    a, k = 0.02, 0
    while a < dur - 0.12:
        g = _t(0.12)
        w = filtro(ruido(len(g)), "bandpass", [500, 4200], 2) * np.exp(-g / 0.03) * np.clip(g / 0.006, 0, 1) + 0.8 * np.sin(2 * np.pi * 92 * g) * np.exp(-g / 0.025)
        i = int(a * SR)
        w = w[:len(x) - i] * (1.0 if k % 2 else 0.8)
        x[i:i + len(w)] += w
        a, k = a + 0.38, k + 1
    return _pico(x)


def rama(dur: float = 0.35) -> np.ndarray:
    """¡Crac!: algo seco que se parte. Dos chasquidos muy cortos y un poco de cuerpo."""
    t, n = _t(dur), seg(dur)
    x = np.zeros(n)
    for a, v in ((0.0, 1.0), (0.045, 0.7), (0.11, 0.3)):
        u = t - a
        x += np.where(u > 0, v * np.exp(-np.clip(u, 0, None) / 0.011) * filtro(ruido(n), "bandpass", [900, 7000], 2) * 2.2 + v * np.sin(2 * np.pi * 210 * u) * np.exp(-np.clip(u, 0, None) / 0.022), 0)
    return _pico(np.tanh(1.7 * x))


def temblor(dur: float = 1.6) -> np.ndarray:
    """La tierra que tiembla: retumbo muy grave con vaivén y loza que tintinea (Short 36)."""
    n, t, r = seg(dur), _t(dur), np.random.default_rng(91)
    x = filtro(ruido(n, "marron"), "lowpass", 90, 2)
    x = 0.8 * x / (np.max(np.abs(x)) + 1e-9) * (0.7 + 0.3 * np.sin(2 * np.pi * 7 * t))
    for k in range(int(dur * 11)):
        a = int(r.uniform(0.05, 0.95) * n)
        m = min(seg(0.09), n - a)
        x[a : a + m] += 0.1 * r.uniform(0.4, 1) * np.sin(2 * np.pi * r.uniform(2100, 3900) * t[:m]) * np.exp(-t[:m] / 0.018)
    return x * np.minimum(1, np.minimum(t / 0.08, (dur - t) / 0.35))


def sirena(dur: float = 2.6) -> np.ndarray:
    """Sirena municipal de aviso, lejos: sube, se sostiene y cae, con el eco del valle (Short 36)."""
    n, t = seg(dur), _t(dur)
    fr = 260 + 230 * np.minimum(1, np.minimum(t / 0.8, (dur - t) / 0.8))
    f = 2 * np.pi * np.cumsum(fr) / SR
    x = np.sin(f) + 0.35 * np.sin(2 * f) + 0.18 * np.sin(3 * f)
    d = seg(0.21)
    x[d:] = x[d:] + 0.35 * x[:-d].copy() if d < n else x[d:]
    return 0.35 * filtro(x, "lowpass", 1500, 2) * np.minimum(1, np.minimum(t / 0.15, (dur - t) / 0.4))


FX = {f.__name__: f for f in (meteoro, estallido_lejano, onda_expansiva, cristales, viento, alarma_coche, pitido_oidos, latido, tic_tac, pupitres,
                              vitores, campana, golpe_seco, gota, burbujas, riada, chorreo, desague, crujido, obra, motor, bocinas, clic_movil, gentio, trueno,
                              campana_hundida, hielo, chapuzon, monitor_plano, monitor_pip, corazon, bocina_tren, frenazo, enganche, disparo, bufido, grunido,
                              llamarada, chamusca, mosqueton, acero, quemador, sin_gas, papel, maquina_coser, tela, extintor, buho, rugido_osa, zancadas, pasos, rama, temblor, sirena)}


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
