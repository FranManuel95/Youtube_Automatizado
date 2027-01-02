"""Sonido de CINE (gratis, sintetizado) para el motor de cine de episodio.json. Lo llama sonido_mascotas.py al final.

- ambientes por capas y por lugar, con fundido entre lugares y J-cut (el sonido del sitio nuevo entra «j» fotogramas
  ANTES del corte de imagen):  "sonido": {"ambientes": [{"t": "3", "lugar": "selva", "j": 12, "nivel": 1}]}
  lugares: estudio · selva · lluvia · tormenta · avion · cielo · rio · campamento · barrio · barrio_noche · casa · casa_noche ·
  ciudad (calle de 1930) · oficina (máquinas de escribir)
- relampagos (clave de cine) → trueno con el retraso de la distancia; pausas → silencio de música y ambiente y GOLPE grave
  al final («pausa dramática»: el oído se vacía antes del impacto)
- reverberación por espacio (según el mundo activo): estudio seca, selva húmeda media, cielo abierto sin reflexiones
- sonidos de las piezas de cine (selva.tsx): asiento que cae, avión, rayo en el ala, avión partido, giro de sámara,
  inventario, gusanos, gasolina, agua a la cintura, cartel de ruta; y de brasil.tsx: botella de luz, botella de 2 L,
  tejado con taladro, vela, mapa de luces, tejados que se encienden, coche viejo que petardea y apagón del barrio
"""
from __future__ import annotations

from typing import Callable

import numpy as np
from scipy import signal

import sonido_short as S

SR, seg, env, filtro, ruido, poner = S.SR, S.seg, S.env, S.filtro, S.ruido, S.poner
rng = np.random.default_rng(18)


def _lazo(x: np.ndarray, dur: float) -> np.ndarray:
    n = seg(dur)
    return np.tile(x, n // len(x) + 1)[:n]


# ---------- capas de ambiente (cada una de 4 s, se repite en bucle sin costura gracias al fundido cruzado) ----------
def _lluvia(n: int, fuerte: float = 0.5) -> np.ndarray:
    base = filtro(ruido(n), "bandpass", [700, 9000]) * 0.5
    gotas = np.zeros(n)
    for t in rng.uniform(0, n - 400, int(n / SR * (60 + 140 * fuerte))):
        k = int(t)
        g = rng.uniform(0.2, 1) * np.exp(-np.arange(300) / 40) * np.sin(np.arange(300) * rng.uniform(0.3, 0.9))
        gotas[k:k + 300] += g
    return base * (0.5 + 0.5 * fuerte) + 0.25 * filtro(gotas, "highpass", 1500)


def _insectos(n: int) -> np.ndarray:
    t = np.arange(n) / SR
    chi = np.sin(2 * np.pi * 4300 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 37 * t)) ** 6 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.3 * t))
    gri = np.sin(2 * np.pi * 6100 * t) * (np.sin(2 * np.pi * 9 * t) > 0.6) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.17 * t + 1))
    return 0.12 * chi + 0.06 * gri


def _pajaros(n: int) -> np.ndarray:
    out = np.zeros(n)
    for t in np.arange(0.4, n / SR - 0.5, 1.3):
        k, m = seg(t + rng.uniform(0, 0.6)), seg(0.18)
        tt = np.arange(m) / SR
        f = 2600 + 900 * np.sin(2 * np.pi * rng.uniform(6, 14) * tt)
        out[k:k + m] += np.sin(2 * np.pi * np.cumsum(f) / SR) * env(m, 0.01, 0.12) * rng.uniform(0.3, 0.8)
    return 0.12 * out


def _rio(n: int) -> np.ndarray:
    x = filtro(ruido(n, "marron"), "lowpass", 900) + 0.4 * filtro(ruido(n), "bandpass", [400, 2500])
    t = np.arange(n) / SR
    return 0.5 * x * (0.8 + 0.2 * np.sin(2 * np.pi * 0.23 * t))


def _motor_helice(n: int) -> np.ndarray:
    t = np.arange(n) / SR
    zumb = sum(np.sin(2 * np.pi * f * t) / k for k, f in enumerate([72, 144, 216, 288], 1))
    pala = 0.5 + 0.5 * np.sin(2 * np.pi * 18 * t)
    return 0.35 * zumb * (0.7 + 0.3 * pala) + 0.25 * filtro(ruido(n, "marron"), "lowpass", 400)


def _viento(n: int) -> np.ndarray:
    t = np.arange(n) / SR
    return filtro(ruido(n), "bandpass", [250, 1400]) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.21 * t) ** 2)


def _sala(n: int) -> np.ndarray:
    return 0.08 * filtro(ruido(n, "marron"), "lowpass", 220)


def _ciudad_1930(n: int) -> np.ndarray:
    """Calle de 1930: tráfico grave lejano, murmullo de gente, dos bocinas antiguas y la campana de un tranvía."""
    t = np.arange(n) / SR
    trafico = filtro(ruido(n, "marron"), "lowpass", 260) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t))
    gente = filtro(ruido(n), "bandpass", [300, 1100]) * (0.55 + 0.45 * np.abs(np.sin(2 * np.pi * 0.7 * t + np.sin(2 * np.pi * 0.23 * t))))
    x = 0.5 * trafico / (np.max(np.abs(trafico)) + 1e-9) + 0.22 * gente / (np.max(np.abs(gente)) + 1e-9)
    for tb, g in ((1.6, 0.11), (5.9, 0.07)):  # «a-uu-ga» lejano: diente de sierra que sube
        m = seg(0.55)
        tt = np.arange(m) / SR
        fr = 300 + 180 * np.clip(tt / 0.18, 0, 1)
        b = filtro(signal.sawtooth(2 * np.pi * np.cumsum(fr) / SR), "bandpass", [400, 2500]) * env(m, 0.02, 0.2)
        x[seg(tb):seg(tb) + m] += g * b
    for td in (3.7, 3.95):  # tranvía: «ding-ding»
        m = seg(0.7)
        tt = np.arange(m) / SR
        d = sum(np.sin(2 * np.pi * f * tt) / k for k, f in enumerate([1250, 1870, 2950], 1)) * np.exp(-tt * 6)
        x[seg(td):seg(td) + m] += 0.05 * d
    return x


def _oficina(n: int) -> np.ndarray:
    """Oficina de los años 30: rachas de máquina de escribir, el «ding» del carro y un teléfono lejano."""
    x = 3.0 * _sala(n)
    tecla = seg(0.03)
    golpe = filtro(ruido(tecla), "highpass", 2000) * np.exp(-np.arange(tecla) / 40) + \
        0.6 * np.sin(2 * np.pi * 180 * np.arange(tecla) / SR) * np.exp(-np.arange(tecla) / 90)
    for r0, r1 in ((0.3, 2.1), (3.0, 5.4), (6.4, 7.6)):  # rachas de tecleo
        t = r0
        while t < r1:
            k = seg(t)
            x[k:k + tecla] += 0.09 * rng.uniform(0.6, 1) * golpe
            t += rng.uniform(0.07, 0.16)
    m = seg(0.9)
    tt = np.arange(m) / SR
    x[seg(5.55):seg(5.55) + m] += 0.05 * np.sin(2 * np.pi * 2350 * tt) * np.exp(-tt * 5)  # ding del carro
    m = seg(1.0)
    tt = np.arange(m) / SR
    ring = (np.sin(2 * np.pi * 440 * tt) + np.sin(2 * np.pi * 480 * tt)) * (np.sin(2 * np.pi * 20 * tt) > 0)
    x[seg(2.4):seg(2.4) + m] += 0.025 * filtro(ring, "bandpass", [350, 1800]) * env(m, 0.01, 0.9, 1.5)
    return x


def _burbujas(n: int) -> np.ndarray:
    """Burbujas sueltas: «blup» de tono que sube rápido (resonancia de una burbuja que se agranda)."""
    out = np.zeros(n)
    t = 0.2
    while t < n / SR - 0.3:
        m = seg(0.09)
        tt = np.arange(m) / SR
        f0 = rng.uniform(500, 1100)
        out[seg(t):seg(t) + m] += np.sin(2 * np.pi * np.cumsum(f0 * (1 + 4 * tt)) / SR) * np.exp(-tt * 45) * rng.uniform(0.3, 1)
        t += rng.uniform(0.15, 0.9)
    return 0.25 * out


def _bajo_agua(n: int) -> np.ndarray:
    """Fondo del mar: presión grave y apagada, crujidos lejanos del casco y burbujas."""
    t = np.arange(n) / SR
    zumbido = filtro(ruido(n, "marron"), "lowpass", 160) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.11 * t))
    return zumbido / (np.max(np.abs(zumbido)) + 1e-9) + 0.6 * _burbujas(n)


def _olas(n: int) -> np.ndarray:
    t = np.arange(n) / SR
    return filtro(ruido(n), "bandpass", [200, 2200]) * (0.25 + 0.75 * np.sin(np.pi * t / 2.0) ** 4)


def _mina(n: int) -> np.ndarray:
    """Galería de mina: rumor grave de la roca, goteo con eco y algún crujido lejano."""
    t = np.arange(n) / SR
    x = filtro(ruido(n, "marron"), "lowpass", 120) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.07 * t))
    x = x / (np.max(np.abs(x)) + 1e-9)
    g = seg(0.25)
    tt = np.arange(g) / SR
    tg = 0.4
    while tg < n / SR - 0.4:
        f0 = rng.uniform(900, 1600)
        gota = np.sin(2 * np.pi * np.cumsum(f0 * (1 - 0.5 * tt)) / SR) * np.exp(-tt * 30)
        k = seg(tg)
        x[k:k + g] += 0.35 * gota
        x[k + seg(0.11):k + seg(0.11) + g] += 0.12 * gota[: max(0, min(g, n - k - seg(0.11)))]
        tg += rng.uniform(0.7, 1.9)
    return x


def _tren(n: int, paso: float) -> np.ndarray:  # Short 28: rodar grave + «tac-tac» de las juntas cada `paso` segundos
    t = np.arange(n) / SR
    rodar = filtro(ruido(n), "lowpass", 170, 2) * 1.5 + filtro(ruido(n), "bandpass", [300, 1400], 2) * 0.28
    dies = np.tanh(2 * (np.sin(2 * np.pi * 36 * t) + 0.5 * np.sin(2 * np.pi * 72 * t + 0.4))) * 0.16
    x, m = rodar * 0.5 + dies, seg(0.09)
    tt = np.arange(m) / SR
    for a in np.arange(0.02, n / SR, paso):
        for d, g in ((0.0, 1.0), (paso * 0.2, 0.75)):
            i = seg(a + d)
            if i + m < n:
                x[i:i + m] += g * 0.6 * (np.sin(2 * np.pi * 118 * tt) + 0.5 * np.sin(2 * np.pi * 640 * tt)) * np.exp(-tt / 0.02)
    return x


def _cabina(n: int) -> np.ndarray:
    """Cabina de nave (Short 19): ventiladores y bombas, zumbido eléctrico de 400 Hz muy bajo y algún relé que salta."""
    t = np.arange(n) / SR
    vent = filtro(ruido(n, "marron"), "bandpass", [80, 700]) * (0.85 + 0.15 * np.sin(2 * np.pi * 0.31 * t))
    x = vent / (np.max(np.abs(vent)) + 1e-9) + 0.05 * np.sin(2 * np.pi * 400 * t) + 0.03 * np.sin(2 * np.pi * 800 * t)
    m = seg(0.02)
    for tc in (0.9, 2.6, 3.3):
        k = seg(tc)
        x[k:k + m] += 0.25 * filtro(ruido(m), "highpass", 1500) * np.exp(-np.arange(m) / 60)
    return x


def _espacio(n: int) -> np.ndarray:
    """Vacío (Short 19): no hay sonido; solo un rumor grave casi inaudible que da presencia."""
    t = np.arange(n) / SR
    return 0.5 * filtro(ruido(n, "marron"), "lowpass", 90) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.09 * t))


def _control_mision(n: int) -> np.ndarray:
    """Sala de control de 1970 (Short 19): murmullo de voces, aire acondicionado y algún pitido de consola."""
    t = np.arange(n) / SR
    voces = filtro(ruido(n), "bandpass", [250, 1300]) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 0.9 * t + np.sin(2 * np.pi * 0.27 * t))))
    x = 0.35 * voces / (np.max(np.abs(voces)) + 1e-9) + 3.0 * _sala(n)
    for tb in (1.1, 3.4, 6.2):
        m = seg(0.12)
        tt = np.arange(m) / SR
        x[seg(tb):seg(tb) + m] += 0.04 * np.sin(2 * np.pi * 1450 * tt) * env(m, 0.005, 0.1)
    return x


_LARGO = {"ciudad": 8.0, "oficina": 8.0, "bajo_agua": 8.0, "mina": 8.0, "control_mision": 8.0, "incendio": 8.0, "incendio_heli": 8.0}  # lugares con sucesos sueltos: bucle más largo para que no se note


def _gente(n: int) -> np.ndarray:
    """Gente al aire libre, sin palabras (el «gentio» de sonido_fx, sin sus fundidos para que haga bucle)."""
    from sonido_fx import gentio
    x = gentio(n / SR + 0.8)[seg(0.3):]
    return x[:n] / (np.max(np.abs(x)) + 1e-9)


def _incendio(n: int) -> np.ndarray:
    """Incendio grande: rugido grave que respira + crepitar suelto (Short 31)."""
    t = np.arange(n) / SR
    soplo = filtro(ruido(n, "marron"), "lowpass", 420, 2)
    soplo = soplo / (np.max(np.abs(soplo)) + 1e-9) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.5 * t))
    aire = filtro(ruido(n), "bandpass", [500, 2200], 2)
    chasquidos = np.zeros(n)
    for k in rng.integers(0, n - seg(0.02), int(n / SR * 16)):
        m = seg(0.012)
        chasquidos[k:k + m] += rng.uniform(0.2, 1.0) * ruido(m) * env(m, 0.0005, 0.01, 3)
    chasquidos = filtro(chasquidos, "highpass", 1200, 2)
    return soplo + 0.12 * aire / (np.max(np.abs(aire)) + 1e-9) + 0.3 * chasquidos / (np.max(np.abs(chasquidos)) + 1e-9)


def _helicoptero(n: int, hz: float = 11.0) -> np.ndarray:
    """Rotor: «flap-flap» de palas (hz enteros para que el bucle cierre) + turbina (Short 31)."""
    t = np.arange(n) / SR
    fase = (t * hz) % 1.0
    pala = np.exp(-fase * 7.0) * (1 - np.exp(-fase * 90.0))
    grave = filtro(ruido(n, "marron"), "lowpass", 260, 2)
    medio = filtro(ruido(n), "bandpass", [300, 1400], 2)
    x = pala * (grave / (np.max(np.abs(grave)) + 1e-9) + 0.45 * medio / (np.max(np.abs(medio)) + 1e-9) + 0.5 * np.sin(2 * np.pi * 62 * t))
    return x / (np.max(np.abs(x)) + 1e-9) + 0.03 * np.sin(2 * np.pi * 410 * t)


def ambiente(lugar: str, dur: float) -> np.ndarray:
    n = seg(_LARGO.get(lugar, 4.0))
    capas: dict[str, Callable[[], np.ndarray]] = {
        "estudio": lambda: _sala(n),
        "selva": lambda: 0.55 * _lluvia(n, 0.3) + _insectos(n) + _pajaros(n) + 0.18 * _rio(n),
        "lluvia": lambda: _lluvia(n, 0.8) + 0.5 * _insectos(n),
        "tormenta": lambda: _lluvia(n, 1.0) + 0.4 * _viento(n),
        "avion": lambda: _motor_helice(n) + 0.5 * _viento(n),
        "cielo": lambda: 0.9 * _viento(n) + 0.3 * _lluvia(n, 0.4),
        "rio": lambda: _rio(n) + 0.5 * _insectos(n) + 0.4 * _pajaros(n),
        "campamento": lambda: 0.3 * _rio(n) + _pajaros(n) + 0.6 * _insectos(n),
        "barrio": lambda: 0.7 * _pajaros(n) + 0.35 * _viento(n) + 2.5 * _sala(n),
        "barrio_noche": lambda: _insectos(n) + 0.25 * _viento(n),
        "casa": lambda: 3.0 * _sala(n) + 0.35 * _pajaros(n),
        "casa_noche": lambda: 3.0 * _sala(n) + 0.45 * _insectos(n),
        "ciudad": lambda: _ciudad_1930(n),
        "oficina": lambda: _oficina(n),
        "valle_invierno": lambda: 0.7 * _viento(n) + 0.3 * _rio(n),  # Short 22: viento de montaña y la cascada
        "mar_noche": lambda: _olas(n) + 0.5 * _viento(n),  # Short 23: oleaje de madrugada
        "bajo_agua": lambda: _bajo_agua(n),  # Short 23: dentro del barco hundido
        "mina": lambda: _mina(n),  # Short 20: la mina San José, a 700 m
        "cabina": lambda: _cabina(n),  # Short 19: módulo lunar
        "espacio": lambda: _espacio(n),  # Short 19: fuera de la nave
        "control_mision": lambda: _control_mision(n),  # Short 19: Houston, 1970
        "mar_amanecer": lambda: _olas(n) + 0.3 * _viento(n),  # Short 19: el amerizaje
        "playa": lambda: _olas(n) + 0.25 * _viento(n),  # Short 24: el atolón
        "playa_noche": lambda: 0.8 * _olas(n) + 0.4 * _insectos(n),
        "lago": lambda: 0.6 * _olas(n) + 0.35 * _viento(n) + 0.25 * _pajaros(n),  # Short 14: el pantano al amanecer
        "tren": lambda: _tren(n, 0.5),  # Short 28: a toda velocidad
        "tren_lento": lambda: _tren(n, 0.875),
        "valle": lambda: _pajaros(n) + 0.3 * _rio(n) + 0.25 * _insectos(n),  # Short 14: el pueblo antes de la presa
        "sequia": lambda: _insectos(n) + 0.45 * _viento(n),  # Short 14: chicharras y aire seco
        "zoo": lambda: 0.8 * _pajaros(n) + 0.3 * _viento(n) + 1.5 * _sala(n),  # Short 30: el foso, con pájaros
        "zoo_gente": lambda: 0.5 * _pajaros(n) + 0.25 * _viento(n) + 0.9 * _gente(n),  # Short 30: la gente asustada, arriba
        "incendio": lambda: _incendio(n),  # Short 31: la fábrica ardiendo debajo
        "incendio_heli": lambda: 0.45 * _incendio(n) + 0.8 * _helicoptero(n),
        "campo_heli": lambda: 0.55 * _helicoptero(n) + 0.4 * _pajaros(n),
        "cabina_grua": lambda: 0.35 * _incendio(n) + 2.0 * _sala(n) + 0.3 * _viento(n),
        "bosque_dia": lambda: 0.8 * _pajaros(n) + 0.35 * _viento(n),  # Short 34: el sendero, por la mañana
        "bosque_quieto": lambda: 0.4 * _viento(n),  # Short 34: cuando está la osa no canta ni un pájaro
        "bosque_noche": lambda: 0.5 * _insectos(n) + 0.45 * _viento(n),  # Short 32: el claro del bosque y la carretera
        "globo": lambda: 0.9 * _viento(n) + 0.22 * _incendio(n),  # Short 32: arriba, con el quemador encendido
        "globo_cae": lambda: _viento(n),  # Short 32: sin llama, solo aire
        "canon_nieve": lambda: 0.75 * _viento(n) + 0.3 * _rio(n),  # Short 33: el cañón de noche, con el arroyo
        "arroyo": lambda: _rio(n) + 0.3 * _pajaros(n),  # Short 33: el recuerdo, de día
        "heli_tormenta": lambda: 0.75 * _helicoptero(n) + 0.8 * _viento(n),  # Short 33: no puede llegar
        "heli_claro": lambda: 0.8 * _helicoptero(n) + 0.15 * _viento(n),
        "supermercado": lambda: 2.5 * _sala(n) + 0.4 * _gente(n),  # Short 37: rumor de clientes y neveras
        "mar_tormenta": lambda: _olas(n) + _lluvia(n, 1.0) + 0.6 * _viento(n),  # Short 24: la tormenta en alta mar
    }
    x = capas.get(lugar, capas["estudio"])()
    x = x / (np.max(np.abs(x)) + 1e-9)
    f = seg(0.5)  # bucle sin costura: fundido cruzado del final con el principio
    x[:f] = x[:f] * np.linspace(0, 1, f) + x[-f:] * np.linspace(1, 0, f)
    return _lazo(x[:-f], dur)


def pista_ambientes(marcas: list[dict], T: Callable[[str], float], dur: float) -> np.ndarray:
    pista = np.zeros(seg(dur))
    ms = sorted(({**m, "ini": max(0.0, T(m["t"]) - m.get("j", 0) / 30)} for m in marcas), key=lambda m: m["ini"])
    for k, m in enumerate(ms):
        fin = ms[k + 1]["ini"] if k + 1 < len(ms) else dur
        if m["lugar"] == "silencio":
            continue
        a, b = seg(m["ini"]), min(len(pista), seg(fin + 0.4))
        x = ambiente(m["lugar"], (b - a) / SR + 0.01)[: b - a]
        g = np.ones(b - a)
        fa, fb = min(seg(0.25), len(g) // 3), min(seg(0.4), len(g) // 3)
        g[:fa] = np.linspace(0, 1, fa)
        g[-fb:] = np.linspace(1, 0, fb)
        pista[a:b] += 0.16 * m.get("nivel", 1.0) * x * g
    return pista


# ---------- sonidos puntuales ----------
def golpe_grave() -> np.ndarray:  # el BUM de cine tras el silencio: sub + cuerpo + cola
    n = seg(2.2)
    t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * np.cumsum(38 + 50 * np.exp(-t / 0.08)) / SR) * env(n, 0.002, 1.6, 3)
    cuerpo = filtro(ruido(n, "marron"), "lowpass", 300) * env(n, 0.001, 0.5, 5)
    return 0.9 * sub + 0.5 * cuerpo


def fiuuu(dur: float = 1.4) -> np.ndarray:  # caída: silbido que baja
    n = seg(dur)
    t = np.arange(n) / SR
    f = 1600 * np.exp(-t / (dur * 0.6)) + 300
    return 0.6 * np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.05, dur * 0.8, 2) + 0.25 * filtro(ruido(n), "bandpass", [500, 2500]) * env(n, 0.2, dur, 2)


def giro_samara(dur: float = 1.5) -> np.ndarray:  # zumbido que «aletea» como una sámara (o un asiento girando)
    n = seg(dur)
    t = np.arange(n) / SR
    return filtro(ruido(n), "bandpass", [300, 1800]) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t)) ** 2 * env(n, 0.1, dur, 1.5)


def blip(fr: float = 880) -> np.ndarray:
    n = seg(0.14)
    t = np.arange(n) / SR
    return 0.5 * np.sign(np.sin(2 * np.pi * (fr + 600 * t / 0.14) * t)) * env(n, 0.002, 0.1)


def chillido() -> np.ndarray:  # gusanito asustado
    n = seg(0.22)
    t = np.arange(n) / SR
    return 0.3 * np.sin(2 * np.pi * np.cumsum(1700 + 900 * np.sin(2 * np.pi * 18 * t)) / SR) * env(n, 0.005, 0.18)


def vertido(dur: float = 1.2) -> np.ndarray:  # gasolina que cae a chorro
    n = seg(dur)
    t = np.arange(n) / SR
    return filtro(ruido(n), "bandpass", [900, 4500]) * env(n, 0.05, dur, 1.5) * (0.7 + 0.3 * np.sin(2 * np.pi * 11 * t))


def metal(dur: float = 1.2) -> np.ndarray:  # chapa que se rasga
    n = seg(dur)
    t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t) for f in (310, 477, 829, 1290)) * env(n, 0.002, dur, 3)
    return 0.4 * x + 0.6 * filtro(ruido(n), "bandpass", [1200, 6000]) * env(n, 0.001, 0.4, 4)


def chapoteo() -> np.ndarray:
    n = seg(0.5)
    return filtro(ruido(n), "bandpass", [300, 2500]) * env(n, 0.005, 0.35, 3)


def taladro(dur: float = 0.9) -> np.ndarray:  # ¡RRRRR!: motor agudo con vaivén + polvo
    n = seg(dur)
    t = np.arange(n) / SR
    motor = np.sign(np.sin(2 * np.pi * np.cumsum(170 + 25 * np.sin(2 * np.pi * 9 * t)) / SR))
    x = 0.35 * filtro(motor, "lowpass", 2500) + 0.5 * filtro(ruido(n), "bandpass", [1500, 6000]) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * t))
    return x * env(n, 0.02, dur, 1.5)


def soplido(dur: float = 0.5) -> np.ndarray:  # ¡FFFF! al apagar una vela
    n = seg(dur)
    return filtro(ruido(n), "bandpass", [250, 1800]) * env(n, 0.03, dur * 0.8, 2)


def brillo(dur: float = 0.8) -> np.ndarray:  # una luz que se enciende: barrido que sube + campanitas
    n = seg(dur)
    t = np.arange(n) / SR
    sube = np.sin(2 * np.pi * np.cumsum(500 + 1600 * t / dur) / SR) * env(n, 0.02, dur, 2)
    out = 0.35 * sube
    for k, fr in enumerate((1568, 2093, 2637, 3136)):
        m = seg(0.25)
        poner(out, 0.2 * np.sin(2 * np.pi * fr * np.arange(m) / SR) * env(m, 0.002, 0.2, 4), 0.08 * k)
    return out


def petardo() -> np.ndarray:  # ¡PUM! del escape de un coche viejo
    n = seg(0.6)
    t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * np.cumsum(55 + 90 * np.exp(-t / 0.03)) / SR) * env(n, 0.001, 0.35, 4)
    estallido = filtro(ruido(n), "lowpass", 2200) * env(n, 0.0005, 0.12, 6)
    return np.tanh(1.8 * (0.8 * sub + 0.9 * estallido))


def motor_viejo(dur: float) -> np.ndarray:  # ralentí que tose
    n = seg(dur)
    t = np.arange(n) / SR
    x = filtro(np.sign(np.sin(2 * np.pi * (34 + 3 * np.sin(2 * np.pi * 0.7 * t)) * t)), "lowpass", 260)
    return x * (0.75 + 0.25 * np.sin(2 * np.pi * 5.5 * t)) * env(n, 0.15, dur, 1.3)


def _brasil(e: dict, T: Callable[[str], float], efx: np.ndarray, fx: dict[str, Callable[..., np.ndarray]]) -> None:
    tipo, t0 = e["tipo"], T(e["desde"])
    if tipo == "botella_techo":
        if e.get("enciende"):
            poner(efx, 0.5 * brillo(0.9), T(e["enciende"]))
        if e.get("apaga") and "apagon" in fx:
            poner(efx, 0.55 * fx["apagon"](0.9), T(e["apaga"]))
    elif tipo == "botella_pet":
        if e.get("llena"):
            d = e.get("dur", 40) / 30
            poner(efx, 0.35 * vertido(d + 0.2), T(e["llena"]))
            for k in range(int(d * 6)):
                poner(efx, 0.12 * fx["plic"](), T(e["llena"]) + 0.15 + k / 6 + 0.05 * rng.random())
        for m in e.get("tapones", []):
            for k in range(3):
                poner(efx, 0.35 * fx["plic"](), T(m) + 0.15 + k * 0.17)
        if e.get("verde"):
            poner(efx, 0.35 * fx["pop"](), T(e["verde"]) + 0.4)
        if e.get("tacha"):
            poner(efx, 0.4 * fx["latigazo"](), T(e["tacha"]))
    elif tipo == "tejado":
        if e.get("agujero"):
            poner(efx, 0.55 * taladro(0.85), T(e["agujero"]))
        if e.get("mete"):
            poner(efx, 0.5 * fx["pop"](), T(e["mete"]) + 10 / 30)
            poner(efx, 0.45 * fx["golpe_sordo"](), T(e["mete"]) + 12 / 30)
        if e.get("sol"):
            poner(efx, 0.6 * brillo(1.0), T(e["sol"]))
    elif tipo == "vela" and e.get("sopla"):
        poner(efx, 0.55 * soplido(0.45), T(e["sopla"]))
        poner(efx, 0.25 * fx["siseo"](0.6), T(e["sopla"]) + 0.15)
    elif tipo == "mapa_luces":
        if e.get("brasil"):
            poner(efx, 0.4 * blip(660), T(e["brasil"]))
        if e.get("paises"):
            for k in range(15):
                poner(efx, 0.18 * blip(700 + 45 * k), T(e["paises"]) + k * 3 / 30)
        if e.get("filipinas"):
            poner(efx, 0.45 * brillo(0.7), T(e["filipinas"]))
    elif tipo == "tejados_luz" and e.get("enciende"):
        te, d = T(e["enciende"]), e.get("dur", 60) / 30
        for k in range(12):
            poner(efx, 0.16 * fx["plic"](), te + d * k / 12)
        poner(efx, 0.45 * fx["tintineo"](), te + d * 0.7)
    elif tipo == "coche_viejo":
        d = T(e["hasta"]) - t0 if e.get("hasta") else 2.0
        poner(efx, 0.3 * motor_viejo(d), t0)
        for m in e.get("petardea", []):
            poner(efx, 0.85 * petardo(), T(m))


def piezas_cine(datos: dict, T: Callable[[str], float], efx: np.ndarray, fx: dict[str, Callable[..., np.ndarray]]) -> None:
    for m in datos.get("mundos", []):  # apagón de barrio: se va la luz de las casas
        if m.get("apagon") and "apagon" in fx:
            poner(efx, 0.6 * fx["apagon"](1.2), T(m["t"]))
    for e in datos.get("elementos", []):
        tipo, t0 = e["tipo"], T(e["desde"])
        if tipo in ("botella_techo", "botella_pet", "tejado", "vela", "mapa_luces", "tejados_luz", "coche_viejo"):
            _brasil(e, T, efx, fx)
            continue
        if tipo == "asiento_avion" and e.get("cae"):
            tc = T(e["cae"])
            poner(efx, 0.5 * fiuuu(0.6), max(0, tc - 0.1))
            poner(efx, 0.8 * fx["golpe_sordo"](), tc + 0.35)
            poner(efx, 0.35 * fx["bonk"](), tc + 0.6)
        elif tipo == "avion_lansa":
            d = e.get("dur", 60) / 30
            m = _motor_helice(seg(d + 1)) * env(seg(d + 1), 0.4, d + 1, 1.2)
            poner(efx, 0.35 * m / (np.max(np.abs(m)) + 1e-9), t0)
            if e.get("rayo"):
                poner(efx, 0.9 * fx["trueno"](2.0), T(e["rayo"]))
            if e.get("parte"):
                poner(efx, 0.7 * metal(1.4), T(e["parte"]))
                poner(efx, 0.4 * fiuuu(1.8), T(e["parte"]) + 0.3)
        elif tipo in ("semilla_arce", "asiento_giro"):
            poner(efx, 0.4 * giro_samara(min(2.5, e.get("dur", 45) / 30)), t0)
            if tipo == "asiento_giro":
                poner(efx, 0.35 * fiuuu(1.6), t0)
        elif tipo == "copas_brocoli" and e.get("morph"):
            poner(efx, 0.35 * fx["pop"](), T(e["morph"]))
            if e.get("vuelve"):
                poner(efx, 0.3 * fx["pop"](), T(e["vuelve"]))
        elif tipo == "inventario":
            for k, it in enumerate(e.get("items", [])):
                poner(efx, 0.3 * blip(700 + 120 * k), T(it["t"]))
                if it.get("tacha"):
                    poner(efx, 0.3 * blip(240), T(it["t"]) + 8 / 30)
        elif tipo == "gusanos":
            th = T(e["huyen"]) if e.get("huyen") else t0
            for k in range(e.get("n", 6)):
                poner(efx, chillido(), th + k * 0.07)
        elif tipo == "bidon" and e.get("vierte"):
            poner(efx, 0.35 * vertido(1.3), T(e["vierte"]) + 0.25)
        elif tipo == "agua_frente":
            for k in range(3):
                poner(efx, 0.3 * chapoteo(), t0 + 0.2 + k * 0.45)
        elif tipo == "cartel_ruta":
            for k, p in enumerate(e.get("pasos", [])):
                poner(efx, 0.35 * fx["pop"](), T(p["t"]) if p.get("t") else t0 + k * 12 / 30)


# ---------- reverberación por espacio ----------
_REVERB = {"estudio": (0.35, 0.12), "selva": (1.3, 0.28), "selva_amazonica": (1.3, 0.28), "cielo_tormenta": (0.0, 0.0),
           "cielo": (0.0, 0.0), "ciudad": (0.9, 0.18)}


def reverb_por_espacio(efx: np.ndarray, mundos: list[tuple[float, str]]) -> np.ndarray:
    if not mundos:
        return efx
    out = efx.copy()
    for k, (t, tipo) in enumerate(mundos):
        cola, mez = _REVERB.get(tipo, (0.6, 0.15))
        if mez <= 0:
            continue
        a = seg(t)
        b = seg(mundos[k + 1][0]) if k + 1 < len(mundos) else len(efx)
        n = seg(cola)
        ir = ruido(n) * np.exp(-np.arange(n) / (n / 6))
        ir = filtro(ir, "lowpass", 4500)
        seco = np.zeros_like(efx)
        seco[a:b] = efx[a:b]
        mojado = signal.fftconvolve(seco, ir)[: len(efx)]
        out += mez * mojado / (np.max(np.abs(ir)) * np.sqrt(n) / 8 + 1e-9)
    return out


def cine(datos: dict, T: Callable[[str], float], dur: float, efx: np.ndarray, mus: np.ndarray,
         fx: dict[str, Callable[..., np.ndarray]]) -> tuple[np.ndarray, np.ndarray]:
    """Añade el sonido de cine si el episodio usa sus claves; si no, devuelve las pistas tal cual."""
    son = datos.get("sonido", {})
    usa = any(datos.get(k) for k in ("tomas", "relampagos", "pausas", "atmosfera")) or son.get("ambientes")
    if not usa:
        return efx, mus
    piezas_cine(datos, T, efx, fx)
    for m in datos.get("relampagos", []):
        t = T(m)
        poner(efx, 0.7 * fx["latigazo"](), t)
        poner(efx, 0.8 * fx["trueno"](2.4), t + rng.uniform(0.25, 0.6))
    mundos = sorted((T(m["t"]), m["tipo"]) for m in datos.get("mundos", []))
    efx = reverb_por_espacio(efx, mundos)
    amb = pista_ambientes(son.get("ambientes", []), T, dur)
    # pausas dramáticas: música y ambiente se vacían; al final, golpe grave
    tt = np.arange(len(efx)) / SR
    g = np.ones(len(efx))
    for p in datos.get("pausas", []):
        a = T(p["t"])
        b = a + min(24, p.get("dur", 18)) / 30
        g = np.minimum(g, np.clip(np.maximum((a - tt) / 0.12, (tt - b) / 0.08), 0.05, 1))
        if p.get("golpe", True):
            poner(efx, 0.85 * golpe_grave(), b)
    n = min(len(efx), len(mus))
    mus = mus.copy()
    mus[:n] *= g[:n]
    efx = efx + amb[: len(efx)] * g[: len(amb)] if len(amb) >= len(efx) else efx + np.pad(amb, (0, len(efx) - len(amb))) * g
    return efx, mus
