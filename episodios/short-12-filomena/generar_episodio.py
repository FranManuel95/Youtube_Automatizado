"""Genera animacion/public/short-12/episodio.json (Short 12, la nevada de Filomena, Madrid, enero de 2021).

v2 (dic-2026, plantilla de retención + gags + biblioteca): fotograma 0 lleno (nieva en el estudio, alud encima,
Topo hundido hasta el cuello, cifra «50 cm · ¿EN TU CALLE?»); «Bip. Ya pasó.» y portal; cartela «MADRID · ENERO DE
2021»; bucle abierto «ESPERA… ¡Y LUEGO, HIELO!»; Topo conduce un coche de la biblioteca hasta quedar atrapado;
la helada congela a Bit; Topo resbala y queda hecho una tortita. Guion recortado (quitar_frase.py 5 9 10:
«¡Medio metro! ¿Como en la montaña?», «¿Y la gente qué hizo?» y el esquí por la Gran Vía) → 43,2 s de voz.
Estructura (regla 10): gancho en el estudio → portal → ciudad nevada → portal → estudio (vuelve el alud).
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


def gag(g, quien, desde, hasta=None, propio=False, **kw):
    d = {"tipo": "gag", "gag": g, "quien": quien, "desde": desde, **kw}
    if hasta:
        d["hasta"] = hasta
    if propio:
        d["propio"] = True
    return d


ep = {
    "titulo": "¿Y si tu ciudad amanece enterrada en nieve? Ya pasó",
    "voz": "short-12/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30",
                   "movimientos": mov(("3-2", 220), ("6", 200), ("9", 260), ("11+16", 540))},
        "topo": {"x": 260, "aparece": "1-30",
                 "movimientos": mov(("3-2", 540), ("6", 560), ("8", 540))
                 + [{"t": "10", "x": 760, "accion": "resbala", "dur": 26}] + mov(("11+16", 260))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-2", 860), ("4", 760), ("6", 960), ("8", 860), ("10", 980), ("11+16", 840))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-30", 1.4), ("1+40", 0.9), ("1+80", 1.0), ("2", 0.9), ("2>", 0.9), ("3+28", 0.8), ("3+50", 1.0), ("4", 0.9),
        ("4+21", 1.0), ("4+60", 1.3), ("5", 0.9), ("5+40", 1.1), ("5+93", 1.0), ("6+5", 1.0), ("6+40", 0.9),
        ("7", 1.0), ("7+40", 1.4), ("7+90", 0.9), ("7+124", 1.1), ("8", 0.9), ("8+74", 1.0), ("9", 1.2),
        ("9+43", 0.9), ("9+70", 1.4), ("9+115", 0.9), ("9+150", 1.0), ("10+14", 1.0), ("10+30", 1.5), ("11+16", 1.0),
        ("11+38", 0.9), ("11+61", 1.0), ("11+96", 1.0), ("11+108", 1.5)]],
    "noche": [],
    "cola": 30,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-2", "tipo": "ciudad", "luz": "dia", "nieve": True},
        {"t": "11+16", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+40", 1.7, quien="topo"), plano("1+80", 1.0),
        plano("2", 1.7, quien="bit"),
        plano("3-2", 1.0), plano("3+28", 1.8, quien="topo"), plano("3+100", 1.0),
        plano("4", 1.6, quien="bit"), plano("4+60", 1.0),
        plano("5", 1.6, quien="bit"), plano("5+40", 1.0),
        plano("6", 1.0), plano("6+40", 1.5, quien="topo"),
        plano("7", 1.0), plano("7+40", 1.6, x=560, y=1150), plano("7+90", 1.0),
        plano("8", 1.8, quien="topo"), plano("8+74", 1.0),
        plano("9", 1.6, quien="bit"), plano("9+43", 1.0), plano("9+70", 1.6, quien="bit"), plano("9+115", 1.0),
        plano("10", 1.0), plano("10+30", 1.6, quien="topo"),
        plano("11+16", 1.0), plano("11+38", 1.5, quien="chispa"), plano("11+61", 1.0), plano("11+80", 1.4, quien="topo"), plano("11+96", 1.0, latigo=True),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "misterio", 0.6), ("2", "comedia", 0.5), ("3-2", "aventura", 0.5), ("4+60", "epica", 0.7),
                ("5", "misterio", 0.5), ("6", "comedia", 0.5), ("7+40", "tension", 0.6), ("8", "comedia", 0.45),
                ("9", "tension", 0.6), ("10", "comedia", 0.5), ("11+16", "comedia", 0.5), ("11+108", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+50", "rie"), ("2", "sorpresa"), ("3", "reposo", [1, 0]),
                      ("3+28", "rie"), ("4", "reposo", [1, 0]), ("4+60", "sorpresa"), ("5", "piensa"),
                      ("6", "reposo", [1, 0]), ("7+40", "sorpresa"), ("8", "reposo", [1, 0]), ("8+74", "cruza"),
                      ("9", "reposo", [1, 0]), ("9+70", "sorpresa"), ("10", "reposo", [1, 0]), ("10+30", "facepalm"),
                      ("11+16", "presenta"), ("11+61", "celebra"), ("11+96", "senala", [1, 0.2]), ("11+108", "sorpresa")),
        "topo": acc(("1-30", "sorpresa"), ("2", "reposo", [1, 0]), ("3", "rie"), ("3+60", "orgulloso"),
                    ("4", "reposo", [1, 0]), ("4+60", "sorpresa"), ("5", "reposo", [1, 0]), ("6", "orgulloso"),
                    ("7", "reposo", [1, 0]), ("7+90", "llora"), ("8", "orgulloso"), ("8+74", "explica"),
                    ("9", "reposo", [1, 0]), ("9+43", "sorpresa"), ("10", "sorpresa"), ("11+16", "reposo", [1, 0]),
                    ("11+108", "sorpresa")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "piensa"), ("2", "presenta"), ("3", "reposo", [-1, 0]), ("4", "presenta"),
                   ("4+60", "levanta"), ("5", "presenta"), ("6", "reposo", [-1, 0]), ("7", "presenta"),
                   ("7+124", "senala", [-1, -0.3]), ("8", "reposo", [-1, 0]), ("9", "presenta"), ("10", "reposo", [-1, 0]),
                   ("11+16", "reposo", [-1, 0]), ("11+108", "sorpresa")),
    },
    "elementos": [
        # 1-2 · fotograma 0 lleno: nieva en el estudio, alud encima y Topo hundido hasta el cuello
        {"tipo": "nevada", "desde": "1-30", "hasta": "2>-6", "n": 80},
        {"tipo": "avalancha", "desde": "1-30", "hasta": "2>-6", "alto": 130, "dur": 10},
        {"tipo": "cifra", "desde": "1-30", "hasta": "1+70", "texto": "50 cm", "sub": "¿EN TU CALLE?", "y": 330, "size": 220,
         "delante": True},
        gag("hundido", "topo", "1-30", "1+60", propio=True),
        onom("1-30", "1+20", "¡PLOF!", 760, 760, 130, color="#FFFFFF", rot=-6),
        gag("erizada", "chispa", "1+70", "2+10"),
        {"tipo": "sello", "desde": "2", "hasta": "3-2", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+2", "hasta": "3+8", "x": 540, "y": 640, "r": 220, "absorbe": "2>", "escupe": "3-2"},
        # 3 · Madrid, enero de 2021 · bucle abierto
        {"tipo": "nevada", "desde": "3-2", "hasta": "11", "n": 60},
        {"tipo": "cartela", "desde": "3+2", "hasta": "3+48", "texto": "MADRID", "sub": "ENERO DE 2021", "y": 250},
        {"tipo": "rotulo", "desde": "3+50", "hasta": "4", "texto": "ESPERA… ¡Y LUEGO, HIELO!", "y": 300, "size": 72,
         "fondo": "#FFE75A"},
        # 4 · Filomena: hasta 50 cm en la capital
        {"tipo": "rotulo", "desde": "4+21", "hasta": "4+58", "texto": "BORRASCA FILOMENA", "y": 330, "size": 90},
        {"tipo": "cifra", "desde": "4+60", "hasta": "5", "texto": "50 cm", "sub": "HASTA MEDIO METRO EN LA CAPITAL", "y": 330, "size": 220},
        {"tipo": "muneco_nieve", "desde": "4", "hasta": "6", "x": 990, "esc": 0.8, "cae": "5+93"},
        # 5 · la mayor nevada en más de cien años (muy probablemente, AEMET)
        {"tipo": "dato", "desde": "5+30", "hasta": "6", "valor": "+100 AÑOS", "etiqueta": "PROBABLE RÉCORD · AEMET", "y": 330},
        # 6-7 · Topo va al trabajo en coche… y se queda atrapado; Barajas cierra
        {"tipo": "prop", "prop": "coche", "x": -260, "esc": 1.1, "desde": "6+2", "hasta": "7+40",
         "lleva": [{"quien": "topo", "dx": 60}], "movimientos": [{"t": "6+4", "x": 560, "dur": 40}]},
        {"tipo": "fx", "fx": "salpicadura", "x": 560, "color": "#FFFFFF", "desde": "7+40", "hasta": "7+60"},
        {"tipo": "coche", "desde": "7+40", "hasta": "8", "x": 760, "esc": 0.8, "color": "#E5484D", "enterrado": True},
        gag("hundido", "topo", "7+42", "7+90", propio=True),
        onom("7+40", "7+70", "¡ATASCADO!", 540, 520, 100, color="#FFFFFF", rot=-4),
        {"tipo": "cartel", "desde": "7+124", "hasta": "8", "texto": "BARAJAS CERRADO", "x": 540, "y": 620, "rot": -3},
        # 9 · la helada: −12 °C en Getafe; Bit se congela; hielo durante días
        gag("error404", "bit", "9", "9+40"),
        {"tipo": "termometro", "desde": "9+43", "hasta": "9+115", "x": 540, "y": 520, "de": 0.7, "a": 0.08, "dur": 40, "etiqueta": "−12 °C · GETAFE"},
        gag("congelado", "bit", "9+70", "9+140", propio=True),
        {"tipo": "rotulo", "desde": "9+150", "hasta": "10", "texto": "HIELO DURANTE DÍAS", "y": 330, "size": 90},
        {"tipo": "interaccion", "clase": "abrazo", "quien": "chispa", "con": "topo", "desde": "9+150", "hasta": "10"},
        # 10 · ¡que me resbalo!: Topo patina… y tortita
        onom("10+4", "10+28", "¡UAAAH!", 700, 700, 120, color="#BFE8FF", rot=8),
        gag("tortita", "topo", "10+30", "11+4"),
        onom("10+30", "10+52", "¡PLAF!", 600, 1300, 110, color="#FFFFFF", rot=-6),
        # 11 · vuelta al estudio: esquís sí, coche no… y otro alud (bucle con el inicio)
        {"tipo": "portal", "desde": "10>-6", "hasta": "11+40", "x": 540, "y": 620, "r": 220, "absorbe": "11+4", "escupe": "11+16"},
        {"tipo": "nevada", "desde": "11+16", "n": 60},
        {"tipo": "prop", "prop": "coche", "x": 880, "esc": 0.8, "desde": "11+96", "hasta": "11+110"},
        {"tipo": "avalancha", "desde": "11+108", "alto": 200, "dur": 12},
        onom("11+110", None, "¡PLOF!", 540, 560, 150, color="#FFFFFF", rot=-6),
        {"tipo": "rotulo", "desde": "11+112", "texto": "¿La próxima? Síguenos", "y": 140, "size": 64, "fondo": "#FFE75A"},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
