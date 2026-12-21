"""Decorados del Short 13 (Cheliábinsk, 15-feb-2013): aula y ciudad nevada en maqueta."""

from __future__ import annotations

import math
import random

from taller import *  # noqa: F403
from taller import _obj
from figuras import Persona

RUSO = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
ALUMNOS = [  # piel, pelo, ropa, pantalón, zapatos
    ('#F6CDB0', ('coletas', '#D9A441'), '#F2607F', '#5A6FB0', '#8C3B4A'),
    ('#EDB58C', ('corto', '#4A2E1F'), '#F2B632', '#3E5C8A', '#4A3B34'),
    ('#F3C9A8', ('tazon', '#C76B2E'), '#4AA3DF', '#6B5B4A', '#2B2B33'),
    ('#F6D2B8', ('largo', '#5B3423'), '#9B6BD6', '#4B4B6B', '#C24A5E'),
    ('#D9A074', ('rizos', '#2A1B18'), '#53B26B', '#4A4F6B', '#3A2B2B'),
    ('#F3C6A5', ('flequillo', '#E0B45C'), '#EF7B3C', '#36506B', '#5A3B2B'),
    ('#F0BE98', ('coletas', '#7A3B22'), '#3FB6B2', '#7A4B6B', '#43306B'),
    ('#EFC09C', ('corto', '#2B211E'), '#D9475A', '#46506B', '#2B2B33'),
]


def alumno(i: int, esc: float = 1.0) -> Persona:
    piel, pelo, ropa, bajo, zap = ALUMNOS[i % len(ALUMNOS)]
    p = Persona(1.12, 0.20, piel, pelo, ropa, bajo, zap)
    p.poner((0, 0, 0), 0, esc)
    return p


def profesora() -> Persona:
    return Persona(1.66, 0.20, '#F6CBAA', ('moño', '#A84A26'), '#23967A', '#E3B596', '#8C2F45', falda='#46407A', chaqueta='#FFF4E2', iris='#3F8A54',
                   cuello='#F6CBAA')


def pupitre(loc, giro=0.0, cosas=0, padre=None, alto=0.86, ancho=1.15):
    p = vacio(padre, loc, (0, 0, giro))
    met = liso('#6E8A86', 0.35, 0.3)
    caja((ancho, 0.52, 0.045), (0, 0, alto), madera('#E8B878', '#B97E45'), p, 0.018)
    for sx in (-1, 1):
        x = sx * (ancho / 2 - 0.07)
        tubo([(x, -0.20, 0.0), (x, -0.20, alto - 0.03), (x, 0.20, alto - 0.03), (x, 0.20, 0.0)], 0.017, met, p, suavizar=False)
    tubo([(-ancho / 2 + 0.07, 0.20, 0.30), (ancho / 2 - 0.07, 0.20, 0.30)], 0.014, met, p, suavizar=False)
    r = random.Random(cosas)
    z = alto + 0.023
    libros = ['#D9475A', '#3E7CB1', '#F2B632', '#53B26B', '#9B6BD6']
    for k in range(r.choice((1, 2, 3))):
        caja((0.22, 0.29, 0.035), (-0.30 + r.uniform(-.03, .03), r.uniform(-.03, .05), z + 0.018 + 0.036 * k), plastilina(libros[(cosas + k) % 5]), p, 0.008,
             (0, 0, r.uniform(-.25, .25)))
    caja((0.24, 0.31, 0.010), (0.16, -0.02, z + 0.005), plastilina('#FFFDF4', relieve=0.1, huellas=False), p, 0.003, (0, 0, r.uniform(-.2, .2)))
    cilindro(0.009, 0.19, (0.33, -0.05, z + 0.010), plastilina('#F2B632'), p, (math.pi / 2, 0, r.uniform(-.6, .6)), 0.003, 12)
    if cosas % 2:
        esfera(0.055, (0.42, 0.12, z + 0.05), plastilina('#D93A3A', brillo=0.6), p)
        tubo([(0.42, 0.12, z + 0.095), (0.43, 0.12, z + 0.13)], 0.006, plastilina('#5B3423'), p, suavizar=False)
    return p


def radiador(x, y, padre=None, n=9):
    m = plastilina('#E9E4D8', rug=0.35, brillo=0.3)
    for i in range(n):
        tubo([(x + (i - (n - 1) / 2) * 0.10, y, 0.16), (x + (i - (n - 1) / 2) * 0.10, y, 0.66)], 0.036, m, padre, suavizar=False)
    for z in (0.18, 0.64):
        tubo([(x - n * 0.052, y, z), (x + n * 0.052, y, z)], 0.022, m, padre, suavizar=False)


def copo(r, loc, padre=None):
    m = plastilina('#FFFFFF', relieve=0.1, huellas=False)
    e = vacio(padre, loc)
    for k in range(6):
        a = k * math.pi / 3
        d = V((math.cos(a), 0, math.sin(a)))
        tubo([(0, 0, 0), d * r], r * 0.06, m, e, suavizar=False, res=1)
        for s in (-1, 1):
            b = V((math.cos(a + s * 0.8), 0, math.sin(a + s * 0.8)))
            tubo([d * r * 0.55, d * r * 0.55 + b * r * 0.32], r * 0.05, m, e, suavizar=False, res=1)
    return e


class Aula:
    """Aula con tres ventanales al fondo (y=+3.2). Cámara mirando hacia +Y. `rota` deja los marcos sin cristal."""

    Y = 3.2
    VENTANAS = (-2.05, 0.0, 2.05)
    AN, AL, Z0 = 1.62, 1.85, 0.98

    def __init__(self, cristales=True, plantas=True, trasera=False):
        Y, AN, AL, Z0 = self.Y, self.AN, self.AL, self.Z0
        techo = 3.35
        o = caja((8.4, 9.0, 0.08), (0, -0.8, -0.04), madera('#D79B5C', '#9C5F33', 0.8, tablas=0.16, rug=0.35), None, 0)
        o.rotation_euler = (0, 0, 0)
        crema, verde, blanco = plastilina('#F6E7C8', relieve=0.12, escala=0.6, huellas=False), plastilina('#7FBFA6', relieve=0.12, escala=0.6, huellas=False), \
            plastilina('#FBF8F0', rug=0.4, relieve=0.12, huellas=False)
        # pared del fondo por piezas (deja los huecos)
        caja((8.4, 0.22, Z0 - 0.02), (0, Y + 0.11, (Z0 - 0.02) / 2), verde, None, 0)
        caja((8.4, 0.22, techo - Z0 - AL), (0, Y + 0.11, (techo + Z0 + AL) / 2), crema, None, 0)
        bordes = [-4.2] + [v for x in self.VENTANAS for v in (x - AN / 2, x + AN / 2)] + [4.2]
        for a, b in zip(bordes[::2], bordes[1::2]):
            caja((b - a, 0.22, AL + 0.02), ((a + b) / 2, Y + 0.11, Z0 + AL / 2), crema, None, 0)
        for s in (-1, 1):
            caja((0.1, 9.0, Z0), (s * 4.25, -0.8, Z0 / 2), verde, None, 0)
            caja((0.1, 9.0, techo - Z0), (s * 4.25, -0.8, (techo + Z0) / 2), crema, None, 0)
            caja((0.05, 9.0, 0.05), (s * 4.19, -0.8, Z0), blanco, None, 0.01)
        caja((8.4, 9.0, 0.1), (0, -0.8, techo + 0.05), plastilina('#FBF6EA', relieve=0.1, huellas=False), None, 0)
        caja((8.4, 0.05, 0.05), (0, Y - 0.02, Z0 - 0.09), blanco, None, 0.01)
        self.cristales = []
        self.cortinas = []  # (objeto, puntos base, lado)
        for x in self.VENTANAS:
            zc = Z0 + AL / 2
            for dx in (-AN / 2, 0, AN / 2):
                caja((0.075, 0.10, AL + 0.07), (x + dx, Y + 0.05, zc), blanco, None, 0.02)
            for dz in (-AL / 2, AL * 0.17, AL / 2):
                caja((AN + 0.07, 0.093, 0.075), (x, Y + 0.05, zc + dz), blanco, None, 0.02)
            caja((AN + 0.26, 0.34, 0.06), (x, Y - 0.06, Z0 - 0.03), blanco, None, 0.02)
            if cristales:
                self.cristales.append(caja((AN, 0.008, AL), (x, Y + 0.06, zc), cristal(), None, 0))
            radiador(x, Y - 0.14)
            for s, k in ((-1, 0), (1, 1)):
                n = 5
                pts = [(x + s * (AN / 2 + 0.03 + 0.05 * i), Y - 0.10 - 0.03 * (i % 2)) for i in range(n)]
                for px, py in pts:
                    base = [V((px, py, Z0 + AL + 0.18)), V((px + s * 0.012, py, Z0 + AL * 0.5)), V((px + s * 0.03, py, Z0 - 0.22))]
                    self.cortinas.append((tubo(base, 0.042, plastilina('#F2A65A', relieve=0.5), None, [0.8, 1.0, 1.15]), base, s))
            caja((AN + 0.75, 0.05, 0.05), (x, Y - 0.12, Z0 + AL + 0.21), madera('#B97E45', '#7A4B2B'), None, 0.02)
        # pared trasera con pizarra (se ve en los contraplanos); en el resto no la ve la cámara, que está detrás, pero sí rebota la luz
        tiza = plastilina('#F4F4EE', rug=0.9, relieve=0.3, huellas=False)
        atras = [
            caja((8.4, 0.1, techo), (0, -5.35, techo / 2), crema, None, 0),
            caja((8.4, 0.06, Z0), (0, -5.28, Z0 / 2), verde, None, 0),
            caja((3.3, 0.07, 1.45), (0, -5.24, 1.80), madera('#B97E45', '#7A4B2B'), None, 0.02),
            caja((3.12, 0.05, 1.28), (0, -5.21, 1.80), plastilina('#2F5D4E', rug=0.8, relieve=0.12, huellas=False), None, 0.01),
            texto('15 · 02 · 2013', 0.26, tiza, (0.55, -5.175, 2.12), (math.pi / 2, 0, math.pi), grosor=0.002),
            texto('7 + 5 = 12', 0.24, tiza, (0.75, -5.175, 1.70), (math.pi / 2, 0, math.pi), grosor=0.002),
        ]
        for o in atras:
            o.visible_camera = trasera
        r = random.Random(4)
        if not cristales:
            for x in self.VENTANAS:  # nieve que ha entrado en el alféizar
                for _ in range(5):
                    esfera(0.10, (x + r.uniform(-.7, .7), Y - 0.08, Z0 + 0.01), nieve(), esc=(1.6, 1.2, 0.35), seg=14)
        self.copos = []  # copos de papel pegados al cristal: se van con él (ver `sin_copos`)
        for x in (-2.45, -1.7, -0.38, 0.42, 1.68, 2.46):
            self.copos.append(copo(0.13 + r.random() * 0.05, (x, Y + 0.03, Z0 + AL * (0.62 + 0.26 * r.random()))))
        for x, c in ((-0.62, 0), (1.42, 1), (-2.7, 2)) if plantas else ():
            self.planta((x, Y - 0.10, Z0), c)
        # reloj a las 9:20
        e = vacio(None, (1.02, Y - 0.03, 2.62))
        cilindro(0.23, 0.05, (0, 0, 0), plastilina('#D9475A', brillo=0.4), e, (math.pi / 2, 0, 0))
        cilindro(0.195, 0.02, (0, -0.025, 0), plastilina('#FFFDF4', relieve=0.05, huellas=False), e, (math.pi / 2, 0, 0))
        for i in range(12):
            a = i * math.pi / 6
            esfera(0.011, (math.sin(a) * 0.165, -0.037, math.cos(a) * 0.165), liso('#22202B'), e)
        for ang, l, g in ((math.radians(280), 0.095, 0.012), (math.radians(120), 0.14, 0.009)):
            tubo([(0, -0.045, 0), (math.sin(ang) * l, -0.045, math.cos(ang) * l)], g, liso('#22202B'), e, suavizar=False)
        # dibujos de los niños entre ventanas
        cols = ['#5DB7DE', '#F28AB0', '#F2C94C', '#7BC47F']
        for i, (x, z) in enumerate(((-1.02, 2.55), (-1.05, 2.10), (1.03, 2.08), (-1.0, 1.62), (1.0, 1.62))):
            caja((0.30, 0.012, 0.36), (x, Y - 0.012, z), plastilina('#FFFDF4', relieve=0.1, huellas=False), None, 0.004, (0, r.uniform(-.08, .08), 0))
            esfera(0.07, (x + r.uniform(-.05, .05), Y - 0.02, z + 0.06), plastilina(cols[i % 4]), None, esc=(1, 0.12, 1))
            caja((0.16, 0.01, 0.07), (x, Y - 0.02, z - 0.09), plastilina(cols[(i + 1) % 4]), None, 0.004)
        for x in (-1.02, 1.02):
            for y in (1.6, -1.2):
                caja((0.26, 1.3, 0.07), (x * 1.6, y, techo - 0.14), luz_mat('#FFF1D8', 1.1), None, 0.02)

    def sin_copos(self, quitar=True):
        for e in self.copos:
            for o in e.children:
                o.hide_render = quitar

    def picos(self, mat, n=17):
        """Restos de cristal en punta que quedan sujetos al marco después de estallar."""
        r = random.Random(9)
        an, al, vs, fs = self.AN * 0.98, self.AL * 0.98, [], []
        for x in self.VENTANAS:
            for _ in range(n):
                lado, anc, lar = r.randrange(4), r.uniform(0.05, 0.13), r.uniform(0.10, 0.34)
                q = r.uniform(-0.5, 0.5) * ((an if lado < 2 else al) - 2 * anc)
                des, y = r.uniform(-0.10, 0.10), self.Y + 0.05
                tri = [(q - anc, 0.0), (q + anc, 0.0), (q + des, lar)]
                pts = [((u, -al / 2 + v), (u, al / 2 - v), (-an / 2 + v, u), (an / 2 - v, u))[lado] for u, v in tri]
                k = len(vs)
                vs += [(x + a, y + g, self.Z0 + self.AL / 2 + b) for g in (-0.004, 0.004) for a, b in pts]
                fs += [(k, k + 1, k + 2), (k + 5, k + 4, k + 3)] + [(k + a, k + (a + 1) % 3, k + (a + 1) % 3 + 3, k + a + 3) for a in range(3)]
        me = bpy.data.meshes.new('picos')
        me.from_pydata(vs, [], fs)
        return _obj('picos', me, mat)

    def viento(self, t, fuerza):
        """Hincha las cortinas hacia dentro (-Y)."""
        for i, (o, b, s) in enumerate(self.cortinas):
            a = fuerza * (0.75 + 0.25 * math.sin(t * 7 + s * 0.8 + b[0].x * 0.9 + (i % 7) * 0.10))  # los pliegues van juntos (sueltos parecían dedos)
            mover_tubo(o, [b[0], b[1] + V((s * 0.10 * a, -0.42 * a, 0.10 * a)), b[2] + V((s * 0.22 * a, -1.05 * a, 0.75 * a))], [0.8, 1.0, 1.15])

    @staticmethod
    def planta(loc, c=0):
        e = vacio(None, loc)
        torno([(0, 0), (0.075, 0), (0.105, 0.15), (0.115, 0.15), (0.115, 0.18), (0.09, 0.18), (0.085, 0.16), (0, 0.16)], plastilina(['#C8643C', '#3E7CB1', '#E0B050'][c]), e)
        r = random.Random(c)
        for i in range(11):
            a = i * 2.4
            h, d = 0.18 + r.random() * 0.20, 0.08 + r.random() * 0.12
            tubo([(0, 0, 0.15), (math.cos(a) * d * 0.4, math.sin(a) * d * 0.4, 0.15 + h * 0.7), (math.cos(a) * d, math.sin(a) * d, 0.15 + h)], 0.024,
                 plastilina('#4E9E5A' if i % 2 else '#6DBB62'), e, [0.4, 1.0, 0.5])


def estela(puntos, r0, r1, mat, semilla=1, n=70, dos=True, padre=None):
    """Estela de humo como algodón: dos hileras de bolas irregulares que se ensanchan (la real fue doble)."""
    r = random.Random(semilla)
    P = [V(p) for p in puntos]
    sal = []

    def pt(t):
        x = t * (len(P) - 1)
        i = min(int(x), len(P) - 2)
        return P[i].lerp(P[i + 1], x - i)
    eje = (P[-1] - P[0]).normalized()
    lat = eje.cross(V((0, 1, 0))).normalized()
    for i in range(n):
        t = i / (n - 1)
        rad = r0 + (r1 - r0) * t
        for s in ((-1, 1) if dos else (0,)):
            c = pt(t) + lat * s * rad * 0.62 + V((r.uniform(-.3, .3), r.uniform(-.3, .3), r.uniform(-.3, .3))) * rad
            o = bola_irregular(rad * r.uniform(0.8, 1.15), c, mat, padre, semilla=i % 6, amp=0.45, frec=1.5, sub=3,
                               rot=(r.random() * 6, r.random() * 6, r.random() * 6))
            sal.append((t, o))
    return sal


def bloque(loc, plantas=5, tramos=3, color='#E0A878', giro=0.0, padre=None, semilla=0, u=0.30, encendidas=0.35, balcones=True, frentes=(0, 1, 2, 3), registro=None, rotas=0.0):
    """Edificio de viviendas en maqueta: rejilla de ventanas, balcones y tejado con nieve. u = altura de planta."""
    e = vacio(padre, loc, (0, 0, giro))
    r = random.Random(semilla)
    an, fo, al = tramos * u * 2.6, u * 3.0, plantas * u + u * 0.35
    caja((an, fo, al), (0, 0, al / 2), plastilina(color, relieve=0.25, escala=0.8, huellas=False), e, u * 0.06)
    caja((an + u * 0.16, fo + u * 0.16, u * 0.30), (0, 0, al + u * 0.10), plastilina('#CFC6BC', relieve=0.2), e, u * 0.05)
    for k in range(int(an / u * 1.1)):
        x = -an / 2 + u * 0.4 + k * (an - u * 0.8) / max(1, int(an / u * 1.1) - 1)
        esfera(u * 0.62, (x, r.uniform(-.1, .1) * fo, al + u * 0.22), nieve(), e, esc=(1.25, fo / u * 0.86, r.uniform(0.36, 0.5)), seg=16)
    marco, osc, cal = plastilina('#F4EFE6', relieve=0.1, huellas=False), liso('#2C3E57', 0.12, brillo=0.8), luz_mat('#FFC46B', 2.0)
    for f in frentes:
        largo = an if f % 2 == 0 else fo
        cols = max(1, int(largo / (u * 1.18)))
        for p in range(plantas):
            for c in range(cols):
                x = (c + 0.5) / cols * largo - largo / 2
                z = u * (p + 0.72)
                w, h = u * 0.56, u * 0.60
                if f == 0:
                    pos, rz = (x, -fo / 2, z), 0.0
                elif f == 1:
                    pos, rz = (an / 2, x, z), math.pi / 2
                elif f == 2:
                    pos, rz = (-x, fo / 2, z), math.pi
                else:
                    pos, rz = (-an / 2, -x, z), -math.pi / 2
                q = vacio(e, pos, (0, 0, rz))
                caja((w, u * 0.07, h), (0, 0, 0), marco, q, u * 0.02, seg=1)
                luz = r.random() < encendidas
                rota = r.random() < rotas
                if registro is not None or rota:
                    caja((w * 0.78, u * 0.05, h * 0.78), (0, -u * 0.014, 0), liso('#10131C', 0.9), q, 0, seg=1)
                if rota:
                    for _ in range(3):  # picos de cristal que quedan en el marco
                        a = r.random() * 6.28
                        torno([(0, 0), (u * 0.05, 0), (0, u * 0.24)], trozo_mat(), q, (math.cos(a) * w * 0.34, -u * 0.045, math.sin(a) * h * 0.34),
                              (0, -a - math.pi / 2, 0), seg=3)
                else:
                    pv = caja((w * 0.80, u * 0.05, h * 0.80), (0, -u * 0.022, 0), cal if luz else osc, q, u * 0.01, seg=1)
                    if registro is not None:
                        registro.append((pv, q))
                esfera(u * 0.16, (0, -u * 0.07, -h * 0.52), nieve(), q, esc=(w / u * 3.2, 0.6, 0.45), seg=10)
                if balcones and f == 0 and c % 3 == 1 and p > 0:
                    caja((w * 1.45, u * 0.42, u * 0.36), (0, -u * 0.21, -h * 0.55), plastilina(['#7FA8C9', '#D98A6B', '#8FB996'][(p + semilla) % 3]), q, u * 0.03, seg=1)
                    esfera(u * 0.2, (0, -u * 0.24, -h * 0.55 + u * 0.19), nieve(), q, esc=(w * 1.45 / u * 2.3, 1.0, 0.4), seg=10)
    return e


def abeto(loc, h=0.8, padre=None, semilla=0):
    e = vacio(padre, loc, (0, 0, semilla))
    cilindro(h * 0.05, h * 0.25, (0, 0, h * 0.10), plastilina('#6B4630'), e, seg=12)
    for i in range(4):
        z, r = h * (0.18 + i * 0.19), h * (0.31 - i * 0.062)
        torno([(0, 0), (r * 0.7, -0.01 * h), (r, 0.0), (r * 0.94, 0.035 * h), (r * 0.18, 0.27 * h), (0, 0.29 * h)], plastilina('#2F6B4F', relieve=0.7, escala=2), e, (0, 0, z), seg=14)
        torno([(0, 0.10 * h), (r * 0.80, 0.075 * h), (r * 0.78, 0.10 * h), (r * 0.16, 0.285 * h), (0, 0.31 * h)], nieve(), e, (0, 0, z), seg=14)
    return e


def farola(loc, h=0.75, padre=None, giro=0.0, luz=2.5):
    e = vacio(padre, loc, (0, 0, giro))
    m = liso('#3B4252', 0.4, 0.4)
    tubo([(0, 0, 0), (0, 0, h * 0.8), (h * 0.08, 0, h * 0.97), (h * 0.26, 0, h)], h * 0.018, m, e)
    esfera(h * 0.06, (h * 0.28, 0, h * 0.985), luz_mat('#FFD79A', luz), e, esc=(1.5, 1, 0.5), seg=14)
    esfera(h * 0.06, (h * 0.28, 0, h * 1.01), nieve(), e, esc=(1.7, 1.1, 0.5), seg=12)
    return e


def ambulancia(loc, giro=0.0, padre=None, u=0.30):
    e = vacio(padre, loc, (0, 0, giro))
    bl, ro = plastilina('#FBFBF6', rug=0.35, brillo=0.6), plastilina('#E2362F', rug=0.35, brillo=0.6)
    caja((u * 0.72, u * 1.25, u * 0.72), (0, u * 0.18, u * 0.52), bl, e, u * 0.07, seg=4)
    caja((u * 0.70, u * 0.55, u * 0.42), (0, -u * 0.62, u * 0.36), bl, e, u * 0.10, seg=4)
    caja((u * 0.60, u * 0.10, u * 0.22), (0, -u * 0.62, u * 0.62), liso('#2C3E57', 0.1, brillo=1), e, u * 0.04, seg=3)
    caja((u * 0.735, u * 1.70, u * 0.09), (0, u * 0.0, u * 0.36), ro, e, u * 0.02, seg=2)
    for s in (-1, 1):
        caja((u * 0.02, u * 0.30, u * 0.10), (s * u * 0.365, u * 0.25, u * 0.62), ro, e, 0.002, seg=1)
        caja((u * 0.02, u * 0.10, u * 0.30), (s * u * 0.365, u * 0.25, u * 0.62), ro, e, 0.002, seg=1)
        for y in (-0.55, 0.5):
            cilindro(u * 0.14, u * 0.12, (s * u * 0.32, y * u, u * 0.14), liso('#22252E', 0.7), e, (0, math.pi / 2, 0), 0.01, 16)
        esfera(u * 0.055, (s * u * 0.22, -u * 0.90, u * 0.30), luz_mat('#FFF0C4', 6.0), e, seg=12)
    luces = [esfera(u * 0.09, (s * u * 0.20, -u * 0.30, u * 0.94), luz_mat('#3E8BFF', 14.0), e, esc=(1.4, 0.8, 0.8), seg=14) for s in (-1, 1)]
    return e, luces


def coche(loc, color='#D9475A', giro=0.0, padre=None, u=0.30, faros=True):
    e = vacio(padre, loc, (0, 0, giro))
    m = plastilina(color, rug=0.35, brillo=0.6)
    caja((u * 0.62, u * 1.35, u * 0.27), (0, 0, u * 0.27), m, e, u * 0.09, seg=4)
    caja((u * 0.54, u * 0.74, u * 0.24), (0, u * 0.05, u * 0.48), liso('#2C3E57', 0.1, brillo=1), e, u * 0.09, seg=4)
    caja((u * 0.55, u * 0.60, u * 0.06), (0, u * 0.05, u * 0.60), nieve(), e, u * 0.028, seg=3)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cilindro(u * 0.12, u * 0.10, (sx * u * 0.29, sy * u * 0.42, u * 0.12), liso('#22252E', 0.7), e, (0, math.pi / 2, 0), 0.01, 16)
        esfera(u * 0.055, (sx * u * 0.20, -u * 0.67, u * 0.30), luz_mat('#FFF0C4', 6.0 if faros else 0.8), e, seg=12)
        esfera(u * 0.045, (sx * u * 0.22, u * 0.67, u * 0.30), luz_mat('#FF3B30', 2.5), e, seg=12)
    return e


def chimenea(loc, h=2.2, padre=None):
    e = vacio(padre, loc)
    for i in range(6):
        a, b = 0.17 - 0.012 * i, 0.17 - 0.012 * (i + 1)
        torno([(0, 0), (a, 0), (b, h / 6), (0, h / 6)], plastilina('#F2EDE4' if i % 2 else '#C9473B'), e, (0, 0, h / 6 * i), seg=20)
    return e
