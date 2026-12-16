"""Genera animacion/public/short-14/episodio.json (Short 14, la iglesia del pantano de Sau).

Estructura (regla 10 de CLAUDE.md): gancho en el estudio (campanario que brota) → portal → pantano → portal → estudio.
Uso: python episodios/short-14-iglesia-sau/generar_episodio.py animacion/public/short-14/episodio.json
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
    "titulo": "¿Y si se seca el pantano y sale una iglesia del agua? Ya pasó",
    "voz": "short-14/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 310, "aparece": "1-30", "movimientos": mov(("3-10", 160), ("10", 120), ("11", 160), ("14+2", 310))},
        "topo": {"x": 150, "aparece": "1-30", "movimientos": mov(("1-20", 110), ("3-10", 360), ("10", 280), ("11", 360), ("13+31", 330), ("14+2", 150))},
        "bit": {"x": 470, "aparece": "1-30", "espejo": True, "movimientos": mov(("3-10", 920), ("10", 990), ("11", 920), ("14+2", 470))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-20", 1.6), ("1+63", 0.9), ("2+31", 0.8), ("3+36", 0.8), ("4+23", 1.0), ("4+61", 1.0), ("4+120", 1.3),
        ("5", 0.8), ("6+42", 1.3), ("6+99", 0.9), ("7", 0.8), ("8+29", 1.2), ("8+59", 1.3), ("9", 0.8), ("10+54", 1.1),
        ("11+68", 0.8), ("12+29", 1.0), ("12+92", 1.4), ("13+31", 1.5), ("14+42", 1.6), ("14+101", 1.3)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "pantano", "luz": "dia"},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+63", 1.5, x=780, y=1050), plano("1+90", 1.0),
        plano("2", 1.7, quien="bit"), plano("2+40", 1.0),
        plano("3-10", 1.0), plano("3+36", 1.8, quien="topo"),
        plano("4", 1.0), plano("4+61", 1.4, x=650, y=1000), plano("4+118", 1.0),
        plano("5", 1.95, quien="chispa"),
        plano("6", 1.6, quien="bit"), plano("6+23", 1.0),
        plano("7", 1.8, quien="topo"),
        plano("8", 1.6, quien="bit"), plano("8+29", 1.0),
        plano("9", 1.95, quien="chispa"),
        plano("10", 1.0), plano("10+54", 1.3, x=540, y=1200),
        plano("11", 1.8, quien="topo"), plano("11+68", 1.0),
        plano("12", 1.6, quien="bit"), plano("12+29", 1.0),
        plano("13", 1.0), plano("13+31", 1.6, quien="topo"),
        plano("14+2", 1.0), plano("14+42", 1.3, x=780, y=1050), plano("14+80", 1.0),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "epica", 0.8), ("1+70", "comedia", 0.5), ("2+118", "misterio", 0.4), ("3-10", "aventura", 0.5),
                ("4+23", "misterio", 0.55), ("5", "comedia", 0.45), ("6", "misterio", 0.5), ("7", "comedia", 0.5),
                ("8+29", "tension", 0.6), ("9", "comedia", 0.4), ("10", "aventura", 0.6), ("11", "comedia", 0.45),
                ("12+29", "epica", 0.75), ("13", "comedia", 0.6), ("14+2", "comedia", 0.5), ("14+42", "epica", 0.85)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+11", "senala", [1, -0.5]), ("1+70", "piensa"), ("2", "reposo", [1, 0]),
                      ("3", "reposo", [1, 0]), ("3+50", "rie"), ("4", "reposo", [1, 0]), ("4+23", "senala", [1, -0.4]),
                      ("5", "sorpresa"), ("6", "reposo", [1, 0]), ("6+99", "triste"), ("7", "piensa"), ("8+29", "sorpresa"),
                      ("9", "piensa"), ("10", "reposo", [1, 0]), ("10+54", "sorpresa"), ("11", "piensa"), ("12", "reposo", [1, 0]),
                      ("12+92", "salta"), ("13", "rie"), ("14+2", "presenta"), ("14+42", "sorpresa"), ("14+101", "senala", [1, 0.2])),
        "topo": acc(("1-30", "sorpresa"), ("1-20", "golpeado"), ("1+60", "sorpresa"), ("2", "reposo", [1, 0]),
                    ("3", "rie"), ("3+50", "orgulloso"), ("4", "reposo", [1, 0]), ("4+23", "sorpresa"), ("5", "reposo", [1, 0]),
                    ("6", "reposo", [1, 0]), ("7", "orgulloso"), ("8", "reposo", [1, 0]), ("8+29", "golpeado"),
                    ("9", "reposo", [1, 0]), ("10", "sorpresa"), ("11", "bosteza"), ("11+44", "orgulloso"),
                    ("12", "reposo", [1, 0]), ("12+92", "sorpresa"), ("13", "sorpresa"), ("13+31", "golpeado"), ("13+60", "triste"),
                    ("14+2", "reposo", [1, 0]), ("14+42", "golpeado")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "piensa"), ("2", "presenta"), ("2+118", "senala", [1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("4", "presenta"), ("4+23", "senala", [-1, -0.4]), ("5", "reposo", [-1, 0]),
                   ("6", "presenta"), ("6+99", "senala", [1, 0]), ("7", "reposo", [-1, 0]), ("8", "presenta"),
                   ("8+59", "levanta"), ("9", "reposo", [-1, 0]), ("10", "presenta"), ("10+54", "senala", [-1, -0.2]),
                   ("11", "reposo", [-1, 0]), ("12", "presenta"), ("12+92", "senala", [-1, -0.4]), ("13", "rie"),
                   ("14+2", "reposo", [-1, 0]), ("14+42", "sorpresa")),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: ¡un campanario brota del suelo!
        {"tipo": "iglesia", "desde": "1-30", "hasta": "2>-6", "x": 640, "y": S - 60, "esc": 0.9, "emerge": "1-20"},
        onom("1-30", "1+20", "¡BRRRUM!", 470, 560, 130, color="#C9A577", rot=-6),
        {"tipo": "efecto", "desde": "1+60", "hasta": "2", "efecto": "gota", "quien": "topo"},
        {"tipo": "sello", "desde": "2+40", "hasta": "2+118", "texto": "¡YA PASÓ!", "y": 480},
        {"tipo": "portal", "desde": "2+118", "hasta": "3+25", "x": 540, "y": 560, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # 3-11 · el pantano casi vacío, con la iglesia al fondo
        {"tipo": "iglesia", "desde": "3-10", "hasta": "13>-6", "x": 560, "y": S - 300, "esc": 0.85},
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+80", "texto": "PANTANO DE SAU", "sub": "CATALUÑA · 2023", "y": 250},
        # 4 · siglo XI, bajo el agua desde 1962
        {"tipo": "cifra", "desde": "4+61", "hasta": "4+116", "texto": "SIGLO XI", "sub": "IGLESIA DE SANT ROMÀ", "y": 300, "size": 150},
        {"tipo": "cifra", "desde": "4+118", "hasta": "5", "texto": "1962", "sub": "BAJO EL AGUA DESDE", "y": 300, "size": 200},
        # 6 · la presa: el agua cubre el pueblo; los vecinos se van
        {"tipo": "agua", "desde": "6+40", "hasta": "6+99", "y_de": S - 200, "y_a": S - 900, "dur": 40},
        {"tipo": "rotulo", "desde": "6+20", "hasta": "6+97", "texto": "LA PRESA", "y": 300, "size": 100},
        *[{"tipo": "vecino", "desde": "6+99", "hasta": "7", "x": 500 + 120 * k, "esc": 0.6,
           "movimientos": [{"t": f"6+{101 + 5 * k}", "x": 1300 + 120 * k}]} for k in range(3)],
        # 8 · al revés: menos del 7 %
        {"tipo": "sello", "desde": "8+29", "hasta": "8+57", "texto": "¡AL REVÉS!", "y": 420},
        {"tipo": "cifra", "desde": "8+59", "hasta": "9", "texto": "< 7 %", "sub": "ABRIL DE 2023", "y": 300, "size": 140},
        # 10 · todo el mundo a verla: atasco
        *[{"tipo": "vecino", "desde": "10+5", "hasta": "11", "x": x, "esc": 0.55, "pose": "camara" if k % 2 else "pie", "espejo": k % 3 == 0}
          for k, x in enumerate([480, 600, 720, 840])],
        *[{"tipo": "coche", "desde": f"10+{54 + 4 * k}", "hasta": "11", "x": 120 + 280 * k, "y": S - 420, "esc": 0.4, "color": c}
          for k, c in enumerate(["#E5484D", "#5B8DEF", "#F2C14E", "#3BB273"])],
        onom("10+87", "11", "¡ATASCO!", 540, 560, 110, rot=-4),
        # 11 · una iglesia en el barro
        {"tipo": "pez", "desde": "11", "hasta": "12", "x": 300, "y": S - 300, "cada": 45},
        # 12 · vuelve a llover y el agua la tapa
        onom("12+29", "12+60", "¡PLIC, PLOC!", 540, 520, 100, color="#BFE8FF", rot=4),
        {"tipo": "rotulo", "desde": "12+62", "hasta": "12+90", "texto": "2025", "y": 330, "size": 140},
        {"tipo": "agua", "desde": "12+70", "hasta": "13>-6", "y_de": S - 200, "y_a": S - 900, "dur": 30},
        # 13 · ¡glub!
        onom("13+31", "13>-6", "¡GLUB!", 560, 700, 130, color="#7EC8E8", rot=6),
        # 14 · vuelta al estudio: el campanario vuelve a asomar (bucle) · ¡cierra bien el grifo!
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+30", "x": 540, "y": 560, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "iglesia", "desde": "14+30", "x": 640, "y": S - 60, "esc": 0.9, "emerge": "14+42"},
        onom("14+42", "14+70", "¡BRRRUM!", 470, 560, 130, color="#C9A577", rot=-6),
        {"tipo": "sello", "desde": "14+101", "texto": "¡CIERRA EL GRIFO!", "y": 420, "size": 66},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
