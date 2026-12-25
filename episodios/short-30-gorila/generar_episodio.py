"""Short 30 «historia primero» en corte limpio: el niño que cayó al foso de los gorilas (Jersey, 31 de agosto de 1986).

Cada toma es un plano de `animacion/src/mascotas/gorila_planos.tsx` o `gorila_planos2.tsx`, pedido por nombre en «pintados».
El decorado está en `gorila_set.tsx`. Datos, fuentes y mapa de tensión en guion.md.

Uso (desde la raíz): python episodios/short-30-gorila/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-30"
PUB = RAIZ / "animacion/public" / EP
COLA = 42

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "gor_f0", "general", "mano", "1 · fotograma 0: la mano del gorila baja hacia la espalda del niño; arriba, la gente grita"),
    ("2-3", "gor_nino", "primer", "mano", "2 · la cara del niño, dormida; entra la manaza"),
    ("3-3", "gor_peso", "primer", "mano", "3 · la cara de él llena la pantalla · +100 KG"),
    ("3+50", "gor_manoq", "detalle", "fija", "3 · la mano del niño, quieta · NI MOVERSE"),
    ("3+89", "gor_bocaq", "detalle", "fija", "3 · su boca, cerrada · NI GRITAR"),
    ("4-3", "gor_solo", "gran_general", "dolly_out", "4 · los dos solos en el foso, la gente arriba · SE CAYÓ AL FOSO, JERSEY 1986"),
    ("4+36", "gor_incons", "primer", "mano", "4 · la sombra del gorila le tapa la cara"),
    ("5-3", "gor_ojosg", "detalle", "mano", "5 · los ojos de él"),
    ("5+31", "gor_parpado", "detalle", "mano", "5 · el párpado del niño tiembla"),
    ("6-3", "gor_sienta", "general", "mano", "6 · el gorila se agacha y se sienta"),
    ("6+44", "gor_mira", "medio", "mano", "6 · la carota a un palmo de la suya"),
    ("7-3", "gor_levanta", "medio", "mano", "7 · desde el suelo: la mano sube y lo tapa todo"),
    ("8-6", "gor_toca", "medio", "mano", "8 · le acaricia la espalda"),
    ("9-3", "gor_vienen", "general", "travelling", "9 · tres gorilas más vienen en fila"),
    ("10-3", "gor_hembra", "medio", "mano", "10 · una hembra alarga la mano hacia el niño"),
    ("10+26", "gor_aparta", "general", "mano", "10 · él la aparta con la mano abierta"),
    ("11-3", "gor_planta", "general", "mano", "11 · cae plantado delante del niño y enseña los dientes"),
    ("11+40", "gor_entre", "gran_general", "travelling", "11 · la cámara va del niño a todos los demás"),
    ("12-3", "gor_asoman", "medio", "mano", "12 · Topo y Chispa, asomados con la gente (su único plano)"),
    ("13-3", "gor_medio", "general", "mano", "13 · él sigue ahí, de guardia"),
    ("13+32", "gor_manom", "detalle", "dolly_in", "14 · la misma mano de antes… y un dedo se mueve"),
    ("15-3", "gor_nota", "primer", "mano", "15 · «ahora no», en off: a él se le van los ojos y luego la cabeza"),
    ("16-3", "gor_ojo", "detalle", "fija", "16 · el ojo se abre y dentro está el gorila"),
    ("17-3", "gor_bocag", "detalle", "mano", "17 · la misma boca de antes, abierta del todo"),
    ("17+19", "gor_grita", "primer", "mano", "17 · el niño grita"),
    ("17>+2", "gor_congela", "primer", "fija", "silencio · el que se asusta es él"),
    ("18-3", "gor_corre", "general", "mano", "18 · sale corriendo"),
    ("19-3", "gor_dentro", "general", "travelling", "19 · mete en la caseta a los suyos"),
    ("19+44", "gor_fuera", "medio", "mano", "19 · uno joven se queda y se vuelve hacia el niño"),
    ("20-3", "gor_palo", "general", "mano", "20 · el cuidador lo frena con un palo"),
    ("20+42", "gor_coge", "medio", "mano", "20 · uno de la ambulancia lo tiene en brazos"),
    ("21-3", "gor_suben", "gran_general", "grua", "21 · lo suben con una cuerda"),
    ("21+32", "gor_vivo", "primer", "mano", "21 · ¡vivo!: la gente lo celebra"),
    ("22-3", "gor_lejos", "medio", "mano", "22 · «¿y por qué no le hizo nada?», en off: el gorila se asoma desde la caseta"),
    ("23-3", "gor_calma", "primer", "mano", "23 · el mismo retrato de «+100 KG», y ya no da miedo"),
    ("23+36", "gor_padre", "medio", "mano", "23 · tiene una cría en brazos"),
    ("24-3", "gor_duerme", "general", "mano", "24 · aquel niño, hoy: la mano en la espalda de su hijo dormido"),
    ("24>+16", "gor_final", "general", "mano", "cierre · vuelve al fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "4", "hasta": "4+58", "texto": "SE CAYÓ AL FOSO", "sub": "Zoo de Jersey, 1986", "y": 170},
    {"tipo": "siguenos", "desde": "24+50", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

# muy baja desde la frase 6; nada justo antes de «el niño se mueve» y de «y grita»; vuelve cuando él sale corriendo
MUSICA = [("0", "tension", 0.85), ("3-3", "tension", 0.6), ("4-3", "misterio", 0.45), ("5-3", "tension", 0.55), ("6-3", "misterio", 0.22), ("7-3", "misterio", 0.1), ("8-6", "misterio", 0.4),
          ("9-3", "tension", 0.8), ("11-3", "tension", 0.95), ("12-3", "misterio", 0.3), ("13+20", "misterio", 0.0), ("18-3", "aventura", 0.95), ("19+44", "tension", 0.85),
          ("21-3", "epica", 0.95), ("22-3", "misterio", 0.3), ("23+36", "epica", 0.55), ("24>+16", "tension", 0.6)]

SFX = [("0+3", "grunido", 0.32, 0.9), ("2+4", "bufido", 0.22, 0.9), ("3+1", "golpe_seco", 0.35, 0.4), ("3+50", "golpe_seco", 0.28, 0.3), ("3+89", "golpe_seco", 0.28, 0.3), ("5-3", "bufido", 0.3, 0.9),
       ("6+34", "golpe_seco", 0.3, 0.5), ("6+66", "bufido", 0.32, 1.0),
       ("7+4", "corazon", 0.24, 0.5), ("7+26", "corazon", 0.24, 0.5), ("7+42", "corazon", 0.5, 0.5),
       ("9+2", "golpe_seco", 0.35, 0.3), ("9+10", "golpe_seco", 0.3, 0.3), ("9+18", "golpe_seco", 0.35, 0.3), ("9+26", "golpe_seco", 0.3, 0.3),
       ("10+33", "golpe_seco", 0.6, 0.4), ("11+6", "golpe_seco", 0.95, 0.5), ("11+12", "grunido", 0.42, 1.0),
       ("13+36", "corazon", 0.4, 0.5), ("13+56", "corazon", 0.48, 0.5), ("14>+2", "corazon", 0.5, 0.5), ("15+16", "corazon", 0.28, 0.5), ("15>+1", "corazon", 0.5, 0.4), ("16+6", "golpe_seco", 0.4, 0.3), ("16+34", "corazon", 0.7, 0.5),
       ("18+11", "golpe_seco", 0.7, 0.4), ("18+19", "golpe_seco", 0.6, 0.4), ("18+27", "golpe_seco", 0.5, 0.4), ("18+35", "golpe_seco", 0.35, 0.4), ("18+43", "golpe_seco", 0.22, 0.4),
       ("19+58", "grunido", 0.4, 1.0), ("20+1", "golpe_seco", 0.5, 0.3), ("20+6", "grunido", 0.32, 0.8), ("21+4", "crujido", 0.1, 0.9), ("21+32", "vitores", 0.16, 1.4), ("22+6", "bufido", 0.2, 1.0)]

AMBIENTES = [("0", "zoo_gente", 0.55), ("2-3", "zoo", 0.4), ("4-3", "zoo_gente", 0.4), ("4+36", "zoo", 0.35), ("7-3", "zoo", 0.15), ("9-3", "zoo_gente", 0.35), ("13-3", "zoo", 0.2), ("13+32", "zoo", 0.0), ("18-3", "zoo_gente", 0.5),
             ("19-3", "zoo", 0.35), ("21-3", "zoo_gente", 0.5), ("22-3", "zoo", 0.4), ("24-3", "casa_noche", 0.35), ("24>+16", "zoo_gente", 0.5)]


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
        "titulo": "El niño que cayó al foso de los gorilas",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "3+1", "fuerza": 0.4}, {"t": "10+33", "fuerza": 0.5}, {"t": "11+6", "fuerza": 0.9}, {"t": "16+6", "fuerza": 0.3}, {"t": "17", "fuerza": 0.7}, {"t": "18+11", "fuerza": 0.5}, {"t": "20+1", "fuerza": 0.4}],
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
    (RAIZ / "episodios/short-30-gorila/planificacion.md").write_text(
        "# Short 30 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/gorila_planos.tsx` o `gorila_planos2.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
