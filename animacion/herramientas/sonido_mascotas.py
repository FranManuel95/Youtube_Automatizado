"""Música y efectos sintetizados para la plantilla de episodios con mascotas (sin licencias).

Uso: python sonido_mascotas.py EPISODIO SALIDA_DIR
Lee animacion/public/<EPISODIO>/{episodio.json, linea_tiempo.json} y coloca los efectos según lo que pasa en pantalla:
  whoosh en cada cambio de turno · boing al caer cada mascota y en saltos/sorpresas · golpe de tampón en los sellos
  pop en rótulos, contadores, tarjetas (y cada fila), carteles y bocadillos · papel en cada hoja del taco
  tic en cada tachón del mes · reloj que hace tic-tac · sub-grave en golpes de cámara ≥ 1.3 · «bip» opcional
  gags: empujón (zas + golpe sordo), golpeado (¡bonk!), estrellas (tintineo), gota (plic), cuadro (pop + papel),
  corte de cámara (latigazo corto), desplazamiento brusco (derrape)
Música: sintetizada por código y gratis (musica_sintetica.py: comedia, aventura, tension, misterio); se calla 0,5 s antes
del golpe más fuerte y baja en la noche. Sin «musica.secciones», la saca sola: estilo base, bandas = clímax, lento = tensión.
Campo opcional en episodio.json: "sonido": {"bips": ["2", "12"], "sin_musica": false,
  "musica": {"estilo": "aventura", "tempo": 116, "secciones": [{"t": "6", "estilo": "tension", "nivel": 0.5}]},
  "archivos": [{"t": "11+50", "src": "short-03/sonido/multitud.mp3", "vol": 0.5}],   # efectos externos (p. ej. ElevenLabs SFX)
  "sfx": [{"t": "12", "fx": "onda_expansiva", "vol": 0.8, "dur": 4}],                 # por nombre: lista en sonido_fx.py
  "musica_archivo": "short-03/sonido/musica.mp3", "musica_vol": 0.6}                 # pista externa en vez de la sintetizada
La música externa recibe las mismas automatizaciones (silencio antes del golpe más fuerte, baja en la noche, fundido final).
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).parent))
import sonido_short as S  # noqa: E402
import musica_sintetica as MS  # noqa: E402
import sonido_biblioteca as BIB  # noqa: E402
import sonido_vestuario as VEST  # noqa: E402
import sonido_cine as CINE  # noqa: E402
import sonido_fx as FXS  # noqa: E402

SR, seg, env, filtro, ruido, poner = S.SR, S.seg, S.env, S.filtro, S.ruido, S.poner
RAIZ = Path(__file__).resolve().parents[1]


def tono(fr: float, dur: float, a: float = 0.004, d: float = 0.2, arm: tuple = ((1, 1), (2, 0.3), (3, 0.12))) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * fr * k * t) * g for k, g in arm) * env(n, a, d, 5)


def barrido(f0: float, f1: float, dur: float, tau: float) -> np.ndarray:
    n = seg(dur)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t / tau)) / SR)


def pop() -> np.ndarray:
    return barrido(1200, 300, 0.12, 0.02) * env(seg(0.12), 0.001, 0.08, 6)


def boing() -> np.ndarray:
    n = seg(0.45)
    t = np.arange(n) / SR
    fr = 180 + 220 * (1 - np.exp(-t / 0.06)) + 25 * np.sin(2 * np.pi * 14 * t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.003, 0.35, 4)


def sello() -> np.ndarray:
    n = seg(0.35)
    grave = barrido(155, 45, 0.35, 0.08) * env(n, 0.001, 0.2, 5)
    clic = filtro(ruido(n), "bandpass", [1500, 6000], 2) * env(n, 0.0005, 0.03, 8)
    return np.tanh(1.6 * grave) + 0.5 * clic


def bonk() -> np.ndarray:
    n = seg(0.4)
    madera = barrido(900, 380, 0.4, 0.03) * env(n, 0.0005, 0.12, 7)
    return 0.7 * np.tanh(2 * madera) + 0.5 * boing()[:n] * 0.6


def tintineo() -> np.ndarray:
    out = np.zeros(seg(0.7))
    for k, fr in enumerate([2093, 2637, 3136, 2637, 3520]):
        poner(out, 0.25 * tono(fr, 0.2, a=0.001, d=0.15, arm=((1, 1), (3, 0.2))), k * 0.1)
    return out


def plic() -> np.ndarray:
    return 0.6 * barrido(600, 1800, 0.12, 0.03) * env(seg(0.12), 0.001, 0.07, 6)


def golpe_sordo() -> np.ndarray:
    n = seg(0.3)
    return np.tanh(2 * barrido(120, 50, 0.3, 0.05) * env(n, 0.001, 0.15, 5)) + 0.3 * filtro(ruido(n), "lowpass", 800) * env(n, 0.001, 0.05, 6)


def latigazo() -> np.ndarray:
    n = seg(0.16)
    return filtro(ruido(n), "bandpass", [2500, 9000], 2) * env(n, 0.002, 0.1, 4)


def bip() -> np.ndarray:
    return 0.5 * np.concatenate([tono(1320, 0.07, d=0.06, arm=((1, 1),)), np.zeros(seg(0.03)), tono(1760, 0.07, d=0.06, arm=((1, 1),))])


def fuera_borda(dur: float) -> np.ndarray:  # motor fuera borda: zumbido de dos tiempos con vaivén del oleaje
    n = seg(dur)
    t = np.arange(n) / SR
    fr = 62 + 4 * np.sin(2 * np.pi * 0.6 * t)
    x = filtro(np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)), "lowpass", 700)
    x = x + 0.3 * filtro(ruido(n, "marron"), "lowpass", 300)
    return x * (0.8 + 0.2 * np.sin(2 * np.pi * 9 * t)) * env(n, 0.3, dur, 1.2)


def retumbo(dur: float = 1.4) -> np.ndarray:  # temblor de tierra: ruido marrón muy grave con vaivén
    n = seg(dur)
    x = filtro(ruido(n, "marron"), "lowpass", 140, 4)
    t = np.arange(n) / SR
    x = x * (0.7 + 0.3 * np.sin(2 * np.pi * 7 * t)) * env(n, 0.08, dur * 0.8, 2)
    return x / (np.abs(x).max() + 1e-9)


def siseo(dur: float = 1.0) -> np.ndarray:  # ¡FSSSS! vapor/humo saliendo
    n = seg(dur)
    x = filtro(ruido(n), "bandpass", [2500, 7000], 2) * env(n, 0.05, dur * 0.9, 1.5)
    return x / (np.abs(x).max() + 1e-9)


def galope(dur: float = 3.0) -> np.ndarray:  # cascos al galope (grupos de 3 golpes secos)
    out = np.zeros(seg(dur))
    k = 0.0
    while k < dur - 0.1:
        for d in (0.0, 0.07, 0.15):
            poner(out, 0.8 * golpe_sordo()[: seg(0.12)], k + d)
        k += 0.36
    return out


def remaches(n_golpes: int = 6, dur: float = 0.9) -> np.ndarray:  # chapa tensa: «¡ping!» metálicos que saltan
    out = np.zeros(seg(dur))
    for k in range(n_golpes):
        fr = 1800 + 900 * np.sin(k * 2.3)
        poner(out, 0.5 * tono(fr, 0.18, a=0.0005, d=0.12, arm=((1, 1), (2.7, 0.4), (5.1, 0.2))), k * dur / n_golpes)
    return out


def reventon(dur: float = 1.6) -> np.ndarray:  # el tanque revienta: crujido de chapa + estallido grave
    n = seg(dur)
    cruj = filtro(ruido(n), "bandpass", [400, 3000], 2) * env(n, 0.002, 0.5, 3)
    grave = barrido(120, 35, dur, 0.25) * env(n, 0.002, dur * 0.8, 2)
    x = 0.6 * cruj + np.tanh(2 * grave)
    return x / (np.abs(x).max() + 1e-9)


def oleada(dur: float = 3.0) -> np.ndarray:  # masa espesa que avanza: rugido grave con chapoteos
    n = seg(dur)
    t = np.arange(n) / SR
    x = filtro(ruido(n, "marron"), "lowpass", 320, 4) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.3 * t)) * env(n, 0.25, dur * 0.7, 2)
    x = x / (np.abs(x).max() + 1e-9)
    for k in range(int(dur * 4)):
        poner(x, 0.25 * barrido(260, 90, 0.15, 0.04) * env(seg(0.15), 0.002, 0.1, 5), 0.1 + k * 0.25 + 0.05 * np.sin(k))
    return x


def chirrido(dur: float = 1.5) -> np.ndarray:  # viga de hierro que se dobla
    n = seg(dur)
    t = np.arange(n) / SR
    fr = 220 - 90 * t / dur + 12 * np.sin(2 * np.pi * 9 * t)
    x = np.sin(2 * np.pi * np.cumsum(fr) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(fr * 2.01) / SR)
    x = x * env(n, 0.05, dur * 0.8, 2) + 0.3 * filtro(ruido(n), "bandpass", [600, 2000], 2) * env(n, 0.01, 0.3, 4)
    return x / (np.abs(x).max() + 1e-9)


def trueno(dur: float = 2.2) -> np.ndarray:  # ¡KRAK! seco + retumbo largo que rueda (rayo cercano)
    n = seg(dur)
    t = np.arange(n) / SR
    crack = filtro(ruido(n), "highpass", 1200, 2) * env(n, 0.001, 0.12, 6)
    rodar = filtro(ruido(n, "marron"), "lowpass", 220, 4) * (0.6 + 0.4 * np.sin(2 * np.pi * 3.1 * t) ** 2) * env(n, 0.04, dur * 0.85, 1.6)
    rodar = rodar / (np.abs(rodar).max() + 1e-9)
    x = 0.9 * crack / (np.abs(crack).max() + 1e-9) + 0.8 * rodar + 0.7 * np.tanh(3 * barrido(90, 32, dur, 0.5))
    return x / (np.abs(x).max() + 1e-9)


def chisporroteo(dur: float = 1.2) -> np.ndarray:  # chispas eléctricas: clics aleatorios + zumbido de 120 Hz
    n = seg(dur)
    rng = np.random.default_rng(7)
    x = np.zeros(n)
    for k in rng.integers(0, n - seg(0.01), int(dur * 70)):
        x[k:k + seg(0.004)] += rng.uniform(0.3, 1.0) * rng.choice([-1, 1])
    x = filtro(x, "highpass", 900, 2) + 0.25 * np.sign(np.sin(2 * np.pi * 120 * np.arange(n) / SR)) * 0.3
    x = x * env(n, 0.005, dur * 0.8, 2)
    return x / (np.abs(x).max() + 1e-9)


def fuego(dur: float = 2.5) -> np.ndarray:  # llamas: soplo grave + crepitar
    n = seg(dur)
    x = filtro(ruido(n, "marron"), "lowpass", 500, 2) * env(n, 0.3, dur * 0.8, 2)
    x = x / (np.abs(x).max() + 1e-9) + 0.5 * chisporroteo(dur)
    return x / (np.abs(x).max() + 1e-9)


def chapuzon(dur: float = 1.1) -> np.ndarray:  # ¡CHOF! hipopótamo que sale del agua: golpe grave + agua que cae
    n = seg(dur)
    golpe = filtro(ruido(n, "marron"), "lowpass", 220, 4) * env(n, 0.005, 0.25, 4)
    agua = filtro(ruido(n), "bandpass", [600, 4500], 2) * env(n, 0.03, dur * 0.85, 2)
    t = np.arange(n) / SR
    gotas = sum(np.sin(2 * np.pi * (900 + 500 * k) * t) * np.exp(-((t - 0.25 - 0.11 * k) ** 2) / 0.0006) for k in range(5))
    x = golpe + 0.6 * agua + 0.25 * gotas
    return x / (np.abs(x).max() + 1e-9)


def rugido(dur: float = 0.9) -> np.ndarray:  # bostezo/rugido grave de hipopótamo: zumbido de 70-110 Hz con aspereza
    n = seg(dur)
    t = np.arange(n) / SR
    f0 = 110 - 40 * t / dur
    fase = 2 * np.pi * np.cumsum(f0) / SR
    x = sum(np.sin(k * fase) / k for k in range(1, 7)) * (0.75 + 0.25 * np.sin(2 * np.pi * 23 * t))
    x = x + 0.4 * filtro(ruido(n, "marron"), "lowpass", 400, 2)
    x = x * env(n, 0.06, dur * 0.7, 2)
    return x / (np.abs(x).max() + 1e-9)


def mordisco() -> np.ndarray:  # ¡ÑAM! de dibujos: «bom» grave y redondo al abrir + «clac» de dientes al cerrar
    n = seg(1.0)
    t = np.arange(n) / SR
    x = np.zeros(n)
    k = seg(0.16)  # abre: tono que cae 210→120 Hz, sin aspereza
    tt = t[:k]
    x[:k] += np.sin(2 * np.pi * np.cumsum(120 + 90 * np.exp(-tt / 0.05)) / SR) * env(k, 0.008, 0.12, 3)
    c0, kc = seg(0.74), seg(0.06)  # cierra (la boca se cierra hacia el fotograma 22-30): golpe seco de madera
    clac = filtro(ruido(kc), "bandpass", [900, 2600], 2) * env(kc, 0.001, 0.035, 6)
    clac += 0.6 * np.sin(2 * np.pi * 420 * t[:kc]) * env(kc, 0.001, 0.04, 6)
    x[c0:c0 + kc] += 0.8 * clac
    return x / (np.abs(x).max() + 1e-9)


def ronzal(dur: float = 0.9) -> np.ndarray:  # bisagras de una verja que se abre de golpe
    n = seg(dur)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * (700 + 500 * np.sin(2 * np.pi * 3 * t)) * t) * env(n, 0.02, dur * 0.6, 2)
    return x / (np.abs(x).max() + 1e-9)


def portal(dur: float = 1.3) -> np.ndarray:  # remolino del portal: barrido que sube con trémolo + aire
    n = seg(dur)
    t = np.arange(n) / SR
    x = barrido(180, 1400, dur, dur * 0.6) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * t))
    x = x + 0.5 * filtro(ruido(n), "bandpass", [300, 3000], 2)
    x = x * env(n, 0.15, dur * 0.7, 2)
    return x / (np.abs(x).max() + 1e-9)


def timbre() -> np.ndarray:  # ¡ding-dong! de puerta
    return np.concatenate([tono(988, 0.45, d=0.4, arm=((1, 1), (2, 0.2))), tono(784, 0.7, d=0.6, arm=((1, 1), (2, 0.2)))]) * 0.8


def corcho() -> np.ndarray:  # ¡POP! de cava
    n = seg(0.25)
    x = barrido(900, 300, 0.25, 0.03) * env(n, 0.001, 0.08, 5) + 0.5 * filtro(ruido(n), "highpass", 2000, 2) * env(n, 0.001, 0.03, 6)
    return x / (np.abs(x).max() + 1e-9)


def apagon(dur: float = 1.2) -> np.ndarray:  # ¡se va la luz!: clac de interruptor + zumbido eléctrico que cae
    n = seg(dur)
    t = np.arange(n) / SR
    fr = 120 * np.exp(-t * 2.2) + 25
    z = np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.002, 0.6 * dur, 2)
    clac = filtro(ruido(seg(0.06)), "highpass", 1500, 2) * env(seg(0.06), 0.001, 0.02, 6)
    x = 0.8 * z
    x[: len(clac)] += clac
    return x / (np.abs(x).max() + 1e-9)


# --- biblioteca de gags (src/short/gags.tsx): un sonido propio por gag ---
def silbato(f0: float, f1: float, dur: float) -> np.ndarray:  # silbido de dibujos que sube o baja (glissando)
    n = seg(dur)
    t = np.arange(n) / SR
    fr = f0 + (f1 - f0) * t / dur + 18 * np.sin(2 * np.pi * 6 * t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.01, dur * 0.9, 1.5)


def muelle_boing(dur: float = 0.8) -> np.ndarray:  # «boiiing» largo de muelle (vibrato que se apaga)
    n = seg(dur)
    t = np.arange(n) / SR
    fr = 260 + 120 * np.sin(2 * np.pi * 9 * t) * np.exp(-t / 0.35)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.002, dur * 0.85, 2.5)


def clang(dur: float = 1.0) -> np.ndarray:  # chapa/casco metálico: parciales inarmónicos
    return 0.8 * tono(520, dur, a=0.0005, d=dur * 0.8, arm=((1, 1), (2.41, 0.6), (3.93, 0.4), (5.6, 0.25)))


def crujido_hielo(dur: float = 0.6) -> np.ndarray:  # hielo que se forma: chasquidos agudos densos
    n = seg(dur)
    rng = np.random.default_rng(3)
    x = np.zeros(n)
    for k in rng.integers(0, n - seg(0.01), 60):
        x[k:k + seg(0.003)] += rng.uniform(0.3, 1.0)
    return filtro(x, "highpass", 2500, 2) * env(n, 0.005, dur * 0.8, 1.5)


def pedorreta(dur: float = 1.2) -> np.ndarray:  # globo que se deshincha: zumbido con pulso que baja
    n = seg(dur)
    t = np.arange(n) / SR
    fr = 160 - 80 * t / dur + 30 * np.sin(2 * np.pi * 11 * t)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)) * 0.6
    x = filtro(x, "lowpass", 1800, 2) * env(n, 0.02, dur * 0.85, 1.2)
    return x / (np.abs(x).max() + 1e-9)


def estiramiento(dur: float = 0.9) -> np.ndarray:  # goma que se estira: chirrido que sube
    n = seg(dur)
    t = np.arange(n) / SR
    fr = 140 + 500 * (t / dur) ** 1.5
    x = np.sin(2 * np.pi * np.cumsum(fr) / SR) * (0.7 + 0.3 * np.sin(2 * np.pi * 35 * t)) * env(n, 0.05, dur * 0.8, 1.3)
    return x


def fantasma(dur: float = 1.4) -> np.ndarray:  # «uuuuh» etéreo con vibrato que sube
    n = seg(dur)
    t = np.arange(n) / SR
    fr = 330 + 260 * t / dur + 14 * np.sin(2 * np.pi * 5.5 * t)
    fase = 2 * np.pi * np.cumsum(fr) / SR
    return (np.sin(fase) + 0.3 * np.sin(2 * fase) + 0.15 * np.sin(3.01 * fase)) * env(n, 0.25, dur * 0.6, 1.5) * 0.6


def castaneteo(dur: float = 1.2) -> np.ndarray:  # dientes que castañetean (escondido, con miedo)
    out = np.zeros(seg(dur))
    for k in range(int(dur / 0.07)):
        poner(out, 0.4 * filtro(ruido(seg(0.025)), "bandpass", [1800, 5000], 2) * env(seg(0.025), 0.0005, 0.015, 6), k * 0.07)
    return out


def glitch(dur: float = 1.2) -> np.ndarray:  # error digital: ráfagas cuadradas con saltos de tono + pitidos que bajan
    n = seg(dur)
    rng = np.random.default_rng(11)
    t = np.arange(n) / SR
    fr = np.repeat(rng.choice([220, 440, 880, 1760, 3520], int(dur * 25) + 1), seg(0.04))[:n]
    x = np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)) * (rng.random(int(dur * 25) + 1).repeat(seg(0.04))[:n] > 0.35)
    x = 0.35 * x * env(n, 0.002, dur * 0.7, 1.2)
    for k, f in enumerate([880, 660, 440]):
        poner(x, 0.3 * tono(f, 0.12, d=0.1, arm=((1, 1),)), dur * 0.55 + k * 0.14)
    return x


def sonido_gag(gag: str, dur: float) -> list[tuple[np.ndarray, float]]:
    """Lista de (sonido, retraso en s) para un gag de la biblioteca."""
    if gag in BIB.GAGS:
        return BIB.sonido_gag(gag, dur, sys.modules[__name__])
    if gag == "tortita":
        return [(golpe_sordo(), 0), (0.9 * muelle_boing(0.8), dur - 0.55)]
    if gag == "carbonizado":
        return [(0.6 * chisporroteo(0.5), 0), (0.5 * siseo(1.5), 0.15), (0.4 * golpe_sordo()[: seg(0.12)], 0.9)]
    if gag == "congelado":
        return [(0.7 * crujido_hielo(0.6), 0), (0.5 * tintineo(), 0.25), (0.6 * crujido_hielo(0.4), dur - 0.33), (0.5 * tintineo(), dur - 0.3)]
    if gag == "chicle":
        return [(0.7 * estiramiento(dur * 0.62), 0), (0.6 * pop(), dur * 0.62), (0.8 * golpe_sordo(), dur * 0.62 + 0.15)]
    if gag == "disparado":
        vuelo = dur - 22 / 30 - 5 / 30
        return [(0.6 * latigazo(), 0.1), (0.5 * silbato(500, 1600, vuelo / 2), 0.17), (0.5 * silbato(1600, 400, vuelo / 2), 0.17 + vuelo / 2),
                (golpe_sordo(), 0.17 + vuelo), (0.5 * bonk(), 0.2 + vuelo)]
    if gag == "flan":
        n = seg(min(dur, 1.2))
        tt = np.arange(n) / SR
        return [(0.6 * np.sin(2 * np.pi * np.cumsum(200 + 60 * np.sin(2 * np.pi * 8 * tt)) / SR) * env(n, 0.01, len(tt) / SR * 0.8, 2), 0)]
    if gag == "globo":
        return [(0.7 * pedorreta(dur * 0.7), 0), (0.5 * barrido(300, 900, 0.4, 0.2) * env(seg(0.4), 0.01, 0.3, 2), dur * 0.7), (0.4 * pop(), dur * 0.82)]
    if gag == "alma":
        return [(0.6 * fantasma(dur * 0.7), 0.05), (0.5 * latigazo(), dur - 0.33), (0.4 * pop(), dur - 0.3)]
    if gag == "sin_casco":
        return [(0.6 * pop(), 0), (0.5 * clang(0.5), 0.6), (0.35 * clang(0.4), 0.85), (0.2 * clang(0.3), 1.05), (0.4 * latigazo(), dur - 0.3)]
    if gag == "incrustado":
        return [(0.5 * latigazo(), 0), (golpe_sordo(), 0.05), (0.7 * muelle_boing(0.7), 0.08)]
    if gag == "mandibula":
        return [(0.6 * silbato(900, 250, 0.2), 0), (0.8 * golpe_sordo(), 0.18), (0.4 * S.papel(0.35), 0.25), (0.4 * silbato(300, 1200, 0.15), dur - 0.22)]
    if gag == "escondido":
        return [(0.5 * barrido(400, 1400, 0.18, 0.05) * env(seg(0.18), 0.002, 0.15, 3), 0), (0.7 * castaneteo(max(0.3, dur - 0.6)), 0.25),
                (0.5 * pop(), dur - 0.25)]
    if gag == "abollado":
        return [(0.6 * clang(1.0), 0), (0.6 * golpe_sordo(), 0)]
    if gag == "hundido":
        return [(0.6 * silbato(1200, 200, 0.9), 0), (0.35 * golpe_sordo(), 0.95), (0.6 * muelle_boing(0.6), dur - 0.45)]
    if gag == "vuela_paraguas":
        sube = dur - 18 / 30
        return [(0.5 * siseo(sube), 0), (0.5 * pop(), 0.03), (0.5 * latigazo(), sube - 0.07), (golpe_sordo(), sube + 0.3)]
    if gag == "enredado":
        return [(0.45 * tono(110 + 40 * k, 0.4, d=0.35, arm=((1, 1), (2, 0.5), (3, 0.3))), 0.08 * k) for k in range(4)] + [(0.3 * plic(), 0.5)]
    if gag == "pegado":
        return [(golpe_sordo(), 0), (0.5 * S.papel(0.3), 0.02), (0.5 * estiramiento(0.4)[::-1], dur - 0.47), (0.4 * pop(), dur - 0.15)]
    if gag == "error404":
        return [(0.8 * glitch(min(1.4, dur)), 0)]
    if gag == "antena_chispas":
        return [(0.7 * chisporroteo(dur * 0.9), 0), (0.4 * latigazo(), 0)]
    if gag == "erizada":
        return [(0.6 * barrido(300, 2400, 0.25, 0.08) * env(seg(0.25), 0.002, 0.2, 2), 0), (0.4 * siseo(0.35), 0.02)]
    if gag == "ojos_tapados":
        return [(0.5 * barrido(500, 180, 0.2, 0.05) * env(seg(0.2), 0.002, 0.15, 3), 0.05), (0.3 * plic(), dur * 0.45)]
    return [(0.5 * pop(), 0)]

# duración por defecto (fotogramas) de cada gag: igual que DUR_GAG en src/short/gags.tsx
DUR_GAG = {"tortita": 34, "carbonizado": 70, "congelado": 70, "chicle": 50, "disparado": 56, "flan": 40, "globo": 56, "alma": 54,
           "sin_casco": 64, "incrustado": 90, "mandibula": 40, "escondido": 60, "abollado": 60, "hundido": 70, "vuela_paraguas": 80,
           "enredado": 70, "pegado": 56, "error404": 46, "antena_chispas": 40, "erizada": 40, "ojos_tapados": 54, **BIB.GAGS}


def leer_audio(ruta: Path) -> np.ndarray:
    """Cualquier formato → mono float a SR (con ffmpeg)."""
    import subprocess
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ruta), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(pcm, dtype=np.float32).astype(np.float64)


def automatizar(m: np.ndarray, dur: float, silencio: float | None, noches: list[tuple[float, float]]) -> np.ndarray:
    n = seg(dur)
    m = np.pad(m, (0, max(0, n - len(m))))[:n]
    tt = np.arange(n) / SR
    g = np.minimum(1, tt / 0.3) * np.clip((dur - tt) / 0.8, 0, 1)
    if silencio is not None:
        g = g * np.clip(np.abs(tt - (silencio - 0.25)) / 0.25, 0, 1) ** 0.5
    for a, b in noches:
        g = np.where((tt > a) & (tt < b), g * 0.35, g)
    return m * g


def main() -> None:
    ep, salida = sys.argv[1], Path(sys.argv[2])
    pub = RAIZ / "public" / ep
    datos = json.loads((pub / "episodio.json").read_text())
    tl = json.loads((pub / "linea_tiempo.json").read_text())

    def T(m: str) -> float:  # misma sintaxis que tipos.ts → segundos
        r = re.match(r"^\s*(\d+)\s*(>)?\s*([+-]\s*\d+)?\s*$", str(m))
        if not r:
            raise ValueError(f"Marca no válida: {m}")
        if int(r.group(1)) == 0:  # "0" = inicio del vídeo
            return (int(r.group(3).replace(" ", "")) if r.group(3) else 0) / 30
        l = tl[int(r.group(1)) - 1]
        base = round((l["fin"] if r.group(2) else l["ini"]) * 30)
        return (base + (int(r.group(3).replace(" ", "")) if r.group(3) else 0)) / 30

    dur = tl[-1]["fin"] + datos.get("cola", 15) / 30 + 0.5
    efx = np.zeros(seg(dur))
    for l in tl[1:]:
        poner(efx, 0.35 * S.zumbido(0.35), max(0, l["ini"] - 0.2))
    # mascotas: caída al aparecer + saltos
    primeras = {}
    for l in tl:
        primeras.setdefault(l["quien"], l["ini"] - 8 / 30)
    # los planos 3D o pintados tapan a las mascotas del estudio desde su primera marca: sin nadie en pantalla, no suena la caída
    tapan = [T(x["t"]) for x in datos.get("planos3d", []) + datos.get("pintados", [])]
    for q, p in datos["reparto"].items():
        cae = (T(p["aparece"]) if p.get("aparece") else primeras.get(q, 0)) + 10 / 30
        if not tapan or cae < min(tapan):
            poner(efx, 0.8 * boing(), cae)
    for acc in datos.get("acciones", {}).values():
        for a in acc:
            if a["accion"] in ("sorpresa", "salta"):
                poner(efx, 0.5 * boing(), T(a["t"]) + 4 / 30)
            elif a["accion"] == "empuja":
                poner(efx, 0.4 * S.zumbido(0.3), T(a["t"]))
                poner(efx, 0.7 * golpe_sordo(), T(a["t"]) + 4 / 30)
            elif a["accion"] == "golpeado":
                poner(efx, 0.8 * bonk(), T(a["t"]))
    for p in datos["reparto"].values():
        for m in p.get("movimientos", []):
            if m.get("brusco"):
                poner(efx, 0.3 * filtro(ruido(seg(0.35)), "bandpass", [300, 2500], 2) * env(seg(0.35), 0.01, 0.25, 3), T(m["t"]))
    BIB.sonidos_biblioteca(datos, T, efx, sys.modules[__name__])  # movimiento, interacciones, elementos genéricos
    VEST.sonidos_vestuario(datos, T, efx)  # cremallera, clic de linterna, pantallas de Bit, alarma (solo si hay claves de vestuario)
    for pl in datos.get("planos", []):
        if pl.get("corte") and T(pl["t"]) > 0.1:
            poner(efx, 0.25 * latigazo(), T(pl["t"]) - 0.03)
    # elementos
    for e in datos["elementos"]:
        t0 = T(e["desde"])
        tipo = e["tipo"]
        if tipo == "sello":
            poner(efx, 0.9 * sello(), t0)
        elif tipo in ("rotulo", "contador", "cartel", "bocadillo", "mes", "reloj"):
            poner(efx, 0.4 * pop(), t0)
        elif tipo == "cuadro":
            poner(efx, 0.4 * pop(), t0)
            poner(efx, 0.6 * S.papel(0.35), t0 + 0.05)
        elif tipo == "gag":
            d_gag = (T(e["hasta"]) - t0) if e.get("hasta") else DUR_GAG.get(e["gag"], 45) / 30
            for son_g, ret in sonido_gag(e["gag"], d_gag):
                poner(efx, son_g, t0 + ret)
        elif tipo == "efecto":
            if e["efecto"] == "estrellas":
                poner(efx, 0.6 * tintineo(), t0)
            elif e["efecto"] == "gota":
                poner(efx, 0.5 * plic(), t0)
            elif e["efecto"] in ("signo", "vena"):
                poner(efx, 0.3 * pop(), t0)
        elif tipo == "tarjeta":
            for t in [t0] + [T(r["t"]) for r in e["filas"]]:
                poner(efx, 0.4 * pop(), t)
        elif tipo == "taco":
            for h in e["hojas"][1:]:
                poner(efx, 0.8 * S.papel(0.4), T(h["t"]))
            if "rafaga" in e:
                r = e["rafaga"]
                n = r["a"] - r["de"] + (2 if r.get("final") else 1)
                for k in range(n):
                    poner(efx, 0.55 * S.papel(0.18), T(r["t"]) + k * r.get("cada", 4) / 30)
        elif tipo == "volcan":
            for fz in e.get("fases", []):
                poner(efx, 0.7 * retumbo(1.2 + 0.3 * fz.get("fase", 0)), T(fz["t"]))
        elif tipo == "tanque":
            for fz in e.get("fases", []):
                if 1.5 <= fz.get("fase", 0) < 2.5:
                    poner(efx, 0.5 * remaches(7, 0.9), T(fz["t"]))
                elif fz.get("fase", 0) >= 2.5:
                    poner(efx, 0.9 * reventon(), T(fz["t"]))
        elif tipo == "ola":
            d_ola = e.get("dur", 60) / 30 + 0.8
            poner(efx, min(0.8, 0.25 + e.get("alto", 420) / 900) * oleada(d_ola), t0)
        elif tipo == "elevado" and e.get("dobla"):
            poner(efx, 0.6 * chirrido(), T(e["dobla"]))
        elif tipo == "bomba":
            poner(efx, 0.35 * siseo(min(2.5, (T(e["tacha"]) - t0) if e.get("tacha") else 1.5)), t0)
        elif tipo == "termometro":
            poner(efx, 0.3 * barrido(1400, 500, 1.0, 0.4) * env(seg(1.0), 0.01, 0.8, 2), t0 + 0.2)
        elif tipo == "particulas" and e.get("clase") == "melaza":
            for k in range(e.get("n", 6)):
                poner(efx, 0.45 * plic(), t0 + 0.47 + 0.12 * k)
        elif tipo == "jinete":
            poner(efx, 0.45 * galope(e.get("dur", 90) / 30), t0)
        elif tipo == "onomatopeya" and e["texto"].upper().startswith("¡FS"):
            poner(efx, 0.5 * siseo(1.2), t0)
        # piezas de volcan2.tsx (Short 05 v2)
        elif tipo == "cifra":
            poner(efx, 0.8 * golpe_sordo(), t0)
            poner(efx, 0.6 * sello(), t0 + 0.08)
        elif tipo == "lava":
            poner(efx, 0.7 * oleada(e.get("dur", 60) / 30 + 1.5), t0)
        elif tipo == "tapon":
            td = T(e["despega"])
            poner(efx, 0.3 * siseo(max(0.3, td - t0)), t0)
            poner(efx, 0.8 * pop(), td)
            poner(efx, 0.6 * siseo(1.0), td)
        elif tipo == "cae" and e["objeto"] == "piedra":
            poner(efx, 0.5 * latigazo(), T(e["impacto"]) - 0.35)
        # piezas de rayo.tsx (Short 07)
        elif tipo == "rayo":
            for m in e["impactos"]:
                poner(efx, e.get("vol", 0.85) * trueno(), T(m))
        elif tipo == "chamusca":
            poner(efx, 0.45 * chisporroteo(1.4), t0)
            poner(efx, 0.3 * siseo(1.2), t0 + 0.3)
        elif tipo == "torre_vigia" and e.get("fuego"):
            poner(efx, 0.5 * fuego(2.5), T(e["fuego"]))
        elif tipo == "vineta":
            poner(efx, 0.4 * pop(), t0)
            poner(efx, 0.45 * trueno(0.9), T(e["impacto"]) if e.get("impacto") else t0 + 0.2)
        elif tipo == "hipopotamo":
            if e.get("salpica"):
                poner(efx, 0.8 * chapuzon(), T(e["salpica"]))
            for m in e.get("boca", []):
                poner(efx, 0.45 * mordisco(), T(m))
            if e.get("corre"):
                fin = T(e["hasta"]) if e.get("hasta") else t0 + 2.5
                poner(efx, 0.35 * galope(max(0.5, fin - t0)), t0)
        elif tipo == "manada":
            for k in range(min(e["n"], 24)):
                poner(efx, 0.22 * plic(), t0 + (e.get("dur", 40) * k / max(1, e["n"])) / 30)
        elif tipo == "verja" and e.get("abre"):
            poner(efx, 0.45 * ronzal(), T(e["abre"]))
            poner(efx, 0.6 * golpe_sordo(), T(e["abre"]) + 0.2)
        elif tipo == "portal":
            poner(efx, 0.35 * portal(), T(e["absorbe"]) - 0.6 if e.get("absorbe") else t0)
        elif tipo == "casa":
            for m in e.get("abre", []):
                poner(efx, 0.3 * ronzal(0.5), T(m))
            if e.get("enciende"):
                poner(efx, 0.4 * pop(), T(e["enciende"]))
            if e.get("marca"):
                poner(efx, 0.5 * (tintineo() if e["marca"]["tipo"] == "si" else bonk()), T(e["marca"]["t"]))
        elif tipo == "decimo":
            poner(efx, 0.35 * pop(), t0)
        elif tipo == "casitas":
            for k in range(e["n"]):
                poner(efx, (0.35 if e.get("falta") == k else 0.12) * (bonk() if e.get("falta") == k else plic()), t0 + (e.get("dur", 60) * k / e["n"]) / 30)
        elif tipo == "niebla":
            poner(efx, 0.35 * siseo(2.0), t0)
        elif tipo == "ventana" and e.get("abre"):
            poner(efx, 0.5 * latigazo(), T(e["abre"]))
            poner(efx, 0.3 * portal(), T(e["abre"]) + 0.05)
        elif tipo == "onomatopeya" and e["texto"].upper().startswith("¡DING"):
            poner(efx, 0.5 * timbre(), t0)
        elif tipo == "onomatopeya" and e["texto"].upper().startswith("¡POP"):
            poner(efx, 0.6 * corcho(), t0)
        elif tipo == "oscuridad":
            poner(efx, 0.55 * apagon(), t0)
            if e.get("vuelve"):
                poner(efx, 0.3 * barrido(200, 900, 0.5, 0.2), T(e["vuelve"]))
        elif tipo == "semaforo" and e.get("apaga"):
            poner(efx, 0.25 * bonk(), T(e["apaga"]))
        elif tipo == "centrales":
            n = e.get("n", 5)
            for k in range(n):
                tk = t0 + (e.get("dur", 60) * k / n) / 30
                poner(efx, 0.25 * chisporroteo(0.3), tk)
                poner(efx, 0.3 * bonk(), tk + 0.05)
        elif tipo == "ventanas":
            n = e.get("filas", 6) * e.get("cols", 5)
            for k in range(0, n, 2):
                poner(efx, 0.08 * plic(), t0 + (8 + e.get("dur", 70) * k / n) / 30)
        elif tipo == "radio":
            poner(efx, 0.15 * chisporroteo(0.8), t0)
        elif tipo == "avalancha":
            poner(efx, 0.5 * oleada(1.0), t0)
            poner(efx, 0.6 * golpe_sordo(), t0 + e.get("dur", 16) / 30)
        elif tipo == "bola":
            poner(efx, 0.3 * latigazo(), t0)
            poner(efx, 0.45 * golpe_sordo(), t0 + e.get("dur", 16) / 30)
        elif tipo == "esquiador":
            poner(efx, 0.18 * siseo(e.get("dur", 70) / 30), t0)
        elif tipo == "bola_fuego":
            poner(efx, 0.3 * siseo(e.get("dur", 40) / 30), t0)
            if e.get("estalla"):
                poner(efx, 0.7 * trueno(), t0 + e.get("dur", 40) / 30)
        elif tipo == "cristales":
            poner(efx, 0.5 * golpe_sordo(), t0)
            for k in range(5):
                poner(efx, 0.25 * tintineo(), t0 + 0.03 + k * 0.05)
        elif tipo == "iglesia" and e.get("emerge"):
            poner(efx, 0.5 * retumbo(1.0), T(e["emerge"]))
            poner(efx, 0.5 * chapuzon(), T(e["emerge"]) + 0.05)
        elif tipo == "agua":
            poner(efx, 0.35 * oleada(min(3.0, e.get("dur", 60) / 30)), t0)
        elif tipo == "pez":
            poner(efx, 0.15 * plic(), t0 + 0.4)
        elif tipo == "grieta":  # Short 15: el suelo se parte
            poner(efx, 0.8 * retumbo(2.6), T(e["abre"]))
            poner(efx, 0.5 * chirrido(0.8), T(e["abre"]) + 0.1)
        elif tipo == "farola" and e.get("balancea"):
            poner(efx, 0.7 * retumbo(3.0), T(e["balancea"]))
        elif tipo == "planeta":  # ¡dooong! campana grave
            poner(efx, 0.5 * tono(110, 2.2, a=0.002, d=1.2, arm=((1, 1), (2.76, 0.5), (5.4, 0.25))), t0 + 0.15)
        elif tipo == "mapa_pacifico":
            poner(efx, 0.45 * oleada(min(3.5, e.get("dur", 70) / 30)), T(e["ola"]))
            for k in ("hawai", "japon"):
                if e.get(k):
                    poner(efx, 0.35 * sello(), T(e[k]))
        elif tipo == "derrumbe":
            poner(efx, 0.8 * reventon(), T(e["cae"]))
            poner(efx, 0.4 * oleada(2.0), T(e["vacia"]))
        # piezas de skylab.tsx (Short 16)
        elif tipo == "chatarra" and not e.get("quieta"):
            d = e.get("dur", 14) / 30
            poner(efx, 0.3 * barrido(1800, 420, max(0.3, d), d), t0)
            poner(efx, 0.7 * golpe_sordo(), t0 + d)
            poner(efx, 0.35 * bonk(), t0 + d + 0.02)
            if e.get("humo", True):
                poner(efx, 0.2 * siseo(1.2), t0 + d + 0.15)
        elif tipo == "estacion":
            if e.get("arde"):
                poner(efx, 0.3 * siseo(min(4.0, e.get("dur", 120) / 30)), t0)
            if e.get("rompe"):
                poner(efx, 0.7 * trueno(1.6), T(e["rompe"]))
        elif tipo == "lluvia":
            n = e.get("n", 9)
            for k in range(n):
                poner(efx, 0.3 * golpe_sordo(), t0 + (e.get("dur", 90) * k / n + 18) / 30)
        elif tipo == "multa":
            poner(efx, 0.35 * pop(), t0)
            if e.get("pagado"):
                poner(efx, 0.5 * golpe_sordo(), T(e["pagado"]))
                poner(efx, 0.45 * timbre(), T(e["pagado"]) + 0.1)
        elif tipo == "paraguas" and e.get("gira"):
            poner(efx, 0.4 * latigazo(), T(e["gira"]))
        elif tipo == "canguro":
            poner(efx, 0.2 * galope(e.get("dur", 70) / 30), t0)
        # recursos.tsx (reutilizables)
        elif tipo == "vuela":
            d = e.get("dur", 22) / 30
            poner(efx, 0.3 * latigazo(), t0)
            g = e.get("golpe")
            if g == "glup":
                poner(efx, 0.55 * silbato(500, 160, 0.35), t0 + d - 0.05)
                poner(efx, 0.5 * golpe_sordo(), t0 + d + 0.25)
            elif g == "clang":
                poner(efx, 0.5 * clang(0.8), t0 + d)
            elif g == "pop":
                poner(efx, 0.4 * pop(), t0 + d)
            elif g == "chof":
                poner(efx, 0.6 * chapuzon(0.8), t0 + d)
            elif g == "plaf":
                poner(efx, 0.6 * golpe_sordo(), t0 + d)
                poner(efx, 0.25 * siseo(0.3), t0 + d)
        elif tipo == "bombo":
            fin = T(e["hasta"]) if e.get("hasta") else t0 + 3
            k = 0
            while t0 + 0.2 + k * 0.13 < min(fin, t0 + 6):
                poner(efx, 0.08 * tintineo(), t0 + 0.2 + k * 0.13)
                k += 1
            if e.get("suelta"):
                poner(efx, 0.45 * pop(), T(e["suelta"]))
                poner(efx, 0.35 * boing(), T(e["suelta"]) + 0.6)
        elif tipo == "billetes":
            for k in range(10):
                poner(efx, 0.1 * tintineo(), t0 + 0.15 + k * 0.17)
            poner(efx, 0.18 * barrido(2400, 900, 1.6, 0.8), t0)
        elif tipo == "cava" and e.get("descorcha"):
            poner(efx, 0.6 * corcho(), T(e["descorcha"]))
            poner(efx, 0.3 * siseo(1.2), T(e["descorcha"]) + 0.05)
        elif tipo == "ovejas":
            for k in range(e.get("n", 5)):
                poner(efx, 0.25 * boing(), t0 + (k * e.get("cada", 22) + 12) / 30)
        elif tipo == "enchufe" and e.get("chispa"):
            poner(efx, 0.6 * chisporroteo(0.8), T(e["chispa"]))
            poner(efx, 0.3 * siseo(1.0), T(e["chispa"]) + 0.3)
        elif tipo == "linterna":
            poner(efx, 0.35 * pop(), t0)
        elif tipo == "muneco_nieve" and e.get("cae"):
            poner(efx, 0.5 * golpe_sordo(), T(e["cae"]) + 0.5)
            poner(efx, 0.25 * plic(), T(e["cae"]) + 0.6)
        elif tipo == "atasco":
            fin = T(e["hasta"]) if e.get("hasta") else t0 + 3
            k = 0
            while t0 + 0.3 + k * 0.55 < fin:
                poner(efx, 0.18 * tono(440 + 60 * (k % 3), 0.28, a=0.005, d=0.2, arm=((1, 1), (2, 0.5), (3, 0.3))), t0 + 0.3 + k * 0.55)
                k += 1
        elif tipo == "destello":
            poner(efx, 0.35 * barrido(1800, 300, 0.5, 0.25), t0)
        elif tipo == "estela_humo":
            poner(efx, 0.15 * siseo(min(2.0, e.get("dur", 30) / 30 + 0.5)), t0)
        elif tipo == "onda":
            poner(efx, 0.75 * trueno(1.8), t0)
            poner(efx, 0.5 * retumbo(1.2), t0 + 0.05)
        elif tipo == "fachada" and e.get("rompe"):
            for k in range(6):
                poner(efx, 0.2 * tintineo(), T(e["rompe"]) + k * 0.04)
        elif tipo == "comparacion":
            poner(efx, 0.4 * pop(), t0)
        elif tipo == "aula":
            poner(efx, 0.35 * pop(), t0)
            poner(efx, 0.35 * latigazo(), T(e["agacha"]))
            if e.get("rompe"):
                poner(efx, 0.5 * golpe_sordo(), T(e["rompe"]))
                for k in range(6):
                    poner(efx, 0.22 * tintineo(), T(e["rompe"]) + 0.03 + k * 0.05)
        elif tipo == "casas":
            for k in range(e.get("n", 7)):
                poner(efx, 0.12 * pop(), t0 + k * 0.1)
        elif tipo == "nivel":
            poner(efx, 0.35 * pop(), t0)
            poner(efx, 0.25 * barrido(900, 150, e.get("dur", 50) / 30, 0.6), t0 + 8 / 30)
            poner(efx, 0.4 * bonk(), t0 + (8 + e.get("dur", 50)) / 30)
        elif tipo == "aguacero":
            fin = T(e["hasta"]) if e.get("hasta") else t0 + 3
            poner(efx, 0.25 * siseo(max(0.8, fin - t0)), t0)
            poner(efx, 0.35 * trueno(1.5), t0 + 0.3)
        elif tipo == "grifo":
            fin = T(e["cierra"]) if e.get("cierra") else (T(e["hasta"]) if e.get("hasta") else t0 + 3)
            k = 0
            while t0 + 0.4 + k * 0.4 < fin:
                poner(efx, 0.18 * plic(), t0 + 0.4 + k * 0.4)
                k += 1
            if e.get("cierra"):
                poner(efx, 0.5 * bonk(), T(e["cierra"]))
        elif tipo == "sedal" and e.get("picada"):
            poner(efx, 0.4 * plic(), T(e["picada"]))
        elif tipo in ("oficina", "bell", "pasarela"):  # Short 17: estructura que se desliza (crujido + chirrido de rodillos)
            for p in e.get("pasos", []):
                poner(efx, 0.35 * retumbo(0.8), T(p["t"]))
                poner(efx, 0.25 * chirrido(0.9), T(p["t"]) + 0.05)
            if e.get("cambia"):
                poner(efx, 0.3 * latigazo(), T(e["cambia"]))
        elif tipo in ("plano_calle", "rodillos"):
            poner(efx, 0.3 * chirrido(1.5), t0 + 0.2)
        elif tipo == "centralita":
            for k in range(4):
                poner(efx, 0.2 * plic(), t0 + 0.3 + k * 0.55)
        elif tipo == "onomatopeya" and e["texto"].upper().startswith("¡RII"):
            poner(efx, 0.45 * timbre(), t0)
        elif tipo == "silueta" and e.get("pose") == "corre":
            poner(efx, 0.3 * galope(e.get("dur", 60) / 30), t0)
        # apolo.tsx (Short 19 v2)
        elif tipo == "apolo":
            if e.get("explota"):  # en el vacío no hay estruendo: golpe amortiguado (lo que se oiría dentro) y la fuga
                te = T(e["explota"])
                poner(efx, 0.8 * filtro(golpe_sordo(), "lowpass", 400, 2), te)
                poner(efx, 0.45 * retumbo(1.2), te)
                poner(efx, 0.25 * siseo(2.0), te + 0.1)
            if e.get("separa"):
                poner(efx, 0.35 * filtro(clang(0.6), "lowpass", 1800, 2), T(e["separa"]))
                poner(efx, 0.18 * siseo(0.5), T(e["separa"]) + 0.05)
        elif tipo == "filtros" and e.get("choca"):
            poner(efx, 0.6 * clang(0.9), T(e["choca"]) + 16 / 30)  # ¡clonc!
            poner(efx, 0.4 * golpe_sordo(), T(e["choca"]) + 16 / 30)
        elif tipo == "control_mision":
            for k, m in enumerate(e.get("caen", [])):
                poner(efx, (0.5 if k != 1 else 0.25) * golpe_sordo(), T(m) + 12 / 30)
                if k in (1, 2):
                    poner(efx, 0.35 * S.papel(0.3), T(m) + 12 / 30)
        elif tipo == "radio_houston":  # tono de Quindar al abrir el micro y estática
            poner(efx, 0.18 * tono(2525, 0.25, a=0.002, d=0.2, arm=((1, 1),)), t0)
            poner(efx, 0.1 * chisporroteo(0.8), t0 + 0.25)
        elif tipo == "buzon":
            for m in e.get("pasos", []):  # cinta que se rasga en cada paso
                n = seg(0.28)
                poner(efx, 0.32 * filtro(ruido(n), "bandpass", [900, 5000], 2) * env(n, 0.01, 0.2, 2), T(m))
        elif tipo == "amerizaje" and e.get("cae"):
            poner(efx, 0.6 * chapuzon(), T(e["cae"]))
        elif tipo == "tripulacion":
            poner(efx, 0.3 * pop(), t0)
            if e.get("tercera"):
                poner(efx, 0.3 * bip(), T(e["tercera"]))
        # alvarenga.tsx (Short 24)
        elif tipo == "puerto" and e.get("zarpa"):
            fin = T(e["hasta"]) if e.get("hasta") else T(e["zarpa"]) + 5
            d = max(0.5, fin - T(e["zarpa"]))
            poner(efx, 0.3 * fuera_borda(d), T(e["zarpa"]))
            if e.get("aleta"):
                poner(efx, 0.25 * CINE.chapoteo(), T(e["aleta"]) + 1.2)
        elif tipo == "mar_abierto":
            fin = T(e["hasta"]) if e.get("hasta") else t0 + 3
            if e.get("motor_para"):
                tp = T(e["motor_para"])
                poner(efx, 0.28 * fuera_borda(max(0.3, tp - t0)), t0)
                for k in range(3):  # tose y se para
                    poner(efx, 0.35 * CINE.motor_viejo(0.28), tp + k * 0.3)
                poner(efx, 0.4 * filtro(golpe_sordo(), "lowpass", 500, 2), tp + 0.95)
            elif e.get("motor") == "va":
                poner(efx, 0.28 * fuera_borda(max(0.3, fin - t0)), t0)
        elif tipo == "atolon" and e.get("llega"):
            poner(efx, 0.4 * chapuzon(), T(e["llega"]) + 0.4)
            poner(efx, 0.3 * CINE.chapoteo(), T(e["llega"]) + 2.4)
        elif tipo == "mapa_deriva":
            poner(efx, 0.2 * pop(), t0)
            if e.get("a", 0) > e.get("de", 0) and not e.get("tenue"):
                poner(efx, 0.18 * barrido(300, 700, max(0.4, e.get("dur", 60) / 30), 0.8), t0 + 0.13)
            if e.get("km"):
                d = e.get("dur", 60) / 30
                for k in range(int(d / 0.09)):
                    poner(efx, 0.08 * tono(1400, 0.03, d=0.02, arm=((1, 1),)), t0 + 0.13 + k * 0.09)
            if e.get("marshall"):
                poner(efx, 0.35 * pop(), T(e["marshall"]))
            if e.get("hawai"):
                poner(efx, 0.3 * bip(), T(e["hawai"]))
            if e.get("simula"):
                for k in range(16):
                    poner(efx, 0.06 * tono(900 + 40 * k, 0.05, d=0.04, arm=((1, 1),)), T(e["simula"]) + k * 2 / 30)
            if e.get("encaja"):
                poner(efx, 0.4 * CINE.brillo(0.8), T(e["encaja"]))
                poner(efx, 0.3 * pop(), T(e["encaja"]))
        elif tipo == "comida":
            for m in [None, e.get("aves"), e.get("tortugas")]:
                poner(efx, 0.3 * pop(), t0 if m is None else T(m))
            if e.get("crudo"):
                poner(efx, 0.45 * sello(), T(e["crudo"]))
            if e.get("lluvia"):
                fin = T(e["hasta"]) if e.get("hasta") else T(e["lluvia"]) + 3
                poner(efx, 0.2 * siseo(max(0.6, fin - T(e["lluvia"]))), T(e["lluvia"]))
                k = 0
                while T(e["lluvia"]) + 0.5 + k * 0.33 < fin:
                    poner(efx, 0.12 * plic(), T(e["lluvia"]) + 0.5 + k * 0.33)
                    k += 1
        elif tipo == "calendario":
            fin = T(e["hasta"]) if e.get("hasta") else t0 + 4
            paso = max(4.0, ((fin - t0) * 30 - 20) / 12)
            for k in range(12):
                poner(efx, 0.3 * S.papel(0.3), t0 + (8 + (k + 1) * paso) / 30)
        elif tipo == "regreso" and e.get("modo") == "avion":
            n = seg(3.6)
            poner(efx, 0.35 * filtro(ruido(n), "bandpass", [300, 3000], 2) * env(n, 1.6, 3.6, 2), t0)
        if tipo == "mes" and e.get("tachar"):
            t1 = T(e["tacha_desde"]) if e.get("tacha_desde") else t0 + 40 / 30
            for k in range(e["tachar"][1] - e["tachar"][0] + 1):
                poner(efx, 0.25 * tono(880, 0.06, d=0.04), t1 + k * 5 / 30)
        if tipo == "reloj":
            for k in range(8):
                poner(efx, 0.18 * tono(2400 if k % 2 else 1800, 0.03, a=0.0005, d=0.02, arm=((1, 1),)), t0 + 0.33 + k * 0.08)
    golpes = sorted(((T(g["t"]), g.get("fuerza", 1)) for g in datos.get("golpes", [])), key=lambda x: -x[1])
    for t, fz in golpes:
        if fz >= 1.3:
            poner(efx, 0.6 * S.caida_subgrave(1.2), t)
    son = datos.get("sonido", {})
    for m in son.get("bips", []):
        poner(efx, 0.35 * bip(), T(m))
    for x in son.get("sfx", []):  # efectos sueltos por nombre (sonido_fx.py): los usan las tomas 3D
        poner(efx, FXS.hacer(x), T(x["t"]))
    for a in son.get("archivos", []):
        poner(efx, a.get("vol", 0.6) * leer_audio(RAIZ / "public" / a["src"]), T(a["t"]))

    noches = [(T(a), T(b)) for a, b in datos.get("noche", [])]
    silencio = golpes[0][0] if golpes else None
    if son.get("sin_musica"):
        mus = np.zeros(seg(dur))
    elif son.get("musica_archivo"):
        mus = son.get("musica_vol", 0.6) * automatizar(leer_audio(RAIZ / "public" / son["musica_archivo"]), dur, silencio, noches)
    else:  # música sintetizada (gratis): secciones explícitas o automáticas (bandas = clímax, cámara lenta = tensión)
        cfg = son.get("musica", {})
        base = cfg.get("estilo", "comedia")
        if cfg.get("secciones"):
            secs = [(max(0.0, T(x["t"])), x.get("estilo", base), x.get("nivel", 0.6)) for x in cfg["secciones"]]
        else:
            marcas = [(0.0, base, 0.6)]
            for a, b in datos.get("bandas", []):
                marcas += [(T(a), base, 1.0), (T(b), base, 0.6)]
            for a, b, *_ in datos.get("lento", []):
                marcas += [(T(a), "tension", 0.5), (T(b), base, 1.0)]
            secs = sorted(marcas)
        mus = son.get("musica_vol", 0.6) * automatizar(MS.componer(dur, secs, cfg.get("tempo")), dur, silencio, noches)
    # cine (sonido_cine.py): ambientes por capas con J-cut, truenos de relámpago, pausa + golpe grave, reverb por espacio
    efx, mus = CINE.cine(datos, T, dur, efx, mus, {"trueno": trueno, "golpe_sordo": golpe_sordo, "bonk": bonk, "pop": pop,
                                                   "latigazo": latigazo, "apagon": apagon, "siseo": siseo,
                                                   "plic": plic, "tintineo": tintineo})
    salida.mkdir(parents=True, exist_ok=True)
    sf.write(salida / "musica.wav", np.stack([mus, mus], 1).astype(np.float32), SR)
    sf.write(salida / "efectos.wav", np.stack([efx, efx], 1).astype(np.float32), SR)
    print("ok", salida)


if __name__ == "__main__":
    main()
