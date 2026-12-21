"""Short 24 «historia primero» (José Salvador Alvarenga, 2012-2014: más de un año a la deriva cruzando el Pacífico).

Como el 19 v2, el 22 y el 23: sin estudio, sin portales, sin gags. Bit narra en off; Chispa y Topo salen solo cuando
preguntan (chubasquero de pescador), en la playa del atolón.
Gancho reforzado (MEMORIA §6): fotograma 0 = en la playa de un atolón, un hombre con el pelo y la barba larguísimos baja
tambaleándose de una barca vieja llena de lapas; corte al detalle de las lapas en el 1,5 s y a Chispa en el 2,8 s;
cartela COSTA DE MÉXICO en el 5,4 s.
Orden: el atolón (misterio) → sale a pescar (puerto) → con Ezequiel → tormenta y motor parado → la corriente se los lleva
(mapa) → qué comían → muere Ezequiel → solo, meses (días y noches, calendario) → más de 10.000 km → llega a Ebon → los
vecinos → nadie le cree → la simulación de Hawái encaja → vuelve a El Salvador → «como si hubiera vuelto a nacer» →
vuelta a la playa del fotograma 0 (bucle).

Reescribe animacion/public/short-24/episodio.json (conserva la voz) y planificacion.md.
Uso: python episodios/short-24-alvarenga/generar_episodio.py .   (desde la raíz del repo; se puede repetir)
"""
import json
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = RAIZ / "animacion/public/short-24/episodio.json"
PLAN = RAIZ / "episodios/short-24-alvarenga/planificacion.md"

NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}
SOLO = {q: {k: {"oculto": True} for k in ("chispa", "topo", "bit") if k != q} for q in ("chispa", "topo", "bit")}

# la playa del fotograma 0 (y del último plano, para el bucle): el hombre baja de la barca tambaleándose
PLAYA_F0 = {"tipo": "atolon", "naufrago": "baja"}
# la playa vacía para las preguntas de Chispa y Topo (sin nadie que les caiga detrás)
PLAYA = {"tipo": "atolon", "naufrago": "ninguno"}

# (marca, toma, qué se ve)
TOMAS = [
    ("0", {"tam": "medio", "x": 540, "y": 1140, "mov": "dolly_in", "pos": NADIE},
     "1 · fotograma 0: playa de un atolón; de una barca vieja baja tambaleándose un hombre con el pelo y la barba larguísimos"),
    ("1+40", {"tam": "detalle", "x": 640, "y": 1368, "mov": "mano", "pos": NADIE},
     "1 · detalle: el casco de la barca, lleno de lapas y algas"),
    ("2", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "2 · Chispa (chubasquero), en la playa: «¿Un año… en el mar?» · +1 AÑO SIN PISAR TIERRA"),
    ("3", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "3 · amanecer en la costa de México: la lancha sale del muelle · COSTA DE MÉXICO · finales de 2012"),
    ("3+76", {"tam": "medio", "x": 600, "y": 1060, "mov": "mano", "pos": NADIE},
     "3 · «José Salvador Alvarenga»: la lancha de cerca · etiqueta ALVARENGA"),
    ("3+128", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "3 · «…tiburones»: pasa una aleta"),
    ("4", {"tam": "medio", "x": 540, "y": 1060, "mov": "mano", "pos": NADIE},
     "4 · en mar abierto, dos siluetas en la lancha · etiqueta EZEQUIEL"),
    ("5", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "5 · la tormenta: olas, lluvia y rayos; la lancha cabecea"),
    ("5+75", {"tam": "detalle", "x": 800, "y": 1150, "mov": "mano", "pos": NADIE},
     "5 · detalle: el motor tose humo y la hélice se para"),
    ("6", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "6 · mapa del Pacífico: la línea de la deriva sale de Chiapas hacia el oeste"),
    ("7", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]},
     "7 · Topo, serio, en la playa: «¿Y qué comían?»"),
    ("8", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "8 · inserto: pez, ave, tortuga · TODO CRUDO · la nube llena el cubo de agua de lluvia"),
    ("9", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "9 · de noche: los dos en la lancha; Ezequiel tumbado"),
    ("9+49", {"tam": "medio", "x": 540, "y": 1060, "mov": "dolly_in", "pos": NADIE},
     "9 · «…y murió en la barca»: la silueta tumbada se apaga; Alvarenga agacha la cabeza"),
    ("10", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "10 · Chispa, triste, en la playa de noche: «¿Y él siguió solo?»"),
    ("11", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "11 · días y noches que pasan sobre la lancha; le crecen el pelo y la barba · calendario DIC 2012 → DIC 2013"),
    ("11+58", {"tam": "medio", "x": 540, "y": 1130, "mov": "mano", "pos": NADIE},
     "11 · «…meses»: la lancha de cerca, cada vez más vieja"),
    ("12", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "12 · mapa: la línea cruza el Pacífico · contador MÁS DE 10.000 KILÓMETROS"),
    ("13", {"tam": "primer", "x": 250, "y": 1330, "mov": "dolly_in", "pos": NADIE},
     "13 · mapa de cerca: la línea llega a las Islas Marshall · 30 ENE 2014"),
    ("13+56", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "13 · «la barca llegó…»: la barca entra por la rompiente y se queda varada · ATOLÓN DE EBON · Islas Marshall"),
    ("14", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "14 · baja tambaleándose; dos vecinos llegan corriendo (el fotograma 0, ahora explicado)"),
    ("14+50", {"tam": "medio", "x": 520, "y": 1120, "mov": "mano", "pos": NADIE},
     "14 · «Casi no podía andar»: los vecinos lo sostienen"),
    ("15", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]},
     "15 · Topo, serio: «¿Y le creyeron?»"),
    ("16", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "16 · «Al principio, no»: el mapa con la ruta en gris · ¿SERÁ VERDAD?"),
    ("16+43", {"tam": "medio", "x": 480, "y": 1040, "mov": "mano", "pos": NADIE},
     "16 · «en Hawái…»: UNIVERSIDAD DE HAWÁI; 16 líneas de corriente salen de México"),
    ("16+95", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "16 · «…y su viaje encajaba»: las líneas llegan junto a las Marshall · ¡ENCAJA!"),
    ("17", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "17 · el avión llega a la costa de El Salvador · EL SALVADOR · febrero de 2014"),
    ("17+46", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "17 · «Su familia…»: la casa del pueblo; tres siluetas esperan"),
    ("18", {"tam": "medio", "x": 520, "y": 980, "mov": "mano", "pos": NADIE},
     "18 · llega el hijo y su madre lo abraza"),
    ("18+46", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "18 · «…su hijo hubiera vuelto a nacer»: plano abierto del abrazo con el sol saliendo detrás"),
    ("18>", {"tam": "medio", "x": 540, "y": 1140, "mov": "dolly_in", "pos": NADIE},
     "cola · vuelta a la playa del fotograma 0: el hombre baja de la barca (bucle)"),
]

ELEMENTOS = [
    # 1-2 · gancho: el hombre baja de la barca en la playa del atolón
    {**PLAYA_F0, "desde": "0", "hasta": "2", "vecinos": "1+2"},
    {**PLAYA, "desde": "2", "hasta": "3"},
    {"tipo": "cifra", "desde": "1+56", "hasta": "2+44", "texto": "+1 AÑO", "sub": "SIN PISAR TIERRA", "y": 300, "size": 190},
    # 3 · sale a pescar
    {"tipo": "puerto", "desde": "3", "hasta": "4", "zarpa": "3+10", "nombre": "3+96", "aleta": "3+128"},
    {"tipo": "cartela", "desde": "3", "hasta": "3+70", "texto": "COSTA DE MÉXICO", "sub": "finales de 2012", "y": 250},
    # 4-5 · con Ezequiel; la tormenta y el motor
    {"tipo": "mar_abierto", "desde": "4", "hasta": "5", "cielo": "dia", "figuras": 2, "nombres": "4+14", "motor": "va"},
    {"tipo": "mar_abierto", "desde": "5", "hasta": "6", "cielo": "tormenta", "figuras": 2, "motor": "va", "motor_para": "5+92",
     "rayos": ["5+5", "5+44"]},
    # 6 · la corriente se los lleva
    {"tipo": "mapa_deriva", "desde": "6", "hasta": "7", "de": 0, "a": 0.18, "dur": 66},
    # 7 · Topo
    {**PLAYA, "desde": "7", "hasta": "8"},
    # 8 · qué comían (inserto a sangre; detrás, el mar)
    {"tipo": "mar_abierto", "desde": "8", "hasta": "9", "cielo": "dia", "figuras": 2, "motor": "parado", "pelo": 0.2},
    {"tipo": "comida", "desde": "8", "hasta": "9", "aves": "8+11", "tortugas": "8+24", "crudo": "8+48", "lluvia": "8+74"},
    # 9 · muere Ezequiel
    {"tipo": "mar_abierto", "desde": "9", "hasta": "10", "cielo": "noche", "figuras": 2, "motor": "parado", "muere": "9+66",
     "pelo": 0.35},
    # 10 · Chispa, de noche
    {**PLAYA, "desde": "10", "hasta": "11", "luz": "noche"},
    # 11 · solo, meses
    {"tipo": "mar_abierto", "desde": "11", "hasta": "12", "cielo": "ciclo", "figuras": 1, "motor": "parado", "pelo": 0.4, "pelo_a": 0.95,
     "y": 1300, "esc": 0.8},
    {"tipo": "calendario", "desde": "11+6", "hasta": "12", "y": 400},
    # 12-13 · más de 10.000 km; llega a las Marshall
    {"tipo": "mapa_deriva", "desde": "12", "hasta": "13", "de": 0.18, "a": 0.93, "dur": 40, "km": True},
    {"tipo": "mapa_deriva", "desde": "13", "hasta": "13+56", "de": 0.93, "a": 1, "dur": 24, "marshall": "13+26"},
    {"tipo": "cartela", "desde": "13", "hasta": "13+54", "texto": "30 ENE 2014", "sub": "más de un año después", "y": 250},
    {"tipo": "atolon", "desde": "13+56", "hasta": "14", "naufrago": "ninguno", "llega": "13+58"},
    {"tipo": "cartela", "desde": "13+84", "hasta": "14+40", "texto": "ATOLÓN DE EBON", "sub": "Islas Marshall", "y": 250},
    # 14 · los vecinos; casi no podía andar
    {**PLAYA_F0, "desde": "14", "hasta": "14+50", "vecinos": "14+2"},
    {"tipo": "atolon", "desde": "14+50", "hasta": "15", "naufrago": "sujetado"},
    # 15 · Topo
    {**PLAYA, "desde": "15", "hasta": "16"},
    # 16 · nadie le cree; la simulación de Hawái encaja
    {"tipo": "mapa_deriva", "desde": "16", "hasta": "17", "de": 1, "a": 1, "tenue": True, "hawai": "16+43", "simula": "16+54",
     "encaja": "16+136"},
    {"tipo": "sello", "desde": "16+2", "hasta": "16+42", "texto": "¿SERÁ VERDAD?", "y": 430, "size": 96, "rot": -4},
    # 17-18 · vuelve a casa
    {"tipo": "regreso", "desde": "17", "hasta": "17+46", "modo": "avion"},
    {"tipo": "cartela", "desde": "17", "hasta": "17+44", "texto": "EL SALVADOR", "sub": "febrero de 2014", "y": 250},
    {"tipo": "regreso", "desde": "17+46", "hasta": "18>", "modo": "familia", "abrazo": "18"},
    # cola · vuelta al fotograma 0 (bucle)
    {**PLAYA_F0, "desde": "18>", "hasta": "18>+60"},
    # cierre «síguenos» sin voz (prueba 21-dic): texto adaptado al tipo de vídeo (aquí, historia real); se funde antes del bucle
    {"tipo": "siguenos", "desde": "18>-20", "texto": "¿Más historias que *YA PASARON*?"},
]

ACCIONES = {
    "chispa": [{"t": "2", "accion": "sorpresa", "mira": [0.8, -0.5]}, {"t": "2>", "accion": "reposo", "mira": [0.8, -0.5]},
               {"t": "10", "accion": "triste", "mira": [1, -0.2]}],
    "topo": [{"t": "7", "accion": "reposo", "mira": [1, -0.3]}, {"t": "15", "accion": "reposo", "mira": [0.8, -0.5]}],
    "bit": [],
}

MUSICA = [("0", "misterio", 0.5), ("3", "aventura", 0.45), ("5", "tension", 0.6), ("6", "misterio", 0.45),
          ("8", "tension", 0.4), ("9", "misterio", 0.4), ("11", "misterio", 0.45), ("12", "aventura", 0.5),
          ("13+56", "epica", 0.55), ("15", "tension", 0.45), ("16+43", "aventura", 0.5), ("16+136", "epica", 0.6),
          ("17+46", "misterio", 0.4), ("18", "epica", 0.6), ("18>", "misterio", 0.5)]

AMBIENTES = [("0", "playa", 0.8), ("3", "mar_amanecer", 0.7), ("5", "mar_tormenta", 0.8), ("6", "estudio", 0.3),
             ("7", "playa", 0.7), ("8", "mar_amanecer", 0.5), ("9", "mar_noche", 0.7), ("10", "playa_noche", 0.7),
             ("11", "mar_amanecer", 0.6), ("12", "estudio", 0.3), ("13+56", "playa", 0.8), ("16", "estudio", 0.3),
             ("17", "cielo", 0.6), ("17+46", "barrio", 0.7), ("18>", "playa", 0.8)]

GRADO = [("0", "calido"), ("3", "amanecer"), ("4", "neutro"), ("5", "tormenta"), ("6", "frio"), ("7", "calido"),
         ("8", "neutro"), ("9", "noche"), ("11", "frio"), ("13+56", "calido"), ("16", "frio"), ("17", "calido")]


def main() -> None:
    e = json.loads(EP.read_text()) if EP.exists() else {}
    nuevo = {
        "titulo": "El náufrago que cruzó el Pacífico (Alvarenga, 2012-2014)",
        "voz": e.get("voz", "short-24/voz.wav"),
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "5+5", "fuerza": 0.6}, {"t": "5+44", "fuerza": 0.5}, {"t": "5+92", "fuerza": 0.4},
                   {"t": "13+60", "fuerza": 0.4}, {"t": "16+136", "fuerza": 0.4}],
        "noche": [],
        "cola": 51,
        "mundos": [{"t": "0", "tipo": "mar", "luz": "dia"}],
        "bandas": [],
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "musica": {"estilo": "misterio", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": t, "lugar": lg, "nivel": n} for t, lg, n in AMBIENTES],
        },
        "acciones": ACCIONES,
        "elementos": ELEMENTOS,
        "subtitulos_sombra": True,
        "vestuario": [{"t": "0", "quien": "chispa", "traje": "chubasquero", "poof": False},
                      {"t": "0", "quien": "topo", "traje": "chubasquero", "poof": False}],
        "estados": [],
        "pantallas": [],
        "atmosfera": [{"t": "5", "hasta": "6", "lluvia": 0.6, "viento": 0.6, "fundido": 0}],
        "relampagos": ["5+5", "5+44"],
        "pausas": [{"t": "9+62", "dur": 10}],
        "grado": [{"t": t, "preset": p, "fundido": 0} for t, p in GRADO],
        "tomas": [{"t": t, **d} for t, d, _ in TOMAS],
    }
    EP.write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {d['tam']}{' · ' + d['quien'] if 'quien' in d else ''} | {q} |" for t, d, q in TOMAS)
    PLAN.write_text(
        "# Short 24 · planificación «historia primero»\n\n"
        "Sin estudio, sin portales, sin gags. Bit narra en off; Chispa y Topo salen solo cuando preguntan (chubasquero), en la\n"
        "playa del atolón. Alvarenga, Ezequiel, los vecinos de Ebon y la familia son siluetas sin rasgos (personas reales).\n"
        "La ruta del mapa es aproximada (rotulada «ruta aproximada»). El último plano vuelve a la playa del fotograma 0 (bucle).\n\n"
        "| Marca | Toma | Qué se ve |\n|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {len(ELEMENTOS)} elementos → {EP}")


if __name__ == "__main__":
    main()
