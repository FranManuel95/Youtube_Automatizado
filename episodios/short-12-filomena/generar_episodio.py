"""Genera animacion/public/short-12/episodio.json (Short 12, Filomena en Madrid).

Estructura (regla 10 de CLAUDE.md): gancho en el estudio (alud de nieve) → portal → Madrid nevado → portal → estudio.
Uso: python episodios/short-12-filomena/generar_episodio.py animacion/public/short-12/episodio.json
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
    "titulo": "¿Y si tu ciudad amanece enterrada en nieve? Ya pasó",
    "voz": "short-12/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30",
                   "movimientos": mov(("3-10", 220), ("7", 360), ("8", 120), ("9", 220), ("10", 220), ("13", 220), ("14+2", 540))},
        "topo": {"x": 260, "aparece": "1-30",
                 "movimientos": mov(("3-10", 540), ("7", 600), ("8", 300), ("9", 540), ("13+13", 640), ("13+30", 820), ("14+2", 260))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-10", 860), ("7", 980), ("8", 480), ("9", 860), ("13", 960), ("14+2", 840))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-12", 1.0), ("1-2", 1.5), ("1+77", 0.9), ("2+35", 0.8), ("3+43", 0.8), ("4+57", 1.4), ("5+20", 0.9),
        ("6+31", 1.0), ("7+24", 0.8), ("8+43", 1.1), ("8+92", 1.2), ("9", 0.8), ("10", 1.0), ("10+60", 1.2),
        ("10+75", 1.0), ("11+73", 0.8), ("12+15", 1.2), ("12+132", 1.0), ("13+13", 1.5), ("14+74", 1.0), ("14+105", 1.5)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "ciudad", "luz": "dia", "nieve": True},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+56", 1.6, quien="chispa"), plano("1+90", 1.0),
        plano("2", 1.7, quien="bit"), plano("2+35", 1.0),
        plano("3-10", 1.0), plano("3+43", 1.8, quien="topo"), plano("3+100", 1.0),
        plano("4", 1.6, quien="bit"), plano("4+57", 1.0),
        plano("5", 1.95, quien="chispa"),
        plano("6", 1.6, quien="bit"), plano("6+31", 1.0),
        plano("7", 1.8, quien="topo"),
        plano("8", 1.0), plano("8+43", 1.3, x=780, y=1250), plano("8+92", 1.0),
        plano("9", 1.95, quien="chispa"),
        plano("10", 1.0), plano("10+51", 1.3, x=540, y=1150), plano("10+75", 1.0),
        plano("11", 1.8, quien="topo"), plano("11+73", 1.0),
        plano("12", 1.6, quien="bit"), plano("12+15", 1.0), plano("12+132", 1.3, x=540, y=1250),
        plano("13", 1.0), plano("13+13", 1.5, quien="topo"), plano("13+40", 1.0),
        plano("14+2", 1.0), plano("14+74", 1.5, quien="chispa"), plano("14+100", 1.0),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "epica", 0.7), ("1+77", "comedia", 0.5), ("2+93", "misterio", 0.4), ("3-10", "aventura", 0.5),
                ("4+57", "epica", 0.75), ("5", "comedia", 0.5), ("7", "comedia", 0.5), ("8", "tension", 0.6),
                ("9", "comedia", 0.4), ("10", "aventura", 0.65), ("11", "comedia", 0.45), ("12", "misterio", 0.5),
                ("13", "comedia", 0.6), ("14+2", "comedia", 0.5), ("14+100", "epica", 0.8)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1-2", "salta"), ("1+40", "triste"), ("2", "reposo", [1, 0]), ("2+35", "sorpresa"),
                      ("3", "reposo", [1, 0]), ("3+70", "piensa"), ("4", "reposo", [1, 0]), ("4+57", "sorpresa"),
                      ("5", "salta"), ("6", "reposo", [1, 0]), ("6+31", "sorpresa"), ("7", "piensa"), ("8", "reposo", [1, 0]),
                      ("8+43", "sorpresa"), ("9", "piensa"), ("10", "rie"), ("10+51", "salta"), ("11", "reposo", [1, 0]),
                      ("12", "reposo", [1, 0]), ("12+15", "sorpresa"), ("13", "sorpresa"), ("13+30", "rie"),
                      ("14+2", "presenta"), ("14+74", "salta"), ("14+105", "sorpresa")),
        "topo": acc(("1-30", "sorpresa"), ("1-2", "golpeado"), ("1+60", "triste"), ("2", "reposo", [1, 0]),
                    ("3", "rie"), ("3+100", "orgulloso"), ("4", "reposo", [1, 0]), ("4+57", "golpeado"), ("5", "reposo", [1, 0]),
                    ("6+31", "sorpresa"), ("7", "orgulloso"), ("7+24", "corre"), ("8", "reposo", [1, 0]), ("8+51", "golpeado"),
                    ("9", "reposo", [1, 0]), ("10", "sorpresa"), ("10+64", "golpeado"), ("11", "bosteza"), ("11+73", "orgulloso"),
                    ("12", "reposo", [1, 0]), ("12+15", "sorpresa"), ("13", "orgulloso"), ("13+13", "golpeado"),
                    ("13+45", "triste"), ("14+2", "reposo", [1, 0]), ("14+105", "golpeado")),
        "bit": acc(("1-30", "sorpresa"), ("1-2", "golpeado"), ("1+70", "piensa"), ("2", "presenta"), ("2+93", "senala", [-1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("4", "presenta"), ("4+57", "levanta"), ("5", "reposo", [-1, 0]),
                   ("6", "presenta"), ("7", "reposo", [-1, 0]), ("8", "presenta"), ("8+92", "senala", [-1, -0.3]),
                   ("9", "reposo", [-1, 0]), ("10", "presenta"), ("10+51", "rie"), ("11", "reposo", [-1, 0]),
                   ("12", "presenta"), ("12+15", "levanta"), ("13", "rie"), ("14+2", "reposo", [-1, 0]), ("14+105", "golpeado")),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: ¡alud de nieve encima de las mascotas!
        {"tipo": "nevada", "desde": "1-30", "hasta": "2>-6", "n": 80},
        {"tipo": "avalancha", "desde": "1-12", "hasta": "2>-6", "alto": 230, "dur": 14},
        onom("1-30", "1+24", "¡PLOF!", 540, 560, 150, color="#FFFFFF", rot=-6),
        {"tipo": "efecto", "desde": "1+40", "hasta": "2", "efecto": "gota", "quien": "topo"},
        {"tipo": "sello", "desde": "2+35", "hasta": "2+93", "texto": "¡YA PASÓ!", "y": 560},
        {"tipo": "portal", "desde": "2+93", "hasta": "3+25", "x": 540, "y": 620, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # 3 · Madrid, enero de 2021
        {"tipo": "nevada", "desde": "3-10", "hasta": "12", "n": 60},
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+90", "texto": "MADRID", "sub": "ENERO DE 2021", "y": 250},
        # 4 · Filomena: hasta 50 cm
        {"tipo": "rotulo", "desde": "4+15", "hasta": "4+55", "texto": "BORRASCA FILOMENA", "y": 330, "size": 90},
        {"tipo": "cifra", "desde": "4+57", "hasta": "5", "texto": "50 cm", "sub": "HASTA MEDIO METRO DE NIEVE", "y": 330, "size": 220},
        # 6 · la mayor en más de cien años
        {"tipo": "cartela", "desde": "6+31", "hasta": "7", "texto": "LA MAYOR EN +100 AÑOS", "sub": "MUY PROBABLEMENTE · AEMET", "y": 300},
        # 7-8 · el coche… atrapado; Barajas cerrado
        {"tipo": "coche", "desde": "7", "hasta": "8+43", "x": 880, "esc": 0.8, "color": "#E5484D"},
        {"tipo": "coche", "desde": "8+43", "hasta": "9", "x": 920, "esc": 0.8, "color": "#E5484D", "enterrado": True},
        {"tipo": "coche", "desde": "8+47", "hasta": "9", "x": 680, "esc": 0.6, "color": "#5B8DEF", "enterrado": True, "espejo": True},
        onom("8+43", "8+80", "¡ATASCADOS!", 540, 620, 100, color="#FFFFFF", rot=-4),
        {"tipo": "cartel", "desde": "8+92", "hasta": "9", "texto": "AEROPUERTO CERRADO", "x": 540, "y": 620, "rot": -3},
        # 10 · esquí por la Gran Vía y bolas de nieve
        {"tipo": "esquiador", "desde": "10", "hasta": "10+60", "de_x": -200, "a_x": 1300, "dur": 56},
        {"tipo": "cartela", "desde": "10+2", "hasta": "10+48", "texto": "GRAN VÍA", "sub": "ESQUIANDO EN EL CENTRO", "y": 280},
        {"tipo": "bola", "desde": "10+51", "de": [980, 700], "a": [300, 1150], "dur": 14},
        onom("10+65", "10+85", "¡PLAF!", 300, 1000, 90, color="#FFFFFF", rot=-8),
        {"tipo": "bola", "desde": "10+64", "de": [100, 700], "a": [860, 1150], "dur": 14},
        onom("10+78", "11", "¡PLAF!", 820, 980, 90, color="#FFFFFF", rot=6),
        # 12 · la helada: −12 °C en Getafe; hielo durante días
        {"tipo": "termometro", "desde": "12+15", "hasta": "12+128", "x": 540, "y": 520, "de": 0.7, "a": 0.08, "dur": 50, "etiqueta": "−12 °C · GETAFE"},
        {"tipo": "rotulo", "desde": "12+132", "hasta": "13", "texto": "HIELO DURANTE DÍAS", "y": 330, "size": 90},
        # 13 · ¡que me resbalo!
        onom("13+13", "13>-6", "¡UAAAH!", 700, 700, 120, color="#BFE8FF", rot=8),
        # 14 · vuelta al estudio: … ¡deja el coche en casa! y otro alud (bucle)
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+30", "x": 540, "y": 620, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "nevada", "desde": "14+2", "n": 60},
        {"tipo": "coche", "desde": "14+90", "hasta": "14+105", "x": 880, "esc": 0.7, "color": "#E5484D"},
        {"tipo": "avalancha", "desde": "14+105", "alto": 230, "dur": 14},
        onom("14+113", None, "¡PLOF!", 540, 560, 150, color="#FFFFFF", rot=-6),
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
