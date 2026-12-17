"""Genera animacion/public/short-11/episodio.json (Short 11, el apagón del 28-abr-2025).

v2 (dic-2026, plantilla de retención + gags + biblioteca): fotograma 0 lleno (¡CLIC!, estudio a oscuras, la linterna
de Chispa barre el plató, Topo se tapa los ojos, cifra «12:33 · ¿TODO EL PAÍS?»); «Bip. Ya pasó.» y portal; cartela
«ESPAÑA · 28 DE ABRIL DE 2025»; bucle abierto «ESPERA… ¿CIBERATAQUE?»; atasco con semáforos apagados; a Bit le
saltan chispas de la antena con las subidas de tensión; Topo anda hasta el enchufe «para volver a enchufar» y queda
carbonizado; la red vuelve por ventanas y línea de tiempo y la cifra 7:00. Guion recortado (quitar_frase.py 5 9 10 13:
«¿Sin semáforos…?», «¿Y la gente qué hizo?» + radio y calle, «¿Toda la noche a oscuras?») → 41,9 s de voz.
Estructura (regla 10): gancho en el estudio → portal → ciudad → portal → estudio (vuelve el ¡CLIC!).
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


def gag(g, quien, desde, hasta=None, propio=False, **kw):
    d = {"tipo": "gag", "gag": g, "quien": quien, "desde": desde, **kw}
    if hasta:
        d["hasta"] = hasta
    if propio:
        d["propio"] = True
    return d


ep = {
    "titulo": "¿Y si se va la luz en todo el país a la vez? Ya pasó",
    "voz": "short-11/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {"x": 540, "aparece": "1-30",
                   "movimientos": mov(("3-2", 220))
                   + [{"t": "5+20", "x": 420, "accion": "corre", "dur": 18}, {"t": "5+60", "x": 220, "accion": "corre", "dur": 18}]
                   + mov(("9", 300), ("10+2", 540))},
        "topo": {"x": 260, "aparece": "1-30",
                 "movimientos": mov(("3-2", 540), ("6", 520))
                 + [{"t": "8+40", "x": 680, "accion": "anda", "dur": 40}] + mov(("9", 540), ("10+2", 260))},
        "bit": {"x": 840, "aparece": "1-30", "espejo": True,
                "movimientos": mov(("3-2", 860), ("8", 1010))
                + [{"t": "9+150", "x": 900, "y": 0, "accion": "salta", "alto": 140, "dur": 20}] + mov(("10+2", 840))},
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-30", 1.4), ("1+40", 0.9), ("2", 0.9), ("2>", 0.9), ("3+40", 0.8), ("3+62", 1.0), ("4+40", 1.3), ("4+90", 0.9),
        ("4+121", 1.2), ("5+30", 1.1), ("5+80", 0.9), ("5+110", 1.0), ("6+17", 1.0), ("6+60", 0.9), ("7", 1.0),
        ("7+17", 1.3), ("7+64", 0.9), ("7+85", 1.4), ("7+125", 1.0), ("8+40", 0.8), ("8+100", 1.6), ("9", 0.9),
        ("9+60", 0.9), ("9+100", 1.1), ("9+150", 1.3), ("10+2", 1.0), ("10+32", 0.9), ("10+64", 1.0), ("10+88", 1.5)]],
    "noche": [],
    "cola": 30,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-2", "tipo": "ciudad", "luz": "dia", "apagon": True},
        {"t": "9", "tipo": "ciudad", "luz": "noche", "apagon": True},
        {"t": "10+2", "tipo": "estudio"},
    ],
    "planos": [
        plano("1-30", 1.0), plano("1+24", 1.6, quien="topo"), plano("1+50", 1.0),
        plano("2", 1.7, quien="bit"),
        plano("3-2", 1.0), plano("3+40", 1.8, quien="topo"), plano("3+90", 1.0),
        plano("4", 1.6, quien="bit"), plano("4+40", 1.0), plano("4+121", 1.2, x=540, y=800),
        plano("5", 1.0), plano("5+80", 1.4, x=540, y=1150), plano("5+110", 1.0),
        plano("6", 1.8, quien="topo"), plano("6+60", 1.0),
        plano("7", 1.6, quien="bit"), plano("7+17", 1.0), plano("7+85", 1.7, quien="bit"), plano("7+125", 1.0),
        plano("8", 1.8, quien="topo"), plano("8+40", 1.0), plano("8+100", 1.6, quien="topo"), plano("8+130", 1.0),
        plano("9", 1.0), plano("9+60", 1.4, x=540, y=700), plano("9+100", 1.0), plano("9+150", 1.5, quien="bit"),
        plano("10+2", 1.0), plano("10+32", 1.5, quien="chispa"), plano("10+64", 1.0), plano("10+88", 1.0, latigo=True),
    ],
    "bandas": [],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "comedia", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "misterio", 0.6), ("2", "comedia", 0.5), ("3-2", "aventura", 0.5), ("4+40", "tension", 0.65),
                ("5+30", "aventura", 0.6), ("6", "comedia", 0.5), ("7+17", "tension", 0.6), ("8", "comedia", 0.45),
                ("8+100", "epica", 0.7), ("9", "misterio", 0.45), ("9+150", "epica", 0.8), ("10+2", "comedia", 0.5),
                ("10+88", "epica", 0.9)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+50", "piensa"), ("2", "sorpresa"), ("3", "reposo", [1, 0]),
                      ("3+40", "rie"), ("4", "reposo", [1, 0]), ("4+40", "sorpresa"), ("5", "sorpresa"),
                      ("6", "reposo", [1, 0]), ("6+60", "rie"), ("7", "reposo", [1, 0]), ("7+64", "sorpresa"),
                      ("8", "piensa"), ("8+100", "sorpresa"), ("9", "reposo", [1, 0]), ("9+150", "celebra"),
                      ("10+2", "presenta"), ("10+64", "senala", [1, -0.3]), ("10+88", "sorpresa")),
        "topo": acc(("1-30", "asustado"), ("1+50", "sorpresa"), ("2", "salta"), ("3", "rie"), ("3+62", "orgulloso"),
                    ("4", "reposo", [1, 0]), ("4+40", "sorpresa"), ("5", "reposo", [1, 0]), ("5+80", "sorpresa"),
                    ("6", "explica"), ("6+60", "orgulloso"), ("7", "reposo", [1, 0]), ("7+17", "encoge"),
                    ("8", "orgulloso"), ("8+40", "reposo", [1, 0]), ("8+100", "sorpresa"), ("9", "reposo", [1, 0]),
                    ("9+150", "aplaude"), ("10+2", "reposo", [1, 0]), ("10+88", "asustado")),
        "bit": acc(("1-30", "sorpresa"), ("1+40", "piensa"), ("2", "presenta"), ("3", "reposo", [-1, 0]), ("4", "presenta"),
                   ("4+90", "senala", [-1, -0.3]), ("5", "presenta"), ("6", "reposo", [-1, 0]), ("7", "presenta"),
                   ("7+64", "senala", [-1, -0.4]), ("8", "reposo", [-1, 0]), ("8+100", "facepalm"), ("9", "presenta"),
                   ("9+60", "senala", [-1, -0.5]), ("10+2", "reposo", [-1, 0]), ("10+88", "sorpresa")),
    },
    "elementos": [
        # 1-2 · fotograma 0 lleno: ¡CLIC!, el estudio a oscuras, la linterna de Chispa barre el plató
        {"tipo": "oscuridad", "desde": "1-30", "hasta": "1+48", "nivel": 0.78, "vuelve": "1+40"},
        onom("1-30", "1+18", "¡CLIC!", 600, 820, 130, rot=-6),
        {"tipo": "cifra", "desde": "1-30", "hasta": "1+66", "texto": "12:33", "sub": "¿TODO EL PAÍS A OSCURAS?", "y": 330, "size": 220,
         "delante": True},
        {"tipo": "linterna", "desde": "1-30", "hasta": "1+44", "x": 540, "y": 1040, "a": [-30, 30], "delante": True},
        gag("ojos_tapados", "topo", "1-30", "1+50"),
        {"tipo": "sello", "desde": "2", "hasta": "3-2", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+2", "hasta": "3+8", "x": 540, "y": 640, "r": 220, "absorbe": "2>", "escupe": "3-2"},
        # 3 · España, 28 de abril de 2025 · bucle abierto
        {"tipo": "cartela", "desde": "3+2", "hasta": "3+58", "texto": "ESPAÑA", "sub": "28 DE ABRIL DE 2025", "y": 250},
        {"tipo": "rotulo", "desde": "3+62", "hasta": "4", "texto": "ESPERA… ¿CIBERATAQUE?", "y": 300, "size": 72,
         "fondo": "#FFE75A"},
        {"tipo": "semaforo", "desde": "3-2", "hasta": "6", "x": 960, "esc": 0.9, "apaga": "3+40"},
        # 4 · 12:33, toda la península… y Portugal
        {"tipo": "cifra", "desde": "4+40", "hasta": "4+88", "texto": "12:33", "sub": "SE VA LA LUZ", "y": 330, "size": 220},
        {"tipo": "mapa_pin", "desde": "4+90", "hasta": "4+150", "lugar": "PENÍNSULA IBÉRICA", "sub": "SIN LUZ", "px": 0.5, "py": 0.5, "y": 420},
        {"tipo": "sello", "desde": "4+121", "hasta": "5", "texto": "¡Y PORTUGAL!", "y": 820},
        # 5 · trenes parados, semáforos apagados: atasco; el móvil sin cobertura
        {"tipo": "atasco", "desde": "5+20", "hasta": "6", "y": 1260, "n": 5, "esc": 0.7},
        onom("5+30", "5+56", "¡PIII!", 760, 760, 110, rot=6),
        {"tipo": "rotulo", "desde": "5+110", "hasta": "6", "texto": "SIN COBERTURA", "y": 330, "size": 90},
        # 6 · «un ciberataque, lo he visto en una peli»
        gag("bombilla", "topo", "6+12", "6+50"),
        {"tipo": "bocadillo", "desde": "6+17", "hasta": "7", "texto": "¡CIBERATAQUE!", "quien": "topo"},
        # 7 · descartado: cascada de subidas de tensión
        {"tipo": "sello", "desde": "7+17", "hasta": "7+60", "texto": "DESCARTADO", "y": 420, "rot": -8},
        {"tipo": "rotulo", "desde": "7+64", "hasta": "8", "texto": "SUBIDAS DE TENSIÓN", "y": 300, "size": 80},
        gag("antena_chispas", "bit", "7+85", "7+125", propio=True),
        {"tipo": "centrales", "desde": "7+110", "hasta": "8", "n": 5, "y": 600, "dur": 50},
        gag("flan", "chispa", "7+120", "7+160"),
        # 8 · «se vuelve a enchufar y listo»: Topo anda hasta el enchufe… ¡ZAS!
        {"tipo": "enchufe", "desde": "8+20", "hasta": "9", "x": 800, "y": 1040, "esc": 1.2, "chispa": "8+100"},
        gag("carbonizado", "topo", "8+100", "8+150", propio=True),
        onom("8+100", "8+126", "¡ZAS!", 700, 700, 140, color="#FFE75A", rot=-6),
        {"tipo": "fx", "fx": "humo", "quien": "topo", "dy": -260, "desde": "8+110", "hasta": "9"},
        # 9 · la red se enciende poco a poco: y la cifra 7:00
        {"tipo": "ventanas", "desde": "9+10", "hasta": "9+95", "filas": 6, "cols": 5, "y": 220, "dur": 80, "etiqueta": "POCO A POCO"},
        {"tipo": "dato", "desde": "9+100", "hasta": "10", "valor": "7:00", "etiqueta": "LUZ EN CASI TODO EL PAÍS", "y": 330},
        {"tipo": "interaccion", "clase": "abrazo", "quien": "chispa", "con": "topo", "desde": "9+150", "hasta": "9>"},
        # 10 · vuelta al estudio: radio de pilas, linterna… ¡CLIC! (bucle con el inicio)
        {"tipo": "portal", "desde": "9>-12", "hasta": "10+30", "x": 540, "y": 620, "r": 220, "absorbe": "9>-6", "escupe": "10+2"},
        {"tipo": "radio", "desde": "10+30", "hasta": "10+88", "x": 760, "y": 620, "esc": 0.8},
        {"tipo": "linterna", "desde": "10+64", "x": 540, "y": 1040, "a": [-25, 25], "delante": True},
        {"tipo": "oscuridad", "desde": "10+88", "nivel": 0.78},
        onom("10+88", None, "¡CLIC!", 540, 600, 150, rot=-6),
        {"tipo": "rotulo", "desde": "10+100", "texto": "¿La próxima? Síguenos", "y": 140, "size": 64, "fondo": "#FFE75A"},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
