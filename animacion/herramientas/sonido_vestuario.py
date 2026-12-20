"""Sonidos del sistema de vestuario (mascotas.md §Vestuario), sintetizados: cremallera al cambiar de traje, clic de
linterna/lámpara, pitidos de la pantalla de Bit, alarma en bucle y goteo al mojarse. Lo llama sonido_mascotas.py."""
from __future__ import annotations

import numpy as np

from sonido_short import SR, env, filtro, poner, ruido, seg


def cremallera(dur: float = 0.42) -> np.ndarray:
    """¡Zzzip!: tren de clics que acelera, filtrado con barrido hacia arriba, más un «puf» de tela."""
    n = seg(dur)
    t = np.arange(n) / SR
    x = np.zeros(n)
    tt, k = 0.0, 0
    while tt < dur - 0.01:
        i = seg(tt)
        x[i:i + 40] += np.hanning(40) * (0.6 + 0.4 * np.sin(k))
        tt += 0.018 * (1 - 0.7 * tt / dur)
        k += 1
    x = filtro(x + 0.15 * ruido(n), "bandpass", [1800, 7000], 2)
    puf = filtro(ruido(n), "lowpass", 900, 2) * env(n, 0.005, 0.09, 4) * 0.5
    return (x * np.minimum(1, t / 0.02) + puf) / 2.2


def clic_linterna() -> np.ndarray:
    n = seg(0.09)
    x = filtro(ruido(n), "highpass", 2500, 2) * env(n, 0.0005, 0.012, 5)
    x[seg(0.035):] += filtro(ruido(n - seg(0.035)), "bandpass", [1200, 5000], 2) * env(n - seg(0.035), 0.0005, 0.02, 5) * 0.6
    return x * 0.9


def pitido_pantalla(f0: float = 1800, n_bips: int = 2) -> np.ndarray:
    out = np.zeros(seg(0.12 * n_bips + 0.05))
    for k in range(n_bips):
        n = seg(0.07)
        t = np.arange(n) / SR
        poner(out, 0.35 * np.sign(np.sin(2 * np.pi * (f0 + 300 * k) * t)) * env(n, 0.002, 0.05, 3), 0.12 * k)
    return filtro(out, "lowpass", 6000, 2)


def alarma(dur: float, fase: float = 0.0) -> np.ndarray:
    """Sirena de nave/mina: dos tonos alternos cada medio segundo (como la Alarma visual, que late cada segundo).
    fase (s) = instante global de inicio + el adelanto de la MarcaLuz «fase»: suena a tope cuando el rojo está a tope."""
    n = seg(dur)
    t0 = np.arange(n) / SR
    t = t0 + fase
    fr = np.where((t % 1.0) < 0.5, 880, 660)
    ph = 2 * np.cumsum(np.pi * fr / SR)
    x = 0.5 * np.sign(np.sin(ph)) + 0.3 * np.sin(ph * 2)
    x = filtro(x, "lowpass", 3500, 2) * (0.6 + 0.4 * np.abs(np.sin(np.pi * t)))
    x *= np.minimum(1, t0 / 0.15) * np.minimum(1, (dur - t0) / 0.2)
    return x * 0.22


def goteo(dur: float) -> np.ndarray:
    out = np.zeros(seg(dur))
    rng = np.random.default_rng(7)
    tt = 0.1
    while tt < dur - 0.1:
        n = seg(0.06)
        t = np.arange(n) / SR
        f = 1400 + 900 * rng.random()
        poner(out, 0.25 * np.sin(2 * np.pi * (f - 6000 * t) * t) * env(n, 0.001, 0.025, 4), tt)
        tt += 0.25 + 0.4 * rng.random()
    return out


def sonidos_vestuario(datos: dict, T, efx: np.ndarray, F=None) -> None:
    """Añade a «efx» los sonidos de las claves vestuario / pantallas / luz / estados. Sin esas claves no hace nada."""
    dur_total = len(efx) / SR
    previo: dict[str, dict] = {}
    for v in sorted(datos.get("vestuario", []), key=lambda v: T(v["t"])):
        t0, q = T(v["t"]), v["quien"]
        p = previo.setdefault(q, {})
        if "traje" in v and v["traje"] != p.get("traje") and v.get("poof", True) and t0 > 0.05:
            poner(efx, 0.7 * cremallera(), t0)
        for clave in ("mano", "manoI"):
            if v.get(clave) == "linterna" and p.get(clave) != "linterna":
                poner(efx, 0.8 * clic_linterna(), t0 + 0.05)
        if "lampara" in v and bool(v["lampara"]) != bool(p.get("lampara")):
            poner(efx, 0.8 * clic_linterna(), t0 + 0.05)
        p.update({k: v[k] for k in ("traje", "mano", "manoI", "lampara") if k in v})
    for pa in datos.get("pantallas", []):
        if pa.get("modo") == "ninguno":
            continue
        t0 = T(pa["t"])
        poner(efx, pitido_pantalla(2200 if pa.get("modo") == "co2" else 1700, 3 if pa.get("modo") in ("co2", "radar") else 2), t0)
    luces = datos.get("luz", [])
    for lz in (luces if isinstance(luces, list) else [luces]):
        a = T(lz["t"])
        b = T(lz["hasta"]) if lz.get("hasta") else dur_total
        if lz["tipo"] == "alarma":
            poner(efx, lz.get("vol", 1.0) * alarma(max(0.3, b - a), a + lz.get("fase", 0) / 30), a)  # fase global, como el latido visual  # vol: para que no tape la voz
        elif lz["tipo"] == "oscuro" and a > 0.05:
            poner(efx, 0.5 * filtro(ruido(seg(0.5), "marron"), "lowpass", 300, 2) * env(seg(0.5), 0.01, 0.3, 3), a)  # «clonc» del apagón
    for e in datos.get("estados", []):
        if e.get("mojado", 0) > 0.3:
            poner(efx, goteo(3.0), T(e["t"]))
