"""Genera animacion/public/short-13/episodio.json (Short 13, el meteorito de Cheliábinsk, 15-feb-2013).

v2 (dic-2026, plantilla de retención + gags + biblioteca): fotograma 0 lleno (una bola de fuego cruza el estudio,
Chispa se tapa los ojos, cifra «1.500 HERIDOS · ¿POR UNA LUZ EN EL CIELO?»); «Bip. Ya pasó.» y portal; cartela
«CHELIÁBINSK, RUSIA · 15-II-2013»; bucle abierto «ESPERA… ¡LOS CRISTALES!»; la onda expansiva dispara a Topo;
Topo corre a la ventana y se queda pegado; Chispa se lo lleva en brazos; vuelta al estudio con 44 alumnos.
Guion recortado (quitar_frase.py 9 13: «¿Y la gente?», «¿Y qué les pasó?») → 44,3 s de voz.
Estructura (regla 10): gancho en el estudio → portal → ciudad → portal → estudio (otra bola de fuego).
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


def gag(g, quien, desde, hasta=None, propio=False, **kw):
    d = {"tipo": "gag", "gag": g, "quien": quien, "desde": desde, **kw}
    if hasta:
        d["hasta"] = hasta
    if propio:
        d["propio"] = True
    return d


ep = {
    "titulo": "¿Y si una bola de fuego cruza el cielo de tu ciudad? Ya pasó",
    "voz": "short-13/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30",
                   "movimientos": mov(("3-2", 300), ("10", 420), ("11+52", 300), ("12+10", 540))},
        "topo": {"x": 260, "aparece": "1-30",
                 "movimientos": mov(("3-2", 560), ("9", 540))
                 + [{"t": "10+4", "x": 880, "accion": "corre", "dur": 20}] + mov(("11+52", 520), ("12+10", 260))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-2", 780), ("10", 700), ("12+10", 840))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-30", 1.3), ("1+40", 0.9), ("2", 0.9), ("2>", 0.9), ("3+38", 0.9), ("3+44", 1.0), ("4", 1.2), ("4+56", 1.0),
        ("5", 1.1), ("5+14", 1.2), ("6-14", 1.0), ("6+8", 1.4), ("6+47", 1.0), ("7", 0.9), ("7+42", 1.0), ("8", 1.0),
        ("8+66", 1.6), ("8+107", 1.3), ("8+140", 1.0), ("9+5", 1.0), ("9+60", 0.9), ("9+125", 1.2), ("10+4", 1.0),
        ("10+25", 1.4), ("11", 1.0), ("11+20", 1.0), ("11+55", 1.0), ("11+100", 0.9), ("11+151", 1.1), ("11+172", 1.4),
        ("12+12", 1.0), ("12+66", 1.3), ("12+126", 1.5)]],
    "noche": [],
    "cola": 20,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-2", "tipo": "ciudad", "luz": "dia", "nieve": True},
        {"t": "12+10", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+30", 1.6, quien="chispa"), plano("1+70", 1.0),
        plano("2", 1.7, quien="bit"),
        plano("3-2", 1.0), plano("3+38", 1.8, quien="topo"), plano("3+80", 1.0),
        plano("4", 1.0), plano("4+56", 1.0),
        plano("5", 1.0), plano("5+14", 1.6, quien="chispa"),
        plano("6-14", 1.0), plano("6+47", 1.5, quien="bit"), plano("6+70", 1.0),
        plano("7", 1.8, quien="topo"),
        plano("8", 1.6, quien="bit"), plano("8+40", 1.0), plano("8+107", 1.3, x=540, y=1000), plano("8+140", 1.0),
        plano("9", 1.6, quien="bit"), plano("9+60", 1.0),
        plano("10", 1.0), plano("10+25", 1.6, quien="topo"),
        plano("11", 1.6, quien="bit"), plano("11+20", 1.0), plano("11+55", 1.0),
        plano("12+10", 1.0), plano("12+14", 1.5, quien="chispa"), plano("12+44", 1.0), plano("12+66", 1.3, x=540, y=800), plano("12+96", 1.0), plano("12+126", 1.5, quien="topo", latigo=True),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "tension", 0.6), ("2", "comedia", 0.5), ("3-2", "misterio", 0.5), ("4", "epica", 0.7),
                ("6-14", "tension", 0.7), ("7", "comedia", 0.45), ("8+66", "epica", 0.85), ("9", "misterio", 0.45),
                ("10", "comedia", 0.5), ("11+55", "tension", 0.6), ("12+10", "comedia", 0.5), ("12+66", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+60", "piensa"), ("2", "sorpresa"), ("3", "reposo", [1, 0]),
                      ("3+38", "rie"), ("4", "sorpresa"), ("5", "senala", [1, -0.6]), ("6", "reposo", [1, 0]),
                      ("6+8", "sorpresa"), ("7", "reposo", [1, 0]), ("8+66", "sorpresa"), ("9", "reposo", [1, 0]),
                      ("9+125", "celebra"), ("10", "reposo", [1, 0]), ("10+25", "facepalm"), ("11", "reposo", [1, 0]),
                      ("11+100", "piensa"), ("12+10", "celebra"), ("12+66", "sorpresa"), ("12+126", "senala", [1, -0.4])),
        "topo": acc(("1-30", "asustado"), ("1+50", "sorpresa"), ("2", "reposo", [1, 0]), ("3", "rie"), ("3+60", "orgulloso"),
                    ("4", "sorpresa"), ("5", "reposo", [1, 0]), ("5+14", "sorpresa"), ("6", "reposo", [1, 0]),
                    ("6+8", "sorpresa"), ("7", "orgulloso"), ("8", "reposo", [1, 0]), ("9", "reposo", [1, 0]),
                    ("9+60", "sorpresa"), ("10", "celebra"), ("11", "reposo", [1, 0]), ("12+10", "reposo", [1, 0]),
                    ("12+66", "asustado")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "piensa"), ("2", "presenta"), ("3", "reposo", [-1, 0]), ("4", "presenta"),
                   ("4+56", "senala", [-1, -0.2]), ("5", "reposo", [-1, 0]), ("6", "presenta"), ("7", "reposo", [-1, 0]),
                   ("8", "presenta"), ("8+66", "sorpresa"), ("9", "presenta"), ("10", "reposo", [-1, 0]), ("11", "presenta"),
                   ("11+116", "senala", [-1, -0.4]), ("12+10", "reposo", [-1, 0]), ("12+66", "sorpresa")),
    },
    "elementos": [
        # 1-2 · fotograma 0 lleno: una bola de fuego cruza el estudio y Chispa se tapa los ojos
        {"tipo": "estela_humo", "desde": "1-30", "hasta": "2>", "de": [-250, 120], "a": [1350, 700], "dur": 50, "ancho": 46},
        {"tipo": "bola_fuego", "desde": "1-30", "hasta": "1+40", "de": [-250, 120], "a": [1350, 700], "dur": 50, "esc": 1.5},
        {"tipo": "cifra", "desde": "1-30", "hasta": "1+70", "texto": "1.500 HERIDOS", "sub": "¿POR UNA LUZ EN EL CIELO?", "y": 330,
         "size": 130, "delante": True},
        onom("1-30", "1+18", "¡FIUUU!", 760, 860, 110, rot=8),
        gag("ojos_tapados", "chispa", "1-30", "1+50"),
        {"tipo": "sello", "desde": "2", "hasta": "3-2", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+2", "hasta": "3+8", "x": 540, "y": 640, "r": 220, "absorbe": "2>", "escupe": "3-2"},
        # la ciudad: dos fachadas en primer término (revientan en la frase 8)
        {"tipo": "fachada", "desde": "3-2", "hasta": "11>", "x": 150, "y": S - 160, "esc": 0.95, "color": "#E6C3A0", "rompe": "8+107"},
        {"tipo": "fachada", "desde": "3-2", "hasta": "11>", "x": 940, "y": S - 170, "esc": 1.05, "color": "#D98C6A", "rompe": "8+111"},
        # 3 · Cheliábinsk · bucle abierto
        {"tipo": "cartela", "desde": "3+2", "hasta": "3+40", "texto": "CHELIÁBINSK, RUSIA", "sub": "15 DE FEBRERO DE 2013", "y": 250},
        {"tipo": "rotulo", "desde": "3+44", "hasta": "4+14", "texto": "ESPERA… ¡LOS CRISTALES!", "y": 300, "size": 72,
         "fondo": "#FFE75A"},
        {"tipo": "bola_fuego", "desde": "3+40", "hasta": "4", "de": [1250, 80], "a": [900, 200], "dur": 50, "esc": 0.45},
        # 4 · ¡un meteorito del tamaño de un autobús!
        {"tipo": "estela_humo", "desde": "4", "hasta": "6-10", "de": [1400, 140], "a": [-400, 760], "dur": 34, "ancho": 60},
        {"tipo": "bola_fuego", "desde": "4", "hasta": "4+40", "de": [1400, 140], "a": [-400, 760], "dur": 34, "esc": 1.6},
        onom("4+6", "4+30", "¡FIUUUM!", 600, 620, 120, color="#FF8A2A", rot=-6),
        {"tipo": "comparacion", "desde": "4+56", "hasta": "5-2", "y": 560, "titulo": "TAMAÑO"},
        # 5 · ¡más brillante que el sol!
        {"tipo": "bola_fuego", "desde": "5", "hasta": "5+50", "de": [1300, -60], "a": [-200, 420], "dur": 46, "esc": 2.0},
        {"tipo": "destello", "desde": "5+10", "hasta": "5+50", "color": "#FFF6D8", "pico": 0.6, "dur": 34},
        gag("ojos_estrella", "topo", "5+14", "5>"),
        # 6 · explota en el aire, a más de 20 km
        {"tipo": "estela_humo", "desde": "6-14", "hasta": "9", "de": [1250, 40], "a": [640, 330], "dur": 20, "ancho": 56},
        {"tipo": "bola_fuego", "desde": "6-14", "hasta": "6+60", "de": [1250, 40], "a": [640, 330], "dur": 20, "estalla": True, "esc": 1.3},
        onom("6+8", "6+36", "¡PAM!", 640, 330, 120, color="#FFE75A", rot=4),
        gag("globo", "bit", "6+8", "6+46"),
        {"tipo": "dato", "desde": "6+47", "hasta": "7", "valor": "+20 km", "etiqueta": "DE ALTURA", "y": 330},
        # 8 · la onda expansiva: ¡BUUUM!, dispara a Topo y revientan los cristales
        {"tipo": "onda", "desde": "8+65", "hasta": "8+110", "x": 640, "y": 330, "dur": 34},
        onom("8+66", "8+100", "¡BUUUM!", 540, 640, 160, color="#FF8A2A", rot=-6),
        {"tipo": "fx", "fx": "temblor", "desde": "8+66", "hasta": "8+92"},
        gag("disparado", "topo", "8+72", "8+120", propio=True),
        {"tipo": "cristales", "desde": "8+107", "hasta": "8+150", "x": 940, "y": 900, "n": 18},
        {"tipo": "cristales", "desde": "8+112", "hasta": "8+150", "x": 150, "y": 950, "n": 14},
        {"tipo": "rotulo", "desde": "8+140", "hasta": "9", "texto": "MILES DE EDIFICIOS", "y": 330, "size": 90},
        # 9 · unas 1.500 personas heridas, casi todas por cristales; nadie murió
        {"tipo": "contador", "desde": "9+5", "hasta": "9+117", "hasta_valor": 1500, "etiqueta": "HERIDOS, CASI TODOS POR CRISTALES", "y": 330, "dur": 30},
        {"tipo": "sello", "desde": "9+125", "hasta": "10", "texto": "NADIE MURIÓ", "y": 420, "color": "#3BB273"},
        # 10 · «¡yo me habría pegado a la ventana!»: corre… y se queda pegado
        gag("pegado", "topo", "10+25", "10>", propio=True),
        onom("10+25", "10+48", "¡CHOF!", 800, 760, 110, color="#BFE8FF", rot=6),
        # 11 · Chispa se lo lleva en brazos; el colegio: 44 alumnos bajo las mesas
        {"tipo": "interaccion", "clase": "carga", "quien": "chispa", "con": "topo", "desde": "11+20", "hasta": "11+52"},
        {"tipo": "aula", "desde": "11+55", "hasta": "11>", "y": 500, "agacha": "11+151", "rompe": "11+172", "pizarra": "15-II-2013"},
        {"tipo": "rotulo", "desde": "11+116", "hasta": "11>", "texto": "44 ALUMNOS", "y": 70, "size": 76},
        # 12 · vuelta al estudio: ¡ni un rasguño!… y otra bola de fuego (bucle)
        {"tipo": "portal", "desde": "11>-10", "hasta": "12+30", "x": 540, "y": 620, "r": 220, "absorbe": "11>", "escupe": "12+10"},
        {"tipo": "dato", "desde": "12+12", "hasta": "12+64", "valor": "44 ALUMNOS", "etiqueta": "¡NI UN RASGUÑO!", "y": 330, "color": "#3BB273"},
        {"tipo": "estela_humo", "desde": "12+66", "de": [-250, 120], "a": [1350, 700], "dur": 50, "ancho": 46},
        {"tipo": "bola_fuego", "desde": "12+66", "de": [-250, 120], "a": [1350, 700], "dur": 50, "esc": 1.5},
        {"tipo": "destello", "desde": "12+78", "hasta": "12+110", "color": "#FFF6D8", "pico": 0.45, "dur": 26},
        {"tipo": "sello", "desde": "12+126", "texto": "¡LEJOS DE LAS VENTANAS!", "y": 420, "size": 64},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
