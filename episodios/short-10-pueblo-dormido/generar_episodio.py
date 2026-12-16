"""Genera animacion/public/short-10/episodio.json (Short 10, el pueblo dormido de Kalachi).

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


ESTEPA = [(180, "#F2C14E"), (540, "#7FB7BE"), (900, "#E07A5F")]

ep = {
    "titulo": "¿Y si todo tu pueblo se queda dormido de golpe? Ya pasó",
    "voz": "short-10/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30",
                   "movimientos": mov(("1+40", 400), ("2", 540), ("3-10", 220), ("4", 160), ("5", 220), ("6", 360), ("7", 220), ("9", 200),
                                      ("12", 260), ("12+110", 760), ("13", 220), ("14+2", 540), ("14+107", 1000))},
        "topo": {"x": 260, "aparece": "1-30",
                 "movimientos": mov(("3-10", 540), ("4", 360), ("5", 540), ("6", 720), ("7", 540), ("9", 480), ("11", 420),
                                    ("12+110", 640), ("13", 540), ("14+2", 260))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-10", 860), ("4", 560), ("5", 860), ("6", 1030), ("7", 860), ("9", 700), ("10+101", 860),
                                   ("12+110", 920), ("13", 880), ("14+2", 840))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-5", 1.2), ("1+10", 1.3), ("1+101", 1.0), ("2+41", 0.9), ("3+5", 0.8), ("4+37", 1.0), ("4+106", 1.1),
        ("5", 0.9), ("6+12", 1.4), ("6+50", 0.9), ("7+50", 1.0), ("8+41", 0.9), ("9+78", 1.0), ("9+120", 1.5),
        ("10+29", 1.3), ("10+101", 1.0), ("10+175", 1.2), ("11+86", 0.9), ("12+10", 1.2), ("12+80", 1.5),
        ("13+53", 0.9), ("13+120", 1.2), ("14+40", 0.9), ("14+91", 1.3), ("14+107", 1.5)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "estepa", "luz": "dia"},
        {"t": "13", "tipo": "estepa", "luz": "atardecer"},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+23", 1.6, quien="chispa"), plano("1+101", 1.0),
        plano("2", 1.7, quien="bit"), plano("2+41", 1.0),
        plano("3-10", 1.0), plano("3+30", 1.8, quien="topo"),
        plano("4", 1.6, quien="bit"), plano("4+37", 1.3, x=800, y=1200), plano("4+106", 1.0),
        plano("5", 1.95, quien="chispa"),
        plano("6", 1.0), plano("6+50", 1.6, quien="bit"),
        plano("7", 1.8, quien="topo"), plano("7+50", 1.0),
        plano("8", 1.6, quien="bit"), plano("8+41", 1.4, x=820, y=1200), plano("8+100", 1.0),
        plano("9", 1.8, quien="topo"), plano("9+78", 1.3, x=860, y=1050), plano("9+120", 1.0),
        plano("10", 1.6, quien="bit"), plano("10+29", 1.0), plano("10+101", 1.3, x=760, y=1150), plano("10+150", 1.0),
        plano("11", 1.8, quien="topo"), plano("11+86", 1.4, quien="topo"),
        plano("12", 1.7, quien="chispa"), plano("12+44", 1.0), plano("12+110", 1.0, latigo=True),
        plano("13", 1.0), plano("13+53", 1.3, x=540, y=1200), plano("13+120", 1.0),
        plano("14+2", 1.0), plano("14+40", 1.5, x=540, y=1250), plano("14+78", 1.0), plano("14+107", 1.0),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "misterio", 0.6), ("1+101", "comedia", 0.5), ("2+100", "misterio", 0.4), ("3-10", "aventura", 0.5),
                ("4", "misterio", 0.5), ("6+12", "epica", 0.7), ("7", "comedia", 0.5), ("8", "misterio", 0.45),
                ("9+78", "tension", 0.6), ("10+29", "misterio", 0.5), ("10+101", "tension", 0.65), ("11", "comedia", 0.4),
                ("12+80", "epica", 0.8), ("13", "aventura", 0.55), ("14+2", "comedia", 0.5), ("14+107", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+15", "empuja", [-1, 0]), ("1+40", "empuja", [-1, 0]), ("1+101", "sorpresa"),
                      ("2", "reposo", [1, 0]), ("3", "reposo", [1, 0]), ("3+30", "rie"), ("4", "piensa"), ("4+106", "sorpresa"),
                      ("5", "sorpresa"), ("6", "reposo", [1, 0]), ("6+12", "sorpresa"), ("7", "piensa"), ("8", "reposo", [1, 0]),
                      ("8+83", "sorpresa"), ("9", "reposo", [1, 0]), ("9+120", "sorpresa"), ("10", "piensa"),
                      ("10+120", "sorpresa"), ("11", "reposo", [1, 0]), ("11+86", "enfada"), ("12", "empuja", [1, 0]),
                      ("12+80", "senala", [1, -0.5]), ("12+110", "corre"), ("13", "reposo", [1, 0]), ("13+120", "salta"),
                      ("14+2", "presenta"), ("14+40", "sorpresa"), ("14+78", "senala", [1, -0.5]), ("14+107", "corre")),
        "topo": acc(("1-30", "bosteza"), ("1+10", "golpeado"), ("1+60", "bosteza"), ("1+101", "golpeado"),
                    ("2", "bosteza"), ("2+60", "reposo", [1, 0]),
                    ("3", "bosteza"), ("3+40", "orgulloso"), ("4", "reposo", [1, 0]), ("4+37", "sorpresa"),
                    ("5", "reposo", [1, 0]), ("6+12", "golpeado"), ("6+40", "reposo", [1, 0]), ("7", "orgulloso"),
                    ("7+50", "levanta"), ("7+80", "orgulloso"), ("8", "reposo", [1, 0]), ("8+83", "sorpresa"),
                    ("9", "rie"), ("9+32", "salta"), ("9+78", "senala", [1, -0.6]), ("9+120", "salta"),
                    ("10", "reposo", [1, 0]), ("10+29", "golpeado"), ("10+60", "reposo", [1, 0]), ("10+120", "sorpresa"),
                    ("11", "bosteza"), ("11+86", "bosteza"), ("12", "golpeado"), ("12+44", "sorpresa"),
                    ("12+110", "corre"), ("13", "reposo", [1, 0]), ("13+120", "rie"),
                    ("14+2", "reposo", [1, 0]), ("14+40", "bosteza"), ("14+107", "golpeado")),
        "bit": acc(("1-30", "bosteza"), ("1+50", "bosteza"), ("2", "sorpresa"), ("2+30", "presenta"), ("2+100", "senala", [-1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("4", "presenta"), ("4+37", "senala", [1, -0.2]), ("5", "reposo", [-1, 0]),
                   ("6", "presenta"), ("6+12", "levanta"), ("7", "reposo", [-1, 0]), ("8", "presenta"), ("8+41", "senala", [1, -0.2]),
                   ("9", "reposo", [-1, 0]), ("9+120", "sorpresa"), ("10", "presenta"), ("10+101", "senala", [1, -0.4]),
                   ("11", "reposo", [-1, 0]), ("11+86", "piensa"), ("12", "reposo", [-1, 0]), ("12+110", "corre"),
                   ("13", "presenta"), ("13+120", "salta"), ("14+2", "reposo", [-1, 0]), ("14+40", "bosteza"), ("14+107", "bosteza")),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: Topo y Bit se duermen de golpe, Chispa los zarandea
        {"tipo": "zzz", "desde": "1-30", "hasta": "1+101", "x": 330, "y": 1090},
        {"tipo": "zzz", "desde": "1-20", "hasta": "2", "x": 900, "y": 1070, "color": "#1FD1A5"},
        onom("1-30", "1+14", "¡RONC!", 430, 700, 140, rot=-8),
        onom("1+40", "1+70", "¡EH!", 620, 640, 120, color="#FF5A4E", rot=6),
        {"tipo": "zzz", "desde": "1+101", "hasta": "2>-6", "x": 330, "y": 1090},
        {"tipo": "efecto", "desde": "1+101", "hasta": "2+20", "efecto": "gota", "quien": "chispa"},
        {"tipo": "sello", "desde": "2+41", "hasta": "2+100", "texto": "¡YA PASÓ!", "y": 560},
        {"tipo": "portal", "desde": "2+100", "hasta": "3+25", "x": 540, "y": 620, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # 3 · Kalachi
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+60", "texto": "KALACHI, KAZAJISTÁN", "sub": "2013", "y": 250},
        # 4 · se dormían de repente… durante días
        {"tipo": "casa", "desde": "4", "hasta": "5", "x": 880, "esc": 0.75, "estilo": "estepa", "color": "#7FB7BE", "zzz": "4+37"},
        {"tipo": "vecino", "desde": "4+37", "hasta": "5", "x": 760, "esc": 0.7, "pose": "duerme"},
        {"tipo": "rotulo", "desde": "4+100", "hasta": "5", "texto": "DURANTE DÍAS", "y": 330, "size": 100},
        # 6 · más de cien, de unos seiscientos
        *[{"tipo": "casa", "desde": "6", "hasta": "7", "x": x, "esc": 0.62, "estilo": "estepa", "color": c, "zzz": f"6+{14 + 10 * k}"}
          for k, (x, c) in enumerate(ESTEPA)],
        {"tipo": "contador", "desde": "6+12", "hasta": "7", "hasta_valor": 100, "etiqueta": "VECINOS DORMIDOS", "y": 300, "dur": 30},
        {"tipo": "rotulo", "desde": "6+50", "hasta": "7", "texto": "+ DE 100 · DE ~600", "y": 660, "size": 80},
        # 7 · un hechizo
        onom("7+50", "7+85", "¡PLIN!", 700, 760, 110, color="#C9A7FF", rot=8),
        {"tipo": "efecto", "desde": "7+50", "hasta": "8", "efecto": "estrellas", "quien": "topo"},
        # 8 · no recordaban nada
        {"tipo": "vecino", "desde": "8", "hasta": "8+41", "x": 820, "esc": 0.75, "pose": "duerme"},
        {"tipo": "vecino", "desde": "8+41", "hasta": "9", "x": 820, "esc": 0.75, "pose": "rasca", "espejo": True},
        onom("8+45", "9", "¿?", 860, 1050, 130, color="#FFFFFF", rot=0),
        # 9 · la mina de uranio
        {"tipo": "cartel", "desde": "9+78", "hasta": "10", "texto": "MINA DE URANIO", "x": 860, "y": 820, "rot": -4},
        onom("9+120", "10", "¡CRIC-CRIC!", 360, 500, 90, rot=-6),
        # 10 · el radón, descartado; monóxido de carbono y menos oxígeno
        {"tipo": "rotulo", "desde": "10+19", "hasta": "10+70", "texto": "RADÓN", "y": 360, "size": 120},
        {"tipo": "sello", "desde": "10+29", "hasta": "10+70", "texto": "DESCARTADO", "y": 460, "rot": -10},
        {"tipo": "cartela", "desde": "10+73", "hasta": "10+100", "texto": "SEGÚN EL GOBIERNO", "sub": "KAZAJISTÁN, 2015", "y": 300},
        {"tipo": "niebla", "desde": "10+101", "hasta": "12+110", "de_x": 960, "a_x": 520, "dur": 80, "despeja": "12+85"},
        onom("10+101", "10+130", "¡FSSS!", 760, 820, 100, color="#C8CDD6", rot=-6),
        {"tipo": "rotulo", "desde": "10+118", "hasta": "10+150", "texto": "MONÓXIDO DE CARBONO", "y": 330, "size": 80},
        {"tipo": "termometro", "desde": "10+150", "hasta": "11", "x": 880, "y": 520, "de": 0.85, "a": 0.3, "dur": 40, "etiqueta": "OXÍGENO"},
        # 11 · la siestecita de Topo
        {"tipo": "zzz", "desde": "11+86", "hasta": "12+8", "x": 520, "y": 1070},
        # 12 · ¡Topo, despierta! ventana abierta y a la calle
        onom("12+8", "12+36", "¡DESPIERTA!", 540, 620, 100, color="#FF5A4E", rot=-4),
        {"tipo": "ventana", "desde": "12+44", "hasta": "13", "x": 540, "y": 560, "esc": 0.8, "abre": "12+80"},
        # 13 · mudanzas; los casos paran
        *[{"tipo": "vecino", "desde": "13", "hasta": "13>-6", "x": 300 + 160 * k, "esc": 0.65,
           "movimientos": [{"t": f"13+{27 + 8 * k}", "x": 1300 + 160 * k}]} for k in range(3)],
        *[{"tipo": "casa", "desde": "13", "hasta": "13+118", "x": x, "esc": 0.55, "estilo": "estepa", "color": c, "zzz": "13"}
          for x, c in ESTEPA],
        *[{"tipo": "casa", "desde": "13+118", "hasta": "13>-6", "x": x, "esc": 0.55, "estilo": "estepa", "color": c,
           "marca": {"t": f"13+{120 + 5 * k}", "tipo": "si"}} for k, (x, c) in enumerate(ESTEPA)],
        {"tipo": "cartela", "desde": "13+53", "hasta": "13+115", "texto": "DECENAS DE FAMILIAS", "sub": "SE MUDARON CON AYUDA", "y": 300},
        # 14 · vuelta al estudio: bostezos… ¡abre la ventana y corre!
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+30", "x": 540, "y": 620, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "zzz", "desde": "14+40", "x": 330, "y": 1190},
        {"tipo": "zzz", "desde": "14+48", "x": 900, "y": 1170, "color": "#1FD1A5"},
        {"tipo": "ventana", "desde": "14+70", "x": 540, "y": 400, "esc": 0.8, "abre": "14+91"},
        {"tipo": "sello", "desde": "14+107", "texto": "¡CORRE!", "y": 720},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
