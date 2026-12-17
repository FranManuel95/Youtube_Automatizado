"""Genera animacion/public/short-14/episodio.json (Short 14, la iglesia de Sant Romà en el pantano de Sau, 2023).

v2 (dic-2026, plantilla de retención + gags + biblioteca): fotograma 0 lleno (un campanario brota del suelo del
estudio bajo Topo, que queda mareado; cifra «< 7 % · ¿Y SALE UNA IGLESIA?»); «Bip. Ya pasó.» y portal; cartela
«PANTANO DE SAU · CATALUÑA, 2023»; bucle abierto «ESPERA… ¡Y DESAPARECE!»; Chispa se va con su caja como los
vecinos; Topo anda por el barro y se hunde; vuelve a llover y Chispa se sube a hombros de Bit; Topo se esconde
en el casco. Guion recortado (quitar_frase.py 5 9 10: «¿Y cómo acaba una iglesia…?», «¿Y la gente qué hizo?» y el
atasco) → 42,2 s de voz.
Estructura (regla 10): gancho en el estudio → portal → pantano → portal → estudio (vuelve a brotar el campanario).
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


def gag(g, quien, desde, hasta=None, propio=False, **kw):
    d = {"tipo": "gag", "gag": g, "quien": quien, "desde": desde, **kw}
    if hasta:
        d["hasta"] = hasta
    if propio:
        d["propio"] = True
    return d


ep = {
    "titulo": "¿Y si se seca el pantano y sale una iglesia? Ya pasó",
    "voz": "short-14/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 170, "aparece": "1-30",
                   "movimientos": mov(("3-2", 150))
                   + [{"t": "5+94", "x": -160, "accion": "anda", "dur": 40}] + mov(("6", 150), ("11+8", 170))},
        "topo": {"x": 540, "aparece": "1-30",
                 "movimientos": mov(("1-20", 360), ("3-2", 330))
                 + [{"t": "8+30", "x": 470, "accion": "anda", "dur": 30}] + mov(("9", 330), ("11+8", 360), ("11+30", 300))},
        "bit": {"x": 920, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-2", 940), ("10", 300), ("11+8", 920))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-30", 1.4), ("1+40", 0.9), ("1+80", 1.0), ("2", 0.9), ("2>", 0.9), ("3+26", 0.9), ("3+44", 1.0), ("4", 0.9),
        ("4+62", 1.1), ("4+88", 1.0), ("4+110", 1.2), ("5", 0.9), ("5+40", 1.1), ("5+94", 1.0), ("6", 0.9), ("6+41", 1.0),
        ("7", 0.9), ("7+26", 1.3), ("7+52", 1.0), ("8", 0.9), ("8+60", 1.4), ("9", 0.9), ("9+16", 1.1), ("9+48", 1.2),
        ("9+80", 1.0), ("10", 0.9), ("10+20", 1.1), ("10+40", 1.4), ("10+70", 1.0), ("11+8", 1.0), ("11+30", 1.4),
        ("11+76", 1.0), ("11+105", 1.5)]],
    "noche": [],
    "cola": 30,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-2", "tipo": "pantano", "luz": "dia"},
        {"t": "11+8", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+40", 1.6, quien="topo"), plano("1+80", 1.0),
        plano("2", 1.7, quien="bit"),
        plano("3-2", 1.0), plano("3+26", 1.8, quien="topo"), plano("3+80", 1.0),
        plano("4", 1.0), plano("4+62", 1.3, x=640, y=1100), plano("4+88", 1.0),
        plano("5", 1.6, quien="bit"), plano("5+40", 1.0), plano("5+68", 1.4, x=640, y=1100), plano("5+94", 1.0),
        plano("6", 1.8, quien="topo"), plano("6+41", 1.0),
        plano("7", 1.6, quien="bit"), plano("7+26", 1.0), plano("7+52", 1.3, x=540, y=700), plano("7+96", 1.0), plano("7+128", 1.6, quien="bit"),
        plano("8", 1.8, quien="topo"), plano("8+30", 1.0), plano("8+60", 1.6, quien="topo"),
        plano("9", 1.0), plano("9+20", 1.5, quien="chispa"), plano("9+48", 1.0), plano("9+80", 1.4, x=640, y=1000),
        plano("10", 1.0), plano("10+40", 1.6, quien="topo"), plano("10+66", 1.0), plano("10+84", 1.5, quien="bit"),
        plano("11+8", 1.0), plano("11+30", 1.4, x=620, y=1200, latigo=True), plano("11+54", 1.0), plano("11+76", 1.4, x=640, y=700), plano("11+105", 1.0, latigo=True),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "misterio", 0.6), ("2", "comedia", 0.5), ("3-2", "misterio", 0.5), ("4+62", "epica", 0.65),
                ("5", "misterio", 0.5), ("6", "comedia", 0.5), ("7+26", "tension", 0.6), ("8", "comedia", 0.45),
                ("9", "tension", 0.6), ("10", "comedia", 0.5), ("11+8", "comedia", 0.5), ("11+105", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+60", "rie"), ("2", "sorpresa"), ("3", "reposo", [1, 0]), ("3+26", "rie"),
                      ("4", "reposo", [1, 0]), ("4+62", "sorpresa"), ("5", "llora"), ("5+94", "carga"), ("6", "reposo", [1, 0]),
                      ("7+26", "sorpresa"), ("8", "reposo", [1, 0]), ("8+60", "facepalm"), ("9", "reposo", [1, 0]),
                      ("11+8", "presenta"), ("11+30", "sorpresa"), ("11+76", "senala", [1, -0.3])),
        "topo": acc(("1-30", "sorpresa"), ("2", "reposo", [1, 0]), ("3", "rie"), ("3+60", "orgulloso"),
                    ("4", "reposo", [1, 0]), ("4+62", "sorpresa"), ("5", "reposo", [1, 0]), ("6", "orgulloso"),
                    ("7", "reposo", [1, 0]), ("7+26", "encoge"), ("8", "orgulloso"), ("9", "reposo", [1, 0]),
                    ("9+16", "sorpresa"), ("10", "asustado"), ("11+8", "reposo", [1, 0]), ("11+30", "sorpresa")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "piensa"), ("2", "presenta"), ("3", "reposo", [-1, 0]), ("4", "presenta"),
                   ("4+62", "senala", [-1, -0.4]), ("5", "presenta"), ("6", "reposo", [-1, 0]), ("7", "presenta"),
                   ("7+52", "senala", [-1, -0.3]), ("8", "reposo", [-1, 0]), ("9", "presenta"), ("10", "sorpresa"),
                   ("11+8", "reposo", [-1, 0]), ("11+105", "celebra")),
    },
    "elementos": [
        # 1-2 · fotograma 0 lleno: un campanario brota del suelo del estudio justo donde estaba Topo
        {"tipo": "iglesia", "desde": "1-30", "hasta": "2>", "x": 620, "y": S - 40, "esc": 1.0, "emerge": "1-30"},
        {"tipo": "cifra", "desde": "1-30", "hasta": "1+70", "texto": "< 7 %", "sub": "¿Y SALE UNA IGLESIA?", "y": 330, "size": 200,
         "delante": True},
        onom("1-30", "1+22", "¡BRRRUM!", 560, 1000, 100, color="#C9A577", rot=-6),
        gag("mareo", "topo", "1-20", "1+60"),
        {"tipo": "sello", "desde": "2", "hasta": "3-2", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+2", "hasta": "3+8", "x": 540, "y": 560, "r": 220, "absorbe": "2>", "escupe": "3-2"},
        # 3-10 · el pantano casi vacío, con la iglesia en medio del barro · bucle abierto
        {"tipo": "iglesia", "desde": "3-2", "hasta": "10>", "x": 640, "y": S - 300, "esc": 0.85},
        {"tipo": "cartela", "desde": "3+2", "hasta": "3+40", "texto": "PANTANO DE SAU", "sub": "CATALUÑA · 2023", "y": 250},
        {"tipo": "rotulo", "desde": "3+44", "hasta": "4", "texto": "ESPERA… ¡Y DESAPARECE!", "y": 300, "size": 72, "fondo": "#FFE75A"},
        # 4 · Sant Romà, siglo XI… bajo el agua desde 1962
        {"tipo": "mapa_pin", "desde": "4", "hasta": "4+58", "lugar": "SANT ROMÀ DE SAU", "sub": "CATALUÑA", "px": 0.62, "py": 0.35, "y": 420},
        {"tipo": "cifra", "desde": "4+62", "hasta": "4+86", "texto": "SIGLO XI", "sub": "IGLESIA DE SANT ROMÀ", "y": 300, "size": 150},
        {"tipo": "agua", "desde": "4+88", "hasta": "5+4", "y_de": S - 200, "y_a": S - 1000, "dur": 22},
        {"tipo": "cifra", "desde": "4+104", "hasta": "5", "texto": "1962", "sub": "BAJO EL AGUA DESDE", "y": 300, "size": 200},
        # 5 · la presa: el agua cubre el pueblo y los vecinos se van (Chispa también, con su caja)
        {"tipo": "casas", "desde": "5", "hasta": "6", "x": 640, "y": S - 280, "n": 7, "ancho": 1000, "esc": 0.9},
        {"tipo": "rotulo", "desde": "5+16", "hasta": "5+60", "texto": "LA PRESA", "y": 300, "size": 100},
        {"tipo": "agua", "desde": "5+40", "hasta": "6+20", "y_de": S - 200, "y_a": S - 780, "dur": 40},
        *[{"tipo": "vecino", "desde": "5+92", "hasta": "6", "x": 420 + 110 * k, "esc": 0.6,
           "movimientos": [{"t": f"5+{96 + 5 * k}", "x": 1300 + 110 * k}]} for k in range(4)],
        # 6-7 · «va a tope»… al revés: el embalse a menos del 7 %
        {"tipo": "agua", "desde": "6", "hasta": "6+40", "y_de": S - 780, "y_a": S - 200, "dur": 20},
        {"tipo": "sello", "desde": "7+26", "hasta": "7+50", "texto": "¡AL REVÉS!", "y": 420},
        {"tipo": "nivel", "desde": "7+52", "hasta": "8", "x": 540, "y": 470, "de": 100, "a": 6.67, "dur": 62,
         "texto": "< 7 %", "etiqueta": "SAU · ABRIL 2023"},
        # 8 · «una iglesia en el barro»: Topo anda por el barro… y se hunde
        {"tipo": "pez", "desde": "8", "hasta": "9", "x": 760, "y": S - 330, "cada": 45},
        gag("hundido", "topo", "8+60", "8>", propio=True),
        onom("8+60", "8+84", "¡CHOF!", 620, 1250, 110, color="#8B6B4A", rot=6),
        # 9 · vuelve a llover y en 2025 el agua la tapa otra vez
        {"tipo": "aguacero", "desde": "9+14", "hasta": "10+40", "n": 100, "oscuro": 0.22},
        onom("9+16", "9+44", "¡PLIC, PLOC!", 540, 620, 100, color="#BFE8FF", rot=4),
        gag("erizada", "chispa", "9+20", "9+60"),
        {"tipo": "dato", "desde": "9+48", "hasta": "9+100", "valor": "2025", "etiqueta": "EL AGUA LA TAPA OTRA VEZ", "y": 330},
        {"tipo": "agua", "desde": "9+75", "hasta": "10>", "y_de": S - 200, "y_a": S - 1000, "dur": 34},
        # 10 · ¡glub!: Chispa a hombros de Bit y Topo se esconde en el casco
        {"tipo": "agua", "desde": "10+20", "hasta": "10+80", "y_de": 1960, "y_a": 1330, "dur": 16, "capa": "pantalla"},
        {"tipo": "fx", "fx": "salpicadura", "x": 540, "y": 1300, "desde": "10+80", "hasta": "10+100"},
        {"tipo": "interaccion", "clase": "hombros", "quien": "chispa", "con": "bit", "desde": "10+16", "hasta": "10>"},
        onom("10+31", "10+60", "¡GLUB!", 560, 640, 130, color="#7EC8E8", rot=6),
        gag("escondido", "topo", "10+44", "10>", propio=True),
        # 11 · vuelta al estudio: el campanario vuelve a brotar (bucle) · ¡cierra bien el grifo!
        {"tipo": "transicion", "clase": "iris", "desde": "10>-10", "hasta": "11+8", "color": "#FFD23F"},
        {"tipo": "portal", "desde": "10>-8", "hasta": "11+30", "x": 540, "y": 560, "r": 220, "absorbe": "10>", "escupe": "11+8"},
        {"tipo": "iglesia", "desde": "11+28", "x": 620, "y": S - 40, "esc": 1.0, "emerge": "11+30"},
        onom("11+30", "11+60", "¡BRRRUM!", 560, 860, 120, color="#C9A577", rot=-6),
        {"tipo": "grifo", "desde": "11+70", "x": 640, "y": 560, "esc": 0.9, "cierra": "11+105"},
        {"tipo": "sello", "desde": "11+108", "texto": "¡CIERRA EL GRIFO!", "y": 130, "size": 66},
        {"tipo": "rotulo", "desde": "11+114", "texto": "¿La próxima? Síguenos", "y": 250, "size": 56, "fondo": "#FFE75A"},
    ],
}

for a in ep["acciones"]["chispa"]:
    if a["accion"] == "carga":
        a["objeto"] = "caja"  # se va del pueblo con su caja, como los vecinos

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
