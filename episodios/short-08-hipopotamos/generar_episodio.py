"""Genera animacion/public/short-08/episodio.json (Short 08, hipopótamos de Colombia).

v2 (dic-2026, plantilla de retención + biblioteca de gags): fotograma 0 lleno (el hipopótamo ya está atacando en el
estudio, Topo se esconde en su casco y la cifra «3 TONELADAS · ¿EN TU RÍO?» en pantalla); Bit solo dice «Bip. Ya
pasó.» y el portal se los traga; «COLOMBIA · AÑOS 80» en cartela; bucle abierto «ESPERA… HOY SON 260» hacia el s 6;
el hipopótamo se traga el salacot de Topo (recurso `vuela`) y el «sofá con patas» se le sienta encima (tortita).
Guion recortado (quitar_frase.py 11 12: hierba/manatí y la pregunta de Chispa) → 44 s de voz.
Estructura (regla 10): estudio → portal → río → portal → estudio (bucle: vuelve el hipopótamo).
Uso: python episodios/short-08-hipopotamos/generar_episodio.py animacion/public/short-08/episodio.json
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
    "titulo": "¿Y si asoma un hipopótamo en tu río? Ya pasó",
    "voz": "short-08/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {
            "x": 264, "aparece": "1-30",
            "movimientos": [{"t": "1-30", "x": 1350, "accion": "corre", "dur": 68}, {"t": "1+20", "x": 1220, "dur": 1},
                            {"t": "1+21", "x": 420, "accion": "corre", "dur": 76}] + mov(("3-2", 220), ("4", 160), ("6", 220), ("8", 140), ("10", 230), ("12", 220),
                               ("13+2", 760), ("13+96", 860)),
            "trajes": [{"t": "3-2", "traje": "paja"}, {"t": "13+2", "traje": "ninguno"}],
        },
        "topo": {
            "x": 24, "aparece": "1-30",
            "movimientos": [{"t": "1-30", "x": 1350, "accion": "corre", "dur": 83}, {"t": "1+20", "x": 1330, "dur": 1},
                            {"t": "1+22", "x": 640, "accion": "corre", "dur": 80}] + mov(("3-2", 540), ("4", 340), ("6", 540), ("8", 520), ("10", 560),
                               ("12", 540), ("13+2", 480), ("13+96", 620)),
            "trajes": [{"t": "3-2", "traje": "salacot"}, {"t": "9+162", "traje": "ninguno"}],
        },
        "bit": {
            "x": 484, "aparece": "1-30", "espejo": False,
            "espejos": [{"t": "1+104", "espejo": False}, {"t": "3-2", "espejo": True}, {"t": "8", "espejo": False}, {"t": "10", "espejo": True}],
            "movimientos": [{"t": "1-30", "x": 1350, "accion": "corre", "dur": 54}, {"t": "1+20", "x": 1140, "dur": 1},
                            {"t": "1+21", "x": 200, "accion": "corre", "dur": 74}] + mov(("3-2", 860), ("4", 950), ("6", 860), ("8", 300), ("10", 900), ("12", 860), ("13+2", 950)),
        },
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-5", 1.4), ("1+30", 0.9), ("1+66", 1.2), ("1+88", 1.5), ("2>", 0.9), ("3+64", 1.1), ("3+100", 1.3),
        ("4+50", 1.1), ("5+10", 1.2), ("6+60", 0.9), ("7+92", 1.4), ("8+40", 0.8), ("9+28", 1.2), ("9+108", 1.2),
        ("9+160", 1.5), ("10+42", 1.7), ("12+66", 1.0), ("12+124", 1.2), ("13+94", 1.6)]],
    "noche": [],
    "cola": 30,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-2", "tipo": "rio", "luz": "dia"},
        {"t": "10", "tipo": "rio", "luz": "dia", "viaje": 380},
        {"t": "10+30", "tipo": "rio", "luz": "dia"},
        {"t": "12", "tipo": "rio", "luz": "atardecer"},
        {"t": "13+2", "tipo": "estudio"},
    ],
    "planos": [
        # 1 · fotograma 0: el hipopótamo ya está mordiendo en el estudio
        plano("1-30", 1.0),
        plano("1+10", 1.4, quien="topo"),
        plano("1+20", 1.0, latigo=True),
        plano("1+70", 1.35, x=520, y=1200),
        plano("1+100", 1.0),
        # 2 · «Bip. Ya pasó.»
        plano("2", 1.6, quien="bit"),
        # 3 · Topo no lo ve venir
        plano("3-2", 1.0),
        plano("3+16", 1.6, quien="topo"),
        plano("3+62", 1.25, x=620, y=1220),
        # 4 · hacienda
        plano("4+10", 1.0),
        plano("4+50", 1.35, x=640, y=1100),
        plano("4+90", 1.6, quien="bit"),
        # 5 · se escapan
        plano("5", 1.0),
        # 6-7 · la manada
        plano("6", 1.6, quien="topo"),
        plano("6+60", 1.0),
        plano("7", 1.6, quien="bit"),
        plano("7+40", 1.0),
        plano("7+96", 1.8, quien="topo"),
        # 8 · selfie
        plano("8+10", 1.35, x=760, y=1250),
        plano("8+44", 1.9, quien="topo"),
        plano("8+70", 1.3, x=780, y=1180),
        # 9 · tamaño… y te ha visto (se traga el salacot)
        plano("9", 1.6, quien="bit"),
        plano("9+28", 1.0),
        plano("9+108", 1.15, x=700, y=1150),
        plano("9+156", 1.5, x=640, y=1100),
        # 10 · el sofá con patas se le sienta encima
        plano("10", 1.0),
        plano("10+44", 1.55, x=560, y=1350),
        # 11 · el plan
        plano("11", 1.9, quien="chispa"),
        plano("12", 1.6, quien="bit"),
        plano("12+40", 1.0),
        plano("12+124", 1.25, x=540, y=900),
        # 12 · bucle: vuelve el hipopótamo
        plano("13+2", 1.6, quien="chispa"),
        plano("13+50", 1.0),
        plano("13+90", 1.4, x=420, y=1250, latigo=True),
    ],
    "bandas": [["10", "10>"]],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "aventura", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "tension", 0.9), ("2", "comedia", 0.55),
                ("3-2", "aventura", 0.55), ("3+62", "tension", 0.6), ("4", "misterio", 0.5), ("5", "aventura", 0.75),
                ("6", "comedia", 0.55), ("7", "epica", 0.7), ("8", "comedia", 0.5), ("8+70", "tension", 0.8),
                ("9+28", "epica", 0.8), ("10", "aventura", 1.0), ("12", "epica", 0.6), ("13+2", "comedia", 0.5),
                ("13+90", "tension", 1.0)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+20", "presenta"), ("1+56", "senala", [-1, 0]), ("1+88", "salta"),
                      ("2", "reposo", [1, 0]), ("3", "reposo", [1, -0.3]), ("3+66", "senala", [1, -0.5]),
                      ("4", "reposo", [1, -0.3]), ("4+50", "sorpresa"), ("5", "senala", [1, 0]), ("5+22", "salta"),
                      ("6", "reposo", [1, -0.6]), ("6+60", "sorpresa"), ("7", "reposo", [1, -0.4]), ("7+92", "sorpresa"),
                      ("8", "reposo", [1, -0.2]), ("8+70", "senala", [1, -0.4]), ("9", "sorpresa"), ("9+110", "piensa"),
                      ("10", "corre"), ("10+30", "reposo", [1, 0]), ("11", "piensa"), ("12", "reposo", [1, 0]), ("12+124", "sorpresa"),
                      ("13+2", "presenta"), ("13+50", "senala", [-1, 0]), ("13+94", "corre")),
        "topo": acc(("1-30", "sorpresa"), ("1+60", "enfada"), ("1+88", "sorpresa"),
                    ("2", "reposo", [1, 0]), ("3", "orgulloso"), ("3+64", "rie"), ("4", "reposo", [1, 0]), ("4+50", "sorpresa"),
                    ("5", "sorpresa"), ("5+22", "salta"), ("6", "rie"), ("7", "reposo", [1, 0]),
                    ("8", "orgulloso"), ("8+16", "levanta"), ("8+44", "rie"), ("8+70", "sorpresa"),
                    ("9", "reposo", [1, -0.3]), ("9+28", "sorpresa"), ("9+120", "reposo", [1, 0]), ("9+166", "sorpresa"),
                    ("10", "sorpresa"), ("10+80", "triste"), ("12", "piensa"), ("12+124", "sorpresa"),
                    ("13+2", "reposo", [1, 0]), ("13+50", "orgulloso"), ("13+94", "corre")),
        "bit": acc(("1-30", "sorpresa"), ("1+66", "salta"), ("2", "presenta"), ("3", "reposo", [-1, 0]),
                   ("3+66", "senala", [-1, -0.5]), ("4", "presenta"), ("4+50", "senala", [-1, -0.3]), ("5", "sorpresa"),
                   ("6", "piensa"), ("7", "presenta"), ("7+92", "levanta"), ("8", "piensa"), ("8+70", "sorpresa"),
                   ("9", "presenta"), ("9+108", "levanta"), ("9+160", "sorpresa"), ("10", "sorpresa"),
                   ("12", "presenta"), ("12+66", "levanta"), ("13+2", "reposo", [-1, 0]), ("13+94", "corre")),
    },
    "elementos": [
        # 1 · fotograma 0: persecución en el estudio (ida y vuelta) con el hipopótamo pisándoles los talones
        {"tipo": "hipopotamo", "desde": "1-30", "hasta": "3-2", "x": -408, "esc": 0.8, "corre": True, "delante": True,
         "boca": ["1-22", "1+18", "1+96", "2+6"],
         "movimientos": [{"t": "1-30", "x": 1700, "dur": 117}, {"t": "1+20", "x": 1620, "dur": 1, "espejo": True},
                         {"t": "1+24", "x": 820, "dur": 76}],
         "absorbe": {"t": "2>-2", "x": 300, "y": 1020}},
        {"tipo": "cifra", "desde": "1-30", "hasta": "1+52", "texto": "3 TONELADAS", "sub": "¿EN TU RÍO?", "y": 330, "size": 125},
        onom("1-22", "1+12", "¡ÑAM!", 520, 820, 120, rot=-6),
        onom("1+96", "2+10", "¡ÑAAAM!", 640, 780, 130, rot=5),
        gag("erizada", "chispa", "1+86", "2+20"),
        # 2 · «Bip. Ya pasó.»: Bit abre el portal delante y se los traga… y al hipopótamo también
        {"tipo": "sello", "desde": "2", "hasta": "3-2", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "1+90", "hasta": "3+8", "x": 300, "y": 1020, "r": 240, "absorbe": "2>-4", "escupe": "3-2"},
        # 3 · «Imposible» … y uno asoma detrás de Topo
        {"tipo": "cartela", "desde": "3+2", "hasta": "3+34", "texto": "COLOMBIA", "sub": "AÑOS 80", "y": 250},
        {"tipo": "rotulo", "desde": "3+36", "hasta": "3+62", "texto": "ESPERA… HOY SON 260", "y": 300, "size": 76, "fondo": "#FFE75A"},
        {"tipo": "hipopotamo", "desde": "3-2", "hasta": "4", "x": 640, "esc": 1.35, "agua": True,
         "profundidad": [{"t": "3-2", "p": 330}, {"t": "3+58", "p": 330}, {"t": "3+70", "p": 0}],
         "salpica": "3+64", "boca": ["3+100"]},
        gag("disparado", "topo", "3+100", "4+40"),
        # 4 · hacienda Nápoles, 4 hipopótamos
        {"tipo": "verja", "desde": "4", "hasta": "6", "x": 650, "texto": "HACIENDA NÁPOLES", "abre": "5+8"},
        {"tipo": "cifra", "desde": "4+50", "hasta": "5", "texto": "4", "sub": "HIPOPÓTAMOS · AÑOS 80", "y": 330, "size": 260},
        # 5 · se escapan al río (cuatro, en fila, cruzan la pantalla)
        *[{"tipo": "hipopotamo", "desde": "5", "hasta": "6", "x": 650, "y": 1545 - 6 * k, "esc": 0.42, "corre": True,
           "movimientos": [{"t": f"5+{8 + 7 * k}", "x": 650}, {"t": f"5+{40 + 7 * k}", "x": 1400}]}
          for k in range(4)],
        onom("5+10", "6", "¡TRACA-TRACA!", 640, 560, 100, rot=-4),
        # 6-7 · «ya volverán»… y van asomando cabezas
        {"tipo": "manada", "desde": "6+40", "hasta": "8", "n": 6, "de_x": 120, "a_x": 980, "prof": 200, "esc": 0.55, "dur": 60, "semilla": 2},
        {"tipo": "manada", "desde": "7+40", "hasta": "8", "n": 9, "de_x": 80, "a_x": 1020, "y": 1240, "prof": 220, "esc": 0.4, "dur": 55, "semilla": 5},
        {"tipo": "contador", "desde": "7+70", "hasta": "8", "hasta_valor": 260, "etiqueta": "HIPOPÓTAMOS HOY", "y": 330, "dur": 30},
        gag("mandibula", "topo", "7+96", "8+20"),
        # 8-9 · el selfie y el tamaño real
        {"tipo": "hipopotamo", "desde": "8", "hasta": "10", "x": 760, "esc": 1.3, "agua": True,
         "profundidad": [{"t": "8", "p": 160}, {"t": "9+20", "p": 160}, {"t": "9+34", "p": 0}],
         "boca": ["8+70", "9+158"], "salpica": "9+26"},
        onom("8+40", "8+60", "¡CLIC!", 600, 700, 110, color="#FFFFFF", rot=-8),
        gag("error404", "bit", "9", "9+40"),
        {"tipo": "cifra", "desde": "9+28", "hasta": "9+104", "texto": "3.º", "sub": "MAMÍFERO TERRESTRE", "y": 330, "size": 230},
        {"tipo": "cifra", "desde": "9+108", "hasta": "9+150", "texto": "3 TONELADAS", "sub": "HASTA", "y": 330, "size": 140},
        # «…y te ha visto»: se traga el salacot de Topo (y debajo llevaba el casco)
        {"tipo": "vuela", "forma": "salacot", "desde": "9+160", "de": [520, 1080], "a": [700, 1240], "dur": 16, "alto": 160,
         "giro": 300, "esc": 0.8, "encoge": True, "golpe": "glup", "delante": True},
        onom("9+178", "10", "¡GLUP!", 760, 900, 120, rot=6),
        # 10 · «¡que alguien pare a este sofá con patas!» → se le sienta encima
        {"tipo": "hipopotamo", "desde": "10", "hasta": "12", "x": -300, "y": 1560, "esc": 0.85, "corre": True, "delante": True,
         "boca": ["10+6"],
         "movimientos": [{"t": "10", "x": -300, "y": 1560}, {"t": "10+26", "x": 230, "y": 1560},
                         {"t": "10+36", "x": 470, "y": 1220}, {"t": "10+44", "x": 520, "y": 1590}]},
        {"tipo": "particulas", "desde": "10", "hasta": "10+44", "clase": "polvo", "x": 120, "y": 1540, "ancho": 300},
        gag("tortita", "topo", "10+44", "12", propio=True),
        onom("10+44", "10+70", "¡PLAF!", 760, 720, 115, rot=-6),
        gag("ojos_tapados", "chispa", "10+36", "12"),
        # 11 · el plan, y lo que pasaría si no
        {"tipo": "tarjeta", "desde": "12", "hasta": "12+62", "titulo": "EL PLAN DE COLOMBIA", "y": 520,
         "filas": [{"texto": "ESTERILIZARLOS", "t": "12+2"}, {"texto": "LLEVARLOS A ZOOLÓGICOS", "t": "12+26"}]},
        {"tipo": "manada", "desde": "12+64", "hasta": "13", "n": 18, "de_x": 40, "a_x": 1060, "prof": 220, "esc": 0.42, "dur": 60, "semilla": 13},
        {"tipo": "contador", "desde": "12+66", "hasta": "12>-8", "hasta_valor": 1200, "etiqueta": "EN MENOS DE 10 AÑOS, SI NO", "y": 330,
         "dur": 56, "color": "#FF5A4E"},
        {"tipo": "portal", "desde": "12>-12", "hasta": "13+30", "x": 540, "y": 620, "r": 220, "absorbe": "12>-6", "escupe": "13+2"},
        # 12 · bucle: vuelve el hipopótamo… ¡corre!
        {"tipo": "hipopotamo", "desde": "13+2", "x": -400, "esc": 0.8, "corre": True, "delante": True, "boca": ["13+92", "13+110"],
         "movimientos": [{"t": "13+50", "x": -150}, {"t": "13+92", "x": 150}]},
        gag("escondido", "topo", "13+92", "13+140", propio=True),
        onom("13+94", None, "¡ÑAM!", 330, 1280, 120, rot=-6),
        {"tipo": "sello", "desde": "13+94", "texto": "¡CORRE!", "y": 560},
        {"tipo": "rotulo", "desde": "13+104", "texto": "¿La próxima? Síguenos", "y": 300, "size": 76, "fondo": "#FFE75A"},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
