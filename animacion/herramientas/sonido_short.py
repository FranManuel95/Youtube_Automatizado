"""Música y efectos sintetizados (100 % propios, sin licencias) sincronizados con linea_tiempo.json.

Uso: python sonido_short.py linea_tiempo.json SALIDA_DIR
Genera musica.wav y efectos.wav (48 kHz, estéreo). La mezcla con la voz se hace con ffmpeg.
Pensado para el Short 01 (melaza): frase 0 gancho, 1 «no era de agua», 2 fecha, 3 tanque,
4 remaches/rotura, 5 ola, 6 espesa, 7 causa (goteo), 8 cierre (parque).
"""

import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

SR = 48_000
rng = np.random.default_rng(1919)


def seg(n: float) -> int:
    return int(n * SR)


def env(n: int, a: float, d: float, curva: float = 4.0) -> np.ndarray:
    """Ataque lineal + caída exponencial."""
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-curva * np.maximum(0, t - a) / max(d, 1e-4))
    return e


def filtro(x: np.ndarray, tipo: str, f, orden: int = 4) -> np.ndarray:
    sos = signal.butter(orden, f, btype=tipo, fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def ruido(n: int, color: str = "blanco") -> np.ndarray:
    x = rng.standard_normal(n)
    if color == "marron":
        x = np.cumsum(x)
        x = filtro(x - np.convolve(x, np.ones(4800) / 4800, mode="same"), "highpass", 20, 2)
    return x / (np.max(np.abs(x)) + 1e-9)


def sierra(f: float, n: int, armonicos: int = 18) -> np.ndarray:
    t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, armonicos + 1) if f * k < 9000)


def reverb(x: np.ndarray, cola: float = 2.4, mezcla: float = 0.3) -> np.ndarray:
    n = seg(cola)
    ir = ruido(n) * np.exp(-6 * np.arange(n) / n)
    ir = filtro(ir, "lowpass", 5000, 2)
    w = signal.fftconvolve(x, ir)[: len(x)]
    w /= np.max(np.abs(w)) + 1e-9
    return x * (1 - mezcla) + w * mezcla * np.max(np.abs(x))


def poner(pista: np.ndarray, sonido: np.ndarray, t: float, g: float = 1.0) -> None:
    i = seg(t)
    if i < 0:  # empieza antes del vídeo (apertura en frío): se recorta el principio
        sonido, i = sonido[-i:], 0
    if i >= len(pista):
        return
    j = min(len(pista), i + len(sonido))
    pista[i:j] += sonido[: j - i] * g


NOTA = {"D1": 36.71, "D2": 73.42, "A1": 55.0, "F2": 87.31, "A2": 110.0, "Bb1": 58.27, "Bb2": 116.54,
        "G1": 49.0, "G2": 98.0, "C3": 130.81, "D3": 146.83, "E3": 164.81, "F3": 174.61, "F#3": 185.0,
        "G3": 196.0, "A3": 220.0, "Bb3": 233.08, "C#3": 138.59, "D4": 293.66, "F4": 349.23, "A4": 440.0}


def pad(notas: list[str], dur: float, ataque: float = 1.2, brillo: float = 1400, tremolo: float = 0) -> np.ndarray:
    n = seg(dur)
    x = np.zeros(n)
    for nota in notas:
        for det in (-0.12, 0.0, 0.13):  # tres osciladores desafinados = cuerda sintética
            x += sierra(NOTA[nota] * 2 ** (det / 12), n)
    x = filtro(x, "lowpass", brillo, 2)
    t = np.arange(n) / SR
    e = np.minimum(1, t / ataque) * np.minimum(1, (dur - t) / 0.8).clip(0, 1)
    if tremolo:
        e *= 0.75 + 0.25 * np.sin(2 * np.pi * tremolo * t)
    return x / (np.max(np.abs(x)) + 1e-9) * e


def latido(f0: float = 85, f1: float = 42) -> np.ndarray:
    n = seg(0.45)
    t = np.arange(n) / SR
    fr = f1 + (f0 - f1) * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.003, 0.25)


def golpe() -> np.ndarray:  # explosión grave
    n = seg(2.2)
    t = np.arange(n) / SR
    fr = 28 + 70 * np.exp(-t * 9)
    cuerpo = np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.004, 1.2, 3)
    grano = filtro(ruido(n), "lowpass", 900) * env(n, 0.002, 0.5, 6)
    return cuerpo + 0.6 * grano


def remache() -> np.ndarray:  # chasquido metálico tipo disparo
    n = seg(0.35)
    click = filtro(ruido(n), "highpass", 1800) * env(n, 0.0005, 0.03, 8)
    t = np.arange(n) / SR
    anillo = sum(np.sin(2 * np.pi * f * t) * a for f, a in ((1180, 1), (2730, 0.6), (4310, 0.4), (6020, 0.25)))
    return click + 0.35 * anillo * env(n, 0.0005, 0.12, 7)


def rugido_liquido(dur: float) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    x = filtro(ruido(n, "marron"), "lowpass", 420) + 0.3 * filtro(ruido(n), "bandpass", [180, 900], 2)
    oleaje = 0.7 + 0.3 * np.sin(2 * np.pi * 0.6 * t) * np.sin(2 * np.pi * 0.17 * t + 1)
    e = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 2.5).clip(0, 1)
    return x / (np.max(np.abs(x)) + 1e-9) * oleaje * e


def chirrido_hierro(dur: float = 1.8) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    f = 95 + 25 * np.sin(2 * np.pi * 0.9 * t) + 12 * np.cumsum(rng.standard_normal(n)) / np.sqrt(SR) * 4
    x = np.zeros(n)
    fase = 2 * np.pi * np.cumsum(f) / SR
    for k in range(1, 30):
        x += np.sin(k * fase) / k
    x = filtro(x, "bandpass", [250, 2200], 2)
    return x / (np.max(np.abs(x)) + 1e-9) * env(n, 0.25, dur, 1.5)


def burbuja() -> np.ndarray:
    n = seg(0.12)
    t = np.arange(n) / SR
    f = 140 + 260 * (t / 0.12) ** 1.5
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.005, 0.06, 5)


def gota() -> np.ndarray:
    n = seg(0.25)
    t = np.arange(n) / SR
    f = 700 + 1300 * np.minimum(1, t / 0.03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.09, 6)


def zumbido(dur: float = 0.7) -> np.ndarray:  # whoosh de transición
    n = seg(dur)
    x = ruido(n)
    out = np.zeros(n)
    bloques = 24
    for b in range(bloques):
        i0, i1 = b * n // bloques, (b + 1) * n // bloques
        fc = 300 * (12 ** (b / (bloques - 1)))
        out[i0:i1] = filtro(x, "bandpass", [fc * 0.7, min(fc * 1.4, 20000)], 2)[i0:i1]
    t = np.linspace(0, 1, n)
    return out * np.sin(np.pi * t) ** 2


def papel(dur: float = 0.5) -> np.ndarray:
    n = seg(dur)
    x = filtro(ruido(n), "bandpass", [1500, 7000], 2)
    x *= (rng.random(n) > 0.985) * 3 + 0.25
    return x * env(n, 0.02, dur, 3)


def riser(dur: float) -> np.ndarray:
    """Tensión que sube: ruido con filtro que se abre + tono que asciende (bloque F)."""
    n = seg(dur)
    t = np.arange(n) / SR
    u = t / dur
    x = np.zeros(n)
    trozo = seg(0.05)
    r = ruido(n)
    for k in range(0, n, trozo):  # filtro paso banda que barre de 300 a 4000 Hz
        fc = 300 * (4000 / 300) ** u[k]
        x[k:k + trozo] = filtro(r[max(0, k - trozo):k + trozo], "bandpass", [fc * 0.7, fc * 1.3], 2)[-len(x[k:k + trozo]):]
    tono = np.sin(2 * np.pi * np.cumsum(110 * 2 ** (2 * u)) / SR)
    return (0.7 * x + 0.3 * tono) * u ** 2.2


def caida_subgrave(dur: float = 1.6) -> np.ndarray:
    """Golpe de sub-grave que cae de 60 a 30 Hz (rotura)."""
    n = seg(dur)
    t = np.arange(n) / SR
    f = 30 + 30 * np.exp(-3 * t / dur)
    return np.tanh(1.5 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(n, 0.004, dur, 3.5)


def campana() -> np.ndarray:
    n = seg(4)
    t = np.arange(n) / SR
    f0 = 587.33
    x = sum(np.sin(2 * np.pi * f0 * r * t) * a * np.exp(-t * (1.2 + r)) for r, a in
            ((1, 1), (2.0, 0.5), (2.76, 0.35), (5.4, 0.15)))
    return x * np.minimum(1, t / 0.003)


def ambiente_puerto(dur: float) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    viento = filtro(ruido(n), "lowpass", 600) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t))
    agua = filtro(ruido(n), "bandpass", [200, 1200], 2) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.45 * t) ** 8)
    x = viento + 0.5 * agua
    return x / (np.max(np.abs(x)) + 1e-9) * np.minimum(1, t / 1.5)


def main() -> None:
    lt = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    sal = Path(sys.argv[2])
    F = lt["frases"]
    I = [f["inicio"] for f in F]
    FIN = [f["fin"] for f in F]
    total = lt["duracion"] + 1.2  # igual que COLA en ShortMapa.tsx
    N = seg(total)
    rotura = I[7]  # la ola aparece en el mapa al empezar la frase 7
    # cortes explicativos (mismos instantes que ShortMapa.tsx)
    c = [(I[2] + FIN[2]) / 2 - 0.2] + [I[k] - 4 / 30 for k in (3, 4, 5, 6)]
    dur_corte = [c[1] - c[0], c[2] - c[1], c[3] - c[2], c[4] - c[3], rotura - c[4]]
    # cortes del desenlace: frío, bomba, juicio, normas (mismos instantes que ShortMapa.tsx)
    dsl = [I[8] - 4 / 30, I[9] - 4 / 30, I[10] - 4 / 30, I[11] - 4 / 30]
    dur_juicio, dur_firma = dsl[3] - dsl[2], I[12] - 2 / 30 - dsl[3]

    # ------------------------------------------------ música
    m = np.zeros(N)
    # dron grave de re durante todo el vídeo salvo el silencio previo a la rotura
    dron = pad(["D1", "D2"], total, ataque=2.5, brillo=300)
    dron[seg(rotura - 0.35): seg(rotura)] *= np.linspace(1, 0, seg(rotura) - seg(rotura - 0.35))
    m += 0.5 * dron
    # progresión menor hasta la rotura (Dm · Bb · Gm · A)
    acordes = [["D3", "F3", "A3"], ["Bb2", "D3", "F3"], ["G2", "Bb2", "D3"], ["A2", "C#3", "E3"]]
    t, k = 0.0, 0
    while t < rotura - 0.4:
        d = min(4.0, rotura - 0.4 - t)
        poner(m, 0.35 * pad(acordes[k % 4], d + 0.6, ataque=1.0), t)
        t += 4.0
        k += 1
    # latido que se acelera desde la fecha y se corta justo antes de los remaches
    primer_remache = c[4] + 26 / 30
    t = I[5]
    while t < primer_remache - 0.35:
        frac = (t - I[5]) / max(1, primer_remache - I[5])
        poner(m, 0.6 * latido(), t)
        t += 60 / (70 + 70 * frac)
    # tras la rotura: cuerdas en trémolo, tensas (Dm con 6ª menor)
    poner(m, 0.4 * pad(["D3", "F3", "Bb3"], FIN[7] - rotura + 1, ataque=0.4, brillo=1800, tremolo=7), rotura)
    poner(m, 0.3 * pad(["Bb1", "Bb2"], FIN[7] - rotura + 1, ataque=0.6, brillo=500), rotura)
    # melaza espesa y excusa: más contenido, oscuro
    poner(m, 0.3 * pad(["G2", "Bb2", "D3"], I[10] - I[8] + 0.8, ataque=1.0, brillo=900), I[8] - 0.3)
    # juicio: pulso grave regular (tictac del tiempo que pasa)
    t = I[10]
    while t < dsl[2] + dur_juicio * 0.72 - 0.2:
        poner(m, 0.35 * latido(70, 45), t)
        t += 0.5
    # nuevas normas y cierre: resolución en re mayor que crece
    poner(m, 0.3 * pad(["D3", "F#3", "A3"], I[12] - dsl[2] - dur_juicio * 0.72 + 0.6, ataque=0.8, brillo=1300),
          dsl[2] + dur_juicio * 0.72)
    poner(m, 0.4 * pad(["D3", "F3", "A3", "D4"], total - I[12] + 0.3, ataque=0.6, brillo=1400), I[12] - 0.3)  # re menor: cierre sombrío
    m = reverb(m, 2.8, 0.35)
    m[-seg(1.0):] *= np.linspace(1, 0, seg(1.0))

    # ------------------------------------------------ efectos
    e = np.zeros(N)
    # gancho (Gancho.tsx): sello a 0,07 s, «21» con la palabra, barrido de melaza al empezar la frase 1,
    # MELAZA al 60 % de esa escena, zoom EE. UU. al empezar la frase 2 y North End 1,2 s después
    t21 = I[0] + 0.6 * (I[1] - I[0])
    pal = Path(sys.argv[1]).with_name("palabras.json")
    if pal.exists():
        p0 = json.loads(pal.read_text(encoding="utf-8"))["frases"][0]["palabras"]
        t21 = next((p["ini"] for p in p0 if "veintiuna" in p["w"].lower()), t21)
    poner(e, 0.8 * golpe(), 0.07)                                  # sello BOSTON · 1919
    poner(e, 0.4 * rugido_liquido(I[1] + 0.3), 0.0)                # la ola que se acerca
    poner(e, 1.0 * golpe(), t21)                                   # «21»
    poner(e, 0.5 * remache(), t21)
    revela = I[1] - 0.1
    poner(e, 0.9 * rugido_liquido(1.4), revela - 0.25)             # barrido de melaza
    poner(e, 0.5 * zumbido(0.4), revela - 0.15)
    poner(e, 0.5 * remache(), revela + 0.6 * (I[2] - I[1]) * 0.6)  # tachón de AGUA
    poner(e, 0.8 * golpe(), revela + 0.6 * (I[2] - I[1]))          # MELAZA
    for k in range(3):
        poner(e, 0.3 * gota(), revela + 0.6 * (I[2] - I[1]) + 0.25 + k * 0.18)
    poner(e, 0.6 * zumbido(1.1), I[2] - 0.15)                      # zoom EE. UU.
    poner(e, 0.5 * papel(0.6), I[2] + 1.15)                        # North End
    poner(e, 0.12 * ambiente_puerto(total - I[2]), I[2])           # puerto de fondo
    for t0 in c:                                                   # cada hoja que entra
        poner(e, 0.45 * zumbido(0.5), t0 - 0.1)
        poner(e, 0.35 * papel(0.4), t0 + 0.05)
    # construcción: un remache por fila de chapa + golpe del sello «SIN PROBAR»
    for k in range(5):
        poner(e, 0.4 * remache(), c[1] + 2 / 30 + (k + 0.8) * dur_corte[1] * 0.55 / 5)
    poner(e, 0.7 * golpe(), c[1] + dur_corte[1] * 0.66 + 0.2)
    # fugas: gotas y pasada del rodillo
    t = c[2] + 0.3
    while t < c[2] + dur_corte[2] * 0.5:
        poner(e, 0.4 * gota(), t)
        t += 0.32 + rng.random() * 0.2
    poner(e, 0.35 * zumbido(dur_corte[2] * 0.38), c[2] + dur_corte[2] * 0.5)
    # calendario: hojas que pasan
    for k in range(14):
        poner(e, 0.18 * papel(0.12), c[3] + k * 1.7 / 30)
    # remaches que saltan como disparos + grieta
    for k in range(10):
        poner(e, (0.85 - 0.03 * k) * remache(), primer_remache + k * 4 / 30)
    poner(e, 0.5 * chirrido_hierro(0.8), c[4] + 70 / 30)
    silencio = max(FIN[6], rotura - 0.4)                           # silencio total antes de la rotura
    poner(e, 0.55 * riser(silencio - primer_remache), primer_remache)  # tensión durante los remaches
    poner(e, 1.0 * golpe(), rotura)                                # rotura
    poner(e, 0.9 * caida_subgrave(1.6), rotura)
    poner(e, 0.75 * rugido_liquido(FIN[7] - rotura + 2.5), rotura)  # ola de melaza
    poner(e, 0.45 * chirrido_hierro(1.9), FIN[7] - 1.9)            # el elevado se dobla
    t = I[8] + 0.3
    while t < FIN[8]:                                              # melaza espesa
        poner(e, 0.25 * burbuja(), t)
        t += 0.55 + rng.random() * 0.6
    for t0 in dsl:                                                   # hojas del desenlace
        poner(e, 0.45 * zumbido(0.5), t0 - 0.1)
        poner(e, 0.35 * papel(0.4), t0 + 0.05)
    n = seg(I[10] - dsl[1])                                          # mecha encendida
    poner(e, 0.18 * filtro(ruido(n), "bandpass", [2500, 7000]) * (0.6 + 0.4 * rng.random(n)), dsl[1] + 0.2)
    poner(e, 0.5 * zumbido(0.35), dsl[2] + 0.1)                      # tachón sobre la bomba
    poner(e, 0.9 * golpe(), dsl[2] + dur_juicio * 0.72)              # mazo + sello
    poner(e, 0.5 * remache(), dsl[2] + dur_juicio * 0.72)
    for k in range(8):                                             # lápiz trazando el plano
        poner(e, 0.12 * papel(0.25), dsl[3] + 0.2 + k * dur_firma * 0.45 / 8)
    poner(e, 0.25 * papel(dur_firma * 0.22), dsl[3] + dur_firma * 0.5)  # firma
    poner(e, 0.7 * golpe(), dsl[3] + dur_firma * 0.76 + 0.2)         # sello CÁLCULOS FIRMADOS
    # fotos de archivo: fogonazo de flash de magnesio (mismos instantes que ShortMapa.tsx)
    if pal.exists():
        fr = json.loads(pal.read_text(encoding="utf-8"))["frases"]
        def en(i: int, raiz: str) -> float | None:
            return next((p["ini"] - 2 / 30 for p in fr[i]["palabras"] if p["w"].lower().startswith(raiz)), None)
        for t in (en(7, "arras"), en(7, "vías"), en(8, "atrap")):
            if t is not None:
                n = seg(0.35)
                poner(e, 0.5 * filtro(ruido(n), "lowpass", 1800) * env(n, 0.004, 0.12), t)
                poner(e, 0.25 * remache(), t)
    # moraleja: vuelve el «21» del gancho (mismo golpe) y el sello SIN PROBAR en «probar»
    t_probar = I[12] + 0.55 * (FIN[12] - I[12])
    if pal.exists():
        t_probar = next((p["ini"] for p in fr[12]["palabras"] if p["w"].lower().startswith("probar")), t_probar)
    poner(e, 0.9 * golpe(), I[12] - 2 / 30)                        # «21 VIDAS»
    poner(e, 0.4 * remache(), I[12] - 2 / 30)
    poner(e, 0.8 * golpe(), t_probar + 4 / 30)                     # sello SIN PROBAR
    poner(e, 0.4 * remache(), t_probar + 4 / 30)
    poner(e, 0.55 * rugido_liquido(1.6), total - 0.8 - 0.4)        # ola final que enlaza con el gancho

    # reverb por escena: seca en los cortes (hojas de papel), amplia en el mapa (espacio abierto)
    mapa = np.zeros(N)
    for a, b in ((I[2], c[0]), (rotura, dsl[0])):
        mapa[seg(a):seg(b)] = 1.0
    mapa = np.convolve(mapa, np.ones(seg(0.25)) / seg(0.25), mode="same")  # transiciones suaves
    e = e * (1 - 0.35 * mapa) + reverb(e, 2.2, 1.0) * 0.35 * mapa
    # silencio total antes de la rotura (en música y efectos; la voz ya calla ahí)
    for x in (m, e):
        x[seg(silencio):seg(rotura)] = 0.0
        x[seg(silencio) - seg(0.03):seg(silencio)] *= np.linspace(1, 0, seg(0.03))

    sal.mkdir(parents=True, exist_ok=True)
    for nombre, x, ancho in (("musica.wav", m, 0.25), ("efectos.wav", e, 0.1)):
        x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
        # estéreo: pequeño desfase entre canales para dar amplitud
        d = int(0.012 * SR * ancho * 4)
        izq, der = x, np.concatenate([np.zeros(d), x[:-d]]) if d else x
        sf.write(sal / nombre, np.stack([izq, der], 1).astype(np.float32), SR)
    print("ok", round(total, 1), "s")


if __name__ == "__main__":
    main()
