"""Short 13 en 3D · escenas y tomas. Uso (con el Python que tiene `bpy`):
  python short13.py foto TOMA SEGUNDO salida.png [pct] [muestras]
  python short13.py render TOMA carpeta [pct] [muestras] [desde] [hasta]
"""

from __future__ import annotations

import json
import math
import os
import random
import sys
import time
from pathlib import Path

from taller import *  # noqa: F403
from decorados13 import *  # noqa: F403
from figuras import Bit, Chispa, Topo

FPS = 15  # poses por segundo: «a doses», como el stop motion
AMANECER = dict(arriba='#1F6FD0', horizonte='#FFC79A', abajo='#C9B4B8')
SOL_AULA = (-0.30, -1.0, -0.46)


def agachado(p: Persona, t: float, fase=0.0, tapa=True, mira=(0.0, 0.0), boca='o', ap=0.5, cabeza=(0.0, 0.0, 0.0), parpado=0.02, cejas=0.6):
    """Niño hecho una bola: rodillas al pecho y manos en la cabeza, temblando."""
    k = 0.006 * math.sin(t * 38 + fase)
    b = 0.010 * math.sin(t * 5 + fase)
    pec = (k, -0.05, 0.40 + b)
    cz = 0.44 + b + 0.17
    manos = ((-0.215 + k, -0.09, cz + 0.13), (0.215 + k, -0.09, cz + 0.13)) if tapa else ((-0.13, -0.30, 0.34), (0.13, -0.30, 0.34))
    pp = 1.0 if (t * 0.9 + fase + 1.7) % 2.6 < 0.09 else parpado  # + 1.7: en el fotograma 0 nadie parpadea
    p.pose(cadera=(0, 0.10, 0.15), pecho=pec, cabeza=cabeza, manos=manos, pies=((-0.12, -0.27, 0.055), (0.12, -0.27, 0.055)),
           codos=((-1, -0.35, -0.2), (1, -0.35, -0.2)), rodillas=((-0.25, -0.6, 1), (0.25, -0.6, 1)),
           cara=dict(mira=mira, boca=boca, ap=ap, cejas=cejas, ceja_alto=0.05, parpado=pp))


def luz_aula(dia=1.0, rayos=True):
    cielo('#2C7BD9', '#A9D3F5', 1.25 * dia, '#E9D3C4')
    s = sol(SOL_AULA, '#FFC07A', 15.0 * dia, 0.8)
    relleno = area((0.6, -4.6, 2.9), (0, 0.5, 0.7), (3.0, 1.6), '#FFE6CF', 75)
    area((0.2, -5.2, 0.9), (0, 0, 0.6), (2.4, 0.8), '#FFEBD8', 26)
    lateral = area((-3.6, -1.6, 2.2), (0, 0, 0.6), (1.4, 1.8), '#A9CBFF', 60)
    for x in Aula.VENTANAS if rayos else ():
        rayo((x, Aula.Y - 0.02, Aula.Z0 + Aula.AL / 2), Aula.AN * 0.94, Aula.AL * 0.94, SOL_AULA, 4.6, rayo_mat('#FFD9A8', 0.06 * dia))
    return s, relleno, lateral


def ALGODON(f=0.42):
    return plastilina('#FFF6EC', rug=0.9, relieve=0.4, huellas=False, emite='#FFE3CF', emite_f=f)


def exterior_aula(con_estela=True, bola=False):
    terreno(120, 90, 60, 0.5, nieve(), (0, 50, -4.2), frec=0.12)
    r = random.Random(3)
    cols = ['#E0A878', '#C98F6B', '#E8C9A0', '#B9C4CE', '#D98A6B', '#A9BFA0']
    for i, (x, y, pl, tr) in enumerate(((-11, 40, 5, 3), (-3.4, 46, 7, 2), (7.5, 42, 5, 3), (15, 50, 7, 2), (-20, 52, 7, 2), (2.6, 60, 5, 4))):
        bloque((x, y, -4.2), pl, tr, cols[i], r.uniform(-.15, .15), semilla=i, u=1.15, frentes=(0,), encendidas=0.4)
    for i in range(10):
        abeto((r.uniform(-14, 14), r.uniform(18, 32), -4.2), r.uniform(3.0, 4.6), semilla=i)
    if con_estela:
        m = ALGODON()
        return estela([(-30, 88, 6.5), (-4, 88, 11.0), (30, 88, 17.5)], 1.5, 0.75, m, 2, 60)
    return []


# ---------------------------------------------------------------- toma 1: el misterio
def toma_misterio():
    aula = Aula()
    exterior_aula()
    luz_aula()
    prof = profesora()
    prof.poner((0.10, 0.75, 0), 0.0)
    sitios = [(-0.66, -1.35), (0.72, -1.25), (-1.05, 0.05), (1.22, 0.10), (-1.45, 1.50), (1.55, 1.55)]
    ninos = []
    for i, (x, y) in enumerate(sitios):
        pupitre((x, y, 0), 0.0, i)
        for s in (-1, 1):
            k = len(ninos)
            n = alumno(k, 0.96)
            n.poner((x + s * 0.27, y - 0.02, 0), -s * 0.12 - x * 0.12, 0.96)
            ninos.append(n)

    def animar(t):
        for i, n in enumerate(ninos):
            agachado(n, t, i * 1.7, tapa=i % 3 != 2, mira=(0.35 * math.sin(i * 2.1 + t * 0.8), 0.12), boca=('o', 'triste', 'recta')[i % 3], ap=0.45,
                     cabeza=(0.05, 0.08 * math.sin(i), 0.12 * math.sin(i * 1.3 + t * 0.7)))
        g = ease(t, 0.5, 1.1)
        prof.pose(cabeza=(-0.02, 0.03 * math.sin(t * 3), lerp(-0.30, 0.18, g)), manos=((-0.62, -0.34, 1.16 + 0.02 * math.sin(t * 6)), (0.62, -0.34, 1.12 + 0.02 * math.cos(t * 6))),
                  codos=((-0.4, 0.4, -1), (0.4, 0.4, -1)),
                  cara=dict(mira=(lerp(-0.4, 0.2, g), -0.18), boca='recta', cejas=0.55, ceja_alto=0.04, parpado=0.06))
        z = ease(t, 0, 3.0)
        camara((0.05, lerp(-5.35, -4.75, z), lerp(1.32, 1.18, z)), (0.02, 0.5, 0.98), 40, foco=lerp(4.6, 4.2, z), diafragma=5.0)
    return 3.0, animar


# ---------------------------------------------------------------- ciudad en maqueta (1 unidad ≈ 10 m)
PALETA = ['#E3A06B', '#D9826B', '#F0CFA0', '#A9C1D6', '#C9B0D6', '#9CC2A8', '#E8B58A']


class Ciudad:
    """Avenida nevada que se aleja hacia +Y, con bloques a los lados, abetos, farolas, coches y chimeneas."""

    def __init__(self, coches=6, filas=7, registro=None, rotas=0.0):
        r = random.Random(8)

        def suelo(x, y, z):
            c = max(0.0, 1 - abs(x) / 0.62)
            return z * min(1.0, abs(x) / 1.2) + 0.05 * min(1.0, max(0.0, (abs(x) - 0.60) / 0.12)) - 0.07 * min(1.0, c * 4)
        terreno(44, 70, 150, 0.10, nieve('#F1F5FC'), (0, 26, 0), frec=0.6, funcion=suelo)
        caja((1.10, 70, 0.02), (0, 26, 0.012), plastilina('#8D95A8', relieve=0.5, escala=0.6, huellas=False), None, 0)
        for y in range(-6, 60, 2):
            caja((0.035, 0.55, 0.004), (0, y * 0.9, 0.0235), plastilina('#F4F1EA', relieve=0.1, huellas=False), None, 0.0015, seg=1)
        self.bloques = []
        for k in range(filas):
            for s in (-1, 1):
                pl = r.choice((5, 5, 9, 7)) if k else (5 if s < 0 else 7)
                tr = r.choice((2, 3))
                x = s * (2.15 + r.uniform(0, 0.35) + (0.5 if tr == 3 else 0))
                y = 1.2 + k * 3.1 + (0.8 if s > 0 else 0)
                fr = (1, 0) if s < 0 else (3, 0)
                self.bloques.append(bloque((x, y, 0), pl, tr, PALETA[(k * 2 + (s > 0)) % 7], 0, semilla=k * 2 + (s > 0), frentes=fr, encendidas=0.45 if not rotas else 0.15,
                                           registro=registro if k < 4 else None, rotas=rotas))
                if k < 5:
                    abeto((s * 0.98, y + 1.5, 0.03), r.uniform(0.55, 0.85), semilla=k + 3 * s)
                    abeto((s * 1.32, y + 1.75, 0.03), r.uniform(0.4, 0.6), semilla=k + 7)
                if k < 6:
                    farola((s * 0.70, y - 0.9 + 0.3 * s, 0.04), 0.78, giro=math.pi if s > 0 else 0)
        for i in range(16):
            s = -1 if i % 2 else 1
            bloque((s * r.uniform(5.5, 12), r.uniform(6, 34), 0), r.choice((5, 9)), 2, PALETA[i % 7], r.uniform(-.2, .2), semilla=20 + i, frentes=(0,), balcones=False)
        self.humos = []
        for x, y in ((-5.2, 30), (-4.3, 31), (6.4, 33)):
            chimenea((x, y, 0), 4.6)
            m = plastilina('#FFFFFF', rug=0.9, relieve=0.4, huellas=False, emite='#FFE9DC', emite_f=0.30)
            for i in range(11):
                self.humos.append((bola_irregular(0.2, (x, y, 4.6), m, None, i % 5, 0.4, 1.6), x, y, i / 11))
        cols = ['#E2475A', '#3E8FD0', '#F2B632', '#FFFFFF', '#4FAF6E', '#8C6BD1']
        self.coches = []
        for i in range(coches):
            s = 1 if i % 2 else -1
            self.coches.append((coche((s * 0.27, 0, 0.02), cols[i % 6], math.pi if s > 0 else 0, faros=s < 0), s, r.uniform(0, 1) + i))

    def animar(self, t, vel=1.3):
        for o, x, y, f in self.humos:
            k = (f + t * 0.05) % 1.0
            o.location = (x + 3.2 * k ** 1.2, y, 4.65 + 1.7 * k)
            o.scale = (0.16 + 0.75 * k,) * 3
        for o, s, f in self.coches:
            y = (f * 3.4 + s * t * vel) % 21 - 1.0
            o.location = (s * 0.27, y, 0.02 + 0.003 * math.sin(t * 30 + f))


class Bolido:
    """Bola de fuego: núcleo, resplandor, estela que crece y un sol móvil que barre las sombras."""

    def __init__(self, puntos, r=0.55, n=64, grueso=(0.42, 0.95), algodon=0.55):
        self.P = [V(p) for p in puntos]
        self.nucleo = esfera(r, self.P[0], luz_mat('#FFFFFF', 30.0))
        self.h1 = disco(r * 40, self.P[0], halo_mat('#FFE9BE', 5.0, 26.0))
        self.h2 = disco(r * 40, self.P[0], halo_mat('#FFB45E', 1.5, 6.0))
        for o in (self.nucleo,):
            o.visible_diffuse = o.visible_glossy = o.visible_shadow = False
        self.r = r
        self.humo = estela(self.P, grueso[0], grueso[1], plastilina('#FFF6EC', rug=0.9, relieve=0.4, huellas=False, emite='#FFE3CF', emite_f=algodon), 5, n)
        self.esc = [o.scale.copy() for _, o in self.humo]
        self.sol = sol((0, 0, -1), '#FFE2B8', 0.0, 0.8)

    def pos(self, k):
        x = max(0.0, min(1.0, k)) * (len(self.P) - 1)
        i = min(int(x), len(self.P) - 2)
        return self.P[i].lerp(self.P[i + 1], x - i)

    def animar(self, k, brillo, centro=(0, 4, 0), energia=22.0, ensancha=1.0):
        p = self.pos(k)
        for o, e in ((self.nucleo, 1), (self.h1, 1), (self.h2, 1)):
            o.location = p
        self.nucleo.scale = (self.r * max(0.001, min(1.6, brillo)),) * 3
        self.h1.scale = (self.r * 40 * max(0.001, brillo),) * 3
        self.h2.scale = (self.r * 40 * max(0.001, brillo) ** 0.7,) * 3
        encarar(self.h1)
        encarar(self.h2)
        for (t, o), e in zip(self.humo, self.esc):
            q = rebote(k, t, t + 0.14) if k < 1.2 else 1.0
            o.scale = e * max(0.0001, q * ensancha)
            o.hide_render = q <= 0.001
        apuntar(self.sol, V((0, 0, 0)), V(centro) - p)
        self.sol.data.energy = energia * brillo


def transeunte(i, loc, giro=0.0, esc=0.135):
    datos = [('#F3C6A5', ('gorro', '#D9475A'), '#3E6FA8', '#3B4460', '#2B2B33'), ('#EDB58C', ('gorro', '#F2B632'), '#C9475A', '#4A4F6B', '#3A2B2B'),
             ('#F6CDB0', ('gorro', '#7A5BC7'), '#3FA37E', '#2F3B57', '#5A3B2B'), ('#D9A074', ('gorro', '#3E8FD0'), '#E08A3C', '#3B4460', '#2B2B33')][i % 4]
    p = Persona(1.45 if i % 3 else 1.62, 0.20, *datos)
    p.poner(loc, giro, esc)
    return p


def pisar(x, y, hundir=0.004):
    """Altura real del suelo en (x, y): la nieve tiene ondas, y con una z fija la gente flotaba (se notaba en la sombra)."""
    bpy.context.view_layer.update()
    ok, p, *_ = bpy.context.scene.ray_cast(bpy.context.evaluated_depsgraph_get(), (x, y, 0.5), (0, 0, -1))
    return (p.z if ok else 0.0) - hundir


def mirar_arriba(p, t, tapa=0.0, fase=0.0, mira=(0.3, 0.7)):
    """Figura de pie que mira al cielo; `tapa` 0→1 levanta el brazo para protegerse los ojos."""
    h = p.alto
    m = V((0.30, -0.10, h * 0.42)).lerp(V((0.10, -0.34, h - 0.10)), tapa)
    p.pose(cabeza=(-0.42 - 0.03 * math.sin(t * 2 + fase), 0, mira[0]), manos=((-0.30, -0.06 + 0.02 * math.sin(t * 2 + fase), h * 0.42), m),
           cara=dict(mira=(0.0, 0.25), boca='o', ap=0.8, ceja_alto=0.08, parpado=0.02 + 0.45 * tapa))


def toma_ciudad():
    """Amanece en Cheliábinsk: vuelo suave sobre la avenida."""
    c = Ciudad(8)
    cielo('#2C6FC9', '#FFC59A', 1.0, '#C9B6C4')
    sol((-1.0, -0.65, -0.34), '#FFB26B', 7.0, 0.9)

    def animar(t):
        c.animar(t)
        z = ease(t, -0.8, 4.6)
        camara((lerp(-0.45, 0.15, z), lerp(-6.6, -4.0, z), lerp(3.5, 2.35, z)), (0.0, 8.0, lerp(1.0, 1.5, z)), 42, foco=10.5, diafragma=0.5)
    return 4.5, animar


def toma_bolido():
    """A pie de calle: la bola de fuego cruza y arrastra las sombras."""
    c = Ciudad(6, filas=6)
    cielo('#2C6FC9', '#FFC59A', 0.75, '#C9B6C4')
    fondo = sol((-1.0, -0.65, -0.34), '#FFB26B', 3.0, 0.9)
    b = Bolido([(-15, 40, 21), (-3, 34, 17.0), (9, 28, 11.5)], 0.75)
    z = [pisar(*q) for q in ((-0.42, -0.75), (0.30, -0.35), (0.66, 0.35), (-0.72, 0.55))]  # antes de poner a nadie
    g = [transeunte(i, p, a) for i, (p, a) in enumerate((((-0.42, -0.75, z[0]), 2.75), ((0.30, -0.35, z[1]), 3.35), ((0.66, 0.35, z[2]), 3.0), ((-0.72, 0.55, z[3]), 2.6)))]

    def animar(t):
        k = tramo(t, 0.15, 2.5)
        br = 0.35 + 0.65 * ease(t, 0.4, 1.7) + 1.1 * ease(t, 1.9, 2.3) - 2.05 * ease(t, 2.35, 2.95)
        c.animar(t, 0.9 * (1 - 0.8 * ease(t, 1.0, 2.0)))
        z = ease(t, 0, 3.6)
        camara((lerp(0.06, -0.04, z), -2.45, lerp(0.24, 0.30, z)), (0.0, 6.0, lerp(1.75, 2.05, z)), 25)
        b.animar(k, br, energia=13)
        fondo.data.energy = 3.0 * (1 - 0.6 * min(1, br))
        for i, p in enumerate(g):
            mirar_arriba(p, t, ease(t, 1.2 + 0.12 * i, 1.7 + 0.12 * i), i)
    return 3.6, animar


def toma_roca():
    """La roca de casi 20 m entrando en la atmósfera, con la Tierra debajo."""
    s = bpy.context.scene
    cielo('#050A1E', '#0B1B46', 0.5, '#0B1B46')
    r = random.Random(1)
    est = luz_mat('#FFFFFF', 5.0)
    for _ in range(170):
        d = V((r.uniform(-1, 1), 1.0, r.uniform(-0.35, 1.5))).normalized() * 2500
        esfera(r.uniform(1.0, 4.0), d, est, seg=8)
    esfera(620, (0, 420, -655), planeta_mat(), seg=160, rot=(0.9, 0.4, 0.3))
    at = esfera(637, (0, 420, -655), rim_mat('#63BBFF', 1.7), seg=160)
    at.visible_shadow = at.visible_diffuse = at.visible_glossy = False
    piedra = plastilina('#6B5850', rug=0.8, relieve=1.0, escala=1.3, huellas=False, color2='#332A28', vetas=0.6)
    INC = math.radians(28)
    proa = vacio(None, (0, 0, 0), (0, INC, 0))
    e = vacio(proa)
    roca = bola_irregular(1.0, (0, 0, 0), piedra, e, 3, 0.42, 1.3, 5, (1.15, 0.95, 0.9))
    brasa = plastilina('#FF7A1E', rug=0.6, relieve=0.8, huellas=False, emite='#FF6A10', emite_f=0.7)
    for i in range(22):
        a, q = r.random() * 6.28, r.random() ** 0.6
        bola_irregular(r.uniform(.07, .17), (1.02 - 0.42 * q, math.cos(a) * 0.70 * q, math.sin(a) * 0.66 * q), brasa, proa, i % 5, 0.4)
    # fuego: lenguas aditivas en el plano de la cola (se funden entre sí)
    lenguas = []
    for i in range(120):
        q0 = r.random()
        c, f = (('#FFF6D8', 0.75), ('#FFD070', 0.62), ('#FF9A35', 0.50), ('#FF6420', 0.40))[min(3, int(q0 * 4))]
        o = disco(1, (0, 0, 0), halo_mat(c, f, 1.8), proa)
        o.rotation_euler = (math.pi / 2, 0, 0)
        lenguas.append((o, q0, r.uniform(-1, 1), r.uniform(-1, 1), r.random()))
    frente = disco(1, (1.0, -0.2, 0), halo_mat('#FFE7B0', 3.2, 2.2), proa)
    frente.rotation_euler = (math.pi / 2, 0, 0)
    chispas = [(esfera(0.03, (0, 0, 0), luz_mat('#FFC76B', 9.0), proa, seg=8), r.random(), r.uniform(-1, 1), r.uniform(-1, 1)) for _ in range(60)]
    punto((2.4, -1.0, -0.9), '#FF8A3A', 380, 0.5)
    punto((-2.6, -1.6, 1.2), '#FFB060', 260, 0.8)
    sol((-0.5, 0.75, -0.6), '#EAF3FF', 3.6, 0.5)

    def animar(t):
        proa.location = (0.03 * math.sin(t * 31), 0, 0.03 * math.sin(t * 37))
        roca.rotation_euler = (t * 0.5, t * 0.7, t * 0.3)
        z = ease(t, 0, 4.6)
        camara((lerp(2.4, 0.2, z), lerp(-10.5, -8.6, z), lerp(0.7, 1.2, z)), (lerp(-0.7, -1.2, z), 0, lerp(0.25, 0.65, z)), 34)
        for o, q0, a, b, f in lenguas:
            q = (q0 + t * 0.9 * (0.6 + 0.8 * f)) % 1.0 if q0 > 0.25 else (q0 + t * 1.3 * f) % 0.25
            abre = 0.55 + 0.75 * q
            o.location = (0.55 - 7.2 * q, 0.25 + 0.4 * b, a * abre * 0.85)
            o.scale = ((0.9 + 1.7 * q) * (0.8 + 0.4 * f), (0.55 - 0.18 * q) * (0.7 + 0.6 * f), 1)
        frente.scale = (0.85 + 0.05 * math.sin(t * 43), 1.45 + 0.06 * math.sin(t * 51), 1)
        for o, f, a, b in chispas:
            q = (f + t * 0.8) % 1.0
            o.location = (0.4 - 9 * q, b * (0.5 + 0.8 * q), a * (0.6 + 1.1 * q))
            o.scale = (0.036 * (1 - q),) * 3
    s.world.light_settings.distance = 1.0
    return 4.8, animar


# ---------------------------------------------------------------- habla
BOCAS = {'X': ('sonrisa', 0, 0.30), 'A': ('sonrisa', 0, 0.26), 'B': ('abierta', 0.30, 0.30), 'C': ('abierta', 0.62, 0.32), 'D': ('abierta', 1.0, 0.34),
         'E': ('o', 0.75, 0.36), 'F': ('o', 0.42, 0.26), 'G': ('abierta', 0.28, 0.32), 'H': ('abierta', 0.55, 0.30)}
# letras de visemas.json (armar_dialogo.py): vocal, M = labios cerrados, F = f/v, C = otra consonante, espacio = calla
BOCAS_ES = {'A': ('abierta', 1.0, 0.34), 'E': ('abierta', 0.62, 0.34), 'I': ('abierta', 0.34, 0.36), 'O': ('o', 0.75, 0.36), 'U': ('o', 0.42, 0.26),
            'M': ('recta', 0, 0.28), 'F': ('abierta', 0.18, 0.30), 'C': ('abierta', 0.40, 0.32)}
VISEMAS: dict[str, str] = {}  # quién -> visemas a 30 fps desde el inicio de la toma (`preparar` los lee de visemas_tomas.json)


def habla(quien, t, ini=0.1, fin=1e9, reposo='sonrisa'):
    """Boca de una mascota: con los visemas de la voz si ya existen; si no, una boca inventada para la previa."""
    if quien in VISEMAS:
        c = VISEMAS[quien]
        i = int(t * 30)
        b, a, w = BOCAS_ES.get(c[i] if 0 <= i < len(c) else ' ', BOCAS['X'])
    elif ini <= t <= fin:
        b, a, w = BOCAS['ACDBEDCBFCDEB'[int(t * 9) % 13]]
    else:
        b, a, w = BOCAS['X']
    return dict(boca=reposo if b == 'sonrisa' else b, ap=a, ancho=w)


# ---------------------------------------------------------------- aula: base común
SITIOS = [(-0.66, -1.35), (0.72, -1.25), (-1.05, 0.05), (1.22, 0.10), (-1.45, 1.50), (1.55, 1.55)]


def base_aula(cristales=True, n_mesas=6, dia=1.0, fuera=True, con_ninos=True, rayos=True):
    aula = Aula(cristales, trasera=not con_ninos)
    if fuera:
        exterior_aula()
    luz_aula(dia=dia, rayos=rayos)
    ninos, asientos = [], []
    for i, (x, y) in enumerate(SITIOS[:n_mesas]):
        pupitre((x, y, 0), 0.0, i)
        for s in (-1, 1):
            asientos.append((x + s * 0.27, y - 0.02, -s * 0.12 - x * 0.12))
            if con_ninos:
                ninos.append(alumno(len(ninos), 0.96))
    return aula, ninos, asientos


def pie(p, t, k_paso=0.0, fase=0.0, manos=None, cara=None, cabeza=(0, 0, 0), agacha=0.0):
    """Niño de pie; `k_paso` = 0 quieto, 1 corriendo. `agacha` 0→1 mezcla con la postura escondida."""
    L, g, w = p.pierna, p.tronco, p.hombro
    a = math.sin(t * 17 + fase)
    sube = abs(math.cos(t * 17 + fase)) * 0.06 * k_paso
    cad = V((0, 0, L + 0.02 + sube))
    pec = cad + V((0, -0.10 * k_paso, g * 0.99))
    pies = [V((s * w * 0.45, -s * a * 0.24 * k_paso, w * 0.26 + max(0, s * math.cos(t * 17 + fase)) * 0.13 * k_paso)) for s in (-1, 1)]
    mm = manos or [(s * (w * 1.25), s * a * 0.22 * k_paso - 0.04, cad.z + 0.03 + 0.16 * k_paso) for s in (-1, 1)]
    mm = [V(m) for m in mm]
    if agacha > 0:
        q = agacha
        b = 0.010 * math.sin(t * 5 + fase)
        cad = cad.lerp(V((0, 0.10, 0.15)), q)
        pec = pec.lerp(V((0, -0.05, 0.40 + b)), q)
        pies = [pies[0].lerp(V((-0.12, -0.27, 0.055)), q), pies[1].lerp(V((0.12, -0.27, 0.055)), q)]
        cz = 0.61 + b
        mm = [mm[0].lerp(V((-0.215, -0.09, cz + 0.13)), q), mm[1].lerp(V((0.215, -0.09, cz + 0.13)), q)]
    p.pose(cadera=cad, pecho=pec, cabeza=cabeza, manos=mm, pies=pies, cara=cara,
           codos=((-1, 0.5 - 0.85 * agacha, -0.3), (1, 0.5 - 0.85 * agacha, -0.3)), rodillas=((-0.2, -1, 0.3), (0.2, -1, 0.3)))


def toma_cerca():
    """Primerísimo plano de dos niños escondidos."""
    _, ninos, asi = base_aula(n_mesas=4)
    for n, (x, y, g) in zip(ninos, asi):
        n.poner((x, y, 0), g, 0.96)

    def animar(t):
        for i, n in enumerate(ninos):
            m = 0.45 * math.sin(t * 2.2 + i) if i != 2 else -0.3
            agachado(n, t, i * 1.7, tapa=i % 3 != 2, mira=(m, 0.30), boca=('o', 'triste', 'recta')[i % 3], ap=0.4, cabeza=(-0.10, 0.06 * math.sin(i), 0.10 * math.sin(i * 1.3 + t)))
        z = ease(t, -0.3, 1.9)
        camara((lerp(-0.06, 0.06, z), lerp(-3.95, -3.55, z), 0.72), (0.03, -1.3, 0.83), 40, foco=2.15, diafragma=3.2)
    return 1.9, animar


def toma_chispa_mesa():
    """Chispa, escondida con los niños: «¿Por qué? ¡Si fuera no pasaba nada!»"""
    _, ninos, asi = base_aula(n_mesas=4)
    ch = Chispa(0.225)
    ch.poner((0.45, -1.30, 0), 0.04)
    for i, (n, (x, y, g)) in enumerate(zip(ninos, asi)):
        n.poner((x if i != 2 else 9, y, 0), g, 0.96)

    def animar(t):
        for i, n in enumerate(ninos):
            agachado(n, t, i * 1.7, tapa=i % 2 == 0, mira=(-0.7 if i == 3 else 0.3, 0.02), boca=('recta', 'triste')[i % 2], cabeza=(0, 0, -0.25 if i == 3 else 0.1))
        k = rebote(t, 0.75, 1.05)
        sal = 0.03 * abs(math.sin(t * 9)) * (t > 0.75)
        ch.pose(alto=sal, inclina=(0.02, 0.10 * math.sin(t * 5), 0.10), aplasta=0.05 * math.sin(t * 9),
                manos=(V((-0.33, -0.14, 0.26)).lerp(V((-0.27, -0.24, 0.62)), k), (0.32, -0.15, 0.24)),
                cara=dict(mira=(0.0, 0.05) if t < 0.75 else (0.25, 0.30), cejas=0.5 if t < 0.75 else -0.1, ceja_alto=0.10, parpado=0.0 if 0.2 < t % 1.9 else 1.0,
                          **habla('chispa', t, 0.1, 2.1, 'recta')))
        z = ease(t, -0.2, 2.6)
        camara((lerp(0.40, 0.48, z), lerp(-3.45, -3.15, z), 0.60), (0.55, -1.3, 0.66), 40, foco=1.95, diafragma=3.5)
    return 2.6, animar


def toma_chispa_calle():
    c = Ciudad(6, filas=5)
    cielo('#2C6FC9', '#FFC59A', 0.75, '#C9B6C4')
    sol((-1.0, -0.65, -0.34), '#FFB26B', 3.0, 0.9)
    ch = Chispa(0.30)
    ch.poner((-0.10, -1.6, 0.022), 0.12, 0.30)
    lz = sol((0.3, 1.0, -0.8), '#FFE2B8', 10.0, 0.8)

    def animar(t):
        c.animar(t, 0.2)
        k = rebote(t, 0.0, 0.3)
        apuntar(lz, V((0, 0, 0)), V((lerp(0.9, -0.4, tramo(t, 0, 1.4)), 0.9, -0.9)))
        ch.pose(alto=0.03 * abs(math.sin(t * 8)), inclina=(-0.20, 0.05 * math.sin(t * 6), 0), manos=((-0.46, -0.10, 0.30), V((0.42, -0.1, 0.2)).lerp(V((0.30, -0.36, 0.74)), k)),
                cara=dict(mira=(0.15, 0.45), ceja_alto=0.14, parpado=0.0, **habla('chispa', t, 0.1, 0.95, 'recta')))
        camara((lerp(-0.02, 0.02, t), -2.62, 0.15), (-0.08, -1.6, 0.335), 38, foco=1.0, diafragma=1.2)
    return 1.5, animar


def toma_estallido():
    """Se enciende todo… y después, silencio: solo queda la estela."""
    c = Ciudad(6, filas=7)
    cielo('#2C6FC9', '#FFC59A', 0.85, '#C9B6C4')
    fondo = sol((-1.0, -0.65, -0.34), '#FFB26B', 5.0, 0.9)
    b = Bolido([(-17, 44, 23.0), (-3, 40, 18.6), (10, 36, 14.0)], 0.8, n=74, grueso=(0.42, 0.85))
    s = bpy.context.scene

    def animar(t):
        br = 0.8 + 2.2 * ease(t, 0.0, 0.42) - 3.0 * ease(t, 0.55, 1.35)
        c.animar(t, 0.0)
        b.animar(0.80 + 0.45 * tramo(t, 0, 0.45), br, energia=11, ensancha=1 + 0.35 * ease(t, 0.5, 4.5))
        fondo.data.energy = lerp(1.5, 5.0, ease(t, 0.7, 2.0))
        s.view_settings.exposure = 1.7 * max(0.0, ease(t, 0.12, 0.42) - ease(t, 0.5, 1.25))
        z = ease(t, 0.8, 5.0)
        sac = 0.02 * max(0, 1 - abs(t - 0.45) * 3)
        camara((-0.10 + sac * math.sin(t * 60), lerp(-6.3, -5.9, z), lerp(2.0, 2.3, z)), (0.0, 8.0, lerp(4.6, 4.05, z)), 30)
    return 5.0, animar


def toma_fachada():
    """Vecinos asomados a mirar la estela. Escala humana."""
    cielo('#3E86D8', '#FFD2B0', 1.0, '#D9C4C8')
    sol((0.35, 0.95, -0.42), '#FFC58E', 6.5, 1.0)
    muro, marco = plastilina('#E3A06B', relieve=0.25, escala=0.5, huellas=False), plastilina('#F7F2E8', relieve=0.1, huellas=False)
    W, H, AN, AL = 2.15, 2.6, 1.40, 1.55
    gente = []
    vest = [('#F3C6A5', ('largo', '#5B3423'), '#C9475A'), ('#EDB58C', ('corto', '#8A8F99'), '#3E7CB1'), ('#F6CDB0', ('rizos', '#C76B2E'), '#53A06B'),
            ('#D9A074', ('corto', '#2A1B18'), '#F2B632'), ('#F3C6A5', ('moño', '#B9BCC4'), '#8C6BD1'), ('#EFC09C', ('tazon', '#4A2E1F'), '#EF7B3C'),
            ('#F6D2B8', ('coletas', '#D9A441'), '#F2607F'), ('#EDB58C', ('corto', '#5A3825'), '#4AA3DF')]
    k = 0
    for f in range(4):
        for c in (-1, 0, 1):
            x, z = c * W, f * H + 1.0
            for dx in (-1, 1):
                caja((W - AN, 0.30, H), (x + dx * W / 2, 0.15, z + AL / 2), muro, None, 0) if (dx < 0 or c == 1) else None
            caja((AN, 0.30, H - AL), (x, 0.15, z - (H - AL) / 2), muro, None, 0)
            for dx in (-AN / 2, 0.12, AN / 2):
                caja((0.08, 0.12, AL + 0.08), (x + dx, 0.05, z + AL / 2), marco, None, 0.02)
            for dz in (0, AL):
                caja((AN + 0.08, 0.112, 0.08), (x, 0.05, z + dz), marco, None, 0.02)
            caja((AN + 0.22, 0.30, 0.06), (x, -0.08, z - 0.05), marco, None, 0.02)
            for i in range(4):
                esfera(0.16, (x - 0.55 + i * 0.36, -0.12, z), nieve(), esc=(1.5, 0.85, 0.45), seg=16)
            caja((AN, 0.008, AL), (x, 0.07, z + AL / 2), cristal('#F2F8FC', 0.04), None, 0)
            inte = plastilina(['#F2C48A', '#E9D3A0', '#E8B49A', '#CFE0C4'][k % 4], relieve=0.1, huellas=False)
            caja((AN + 0.6, 0.05, H), (x, 1.6, z + 0.6), inte, None, 0)
            caja((0.05, 1.3, H), (x - AN / 2 - 0.25, 0.95, z + 0.6), inte, None, 0)
            caja((0.05, 1.3, H), (x + AN / 2 + 0.25, 0.95, z + 0.6), inte, None, 0)
            punto((x, 0.9, z + 1.5), '#FFC98A', 16, 0.15)
            for s in (-1, 1):
                for i in range(3):
                    tubo([(x + s * (AN / 2 - 0.02 - 0.05 * i), 0.24, z + AL), (x + s * (AN / 2 - 0.05 * i), 0.24, z - 0.05)], 0.034,
                         plastilina(['#F7E7D0', '#E8879A', '#8FBFD9'][k % 3], relieve=0.4), None, suavizar=False)
            for q in ((0,) if k % 2 else (-1, 1)):
                v = vest[(k + (q > 0) * 3) % 8]
                nino = v[1][0] in ('coletas', 'tazon')
                p = Persona(1.15 if nino else 1.62, 0.20, v[0], v[1], v[2])
                p.poner((x + q * 0.30 + (0.05 if q == 0 else 0), 0.55, z - (0.35 if nino else 0.78)), 0.0)
                gente.append((p, len(gente), z))
            k += 1
    movil = [caja((0.09, 0.02, 0.17), (0, 0, 0), liso('#1B1E29', 0.2, brillo=1), None, 0.012) for _ in range(2)]

    def animar(t):
        for p, i, _ in gente:
            h = p.alto
            en = ease(t, 0.05 * (i % 5), 0.35 + 0.05 * (i % 5))
            alto_m = h * 0.60
            m = [(-0.30, -0.36 * en - 0.05, alto_m + 0.12 * (i % 2)), (0.30, -0.36 * en - 0.05, alto_m + 0.10 * ((i + 1) % 2))]
            if i in (3, 8):
                m[1] = (0.12, -0.36, h - 0.12)
                mo = movil[0 if i == 3 else 1]
                mo.parent, mo.location = p.raiz, (0.10, -0.40, h - 0.02)
            p.pose(cabeza=(-0.34 - 0.05 * math.sin(t * 2 + i), 0.05 * math.sin(t * 1.7 + i * 2), 0.18 * math.sin(i * 1.7)), manos=m,
                   cara=dict(mira=(0.1 * math.sin(i), 0.25), boca=('o', 'abierta', 'sonrisa')[i % 3], ap=0.7, ceja_alto=0.10, parpado=0.0))
        z = ease(t, -0.4, 3.4)
        camara((lerp(-1.3, 0.35, z), -8.4, lerp(3.4, 6.0, z)), (lerp(-0.45, 0.12, z), 0, lerp(3.9, 6.2, z)), 34)
    return 3.2, animar


def _en_ventana(ninos, extra=None):
    banco = madera('#D79B5C', '#9C5F33')
    for x in Aula.VENTANAS:
        caja((1.7, 0.42, 0.06), (x, Aula.Y - 0.62, 0.60), banco, None, 0.015)
    xs = [-0.52, -0.02, 0.48, -1.75, -2.30, 1.72, 2.25, 2.6]
    for n, x in zip(ninos, xs):
        n.poner((x, Aula.Y - 0.60, 0.63), math.pi, 0.96)
    return xs


def toma_ninos_ventana():
    """Desde fuera: la clase pegada al cristal."""
    Aula(plantas=False)
    cielo('#2C7BD9', '#BFD9F2', 1.0, '#E9D3C4')
    sol((-0.35, -1.0, -0.34), '#FFC58E', 7.5, 0.9)
    area((0, 1.2, 2.9), (0, 3, 1.4), (3, 1.5), '#FFD9A8', 160)
    area((0, 6.4, 2.6), (0, 2.6, 1.5), (3, 1.5), '#FFE9D6', 420)
    ninos = [alumno(i) for i in range(7)]
    xs = _en_ventana(ninos)
    Y, AN, Z0 = Aula.Y, Aula.AN, Aula.Z0
    lad = plastilina('#C97B5A', relieve=0.3, escala=0.5, huellas=False)
    for x, w in ((-1.025, 0.46), (1.025, 0.46), (-3.6, 1.45), (3.6, 1.45)):
        caja((w, 0.06, 5), (x, Y + 0.25, 2.0), lad, None, 0.01)
    caja((9, 0.06, Z0 - 0.02), (0, Y + 0.25, (Z0 - 0.02) / 2 - 0.02), lad, None, 0.01)
    caja((9, 0.06, 1.6), (0, Y + 0.25, Z0 + Aula.AL + 0.8), lad, None, 0.01)
    r = random.Random(2)
    for x in Aula.VENTANAS:
        caja((AN + 0.2, 0.32, 0.06), (x, Y + 0.36, Z0 - 0.04), plastilina('#F7F2E8', relieve=0.1, huellas=False), None, 0.02)
        for i in range(6):
            esfera(0.15, (x - 0.72 + i * 0.29, Y + 0.38, Z0 + 0.01), nieve(), esc=(1.4, 0.95, 0.42 + 0.2 * r.random()), seg=16)
    vaho = halo_mat('#FFFFFF', 0.16, 1.2)

    def animar(t):
        for i, n in enumerate(ninos):
            en = ease(t, 0.06 * i, 0.30 + 0.06 * i)
            s = -1 if i % 2 else 1
            manos = [(-0.24, -0.40 * en, 0.86 + 0.05 * s), (0.24, -0.40 * en, 0.84 - 0.05 * s)]
            pie(n, t, 0, i, manos=manos, cabeza=(-0.26, 0.06 * math.sin(t * 2 + i), 0.15 * math.sin(i * 2.0)),
                cara=dict(mira=(0.15 * math.sin(i + t), 0.32), boca=('o', 'abierta', 'sonrisa')[i % 3], ap=0.75, ceja_alto=0.12, parpado=0.0 if (t + i * 0.37) % 2.1 > 0.09 else 1.0))
        z = ease(t, -0.3, 2.6)
        camara((lerp(0.75, 0.35, z), Y + lerp(3.5, 3.0, z), lerp(1.75, 1.90, z)), (-0.02, Y - 0.3, 2.00), 42)
    _ = vaho, xs
    return 2.5, animar


def toma_yulia():
    """Ella se da cuenta: travelling compensado (efecto vértigo)."""
    base_aula(n_mesas=6, fuera=False, con_ninos=False, rayos=False)
    for o in list(bpy.data.objects):
        if o.type == 'LIGHT' and o.data.type == 'SUN':
            o.data.energy = 9
    y = profesora()
    y.poner((0.0, 0.45, 0), math.pi)
    lz = area((0.8, 3.0, 2.4), (0, 0.45, 1.5), (1.4, 1.0), '#FFE0B4', 60)

    def animar(t):
        k = ease(t, 0.9, 2.6)
        g = rebote(t, 1.15, 1.45)
        gi = ease(t, 2.9, 3.3)
        lz.data.energy = 60 * (1.25 - 0.5 * ease(t, 0, 1.0))
        y.pose(cabeza=(lerp(-0.16, 0.02, k), 0.04 * math.sin(t * 1.3), lerp(0.16, 0.0, k) - 0.45 * gi), pecho=(0, -0.02 - 0.05 * k, y.pierna + 0.02 + y.tronco),
               manos=((-0.30, -0.10, 0.80), V((0.32, -0.10, 0.80)).lerp(V((0.09, -0.27, 1.22)), ease(t, 1.3, 1.9))),
               cara=dict(mira=(lerp(0.28, 0.0, k) - 0.5 * gi, lerp(0.28, 0.0, k)), boca='recta' if t < 1.2 else 'o', ap=0.55 * g, cejas=0.15 + 0.5 * g, ceja_alto=0.02 + 0.10 * g,
                         parpado=(0.12 - 0.12 * g) if abs(t - 0.7) > 0.07 else 1.0))
        d = lerp(2.55, 1.30, k)
        camara((0.10, 0.45 + d, 1.50), (0.0, 0.45, lerp(1.25, 1.21, k)), 22 * d / 1.05, foco=d - 0.18, diafragma=2.4)
    return 4.35, animar


def toma_topo():
    """Topo, en la ventana con los niños: «¿Qué golpe?»"""
    base_aula(n_mesas=6, fuera=False, con_ninos=False, rayos=False)
    ninos = [alumno(i) for i in (4, 5)]
    tp = Topo(0.27)
    tp.poner((0.02, 0.75, 0), math.pi)
    ninos[0].poner((-0.60, 0.62, 0), math.pi + 0.20, 0.96)
    ninos[1].poner((0.62, 0.55, 0), math.pi - 0.20, 0.96)
    area((0.8, 3.0, 2.2), (0, 0.45, 0.8), (1.4, 1.0), '#FFE0B4', 45)

    def animar(t):
        for i, n in enumerate(ninos):
            pie(n, t, 0, i, cabeza=(-0.12, 0, (0.35 if i else -0.35)), cara=dict(mira=(0.5 if i else -0.5, 0.0), boca='recta', ceja_alto=0.05, parpado=0.05))
        k = rebote(t, 0.05, 0.35)
        tp.pose(alto=0.02 * abs(math.sin(t * 8)), inclina=(-0.12, 0.10 * k, 0.05), manos=((-0.42, -0.12, 0.30), V((0.42, -0.1, 0.25)).lerp(V((0.40, -0.24, 0.62)), k)),
                cara=dict(mira=(-0.15, 0.30), cejas=0.3, ceja_alto=0.12, parpado=0.05, **habla('topo', t, 0.1, 0.95, 'recta')))
        camara((0.10, 2.95, 1.05), (0.02, 0.7, 0.86), 33, foco=1.9, diafragma=3.0)
    return 1.6, animar


def toma_grito():
    """«¡Debajo de las mesas!»: la clase corre y se esconde."""
    _, ninos, asi = base_aula()
    y = profesora()
    y.poner((0.10, 0.75, 0), 0.0)
    xs = [-0.55, -0.05, 0.45, 0.85, -1.6, -2.1, 1.65, 2.1, -2.5, -1.3, 1.35, 2.5]
    orden = [2, 1, 3, 0, 4, 5, 6, 7, 8, 9, 10, 11]
    datos = []
    for i, n in enumerate(ninos):
        sx, sy, g = asi[i]
        x0 = xs[orden[i] if orden[i] < len(xs) else i]
        pas = (0.02 if sx < 0 else 0.10) if abs(sx) < 1.0 else math.copysign(2.15, sx)
        if i in (0, 3):
            pas = math.copysign(1.75, sx)
        P = [V((x0, 2.45, 0)), V((pas, 1.95, 0)), V((pas, sy + 0.12, 0)), V((sx, sy, 0))]
        L = [(b - a).length for a, b in zip(P, P[1:])]
        datos.append((n, P, L, g, 0.42 + 0.07 * (i % 5), i))

    def animar(t):
        for n, P, L, g, t0, i in datos:
            tot = sum(L)
            dur = 0.55 + tot * 0.20
            k = tramo(t, t0, t0 + dur)
            d = k * tot
            for a, b, l in zip(P, P[1:], L):
                if d <= l or b is P[-1]:
                    q = min(1.0, d / l) if l > 0 else 1.0
                    pos, dirr = a.lerp(b, q), (b - a)
                    break
                d -= l
            giro = math.atan2(dirr.x, -dirr.y) if 0 < k < 1 else (math.pi if k == 0 else g)
            ag = ease(t, t0 + dur - 0.22, t0 + dur + 0.05)
            if ag > 0:
                giro = giro + ((g - giro + math.pi) % (2 * math.pi) - math.pi) * ag
            vuelta = ease(t, 0.12, 0.36) if k == 0 else 0
            n.poner(pos, giro + vuelta * 0.9 * (1 if i % 2 else -1), 0.96)
            pie(n, t, 1.0 if 0 < k < 0.97 else 0.0, i * 1.3, agacha=ag, cara=dict(mira=(0, 0), boca='o' if i % 2 else 'abierta', ap=0.8, cejas=0.5, ceja_alto=0.08, parpado=0.0))
        gr = rebote(t, 0.02, 0.28)
        y.pose(cabeza=(-0.05, 0.06 * math.sin(t * 5), 0.25 * math.sin(t * 2.4)), manos=(V((-0.32, -0.1, 0.9)).lerp(V((-0.66, -0.38, 1.20 + 0.05 * math.sin(t * 11))), gr),
                                                                        V((0.32, -0.1, 0.9)).lerp(V((0.66, -0.38, 1.20 + 0.05 * math.cos(t * 11))), gr)),
               codos=((-0.4, 0.4, -1), (0.4, 0.4, -1)),
               cara=dict(mira=(0, -0.12), boca='abierta', ap=0.55 + 0.45 * abs(math.sin(t * 9)) if t < 1.5 else 0.25, cejas=0.35, ceja_alto=0.08, parpado=0.0))
        z = ease(t, 0, 3.0)
        camara((lerp(0.10, 0.05, z), lerp(-4.9, -5.2, z), lerp(1.55, 1.34, z)), (0.02, 0.5, lerp(1.00, 0.98, z)), 40, foco=5.2, diafragma=6)
    return 3.4, animar


def toma_onda():
    """La onda de choque recorre la avenida y revienta las ventanas."""
    vent = []
    c = Ciudad(6, filas=6, registro=vent)
    cielo('#2C6FC9', '#FFC59A', 0.95, '#C9B6C4')
    sol((-1.0, -0.65, -0.34), '#FFB26B', 6.0, 0.9)
    m = plastilina('#FFF6EC', rug=0.9, relieve=0.4, huellas=False, emite='#FFE3CF', emite_f=0.5)
    estela([(-17, 44, 23.0), (-3, 40, 18.6), (10, 36, 14.0)], 0.6, 1.1, m, 5, 54)
    bpy.context.view_layer.update()
    r = random.Random(6)
    vid = trozo_mat()
    rotas = []
    for pv, q in vent:
        p, d = q.matrix_world.translation.copy(), q.matrix_world.to_quaternion() @ V((0, -1, 0))
        if r.random() < 0.72:
            tz = []
            if p.y < 8:
                for _ in range(7):
                    o = torno([(0, -0.002), (0.030 * r.uniform(.5, 1.2), -0.002), (0.030 * r.uniform(.5, 1.2), 0.002), (0, 0.002)], vid, None, seg=3)
                    v = d * r.uniform(0.5, 1.5) + V((r.uniform(-.25, .25), r.uniform(-1.2, .1), r.uniform(-.2, .6)))
                    tz.append((o, v, V((r.uniform(-12, 12), r.uniform(-12, 12), 0))))
            rotas.append((pv, p, tz))
    polvo = [(bola_irregular(0.2, (0, 0, 0), plastilina('#FFFFFF', rug=0.9, relieve=0.3, huellas=False, emite='#FFF1E6', emite_f=0.25), None, i % 6, 0.45, 1.6), r.uniform(-1.9, 1.9),
              r.uniform(-.9, .9), r.random()) for i in range(46)]
    g = [transeunte(i, p, a) for i, (p, a) in enumerate((((-0.42, -0.75, 0.03), 2.9), ((0.34, -0.45, 0.03), 3.3)))]
    VEL, Y0 = 13.0, 19.0
    edif = [(b, b.location.copy()) for b in c.bloques]
    arb = [o for o in bpy.data.objects if o.type == 'EMPTY' and o.parent is None and 0.3 < abs(o.location.x) < 1.5 and o not in c.bloques]

    def animar(t):
        fr = Y0 - VEL * max(0.0, t - 0.25)  # posición del frente
        c.animar(t, 0.0)
        for pv, p, tz in rotas:
            dt = (p.y - fr) / VEL
            pv.hide_render = dt > 0
            for o, v, w in tz:
                o.hide_render = dt <= 0
                if dt > 0:
                    q = p + v * dt + V((0, 0, -2.2 * dt * dt))
                    q.z = max(q.z, 0.04)
                    o.location, o.rotation_euler = q, w * dt
        for o, x, h, f in polvo:
            y = fr + (0.2 + 1.5 * f) * (1 if f < 0.7 else 2.5)
            o.location = (x * (0.55 + 0.45 * f), y, 0.10 + (0.35 + h * 0.25) * (0.5 + f))
            e = 0.16 + 0.42 * f
            o.scale = (e, e, e * 0.8)
            o.rotation_euler = (t * 3 * f, t * 2, f * 6)
            o.hide_render = t < 0.25 or y < -2.4
        for b, p in edif:
            dt = (p.y - fr) / VEL
            a = 0.03 * math.exp(-4 * dt) * math.sin(dt * 45) if dt > 0 else 0
            b.location = p + V((a, a * 0.5, 0))
            b.rotation_euler = (0, a * 0.5, 0)
        for o in arb:
            dt = (o.location.y - fr) / VEL
            a = 0.55 * math.exp(-2.6 * dt) * math.cos(dt * 11) if dt > 0 else 0
            o.rotation_euler = (a, 0, o.rotation_euler.z)
        lleg = tramo(t, 0.25 + (Y0 + 0.6) / VEL, 0.45 + (Y0 + 0.6) / VEL)
        for i, p in enumerate(g):
            p.pose(cadera=(0, 0.02, p.pierna * (1 - 0.45 * lleg)), pecho=(0, -0.22 * lleg, p.pierna * (1 - 0.45 * lleg) + p.tronco * 0.96), cabeza=(0.3 * lleg - 0.3 * (1 - lleg), 0, 0),
                   manos=(V((-0.3, -0.05, 0.6)).lerp(V((-0.22, -0.20, 1.22)), lleg), V((0.3, -0.05, 0.6)).lerp(V((0.22, -0.20, 1.22)), lleg)),
                   cara=dict(boca='o', ap=0.8, cejas=0.4, parpado=0.8 * lleg))
        sac = 0.035 * math.exp(-3.2 * max(0, t - 1.75)) * (t > 1.70)
        camara((0.02 + sac * math.sin(t * 71), -2.7, 0.62 + sac * math.cos(t * 83)), (0.0, 6.0, 1.55), 25)
    return 2.8, animar


def toma_cristales():
    """Dentro del aula: los ventanales estallan a cámara lenta sobre los pupitres."""
    aula, ninos, asi = base_aula(cristales=False)
    for n, (x, y, g) in zip(ninos, asi):
        n.poner((x, y, 0), g, 0.96)
    vid = trozo_mat('#E6F5FF', (0.28, 0.90), 1.05)
    paneles = [Vidrio(Aula.AN * 0.98, Aula.AL * 0.98, (x, Aula.Y + 0.05, Aula.Z0 + Aula.AL / 2), vid, -1, 74, i + 3, 4.6) for i, x in enumerate(Aula.VENTANAS)]
    picos = aula.picos(trozo_mat('#BFE0F2', (0.62, 0.97), 1.0))
    r = random.Random(4)
    nv = plastilina('#FFFFFF', rug=0.9, relieve=0.2, huellas=False, emite='#EAF3FF', emite_f=0.25)
    copos = [(esfera(r.uniform(0.012, 0.045), (0, 0, 0), nv, seg=8), V((r.choice(Aula.VENTANAS) + r.uniform(-.7, .7), Aula.Y, 1.0 + r.random() * 1.7)),
              V((r.uniform(-1, 1), -r.uniform(2.5, 7.5), r.uniform(-.6, 1.6)))) for _ in range(150)]
    hojas = [(caja((0.21, 0.29, 0.004), (0, 0, 0), plastilina('#FFFDF4', relieve=0.1, huellas=False), None, 0), V((r.uniform(-1.6, 1.6), r.uniform(-1.4, 1.6), 0.95)),
              V((r.uniform(-.6, .6), -r.uniform(1.2, 2.8), r.uniform(1.5, 3.4))), V((r.uniform(-7, 7), r.uniform(-7, 7), r.uniform(-7, 7)))) for _ in range(12)]
    s = bpy.context.scene

    def animar(t):
        ts = max(0.0, t - 0.30)
        q = ts * 0.30 if ts > 0.12 else ts * 0.75  # golpe seco y luego cámara lenta
        q = 0.09 + (ts - 0.12) * 0.26 if ts > 0.12 else ts * 0.75
        for v in paneles:
            v.animar(q if ts > 0 else 0)
        aula.sin_copos(ts > 0)
        picos.hide_render = ts <= 0.05
        for o, p, v in copos:
            o.hide_render = ts <= 0
            o.location = p + v * q + V((0, 0, -2.0 * q * q))
        for o, p, v, w in hojas:
            o.hide_render = ts <= 0
            o.location, o.rotation_euler = p + v * q + V((0, 0, -3.0 * q * q)), w * q
        aula.viento(t, 1.15 * rebote(t, 0.30, 0.75) * (1 - 0.25 * ease(t, 1.5, 3)))
        for i, n in enumerate(ninos):
            agachado(n, t, i * 1.7, tapa=True, mira=(0, -0.2), boca='triste' if i % 2 else 'o', ap=0.6, parpado=1.0 if ts > 0.05 else 0.1, cejas=0.9, cabeza=(0.25 * ease(t, .3, .5), 0, 0))
        s.view_settings.exposure = 0.9 * max(0.0, 1 - abs(t - 0.36) * 7)
        sac = 0.04 * math.exp(-4 * ts) * (ts > 0)
        z = ease(t, 0, 3)
        camara((0.05 + sac * math.sin(t * 90), lerp(-5.0, -4.7, z) + sac, 1.10 + sac * math.cos(t * 77)), (0.02, 0.5, 1.12), 36, foco=5.0, diafragma=7)
    return 2.9, animar


def toma_calle_rota():
    """Después: fachadas sin cristales, gente atendida y una ambulancia."""
    Ciudad(2, filas=6, rotas=0.62)
    cielo('#3B7BCB', '#F6CDB2', 1.0, '#C9B6C4')
    sol((-1.0, -0.30, -0.42), '#FFC08A', 6.0, 0.9)
    m = plastilina('#FFF6EC', rug=0.9, relieve=0.4, huellas=False, emite='#FFE3CF', emite_f=0.5)
    estela([(-17, 44, 25.0), (-3, 40, 20.6), (10, 36, 16.0)], 0.9, 1.6, m, 5, 50)
    r = random.Random(12)
    vid = trozo_mat()
    trozos = []
    for _ in range(230):
        s = r.choice((-1, 1))
        y = r.uniform(-1.6, 9)
        a, b, x = r.uniform(.012, .035), r.uniform(.012, .035), s * r.uniform(0.62, 1.25)
        trozos.append((a, b, x, y, pisar(x, y, 0.0) + 0.004 + r.random() * 0.006, (r.uniform(-.25, .25), r.uniform(-.25, .25), r.random() * 6)))
    for a, b, x, y, z, giro in trozos:
        torno([(0, -0.002), (a, -0.002), (b, 0.002), (0, 0.002)], vid, None, (x, y, z), giro, seg=3)
    amb, luces = ambulancia((0.30, 0.62, 0.02), 0.0)
    az = punto((0.30, 0.4, 0.55), '#3E8BFF', 3.0, 0.05)
    g = []
    for i, (x, y, a) in enumerate(((0.66, -0.62, -0.95), (0.86, -0.50, 0.7), (0.98, 0.02, -0.5), (0.72, 0.62, -0.7), (0.60, 1.25, -0.4))):
        p = transeunte(i, (x, y, pisar(x, y)), a)
        g.append((p, i))
    for p, i in g:
        if i in (0, 2):  # venda en la frente
            R = p.R
            tubo([V((math.sin(k) * 1.10, -math.cos(k) * 1.06, 0.40 - 0.10 * (1 - math.cos(k)))) * R for k in [j * math.pi / 5 for j in range(10)]], R * 0.12,
                 plastilina('#FFFFFF', relieve=0.6), p.craneo, cerrado=True)
    manta = plastilina('#F2B632', relieve=0.6)
    torno(suave([(0, 0), (0.42, 0), (0.36, 0.35), (0.30, 0.62), (0.14, 0.74), (0, 0.74)]), manta, g[2][0].raiz, (0, 0.03, 0.30))

    def animar(t):
        f = int(t * 5) % 2
        for k, l in enumerate(luces):
            l.scale = [v * (1.0 if f == k else 0.35) for v in (0.038, 0.022, 0.022)]
        az.data.energy = 5.0 if f else 1.5
        az.location.x = 0.27 + (0.10 if f else -0.10)
        for p, i in g:
            h = p.alto
            m = {0: ((-0.18, -0.24, h - 0.10), (0.30, -0.05, 0.6)), 1: ((-0.30, -0.30, 1.05), (0.20, -0.42, 1.15 + 0.03 * math.sin(t * 6)))}.get(i, ((-0.26, -0.2, 0.8), (0.26, -0.2, 0.8)))
            p.pose(cabeza=(0.10 if i != 3 else -0.25, 0.05 * math.sin(t * 2 + i), 0.12 * math.sin(t * 1.4 + i)), manos=m,
                   cara=dict(boca='triste' if i != 1 else 'recta', cejas=0.6, parpado=0.18, mira=(0, 0)))
        z = ease(t, -0.4, 4.8)
        camara((lerp(-0.42, -0.30, z), lerp(-2.35, -1.95, z), lerp(0.30, 0.36, z)), (lerp(0.90, 1.02, z), 0.6, lerp(0.64, 0.60, z)), 30, foco=1.9, diafragma=1.6)
    return 4.4, animar


def toma_ilesos():
    """«¿Y los niños?» Chispa asoma… y van saliendo todos."""
    aula, ninos, asi = base_aula(cristales=False, dia=0.9)
    vid = trozo_mat('#E6F5FF', (0.28, 0.90), 1.05)
    aula.sin_copos()
    aula.picos(trozo_mat('#BFE0F2', (0.62, 0.97), 1.0))
    for i, x in enumerate(Aula.VENTANAS):
        Vidrio(Aula.AN * 0.98, Aula.AL * 0.98, (x, Aula.Y + 0.05, Aula.Z0 + Aula.AL / 2), vid, -1, 60, i + 3, 4.6).animar(9.0)
    ch = Chispa(0.24)
    r = random.Random(3)
    nv = plastilina('#FFFFFF', rug=0.9, relieve=0.2, huellas=False, emite='#EAF3FF', emite_f=0.25)
    copos = [(esfera(r.uniform(0.010, 0.022), (0, 0, 0), nv, seg=8), r.uniform(-2, 2), r.random(), r.uniform(0.3, 2.6)) for _ in range(70)]

    def animar(t):
        aula.viento(t, 0.22 + 0.08 * math.sin(t * 3))
        for o, x, f, z in copos:
            q = (f + t * 0.16) % 1
            o.location = (x + 0.15 * math.sin(t * 2 + f * 9), 3.1 - 5.5 * q, z * (1 - 0.6 * q) + 0.1 * math.sin(t * 1.5 + x))
        for i, (n, (x, y, g)) in enumerate(zip(ninos, asi)):
            t0 = 1.25 + 0.11 * ((i * 5) % 12)
            k = rebote(t, t0, t0 + 0.38)
            ks = ease(t, t0, t0 + 0.32)
            fuera = V((x, y, 0)).lerp(V((x + (0.10 if x > 0 else -0.10) * 0, y - 0.46, 0)), ks)
            n.poner(fuera, g, 0.96)
            alza = ks
            manos = [V((-0.30, -0.08, 0.50)).lerp(V((-0.34, -0.10, 1.16 + 0.05 * math.sin(t * 9 + i))), alza if i % 3 != 1 else 0.15),
                     V((0.30, -0.08, 0.50)).lerp(V((0.34, -0.10, 1.16 + 0.05 * math.cos(t * 9 + i))), alza if i % 3 != 2 else 0.15)]
            pie(n, t, 0, i, manos=manos if ks > 0 else None, agacha=max(0.0, 1 - k), cabeza=(0, 0.05 * math.sin(t * 3 + i), 0.1 * math.sin(i)),
                cara=dict(boca='risa' if ks > 0.5 and i % 2 else ('sonrisa' if ks > 0.5 else 'recta'), ap=0.62, cejas=0.4 * (1 - ks), ceja_alto=0.08 * ks, parpado=0.0 if (t + i * 0.3) % 2.3 > 0.09 else 1.0))
        e = rebote(t, 0.0, 0.32)
        sale = ease(t, 1.15, 1.5)
        ch.poner((0.02, -1.95, lerp(-0.62, 0.0, e)), 0.35 * math.sin(t * 3.4) * (1 - sale))
        ch.pose(alto=0.04 * abs(math.sin(t * 8)) * sale, inclina=(0, 0.08 * math.sin(t * 4), 0), manos=((-0.36, -0.1, lerp(0.30, 0.62, sale)), (0.36, -0.1, lerp(0.30, 0.62, sale))),
                cara=dict(mira=(0.5 * math.sin(t * 3.4) * (1 - sale), 0.05), cejas=0.6 * (1 - sale), ceja_alto=0.10, parpado=0.0, **habla('chispa', t, 0.15, 0.95, 'recta' if t < 1.4 else 'sonrisa')))
        z = ease(t, 0.8, 3.8)
        camara((0.03, lerp(-4.7, -5.25, z), lerp(0.95, 1.30, z)), (0.02, 0.2, lerp(1.12, 1.30, z)), 38, foco=lerp(2.9, 3.6, z), diafragma=5)
    return 4.0, animar


def toma_puertas():
    """Ella corre a abrir las puertas de dentro… que son de cristal."""
    cielo('#3E86D8', '#FFD2B0', 0.6, '#D9C4C8')
    luz_puerta = sol((0.25, -1.0, -0.42), '#FFC58E', 7.0, 1.0)
    suelo = caja((6, 9, 0.08), (0, 0, -0.04), madera('#D79B5C', '#9C5F33', 0.8, tablas=0.16, rug=0.35), None, 0)
    crema, verde, bl = plastilina('#F6E7C8', relieve=0.12, escala=0.6, huellas=False), plastilina('#7FBFA6', relieve=0.12, escala=0.6, huellas=False), \
        plastilina('#FBF8F0', rug=0.4, relieve=0.12, huellas=False)
    for s in (-1, 1):
        caja((2.0, 0.18, 1.0), (s * 2.0, 0, 0.5), verde, None, 0)
        caja((2.0, 0.18, 2.4), (s * 2.0, 0, 2.2), crema, None, 0)
        caja((0.12, 0.26, 2.42), (s * 1.02, 0, 1.21), bl, None, 0.02)
    caja((2.0, 0.18, 1.0), (0, 0, 2.90), crema, None, 0)
    caja((2.16, 0.25, 0.12), (0, 0, 2.40), bl, None, 0.02)
    hojas, pan = [], []
    pinta = plastilina('#5FA9D4', rug=0.4, relieve=0.2, huellas=False, brillo=0.3)
    vid = trozo_mat()
    lat = liso('#D9B24A', 0.25, 0.9)
    for s in (-1, 1):
        pv = vacio(None, (s * 0.96, 0, 0))
        w = 0.94
        for dx in (0.05, w - 0.05):
            caja((0.10, 0.07, 2.30), (-s * dx, 0, 1.17), pinta, pv, 0.02)
        for z, h in ((0.10, 0.18), (0.95, 0.10), (2.27, 0.10)):
            caja((w - 0.02, 0.063, h), (-s * w / 2, 0, z), pinta, pv, 0.02)
        caja((w - 0.14, 0.03, 0.72), (-s * w / 2, 0, 0.54), plastilina('#4C93BF', relieve=0.2, huellas=False), pv, 0.01)
        cilindro(0.022, 0.16, (-s * (w - 0.09), -0.07, 1.10), lat, pv, bisel=0.008, seg=14)
        pan.append(Vidrio(w - 0.18, 1.22, (-s * w / 2, 0, 1.61), vid, -1, 58, 3 + s, 3.0, padre=pv))
        hojas.append(pv)
    # aula al otro lado
    caja((6, 0.1, 3.4), (0, 5.2, 1.7), crema, None, 0)
    for x in (-1.5, 1.5):
        caja((1.6, 0.06, 1.8), (x, 5.12, 1.95), luz_mat('#9FD0FF', 0.9), None, 0.01)
        for d in (-0.8, 0, 0.8):
            caja((0.08, 0.10, 1.9), (x + d, 5.08, 1.95), bl, None, 0.01)
    for i, (x, yy) in enumerate(((-1.35, 2.6), (1.4, 2.8))):
        pupitre((x, yy, 0), 0, i)
    y = profesora()
    area((0.4, -3.6, 2.6), (0, 0, 1.2), (2.2, 1.6), '#FFE9D2', 170)
    contra = area((0, 2.6, 2.6), (0, 0, 1.3), (1.6, 1.0), '#FFD9A8', 70)
    s = bpy.context.scene

    def animar(t):
        k = ease(t, 0.70, 2.30)
        ts = max(0.0, t - 2.85)  # «de cristal»
        q = ts * 0.8 if ts < 0.10 else 0.08 + (ts - 0.10) * 0.27
        for v in pan:
            v.animar(q if ts > 0 else 0)
        for sg, h in zip((-1, 1), hojas):
            h.rotation_euler = (0, 0, sg * (0.07 * ease(t, 2.50, 2.85)))
        cor = ease(t, 0.55, 0.80) * (1 - ease(t, 2.05, 2.30))
        a = math.sin(t * 16)
        L = y.pierna
        y.poner((-0.50, lerp(3.4, 0.62, k), 0), 0.0)
        cub = rebote(t, 2.85, 3.05)
        cad = V((0, 0, L + 0.02 + 0.05 * abs(math.cos(t * 16)) * cor))
        pec = cad + V((0, -0.14 * cor - 0.06 + 0.16 * cub, y.tronco * 0.98))
        mI = V((-0.24, -0.30 - 0.15 * a * cor, 1.05)).lerp(V((-0.10, -0.52, 1.12)), ease(t, 2.05, 2.40)).lerp(V((-0.16, -0.30, 1.52)), cub)
        mD = V((0.24, -0.30 + 0.15 * a * cor, 1.05)).lerp(V((0.12, -0.52, 1.12)), ease(t, 2.05, 2.40)).lerp(V((0.18, -0.34, 1.44)), cub)
        y.pose(cadera=cad, pecho=pec, cabeza=(0.18 * cub, -0.10 * cub, 0.30 * cub), manos=(mI, mD),
               pies=((-0.10, -a * 0.25 * cor, 0.06), (0.10, a * 0.25 * cor, 0.06)),
               cara=dict(mira=(0, -0.05), boca='o' if t > 2.8 else 'recta', ap=0.8, cejas=0.7, ceja_alto=0.05, parpado=0.05 + 0.95 * cub))
        s.view_settings.exposure = 0.8 * max(0.0, 1 - abs(t - 2.90) * 8)
        sac = 0.03 * math.exp(-4 * ts) * (ts > 0)
        z = ease(t, 0, 4)
        camara((-0.30 + sac * math.sin(t * 90), lerp(-3.7, -2.9, z), 1.40 + sac * math.cos(t * 70)), (-0.44, 0, 1.10), 40, foco=lerp(4.0, 3.3, z), diafragma=6)
    _ = suelo, luz_puerta, contra
    return 4.0, animar


def venda_brazo(y: Persona):
    """Venda en la mano y el antebrazo izquierdos (los cortes reales fueron en la mano izquierda y el muslo)."""
    m = plastilina('#FFFFFF', relieve=0.7, escala=1.6)
    e = y.brazos[1].ext  # +X local = izquierda del personaje visto de frente
    for i in range(5):
        torno([(0.052, -0.016), (0.060, -0.008), (0.060, 0.008), (0.052, 0.016)], m, e, (0, 0, 0.055 - i * 0.030), (0.10 * (-1) ** i, 0.08, 0), seg=20)


def toma_patio():
    """Los saca a todos a la calle, bajo la estela."""
    cielo('#2C78D6', '#CFE2F4', 1.05, '#E9D3C4')
    sol((-0.75, 0.75, -0.42), '#FFC58E', 7.5, 0.9)
    area((1.5, -6, 3), (0, 0, 1), (3, 2), '#DCEBFF', 60)
    terreno(40, 40, 120, 0.10, nieve(), (0, 8, 0), frec=0.5, funcion=lambda x, y, z: z * min(1.0, 0.25 + abs(x) / 3))
    esc = vacio(None, (0, 9.0, 0))
    lad, bl = plastilina('#E9A877', relieve=0.25, escala=0.4, huellas=False), plastilina('#FBF8F0', rug=0.4, relieve=0.12, huellas=False)
    caja((13, 3, 6.4), (0, 1.5, 3.2), lad, esc, 0.08)
    caja((13.4, 3.4, 0.30), (0, 1.5, 6.5), bl, esc, 0.06)
    for i in range(12):
        esfera(0.9, (-6 + i * 1.1, 1.3, 6.65), nieve(), esc, esc=(1.1, 1.9, 0.45), seg=18)
    r = random.Random(1)
    vid = trozo_mat()
    for f in range(2):
        for c in range(-3, 4):
            if f == 0 and c == 0:
                continue
            x, z = c * 1.75, 1.9 + f * 2.6
            caja((1.32, 0.16, 1.62), (x, 0, z), bl, esc, 0.03)
            caja((1.14, 0.14, 1.44), (x, -0.03, z), liso('#1A2233', 0.9), esc, 0.01)
            caja((0.07, 0.16, 1.44), (x, -0.05, z), bl, esc, 0.01)
            for _ in range(5):
                a = r.random() * 6.28
                torno([(0, 0), (r.uniform(.08, .16), 0), (0, r.uniform(.3, .55))], vid, esc, (x + math.cos(a) * 0.52, -0.11, z + math.sin(a) * 0.66), (0, -a - math.pi / 2, 0), seg=3)
            for i in range(4):
                esfera(0.15, (x - 0.5 + i * 0.33, -0.16, z - 0.80), nieve(), esc, esc=(1.4, 0.9, 0.4), seg=12)
    caja((1.7, 0.2, 2.5), (0, 0, 1.25), bl, esc, 0.03)
    caja((1.4, 0.2, 2.25), (0, -0.04, 1.15), liso('#3A2A22', 0.9), esc, 0.01)
    for i in range(6):
        abeto((r.choice((-1, 1)) * r.uniform(3.4, 5.5), r.uniform(4.5, 8), 0), r.uniform(2.4, 3.4), semilla=i)
    estela([(-24, 60, 17.5), (-4, 60, 24.0), (26, 60, 33)], 1.3, 2.3, plastilina('#FFF6EC', rug=0.9, relieve=0.4, huellas=False, emite='#FFE3CF', emite_f=0.55), 2, 54)
    y = profesora()
    venda_brazo(y)
    gor = ['#E2475A', '#3E8FD0', '#F2B632', '#4FAF6E', '#8C6BD1', '#EF7B3C', '#3FB6B2', '#F2607F', '#E2475A', '#3E8FD0']
    nin = []
    for i, (x, yy) in enumerate(((-0.52, -0.35), (0.62, -0.30), (-1.05, 0.35), (1.15, 0.45), (-0.55, 1.0), (0.60, 1.15), (-1.3, 1.7), (1.35, 1.9), (0.0, 2.2), (-0.7, 2.6))):
        piel, _, ropa, bajo, zap = ALUMNOS[i % 8]
        n = Persona(1.12, 0.20, piel, ('gorro', gor[i]), ALUMNOS[(i + 3) % 8][2], bajo, zap)
        nin.append((n, V((x, yy, 0)), i))
    cop = [(esfera(r.uniform(0.010, 0.024), (0, 0, 0), plastilina('#FFFFFF', relieve=0.1, huellas=False, emite='#FFFFFF', emite_f=0.3), seg=8), r.uniform(-2.5, 2.5), r.uniform(-3, 5),
            r.random()) for _ in range(120)]
    masc = [Chispa(0.24), Topo(0.23), Bit(0.22)]
    esfera(1.3, (0.03, -1.95, -0.05), nieve(), esc=(2.8, 0.36, 0.16), seg=48)

    def animar(t):
        av = lerp(0.0, 1.25, ease(t, -0.8, 3.0))
        an = 1 - ease(t, 2.3, 3.0)
        for o, x, yy, f in cop:
            q = (f + t * 0.10) % 1
            o.location = (x + 0.2 * math.sin(t + f * 20), yy, 3.6 * (1 - q))
        a = math.sin(t * 8)
        y.poner((0.04, 0.90 - av, 0), 0)
        cad = V((0, 0, y.pierna + 0.02 + 0.02 * abs(a) * an))
        y.pose(cadera=cad, cabeza=(0.02, 0.03 * a, 0.18 * math.sin(t * 1.6)), manos=((-0.44, -0.16, 0.95), (0.20, -0.32, 1.08)), pies=((-0.10, -a * 0.18 * an, 0.06), (0.10, a * 0.18 * an, 0.06)),
               cara=dict(mira=(0.1, -0.15), boca='sonrisa', cejas=0.35, ceja_alto=0.04, parpado=0.12 if (t % 2.2) > 0.1 else 1.0))
        for n, p, i in nin:
            n.poner(p - V((0, av, 0)), 0.12 * math.sin(i * 2.3), 0.96)
            sal = ease(t, 2.4, 2.9) if i % 2 == 0 else 0
            br = math.sin((t * 0.5) * 17 + i * 1.1) * 0.12 * an
            mm = [(-0.235, -0.05 - br, 0.36), V((0.235, -0.05 + br, 0.36))]
            if sal:
                mm = [mm[0], mm[1].lerp(V((0.36, -0.12, 1.15 + 0.06 * math.sin(t * 10 + i))), sal)]
            pie(n, t * 0.5, 0.55 * an, i * 1.1, manos=mm, cabeza=(-0.05, 0.05 * math.sin(t * 3 + i), 0.12 * math.sin(i * 1.9)),
                cara=dict(boca=('sonrisa', 'risa', 'sonrisa')[i % 3], ap=0.60, ceja_alto=0.05, parpado=0.04 if (t + i * 0.31) % 2.4 > 0.09 else 1.0))
        for k, m in enumerate(masc):
            en = rebote(t, 2.15 + 0.12 * k, 2.55 + 0.12 * k)
            m.poner(((-0.72, 0.05, 0.78)[k], -1.75 + 0.05 * (k == 1), lerp(-0.95, 0.13, en)), (0.12, 0, -0.12)[k])
            ola = V((0.36, -0.12, 0.66 + 0.06 * math.sin(t * 11 + k)))
            m.pose(alto=0.03 * abs(math.sin(t * 7 + k)), inclina=(0, 0.05 * math.sin(t * 5 + k), 0), manos=((-0.34, -0.08, 0.24), ola) if k != 1 else None,
                   cara=dict(ceja_alto=0.08, parpado=0.0, **(habla('chispa', t, 3.0, 6.0) if k == 0 else dict(boca='sonrisa'))))
        z = ease(t, 0, 3.4)
        camara((lerp(0.55, 0.05, z), lerp(-4.4, -5.2, z), lerp(1.45, 1.70, z)), (0.02, 1.5, lerp(0.93, 0.83, z)), 28)
    return 6.4, animar


def toma_portada():
    """Portada (foto fija): los niños y Chispa a cubierto y los ventanales estallando detrás (Yulia no: estaba en las puertas)."""
    aula, ninos, asi = base_aula(cristales=False, n_mesas=4)
    for n, (x, y, g) in zip(ninos, asi):
        n.poner((x, y, 0), g, 0.96)
    ch = Chispa(0.225)
    ch.poner((0.03, -1.70, 0), 0.0)
    vid = trozo_mat('#F4FBFF', (0.50, 1.0), 1.25)
    paneles = [Vidrio(Aula.AN * 0.98, Aula.AL * 0.98, (x, Aula.Y + 0.05, Aula.Z0 + Aula.AL / 2), vid, -1, 74, i + 3, 4.6) for i, x in enumerate(Aula.VENTANAS)]
    punto((0.0, 2.3, 1.7), '#FFB560', 95, 0.30)  # contraluz cálido: recorta a Yulia y enciende los cristales
    area((0.0, -4.2, 1.2), (0.0, -1.2, 0.6), (2.2, 1.2), '#FFE4C4', 34)
    r = random.Random(12)
    cerca = []  # esquirlas grandes entre la cámara y la ventana (por encima de las mesas; nunca sobre una cara)
    for i in range(26):
        s = -1 if i % 2 else 1
        x, yy, zz = s * r.uniform(0.42, 1.25), r.uniform(-1.9, 0.9), r.uniform(1.15, 2.05)
        e = r.uniform(0.05, 0.13)
        o = torno([(0, -0.004), (e, -0.004), (e * 0.9, 0.004), (0, 0.004)], vid, None, seg=3 + i % 2)
        o.location, o.rotation_euler, o.scale = (x, yy, zz), (r.uniform(0.7, 2.2), r.uniform(-1, 1), r.uniform(0, 6)), (1, r.uniform(0.45, 0.9), 1)
        cerca.append(o)

    def animar(t):
        for v in paneles:
            v.animar(t)
        aula.viento(t, 0.75)
        for i, n in enumerate(ninos):
            agachado(n, 0.5 + i * 0.01, i * 1.7 + 0.4, tapa=True, mira=(0.25 if i == 1 else -0.25, 0.30), boca=('o', 'abierta')[i % 2], ap=0.75, parpado=0.0, cejas=0.8,
                     cabeza=(-0.10, 0, 0.10 * (1 if i == 1 else -1)))
        ch.pose(alto=0.0, inclina=(0.06, 0.05, 0.0), manos=((-0.27, -0.17, 0.30), (0.27, -0.17, 0.30)),
                cara=dict(mira=(0.10, 0.42), cejas=0.7, ceja_alto=0.12, parpado=0.0, boca='abierta', ap=1.0, ancho=0.34))
        bpy.context.scene.view_settings.exposure = -0.35
        camara((0.03, -4.35, 0.86), (0.03, 0.5, 1.22), 39, foco=2.9, diafragma=9)
    _ = cerca
    return 0.2, animar


TOMAS = {'portada': toma_portada, 'misterio': toma_misterio, 'cerca': toma_cerca, 'chispa_mesa': toma_chispa_mesa, 'ciudad': toma_ciudad, 'bolido': toma_bolido, 'chispa_calle': toma_chispa_calle,
         'roca': toma_roca, 'estallido': toma_estallido, 'fachada': toma_fachada, 'ninos_ventana': toma_ninos_ventana, 'yulia': toma_yulia, 'topo': toma_topo, 'grito': toma_grito,
         'onda': toma_onda, 'cristales': toma_cristales, 'calle_rota': toma_calle_rota, 'ilesos': toma_ilesos, 'puertas': toma_puertas, 'patio': toma_patio}


VOCES = Path(__file__).resolve().parents[1] / 'public/short-13/visemas_tomas.json'  # lo escribe generar_episodio.py


def preparar(nombre, pct, muestras):
    limpiar()
    motor(pct, muestras)
    camara((0, -5, 1), (0, 0, 1))
    if VOCES.exists():
        VISEMAS.update(json.loads(VOCES.read_text(encoding='utf-8')).get(nombre, {}))
    return TOMAS[nombre]()


def main():
    modo, nombre = sys.argv[1:3]
    if modo == 'foto':
        t, sal = float(sys.argv[3]), sys.argv[4]
        pct, mu = int(sys.argv[5]) if len(sys.argv) > 5 else 40, int(sys.argv[6]) if len(sys.argv) > 6 else 16
        t0 = time.time()
        _, animar = preparar(nombre, pct, mu)
        animar(t)
        t1 = time.time()
        render(sal)
        print(f'escena {t1 - t0:.1f}s · render {time.time() - t1:.1f}s')
    else:
        carpeta = sys.argv[3]
        pct, mu = int(sys.argv[4]) if len(sys.argv) > 4 else 100, int(sys.argv[5]) if len(sys.argv) > 5 else 24
        os.makedirs(carpeta, exist_ok=True)
        dur, animar = preparar(nombre, pct, mu)
        a, b = int(sys.argv[6]) if len(sys.argv) > 6 else 0, int(sys.argv[7]) if len(sys.argv) > 7 else round(dur * FPS)
        for f in range(a, b):
            ruta = f'{carpeta}/{f:04d}.png'
            if os.path.exists(ruta):
                continue
            t0 = time.time()
            hervir(f // 2)
            animar(f / FPS)
            render(ruta)
            print(f'{nombre} {f + 1}/{b} {time.time() - t0:.1f}s', flush=True)


if __name__ == '__main__':
    main()
