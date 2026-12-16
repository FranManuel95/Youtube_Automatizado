"""Genera animacion/public/short-09/episodio.json (Short 09, la lotería de Sodeto).

Estructura (regla 10 de CLAUDE.md): gancho en el estudio → portal → pueblo → portal → estudio.
Uso: python episodios/short-09-loteria-sodeto/generar_episodio.py animacion/public/short-09/episodio.json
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
    "titulo": "¿Y si a todos tus vecinos les toca la lotería menos a ti? Ya pasó",
    "voz": "short-09/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30",
                   "movimientos": mov(("3-10", 220), ("5", 360), ("6", 220), ("10", 200), ("11", 120), ("12", 220),
                                      ("13", 130), ("14+2", 440), ("14+76", 760))},
        "topo": {"x": 260, "aparece": "1-30",
                 "movimientos": mov(("3-10", 540), ("5", 720), ("6", 540), ("10", 450), ("11", 300), ("12", 540),
                                    ("13", 300), ("14+2", 200))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-10", 860), ("5", 1030), ("6", 860), ("10", 680), ("11", 560), ("12", 860),
                                   ("13", 990), ("14+2", 640))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-5", 1.3), ("1+30", 0.9), ("1+73", 1.2), ("2+18", 0.8), ("3+41", 1.0), ("4+16", 1.4), ("5+64", 0.8),
        ("6+54", 0.8), ("7+103", 1.5), ("8+4", 0.9), ("9+42", 1.1), ("9+112", 1.6), ("10+47", 1.0), ("11+28", 1.0),
        ("11+146", 1.1), ("12", 0.8), ("13+40", 1.0), ("13+105", 1.3), ("14+40", 0.9), ("14+76", 1.5)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "pueblo", "luz": "dia"},
        {"t": "12", "tipo": "pueblo", "luz": "noche"},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+34", 1.6, quien="chispa"), plano("1+73", 1.95, quien="chispa"),
        plano("2", 1.7, quien="bit"), plano("2+33", 1.0),
        plano("3-10", 1.0), plano("3+14", 1.6, quien="topo"), plano("3+41", 1.0), plano("3+70", 1.8, quien="topo"),
        plano("4", 1.6, quien="bit"), plano("4+16", 1.0), plano("4+82", 1.25, x=540, y=1150),
        plano("5", 1.0), plano("5+50", 1.4, x=340, y=1150), plano("5+64", 1.4, x=740, y=1150), plano("5+83", 1.0),
        plano("6", 1.7, quien="topo"), plano("6+54", 1.0),
        plano("7", 1.6, quien="bit"), plano("7+14", 1.0), plano("7+103", 1.8, quien="topo"),
        plano("8", 1.95, quien="chispa"),
        plano("9", 1.6, quien="bit"), plano("9+42", 1.0), plano("9+89", 1.3, x=540, y=1100),
        plano("10", 1.8, quien="topo"), plano("10+47", 1.0), plano("10+60", 1.45, x=900, y=1150), plano("10+97", 1.8, quien="topo"),
        plano("11", 1.6, quien="bit"), plano("11+28", 1.4, x=860, y=1150), plano("11+91", 1.0), plano("11+146", 1.35, x=640, y=1150),
        plano("12", 1.7, quien="chispa"),
        plano("13", 1.0), plano("13+40", 1.4, x=720, y=1150), plano("13+90", 1.0),
        plano("14+2", 1.6, quien="chispa"), plano("14+40", 1.0), plano("14+76", 1.0, latigo=True),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "epica", 0.8), ("1+73", "comedia", 0.5), ("2+90", "misterio", 0.4), ("3-10", "aventura", 0.55),
                ("4+16", "epica", 0.7), ("5", "comedia", 0.55), ("7", "tension", 0.6), ("7+103", "misterio", 0.4),
                ("9", "aventura", 0.6), ("9+112", "epica", 1.0), ("10+47", "misterio", 0.4), ("11+146", "comedia", 0.6),
                ("12", "misterio", 0.4), ("13", "aventura", 0.6), ("14+2", "comedia", 0.5), ("14+76", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "triste"), ("1+34", "triste"), ("1+73", "enfada"), ("2", "reposo", [1, 0]), ("2+18", "sorpresa"),
                      ("3", "reposo", [1, 0]), ("3+70", "piensa"), ("4+16", "sorpresa"), ("5", "senala", [1, -0.3]),
                      ("5+64", "salta"), ("6", "reposo", [1, 0]), ("7", "reposo", [1, 0]), ("7+103", "sorpresa"),
                      ("8", "sorpresa"), ("9+112", "salta"), ("10", "rie"), ("10+60", "piensa"), ("11", "reposo", [1, 0]),
                      ("11+146", "rie"), ("12", "piensa"), ("13", "reposo", [1, 0]), ("13+105", "salta"),
                      ("14+2", "presenta"), ("14+40", "sorpresa"), ("14+76", "corre")),
        "topo": acc(("1-30", "salta"), ("1+20", "rie"), ("1+50", "salta"), ("1+80", "rie"), ("2", "salta"), ("2+50", "rie"),
                    ("3", "orgulloso"), ("3+41", "senala", [1, -0.6]), ("3+70", "orgulloso"), ("4+16", "golpeado"),
                    ("5", "reposo", [1, 0]), ("5+64", "sorpresa"), ("6", "rie"), ("6+54", "levanta"), ("6+74", "orgulloso"),
                    ("7", "reposo", [1, 0]), ("7+103", "golpeado"), ("8", "reposo", [1, 0]), ("9+42", "sorpresa"),
                    ("9+112", "salta"), ("10", "sorpresa"), ("10+47", "senala", [1, -0.2]), ("10+97", "triste"),
                    ("11", "reposo", [1, 0]), ("11+28", "sorpresa"), ("11+146", "rie"), ("12", "reposo", [1, 0]),
                    ("13", "piensa"), ("13+105", "rie"), ("14+2", "reposo", [1, 0]), ("14+76", "salta")),
        "bit": acc(("1-30", "salta"), ("1+30", "levanta"), ("1+60", "salta"), ("2", "presenta"), ("2+90", "senala", [-1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("3+70", "piensa"), ("4", "presenta"), ("4+16", "levanta"), ("5", "reposo", [-1, 0]),
                   ("5+64", "sorpresa"), ("6", "piensa"), ("7", "presenta"), ("7+76", "levanta"), ("8", "reposo", [-1, 0]),
                   ("9", "presenta"), ("9+112", "salta"), ("10", "rie"), ("11", "presenta"), ("11+28", "senala", [1, -0.3]),
                   ("11+146", "salta"), ("12", "reposo", [-1, 0]), ("13", "presenta"), ("13+40", "senala", [-1, -0.3]),
                   ("14+2", "reposo", [-1, 0]), ("14+76", "salta")),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: fiesta, corchos y décimos… y Chispa sin nada
        {"tipo": "particulas", "desde": "1-30", "hasta": "2>-6", "clase": "confeti", "x": 540, "y": 300, "ancho": 1000, "n": 70},
        {"tipo": "decimo", "desde": "1-30", "hasta": "2>-6", "x": 320, "y": 1060, "esc": 0.62, "numero": "58268", "rot": -12},
        {"tipo": "decimo", "desde": "1-30", "hasta": "2>-6", "x": 800, "y": 1040, "esc": 0.62, "numero": "58268", "rot": 10},
        onom("1-16", "1+24", "¡POP!", 250, 620, 130, rot=-8),
        onom("1+30", "1+60", "¡POP!", 860, 560, 120, rot=7),
        onom("1+60", "1+90", "¡POP!", 420, 520, 110, rot=-4),
        {"tipo": "efecto", "desde": "1+73", "hasta": "2", "efecto": "gota", "quien": "chispa"},
        {"tipo": "sello", "desde": "2+18", "hasta": "2+90", "texto": "¡YA PASÓ!", "y": 560},
        {"tipo": "portal", "desde": "2+90", "hasta": "3+25", "x": 540, "y": 620, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # 3 · «el Gordo cae en las ciudades»
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+40", "texto": "SODETO, HUESCA", "sub": "NAVIDAD DE 2011", "y": 250},
        {"tipo": "edificio", "desde": "3+41", "hasta": "4+12", "x": 800, "pisos": 14, "esc": 0.75},
        {"tipo": "edificio", "desde": "3+45", "hasta": "4+12", "x": 1000, "pisos": 10, "esc": 0.75},
        {"tipo": "edificio", "desde": "3+49", "hasta": "4+12", "x": 120, "pisos": 12, "esc": 0.75},
        # 4 · Grañén, Los Monegros
        {"tipo": "cifra", "desde": "4+16", "hasta": "4+80", "texto": "58268", "sub": "EL GORDO DE 2011", "y": 330, "size": 220},
        {"tipo": "cartela", "desde": "4+82", "hasta": "5", "texto": "GRAÑÉN", "sub": "LOS MONEGROS (HUESCA)", "y": 300},
        # 5 · puerta a puerta
        *[{"tipo": "casa", "desde": "5", "hasta": "6", "x": x, "esc": 0.72, "abre": [a]} for x, a in [(180, "5+50"), (540, "5+64"), (900, "5+83")]],
        *[{"tipo": "decimo", "desde": a, "hasta": "6", "x": x + 60, "y": 930, "esc": 0.35, "numero": "58268", "rot": r}
          for x, a, r in [(180, "5+54", -8), (540, "5+68", 6), (900, "5+87", -5)]],
        # 6 · «a dos o tres»
        {"tipo": "rotulo", "desde": "6+54", "hasta": "7", "texto": "¿2 O 3?", "y": 330, "size": 130},
        # 7 · setenta casas… menos una
        {"tipo": "casitas", "desde": "7+20", "hasta": "8", "n": 70, "dur": 84, "falta": 69, "y": 150, "etiqueta": "70 CASAS"},
        # 9 · el premio
        {"tipo": "cifra", "desde": "9+4", "hasta": "9+40", "texto": "5 €", "sub": "JUGADOS", "y": 330, "size": 240},
        {"tipo": "cifra", "desde": "9+42", "hasta": "9+86", "texto": "100.000 €", "sub": "DE PREMIO", "y": 330, "size": 150},
        {"tipo": "contador", "desde": "9+89", "hasta": "10", "hasta_valor": 720, "etiqueta": "MILLONES DE € REPARTIDOS", "y": 330, "dur": 24},
        {"tipo": "particulas", "desde": "9+112", "hasta": "11", "clase": "confeti", "x": 540, "y": 300, "ancho": 1000, "n": 90},
        # 10-11 · la casa que no compró: Costis
        {"tipo": "casa", "desde": "10+40", "hasta": "12", "x": 900, "esc": 0.8, "apagada": True, "abre": ["11+24"]},
        {"tipo": "vecino", "desde": "11+28", "hasta": "11+144", "x": 930, "esc": 0.75, "movimientos": [{"t": "11+40", "x": 800}]},
        {"tipo": "vecino", "desde": "11+144", "hasta": "12", "x": 800, "esc": 0.75, "pose": "camara", "espejo": True},
        {"tipo": "cartela", "desde": "11+28", "hasta": "11+90", "texto": "COSTIS", "sub": "CINEASTA GRIEGO", "y": 300},
        *[{"tipo": "vecino", "desde": "11+146", "hasta": "12", "x": x, "esc": 0.7, "pose": "baila", "espejo": k % 2 == 1}
          for k, x in enumerate([200, 380, 560])],
        onom("11+150", "12", "● REC", 300, 560, 100, color="#FF5A4E", rot=0),
        # 12 · cada Navidad
        {"tipo": "nevada", "desde": "12", "hasta": "13>-6", "n": 70},
        {"tipo": "rotulo", "desde": "12+3", "hasta": "13", "texto": "CADA NAVIDAD", "y": 300, "size": 90},
        # 13 · le llevan la lotería a su puerta
        {"tipo": "casa", "desde": "13", "hasta": "13>-6", "x": 760, "esc": 0.85, "apagada": True, "enciende": "13+40",
         "abre": ["13+45"], "marca": {"t": "13+105", "tipo": "si"}},
        *[{"tipo": "vecino", "desde": "13", "hasta": "13>-6", "x": -200 - 120 * k, "esc": 0.65,
           "movimientos": [{"t": f"13+{4 + 6 * k}", "x": 620 - 120 * k}]} for k in range(3)],
        {"tipo": "decimo", "desde": "13+48", "hasta": "13>-6", "x": 640, "y": 900, "esc": 0.45, "numero": "58268", "rot": -6},
        # 14 · vuelta al estudio: ¡ding-dong!… ¡corre a abrir!
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+30", "x": 540, "y": 620, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "casa", "desde": "14+2", "x": 900, "esc": 0.8, "abre": ["14+92"]},
        onom("14+40", "14+75", "¡DING-DONG!", 600, 600, 95, rot=6),
        {"tipo": "sello", "desde": "14+76", "texto": "¡CORRE!", "y": 520},
        {"tipo": "particulas", "desde": "14+92", "clase": "confeti", "x": 540, "y": 300, "ancho": 1000, "n": 70},
        {"tipo": "decimo", "desde": "14+92", "x": 320, "y": 1060, "esc": 0.62, "numero": "58268", "rot": -12},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
