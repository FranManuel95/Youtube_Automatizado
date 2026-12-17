"""Genera animacion/public/short-15/episodio.json (Short 15, el terremoto de Valdivia de 1960).

v2 (plantilla de retención, dic-2026): fotograma 0 lleno (grieta abierta bajo Topo + cartel «9,5»), Bit solo dice
«Bip. Ya pasó.» y el portal los absorbe al acabar; lugar y año en cartela al llegar; bucle abierto hacia el s 7.

Estructura (regla 10 de CLAUDE.md): gancho en el estudio (el suelo tiembla y se abre una grieta bajo Topo)
→ portal → Valdivia 1960 → portal → estudio (la grieta se reabre: bucle con el inicio).
Uso: python episodios/short-15-valdivia/generar_episodio.py animacion/public/short-15/episodio.json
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


def temblor(linea, de, a, cada=6, fuerza=0.55):
    """Sacudidas seguidas (terremoto): un golpe cada `cada` fotogramas entre linea+de y linea+a."""
    return [(f"{linea}+{k}", fuerza) for k in range(de, a, cada)]


S = 1555  # suelo
golpes = (
    [("1-4", 1.6)] + temblor(1, 4, 96, 6, 0.6) + [("1+46", 1.3)] + temblor(2, 0, 24, 7, 0.45)
    + [("2>", 0.9), ("3+36", 0.8), ("3+66", 0.7)]
    + [("4", 1.4)] + temblor(4, 4, 130, 6, 0.6) + [("4+72", 1.3)]
    + temblor(5, 0, 94, 6, 0.5)
    + [("6+10", 1.2), ("6+40", 1.0), ("7", 0.8), ("8+50", 1.2), ("8+90", 1.2), ("9+20", 1.5), ("9+40", 1.0),
       ("10", 0.8), ("11+5", 1.4), ("11+70", 0.9), ("11+120", 1.0)]
    + [("12+40", 1.6)] + temblor(12, 46, 100, 6, 0.6)
)

ep = {
    "titulo": "¿Y si la tierra tiembla tan fuerte que vibra el planeta entero? Ya pasó",
    "voz": "short-15/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 230, "aparece": "1-30", "movimientos": mov(("3-2", 170), ("5", 230), ("6", 170), ("12+2", 230),
                                                                  ("12+50", 300))},
        "topo": {"x": 540, "aparece": "1-30", "movimientos": mov(("1+20", 500), ("1+40", 580), ("1+60", 540),
                                                                ("3-2", 420), ("4+10", 360), ("4+30", 480), ("4+50", 360),
                                                                ("4+70", 480), ("4+95", 400), ("7+20", 700), ("10", 420),
                                                                ("12+2", 540), ("12+50", 610))},
        "bit": {"x": 850, "aparece": "1-30", "espejo": True, "movimientos": mov(("3-2", 880), ("12+2", 850), ("12+50", 920))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in golpes],
    "noche": [],
    "cola": 30,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-2", "tipo": "valdivia", "luz": "dia"},
        {"t": "12+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+46", 1.45, x=540, y=1350), plano("1+80", 1.0),
        plano("3-2", 1.0), plano("3+30", 1.8, quien="topo"), plano("3+66", 1.0),
        plano("4", 1.3, x=540, y=1150), plano("4+40", 1.7, quien="topo"), plano("4+72", 1.0), plano("4+100", 1.6, quien="topo"),
        plano("5", 1.95, quien="chispa"), plano("5+50", 1.0),
        plano("6", 1.0),
        plano("7", 1.8, quien="topo"), plano("7+30", 1.0), plano("8", 1.5, quien="bit"), plano("8+30", 1.0),
        plano("9", 1.0), plano("9+20", 1.35, x=820, y=900), plano("9+70", 1.0),
        plano("10", 1.95, quien="topo"),
        plano("11", 1.0),
        plano("12+2", 1.0), plano("12+40", 1.3, x=540, y=1350), plano("12+70", 1.0),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "tension", 0.8), ("1+80", "misterio", 0.45), ("3-2", "aventura", 0.5), ("3+30", "comedia", 0.45),
                ("4", "tension", 0.7), ("5", "tension", 0.6), ("6", "epica", 0.6), ("7", "comedia", 0.5),
                ("8", "aventura", 0.6), ("9", "tension", 0.65), ("10", "comedia", 0.4), ("11", "aventura", 0.55),
                ("11+120", "epica", 0.7), ("12+2", "comedia", 0.5), ("12+40", "epica", 0.85)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+30", "senala", [1, 0.4]), ("2", "reposo", [1, 0]), ("3", "reposo", [1, 0]),
                      ("4", "sorpresa"), ("5", "sorpresa"), ("5+40", "salta"), ("6", "reposo", [1, -0.3]), ("7", "rie"),
                      ("8+50", "sorpresa"), ("9", "senala", [1, -0.5]), ("10", "reposo", [1, 0]), ("11+70", "piensa"),
                      ("12+2", "presenta"), ("12+40", "sorpresa"), ("12+50", "corre"), ("12+75", "senala", [1, -0.4])),
        "topo": acc(("1-30", "golpeado"), ("1+40", "sorpresa"), ("1+70", "golpeado"), ("2", "reposo", [1, 0]),
                    ("3", "rie"), ("3+60", "orgulloso"), ("4", "golpeado"), ("4+50", "golpeado"), ("4+95", "triste"),
                    ("5", "sorpresa"), ("6", "reposo", [1, 0]), ("7", "orgulloso"), ("7+20", "corre"), ("8", "reposo", [-1, 0]),
                    ("8+50", "golpeado"), ("9", "reposo", [1, 0]), ("9+20", "sorpresa"), ("10", "triste"),
                    ("11", "reposo", [1, 0]), ("11+120", "salta"), ("12+2", "reposo", [1, 0]), ("12+40", "golpeado"),
                    ("12+50", "corre"), ("12+75", "sorpresa")),
        "bit": acc(("1-30", "sorpresa"), ("1+60", "piensa"), ("2", "presenta"), ("2+10", "senala", [-1, -0.3]),
                   ("3", "reposo", [-1, 0]), ("4", "presenta"), ("4+72", "levanta"), ("5", "sorpresa"), ("6", "presenta"),
                   ("7", "reposo", [-1, 0]), ("8", "presenta"), ("8+90", "senala", [-1, -0.3]), ("9", "senala", [-1, -0.5]),
                   ("10", "reposo", [-1, 0]), ("11", "presenta"), ("11+120", "levanta"), ("12+2", "reposo", [-1, 0]),
                   ("12+40", "sorpresa"), ("12+50", "corre"), ("12+75", "senala", [-1, -0.4])),
    },
    "elementos": [
        # 1-2 · gancho en el estudio: el suelo tiembla y se abre una grieta justo bajo Topo
        # fotograma 0 lleno: la grieta ya está abierta bajo Topo y el cartel plantea la pregunta
        {"tipo": "grieta", "desde": "1-30", "hasta": "2>", "x": 540, "y": S + 40, "ancho": 900, "abre": "1-30"},
        {"tipo": "cifra", "desde": "1-30", "hasta": "1+44", "texto": "9,5", "sub": "¿TEMBLÓ EL PLANETA?", "y": 330, "size": 230},
        onom("1+46", "1+84", "¡BRRRUM!", 540, 520, 140, color="#C9A577", rot=-6),
        # «Bip. Ya pasó.» y el portal se los traga en cuanto acaba
        {"tipo": "sello", "desde": "2", "hasta": "3-2", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+2", "hasta": "3+8", "x": 540, "y": 640, "r": 220, "absorbe": "2>", "escupe": "3-2"},
        # 3 · Valdivia, 1960: Topo, tan tranquilo, agarrado a una farola
        {"tipo": "farola", "desde": "3-2", "hasta": "12-6", "x": 300, "y": S, "esc": 1.0, "balancea": "4", "para": "5+80"},
        {"tipo": "cartela", "desde": "3+6", "hasta": "3+64", "texto": "VALDIVIA", "sub": "CHILE · 1960", "y": 250},
        # bucle abierto (sin voz): adelanta lo más loco del final
        {"tipo": "rotulo", "desde": "3+66", "hasta": "4+6", "texto": "ESPERA… LLEGÓ HASTA JAPÓN", "y": 300, "size": 72,
         "fondo": "#FFE75A"},
        # 4 · ¡error! 9,5: la farola se mece como un metrónomo y el sismógrafo se sale del papel
        {"tipo": "sismografo", "desde": "4+8", "hasta": "4+70", "y": 520, "fuerte": "4+18"},
        {"tipo": "cifra", "desde": "4+72", "hasta": "5", "texto": "9,5", "sub": "RÉCORD MUNDIAL", "y": 320, "size": 230},
        # 5 · no paraba: minutos y minutos
        {"tipo": "reloj", "desde": "5+20", "hasta": "6", "texto": "¡MINUTOS!", "minutos": 10, "y": 430},
        {"tipo": "particulas", "clase": "polvo", "desde": "5", "hasta": "6", "x": 540, "y": S - 40, "ancho": 900, "n": 18},
        # 6 · la Tierra vibró como una campana
        {"tipo": "planeta", "desde": "6", "hasta": "7", "y": 470},
        # 7-8 · Topo se escapa a Japón… y el tsunami le adelanta
        onom("7+20", "7+40", "¡ZAS!", 760, 760, 110, rot=6),
        {"tipo": "mapa_pacifico", "desde": "7+30", "hasta": "9", "y": 470, "ola": "8+5", "dur": 100,
         "hawai": "8+50", "japon": "8+93"},
        {"tipo": "sello", "desde": "8+100", "hasta": "9", "texto": "¡EMPAPADO!", "y": 1150, "size": 70},
        # 9 · dos días después, un volcán
        {"tipo": "volcan", "desde": "9", "hasta": "11", "x": 820, "y": S - 470, "esc": 0.55,
         "fases": [{"t": "9", "fase": 2}, {"t": "9+18", "fase": 3, "dur": 18}]},
        onom("9+20", "9+50", "¡BUUUM!", 760, 520, 120, color="#FF8A3D", rot=5),
        {"tipo": "rotulo", "desde": "9+40", "hasta": "10", "texto": "DOS DÍAS DESPUÉS", "y": 300, "size": 84},
        # 10 · ceniza sobre Topo
        {"tipo": "particulas", "clase": "ceniza", "desde": "9+30", "hasta": "11", "x": 540, "y": 300, "ancho": 1000, "n": 30},
        # 11 · el lago taponado y los obreros con pala
        {"tipo": "derrumbe", "desde": "11", "hasta": "12-6", "y": 470, "cae": "11+5", "cava": "11+70", "vacia": "11+120"},
        {"tipo": "cifra", "desde": "11+130", "hasta": "12-6", "texto": "CIENTOS", "sub": "DE OBREROS A PALA", "y": 1330, "size": 150},
        # 12 · vuelta al estudio: la grieta se reabre (bucle) · ¡corre!
        {"tipo": "portal", "desde": "11>-12", "hasta": "12+30", "x": 540, "y": 560, "r": 220, "absorbe": "11>-6", "escupe": "12+2"},
        {"tipo": "grieta", "desde": "12+30", "x": 540, "y": S + 40, "ancho": 900, "abre": "12+40"},
        onom("12+40", "12+70", "¡BRRRUM!", 540, 560, 140, color="#C9A577", rot=-6),
        {"tipo": "sello", "desde": "12+48", "texto": "¡CORRE!", "y": 560},
        {"tipo": "rotulo", "desde": "12+62", "texto": "¿La próxima? Síguenos", "y": 300, "size": 76, "fondo": "#FFE75A"},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
