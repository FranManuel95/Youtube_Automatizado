"""Muñecos de plastilina articulados: personas (niños y adultos) y las mascotas Chispa, Topo y Bit.

Cada muñeco tiene una raíz (`self.raiz`) y un método `pose(...)` que coloca articulaciones en coordenadas locales:
frente = -Y, arriba = Z. Los codos y rodillas se resuelven solos (dos huesos).
"""

from __future__ import annotations

import math

import bpy  # noqa: F401  isort: skip
import bmesh
from mathutils import Euler, Vector

from taller import (_malla, _obj, bola_irregular, caja, cilindro, esfera, liso, luz_mat, mover_tubo, plastilina, suave, torno, tubo,
                    vacio)

V = Vector


def dos_huesos(a: Vector, c: Vector, l1: float, l2: float, polo: Vector) -> tuple[Vector, Vector]:
    """Devuelve (codo, mano) alcanzando `c` desde `a` con huesos l1 y l2, doblando hacia `polo`."""
    d = c - a
    dist = max(1e-4, min(d.length, (l1 + l2) * 0.998))
    u = d.normalized() if d.length > 1e-6 else V((0, 0, -1))
    c = a + u * dist
    x = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist)
    h = math.sqrt(max(0.0, l1 * l1 - x * x))
    p = polo - u * polo.dot(u)
    p = p.normalized() if p.length > 1e-5 else V((1, 0, 0))
    return a + u * x + p * h, c


def _casquete(R: float, frente: float, lado: float, nuca: float, grosor: float, onda: float = 0.0, semilla: int = 0):
    """Pelo: cáscara gruesa sobre la cabeza, recortada por una línea de nacimiento distinta delante, a los lados y detrás."""
    def linea(a):  # a = ángulo desde el frente (0) a la nuca (pi)
        t = abs(a) / math.pi
        z = frente + (lado - frente) * min(1, t * 2) if t < 0.5 else lado + (nuca - lado) * (t - 0.5) * 2
        return z + onda * math.sin(a * 7 + semilla)

    def hacer(bm):
        nu, nv = 56, 14
        ext, inte = [], []
        for i in range(nu):
            a = 2 * math.pi * i / nu
            d = V((math.sin(a), -math.cos(a), 0))
            aa = a if a <= math.pi else a - 2 * math.pi
            z0 = linea(aa)
            t0 = math.asin(max(-0.95, min(0.95, z0)))
            fe, fi = [], []
            for j in range(nv + 1):
                t = t0 + (math.pi / 2 - t0) * j / nv
                borde = min(1.0, j / 2.2)
                rr = 1.0 + grosor * (0.35 + 0.65 * math.sin(borde * math.pi / 2)) + 0.012 * math.sin(a * 19 + j * 0.3)
                p = (d * math.cos(t) + V((0, 0, math.sin(t))))
                fe.append(p * rr)
                fi.append(p * 0.97)
            ext.append(fe)
            inte.append(fi)
        ve = [[bm.verts.new(p * R) for p in f[:-1]] for f in ext]
        vi = [bm.verts.new(f[0] * R) for f in inte]
        top = bm.verts.new(V((0, 0, R * (1 + grosor))))
        for i in range(nu):
            k = (i + 1) % nu
            for j in range(nv - 1):
                bm.faces.new((ve[i][j], ve[k][j], ve[k][j + 1], ve[i][j + 1]))
            bm.faces.new((ve[i][nv - 1], ve[k][nv - 1], top))
            bm.faces.new((vi[i], vi[k], ve[k][0], ve[i][0]))
    return _malla(f'casq{R}{frente}{lado}{nuca}{grosor}{onda}{semilla}', hacer)


def _parpado(R: float):
    def hacer(bm):
        bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=R)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -1e-4], context='VERTS')
    return _malla(f'parp{round(R, 4)}', hacer)


def _tapa(ang: float):
    """Casquete de esfera unidad alrededor de -Y (iris y pupila: siempre por encima del blanco del ojo)."""
    def hacer(bm):
        n, m = 28, 6
        c = bm.verts.new((0, -1, 0))
        an = [[bm.verts.new((math.sin(ang * j / m) * math.cos(2 * math.pi * i / n), -math.cos(ang * j / m),
                             math.sin(ang * j / m) * math.sin(2 * math.pi * i / n))) for i in range(n)] for j in range(1, m + 1)]
        for i in range(n):
            k = (i + 1) % n
            bm.faces.new((c, an[0][i], an[0][k]))
            for j in range(m - 1):
                bm.faces.new((an[j][i], an[j + 1][i], an[j + 1][k], an[j][k]))
    return _malla(f'tapa{ang}', hacer)


class Cara:
    """Ojos con párpados, cejas, nariz y boca sobre una cabeza elipsoidal de radio R (centrada en `padre`)."""

    def __init__(self, padre, R, piel, esc=(1.0, 0.95, 1.04), ojo=0.24, sep=0.36, alto=0.10, nariz=0.13, cejas='#3A2A22',
                 mejillas='#F0927F', color_nariz=None, boca_z=-0.42, iris=None, pupila=0.56):
        self.R, self.esc, self.padre, self.boca_z = R, esc, padre, boca_z
        self.piel = plastilina(piel, relieve=0.16, escala=0.8)
        self.ojos, self.pup, self.parp, self.cejas, self.brillos, self.pest = [], [], [], [], [], []
        blanco, negro = liso('#FBFBF6', 0.18, brillo=0.6), liso('#120E14', 0.12, brillo=1.0)
        self.rojo = ojo * R
        for s in (-1, 1):
            c = self.sup(s * sep, alto, 0.86)
            o = esfera(self.rojo, c, blanco, padre)
            piv = vacio(padre, c)
            if iris:
                _obj('iris', _tapa(0.62), liso(iris, 0.2, brillo=1), piv, esc=self.rojo * 1.012)
            _obj('pupila', _tapa(0.36 if iris else pupila), negro, piv, esc=self.rojo * 1.022)
            self.brillos.append(esfera(self.rojo * 0.13, (self.rojo * 0.22, -self.rojo * 0.98, self.rojo * 0.26), luz_mat('#FFFFFF', 1.6), piv))
            lid = _obj('parpado', _parpado(self.rojo * 1.09), self.piel, padre, c)
            arco = [(math.cos(a) * self.rojo * 1.10, -math.sin(a) * self.rojo * 1.10, 0) for a in (0.35, 0.80, 1.20, 1.57, 1.94, 2.34, 2.79)]
            self.pest.append(tubo(arco, R * 0.030, plastilina('#3A2420', huellas=False), lid, radios=[0.4, 0.9, 1.1, 1.15, 1.1, 0.9, 0.4]))
            self.ojos.append(o)
            self.pup.append(piv)
            self.parp.append(lid)
            ce = tubo([(0, 0, 0)] * 3, R * 0.055, plastilina(cejas, huellas=False), padre)
            self.cejas.append(ce)
            self.sep, self.alto = sep, alto
        if nariz:
            esfera(nariz * R, self.sup(0, -0.10, 1.03), plastilina(color_nariz or piel), padre, esc=(1.05, 0.95, 0.9))
        for s in (-1, 1):
            if mejillas:
                n = self.sup(s * 0.60, -0.24, 0.965)
                esfera(R * 0.15, n, plastilina(mejillas, huellas=False), padre, esc=(1, 0.35, 0.8), rot=(0, 0, s * 0.72))
        self.linea = tubo([(0, 0, 0)] * 5, R * 0.035, plastilina('#6B2A2A', huellas=False), padre)
        self.hueco = esfera(1, (0, 0, 0), liso('#3A0D12', 0.5), padre)
        self.lengua = esfera(1, (0, 0, 0), liso('#E8606A', 0.4), padre)
        self.dientes = esfera(1, (0, 0, 0), liso('#FFFDF5', 0.25), padre)
        self.expresion()

    def sup(self, x: float, z: float, k: float = 1.0) -> Vector:
        """Punto de la superficie de la cara (x, z en radios) escalado por k."""
        ex, ey, ez = self.esc
        y = math.sqrt(max(0.02, 1 - (x / ex) ** 2 - (z / ez) ** 2)) * ey
        return V((x, -y, z)) * self.R * k

    def expresion(self, mira=(0.0, 0.0), parpado=0.12, cejas=0.0, ceja_alto=0.0, boca='sonrisa', ap=0.0, ancho=0.34):
        """mira=(yaw, pitch) rad; parpado 0 abierto…1 cerrado; cejas >0 preocupado, <0 enfadado; boca: sonrisa/recta/triste/abierta/risa/o."""
        for i, s in enumerate((-1, 1)):
            self.pup[i].rotation_euler = (-mira[1], 0, mira[0])
            self.parp[i].rotation_euler = (-1.12 + 1.75 * parpado, cejas * s * 0.22, 0)
            # con el ojo cerrado, el destello asomaría por encima del párpado («ojos ciegos»): se cambia por la línea de pestañas
            self.brillos[i].hide_render, self.pest[i].hide_render = parpado > 0.5, parpado <= 0.7
            z = self.alto + 0.36 + ceja_alto
            pts = []
            for t in (-1, 0, 1):
                x = s * self.sep + t * 0.17
                dz = -s * t * cejas * 0.11 + (0.03 if t == 0 else 0)
                pts.append(self.sup(x, z + dz, 1.03))
            mover_tubo(self.cejas[i], pts, [0.75, 1.1, 0.75])
        abierta = boca in ('abierta', 'o')
        oculto = V((0, 0, 0))
        if boca == 'risa':  # boca de alegría: dientes arriba bien visibles y comisuras hacia arriba (la 'abierta', bajo la nariz, parecía un bigote)
            w, h = ancho * 0.92 * self.R, max(0.25, ap) * 0.40 * self.R
            c = self.sup(0, self.boca_z - 0.05, 0.965)
            self.hueco.location, self.hueco.scale = c, (w, 0.10 * self.R, h)
            self.lengua.location, self.lengua.scale = c + V((0, -0.045 * self.R, -h * 0.52)), (w * 0.60, 0.085 * self.R, h * 0.42)
            self.dientes.location, self.dientes.scale = c + V((0, -0.085 * self.R, h * 0.46)), (w * 0.80, 0.080 * self.R, h * 0.36)
            self.hueco.rotation_euler = self.dientes.rotation_euler = self.lengua.rotation_euler = (0.42, 0, 0)
            pts = [self.sup(t * ancho * 1.12, self.boca_z + 0.085 * t * t + 0.055 - 0.05, 1.0) for t in (-1, -0.55, 0, 0.55, 1)]
            mover_tubo(self.linea, pts, [0.8, 0.6, 0.45, 0.6, 0.8])
        elif abierta:
            w = ancho * (0.62 if boca == 'o' else 1.0) * self.R
            h = max(0.05, ap) * 0.34 * self.R
            c = self.sup(0, self.boca_z, 0.965)
            self.hueco.location, self.hueco.scale = c, (w, 0.10 * self.R, h)
            self.hueco.rotation_euler = (0.42, 0, 0)
            self.lengua.location = c + V((0, -0.035 * self.R, -h * 0.55))
            self.lengua.scale = (w * 0.62, 0.075 * self.R, h * 0.42)
            self.dientes.location = c + V((0, -0.045 * self.R, h * 0.62))
            self.dientes.scale = (w * 0.66, 0.06 * self.R, min(h * 0.26, 0.05 * self.R)) if boca == 'abierta' else oculto
            self.dientes.rotation_euler = self.lengua.rotation_euler = (0.42, 0, 0)
            mover_tubo(self.linea, [(0, 0, 0)] * 5, [0] * 5)
        else:
            for o in (self.hueco, self.lengua, self.dientes):
                o.scale = oculto
            k = {'sonrisa': 0.13, 'recta': 0.0, 'triste': -0.11}[boca]
            pts = [self.sup(t * ancho, self.boca_z + k * (t * t - 0.4), 1.0) for t in (-1, -0.55, 0, 0.55, 1)]
            mover_tubo(self.linea, pts, [0.7, 1, 1.1, 1, 0.7])


class Miembro:
    """Brazo o pierna de dos huesos con mano o zapato."""

    def __init__(self, raiz, r, mat, l1, l2, polo, extremo):
        self.t = tubo([(0, 0, 0)] * 3, r, mat, raiz)
        self.l1, self.l2, self.polo, self.ext = l1, l2, V(polo), extremo

    def poner(self, a, c, polo=None, giro=None, radios=(1.12, 1.0, 0.86)):
        m, fin = dos_huesos(V(a), V(c), self.l1, self.l2, V(polo) if polo else self.polo)
        mover_tubo(self.t, [V(a), m, fin], list(radios))
        self.ext.location = fin
        self.ext.rotation_mode = 'QUATERNION'
        self.ext.rotation_quaternion = Euler(giro).to_quaternion() if giro is not None else (fin - m).to_track_quat('-Z', 'Y')
        return m, fin


def _mano(raiz, r, mat, lado, dedos=4):
    e = vacio(raiz)
    esfera(r, (0, 0, -r * 0.75), mat, e, esc=(0.95, 0.55, 1.05))
    for i in range(dedos):
        x = (i - (dedos - 1) / 2) * r * 1.6 / dedos
        tubo([(x * 0.8, 0, -r * 1.2), (x * 1.15, -r * 0.05, -r * 1.75), (x * 1.3, -r * 0.18, -r * 2.15)], r * 0.27, mat, e, [1, 1, 0.85])
    tubo([(-lado * r * 0.6, 0, -r * 0.5), (-lado * r * 1.1, -r * 0.2, -r * 0.95), (-lado * r * 1.25, -r * 0.3, -r * 1.3)], r * 0.3, mat, e)
    return e


def _zapato(raiz, r, color, suela='#F2EDE4'):
    e = vacio(raiz)
    esfera(r, (0, -r * 0.75, -r * 0.05), plastilina(color, brillo=0.25), e, esc=(0.92, 1.75, 0.80))
    esfera(r, (0, -r * 0.75, -r * 0.52), plastilina(suela, huellas=False), e, esc=(1.0, 1.85, 0.36))
    return e


class Persona:
    """Figura de plastilina de altura `alto`; `R` es el radio de la cabeza (cabezones: 0.19-0.21)."""

    def __init__(self, alto=1.12, R=0.20, piel='#F2BE98', pelo=('corto', '#5A3825'), ropa='#E2574C', bajo='#3E5C8A', zapatos='#4A3B34',
                 falda=None, cuello='#FFFFFF', gafas=False, padre=None, cejas=None, chaqueta=None, iris=None):
        self.raiz = vacio(padre)
        self.alto, self.R = alto, R
        adulto = alto > 1.4
        util = alto - 2 * R
        self.pierna = util * (0.52 if adulto else 0.46)
        self.tronco = util - self.pierna - 0.02
        self.hombro = self.tronco * (0.34 if adulto else 0.42)
        g = self.tronco
        mr = plastilina(ropa)
        w = self.hombro
        perfil = suave([(0.0, -0.04 * g), (w * 0.86, -0.02 * g), (w * 1.0, 0.18 * g), (w * 0.92, 0.5 * g), (w * 0.95, 0.76 * g),
                        (w * 0.70, 0.95 * g), (w * 0.36, 1.03 * g), (0.0, 1.05 * g)])
        self.torso = torno(perfil, mr, self.raiz, esc=(1, 0.80, 1))
        if chaqueta:  # rebeca abierta: pechera clara, solapas y botones
            esfera(w, (0, -w * 0.16, 0.52 * g), plastilina(chaqueta, relieve=0.2), self.torso, esc=(0.56, 1.02, 0.56 * g / w))
            for s in (-1, 1):
                tubo([(s * w * 0.50, -w * 0.86, 0.02 * g), (s * w * 0.46, -w * 0.92, 0.35 * g), (s * w * 0.40, -w * 0.86, 0.66 * g), (s * w * 0.40, -w * 0.52, 0.95 * g)],
                     w * 0.085, mr, self.torso)
            for k in range(3):
                esfera(w * 0.055, (w * 0.47, -w * 1.0, (0.14 + 0.18 * k) * g), liso('#FFF3D6', 0.3), self.torso)
            tubo([(w * 0.50 * math.sin(a), -w * 0.62 * math.cos(a) - w * 0.04, 0.94 * g - 0.10 * g * math.cos(a)) for a in [i * math.pi / 5 for i in range(10)]],
                 w * 0.045, liso('#E8475A', 0.3, brillo=0.8), self.torso, cerrado=True)
        self.cuello = torno([(0, 0), (w * 0.44, 0), (w * 0.50, w * 0.10), (w * 0.44, w * 0.20), (0, w * 0.20)], plastilina(cuello), self.torso,
                            loc=(0, 0, 0.94 * g))
        self.falda = None
        if falda:
            f = self.pierna
            self.falda = torno(suave([(0, 0.02), (w * 0.88, 0.02), (w * 1.05, -0.18 * f), (w * 1.42, -0.74 * f), (w * 1.46, -0.80 * f), (0, -0.76 * f)][::-1]),
                               plastilina(falda), self.raiz, esc=(1, 1.0, 1))
        rb, rp = w * 0.29, w * 0.36
        mp = plastilina(piel)
        self.lb, self.lp = g * (0.56 if adulto else 0.62), self.pierna * (0.49 if falda else 0.53)
        self.brazos = [Miembro(self.raiz, rb, mr, self.lb, self.lb, (s * 1, 0.8, -0.5), _mano(self.raiz, rb * 1.02, mp, s)) for s in (-1, 1)]
        mb = plastilina(bajo)
        self.piernas = [Miembro(self.raiz, rp, mb, self.lp, self.lp, (s * 0.15, -1, 0.1), _zapato(self.raiz, rp * 1.12, zapatos))
                        for s in (-1, 1)]
        self.cab = vacio(self.raiz)
        self.nuca = tubo([(0, 0, 0)] * 2, w * 0.30, mp, self.raiz, suavizar=False)
        esc = (1.0, 0.95, 1.04)
        c = vacio(self.cab, (0, 0, R * 0.86))
        self.craneo = c
        esfera(R, (0, 0, 0), plastilina(piel, relieve=0.16, escala=0.5), c, esc=esc, seg=48)
        for s in (-1, 1):
            esfera(R * 0.2, (s * R * 0.98, R * 0.05, -R * 0.06), mp, c, esc=(0.45, 0.8, 1.1))
        self.cara = Cara(c, R, piel, esc, cejas=cejas or pelo[1], iris=iris)
        self._pelo(c, R, *pelo)
        if gafas:
            for s in (-1, 1):
                pc = self.cara.sup(s * 0.37, 0.09, 1.12)
                tubo([pc + V((math.cos(a) * R * 0.29, 0, math.sin(a) * R * 0.27)) for a in [i * math.pi / 5 for i in range(10)]], R * 0.028,
                     liso('#7A2E3A', 0.3, brillo=0.8), c, cerrado=True)
                tubo([pc + V((s * R * 0.29, 0, 0)), (s * R * 1.0, -R * 0.45, R * 0.12), (s * R * 1.04, R * 0.05, R * 0.06)], R * 0.024,
                     liso('#7A2E3A', 0.3, brillo=0.8), c)
            tubo([self.cara.sup(-0.09, 0.12, 1.12), self.cara.sup(0, 0.15, 1.13), self.cara.sup(0.09, 0.12, 1.12)], R * 0.024,
                 liso('#7A2E3A', 0.3, brillo=0.8), c)
        self.pose()

    def _pelo(self, c, R, estilo, color):
        m = plastilina(color, rug=0.45, relieve=0.5)
        def mechon(p, r, esc=(1, 1, 1), rot=(0, 0, 0)):
            return esfera(R * r, V(p) * R, m, c, esc=esc, rot=rot)
        if estilo in ('corto', 'flequillo', 'tazon'):
            f = {'corto': 0.52, 'flequillo': 0.38, 'tazon': 0.42}[estilo]
            _obj('pelo', _casquete(R, f, 0.12 if estilo != 'tazon' else -0.2, -0.45, 0.13, 0.05, 1), m, c, esc=(1.02, 0.98, 1.05))
            if estilo == 'corto':
                for i, (x, a) in enumerate(((-0.42, 0.5), (-0.14, 0.25), (0.16, -0.1), (0.44, -0.4))):
                    mechon((x, -0.70 + abs(x) * 0.3, 0.80 - abs(x) * 0.25), 0.24, (0.75, 1.25, 0.6), (0.5, a, 0))
        elif estilo == 'coletas':
            _obj('pelo', _casquete(R, 0.44, 0.10, -0.42, 0.12, 0.04, 2), m, c, esc=(1.02, 0.98, 1.05))
            for s in (-1, 1):
                esfera(R * 0.13, (s * R * 1.06, R * 0.15, R * 0.34), plastilina('#FF5C7A', brillo=0.3), c)
                tubo([V((s * 1.1, 0.16, 0.34)) * R, V((s * 1.42, 0.2, 0.2)) * R, V((s * 1.5, 0.18, -0.3)) * R, V((s * 1.36, 0.1, -0.7)) * R], R * 0.23,
                     m, c, [0.6, 1.1, 1.0, 0.35])
        elif estilo == 'moño':
            _obj('pelo', _casquete(R, 0.50, 0.05, -0.55, 0.12, 0.03, 3), m, c, esc=(1.02, 0.98, 1.05))
            mechon((0.12, 0.42, 1.08), 0.42, (1, 0.95, 0.85))
            for i, (x, y, z, r, a) in enumerate(((-0.62, -0.62, 0.52, 0.26, 0.9), (-0.30, -0.78, 0.66, 0.30, 0.45), (0.10, -0.80, 0.70, 0.30, 0.1), (0.50, -0.68, 0.60, 0.28, -0.5))):
                mechon((x, y, z), r, (1.25, 0.55, 0.62), (0.45, a, 0.1))
            for s in (-1, 1):
                tubo([V((s * 0.90, -0.30, 0.42)) * R, V((s * 1.06, -0.26, 0.05)) * R, V((s * 0.98, -0.22, -0.34)) * R], R * 0.09, m, c, [1.2, 1, 0.4])
        elif estilo == 'rizos':
            _obj('pelo', _casquete(R, 0.55, 0.15, -0.4, 0.10, 0.05, 4), m, c, esc=(1.02, 0.98, 1.05))
            n = 46
            for i in range(n):
                t = (i + 0.5) / n
                fi, a = math.acos(1 - 1.25 * t), i * 2.39996
                p = V((math.sin(fi) * math.sin(a), -math.sin(fi) * math.cos(a), math.cos(fi)))
                if p.y < -0.45 and p.z < 0.52:
                    continue
                mechon(p * 1.08, 0.22 + 0.04 * math.sin(i))
        elif estilo == 'largo':
            _obj('pelo', _casquete(R, 0.46, -0.05, -0.55, 0.13, 0.03, 5), m, c, esc=(1.02, 0.98, 1.05))
            for s in (-1, 1):
                tubo([V((s * 0.96, 0.12, 0.2)) * R, V((s * 1.12, 0.16, -0.4)) * R, V((s * 1.0, 0.14, -1.05)) * R], R * 0.24, m, c, [0.9, 1.1, 0.5])
            mechon((0, 0.75, -0.35), 0.8, (1.0, 0.5, 1.2))
        elif estilo == 'gorro':
            _obj('gorro', _casquete(R, 0.42, 0.28, 0.05, 0.16, 0, 6), plastilina(color, relieve=0.8, escala=1.6), c, esc=(1.03, 1.0, 1.10))
            tubo([V((math.sin(a) * 1.10, -math.cos(a) * 1.05, 0.42 - 0.20 * (1 - math.cos(a)))) * R for a in [i * math.pi / 6 for i in range(12)]],
                 R * 0.13, plastilina('#FFFFFF', relieve=0.8, escala=2), c, cerrado=True)
            bola_irregular(R * 0.27, (0, 0, R * 1.32), plastilina('#FFFFFF', relieve=0.9, escala=2), c, amp=0.25, frec=4)

    # ------------------------------------------------------------ pose
    def pose(self, cadera=None, pecho=None, cabeza=(0, 0, 0), manos=None, pies=None, codos=None, rodillas=None, cara=None, giro_pies=None):
        """cabeza=(cabeceo, balanceo, giro) en rad. manos/pies: pares de puntos locales (izq x<0, der x>0)."""
        L, g, w = self.pierna, self.tronco, self.hombro
        cad = V(cadera) if cadera else V((0, 0, L + 0.02))
        pec = V(pecho) if pecho else cad + V((0, 0, g))
        eje = (pec - cad).normalized()
        q = eje.to_track_quat('Z', 'Y') if abs(eje.z) < 0.999 else Euler((0, 0, 0)).to_quaternion()
        lado = q @ V((1, 0, 0))
        if lado.x < 0 or abs(lado.x) < 0.3:
            q = V((0, 0, 1)).rotation_difference(eje)
            lado = q @ V((1, 0, 0))
        self.torso.location, self.torso.rotation_mode, self.torso.rotation_quaternion = cad, 'QUATERNION', q
        if self.falda:
            self.falda.location = cad
        rb = w * 0.29
        manos = manos or ((-w * 1.35, -0.03, cad.z + 0.02), (w * 1.35, -0.03, cad.z + 0.02))
        pies = pies or ((-w * 0.45, 0, w * 0.26), (w * 0.45, 0, w * 0.26))
        for i, s in enumerate((-1, 1)):
            hom = pec + lado * (s * w * 0.80) - eje * (g * 0.16)
            self.brazos[i].poner(hom - lado * s * rb * 0.3, manos[i], codos[i] if codos else None)
            ing = cad + lado * (s * w * 0.44) + eje * 0.02
            self.piernas[i].poner(ing, pies[i], rodillas[i] if rodillas else None, giro=(giro_pies[i] if giro_pies else (0, 0, s * 0.15)),
                                  radios=(1.1, 1.0, 0.92))
        base = pec + eje * (w * 0.14)
        self.cab.location = base
        self.cab.rotation_euler = cabeza
        mover_tubo(self.nuca, [pec - eje * 0.02, base + V((0, 0, self.R * 0.2))], [1, 1])
        self.cara.expresion(**(cara or {}))

    def poner(self, loc, giro=0.0, esc=1.0):
        self.raiz.location, self.raiz.rotation_euler, self.raiz.scale = loc, (0, 0, giro), (esc, esc, esc)
        return self


class Mascota:
    """Base de Chispa, Topo y Bit: cuerpo + cara + cuatro extremidades finas con guantes y zapatos."""

    def __init__(self, r, color, guantes='#FFFFFF', zapatos='#FF4D6D', extremidades=None, padre=None, z=None):
        self.raiz = vacio(padre)
        self.cuerpo = vacio(self.raiz)
        self.r = r
        self.z = z or r * 1.55
        me = plastilina(extremidades or color)
        self.brazos = [Miembro(self.raiz, r * 0.115, me, r * 0.62, r * 0.62, (s, 0.5, -0.6), _mano(self.raiz, r * 0.21, plastilina(guantes), s, 3))
                       for s in (-1, 1)]
        self.piernas = [Miembro(self.raiz, r * 0.125, me, r * 0.45, r * 0.45, (s * 0.2, -1, 0), _zapato(self.raiz, r * 0.22, zapatos))
                        for s in (-1, 1)]
        self.ancho, self.hz, self.ph = r * 0.90, -r * 0.05, r * 0.42

    def pose(self, alto=0.0, inclina=(0, 0, 0), manos=None, pies=None, aplasta=0.0, cara=None, codos=None):
        r = self.r
        z = self.z + alto
        self.cuerpo.location = (0, 0, z)
        self.cuerpo.rotation_euler = inclina
        self.cuerpo.scale = (1 + aplasta * 0.5, 1 + aplasta * 0.5, 1 - aplasta)
        m = Euler(inclina).to_matrix()
        c = V((0, 0, z))
        manos = manos or ((-r * 1.35, -r * 0.1, z - r * 0.7), (r * 1.35, -r * 0.1, z - r * 0.7))
        pies = pies or ((-self.ph, 0, r * 0.19), (self.ph, 0, r * 0.19))
        for i, s in enumerate((-1, 1)):
            self.brazos[i].poner(c + m @ V((s * self.ancho, 0, self.hz)), manos[i], codos[i] if codos else None, radios=(1, 1, 0.95))
            self.piernas[i].poner(c + m @ V((s * self.ph, 0, -self.z + r * 0.75)), pies[i], giro=(0, 0, s * 0.18), radios=(1, 1, 1))
        self.cara.expresion(**(cara or {}))

    def poner(self, loc, giro=0.0, esc=1.0):
        self.raiz.location, self.raiz.rotation_euler, self.raiz.scale = loc, (0, 0, giro), (esc, esc, esc)
        return self


class Chispa(Mascota):
    def __init__(self, r=0.30, padre=None):
        super().__init__(r, '#2EC4F1', padre=padre)
        m = plastilina('#2EC4F1', color2='#25B2E2', vetas=0.8, brillo=0.2, relieve=0.18, escala=0.45)
        esfera(r, (0, 0, 0), m, self.cuerpo, seg=48, esc=(1, 0.96, 1.02))
        tubo([(0, 0, r * 0.98), (r * 0.03, 0, r * 1.25), (-r * 0.03, 0, r * 1.48)], r * 0.035, liso('#1D3557', 0.4), self.cuerpo)
        esfera(r * 0.13, (-r * 0.03, 0, r * 1.56), plastilina('#FFD23F', brillo=0.6), self.cuerpo)
        self.cara = Cara(self.cuerpo, r, '#2EC4F1', (1, 0.96, 1.02), ojo=0.33, sep=0.32, alto=0.20, nariz=0, cejas='#14506B', mejillas='#FF7A9C',
                         boca_z=-0.30)
        self.pose()


class Topo(Mascota):
    def __init__(self, r=0.28, padre=None):
        super().__init__(r, '#7D7AA6', zapatos='#2B2350', padre=padre, z=r * 1.75)
        m = plastilina('#7D7AA6', color2='#625F8A', vetas=0.5)
        perfil = suave([(0, -1.05 * r), (0.72 * r, -1.0 * r), (1.12 * r, -0.62 * r), (1.02 * r, -0.05 * r), (0.80 * r, 0.45 * r), (0.62 * r, 0.80 * r),
                        (0.30 * r, 1.0 * r), (0, 1.04 * r)])
        torno(perfil, m, self.cuerpo, esc=(1, 0.92, 1), seg=48)
        am = plastilina('#FFC21A', brillo=0.4)
        cz = vacio(self.cuerpo, (0, 0, r * 0.62), (-0.10, 0, 0))
        torno(suave([(0, 0.0), (r * 0.98, 0.0), (r * 1.00, r * 0.06), (r * 0.80, r * 0.10), (r * 0.74, r * 0.34), (r * 0.5, r * 0.60), (0, r * 0.70)]),
              am, cz)
        esfera(r * 0.15, (0, -r * 0.72, r * 0.33), luz_mat('#FFF4C2', 2.2), cz, esc=(1, 0.5, 1))
        for s in (-1, 1):
            esfera(r * 0.22, (s * r * 0.80, 0, r * 0.50), m, self.cuerpo, esc=(0.7, 0.5, 1))
        cc = vacio(self.cuerpo, (0, 0, r * 0.14))
        self.cara = Cara(cc, r * 0.86, '#7D7AA6', (1.0, 0.98, 1.0), ojo=0.34, sep=0.34, alto=0.22, nariz=0.24, color_nariz='#FF7FA0', cejas='#38345C',
                         mejillas='#F28AB0', boca_z=-0.40)
        for s in (-1, 1):
            pc = self.cara.sup(s * 0.35, 0.22, 1.16)
            tubo([pc + V((math.cos(a) * r * 0.32, 0, math.sin(a) * r * 0.32)) for a in [i * math.pi / 5 for i in range(10)]], r * 0.045,
                 liso('#1E1933', 0.3, brillo=0.9), cc, cerrado=True)
        self.pose()


class Bit(Mascota):
    def __init__(self, r=0.28, padre=None):
        super().__init__(r, '#FF8A1F', zapatos='#2B3A55', extremidades='#9AA6B8', padre=padre)
        caja((r * 1.75, r * 1.35, r * 1.75), (0, 0, 0), plastilina('#FF8A1F', color2='#E0660A', vetas=0.4, brillo=0.3), self.cuerpo, bisel=r * 0.26, seg=6)
        caja((r * 1.36, r * 0.16, r * 0.98), (0, -r * 0.64, r * 0.20), liso('#141A2B', 0.12, brillo=1.0), self.cuerpo, bisel=r * 0.075, seg=5)
        tubo([(0, 0, r * 0.86), (0, 0, r * 1.30)], r * 0.035, liso('#5C6678', 0.3, 0.8), self.cuerpo, suavizar=False)
        esfera(r * 0.12, (0, 0, r * 1.38), luz_mat('#7CF5C8', 3.0), self.cuerpo)
        self.oj = [esfera(r * 0.20, (s * r * 0.33, -r * 0.735, r * 0.28), luz_mat('#FFFFFF', 1.8), self.cuerpo, esc=(1, 0.16, 1.15)) for s in (-1, 1)]
        self.pu = [esfera(r * 0.10, (s * r * 0.33, -r * 0.775, r * 0.28), liso('#141A2B', 0.2), self.cuerpo, esc=(1, 0.12, 1.1)) for s in (-1, 1)]
        self.bl = tubo([(0, 0, 0)] * 5, r * 0.035, luz_mat('#FFFFFF', 1.8), self.cuerpo)
        self.bh = esfera(1, (0, 0, 0), luz_mat('#FFFFFF', 1.8), self.cuerpo)
        self.ancho, self.hz = r * 0.86, -r * 0.2
        self.cara = self
        self.pose()

    def expresion(self, mira=(0.0, 0.0), parpado=0.0, cejas=0.0, ceja_alto=0.0, boca='sonrisa', ap=0.0, ancho=0.34):
        r = self.r
        for i, s in enumerate((-1, 1)):
            self.oj[i].scale[2] = r * 0.20 * 1.15 * max(0.08, 1 - parpado)
            self.pu[i].scale[2] = r * 0.10 * 1.1 * max(0.08, 1 - parpado)
            self.pu[i].location = (s * r * 0.33 + math.sin(mira[0]) * r * 0.10, -r * 0.775, r * 0.28 + math.sin(mira[1]) * r * 0.10)
        if boca in ('abierta', 'o'):
            self.bh.location, self.bh.scale = (0, -r * 0.735, -r * 0.10), (r * (0.16 if boca == 'o' else 0.24), r * 0.03, r * max(0.03, 0.15 * ap))
            mover_tubo(self.bl, [(0, 0, 0)] * 5, [0] * 5)
        else:
            self.bh.scale = (0, 0, 0)
            k = {'sonrisa': 0.09, 'recta': 0.0, 'triste': -0.08}[boca]
            mover_tubo(self.bl, [(t * r * 0.22, -r * 0.735, -r * 0.10 + r * k * (t * t - 0.4)) for t in (-1, -0.5, 0, 0.5, 1)], [1] * 5)
