"""Short 31 «historia primero» en corte limpio: el hombre atrapado en la grúa, sobre el incendio (Atlanta, 12 de abril de 1999).

Cada toma es un plano de `animacion/src/mascotas/grua_planos.tsx` o `grua_planos2.tsx`, pedido por nombre en «pintados».
El decorado está en `grua_set.tsx`. Datos, fuentes y mapa de tensión en guion.md.

Uso (desde la raíz): python episodios/short-31-grua/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-31"
PUB = RAIZ / "animacion/public" / EP
COLA = 42

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "gru_f0", "medio", "mano", "1 · fotograma 0: él, asomado a la cabina de la grúa; debajo, todo ardiendo"),
    ("2-3", "gru_escalera", "detalle", "mano", "2 · las llamas suben por la escalera y él retira los pies"),
    ("2+24", "gru_entera", "gran_general", "dolly_out", "2 · la grúa entera sobre la fábrica en llamas · 67 METROS"),
    ("3-3", "gru_base", "general", "mano", "3 · la base de la grúa se pone roja"),
    ("4-3", "gru_tornillos", "detalle", "mano", "4 · los tornillos tiemblan y la chapa se agrieta"),
    ("4+24", "gru_caeria", "gran_general", "fija", "4 · lo que pasaría: una copia transparente de la grúa se cae con él dentro"),
    ("5-3", "gru_aguanta", "primer", "mano", "5 · su cara, agarrado al borde · ATLANTA, 1999"),
    ("6-3", "gru_quema", "medio", "mano", "6 · el mando quema: aparta la mano"),
    ("6+26", "gru_sale", "general", "mano", "6 · sale de la cabina al brazo"),
    ("6+57", "gru_arde", "general", "mano", "6 · la cabina revienta en llamas a su espalda"),
    ("7-3", "gru_corre", "general", "travelling", "7 · corre por el brazo con el fuego detrás"),
    ("7+42", "gru_zapatos", "detalle", "mano", "7 · las suelas se le derriten"),
    ("8-3", "gru_llega", "general", "mano", "8 · frena en el borde"),
    ("8+32", "gru_cenital", "gran_general", "dolly_out", "8 · desde arriba: la punta, él, y fuego por todas partes"),
    ("9-3", "gru_llega1", "general", "mano", "9 · llega un helicóptero"),
    ("10-3", "gru_piloto", "primer", "mano", "10 · a la piloto el calor le quema el brazo y la pierna"),
    ("10+47", "gru_seva", "general", "mano", "10 · da la vuelta y se va"),
    ("11-3", "gru_solo", "primer", "mano", "11 · «no te vayas», en off: baja la mano"),
    ("12-3", "gru_hora", "general", "fija", "12 · tumbado sobre el hormigón; el reloj da una vuelta entera"),
    ("12+50", "gru_despierta", "primer", "mano", "12 · oye algo y abre los ojos"),
    ("12+70", "gru_llega2", "general", "mano", "12 · otro helicóptero, verde, sale del humo"),
    ("13-3", "gru_trae", "gran_general", "grua", "13 · la cámara baja por el cable hasta el bombero"),
    ("13+34", "gru_cuelga", "gran_general", "mano", "13 · todo junto: el helicóptero, el hilo, el bombero y él"),
    ("14-3", "gru_traga", "primer", "mano", "14 · la cara del bombero: traga saliva"),
    ("14+34", "gru_vertigo", "detalle", "mano", "14 · lo que ve: sus botas y, muy abajo, la punta de la grúa"),
    ("15-3", "gru_gira", "general", "mano", "15 · gira en el aire"),
    ("15+43", "gru_choca", "general", "mano", "15 · choca con la grúa"),
    ("15>-11", "gru_nollega", "detalle", "mano", "silencio · la mano busca el borde y no llega"),
    ("16-3", "gru_agarra", "detalle", "mano", "16 · se agarra"),
    ("17-3", "gru_juntos", "medio", "mano", "17 · le pone el arnés"),
    ("17+20", "gru_clic", "detalle", "fija", "17 · el mosquetón se cierra · 90 SEGUNDOS"),
    ("18-3", "gru_pulgar", "detalle", "mano", "18 · pulgar arriba"),
    ("18>+1", "gru_despegan", "detalle", "fija", "silencio · las cuatro botas dejan de tocar el suelo"),
    ("19-3", "gru_vuelan", "general", "travelling", "19 · vuelan los dos"),
    ("19+20", "gru_losdos", "medio", "mano", "19 · los dos, riéndose, contra el cielo"),
    ("20-3", "gru_bajan", "gran_general", "grua", "20 · los bajan sobre una colina verde"),
    ("20+40", "gru_tumbas", "general", "mano", "20 · es un cementerio"),
    ("20+74", "gru_vivos", "medio", "mano", "20 · vivo, apoyado en una lápida"),
    ("21-3", "gru_asoman", "medio", "fija", "21 · Topo y Chispa, detrás de dos lápidas (su único plano)"),
    ("22-3", "gru_tiempo", "gran_general", "fija", "22 · un rato antes: fuego pequeño y la escalera libre"),
    ("23-3", "gru_sequeda", "medio", "mano", "23 · coge los mandos"),
    ("23+32", "gru_ayuda", "general", "fija", "23 · lo que pensaba: la grúa ayudando a apagar el fuego"),
    ("23>-3", "gru_final", "medio", "mano", "cierre · vuelve al fotograma 0 (bucle), y ahora se sabe por qué está ahí"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "5+9", "hasta": "6-4", "texto": "ATLANTA, 1999", "sub": "Una fábrica en obras", "y": 170},
    {"tipo": "cartela", "desde": "17+21", "hasta": "18-4", "texto": "90 SEGUNDOS", "sub": "para ponérselo", "y": 170},
    {"tipo": "siguenos", "desde": "23+56", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

# baja cuando se queda solo y antes de que se agarre; sube cuando vuelan; casi nada en «tuvo tiempo»
MUSICA = [("0", "tension", 0.9), ("3-3", "tension", 0.7), ("5-3", "misterio", 0.3), ("6-3", "tension", 0.65), ("6+57", "tension", 0.85), ("8+32", "misterio", 0.35), ("9-3", "epica", 0.55), ("10-3", "tension", 0.85),
          ("11-3", "misterio", 0.15), ("12+70", "tension", 0.7), ("14-3", "misterio", 0.35), ("15-3", "tension", 0.95), ("15+48", "misterio", 0.0), ("17-3", "tension", 0.65), ("18-3", "misterio", 0.12),
          ("19-3", "epica", 1.0), ("20+40", "epica", 0.45), ("21-3", "misterio", 0.3), ("22-3", "misterio", 0.15), ("23+32", "epica", 0.55), ("23>-3", "tension", 0.6)]

SFX = [("0+2", "llamarada", 0.45, 1.3), ("2+2", "llamarada", 0.3, 0.9), ("2+33", "golpe_seco", 0.35, 0.4), ("3+6", "acero", 0.3, 1.6),
       ("4+1", "acero", 0.11, 1.1), ("4+33", "acero", 0.1, 1.4), ("4+50", "golpe_seco", 0.24, 0.5),
       ("5+22", "corazon", 0.24, 0.5), ("5+52", "corazon", 0.3, 0.5), ("6+14", "chamusca", 0.28, 0.8), ("6+26", "golpe_seco", 0.35, 0.3), ("6+68", "llamarada", 0.6, 1.4),
       ("7+2", "golpe_seco", 0.22, 0.2), ("7+11", "golpe_seco", 0.22, 0.2), ("7+20", "golpe_seco", 0.22, 0.2), ("7+29", "golpe_seco", 0.22, 0.2), ("7+38", "golpe_seco", 0.22, 0.2),
       ("7+44", "chamusca", 0.35, 0.8), ("7+68", "chamusca", 0.35, 0.8), ("8+11", "golpe_seco", 0.4, 0.3), ("8+34", "corazon", 0.4, 0.5),
       ("10+16", "llamarada", 0.45, 1.0), ("10+24", "chamusca", 0.35, 0.9), ("12+1", "tic_tac", 0.3, 1.6),
       ("14+24", "corazon", 0.26, 0.5), ("14+58", "corazon", 0.35, 0.5), ("15+2", "viento", 0.35, 1.5),
       ("15+48", "golpe_seco", 1.0, 0.6), ("15+48", "acero", 0.5, 1.0), ("15>+2", "corazon", 0.6, 0.5), ("16-4", "corazon", 0.6, 0.5), ("16+12", "golpe_seco", 0.75, 0.4), ("16+26", "golpe_seco", 0.45, 0.3),
       ("17+23", "mosqueton", 0.6, 0.35), ("18+6", "golpe_seco", 0.3, 0.3), ("18>+2", "corazon", 0.5, 0.5), ("18>+9", "crujido", 0.22, 0.6), ("19-1", "viento", 0.4, 1.6),
       ("20+66", "golpe_seco", 0.3, 0.3), ("20+74", "vitores", 0.12, 1.2), ("22+12", "golpe_seco", 0.25, 0.3), ("23+6", "golpe_seco", 0.35, 0.3), ("23+50", "chorreo", 0.22, 1.5), ("23>+24", "llamarada", 0.35, 1.0)]

AMBIENTES = [("0", "incendio", 0.6), ("5-3", "cabina_grua", 0.22), ("6+26", "incendio", 0.4), ("9-3", "incendio_heli", 0.6), ("11-3", "incendio", 0.35), ("12+62", "incendio_heli", 0.6), ("14-3", "incendio_heli", 0.24),
             ("15-3", "incendio_heli", 0.6), ("15>-11", "incendio", 0.12), ("17-3", "incendio_heli", 0.45), ("18>+1", "incendio", 0.12), ("19-3", "campo_heli", 0.6), ("20+40", "campo_heli", 0.3), ("21-3", "zoo", 0.3),
             ("23-3", "cabina_grua", 0.35), ("23>-3", "incendio", 0.55)]


def main() -> None:
    lineas = json.loads((PUB / "linea_tiempo.json").read_text())

    def f(m: str) -> int:  # misma sintaxis que tipos.ts
        n, fin, d = re.fullmatch(r"(\d+)(>)?([+-]\d+)?", m).groups()
        if n == "0":
            return int(d or 0)
        ln = lineas[int(n) - 1]
        return round((ln["fin"] if fin else ln["ini"]) * 30) + int(d or 0)

    total = round(lineas[-1]["fin"] * 30) + COLA
    ini = [f(t[0]) for t in TOMAS] + [total]
    oculto = {q: {"oculto": True} for q in ("chispa", "topo", "bit")}
    nuevo = {
        "titulo": "El hombre atrapado en la grúa, sobre el incendio",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "2+33", "fuerza": 0.3}, {"t": "4+50", "fuerza": 0.4}, {"t": "6+68", "fuerza": 0.8}, {"t": "15+48", "fuerza": 0.9}, {"t": "16+12", "fuerza": 0.6}, {"t": "17+23", "fuerza": 0.3}],
        "noche": [], "cola": COLA, "bandas": [], "mundos": [], "acciones": {}, "estados": [], "pantallas": [], "vestuario": [],
        "pintados": [{"t": t, "plano": n} for t, n, *_ in TOMAS],
        "tomas": [{"t": t, "tam": tam, "x": 540, "y": 960, "mov": mov, "pos": oculto} for t, _, tam, mov, _ in TOMAS],
        "subtitulos_sombra": True, "subtitulos_y": 1455, "subtitulos_corte": 38,
        "elementos": ELEMENTOS,
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "sfx": [{"t": t, "fx": n, "vol": v, "dur": d} for t, n, v, d in SFX],
            "musica": {"estilo": "tension", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": t, "lugar": lg, "nivel": n} for t, lg, n in AMBIENTES],
        },
    }
    (PUB / "episodio.json").write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {ini[k]}-{ini[k + 1]} | `{n}` | {tam} | {q} |" for k, (t, n, tam, _, q) in enumerate(TOMAS))
    (RAIZ / "episodios/short-31-grua/planificacion.md").write_text(
        "# Short 31 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/grua_planos.tsx` o `grua_planos2.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
