"""Genera animacion/public/short-11/episodio.json (Short 11, el apagón del 28-abr-2025).

Estructura (regla 10 de CLAUDE.md): gancho en el estudio (se va la luz) → portal → ciudad apagada → portal → estudio.
Uso: python episodios/short-11-apagon/generar_episodio.py animacion/public/short-11/episodio.json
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
    "titulo": "¿Y si se va la luz en todo el país a la vez? Ya pasó",
    "voz": "short-11/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30",
                   "movimientos": mov(("3-10", 220), ("6", 200), ("10", 220), ("12", 220), ("14+2", 540))},
        "topo": {"x": 260, "aparece": "1-30",
                 "movimientos": mov(("3-10", 540), ("6", 480), ("10", 760), ("11", 540), ("14+2", 260))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-10", 860), ("6", 700), ("10", 980), ("11", 860), ("14+2", 840))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-26", 1.4), ("2", 0.9), ("3+47", 0.8), ("4+34", 1.2), ("4+124", 1.1), ("5+16", 0.8), ("6+29", 1.0),
        ("6+116", 0.9), ("7+17", 0.9), ("8+20", 1.3), ("8+60", 1.0), ("9", 0.8), ("10+14", 1.0), ("10+86", 0.9),
        ("11+95", 1.0), ("12+30", 0.9), ("12+105", 1.4), ("13", 0.8), ("14+31", 0.9), ("14+120", 1.5)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "ciudad", "luz": "dia", "apagon": True},
        {"t": "12", "tipo": "ciudad", "luz": "noche", "apagon": True},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+18", 1.7, quien="chispa"), plano("1+48", 1.0),
        plano("2", 1.7, quien="bit"), plano("2+48", 1.0),
        plano("3-10", 1.0), plano("3+30", 1.8, quien="topo"), plano("3+87", 1.0),
        plano("4", 1.6, quien="bit"), plano("4+34", 1.0),
        plano("5", 1.9, quien="chispa"),
        plano("6", 1.0), plano("6+29", 1.4, x=860, y=1150), plano("6+80", 1.0),
        plano("7", 1.8, quien="topo"), plano("7+49", 1.0),
        plano("8", 1.6, quien="bit"), plano("8+20", 1.0),
        plano("9", 1.95, quien="chispa"),
        plano("10", 1.0), plano("10+50", 1.5, x=540, y=900), plano("10+86", 1.0),
        plano("11", 1.8, quien="topo"), plano("11+95", 1.0),
        plano("12", 1.6, quien="bit"), plano("12+20", 1.0),
        plano("13", 1.95, quien="chispa"),
        plano("14+2", 1.0), plano("14+31", 1.4, x=540, y=1000), plano("14+100", 1.0),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "misterio", 0.5), ("2", "comedia", 0.5), ("2+108", "misterio", 0.4), ("3-10", "aventura", 0.5),
                ("4+34", "tension", 0.65), ("5", "misterio", 0.5), ("7", "comedia", 0.5), ("8+20", "tension", 0.6),
                ("9", "comedia", 0.4), ("10", "aventura", 0.55), ("11", "comedia", 0.45), ("12", "misterio", 0.45),
                ("12+105", "epica", 0.8), ("13", "misterio", 0.4), ("14+2", "comedia", 0.5), ("14+100", "epica", 0.8)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+30", "piensa"), ("2", "sorpresa"), ("2+30", "reposo", [1, 0]),
                      ("3", "reposo", [1, 0]), ("3+47", "rie"), ("4", "reposo", [1, 0]), ("4+34", "sorpresa"),
                      ("5", "sorpresa"), ("5+44", "senala", [1, -0.3]), ("6", "reposo", [1, 0]), ("6+116", "sorpresa"),
                      ("7", "piensa"), ("8+20", "rie"), ("9", "piensa"), ("10", "reposo", [1, 0]), ("10+14", "salta"),
                      ("11", "reposo", [1, 0]), ("11+95", "rie"), ("12", "reposo", [1, 0]), ("12+105", "salta"),
                      ("13", "triste"), ("14+2", "presenta"), ("14+31", "senala", [1, 0.2]), ("14+120", "sorpresa")),
        "topo": acc(("1-30", "golpeado"), ("1+30", "sorpresa"), ("2", "salta"), ("2+40", "reposo", [1, 0]),
                    ("3", "rie"), ("3+87", "orgulloso"), ("4", "reposo", [1, 0]), ("4+34", "golpeado"), ("4+80", "reposo", [1, 0]),
                    ("5", "reposo", [1, 0]), ("6", "reposo", [1, 0]), ("6+29", "sorpresa"), ("7", "orgulloso"),
                    ("7+49", "senala", [1, -0.4]), ("8", "reposo", [1, 0]), ("8+20", "golpeado"), ("8+70", "sorpresa"),
                    ("9", "reposo", [1, 0]), ("10", "reposo", [-1, 0]), ("10+14", "sorpresa"), ("11", "bosteza"),
                    ("11+45", "orgulloso"), ("11+95", "empuja", [1, 0]), ("12", "reposo", [1, 0]), ("12+30", "sorpresa"),
                    ("13", "triste"), ("14+2", "reposo", [1, 0]), ("14+120", "golpeado")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "piensa"), ("2", "presenta"), ("2+108", "senala", [-1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("4", "presenta"), ("4+71", "levanta"), ("5", "reposo", [-1, 0]),
                   ("6", "presenta"), ("6+29", "senala", [1, -0.2]), ("7", "reposo", [-1, 0]), ("8", "presenta"),
                   ("8+60", "senala", [-1, -0.3]), ("9", "reposo", [-1, 0]), ("10", "presenta"), ("10+86", "senala", [-1, -0.1]),
                   ("11", "reposo", [-1, 0]), ("12", "presenta"), ("12+105", "salta"), ("13", "reposo", [-1, 0]),
                   ("14+2", "reposo", [-1, 0]), ("14+120", "sorpresa")),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: ¡clic! se va la luz
        {"tipo": "oscuridad", "desde": "1-30", "hasta": "2+6", "nivel": 0.8, "vuelve": "2"},
        onom("1-30", "1+20", "¡CLIC!", 540, 600, 150, rot=-6),
        {"tipo": "efecto", "desde": "1+30", "hasta": "2", "efecto": "signo", "quien": "chispa", "texto": "?"},
        {"tipo": "sello", "desde": "2+48", "hasta": "2+108", "texto": "¡YA PASÓ!", "y": 560},
        {"tipo": "portal", "desde": "2+108", "hasta": "3+25", "x": 540, "y": 620, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # 3 · España, 28 de abril de 2025
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+80", "texto": "ESPAÑA", "sub": "28 DE ABRIL DE 2025", "y": 250},
        {"tipo": "semaforo", "desde": "3-10", "hasta": "5", "x": 960, "esc": 0.9, "apaga": "3+55"},
        # 4 · 12:33, toda la península… y Portugal
        {"tipo": "cifra", "desde": "4+30", "hasta": "4+68", "texto": "12:33", "sub": "SE VA LA LUZ", "y": 330, "size": 220},
        {"tipo": "rotulo", "desde": "4+71", "hasta": "4+122", "texto": "TODA LA PENÍNSULA", "y": 330, "size": 90},
        {"tipo": "sello", "desde": "4+124", "hasta": "5", "texto": "¡Y PORTUGAL!", "y": 360},
        # 6 · trenes, semáforos, móvil
        {"tipo": "cartel", "desde": "6", "hasta": "6+28", "texto": "METRO CERRADO", "x": 440, "y": 600, "rot": -4},
        {"tipo": "semaforo", "desde": "6", "hasta": "7", "x": 900, "esc": 0.9, "apaga": "6+29"},
        {"tipo": "rotulo", "desde": "6+110", "hasta": "7", "texto": "SIN COBERTURA", "y": 330, "size": 90},
        # 7-8 · «un ciberataque» → descartado; cascada de sobretensiones
        {"tipo": "bocadillo", "desde": "7+17", "hasta": "8", "texto": "¡CIBERATAQUE!", "quien": "topo"},
        {"tipo": "sello", "desde": "8+20", "hasta": "8+58", "texto": "DESCARTADO", "y": 420, "rot": -8},
        {"tipo": "rotulo", "desde": "8+58", "hasta": "9", "texto": "SUBIDAS DE TENSIÓN", "y": 300, "size": 80},
        {"tipo": "centrales", "desde": "8+62", "hasta": "9", "n": 5, "y": 600, "dur": 80},
        # 10 · la radio de pilas y a la calle
        {"tipo": "radio", "desde": "10+10", "hasta": "11", "x": 540, "y": 640, "esc": 0.9},
        *[{"tipo": "vecino", "desde": "10+86", "hasta": "11", "x": 1250 + 140 * k, "esc": 0.65, "espejo": True,
           "movimientos": [{"t": f"10+{88 + 4 * k}", "x": 640 + 130 * k}]} for k in range(3)],
        # 11 · «se vuelve a enchufar y listo»
        onom("11+95", "11+122", "¡CLIC!", 760, 640, 110, rot=6),
        onom("11+108", "11+126", "…NADA", 420, 760, 80, color="#C8CDD6", rot=-4),
        {"tipo": "efecto", "desde": "11+108", "hasta": "12", "efecto": "gota", "quien": "topo"},
        # 12 · la red se enciende poco a poco
        {"tipo": "ventanas", "desde": "12+20", "hasta": "12+103", "filas": 6, "cols": 5, "y": 220, "dur": 80, "etiqueta": "POCO A POCO"},
        {"tipo": "cifra", "desde": "12+105", "hasta": "13", "texto": "7:00", "sub": "LUZ EN CASI TODO EL PAÍS", "y": 330, "size": 220},
        # 13 · ¿toda la noche a oscuras?
        {"tipo": "radio", "desde": "13", "hasta": "13>-6", "x": 820, "y": 1010, "esc": 0.5},
        # 14 · vuelta al estudio: radio, linterna… ¡clic! (bucle)
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+30", "x": 540, "y": 620, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "radio", "desde": "14+31", "hasta": "14+118", "x": 540, "y": 600, "esc": 0.8},
        {"tipo": "oscuridad", "desde": "14+120", "nivel": 0.8},
        onom("14+120", None, "¡CLIC!", 540, 600, 150, rot=-6),
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
