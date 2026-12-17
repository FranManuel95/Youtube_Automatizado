"""Sonidos sintetizados de la biblioteca de animación (movimiento, interacciones, gags ampliados y elementos genéricos).

Lo usa sonido_mascotas.py: `sonidos_biblioteca(datos, T, efx, F)` coloca en `efx` los sonidos de
  - desplazamientos con «accion» (pasos sincronizados con la zancada, saltos, caídas, chapoteos, vuelo, resbalón)
  - acciones de actuación (aplaude, celebra, llora, duerme, come, tropieza, facepalm…)
  - interacciones entre mascotas (choca, abrazo, empujon, carga, hombros, pelea, esconde, tira_mano)
  - elementos genéricos: fx, prop, transicion, infografías (cifra, cronometro, linea_tiempo, mapa_pin, comparativa, barras, flecha)
y `sonido_gag(gag, dur, F)` da el sonido de los gags ampliados. F es el módulo sonido_mascotas (pop, boing, bonk…).
Las constantes de zancada/velocidad son las de src/short/locomocion.ts.
"""

from __future__ import annotations

import math

import numpy as np

import sonido_short as S

SR, seg, env, filtro, ruido, poner = S.SR, S.seg, S.env, S.filtro, S.ruido, S.poner

ZANCADA = {"anda": 260, "corre": 300, "gatea": 170, "nada": 320, "vuela": 900, "trepa": 150, "resbala": 600, "cae": 900,
           "brinco": 900, "arrastrado": 600}
VELOCIDAD = {"anda": 320, "corre": 760, "gatea": 170, "nada": 230, "vuela": 560, "trepa": 190, "resbala": 620, "cae": 1100,
             "brinco": 600, "arrastrado": 420, "sale": 900}
GAGS = {"corazones": 60, "bombilla": 50, "derretida": 70, "mareo": 60, "vapor": 54, "revolcon": 70, "ojos_estrella": 50,
        "sonrojo": 54, "pantallazo_azul": 70, "cortocircuito": 56, "escaneo": 60, "descargando": 76}


# --- sintetizadores ---
def paso(fuerte: float = 1.0) -> np.ndarray:  # pisada blanda de dibujos
    n = seg(0.09)
    return fuerte * filtro(ruido(n), "lowpass", 900, 2) * env(n, 0.002, 0.06, 6)


def chapoteo() -> np.ndarray:
    n = seg(0.25)
    return filtro(ruido(n), "bandpass", [600, 3500], 2) * env(n, 0.005, 0.2, 4)


def aplauso() -> np.ndarray:
    n = seg(0.06)
    return filtro(ruido(n), "bandpass", [900, 4000], 2) * env(n, 0.001, 0.05, 8)


def ronquido(dur: float = 1.6) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    a = np.clip(np.sin(np.pi * t / dur * 2) , 0, 1) ** 2
    return filtro(ruido(n), "lowpass", 380, 2) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * t)) * a


def sollozo(dur: float = 1.2) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    fr = 520 - 140 * (t / dur) + 30 * np.sin(2 * np.pi * 6 * t)
    return 0.6 * np.sin(2 * np.pi * np.cumsum(fr) / SR) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 3 * t))) * env(n, 0.02, dur * 0.8, 2)


def latido() -> np.ndarray:
    a = filtro(ruido(seg(0.1)), "lowpass", 160, 2) * env(seg(0.1), 0.003, 0.08, 4)
    x = np.zeros(seg(0.4))
    poner(x, a, 0)
    poner(x, 0.7 * a, 0.18)
    return 3 * x


def beep(fr: float, dur: float = 0.08) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    return 0.5 * np.sign(np.sin(2 * np.pi * fr * t)) * env(n, 0.002, dur * 0.8, 3)


def risa(dur: float = 1.5) -> np.ndarray:  # «ja ja ja» de dibujos
    x = np.zeros(seg(dur))
    k = 0
    while k * 0.16 < dur - 0.1:
        n = seg(0.11)
        t = np.arange(n) / SR
        fr = 330 + 60 * (k % 2) - 4 * k
        poner(x, 0.6 * np.sin(2 * np.pi * np.cumsum(fr + 40 * np.sin(2 * np.pi * 9 * t)) / SR) * env(n, 0.004, 0.09, 3), k * 0.16)
        k += 1
    return x


# --- gags ampliados ---
def sonido_gag(gag: str, dur: float, F) -> list[tuple[np.ndarray, float]]:
    if gag == "corazones":
        return [(0.7 * latido(), 0.05), (0.6 * latido(), 0.75), (0.4 * F.tintineo(), 0.1)]
    if gag == "bombilla":
        return [(0.4 * F.pop(), 0), (0.7 * F.tintineo(), 0.2), (0.4 * F.tono(1320, 0.5, d=0.4), 0.22)]
    if gag == "derretida":
        return [(0.6 * F.silbato(700, 140, dur * 0.35), 0), (0.5 * F.plic(), dur * 0.3), (0.5 * F.silbato(200, 900, 0.3), dur - 0.47),
                (0.5 * F.pop(), dur - 0.17)]
    if gag == "mareo":
        n = seg(min(dur, 1.6))
        t = np.arange(n) / SR
        return [(0.35 * np.sin(2 * np.pi * np.cumsum(700 + 200 * np.sin(2 * np.pi * 2.5 * t)) / SR) * env(n, 0.02, n / SR * 0.8, 2), 0),
                (0.4 * F.tintineo(), 0.2), (0.3 * F.tintineo(), 0.9)]
    if gag == "vapor":
        n = seg(min(dur, 1.5))
        t = np.arange(n) / SR
        silbido = 0.35 * np.sin(2 * np.pi * np.cumsum(1900 + 120 * np.sin(2 * np.pi * 5 * t)) / SR) * env(n, 0.05, n / SR * 0.8, 2)
        return [(silbido, 0.1), (0.6 * F.siseo(min(dur, 1.6)), 0.08)]
    if gag == "revolcon":
        return [(0.7 * risa(dur * 0.85), 0.05), (0.5 * F.golpe_sordo(), 0.2)]
    if gag == "ojos_estrella":
        return [(0.6 * F.tintineo(), 0), (0.5 * F.tintineo(), 0.35), (0.3 * F.barrido(600, 2400, 0.3, 0.1) * env(seg(0.3), 0.005, 0.25, 2), 0)]
    if gag == "sonrojo":
        return [(0.35 * F.barrido(300, 900, 0.5, 0.2) * env(seg(0.5), 0.02, 0.4, 2), 0), (0.3 * F.plic(), 0.4)]
    if gag == "pantallazo_azul":
        return [(0.6 * F.glitch(0.4), 0), (0.5 * F.silbato(800, 120, 0.6), 0.35), (0.3 * beep(440, 0.4), dur - 0.6)]
    if gag == "cortocircuito":
        return [(0.8 * F.chisporroteo(dur * 0.8), 0), (0.5 * F.glitch(0.5), 0.1)] + [(0.3 * F.clang(0.25), 0.27 * k + 0.1) for k in range(4)]
    if gag == "escaneo":
        n = seg(min(dur, 1.8))
        t = np.arange(n) / SR
        return [(0.25 * np.sin(2 * np.pi * np.cumsum(800 + 400 * np.sin(2 * np.pi * 0.7 * t)) / SR) * env(n, 0.05, n / SR * 0.8, 2), 0),
                (0.4 * beep(1200), 0), (0.4 * beep(1500), 0.12)]
    if gag == "descargando":
        fin = dur - 14 / 30
        return [(0.3 * beep(600 + 80 * k, 0.06), k * fin / 10) for k in range(10)] + [(0.6 * F.tintineo(), fin), (0.5 * F.boing(), fin + 0.05)]
    return [(0.5 * F.pop(), 0)]


# --- episodio ---
def _dur_mov(m: dict, dist: float) -> float:
    if m.get("dur"):
        return m["dur"]
    return max(8, round(dist / VELOCIDAD.get(m.get("accion", "anda"), 320) * 30)) + (10 if m.get("accion") == "salta" else 0)


def sonidos_biblioteca(datos: dict, T, efx: np.ndarray, F) -> None:
    esc = datos.get("escala", {}).get("base", 0.62)
    # desplazamientos con locomoción
    for p in datos.get("reparto", {}).values():
        x, y = p["x"], 0.0
        for m in p.get("movimientos", []):
            if not m.get("accion"):
                x, y = m["x"], m.get("y", y)
                continue
            acc = m["accion"]
            ty = m.get("y", 0 if acc == "cae" else y)
            dist = math.hypot(m["x"] - x, ty - y)
            d = _dur_mov(m, dist) / 30
            t0 = T(m["t"])
            if acc in ("anda", "corre", "gatea", "trepa"):
                medio = ZANCADA[acc] * esc / 2  # un paso = media zancada
                n = max(1, int(dist / medio))
                for k in range(n):
                    poner(efx, (0.35 if acc == "anda" else 0.45 if acc == "corre" else 0.25) * paso(), t0 + d * (k + 0.5) / n)
            elif acc == "nada":
                for k in range(max(1, int(d / 0.45))):
                    poner(efx, 0.35 * chapoteo(), t0 + 0.45 * k)
            elif acc == "vuela":
                poner(efx, 0.35 * F.siseo(max(0.4, d)), t0)
            elif acc == "resbala":
                poner(efx, 0.35 * F.barrido(1200, 400, min(1.2, d), 0.4) * env(seg(min(1.2, d)), 0.01, min(1.0, d), 2), t0)
                poner(efx, 0.7 * F.golpe_sordo(), t0 + d)
            elif acc == "salta":
                poner(efx, 0.5 * F.boing(), t0 + 5 / 30)
                poner(efx, 0.6 * F.golpe_sordo(), t0 + d)
            elif acc == "cae":
                poner(efx, 0.45 * F.silbato(1400, 300, max(0.2, d)), t0)
                poner(efx, 0.9 * F.golpe_sordo(), t0 + d)
            elif acc == "arrastrado":
                poner(efx, 0.3 * F.barrido(500, 250, min(1.5, d), 0.5) * env(seg(min(1.5, d)), 0.02, min(1.2, d), 2), t0)
            x, y = m["x"], ty
    # acciones de actuación
    for acc_l in datos.get("acciones", {}).values():
        for a in acc_l:
            t0, ac = T(a["t"]), a["accion"]
            if ac == "aplaude":
                for k in range(6):
                    poner(efx, 0.5 * aplauso(), t0 + 0.15 + k * 0.21)
            elif ac == "celebra":
                poner(efx, 0.5 * F.tintineo(), t0)
                poner(efx, 0.3 * F.pop(), t0 + 0.2)
            elif ac == "llora":
                poner(efx, 0.45 * sollozo(1.2), t0 + 0.1)
            elif ac == "duerme":
                poner(efx, 0.35 * ronquido(1.6), t0 + 0.3)
            elif ac == "come":
                poner(efx, 0.5 * F.mordisco(), t0 + 0.4)
            elif ac == "tropieza":
                poner(efx, 0.4 * F.latigazo(), t0)
                poner(efx, 0.6 * F.golpe_sordo(), t0 + 0.2)
            elif ac == "facepalm":
                poner(efx, 0.6 * aplauso(), t0 + 0.12)
            elif ac == "asustado":
                poner(efx, 0.4 * F.castaneteo(1.0), t0 + 0.05)
            elif ac == "resbala":
                poner(efx, 0.4 * F.barrido(1200, 400, 0.6, 0.3) * env(seg(0.6), 0.01, 0.5, 2), t0)
            elif ac == "brinco":
                poner(efx, 0.4 * F.boing(), t0)
    # interacciones y elementos genéricos
    for e in datos.get("elementos", []):
        tipo = e["tipo"]
        t0 = T(e["desde"])
        if tipo == "interaccion":
            c = e["clase"]
            if c == "choca":
                poner(efx, 0.9 * aplauso(), t0 + 10 / 30)
                poner(efx, 0.5 * F.tintineo(), t0 + 11 / 30)
            elif c == "abrazo":
                poner(efx, 0.4 * F.barrido(300, 700, 0.5, 0.2) * env(seg(0.5), 0.02, 0.4, 2), t0 + 0.2)
                poner(efx, 0.4 * latido(), t0 + 0.5)
            elif c == "empujon":
                poner(efx, 0.4 * F.latigazo(), t0 + 5 / 30)
                poner(efx, 0.8 * F.golpe_sordo(), t0 + 7 / 30)
            elif c in ("carga", "hombros"):
                poner(efx, 0.4 * F.estiramiento(0.3), t0)
                poner(efx, 0.4 * F.boing(), t0 + 0.27)
            elif c == "pelea":
                fin = T(e["hasta"]) if e.get("hasta") else t0 + 2
                k = 0
                while t0 + 0.2 + k * 0.17 < fin:
                    s = [F.bonk, F.golpe_sordo, F.latigazo, F.pop][k % 4]()
                    poner(efx, 0.45 * s, t0 + 0.2 + k * 0.17)
                    k += 1
            elif c == "esconde":
                poner(efx, 0.4 * F.barrido(400, 1400, 0.18, 0.05) * env(seg(0.18), 0.002, 0.15, 3), t0)
            elif c == "tira_mano":
                poner(efx, 0.4 * F.estiramiento(0.4), t0)
        elif tipo == "fx":
            fx = e["fx"]
            son = {"explosion": lambda: F.reventon(1.2), "humo": lambda: 0.6 * F.siseo(1.0), "fuego": lambda: F.fuego(2.0),
                   "salpicadura": lambda: F.chapuzon(), "chispas": lambda: F.chisporroteo(0.8), "rayo": lambda: F.trueno(1.5),
                   "onda": lambda: F.golpe_sordo(), "impacto": lambda: F.golpe_sordo(), "polvo": lambda: 0.5 * F.golpe_sordo(),
                   "confeti": lambda: F.corcho(), "burbujas": lambda: 0.5 * F.plic(), "brillos": lambda: F.tintineo(),
                   "viento": lambda: 0.5 * F.siseo(1.5), "lluvia": lambda: 0.4 * F.siseo(2.0), "velocidad": lambda: F.latigazo()}
            if fx in son:
                poner(efx, 0.6 * son[fx](), t0)
        elif tipo == "transicion":
            poner(efx, 0.45 * (F.glitch(0.5) if e.get("clase") == "glitch" else F.latigazo()), t0)
        elif tipo in ("cifra", "comparativa", "mapa_pin", "flecha", "barras"):
            poner(efx, 0.45 * F.pop(), t0)
            if tipo == "mapa_pin":
                poner(efx, 0.5 * F.golpe_sordo(), t0 + 0.4)
        elif tipo == "cronometro":
            dur_c = (T(e["hasta"]) - t0) if e.get("hasta") else 2.0
            for k in range(int(dur_c * 2)):
                poner(efx, 0.15 * beep(1800 if k % 2 else 1500, 0.03), t0 + k * 0.5)
        elif tipo == "linea_tiempo":
            for h in e.get("hitos", []):
                poner(efx, 0.35 * F.pop(), T(h["t"]))
        elif tipo == "prop" and e.get("prop") in ("coche", "cohete", "avion", "barco", "bici") and e.get("movimientos"):
            p = e["prop"]
            for m in e["movimientos"]:
                if p == "cohete":
                    poner(efx, 0.6 * F.siseo(1.5), T(m["t"]))
                    poner(efx, 0.5 * F.retumbo(1.2), T(m["t"]))
                elif p == "bici":
                    poner(efx, 0.3 * F.timbre(), T(m["t"]))
                else:
                    poner(efx, 0.3 * F.siseo(1.0), T(m["t"]))
