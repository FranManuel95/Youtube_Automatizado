"""Genera animacion/public/short-13/episodio.json (Short 13, el meteorito de Cheliábinsk).

Estructura (regla 10 de CLAUDE.md): gancho en el estudio (bola de fuego) → portal → ciudad nevada → portal → estudio.
Uso: python episodios/short-13-meteorito/generar_episodio.py animacion/public/short-13/episodio.json
"""
import json
import sys


def acc(*xs):
    return [{"t": x[0], "accion": x[1], **({"mira": x[2]} if len(x) > 2 else {})} for x in xs]


def mov(*xs):
    return [{"t": t, "x": x, "brusco": True} for t, x in xs]


def plano(t, zoom, quien=None, x=None, y=None, latigo=False):
    d = {"t": t, "zoom": zoom}
    if quien:
        d["quien"] = quien
    if x is not None:
        d["x"], d["y"] = x, y
    d["latigo" if latigo else "corte"] = True
    return d


def onom(desde, hasta, texto, x, y, size=120, color="#FFE75A", rot=-5):
    d = {"tipo": "onomatopeya", "desde": desde, "texto": texto, "x": x, "y": y, "size": size, "color": color, "rot": rot}
    if hasta:
        d["hasta"] = hasta
    return d


S = 1555  # suelo
ep = {
    "titulo": "¿Y si una bola de fuego cruza el cielo de tu ciudad? Ya pasó",
    "voz": "short-13/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30", "movimientos": mov(("3-10", 230), ("4+8", 300), ("8+66", 110), ("10", 250),
                                                                  ("14+2", 540), ("14+128", 1150))},
        "topo": {"x": 230, "aparece": "1-30", "movimientos": mov(("1+4", 300), ("3-10", 540), ("4+8", 470), ("8+66", 360),
                                                                ("10", 540), ("11+6", 690), ("12", 560), ("14+2", 260), ("14+132", -220))},
        "bit": {"x": 860, "aparece": "1-30", "espejo": True, "movimientos": mov(("2+120", 700), ("3-10", 870), ("8+66", 980),
                                                                              ("10", 870), ("11", 960), ("12", 870), ("14+2", 840), ("14+136", 1260))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-5", 1.3), ("1+48", 0.9), ("2+19", 0.8), ("3+48", 0.8), ("4+8", 1.4), ("4+56", 0.9), ("5+10", 1.3), ("6+6", 1.7),
        ("6+47", 1.0), ("7+24", 0.8), ("8+65", 2.0), ("8+107", 1.6), ("9", 0.8), ("10+5", 1.0), ("10+119", 1.1),
        ("11+17", 0.9), ("12+60", 0.9), ("12+151", 1.2), ("12+172", 1.5), ("13", 0.8), ("14+11", 1.2), ("14+78", 1.5), ("14+126", 1.3)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "ciudad", "luz": "dia", "nieve": True},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+40", 1.7, quien="chispa"), plano("1+70", 1.0, latigo=True),
        plano("2", 1.7, quien="bit"), plano("2+60", 1.0),
        plano("3-10", 1.0), plano("3+30", 1.8, quien="topo"),
        plano("4", 1.0, latigo=True), plano("4+56", 1.0),
        plano("5", 1.9, quien="chispa"), plano("5+30", 1.3, x=540, y=700),
        plano("6", 1.0), plano("6+40", 1.4, x=620, y=600), plano("6+70", 1.0),
        plano("7", 1.9, quien="topo"),
        plano("8", 1.6, quien="bit"), plano("8+60", 1.0), plano("8+107", 1.5, x=880, y=1000), plano("8+130", 1.4, x=200, y=1000),
        plano("8+150", 1.0),
        plano("9", 1.95, quien="chispa"),
        plano("10", 1.0), plano("10+60", 1.5, quien="bit"), plano("10+115", 1.0),
        plano("11", 1.8, quien="topo"), plano("11+40", 1.3, x=760, y=1100),
        plano("12", 1.6, quien="bit"), plano("12+55", 1.0), plano("12+100", 1.0), plano("12+150", 1.0),
        plano("13", 1.9, quien="chispa"),
        plano("14+2", 1.0), plano("14+11", 1.6, quien="chispa"), plano("14+50", 1.0), plano("14+100", 1.5, quien="topo"), plano("14+126", 1.0),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "epica", 0.85), ("1+82", "comedia", 0.5), ("2+148", "misterio", 0.4), ("3-10", "comedia", 0.45),
                ("4", "tension", 0.7), ("5", "epica", 0.8), ("6+10", "tension", 0.6), ("7", "comedia", 0.35), ("8+60", "epica", 0.9),
                ("9", "misterio", 0.45), ("10+119", "aventura", 0.55), ("11", "comedia", 0.5), ("12+50", "misterio", 0.55),
                ("12+150", "tension", 0.75), ("13", "misterio", 0.4), ("14+2", "comedia", 0.6), ("14+66", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+17", "senala", [1, -0.8]), ("1+60", "salta"), ("2", "reposo", [1, 0]),
                      ("3", "piensa"), ("3+50", "rie"), ("4", "sorpresa"), ("4+8", "golpeado"), ("4+40", "senala", [1, -0.6]),
                      ("5", "salta"), ("5+20", "sorpresa"), ("6", "senala", [0.4, -1]), ("6+8", "golpeado"), ("7", "piensa"),
                      ("8", "reposo", [1, 0]), ("8+66", "golpeado"), ("8+110", "sorpresa"), ("9", "sorpresa"), ("10", "triste"),
                      ("10+119", "salta"), ("11", "piensa"), ("12", "reposo", [1, 0]), ("12+150", "sorpresa"), ("12+172", "golpeado"),
                      ("13", "piensa"), ("14+2", "salta"), ("14+40", "rie"), ("14+66", "senala", [1, -0.8]), ("14+128", "corre")),
        "topo": acc(("1-30", "sorpresa"), ("1+4", "golpeado"), ("1+40", "sorpresa"), ("2", "reposo", [1, 0]), ("3", "rie"),
                    ("3+62", "orgulloso"), ("4", "sorpresa"), ("4+8", "golpeado"), ("4+40", "sorpresa"), ("5", "reposo", [1, 0]),
                    ("5+10", "sorpresa"), ("6", "reposo", [0, -1]), ("6+8", "golpeado"), ("7", "orgulloso"), ("7+30", "bosteza"),
                    ("8", "reposo", [1, 0]), ("8+66", "golpeado"), ("8+120", "sorpresa"), ("9", "reposo", [1, 0]),
                    ("10", "triste"), ("10+119", "rie"), ("11", "salta"), ("11+30", "senala", [1, -0.7]), ("12", "reposo", [1, 0]),
                    ("12+150", "sorpresa"), ("12+172", "golpeado"), ("13", "reposo", [1, 0]), ("14+2", "sorpresa"),
                    ("14+40", "rie"), ("14+78", "golpeado"), ("14+132", "corre")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "senala", [-1, -0.8]), ("2", "presenta"), ("2+120", "senala", [-1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("3+50", "piensa"), ("4", "presenta"), ("4+8", "golpeado"), ("4+40", "presenta"),
                   ("5", "reposo", [-1, 0]), ("5+10", "sorpresa"), ("6", "presenta"), ("6+8", "golpeado"), ("6+40", "levanta"),
                   ("7", "reposo", [-1, 0]), ("7+30", "piensa"), ("8", "presenta"), ("8+66", "golpeado"), ("8+110", "senala", [1, -0.3]),
                   ("9", "reposo", [-1, 0]), ("10", "presenta"), ("10+119", "levanta"), ("11", "reposo", [-1, 0]),
                   ("12", "presenta"), ("12+100", "senala", [-1, -0.6]), ("12+172", "golpeado"), ("13", "reposo", [-1, 0]),
                   ("14+2", "reposo", [-1, 0]), ("14+78", "sorpresa"), ("14+136", "corre")),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: una bola de fuego enorme cruza el fondo de color y deja su estela
        {"tipo": "estela_humo", "desde": "1-30", "hasta": "2+140", "de": [-250, 120], "a": [1350, 700], "dur": 50, "ancho": 46},
        {"tipo": "bola_fuego", "desde": "1-30", "hasta": "1+40", "de": [-250, 120], "a": [1350, 700], "dur": 50, "esc": 1.5},
        onom("1-30", "1+18", "¡FIUUU!", 680, 720, 110, rot=8),
        {"tipo": "efecto", "desde": "1+4", "hasta": "1+60", "efecto": "estrellas", "quien": "topo"},
        {"tipo": "efecto", "desde": "1+60", "hasta": "2", "efecto": "gota", "quien": "topo"},
        {"tipo": "sello", "desde": "2+19", "hasta": "2+118", "texto": "¡YA PASÓ!", "y": 560},
        {"tipo": "portal", "desde": "2+148", "hasta": "3+25", "x": 540, "y": 620, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # la ciudad: dos fachadas en primer término (revientan en la frase 8)
        {"tipo": "fachada", "desde": "3-10", "hasta": "13>-6", "x": 150, "y": S - 160, "esc": 0.95, "color": "#E6C3A0", "rompe": "8+107"},
        {"tipo": "fachada", "desde": "3-10", "hasta": "13>-6", "x": 940, "y": S - 170, "esc": 1.05, "color": "#D98C6A", "rompe": "8+111"},
        # 3 · Cheliábinsk… «un avión haciendo piruetas»: al fondo ya se acerca algo
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+40", "texto": "CHELIÁBINSK, RUSIA", "sub": "15 DE FEBRERO DE 2013", "y": 250},
        {"tipo": "bola_fuego", "desde": "3+40", "hasta": "4", "de": [1250, 80], "a": [900, 200], "dur": 50, "esc": 0.45},
        # 4 · ¡un meteorito del tamaño de un autobús! cruza rozando los tejados
        {"tipo": "estela_humo", "desde": "4", "hasta": "6-10", "de": [1400, 140], "a": [-400, 760], "dur": 34, "ancho": 60},
        {"tipo": "bola_fuego", "desde": "4", "hasta": "4+40", "de": [1400, 140], "a": [-400, 760], "dur": 34, "esc": 1.6},
        onom("4+6", "4+30", "¡FIUUUM!", 600, 620, 120, color="#FF8A2A", rot=-6),
        {"tipo": "comparacion", "desde": "4+56", "hasta": "5-2", "y": 560, "titulo": "TAMAÑO"},
        # 5 · ¡más brillante que el sol!
        {"tipo": "bola_fuego", "desde": "5", "hasta": "5+50", "de": [1300, -60], "a": [-200, 420], "dur": 46, "esc": 2.0},
        {"tipo": "destello", "desde": "5+10", "hasta": "5+50", "color": "#FFF6D8", "pico": 0.6, "dur": 34},
        # 6 · explota en el aire, a más de 20 km: estela doble que se queda en el cielo
        {"tipo": "estela_humo", "desde": "6-14", "hasta": "10", "de": [1250, 40], "a": [640, 330], "dur": 20, "ancho": 56},
        {"tipo": "bola_fuego", "desde": "6-14", "hasta": "6+60", "de": [1250, 40], "a": [640, 330], "dur": 20, "estalla": True, "esc": 1.3},
        onom("6+8", "6+36", "¡PAM!", 640, 330, 120, color="#FFE75A", rot=4),
        {"tipo": "cifra", "desde": "6+47", "hasta": "7", "texto": "+20 km", "sub": "DE ALTURA", "y": 560, "size": 180},
        # 8 · la onda expansiva llega después: ¡BUUUM! y revientan los cristales
        {"tipo": "onda", "desde": "8+65", "hasta": "8+110", "x": 640, "y": 330, "dur": 34},
        onom("8+66", "8+100", "¡BUUUM!", 540, 640, 160, color="#FF8A2A", rot=-6),
        {"tipo": "cristales", "desde": "8+107", "hasta": "8+150", "x": 940, "y": 900, "n": 18},
        {"tipo": "cristales", "desde": "8+112", "hasta": "8+150", "x": 150, "y": 950, "n": 14},
        {"tipo": "rotulo", "desde": "8+140", "hasta": "9", "texto": "MILES DE EDIFICIOS", "y": 330, "size": 90},
        # 10 · unas 1.500 personas heridas, casi todas por cristales; nadie murió
        {"tipo": "contador", "desde": "10+5", "hasta": "10+117", "hasta_valor": 1500, "etiqueta": "HERIDOS, CASI TODOS POR CRISTALES", "y": 330, "dur": 30},
        {"tipo": "sello", "desde": "10+119", "hasta": "11", "texto": "NADIE MURIÓ", "y": 420, "color": "#3BB273"},
        # 11 · «¡yo me habría pegado a la ventana!»
        {"tipo": "efecto", "desde": "11+17", "hasta": "12", "efecto": "signo", "quien": "topo", "texto": "!"},
        # 12 · el colegio: la profesora manda a los alumnos bajo las mesas… y revienta la ventana
        {"tipo": "aula", "desde": "12+55", "hasta": "13>-12", "y": 500, "agacha": "12+151", "rompe": "12+172", "pizarra": "15-II-2013"},
        {"tipo": "rotulo", "desde": "12+116", "hasta": "13>-12", "texto": "44 ALUMNOS", "y": 70, "size": 76},
        # 14 · vuelta al estudio: ¡ni un rasguño!… y otra bola de fuego (bucle)
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+10", "x": 540, "y": 620, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "sello", "desde": "14+11", "hasta": "14+64", "texto": "¡NI UN RASGUÑO!", "y": 520, "color": "#3BB273"},
        {"tipo": "estela_humo", "desde": "14+66", "de": [-250, 120], "a": [1350, 700], "dur": 50, "ancho": 46},
        {"tipo": "bola_fuego", "desde": "14+66", "de": [-250, 120], "a": [1350, 700], "dur": 50, "esc": 1.5},
        {"tipo": "destello", "desde": "14+78", "hasta": "14+110", "color": "#FFF6D8", "pico": 0.45, "dur": 26},
        {"tipo": "sello", "desde": "14+126", "texto": "¡LEJOS DE LAS VENTANAS!", "y": 420, "size": 64},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
