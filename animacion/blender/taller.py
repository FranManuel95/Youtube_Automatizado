"""Taller 3D: materiales de plastilina, geometría y motor de render (Blender/Cycles, por código, sin IA).

Se usa desde los guiones de escena (`short13.py`). Todo es procedural: no hay modelos ni texturas externas.
Unidades: metros aproximados. El frente de un personaje es -Y y la vertical es Z.
"""

from __future__ import annotations

import math
import random

import bpy  # isort: skip  (tiene que ir antes que bmesh y mathutils)
import bmesh
from mathutils import Matrix, Vector

V = Vector
_mats: dict[str, bpy.types.Material] = {}
_mallas: dict[str, bpy.types.Mesh] = {}
_mapas: list[bpy.types.Node] = []


# ---------------------------------------------------------------- motor
def limpiar() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear()
    _mallas.clear()
    _mapas.clear()
    if bpy.context.scene.world is None:
        bpy.context.scene.world = bpy.data.worlds.new('Mundo')


def motor(pct: int = 100, muestras: int = 24, exposicion: float = 0.0) -> bpy.types.Scene:
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    c = s.cycles
    c.device = 'CPU'
    c.samples = muestras
    c.use_adaptive_sampling = True
    c.adaptive_threshold = 0.04
    c.adaptive_min_samples = min(8, muestras)
    c.use_denoising = True
    c.denoiser = 'OPENIMAGEDENOISE'
    c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    c.max_bounces = 5
    c.diffuse_bounces = 2
    c.glossy_bounces = 2
    c.transmission_bounces = 3
    c.transparent_max_bounces = 12
    c.volume_bounces = 0
    c.caustics_reflective = c.caustics_refractive = False
    c.sample_clamp_indirect = 4
    # GI rápida: tras un rebote difuso se usa oclusión ambiental (3x más rápido, casi idéntico con luz suave)
    c.use_fast_gi = True
    c.fast_gi_method = 'REPLACE'
    c.ao_bounces = c.ao_bounces_render = 1
    c.use_light_tree = False
    s.world.light_settings.distance = 2.5
    s.world.light_settings.ao_factor = 0.6
    s.render.use_persistent_data = True
    s.render.resolution_x, s.render.resolution_y = 1080, 1920
    s.render.resolution_percentage = pct
    s.render.image_settings.file_format = 'PNG'
    s.render.image_settings.compression = 20
    s.view_settings.view_transform = 'Khronos PBR Neutral'  # conserva el color saturado del canal
    s.view_settings.exposure = exposicion
    return s


def cielo(arriba, horizonte, fuerza: float = 1.0, abajo=None) -> None:
    """Fondo en degradado vertical (ilumina la escena)."""
    w = bpy.context.scene.world
    w.use_nodes = True
    n, lk = w.node_tree.nodes, w.node_tree.links
    n.clear()
    co = n.new('ShaderNodeTexCoord')
    sep = n.new('ShaderNodeSeparateXYZ')
    rampa = n.new('ShaderNodeValToRGB')
    bg = n.new('ShaderNodeBackground')
    out = n.new('ShaderNodeOutputWorld')
    mapa = n.new('ShaderNodeMapRange')
    mapa.inputs['From Min'].default_value = -0.25
    mapa.inputs['From Max'].default_value = 0.75
    e = rampa.color_ramp.elements
    e[0].position, e[0].color = 0.0, (*rgb(abajo or horizonte), 1)
    e[1].position, e[1].color = 1.0, (*rgb(arriba), 1)
    m = rampa.color_ramp.elements.new(0.27)
    m.color = (*rgb(horizonte), 1)
    bg.inputs['Strength'].default_value = fuerza
    lk.new(co.outputs['Generated'], sep.inputs[0])
    lk.new(sep.outputs['Z'], mapa.inputs['Value'])
    lk.new(mapa.outputs[0], rampa.inputs[0])
    lk.new(rampa.outputs[0], bg.inputs['Color'])
    lk.new(bg.outputs[0], out.inputs[0])


def render(ruta: str) -> None:
    bpy.context.scene.render.filepath = ruta
    bpy.ops.render.render(write_still=True)


# ---------------------------------------------------------------- color y materiales
def rgb(c) -> tuple[float, float, float]:
    """'#RRGGBB' (sRGB) a lineal."""
    if not isinstance(c, str):
        return tuple(c)[:3]
    v = [int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in v)


def _enganchar(b, nombre: str, valor) -> None:
    if nombre in b.inputs:
        b.inputs[nombre].default_value = valor


def plastilina(color, rug: float = 0.52, relieve: float = 0.35, escala: float = 1.0, brillo: float = 0.0,
               huellas: bool = True, color2=None, vetas: float = 0.0, emite=None, emite_f: float = 0.0) -> bpy.types.Material:
    """Plastilina: abolladuras suaves, huellas de dedo y grano fino. `vetas` mezcla `color2` con ruido."""
    k = f'pl{color}{rug}{relieve}{escala}{brillo}{huellas}{color2}{vetas}{emite}{emite_f}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k[:40])
    m.use_nodes = True
    n, lk = m.node_tree.nodes, m.node_tree.links
    b = n['Principled BSDF']
    c = (*rgb(color), 1)
    b.inputs['Base Color'].default_value = c
    b.inputs['Roughness'].default_value = rug
    _enganchar(b, 'Specular IOR Level', 0.42)
    _enganchar(b, 'Coat Weight', brillo)
    _enganchar(b, 'Coat Roughness', 0.25)
    if emite:
        b.inputs['Emission Color'].default_value = (*rgb(emite), 1)
        b.inputs['Emission Strength'].default_value = emite_f
        m.cycles.emission_sampling = 'NONE'
    co = n.new('ShaderNodeTexCoord')
    mp = n.new('ShaderNodeMapping')
    lk.new(co.outputs['Object'], mp.inputs['Vector'])
    _mapas.append(mp)
    gordo = n.new('ShaderNodeTexNoise')
    gordo.inputs['Scale'].default_value = 7 * escala
    gordo.inputs['Detail'].default_value = 1.5
    fino = n.new('ShaderNodeTexNoise')
    fino.inputs['Scale'].default_value = 90 * escala
    fino.inputs['Detail'].default_value = 3
    for t in (gordo, fino):
        lk.new(mp.outputs[0], t.inputs['Vector'])
    b1 = n.new('ShaderNodeBump')
    b1.inputs['Strength'].default_value = relieve
    b1.inputs['Distance'].default_value = 0.035 / escala
    lk.new(gordo.outputs[0], b1.inputs['Height'])
    b2 = n.new('ShaderNodeBump')
    b2.inputs['Strength'].default_value = relieve * 0.5
    b2.inputs['Distance'].default_value = 0.002 / escala
    lk.new(fino.outputs[0], b2.inputs['Height'])
    lk.new(b1.outputs[0], b2.inputs['Normal'])
    ultimo = b2
    if huellas:
        onda = n.new('ShaderNodeTexWave')
        onda.wave_type = 'RINGS'
        onda.inputs['Scale'].default_value = 26 * escala
        onda.inputs['Distortion'].default_value = 5
        onda.inputs['Detail'].default_value = 1
        onda.inputs['Detail Scale'].default_value = 0.6
        lk.new(mp.outputs[0], onda.inputs['Vector'])
        masc = n.new('ShaderNodeMapRange')
        masc.inputs['From Min'].default_value = 0.56
        masc.inputs['From Max'].default_value = 0.68
        lk.new(gordo.outputs[0], masc.inputs['Value'])
        mul = n.new('ShaderNodeMath')
        mul.operation = 'MULTIPLY'
        lk.new(onda.outputs['Fac'], mul.inputs[0])
        lk.new(masc.outputs[0], mul.inputs[1])
        b3 = n.new('ShaderNodeBump')
        b3.inputs['Strength'].default_value = relieve * 0.55
        b3.inputs['Distance'].default_value = 0.003 / escala
        lk.new(mul.outputs[0], b3.inputs['Height'])
        lk.new(b2.outputs[0], b3.inputs['Normal'])
        ultimo = b3
    lk.new(ultimo.outputs[0], b.inputs['Normal'])
    if color2 and vetas:
        mz = n.new('ShaderNodeMix')
        mz.data_type = 'RGBA'
        mz.inputs['A'].default_value = c
        mz.inputs['B'].default_value = (*rgb(color2), 1)
        mr = n.new('ShaderNodeMapRange')
        mr.inputs['From Min'].default_value = 0.5 - vetas / 2
        mr.inputs['From Max'].default_value = 0.5 + vetas / 2
        lk.new(gordo.outputs[0], mr.inputs['Value'])
        lk.new(mr.outputs[0], mz.inputs['Factor'])
        lk.new(mz.outputs['Result'], b.inputs['Base Color'])
    _mats[k] = m
    return m


def madera(claro='#D9A066', oscuro='#A86B3C', escala: float = 1.0, tablas: float = 0.0, rug: float = 0.45) -> bpy.types.Material:
    """Madera con veta; `tablas` > 0 dibuja un suelo de tablones de ese ancho."""
    k = f'ma{claro}{oscuro}{escala}{tablas}{rug}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k[:40])
    m.use_nodes = True
    n, lk = m.node_tree.nodes, m.node_tree.links
    b = n['Principled BSDF']
    b.inputs['Roughness'].default_value = rug
    co = n.new('ShaderNodeTexCoord')
    mp = n.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (1.2 * escala, 14 * escala, 14 * escala)
    lk.new(co.outputs['Object'], mp.inputs[0])
    r = n.new('ShaderNodeTexNoise')
    r.inputs['Scale'].default_value = 2.2
    r.inputs['Detail'].default_value = 6
    r.inputs['Distortion'].default_value = 0.8
    lk.new(mp.outputs[0], r.inputs['Vector'])
    rp = n.new('ShaderNodeValToRGB')
    rp.color_ramp.elements[0].position, rp.color_ramp.elements[0].color = 0.32, (*rgb(oscuro), 1)
    rp.color_ramp.elements[1].position, rp.color_ramp.elements[1].color = 0.68, (*rgb(claro), 1)
    lk.new(r.outputs[0], rp.inputs[0])
    color, alto = rp.outputs[0], r.outputs[0]
    bp = n.new('ShaderNodeBump')
    bp.inputs['Strength'].default_value = 0.25
    bp.inputs['Distance'].default_value = 0.004
    lk.new(alto, bp.inputs['Height'])
    if tablas:
        lad = n.new('ShaderNodeTexBrick')
        lad.inputs['Scale'].default_value = 1
        lad.inputs['Brick Width'].default_value = tablas * 7
        lad.inputs['Row Height'].default_value = tablas
        lad.inputs['Mortar Size'].default_value = 0.006
        lad.inputs['Color1'].default_value = (0.72, 0.72, 0.72, 1)
        lad.inputs['Color2'].default_value = (1.08, 1.02, 0.96, 1)
        lad.inputs['Mortar'].default_value = (0.12, 0.09, 0.07, 1)
        lk.new(co.outputs['Object'], lad.inputs['Vector'])
        mx = n.new('ShaderNodeMix')
        mx.data_type = 'RGBA'
        mx.blend_type = 'MULTIPLY'
        mx.inputs['Factor'].default_value = 1
        lk.new(color, mx.inputs['A'])
        lk.new(lad.outputs['Color'], mx.inputs['B'])
        color = mx.outputs['Result']
        bq = n.new('ShaderNodeBump')
        bq.inputs['Strength'].default_value = 0.6
        bq.inputs['Distance'].default_value = 0.01
        bq.invert = True
        lk.new(lad.outputs['Fac'], bq.inputs['Height'])
        lk.new(bp.outputs[0], bq.inputs['Normal'])
        bp = bq
    lk.new(color, b.inputs['Base Color'])
    lk.new(bp.outputs[0], b.inputs['Normal'])
    _mats[k] = m
    return m


def nieve(color='#EEF4FB', escala: float = 1.0) -> bpy.types.Material:
    k = f'ni{color}{escala}'
    if k in _mats:
        return _mats[k]
    m = plastilina(color, rug=0.6, relieve=0.55, escala=0.8 * escala, huellas=False)
    b = m.node_tree.nodes['Principled BSDF']
    _enganchar(b, 'Sheen Weight', 0.25)
    _mats[k] = m
    return m


def luz_mat(color, fuerza: float = 3.0, ilumina: bool = False) -> bpy.types.Material:
    k = f'lz{color}{fuerza}{ilumina}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k[:40])
    m.use_nodes = True
    n = m.node_tree.nodes
    n.clear()
    e = n.new('ShaderNodeEmission')
    e.inputs['Color'].default_value = (*rgb(color), 1)
    e.inputs['Strength'].default_value = fuerza
    o = n.new('ShaderNodeOutputMaterial')
    m.node_tree.links.new(e.outputs[0], o.inputs[0])
    m.cycles.emission_sampling = 'AUTO' if ilumina else 'NONE'
    _mats[k] = m
    return m


def cristal(tinte='#DFF1FA', opaco: float = 0.03, rug: float = 0.03) -> bpy.types.Material:
    """Cristal barato: transparente + reflejo por Fresnel (sin refracción: no hace ruido ni cáusticas)."""
    k = f'cr{tinte}{opaco}{rug}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k[:40])
    m.use_nodes = True
    n, lk = m.node_tree.nodes, m.node_tree.links
    n.clear()
    tr = n.new('ShaderNodeBsdfTransparent')
    tr.inputs[0].default_value = (*rgb(tinte), 1)
    gl = n.new('ShaderNodeBsdfGlossy')
    gl.inputs['Roughness'].default_value = rug
    fr = n.new('ShaderNodeFresnel')
    fr.inputs[0].default_value = 1.5
    su = n.new('ShaderNodeMath')
    su.operation = 'MULTIPLY_ADD'  # reflejo a la mitad del físico: deja ver el interior
    su.inputs[1].default_value = 0.45
    su.inputs[2].default_value = opaco
    lk.new(fr.outputs[0], su.inputs[0])
    mx = n.new('ShaderNodeMixShader')
    lk.new(su.outputs[0], mx.inputs[0])
    lk.new(tr.outputs[0], mx.inputs[1])
    lk.new(gl.outputs[0], mx.inputs[2])
    o = n.new('ShaderNodeOutputMaterial')
    lk.new(mx.outputs[0], o.inputs[0])
    _mats[k] = m
    return m


def halo_mat(color, fuerza: float = 2.0, potencia: float = 2.5) -> bpy.types.Material:
    """Resplandor aditivo radial para un disco (UV generadas: centro = 0.5)."""
    k = f'ha{color}{fuerza}{potencia}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k[:40])
    m.use_nodes = True
    n, lk = m.node_tree.nodes, m.node_tree.links
    n.clear()
    co = n.new('ShaderNodeTexCoord')
    ln = n.new('ShaderNodeVectorMath')
    ln.operation = 'LENGTH'
    lk.new(co.outputs['Object'], ln.inputs[0])
    inv = n.new('ShaderNodeMath')
    inv.operation, inv.use_clamp = 'SUBTRACT', True
    inv.inputs[0].default_value = 1
    lk.new(ln.outputs['Value'], inv.inputs[1])
    pot = n.new('ShaderNodeMath')
    pot.operation = 'POWER'
    pot.inputs[1].default_value = potencia
    lk.new(inv.outputs[0], pot.inputs[0])
    mul = n.new('ShaderNodeMath')
    mul.name = 'fuerza'
    mul.operation = 'MULTIPLY'
    mul.inputs[1].default_value = fuerza
    lk.new(pot.outputs[0], mul.inputs[0])
    e = n.new('ShaderNodeEmission')
    e.inputs[0].default_value = (*rgb(color), 1)
    lk.new(mul.outputs[0], e.inputs[1])
    tr, ad, o = n.new('ShaderNodeBsdfTransparent'), n.new('ShaderNodeAddShader'), n.new('ShaderNodeOutputMaterial')
    lk.new(e.outputs[0], ad.inputs[0])
    lk.new(tr.outputs[0], ad.inputs[1])
    lk.new(ad.outputs[0], o.inputs[0])
    m.cycles.emission_sampling = 'NONE'
    _mats[k] = m
    return m


def rim_mat(color, fuerza: float = 0.5) -> bpy.types.Material:
    """Atmósfera: sólo se ve en el borde de la esfera (aditivo)."""
    k = f'ri{color}{fuerza}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k[:40])
    m.use_nodes = True
    n, lk = m.node_tree.nodes, m.node_tree.links
    n.clear()
    lw = n.new('ShaderNodeLayerWeight')
    lw.inputs[0].default_value = 0.5
    # campana: máximo cerca del borde, cero justo en el borde exterior
    c = n.new('ShaderNodeFloatCurve')
    cu = c.mapping.curves[0]
    cu.points[0].location = (0.30, 0.0)
    cu.points[1].location = (1.0, 0.0)
    cu.points.new(0.77, 1.0)
    cu.points.new(0.62, 0.30)
    cu.points.new(0.88, 0.30)
    c.mapping.update()
    lk.new(lw.outputs['Facing'], c.inputs['Value'])
    mul = n.new('ShaderNodeMath')
    mul.operation = 'MULTIPLY'
    mul.inputs[1].default_value = fuerza
    lk.new(c.outputs[0], mul.inputs[0])
    e = n.new('ShaderNodeEmission')
    e.inputs[0].default_value = (*rgb(color), 1)
    lk.new(mul.outputs[0], e.inputs[1])
    tr, ad, o = n.new('ShaderNodeBsdfTransparent'), n.new('ShaderNodeAddShader'), n.new('ShaderNodeOutputMaterial')
    lk.new(e.outputs[0], ad.inputs[0])
    lk.new(tr.outputs[0], ad.inputs[1])
    lk.new(ad.outputs[0], o.inputs[0])
    m.cycles.emission_sampling = 'NONE'
    _mats[k] = m
    return m


def planeta_mat() -> bpy.types.Material:
    """Tierra de maqueta: mar, continentes y nubes por ruido (coordenadas de la esfera unidad)."""
    if 'planeta' in _mats:
        return _mats['planeta']
    m = bpy.data.materials.new('planeta')
    m.use_nodes = True
    n, lk = m.node_tree.nodes, m.node_tree.links
    b = n['Principled BSDF']
    b.inputs['Roughness'].default_value = 0.55
    co = n.new('ShaderNodeTexCoord')

    def capa(esc, det, dist, a, z, c0, c1):
        t = n.new('ShaderNodeTexNoise')
        t.inputs['Scale'].default_value, t.inputs['Detail'].default_value, t.inputs['Distortion'].default_value = esc, det, dist
        lk.new(co.outputs['Object'], t.inputs['Vector'])
        r = n.new('ShaderNodeValToRGB')
        e = r.color_ramp.elements
        e[0].position, e[0].color, e[1].position, e[1].color = a, c0, z, c1
        lk.new(t.outputs[0], r.inputs[0])
        return r
    tierra = capa(7, 6, 0.4, 0.50, 0.53, (*rgb('#1F6FC4'), 1), (*rgb('#6FA86A'), 1))
    nubes = capa(16, 8, 1.2, 0.48, 0.66, (0, 0, 0, 1), (1, 1, 1, 1))
    mx = n.new('ShaderNodeMix')
    mx.data_type = 'RGBA'
    lk.new(nubes.outputs[0], mx.inputs['Factor'])
    lk.new(tierra.outputs[0], mx.inputs['A'])
    mx.inputs['B'].default_value = (0.95, 0.97, 1.0, 1)
    lk.new(mx.outputs['Result'], b.inputs['Base Color'])
    _mats['planeta'] = m
    return m


def disco(r, loc, mat, padre=None):
    """Disco que hay que orientar a cámara con `encarar`."""
    def hacer(bm):
        bmesh.ops.create_circle(bm, cap_ends=True, segments=48, radius=1)
    o = _obj('disco', _malla('disco', hacer), mat, padre, loc, esc=r)
    o.visible_shadow = o.visible_diffuse = o.visible_glossy = False
    return o


def encarar(o) -> None:
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = bpy.context.scene.camera.rotation_quaternion


def trozo_mat(tinte='#D8F0FF', opaco=(0.16, 0.75), fuerza: float = 0.85) -> bpy.types.Material:
    """Cristal roto: claro y con canto luminoso, para que se lea sobre fondos oscuros (nunca negro)."""
    k = f'tr{tinte}{opaco}{fuerza}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k)
    m.use_nodes = True
    n, lk = m.node_tree.nodes, m.node_tree.links
    n.clear()
    tr = n.new('ShaderNodeBsdfTransparent')
    tr.inputs[0].default_value = (*rgb('#EAF6FF'), 1)
    e = n.new('ShaderNodeEmission')
    e.inputs[0].default_value = (*rgb(tinte), 1)
    e.inputs[1].default_value = fuerza
    gl = n.new('ShaderNodeBsdfGlossy')
    gl.inputs['Roughness'].default_value = 0.08
    lw = n.new('ShaderNodeLayerWeight')
    lw.inputs[0].default_value = 0.35
    mr = n.new('ShaderNodeMapRange')
    mr.inputs['To Min'].default_value, mr.inputs['To Max'].default_value = opaco
    lk.new(lw.outputs['Facing'], mr.inputs[0])
    a, b = n.new('ShaderNodeMixShader'), n.new('ShaderNodeMixShader')
    b.inputs[0].default_value = 0.18
    lk.new(e.outputs[0], b.inputs[1])
    lk.new(gl.outputs[0], b.inputs[2])
    lk.new(mr.outputs[0], a.inputs[0])
    lk.new(tr.outputs[0], a.inputs[1])
    lk.new(b.outputs[0], a.inputs[2])
    o = n.new('ShaderNodeOutputMaterial')
    lk.new(a.outputs[0], o.inputs[0])
    m.cycles.emission_sampling = 'NONE'
    _mats[k] = m
    return m


def rayo_mat(color, fuerza: float = 0.08) -> bpy.types.Material:
    """Haz de luz aditivo: se desvanece a lo largo de X generado (0 = ventana, 1 = final) y en los bordes."""
    k = f'ry{color}{fuerza}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k[:40])
    m.use_nodes = True
    n, lk = m.node_tree.nodes, m.node_tree.links
    n.clear()
    uv = n.new('ShaderNodeUVMap')
    sep = n.new('ShaderNodeSeparateXYZ')
    lk.new(uv.outputs[0], sep.inputs[0])
    inv = n.new('ShaderNodeMath')
    inv.operation = 'SUBTRACT'
    inv.inputs[0].default_value = 1
    lk.new(sep.outputs['X'], inv.inputs[1])
    pot = n.new('ShaderNodeMath')
    pot.operation = 'POWER'
    pot.inputs[1].default_value = 1.6
    lk.new(inv.outputs[0], pot.inputs[0])
    mul = n.new('ShaderNodeMath')
    mul.operation = 'MULTIPLY'
    mul.inputs[1].default_value = fuerza
    lk.new(pot.outputs[0], mul.inputs[0])
    e = n.new('ShaderNodeEmission')
    e.inputs[0].default_value = (*rgb(color), 1)
    lk.new(mul.outputs[0], e.inputs[1])
    tr = n.new('ShaderNodeBsdfTransparent')
    ad = n.new('ShaderNodeAddShader')
    lk.new(e.outputs[0], ad.inputs[0])
    lk.new(tr.outputs[0], ad.inputs[1])
    o = n.new('ShaderNodeOutputMaterial')
    lk.new(ad.outputs[0], o.inputs[0])
    m.cycles.emission_sampling = 'NONE'
    _mats[k] = m
    return m


def rayo(centro, ancho, alto, direccion, largo, mat, laminas: int = 5):
    """Haz que entra por un hueco (plano XZ) y baja en `direccion`: láminas aditivas apiladas en profundidad."""
    d = V(direccion).normalized() * largo
    me = bpy.data.meshes.new('rayo')
    vs, fs, uvs = [], [], []
    for i in range(laminas):
        x = -ancho / 2 + ancho * (i + 0.5) / laminas
        a, b = V((x, 0, -alto / 2)), V((x, 0, alto / 2))
        k = len(vs)
        vs += [a, b, b + d, a + d]
        fs.append((k, k + 1, k + 2, k + 3))
        uvs += [(0, 0), (0, 1), (1, 1), (1, 0)]
    for j in range(3):
        z = -alto / 2 + alto * (j + 0.5) / 3
        a, b = V((-ancho / 2, 0, z)), V((ancho / 2, 0, z))
        k = len(vs)
        vs += [a, b, b + d, a + d]
        fs.append((k, k + 1, k + 2, k + 3))
        uvs += [(0, 0), (0, 1), (1, 1), (1, 0)]
    me.from_pydata([tuple(v) for v in vs], [], fs)
    capa = me.uv_layers.new(name='UVMap')
    for i, u in enumerate(uvs):
        capa.data[i].uv = u
    o = _obj('rayo', me, mat, None, centro)
    o.visible_shadow = o.visible_diffuse = o.visible_glossy = False
    return o


def liso(color, rug: float = 0.4, metal: float = 0.0, brillo: float = 0.0) -> bpy.types.Material:
    k = f'li{color}{rug}{metal}{brillo}'
    if k in _mats:
        return _mats[k]
    m = bpy.data.materials.new(k[:40])
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*rgb(color), 1)
    b.inputs['Roughness'].default_value = rug
    b.inputs['Metallic'].default_value = metal
    _enganchar(b, 'Coat Weight', brillo)
    _mats[k] = m
    return m


def hervir(paso: int) -> None:
    """Cambia el relieve de la plastilina en cada pose, como si la hubieran vuelto a tocar."""
    r = random.Random(paso * 7919)
    d = (r.random() * 0.05, r.random() * 0.05, r.random() * 0.05)
    for mp in _mapas:
        mp.inputs['Location'].default_value = d


# ---------------------------------------------------------------- geometría
def _obj(nombre: str, datos, mat=None, padre=None, loc=(0, 0, 0), rot=(0, 0, 0), esc=(1, 1, 1)):
    o = bpy.data.objects.new(nombre, datos)
    bpy.context.scene.collection.objects.link(o)
    o.location, o.rotation_euler = loc, rot
    o.scale = (esc, esc, esc) if isinstance(esc, (int, float)) else esc
    if padre is not None:
        o.parent = padre
    if mat is not None:
        if not datos.materials:
            datos.materials.append(None)
        o.material_slots[0].link = 'OBJECT'
        o.material_slots[0].material = mat
    return o


def vacio(padre=None, loc=(0, 0, 0), rot=(0, 0, 0), esc=1.0):
    return _obj('v', None, None, padre, loc, rot, esc)


def _malla(clave: str, hacer, liso_: bool = True) -> bpy.types.Mesh:
    if clave not in _mallas:
        bm = bmesh.new()
        hacer(bm)
        me = bpy.data.meshes.new(clave[:50])
        bm.to_mesh(me)
        bm.free()
        for p in me.polygons:
            p.use_smooth = liso_
        _mallas[clave] = me
    return _mallas[clave]


def esfera(r, loc, mat, padre=None, esc=(1, 1, 1), rot=(0, 0, 0), seg: int = 32):
    me = _malla(f'esf{seg}', lambda bm: bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=1))
    return _obj('esfera', me, mat, padre, loc, rot, (r * esc[0], r * esc[1], r * esc[2]))


def bola_irregular(r, loc, mat, padre=None, semilla: int = 0, amp: float = 0.18, frec: float = 1.6, sub: int = 3, esc=(1, 1, 1),
                   rot=(0, 0, 0)):
    from mathutils import noise

    def hacer(bm):
        bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
        for v in bm.verts:
            d = noise.noise(v.co * frec + V((semilla * 3.1, semilla * 1.7, 0))) + 0.5 * noise.noise(v.co * frec * 2.3 + V((9, semilla, 4)))
            v.co *= 1 + amp * d
    me = _malla(f'bola{semilla}{amp}{frec}{sub}', hacer)
    return _obj('bola', me, mat, padre, loc, rot, (r * esc[0], r * esc[1], r * esc[2]))


def caja(dim, loc, mat, padre=None, bisel: float = 0.015, rot=(0, 0, 0), seg: int = 3):
    b = min(bisel, min(dim) * 0.49)

    def hacer(bm):
        bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            v.co = V((v.co.x * dim[0], v.co.y * dim[1], v.co.z * dim[2]))
        if b > 0:
            bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=seg, profile=0.5, affect='EDGES')
    k = f'caja{tuple(round(d, 4) for d in dim)}{round(b, 4)}{seg}'
    return _obj('caja', _malla(k, hacer, b > 0), mat, padre, loc, rot)


def torno(perfil, mat, padre=None, loc=(0, 0, 0), rot=(0, 0, 0), esc=(1, 1, 1), seg: int = 40):
    """Sólido de revolución: perfil = [(radio, z), …] de abajo arriba."""
    def hacer(bm):
        anillos = []
        for r, z in perfil:
            if r < 1e-5:
                anillos.append([bm.verts.new((0, 0, z))])
            else:
                anillos.append([bm.verts.new((r * math.cos(2 * math.pi * i / seg), r * math.sin(2 * math.pi * i / seg), z))
                                for i in range(seg)])
        for a, b in zip(anillos, anillos[1:]):
            for i in range(seg):
                j = (i + 1) % seg
                if len(a) == 1 and len(b) > 1:
                    bm.faces.new((a[0], b[i], b[j]))
                elif len(b) == 1 and len(a) > 1:
                    bm.faces.new((a[i], a[j], b[0]))
                elif len(a) > 1:
                    bm.faces.new((a[i], a[j], b[j], b[i]))
        for an, inv in ((anillos[0], True), (anillos[-1], False)):
            if len(an) > 1:
                bm.faces.new(an[::-1] if inv else an)
    k = 'torno' + str([(round(a, 4), round(b, 4)) for a, b in perfil]) + str(seg)
    return _obj('torno', _malla(k, hacer), mat, padre, loc, rot, esc)


def suave(perfil, n: int = 6):
    """Suaviza un perfil con Catmull-Rom."""
    p = [perfil[0], *perfil, perfil[-1]]
    sal = []
    for i in range(1, len(p) - 2):
        for k in range(n):
            t = k / n
            sal.append(tuple(0.5 * (2 * p[i][d] + (p[i + 1][d] - p[i - 1][d]) * t
                                    + (2 * p[i - 1][d] - 5 * p[i][d] + 4 * p[i + 1][d] - p[i + 2][d]) * t * t
                                    + (3 * p[i][d] - p[i - 1][d] - 3 * p[i + 1][d] + p[i + 2][d]) * t ** 3) for d in (0, 1)))
    sal.append(perfil[-1])
    return [(max(0.0, r), z) for r, z in sal]


def cilindro(r, h, loc, mat, padre=None, rot=(0, 0, 0), bisel: float = 0.01, seg: int = 32):
    b = min(bisel, r * 0.4, h * 0.4)
    return torno([(0, -h / 2), (r - b, -h / 2), (r - b * 0.3, -h / 2 + b * 0.3), (r, -h / 2 + b), (r, h / 2 - b),
                  (r - b * 0.3, h / 2 - b * 0.3), (r - b, h / 2), (0, h / 2)], mat, padre, loc, rot, seg=seg)


def tubo(puntos, r, mat, padre=None, radios=None, suavizar: bool = True, cerrado: bool = False, res: int = 4):
    cu = bpy.data.curves.new('tubo', 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = r
    cu.bevel_resolution = res
    cu.use_fill_caps = True
    cu.resolution_u = 8
    sp = cu.splines.new('BEZIER' if suavizar else 'POLY')
    if suavizar:
        sp.bezier_points.add(len(puntos) - 1)
    else:
        sp.points.add(len(puntos) - 1)
    sp.use_cyclic_u = cerrado
    o = _obj('tubo', cu, mat, padre)
    mover_tubo(o, puntos, radios)
    return o


def mover_tubo(o, puntos, radios=None) -> None:
    sp = o.data.splines[0]
    if sp.type == 'BEZIER':
        for i, (bp, p) in enumerate(zip(sp.bezier_points, puntos)):
            bp.handle_left_type = bp.handle_right_type = 'AUTO'
            bp.co = p
            bp.radius = radios[i] if radios else 1
    else:
        for i, (bp, p) in enumerate(zip(sp.points, puntos)):
            bp.co = (*p, 1)
            bp.radius = radios[i] if radios else 1
    o.data.update_tag()


def terreno(ancho, largo, n, alto, mat, loc=(0, 0, 0), padre=None, frec: float = 0.5, semilla: int = 0, funcion=None):
    from mathutils import noise

    def hacer(bm):
        bmesh.ops.create_grid(bm, x_segments=n, y_segments=int(n * largo / ancho), size=0.5)
        for v in bm.verts:
            x, y = v.co.x * ancho, v.co.y * largo
            z = alto * (noise.noise(V((x * frec, y * frec, semilla))) + 0.4 * noise.noise(V((x * frec * 3, y * frec * 3, semilla + 5))))
            if funcion:
                z = funcion(x, y, z)
            v.co = V((x, y, z))
    return _obj('terreno', _malla(f'ter{ancho}{largo}{n}{alto}{semilla}{frec}{id(funcion)}', hacer), mat, padre, loc)


def texto(t: str, tam: float, mat, loc, rot=(math.pi / 2, 0, 0), padre=None, grosor: float = 0.004, fuente: str | None = None):
    cu = bpy.data.curves.new('texto', 'FONT')
    cu.body = t
    cu.size = tam
    cu.extrude = grosor
    cu.align_x = 'CENTER'
    cu.align_y = 'CENTER'
    if fuente:
        cu.font = bpy.data.fonts.load(fuente, check_existing=True)
    return _obj('texto', cu, mat, padre, loc, rot)


class Vidrio:
    """Cristal rectangular (plano XZ local, normal Y) que estalla en trozos de Voronoi con física balística."""

    def __init__(self, ancho, alto, loc, mat, hacia=-1.0, n=46, semilla=0, fuerza=3.2, suelo=0.0, giro=0.0, padre=None, grosor=0.007):
        r = random.Random(semilla)
        self.suelo, self.trozos = suelo, []
        ori = Matrix.Translation(V(loc)) @ Matrix.Rotation(giro, 4, 'Z')
        self.entero = caja((ancho, 0.006, alto), loc, cristal(), padre, 0, (0, 0, giro))
        foco = V((r.uniform(-.2, .2) * ancho, r.uniform(-.2, .2) * alto))
        sem = []
        for _ in range(n):  # más trozos y más pequeños cerca del foco
            a, d = r.random() * 6.283, r.random() ** 1.5
            sem.append(V((max(-.5, min(.5, foco.x / ancho + math.cos(a) * d * 0.8)) * ancho, max(-.5, min(.5, foco.y / alto + math.sin(a) * d * 0.8)) * alto)))
        for i, c in enumerate(sem):
            pol = [V((-ancho / 2, -alto / 2)), V((ancho / 2, -alto / 2)), V((ancho / 2, alto / 2)), V((-ancho / 2, alto / 2))]
            for j, d in enumerate(sem):
                if i == j or (d - c).length < 1e-5:
                    continue
                m, nn = (c + d) / 2, (d - c)
                sal = []
                for k in range(len(pol)):
                    p, q = pol[k], pol[(k + 1) % len(pol)]
                    a, b = (p - m).dot(nn), (q - m).dot(nn)
                    if a <= 0:
                        sal.append(p)
                    if (a < 0 < b) or (b < 0 < a):
                        sal.append(p + (q - p) * (a / (a - b)))
                pol = sal
                if len(pol) < 3:
                    break
            if len(pol) < 3:
                continue
            ce = sum(pol, V((0, 0))) / len(pol)
            vs = [(p.x - ce.x, y, p.y - ce.y) for y in (-grosor / 2, grosor / 2) for p in pol]
            k = len(pol)
            fs = [tuple(range(k)), tuple(range(2 * k - 1, k - 1, -1))] + [(a, (a + 1) % k, (a + 1) % k + k, a + k) for a in range(k)]
            me = bpy.data.meshes.new('trozo')
            me.from_pydata(vs, [], fs)
            o = _obj('trozo', me, mat, padre)
            p0 = ori @ V((ce.x, 0, ce.y))
            dist = (ce - foco).length / max(ancho, alto)
            v = V(((ce.x - foco.x) * 1.6 + r.uniform(-.5, .5), hacia * fuerza * (1.15 - dist * 0.8) * r.uniform(0.55, 1.35), (ce.y - foco.y) * 1.1 + r.uniform(-.2, 1.3)))
            v = Matrix.Rotation(giro, 3, 'Z') @ v
            self.trozos.append((o, p0, v, V((r.uniform(-9, 9), r.uniform(-9, 9), r.uniform(-9, 9))), giro, r.uniform(0, 6.28)))
        self.animar(0.0)

    def animar(self, t: float) -> None:
        """t = segundos desde el estallido (≤ 0: cristal entero)."""
        self.entero.hide_render = t > 0
        for o, p0, v, w, g, fin in self.trozos:
            o.hide_render = t <= 0
            if t <= 0:
                continue
            h = p0.z - self.suelo - 0.01
            tc = (v.z + math.sqrt(max(0.0, v.z * v.z + 2 * 9.8 * h))) / 9.8  # instante en que toca el suelo
            tt = min(t, tc)
            o.location = p0 + v * tt + V((0, 0, -4.9 * tt * tt))
            if t < tc:
                o.rotation_euler = (w.x * tt, w.y * tt, g + w.z * tt)
            else:
                k = min(1.0, (t - tc) * 6)
                o.location = o.location + V((v.x, v.y, 0)) * 0.10 * k
                o.rotation_euler = (math.pi / 2, 0, fin)


# ---------------------------------------------------------------- luces y cámara
def sol(direccion, color='#FFD9A8', fuerza: float = 4.0, angulo: float = 1.0):
    la = bpy.data.lights.new('sol', 'SUN')
    la.color, la.energy, la.angle = rgb(color), fuerza, math.radians(angulo)
    o = _obj('sol', la)
    apuntar(o, V((0, 0, 0)), V(direccion))
    return o


def area(loc, objetivo, tam, color='#FFFFFF', fuerza: float = 100.0):
    la = bpy.data.lights.new('area', 'AREA')
    la.shape = 'RECTANGLE'
    la.size, la.size_y = tam
    la.color, la.energy = rgb(color), fuerza
    o = _obj('area', la, loc=loc)
    o.visible_glossy = False  # luz de relleno: que no se refleje en los cristales
    apuntar(o, V(loc), V(objetivo) - V(loc))
    return o


def punto(loc, color='#FFFFFF', fuerza: float = 100.0, radio: float = 0.2):
    la = bpy.data.lights.new('punto', 'POINT')
    la.color, la.energy, la.shadow_soft_size = rgb(color), fuerza, radio
    return _obj('punto', la, loc=loc)


def apuntar(o, desde: Vector, direccion: Vector) -> None:
    o.location = desde
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = direccion.to_track_quat('-Z', 'Y')


def camara(loc, mira, lente: float = 35.0, foco: float | None = None, diafragma: float = 0.0, giro: float = 0.0):
    s = bpy.context.scene
    if s.camera is None:
        cam = bpy.data.cameras.new('cam')
        s.camera = _obj('cam', cam)
        cam.sensor_fit = 'VERTICAL'
        cam.sensor_height = 36
        cam.clip_start = 0.02
        cam.clip_end = 5000
    o = s.camera
    d = V(mira) - V(loc)
    apuntar(o, V(loc), d)
    if giro:
        o.rotation_quaternion = o.rotation_quaternion @ Matrix.Rotation(giro, 3, 'Z').to_quaternion()
    o.data.lens = lente
    o.data.dof.use_dof = diafragma > 0
    if diafragma:
        o.data.dof.aperture_fstop = diafragma
        o.data.dof.focus_distance = foco or d.length
    return o


# ---------------------------------------------------------------- tiempo
def lerp(a, b, t):
    return a + (b - a) * t


def tramo(t: float, a: float, b: float) -> float:
    return max(0.0, min(1.0, (t - a) / (b - a))) if b > a else float(t >= a)


def suav(x: float) -> float:
    return x * x * (3 - 2 * x)


def ease(t: float, a: float, b: float) -> float:
    return suav(tramo(t, a, b))


def rebote(t: float, a: float, b: float) -> float:
    """0→1 con sobrepaso (entrada elástica)."""
    x = tramo(t, a, b)
    return 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2 if x > 0 else 0.0
