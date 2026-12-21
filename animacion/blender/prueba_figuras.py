"""Hoja de figuras: comprueba muñecos y materiales de un vistazo. Uso: python prueba_figuras.py salida.png [pct] [muestras]"""
import sys, time, math
from taller import *
from figuras import *
sal, pct, mu = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 40, int(sys.argv[3]) if len(sys.argv) > 3 else 20
limpiar(); motor(pct, mu)
cielo('#3E8BE0', '#FFC9A0', 0.8)
import os
if os.environ.get('VT'): bpy.context.scene.view_settings.look='None'; bpy.context.scene.view_settings.view_transform=os.environ['VT']
sol((1, 1.2, -0.75), '#FFD2A0', 4.5, 2)
terreno(14, 14, 60, 0.05, nieve(), frec=0.8)
ps = [Persona(1.64, 0.185, '#F3C6A5', ('moño', '#8C3B22'), '#2F9E77', '#C9A58A', '#6B2737', falda='#4B3A66', chaqueta='#247A5B', gafas=False, iris='#5A7D3A'),
      Persona(1.12, 0.20, '#F6CDB0', ('coletas', '#D9A441'), '#F26B8A', '#5A6FB0', '#8C3B4A'),
      Persona(1.12, 0.20, '#EDB58C', ('corto', '#4A2E1F'), '#F2B632', '#3E5C8A', '#4A3B34'),
      Persona(1.05, 0.20, '#C98B62', ('rizos', '#2A1B18'), '#4AA3DF', '#6B5B4A', '#2B2B33')]
ps[0].poner((-0.55, 1.1, 0)); ps[1].poner((-0.95, 0, 0), 0.15); ps[2].poner((-0.2, -0.05, 0)); ps[3].poner((0.62, 0.1, 0), -0.15)
ps[0].pose(cara=dict(boca='abierta', ap=0.8, cejas=0.4, mira=(0.3, 0)), manos=((-0.5, -0.25, 1.25), (0.36, -0.2, 0.8)))
ps[1].pose(cara=dict(boca='o', ap=0.9, cejas=0.5, ceja_alto=0.08, parpado=0.0))
ps[2].pose(cara=dict(boca='sonrisa'), manos=((-0.42, -0.1, 0.95), (0.3, -0.1, 0.4)))
ps[3].pose(cara=dict(boca='triste', cejas=0.6, mira=(0.4, 0.2)))
a = Chispa(0.26).poner((-0.85, -1.25, 0)); b = Topo(0.25).poner((0.0, -1.25, 0)); c = Bit(0.25).poner((0.8, -1.25, 0))
a.pose(cara=dict(boca='abierta', ap=0.9, parpado=0.0), manos=((-0.55, -0.1, 0.75), (0.5, -0.1, 0.72)))
b.pose(cara=dict(boca='sonrisa')); c.pose(cara=dict(boca='sonrisa'))
camara((0, -6.4, 1.75), (0, 0, 0.62), 50, diafragma=2.8)
t = time.time(); render(sal); print('render', round(time.time() - t, 1))
