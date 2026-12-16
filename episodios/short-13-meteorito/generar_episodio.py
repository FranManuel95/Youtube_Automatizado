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


ep = {
    "titulo": "¿Y si una bola de fuego cruza el cielo de tu ciudad? Ya pasó",
    "voz": "short-13/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30", "movimientos": mov(("3-10", 220), ("14+2", 540), ("14+126", 1100))},
        "topo": {"x": 260, "aparece": "1-30", "movimientos": mov(("3-10", 540), ("11", 540), ("14+2", 260), ("14+130", -200))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True, "movimientos": mov(("3-10", 860), ("14+2", 840), ("14+134", 1250))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-5", 1.2), ("1+48", 1.0), ("2+54", 0.8), ("3+48", 0.8), ("4+26", 1.0), ("4+62", 1.1), ("5", 0.9), ("6", 1.6),
        ("6+47", 1.0), ("7+24", 0.8), ("8+65", 1.8), ("8+107", 1.5), ("9", 0.8), ("10+8", 1.2), ("10+124", 1.0),
        ("11+31", 0.9), ("12+63", 0.9), ("12+116", 1.0), ("12+150", 1.2), ("13", 0.8), ("14+11", 1.2), ("14+126", 1.5)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "ciudad", "luz": "dia", "nieve": True},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+48", 1.6, quien="chispa"), plano("1+80", 1.0),
        plano("2", 1.7, quien="bit"), plano("2+54", 1.0),
        plano("3-10", 1.0), plano("3+40", 1.8, quien="topo"),
        plano("4", 1.0), plano("4+62", 1.5, quien="bit"),
        plano("5", 1.95, quien="chispa"),
        plano("6", 1.0), plano("6+47", 1.5, quien="bit"),
        plano("7", 1.8, quien="topo"),
        plano("8", 1.6, quien="bit"), plano("8+65", 1.0), plano("8+107", 1.4, x=540, y=1150), plano("8+124", 1.0),
        plano("9", 1.95, quien="chispa"),
        plano("10", 1.0), plano("10+81", 1.5, quien="bit"), plano("10+124", 1.0),
        plano("11", 1.8, quien="topo"),
        plano("12", 1.6, quien="bit"), plano("12+63", 1.0), plano("12+150", 1.3, x=540, y=1150),
        plano("13", 1.95, quien="chispa"),
        plano("14+2", 1.0), plano("14+11", 1.5, quien="chispa"), plano("14+60", 1.0),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "epica", 0.8), ("1+82", "comedia", 0.5), ("2+148", "misterio", 0.4), ("3-10", "aventura", 0.5),
                ("4", "tension", 0.6), ("6", "epica", 0.85), ("7", "comedia", 0.45), ("8+65", "tension", 0.75),
                ("9", "misterio", 0.45), ("10+124", "aventura", 0.55), ("11", "comedia", 0.5), ("12", "misterio", 0.5),
                ("12+150", "epica", 0.75), ("13", "misterio", 0.4), ("14+2", "comedia", 0.6), ("14+126", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+17", "senala", [1, -0.7]), ("1+60", "sorpresa"), ("2", "reposo", [1, 0]),
                      ("3", "reposo", [1, 0]), ("3+48", "piensa"), ("4", "senala", [1, -0.7]), ("5", "sorpresa"),
                      ("6", "golpeado"), ("6+30", "sorpresa"), ("7", "piensa"), ("8", "reposo", [1, 0]), ("8+65", "golpeado"),
                      ("9", "sorpresa"), ("10", "reposo", [1, 0]), ("10+124", "rie"), ("11", "piensa"), ("12", "reposo", [1, 0]),
                      ("12+150", "salta"), ("13", "piensa"), ("14+2", "salta"), ("14+66", "senala", [1, -0.7]), ("14+126", "corre")),
        "topo": acc(("1-30", "golpeado"), ("1+40", "sorpresa"), ("2", "reposo", [1, 0]), ("3", "rie"), ("3+62", "orgulloso"),
                    ("4", "reposo", [1, 0]), ("4+26", "sorpresa"), ("5", "reposo", [1, 0]), ("6", "golpeado"),
                    ("7", "orgulloso"), ("8", "reposo", [1, 0]), ("8+65", "golpeado"), ("9", "reposo", [1, 0]),
                    ("10", "sorpresa"), ("11", "salta"), ("11+31", "senala", [1, -0.5]), ("12", "reposo", [1, 0]),
                    ("12+168", "sorpresa"), ("13", "reposo", [1, 0]), ("14+2", "reposo", [1, 0]), ("14+126", "corre")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "senala", [-1, -0.7]), ("2", "presenta"), ("2+148", "senala", [-1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("4", "presenta"), ("4+62", "levanta"), ("5", "reposo", [-1, 0]),
                   ("6", "golpeado"), ("6+30", "presenta"), ("7", "reposo", [-1, 0]), ("8", "presenta"), ("8+65", "golpeado"),
                   ("9", "reposo", [-1, 0]), ("10", "presenta"), ("10+124", "levanta"), ("11", "reposo", [-1, 0]),
                   ("12", "presenta"), ("12+150", "senala", [-1, 0.3]), ("13", "reposo", [-1, 0]), ("14+2", "reposo", [-1, 0]),
                   ("14+126", "corre")),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: una bola de fuego cruza el fondo de color
        {"tipo": "bola_fuego", "desde": "1-30", "hasta": "1+40", "de": [-250, 120], "a": [1350, 520], "dur": 56},
        onom("1-30", "1+16", "¡FIUUU!", 760, 720, 100, rot=8),
        {"tipo": "efecto", "desde": "1+60", "hasta": "2", "efecto": "gota", "quien": "topo"},
        {"tipo": "sello", "desde": "2+54", "hasta": "2+148", "texto": "¡YA PASÓ!", "y": 560},
        {"tipo": "portal", "desde": "2+148", "hasta": "3+25", "x": 540, "y": 620, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # 3 · Cheliábinsk, 15-feb-2013
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+70", "texto": "CHELIÁBINSK, RUSIA", "sub": "15 DE FEBRERO DE 2013", "y": 250},
        # 4 · un meteorito del tamaño de un autobús
        {"tipo": "bola_fuego", "desde": "4+10", "hasta": "4+60", "de": [1350, 120], "a": [-300, 560], "dur": 48},
        {"tipo": "cartela", "desde": "4+62", "hasta": "5", "texto": "UN METEORITO", "sub": "DEL TAMAÑO DE UN AUTOBÚS", "y": 300},
        # 6 · explota en el aire a más de 20 km
        {"tipo": "bola_fuego", "desde": "6-22", "hasta": "6+60", "de": [1250, 60], "a": [640, 380], "dur": 22, "estalla": True},
        {"tipo": "cifra", "desde": "6+47", "hasta": "7", "texto": "+20 km", "sub": "DE ALTURA", "y": 330, "size": 200},
        # 8 · la onda expansiva revienta los cristales
        onom("8+65", "8+100", "¡BUUUM!", 540, 560, 150, color="#FF8A2A", rot=-6),
        {"tipo": "cristales", "desde": "8+107", "hasta": "8+150", "x": 540, "y": 900, "n": 22},
        {"tipo": "rotulo", "desde": "8+124", "hasta": "9", "texto": "MILES DE EDIFICIOS", "y": 330, "size": 90},
        # 10 · unas 1.500 personas heridas; nadie murió
        {"tipo": "contador", "desde": "10+8", "hasta": "10+120", "hasta_valor": 1500, "etiqueta": "HERIDOS, CASI TODOS POR CRISTALES", "y": 300, "dur": 30},
        {"tipo": "sello", "desde": "10+124", "hasta": "11", "texto": "NADIE MURIÓ", "y": 420, "color": "#3BB273"},
        # 11 · pegado a la ventana
        {"tipo": "ventana", "desde": "11", "hasta": "12", "x": 540, "y": 520, "esc": 0.8},
        # 12 · la profesora y sus 44 alumnos
        {"tipo": "cartela", "desde": "12+60", "hasta": "12+114", "texto": "UN COLEGIO", "sub": "UNA PROFESORA", "y": 300},
        {"tipo": "cifra", "desde": "12+116", "hasta": "12+148", "texto": "44", "sub": "ALUMNOS", "y": 330, "size": 240},
        {"tipo": "sello", "desde": "12+150", "hasta": "13", "texto": "¡DEBAJO DE LAS MESAS!", "y": 420, "size": 70},
        # 14 · vuelta al estudio: ¡ni un rasguño!… y otra bola de fuego (bucle)
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+10", "x": 540, "y": 620, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "sello", "desde": "14+11", "hasta": "14+60", "texto": "¡NI UN RASGUÑO!", "y": 520, "color": "#3BB273"},
        {"tipo": "bola_fuego", "desde": "14+66", "de": [-250, 120], "a": [1350, 520], "dur": 56},
        {"tipo": "sello", "desde": "14+126", "texto": "¡LEJOS DE LAS VENTANAS!", "y": 420, "size": 64},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
