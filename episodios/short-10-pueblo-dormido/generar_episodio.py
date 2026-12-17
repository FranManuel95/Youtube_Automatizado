"""Genera animacion/public/short-10/episodio.json (Short 10, el pueblo dormido de Kalachi).

v2 (dic-2026, plantilla de retención + biblioteca de gags + recursos nuevos): fotograma 0 lleno (Topo y Bit roncan en
el estudio mientras saltan ovejas y Chispa los zarandea; cifra «+100 · ¿DORMIDOS DE GOLPE?»); «Bip. Ya pasó.» y portal;
«KALACHI · 2013» en cartela; bucle abierto «ESPERA… ¡ERA LA MINA!»; en la siesta a Topo se le sale el alma
y Chispa tira de él como de un chicle. Guion recortado (quitar_frase.py 7 8 13: hechizo, alucinaciones, mudanzas)
→ 42,3 s de voz.
Estructura (regla 10 de CLAUDE.md): gancho en el estudio → portal → estepa → portal → estudio.
Uso: python episodios/short-10-pueblo-dormido/generar_episodio.py animacion/public/short-10/episodio.json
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


ESTEPA = [(180, "#F2C14E"), (540, "#7FB7BE"), (900, "#E07A5F")]

ep = {
    "titulo": "¿Y si todo tu pueblo se queda dormido de golpe? Ya pasó",
    "voz": "short-10/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30",
                   "movimientos": mov(("1+40", 400), ("2", 540), ("3-2", 220), ("4", 160), ("5", 220), ("6", 360), ("7", 200),
                                      ("10", 300))
                   + [{"t": "10+100", "x": 760, "accion": "corre", "dur": 22}] + mov(("11+2", 540))
                   + [{"t": "11+106", "x": 1000, "accion": "corre", "dur": 20}]},
        "topo": {"x": 260, "aparece": "1-30",
                 "movimientos": mov(("3-2", 540), ("4", 360), ("5", 540), ("6", 720))
                 + [{"t": "7", "x": 480, "accion": "anda", "dur": 32}, {"t": "7+112", "x": 480, "y": 0, "accion": "salta", "alto": 120, "dur": 18}]
                 + [{"t": "10+100", "x": 640, "accion": "corre", "dur": 22}] + mov(("11+2", 260))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-2", 860), ("4", 560), ("5", 860), ("6", 1030), ("7", 700), ("8+101", 880))
                + [{"t": "10+100", "x": 920, "accion": "corre", "dur": 22}] + mov(("11+2", 840))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-5", 1.2), ("1+10", 1.3), ("1+101", 1.0), ("2>", 0.9), ("3+40", 0.8), ("4+37", 1.0), ("4+106", 1.1),
        ("5", 0.9), ("6+12", 1.4), ("6+40", 0.9), ("7+40", 1.0), ("7+78", 1.0), ("7+112", 1.5),
        ("8+18", 1.3), ("8+61", 0.9), ("8+101", 1.0), ("8+140", 1.2), ("9+60", 0.9), ("9+100", 1.2), ("10+10", 1.4),
        ("10+80", 1.5), ("11+40", 0.9), ("11+79", 1.3), ("11+106", 1.5)]],
    "noche": [],
    "cola": 84,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-2", "tipo": "estepa", "luz": "dia"},
        {"t": "9", "tipo": "estepa", "luz": "atardecer"},
        {"t": "11+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+23", 1.6, quien="chispa"), plano("1+101", 1.0),
        plano("2", 1.6, quien="bit"),
        plano("3-2", 1.0), plano("3+40", 1.8, quien="topo"),
        plano("4", 1.6, quien="bit"), plano("4+37", 1.3, x=800, y=1200), plano("4+106", 1.0),
        plano("5", 1.95, quien="chispa"),
        plano("6", 1.0), plano("6+40", 1.6, quien="bit"),
        plano("7", 1.8, quien="topo"), plano("7+40", 1.0), plano("7+78", 1.3, x=860, y=1050), plano("7+112", 1.5, quien="bit"),
        plano("8", 1.6, quien="topo"), plano("8+30", 1.0), plano("8+101", 1.3, x=760, y=1150), plano("8+150", 1.0),
        plano("9", 1.8, quien="topo"), plano("9+60", 1.0), plano("9+100", 1.4, quien="topo"),
        plano("10", 1.7, quien="chispa"), plano("10+10", 1.0), plano("10+80", 1.25, x=540, y=900),
        plano("11+2", 1.0), plano("11+40", 1.5, x=540, y=1250), plano("11+79", 1.0, latigo=True),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "misterio", 0.6), ("1+101", "comedia", 0.5), ("3-2", "aventura", 0.5),
                ("4", "misterio", 0.5), ("6+12", "epica", 0.7), ("7", "comedia", 0.5), ("7+78", "tension", 0.6),
                ("8+18", "misterio", 0.5), ("8+101", "tension", 0.65), ("9", "comedia", 0.4),
                ("10+80", "epica", 0.8), ("11+2", "comedia", 0.5), ("11+106", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+15", "empuja", [-1, 0]), ("1+40", "empuja", [-1, 0]), ("1+101", "sorpresa"),
                      ("2", "reposo", [1, 0]), ("3", "reposo", [1, 0]), ("3+40", "rie"), ("4", "piensa"), ("4+106", "sorpresa"),
                      ("5", "sorpresa"), ("6", "reposo", [1, 0]), ("6+12", "sorpresa"), ("7", "reposo", [1, 0]),
                      ("7+112", "sorpresa"), ("8", "piensa"), ("8+120", "reposo", [1, 0]), ("9", "reposo", [1, 0]),
                      ("9+100", "enfada"), ("10", "empuja", [1, 0]), ("10+80", "senala", [1, -0.5]), ("10+100", "corre"),
                      ("11+2", "presenta"), ("11+40", "sorpresa"), ("11+79", "senala", [1, -0.5]), ("11+106", "corre")),
        "topo": acc(("1-30", "bosteza"), ("1+60", "bosteza"), ("1+101", "sorpresa"),
                    ("2", "bosteza"), ("3", "bosteza"), ("3+40", "orgulloso"), ("4", "reposo", [1, 0]), ("4+37", "sorpresa"),
                    ("5", "reposo", [1, 0]), ("6+12", "sorpresa"), ("6+40", "reposo", [1, 0]),
                    ("7", "rie"), ("7+78", "senala", [1, -0.6]), ("7+112", "celebra"),
                    ("8", "reposo", [1, 0]), ("8+120", "sorpresa"), ("9", "bosteza"), ("9+86", "bosteza"),
                    ("10+60", "sorpresa"), ("10+100", "corre"), ("11+2", "reposo", [1, 0]), ("11+40", "bosteza"),
                    ("11+106", "corre")),
        "bit": acc(("1-30", "bosteza"), ("1+50", "bosteza"), ("2", "presenta"), ("3", "reposo", [-1, 0]), ("4", "presenta"),
                   ("4+37", "senala", [1, -0.2]), ("5", "reposo", [-1, 0]), ("6", "presenta"), ("6+12", "levanta"),
                   ("7", "reposo", [-1, 0]), ("8", "presenta"), ("8+101", "senala", [1, -0.4]), ("9", "reposo", [-1, 0]),
                   ("9+86", "piensa"), ("10", "reposo", [-1, 0]), ("10+100", "corre"), ("11+2", "reposo", [-1, 0]),
                   ("11+40", "bosteza"), ("11+106", "bosteza")),
    },
    "elementos": [
        # 1-2 · fotograma 0 lleno: Topo y Bit roncan, saltan ovejas y Chispa los zarandea
        {"tipo": "cifra", "desde": "1-30", "hasta": "1+56", "texto": "+100", "sub": "¿DORMIDOS DE GOLPE?", "y": 330, "size": 220},
        {"tipo": "ovejas", "desde": "1-30", "hasta": "2>-6", "x": 600, "y": 1080, "esc": 0.6, "n": 6, "cada": 18},
        {"tipo": "zzz", "desde": "1-30", "hasta": "1+101", "x": 330, "y": 1090},
        {"tipo": "zzz", "desde": "1-20", "hasta": "2", "x": 900, "y": 1070, "color": "#1FD1A5"},
        onom("1-30", "1+14", "¡RONC!", 330, 860, 110, rot=-8),
        onom("1+40", "1+70", "¡EH!", 620, 640, 120, color="#FF5A4E", rot=6),
        {"tipo": "zzz", "desde": "1+101", "hasta": "2>-6", "x": 330, "y": 1090},
        {"tipo": "efecto", "desde": "1+101", "hasta": "2+20", "efecto": "gota", "quien": "chispa"},
        {"tipo": "sello", "desde": "2", "hasta": "3-2", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+2", "hasta": "3+8", "x": 540, "y": 640, "r": 220, "absorbe": "2>", "escupe": "3-2"},
        # 3 · Kalachi
        {"tipo": "cartela", "desde": "3+2", "hasta": "3+38", "texto": "KALACHI, KAZAJISTÁN", "sub": "2013", "y": 250},
        {"tipo": "rotulo", "desde": "3+40", "hasta": "3+84", "texto": "ESPERA… ¡ERA LA MINA!", "y": 300, "size": 74,
         "fondo": "#FFE75A"},
        # 4 · se dormían de repente… durante días
        {"tipo": "casa", "desde": "4", "hasta": "5", "x": 880, "esc": 0.75, "estilo": "estepa", "color": "#7FB7BE", "zzz": "4+37"},
        {"tipo": "vecino", "desde": "4+37", "hasta": "5", "x": 760, "esc": 0.7, "pose": "duerme"},
        {"tipo": "rotulo", "desde": "4+100", "hasta": "5", "texto": "DURANTE DÍAS", "y": 330, "size": 100},
        # 6 · más de cien, de unos seiscientos
        *[{"tipo": "casa", "desde": "6", "hasta": "7", "x": x, "esc": 0.62, "estilo": "estepa", "color": c, "zzz": f"6+{8 + 8 * k}"}
          for k, (x, c) in enumerate(ESTEPA)],
        {"tipo": "contador", "desde": "6", "hasta": "6+38", "hasta_valor": 100, "etiqueta": "VECINOS DORMIDOS", "y": 300, "dur": 14},
        {"tipo": "barras", "desde": "6+40", "hasta": "7", "titulo": "KALACHI", "y": 470,
         "datos": [{"etiqueta": "≈ VECINOS", "valor": 600, "color": "#7FB7BE"}, {"etiqueta": "+ DORMIDOS", "valor": 100, "color": "#FF5A4E"}]},
        # 7 · la mina de uranio
        {"tipo": "cartel", "desde": "7+78", "hasta": "8", "texto": "MINA DE URANIO", "x": 860, "y": 820, "rot": -4},
        gag("antena_chispas", "bit", "7+112", "8+12"),
        {"tipo": "fx", "fx": "polvo", "x": 480, "desde": "7+128", "hasta": "7+150"},
        # 8 · el radón, descartado; monóxido de carbono y menos oxígeno
        {"tipo": "rotulo", "desde": "8+19", "hasta": "8+58", "texto": "RADÓN", "y": 360, "size": 120},
        {"tipo": "sello", "desde": "8+29", "hasta": "8+58", "texto": "DESCARTADO", "y": 460, "rot": -10},
        gag("globo", "topo", "8+18", "8+72"),
        {"tipo": "cartela", "desde": "8+61", "hasta": "8+98", "texto": "SEGÚN EL GOBIERNO", "sub": "KAZAJISTÁN, 2015", "y": 300},
        {"tipo": "niebla", "desde": "8+101", "hasta": "10+110", "de_x": 960, "a_x": 520, "dur": 80, "despeja": "10+85"},
        onom("8+101", "8+128", "¡FSSS!", 760, 820, 100, color="#C8CDD6", rot=-6),
        {"tipo": "rotulo", "desde": "8+120", "hasta": "8+152", "texto": "MONÓXIDO DE CARBONO", "y": 330, "size": 80},
        gag("flan", "chispa", "8+138", "8+178"),
        {"tipo": "termometro", "desde": "8+152", "hasta": "9", "x": 880, "y": 520, "de": 0.85, "a": 0.3, "dur": 36, "etiqueta": "OXÍGENO"},
        # 9 · la siestecita de Topo: cuenta ovejas… y se le sale el alma
        {"tipo": "ovejas", "desde": "9+30", "hasta": "10", "x": 760, "y": 1180, "esc": 0.38, "n": 5, "cada": 16},
        {"tipo": "zzz", "desde": "9+86", "hasta": "10+8", "x": 520, "y": 1070},
        gag("alma", "topo", "9+100", "10+8", propio=True),
        # 10 · ¡Topo, despierta!: Chispa tira de él (chicle); ventana abierta y a la calle
        onom("10+4", "10+32", "¡DESPIERTA!", 540, 620, 100, color="#FF5A4E", rot=-4),
        gag("chicle", "topo", "10+10", "10+60", propio=True),
        {"tipo": "interaccion", "clase": "tira_mano", "quien": "chispa", "con": "topo", "desde": "10+62", "hasta": "10+98"},
        {"tipo": "fx", "fx": "polvo", "x": 640, "desde": "10+100", "hasta": "10+124"},
        {"tipo": "ventana", "desde": "10+44", "hasta": "11", "x": 540, "y": 560, "esc": 0.8, "abre": "10+80"},
        # 11 · vuelta al estudio: bostezos y ovejas… ¡abre la ventana y corre!
        {"tipo": "portal", "desde": "10>-12", "hasta": "11+30", "x": 540, "y": 620, "r": 220, "absorbe": "10>-6", "escupe": "11+2"},
        {"tipo": "ovejas", "desde": "11+20", "x": 600, "y": 1080, "esc": 0.6, "n": 4, "cada": 18},
        {"tipo": "zzz", "desde": "11+40", "x": 330, "y": 1190},
        {"tipo": "zzz", "desde": "11+48", "x": 900, "y": 1170, "color": "#1FD1A5"},
        {"tipo": "ventana", "desde": "11+60", "x": 540, "y": 400, "esc": 0.8, "abre": "11+79"},
        {"tipo": "sello", "desde": "11+106", "texto": "¡CORRE!", "y": 720},
        # Prueba de interacción (17-dic): pregunta para comentar en vez de «Síguenos»
        {"tipo": "rotulo", "desde": "11>-2", "texto": "¿Y TÚ, QUÉ HABRÍAS HECHO?", "y": 170, "size": 60, "fondo": "#FFE75A"},
        {"tipo": "rotulo", "desde": "11>+14", "texto": "¡CUÉNTANOS ABAJO!", "y": 290, "size": 54, "rot": -3},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
