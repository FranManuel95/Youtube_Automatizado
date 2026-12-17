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
        "chispa": {"x": 170, "aparece": "1-30", "movimientos": mov(("3-10", 150), ("6", 110), ("7", 150), ("10+40", 110), ("11", 160),
                                                                  ("14+2", 170))},
        "topo": {"x": 540, "aparece": "1-30", "movimientos": mov(("1-20", 360), ("3-10", 330), ("6", 250), ("7", 330), ("10+60", 240),
                                                                ("11", 330), ("13+31", 300), ("14+2", 360), ("14+42", 300))},
        "bit": {"x": 920, "aparece": "1-30", "espejo": True, "movimientos": mov(("2+90", 740), ("3-10", 940), ("6", 990), ("7", 940),
                                                                              ("14+2", 920))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-20", 1.7), ("1+63", 0.9), ("2+17", 0.8), ("3+36", 0.8), ("4+23", 1.0), ("4+61", 1.0), ("4+97", 1.3),
        ("5", 0.8), ("6+42", 1.3), ("6+92", 0.9), ("7", 0.9), ("8+29", 1.2), ("8+128", 1.3), ("9", 0.8), ("10+21", 1.0),
        ("10+87", 1.2), ("11+44", 0.8), ("12+16", 1.2), ("12+75", 1.3), ("13+31", 1.6), ("14+42", 1.7), ("14+101", 1.4)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "pantano", "luz": "dia"},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+50", 1.5, x=600, y=1100), plano("1+80", 1.0),
        plano("2", 1.7, quien="bit"), plano("2+60", 1.0),
        plano("3-10", 1.0), plano("3+26", 1.8, quien="topo"),
        plano("4", 1.0, latigo=True), plano("4+23", 1.5, x=660, y=1000), plano("4+86", 1.0),
        plano("5", 1.95, quien="chispa"),
        plano("6", 1.0), plano("6+42", 1.3, x=640, y=1000), plano("6+92", 1.0),
        plano("7", 1.8, quien="topo"),
        plano("8", 1.6, quien="bit"), plano("8+29", 1.0), plano("8+140", 1.0),
        plano("9", 1.95, quien="chispa"),
        plano("10", 1.0), plano("10+46", 1.4, x=540, y=1150), plano("10+87", 1.0),
        plano("11", 1.8, quien="topo"), plano("11+60", 1.0),
        plano("12", 1.6, quien="bit"), plano("12+16", 1.0), plano("12+75", 1.2, x=640, y=900),
        plano("13", 1.0), plano("13+31", 1.7, quien="topo"),
        plano("14+2", 1.0), plano("14+42", 1.3, x=600, y=1100), plano("14+75", 1.0), plano("14+101", 1.5, quien="chispa"), plano("14+118", 1.0),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "epica", 0.85), ("1+70", "comedia", 0.5), ("2+118", "misterio", 0.4), ("3-10", "aventura", 0.5),
                ("4+23", "misterio", 0.55), ("5", "comedia", 0.45), ("6", "misterio", 0.55), ("7", "comedia", 0.5),
                ("8+29", "tension", 0.65), ("9", "comedia", 0.4), ("10", "aventura", 0.65), ("11", "comedia", 0.45),
                ("12+16", "tension", 0.7), ("13", "comedia", 0.6), ("14+2", "comedia", 0.5), ("14+42", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+11", "senala", [1, -0.5]), ("1+70", "piensa"), ("2", "reposo", [1, 0]),
                      ("3", "reposo", [1, 0]), ("3+50", "rie"), ("4", "reposo", [1, 0]), ("4+23", "senala", [1, -0.4]),
                      ("4+97", "sorpresa"), ("5", "piensa"), ("6", "reposo", [1, 0]), ("6+42", "sorpresa"), ("6+99", "triste"),
                      ("7", "piensa"), ("8+29", "sorpresa"), ("8+128", "golpeado"), ("9", "piensa"), ("10", "reposo", [1, 0]),
                      ("10+40", "golpeado"), ("10+87", "enfada"), ("11", "piensa"), ("12", "reposo", [1, 0]), ("12+16", "sorpresa"),
                      ("12+75", "salta"), ("13", "rie"), ("14+2", "presenta"), ("14+42", "sorpresa"), ("14+80", "senala", [1, -0.6]),
                      ("14+101", "orgulloso")),
        "topo": acc(("1-30", "golpeado"), ("1+60", "sorpresa"), ("2", "reposo", [1, 0]), ("3", "rie"), ("3+50", "orgulloso"),
                    ("4", "reposo", [1, 0]), ("4+23", "sorpresa"), ("5", "reposo", [1, 0]), ("6", "reposo", [1, 0]),
                    ("6+42", "sorpresa"), ("6+99", "triste"), ("7", "orgulloso"), ("8", "reposo", [1, 0]), ("8+29", "golpeado"),
                    ("8+128", "sorpresa"), ("9", "reposo", [1, 0]), ("10", "sorpresa"), ("10+60", "golpeado"), ("11", "bosteza"),
                    ("11+44", "orgulloso"), ("12", "reposo", [1, 0]), ("12+16", "sorpresa"), ("12+92", "salta"), ("13", "sorpresa"),
                    ("13+31", "golpeado"), ("13+60", "triste"), ("14+2", "reposo", [1, 0]), ("14+42", "golpeado"), ("14+101", "rie")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "piensa"), ("2", "presenta"), ("2+90", "senala", [-1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("4", "presenta"), ("4+23", "senala", [-1, -0.4]), ("5", "reposo", [-1, 0]),
                   ("6", "presenta"), ("6+99", "senala", [1, 0]), ("7", "reposo", [-1, 0]), ("8", "presenta"),
                   ("8+60", "senala", [-1, -0.5]), ("9", "reposo", [-1, 0]), ("10", "presenta"), ("10+46", "senala", [1, -0.2]),
                   ("11", "reposo", [-1, 0]), ("12", "presenta"), ("12+75", "sorpresa"), ("13", "rie"),
                   ("14+2", "reposo", [-1, 0]), ("14+42", "sorpresa"), ("14+101", "levanta")),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: ¡un campanario brota del suelo justo donde estaba Topo!
        {"tipo": "iglesia", "desde": "1-30", "hasta": "2>-6", "x": 560, "y": S - 40, "esc": 1.0, "emerge": "1-20"},
        onom("1-30", "1+22", "¡BRRRUM!", 540, 470, 130, color="#C9A577", rot=-6),
        {"tipo": "efecto", "desde": "1-20", "hasta": "1+55", "efecto": "estrellas", "quien": "topo"},
        {"tipo": "efecto", "desde": "1+60", "hasta": "2", "efecto": "gota", "quien": "topo"},
        {"tipo": "sello", "desde": "2+17", "hasta": "2+110", "texto": "¡YA PASÓ!", "y": 360},
        {"tipo": "portal", "desde": "2+118", "hasta": "3+25", "x": 540, "y": 560, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # 3-11 · el pantano casi vacío, con la iglesia en medio del barro
        {"tipo": "iglesia", "desde": "3-10", "hasta": "13>-6", "x": 640, "y": S - 300, "esc": 0.85},
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+70", "texto": "PANTANO DE SAU", "sub": "CATALUÑA · 2023", "y": 250},
        # 4 · siglo XI… bajo el agua desde 1962 (el agua sube y la tapa)
        {"tipo": "cifra", "desde": "4+55", "hasta": "4+95", "texto": "SIGLO XI", "sub": "IGLESIA DE SANT ROMÀ", "y": 300, "size": 150},
        {"tipo": "agua", "desde": "4+97", "hasta": "5+4", "y_de": S - 200, "y_a": S - 1000, "dur": 22},
        {"tipo": "cifra", "desde": "4+112", "hasta": "5", "texto": "1962", "sub": "BAJO EL AGUA DESDE", "y": 300, "size": 200},
        # 6 · el pueblo alrededor; la presa; el agua lo cubre; los vecinos se van
        {"tipo": "casas", "desde": "6", "hasta": "7", "x": 640, "y": S - 280, "n": 7, "ancho": 1000, "esc": 0.9},
        {"tipo": "rotulo", "desde": "6+16", "hasta": "6+88", "texto": "LA PRESA · 1962", "y": 300, "size": 90},
        {"tipo": "agua", "desde": "6+42", "hasta": "7+20", "y_de": S - 200, "y_a": S - 780, "dur": 40},
        *[{"tipo": "vecino", "desde": "6+92", "hasta": "7", "x": 420 + 110 * k, "esc": 0.6,
           "movimientos": [{"t": f"6+{96 + 5 * k}", "x": 1300 + 110 * k}]} for k in range(4)],
        # 7-8 · «va a tope»… al revés: el embalse a menos del 7 %
        {"tipo": "agua", "desde": "7", "hasta": "7+40", "y_de": S - 780, "y_a": S - 200, "dur": 20},
        {"tipo": "sello", "desde": "8+29", "hasta": "8+57", "texto": "¡AL REVÉS!", "y": 420},
        {"tipo": "nivel", "desde": "8+58", "hasta": "9", "x": 540, "y": 470, "de": 100, "a": 6.67, "dur": 62,
         "texto": "< 7 %", "etiqueta": "SAU · ABRIL 2023"},
        # 10 · todo el mundo a verla: gente y un atasco en las carreteras
        *[{"tipo": "vecino", "desde": "10", "hasta": "11", "x": 1250 + 90 * k, "esc": 0.55, "pose": "camara" if k % 2 else "pie",
           "espejo": True, "movimientos": [{"t": f"10+{4 + 4 * k}", "x": 420 + 85 * k}]} for k in range(6)],
        *[{"tipo": "coche", "desde": f"10+{46 + 5 * k}", "hasta": "11", "x": 80 + 175 * k, "y": S - 560, "esc": 0.5, "color": c}
          for k, c in enumerate(["#E5484D", "#5B8DEF", "#F2C14E", "#3BB273", "#9B6BD6", "#F08A5D"])],
        onom("10+87", "11", "¡PIII, PIII!", 540, 600, 110, rot=-4),
        # 11 · «una iglesia en el barro»
        {"tipo": "pez", "desde": "11", "hasta": "12", "x": 600, "y": S - 330, "cada": 45},
        # 12 · vuelve a llover y en 2025 el agua la tapa otra vez
        {"tipo": "aguacero", "desde": "12+14", "hasta": "13+40", "n": 100, "oscuro": 0.22},
        onom("12+16", "12+46", "¡PLIC, PLOC!", 540, 520, 100, color="#BFE8FF", rot=4),
        {"tipo": "rotulo", "desde": "12+48", "hasta": "12+88", "texto": "2025", "y": 330, "size": 140},
        {"tipo": "agua", "desde": "12+75", "hasta": "13>-6", "y_de": S - 200, "y_a": S - 1000, "dur": 34},
        # 13 · ¡glub! el agua llega hasta las mascotas
        {"tipo": "agua", "desde": "13+20", "hasta": "13>-6", "y_de": 1960, "y_a": 1330, "dur": 16, "capa": "pantalla"},
        onom("13+31", "13>-6", "¡GLUB!", 560, 760, 130, color="#7EC8E8", rot=6),
        # 14 · vuelta al estudio: el campanario vuelve a asomar (bucle) · ¡cierra bien el grifo!
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+30", "x": 540, "y": 560, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "iglesia", "desde": "14+30", "x": 560, "y": S - 40, "esc": 1.0, "emerge": "14+42"},
        onom("14+42", "14+72", "¡BRRRUM!", 540, 470, 130, color="#C9A577", rot=-6),
        {"tipo": "grifo", "desde": "14+76", "x": 640, "y": 560, "esc": 0.9, "cierra": "14+101"},
        {"tipo": "sello", "desde": "14+104", "texto": "¡CIERRA EL GRIFO!", "y": 220, "size": 66},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
