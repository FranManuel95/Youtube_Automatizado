"""Genera animacion/public/short-09/episodio.json (Short 09, la lotería de Sodeto).

v2 (dic-2026, plantilla de retención + biblioteca de gags + recursos nuevos): fotograma 0 lleno (fiesta en el estudio:
bombo girando, lluvia de billetes, Topo y Bit con décimos y Chispa sin nada; cifra «720 M€ · ¿A TODOS MENOS A TI?»);
Bit solo dice «Bip. Ya pasó.»; «SODETO · NAVIDAD DE 2011» en cartela; bucle abierto «ESPERA… TODOS MENOS UNA CASA»;
el Gordo le cae encima a Topo (bola gigante → tortita) y el cava lo lanza por los aires (disparado).
Guion recortado (quitar_frase.py 8 12 13: dos preguntas de Chispa y el epílogo) → 43,9 s de voz.
Estructura (regla 10): estudio → portal → pueblo → portal → estudio (bucle: llaman a la puerta con lotería).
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


def gag(g, quien, desde, hasta=None, propio=False, **kw):
    d = {"tipo": "gag", "gag": g, "quien": quien, "desde": desde, **kw}
    if hasta:
        d["hasta"] = hasta
    if propio:
        d["propio"] = True
    return d


ep = {
    "titulo": "¿Y si a todos tus vecinos les toca la lotería menos a ti? Ya pasó",
    "voz": "short-09/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 230, "aparece": "1-30",
                   "movimientos": mov(("3-2", 220), ("5", 360), ("6", 220), ("9", 200), ("10", 120), ("11+2", 230),
                                      ("11+80", 760))},
        "topo": {"x": 540, "aparece": "1-30",
                 "movimientos": mov(("3-2", 540), ("5", 720), ("6", 540), ("9", 430), ("10", 300), ("11+2", 540))},
        "bit": {"x": 850, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-2", 860), ("5", 1030), ("6", 860), ("9", 700), ("10", 560), ("11+2", 850), ("11+80", 1000))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-5", 1.3), ("1+30", 0.9), ("1+70", 1.2), ("2>", 0.9), ("3+41", 1.0), ("3+70", 0.8), ("4+14", 1.7),
        ("5+64", 0.8), ("6+54", 0.8), ("7+84", 1.3), ("8+4", 0.9), ("8+42", 1.1), ("8+100", 1.4), ("9+20", 1.6),
        ("9+80", 1.0), ("10+28", 1.0), ("10+92", 0.9), ("10+146", 1.2), ("11+40", 0.9), ("11+79", 1.5)]],
    "noche": [],
    "cola": 30,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-2", "tipo": "pueblo", "luz": "dia"},
        {"t": "10+140", "tipo": "pueblo", "luz": "noche"},
        {"t": "11+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+34", 1.6, quien="chispa"), plano("1+70", 1.0),
        plano("2", 1.6, quien="bit"),
        plano("3-2", 1.0), plano("3+14", 1.6, quien="topo"), plano("3+41", 1.0),
        plano("4+30", 1.0), plano("4+82", 1.25, x=540, y=1150),
        plano("5", 1.0), plano("5+50", 1.4, x=340, y=1150), plano("5+64", 1.4, x=740, y=1150), plano("5+83", 1.0),
        plano("6", 1.7, quien="topo"), plano("6+54", 1.0),
        plano("7", 1.6, quien="bit"), plano("7+14", 1.0), plano("7+90", 1.5, quien="bit"),
        plano("8", 1.0), plano("8+42", 1.3, x=540, y=1100), plano("8+89", 1.0),
        plano("9", 1.6, quien="topo"), plano("9+18", 1.0), plano("9+80", 1.6, quien="topo"),
        plano("10", 1.6, quien="bit"), plano("10+28", 1.4, x=860, y=1150), plano("10+92", 1.0),
        plano("10+146", 1.35, x=640, y=1150),
        plano("11+2", 1.6, quien="chispa"), plano("11+40", 1.0), plano("11+79", 1.3, x=640, y=1200, latigo=True),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "epica", 0.8), ("1+70", "comedia", 0.5), ("3-2", "aventura", 0.55), ("3+70", "misterio", 0.45),
                ("4", "epica", 0.7), ("5", "comedia", 0.55), ("7", "tension", 0.6), ("7+84", "misterio", 0.4),
                ("8", "aventura", 0.6), ("8+100", "epica", 1.0), ("9+80", "misterio", 0.4), ("10+146", "comedia", 0.6),
                ("11+2", "comedia", 0.5), ("11+79", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "triste"), ("1+70", "reposo", [1, 0]), ("2", "reposo", [1, 0]),
                      ("3", "reposo", [1, 0]), ("3+70", "piensa"), ("4+14", "sorpresa"), ("5", "senala", [1, -0.3]),
                      ("5+64", "salta"), ("6", "reposo", [1, 0]), ("7", "reposo", [1, 0]), ("7+84", "sorpresa"),
                      ("8", "reposo", [1, 0]), ("8+100", "salta"), ("9", "rie"), ("9+80", "piensa"), ("10", "reposo", [1, 0]),
                      ("10+146", "rie"), ("11+2", "presenta"), ("11+40", "sorpresa"), ("11+79", "corre")),
        "topo": acc(("1-30", "salta"), ("1+20", "rie"), ("1+50", "salta"), ("1+80", "rie"), ("2", "salta"),
                    ("3", "orgulloso"), ("3+41", "senala", [1, -0.6]), ("3+70", "orgulloso"),
                    ("5", "reposo", [1, 0]), ("5+64", "sorpresa"), ("6", "rie"), ("6+54", "levanta"), ("6+74", "orgulloso"),
                    ("7", "reposo", [1, 0]), ("7+84", "sorpresa"), ("8", "reposo", [1, 0]), ("8+42", "sorpresa"),
                    ("8+100", "salta"), ("9", "salta"), ("9+80", "piensa"), ("9+118", "triste"),
                    ("10+60", "reposo", [1, 0]), ("10+146", "rie"), ("11+2", "reposo", [1, 0]), ("11+79", "salta")),
        "bit": acc(("1-30", "salta"), ("1+30", "levanta"), ("1+60", "salta"), ("2", "presenta"),
                   ("3", "reposo", [-1, 0]), ("3+70", "piensa"), ("4", "presenta"), ("4+30", "levanta"), ("5", "reposo", [-1, 0]),
                   ("5+64", "sorpresa"), ("6", "piensa"), ("7", "presenta"), ("8", "presenta"), ("8+100", "salta"),
                   ("9", "rie"), ("10", "presenta"), ("10+28", "senala", [1, -0.3]), ("10+146", "salta"),
                   ("11+2", "reposo", [-1, 0]), ("11+79", "salta")),
    },
    "elementos": [
        # 1-2 · fotograma 0 lleno: fiesta en el estudio (bombo girando, billetes, décimos)… y Chispa sin nada
        {"tipo": "bombo", "desde": "1-30", "hasta": "2>-6", "x": 540, "y": 1060, "esc": 0.62},
        {"tipo": "billetes", "desde": "1-30", "hasta": "2>-6", "n": 22, "dur": 100, "semilla": 3, "decimos": True},
        {"tipo": "cifra", "desde": "1-30", "hasta": "1+56", "texto": "720 M€", "sub": "¿A TODOS MENOS A TI?", "y": 330, "size": 190},
        {"tipo": "decimo", "desde": "1-30", "hasta": "2>-6", "x": 560, "y": 1340, "esc": 0.4, "numero": "58268", "rot": -12},
        {"tipo": "decimo", "desde": "1-30", "hasta": "2>-6", "x": 870, "y": 1320, "esc": 0.4, "numero": "58268", "rot": 10},
        onom("1+30", "1+60", "¡POP!", 860, 560, 120, rot=7),
        gag("alma", "chispa", "1+66", "2+30"),
        # «Bip. Ya pasó.» y el portal se los traga
        {"tipo": "sello", "desde": "2", "hasta": "3-2", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+2", "hasta": "3+8", "x": 540, "y": 640, "r": 220, "absorbe": "2>", "escupe": "3-2"},
        # 3 · «el Gordo cae en las ciudades»
        {"tipo": "cartela", "desde": "3+2", "hasta": "3+40", "texto": "SODETO, HUESCA", "sub": "NAVIDAD DE 2011", "y": 250},
        {"tipo": "edificio", "desde": "3+41", "hasta": "4+12", "x": 800, "pisos": 14, "esc": 0.75},
        {"tipo": "edificio", "desde": "3+45", "hasta": "4+12", "x": 1000, "pisos": 10, "esc": 0.75},
        {"tipo": "edificio", "desde": "3+49", "hasta": "4+12", "x": 120, "pisos": 12, "esc": 0.75},
        {"tipo": "rotulo", "desde": "3+70", "hasta": "3+112", "texto": "ESPERA… MENOS UNA CASA", "y": 300, "size": 72,
         "fondo": "#FFE75A"},
        # 4 · ¡error! el Gordo cae en un pueblo… y encima de Topo
        {"tipo": "vuela", "forma": "bola", "texto": "5", "desde": "4", "de": [540, -200], "a": [560, 1150], "dur": 14,
         "alto": 0, "giro": 200, "esc": 1.7, "golpe": "plaf", "delante": True},
        gag("tortita", "topo", "4+14", "4+50", propio=True),
        onom("4+14", "4+40", "¡GORDO!", 620, 760, 110, rot=-6),
        {"tipo": "cifra", "desde": "4+34", "hasta": "4+80", "texto": "58268", "sub": "EL GORDO DE 2011", "y": 330, "size": 220},
        {"tipo": "cartela", "desde": "4+82", "hasta": "5", "texto": "GRAÑÉN", "sub": "LOS MONEGROS (HUESCA)", "y": 300},
        # 5 · puerta a puerta
        *[{"tipo": "casa", "desde": "5", "hasta": "6", "x": x, "esc": 0.72, "abre": [a]} for x, a in [(180, "5+50"), (540, "5+64"), (900, "5+83")]],
        *[{"tipo": "decimo", "desde": a, "hasta": "6", "x": x + 60, "y": 930, "esc": 0.35, "numero": "58268", "rot": r}
          for x, a, r in [(180, "5+54", -8), (540, "5+68", 6), (900, "5+87", -5)]],
        # 6 · «a dos o tres»
        {"tipo": "rotulo", "desde": "6+54", "hasta": "7", "texto": "¿2 O 3?", "y": 330, "size": 130},
        # 7 · setenta casas… menos una
        {"tipo": "casitas", "desde": "7+20", "hasta": "8", "n": 70, "dur": 84, "falta": 69, "y": 150, "etiqueta": "70 CASAS"},
        gag("antena_chispas", "bit", "7+100", "8+16"),
        # 8 · el premio
        {"tipo": "cifra", "desde": "8+4", "hasta": "8+40", "texto": "5 €", "sub": "JUGADOS", "y": 330, "size": 240},
        {"tipo": "cifra", "desde": "8+42", "hasta": "8+86", "texto": "100.000 €", "sub": "DE PREMIO", "y": 330, "size": 150},
        {"tipo": "contador", "desde": "8+89", "hasta": "9", "hasta_valor": 720, "etiqueta": "MILLONES DE € REPARTIDOS", "y": 330, "dur": 24},
        {"tipo": "billetes", "desde": "8+100", "hasta": "9+60", "n": 26, "dur": 60, "semilla": 7},
        # 9 · «¡setecientos veinte millones!»: el cava lo lanza por los aires
        {"tipo": "cava", "desde": "9", "hasta": "9+70", "x": 560, "y": 1560, "esc": 0.6, "descorcha": "9+18", "delante": True},
        gag("disparado", "topo", "9+20", "9+76", propio=True),
        onom("9+18", "9+40", "¡PLOP!", 760, 700, 95, rot=6),
        {"tipo": "casa", "desde": "9+60", "hasta": "11", "x": 900, "esc": 0.8, "apagada": True, "abre": ["10+24"]},
        # 10 · la casa que no compró: Costis
        gag("globo", "topo", "10", "10+56"),
        {"tipo": "vecino", "desde": "10+28", "hasta": "10+148", "x": 930, "esc": 0.75, "movimientos": [{"t": "10+40", "x": 800}]},
        {"tipo": "vecino", "desde": "10+148", "hasta": "11", "x": 800, "esc": 0.75, "pose": "camara", "espejo": True},
        {"tipo": "cartela", "desde": "10+28", "hasta": "10+90", "texto": "COSTIS", "sub": "CINEASTA GRIEGO", "y": 300},
        *[{"tipo": "vecino", "desde": "10+146", "hasta": "11", "x": x, "esc": 0.7, "pose": "baila", "espejo": k % 2 == 1}
          for k, x in enumerate([200, 380, 560])],
        {"tipo": "particulas", "desde": "10+146", "hasta": "11", "clase": "confeti", "x": 540, "y": 300, "ancho": 1000, "n": 70},
        onom("10+150", "11", "● REC", 300, 560, 100, color="#FF5A4E", rot=0),
        # 11 · vuelta al estudio: ¡ding-dong!… ¡corre a abrir!
        {"tipo": "portal", "desde": "10>-12", "hasta": "11+30", "x": 540, "y": 620, "r": 220, "absorbe": "10>-6", "escupe": "11+2"},
        {"tipo": "bombo", "desde": "11+2", "x": 540, "y": 1060, "esc": 0.62, "suelta": "11+60", "numero": "5"},
        {"tipo": "casa", "desde": "11+2", "x": 900, "esc": 0.8, "abre": ["11+86"]},
        onom("11+30", "11+70", "¡DING-DONG!", 600, 600, 95, rot=6),
        {"tipo": "sello", "desde": "11+79", "texto": "¡CORRE!", "y": 520},
        {"tipo": "billetes", "desde": "11+86", "n": 22, "dur": 60, "semilla": 11, "decimos": True},
        {"tipo": "rotulo", "desde": "11+92", "texto": "¿La próxima? Síguenos", "y": 300, "size": 76, "fondo": "#FFE75A"},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
