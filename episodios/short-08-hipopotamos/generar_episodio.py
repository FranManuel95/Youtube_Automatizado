"""Genera animacion/public/short-08/episodio.json (Short 08, hipopótamos de Colombia)."""
import json, sys

def acc(*xs):
    out = []
    for x in xs:
        d = {"t": x[0], "accion": x[1]}
        if len(x) > 2:
            d["mira"] = x[2]
        out.append(d)
    return out

def mov(*xs):
    return [{"t": t, "x": x, "brusco": True} for t, x in xs]

def plano(t, zoom, quien=None, x=None, y=None, corte=True, latigo=False):
    d = {"t": t, "zoom": zoom}
    if quien: d["quien"] = quien
    if x is not None: d["x"] = x; d["y"] = y
    if corte: d["corte"] = True
    if latigo: d["latigo"] = True; d.pop("corte", None)
    return d

ep = {
    "titulo": "¿Y si asoma un hipopótamo en tu río? Ya pasó",
    "voz": "short-08/voz.wav",
    "nombres": False,
    "reparto": {
        "chispa": {
            "x": 720, "aparece": "1-30",
            "movimientos": mov(("2", 560), ("3-10", 220), ("4", 160), ("6", 220), ("8", 140), ("10", 480), ("11", 820), ("12", 220), ("14+2", 720)),
            "trajes": [{"t": "3-10", "traje": "paja"}, {"t": "14+2", "traje": "ninguno"}],
        },
        "topo": {
            "x": 460, "aparece": "1-30",
            "movimientos": mov(("1+8", 600), ("2", 760), ("3-10", 540), ("4", 340), ("6", 540), ("8", 540), ("10", 720), ("11", 950), ("12", 540), ("14+2", 330), ("14+97", 470)),
            "trajes": [{"t": "3-10", "traje": "salacot"}, {"t": "14+2", "traje": "ninguno"}],
        },
        "bit": {
            "x": 940, "aparece": "1-30", "espejo": True,
            "espejos": [{"t": "8", "espejo": False}, {"t": "10", "espejo": False}, {"t": "11", "espejo": True}],
            "movimientos": mov(("3-10", 860), ("4", 950), ("6", 860), ("8", 330), ("10", 940), ("11", 1060), ("12", 860), ("14+2", 940)),
        },
    },
    "golpe_cada_turno": 0.6,
    "golpes": [{"t": t, "fuerza": f} for t, f in [
        ("1-5", 1.4), ("1+66", 1.2), ("1+88", 1.5), ("2+60", 1.0), ("2+18", 0.8), ("3+62", 1.1), ("3+100", 1.0), ("4+50", 1.0),
        ("5+10", 1.2), ("6+60", 0.9), ("7+99", 1.4), ("8+40", 0.8), ("8+70", 1.3), ("9+28", 1.2),
        ("9+116", 1.1), ("9+162", 1.6), ("10+32", 1.0), ("11+26", 1.0), ("11+128", 1.0),
        ("13+126", 1.4), ("14+59", 0.8), ("14+97", 1.6)]],
    "noche": [],
    "cola": 19,
    "mundos": [
        {"t": "1-30", "tipo": "estudio"},
        {"t": "3-10", "tipo": "rio", "luz": "dia"},
        {"t": "10", "tipo": "rio", "luz": "dia", "viaje": 380},
        {"t": "11", "tipo": "rio", "luz": "dia"},
        {"t": "13", "tipo": "rio", "luz": "atardecer"},
        {"t": "14+2", "tipo": "estudio"},
    ],
    "planos": [
        # 1 · apertura en frío: el corcho y dos ojitos en el agua desde el fotograma 0
        plano("1-30", 1.35, x=430, y=1250),
        plano("1+30", 1.7, quien="chispa"),
        plano("1+66", 1.0),
        plano("1+88", 1.5, x=470, y=1250),
        # 2 · estudio
        plano("2", 1.7, quien="bit"),
        plano("2+33", 1.0),
        # 3 · Topo no lo ve venir
        plano("3-10", 1.0),
        plano("3+16", 1.6, quien="topo"),
        plano("3+62", 1.25, x=620, y=1220),
        plano("3+100", 1.9, quien="topo"),
        # 4 · hacienda
        plano("4", 1.0),
        plano("4+16", 1.4, x=640, y=1250),
        plano("4+50", 1.0),
        plano("4+90", 1.6, quien="bit"),
        # 5 · se escapan
        plano("5", 1.0),
        # 6-7 · la manada
        plano("6", 1.6, quien="topo"),
        plano("6+60", 1.0),
        plano("7", 1.6, quien="bit"),
        plano("7+40", 1.0),
        plano("7+99", 1.8, quien="topo"),
        # 8 · selfie
        plano("8", 1.4, x=760, y=1250),
        plano("8+44", 1.9, quien="topo"),
        plano("8+68", 1.3, x=780, y=1180),
        # 9 · tamaño
        plano("9", 1.6, quien="bit"),
        plano("9+28", 1.0),
        plano("9+107", 1.15, x=700, y=1150),
        plano("9+149", 1.9, x=900, y=880),
        # 10 · persecución
        plano("10", 1.0),
        plano("10+30", 1.7, quien="topo"),
        plano("10+55", 1.0),
        # 11 · hierba, manatí y nutria
        plano("11", 1.6, quien="bit"),
        plano("11+26", 1.3, x=420, y=1220),
        plano("11+88", 1.5, x=420, y=1480),
        # 12
        plano("12", 1.7, quien="chispa"),
        # 13 · el plan
        plano("13", 1.0),
        plano("13+126", 1.8, quien="topo"),
        # 14 · bucle: vuelve el corcho
        plano("14+2", 1.7, quien="chispa"),
        plano("14+59", 1.8, x=260, y=1250),
        plano("14+95", 1.0, latigo=True),
    ],
    "bandas": [["10", "10>"]],
    "sonido": {
        "bips": ["2"],
        "musica_vol": 0.6,
        "archivos": [],
        "musica": {"estilo": "aventura", "secciones": [
            {"t": t, "estilo": e, "nivel": n} for t, e, n in [
                ("1-30", "tension", 0.9), ("2", "comedia", 0.55), ("2+76", "misterio", 0.4),
                ("3-10", "aventura", 0.55), ("3+62", "tension", 0.6), ("4", "misterio", 0.5), ("5", "aventura", 0.75),
                ("6", "comedia", 0.55), ("7", "epica", 0.7), ("8", "comedia", 0.5), ("8+68", "tension", 0.8),
                ("9+28", "epica", 0.8), ("9+149", "misterio", 0.35), ("10", "aventura", 1.0), ("11", "comedia", 0.5),
                ("12", "misterio", 0.4), ("13", "epica", 0.7), ("14+2", "comedia", 0.5), ("14+59", "misterio", 0.5), ("14+95", "tension", 1.0)]]},
    },
    "acciones": {
        "chispa": acc(("1-30", "sorpresa"), ("1+20", "presenta"), ("1+66", "sorpresa"), ("1+88", "salta"),
                      ("2", "sorpresa"), ("2+18", "salta"), ("2+50", "senala", [-1, 0]),
                      ("3", "reposo", [1, -0.3]), ("3+66", "senala", [1, -0.5]),
                      ("4", "reposo", [1, -0.3]), ("4+50", "sorpresa"), ("5", "senala", [1, 0]), ("5+22", "salta"),
                      ("6", "reposo", [1, -0.6]), ("6+60", "sorpresa"), ("7", "reposo", [1, -0.4]), ("7+99", "sorpresa"),
                      ("8", "reposo", [1, -0.2]), ("8+68", "senala", [1, -0.4]), ("9", "sorpresa"),
                      ("10", "corre"), ("11", "reposo", [1, -0.4]), ("11+92", "triste"), ("12", "piensa"),
                      ("13", "reposo", [1, 0]), ("13+126", "sorpresa"), ("14+2", "presenta"), ("14+59", "senala", [-1, 0]), ("14+95", "corre")),
        "topo": acc(("1-30", "golpeado"), ("1+8", "salta"), ("1+30", "sorpresa"), ("1+88", "golpeado"),
                    ("2", "salta"), ("2+18", "sorpresa"), ("2+50", "enfada"),
                    ("3", "orgulloso"), ("3+100", "orgulloso"), ("4", "reposo", [1, 0]), ("4+50", "sorpresa"),
                    ("5", "sorpresa"), ("5+22", "salta"), ("6", "rie"), ("7", "reposo", [1, 0]), ("7+99", "golpeado"),
                    ("8", "orgulloso"), ("8+16", "levanta"), ("8+44", "rie"), ("8+70", "sorpresa"),
                    ("9", "reposo", [1, -0.3]), ("9+28", "sorpresa"), ("9+162", "golpeado"), ("10", "corre"),
                    ("11", "reposo", [1, -0.4]), ("11+92", "piensa"), ("12", "reposo", [1, 0]), ("13", "piensa"),
                    ("13+126", "golpeado"), ("14+2", "reposo", [1, 0]), ("14+59", "orgulloso"), ("14+97", "golpeado")),
        "bit": acc(("1-30", "sorpresa"), ("1+66", "salta"), ("2", "presenta"), ("2+76", "senala", [-1, -0.3]), ("3", "reposo", [-1, 0]), ("3+66", "senala", [-1, -0.5]),
                   ("4", "presenta"), ("4+50", "senala", [-1, -0.3]), ("5", "sorpresa"), ("6", "piensa"),
                   ("7", "presenta"), ("7+99", "levanta"), ("8", "piensa"), ("8+70", "sorpresa"),
                   ("9", "presenta"), ("9+107", "levanta"), ("9+149", "sorpresa"), ("10", "corre"),
                   ("11", "presenta"), ("11+90", "senala", [-1, -0.4]), ("12", "reposo", [-1, 0]),
                   ("13", "presenta"), ("13+62", "levanta"), ("14+2", "reposo", [-1, 0]), ("14+95", "corre")),
    },
    "elementos": [
        # 1 · apertura en frío
        {"tipo": "hipopotamo", "desde": "1-30", "hasta": "2>-5", "x": 130, "esc": 0.8, "corre": True, "delante": True,
         "boca": ["1-9", "1+30", "1+66", "1+88", "2+20", "2+60"],
         "movimientos": [{"t": "1+20", "x": 160}, {"t": "1+60", "x": 120}, {"t": "1+80", "x": 260},
                         {"t": "2+10", "x": 200}, {"t": "2+55", "x": 330}]},
        {"tipo": "onomatopeya", "desde": "1-16", "hasta": "1+24", "texto": "¡ÑAM!", "x": 330, "y": 760, "size": 130, "color": "#FFE75A", "rot": -6},
        {"tipo": "efecto", "desde": "1-5", "hasta": "1+40", "efecto": "gota", "quien": "topo"},
        {"tipo": "onomatopeya", "desde": "1+88", "hasta": "2+10", "texto": "¡ÑAAAM!", "x": 560, "y": 640, "size": 130, "color": "#FFE75A", "rot": 5},
        # 2 · estudio
        {"tipo": "sello", "desde": "2+18", "hasta": "2+76", "texto": "¡YA PASÓ!", "y": 560},
        {"tipo": "portal", "desde": "2+76", "hasta": "3+25", "x": 540, "y": 620, "r": 220, "absorbe": "2>-6", "escupe": "3-10"},
        # 3 · «Imposible» … y uno asoma detrás de Topo
        {"tipo": "cartela", "desde": "3-10", "hasta": "3+56", "texto": "COLOMBIA", "sub": "AÑOS 80", "y": 250},
        {"tipo": "hipopotamo", "desde": "3-10", "hasta": "4", "x": 640, "esc": 1.35, "agua": True,
         "profundidad": [{"t": "3-10", "p": 330}, {"t": "3+55", "p": 330}, {"t": "3+66", "p": 0}],
         "salpica": "3+60", "boca": ["3+100"]},
        # 4 · hacienda Nápoles, 4 hipopótamos
        {"tipo": "verja", "desde": "4", "hasta": "6", "x": 650, "texto": "HACIENDA NÁPOLES", "abre": "5+8"},
        {"tipo": "cifra", "desde": "4+50", "hasta": "5", "texto": "4", "sub": "HIPOPÓTAMOS · AÑOS 80", "y": 330, "size": 260},
        # 5 · se escapan al río (cuatro, en fila, cruzan la pantalla)
        *[{"tipo": "hipopotamo", "desde": "5", "hasta": "6", "x": 650, "y": 1545 - 6 * k, "esc": 0.42, "corre": True,
           "movimientos": [{"t": f"5+{8 + 7 * k}", "x": 650}, {"t": f"5+{40 + 7 * k}", "x": 1400}]}
          for k in range(4)],
        {"tipo": "onomatopeya", "desde": "5+10", "hasta": "6", "texto": "¡TRACA-TRACA!", "x": 640, "y": 560, "size": 100, "color": "#FFE75A", "rot": -4},
        # 6-7 · «ya volverán»… y van asomando cabezas
        {"tipo": "manada", "desde": "6+40", "hasta": "8", "n": 6, "de_x": 120, "a_x": 980, "prof": 200, "esc": 0.55, "dur": 60, "semilla": 2},
        {"tipo": "manada", "desde": "7+40", "hasta": "8", "n": 9, "de_x": 80, "a_x": 1020, "y": 1240, "prof": 220, "esc": 0.4, "dur": 55, "semilla": 5},
        {"tipo": "hipopotamo", "desde": "7+45", "hasta": "8", "x": 330, "esc": 0.38, "agua": True,
         "profundidad": [{"t": "7+45", "p": 300}, {"t": "7+55", "p": 120}], "salpica": "7+50"},
        {"tipo": "contador", "desde": "7+64", "hasta": "8", "hasta_valor": 260, "etiqueta": "HIPOPÓTAMOS HOY", "y": 330, "dur": 35},
        # 8-9 · el selfie y el tamaño real
        {"tipo": "hipopotamo", "desde": "8", "hasta": "10", "x": 760, "esc": 1.3, "agua": True,
         "profundidad": [{"t": "8", "p": 160}, {"t": "9+26", "p": 160}, {"t": "9+40", "p": 0}],
         "boca": ["8+70", "9+162"], "salpica": "9+30"},
        {"tipo": "onomatopeya", "desde": "8+40", "hasta": "8+60", "texto": "¡CLIC!", "x": 600, "y": 700, "size": 110, "color": "#FFFFFF", "rot": -8},
        {"tipo": "cifra", "desde": "9+28", "hasta": "9+105", "texto": "3.º", "sub": "MAMÍFERO TERRESTRE", "y": 330, "size": 230},
        {"tipo": "cifra", "desde": "9+107", "hasta": "9+147", "texto": "3 TONELADAS", "sub": "HASTA", "y": 330, "size": 140},
        # 10 · persecución
        {"tipo": "hipopotamo", "desde": "10", "hasta": "11", "x": 140, "y": 1560, "esc": 0.85, "corre": True, "boca": ["10+6", "10+40"],
         "movimientos": [{"t": "10", "x": 40}, {"t": "10+30", "x": 210}]},
        {"tipo": "particulas", "desde": "10", "hasta": "11", "clase": "polvo", "x": 140, "y": 1540, "ancho": 300},
        # 11 · 50 kg de hierba; manatí y nutria desplazados
        {"tipo": "hipopotamo", "desde": "11", "hasta": "11+82", "x": 230, "esc": 0.85, "agua": True,
         "profundidad": [{"t": "11", "p": 120}], "boca": ["11+30", "11+40", "11+50", "11+60"]},
        {"tipo": "cifra", "desde": "11+26", "hasta": "11+86", "texto": "50 KG", "sub": "DE HIERBA AL DÍA", "y": 330, "size": 240},
        {"tipo": "bicho", "desde": "11+88", "hasta": "12", "especie": "manati", "x": 430, "y": 1470, "esc": 0.9},
        {"tipo": "bicho", "desde": "11+104", "hasta": "12", "especie": "nutria", "x": 600, "y": 1520, "esc": 0.9},
        {"tipo": "hipopotamo", "desde": "11+80", "hasta": "12", "x": -300, "esc": 1.0, "agua": True,
         "profundidad": [{"t": "11+80", "p": 150}], "salpica": "11+128",
         "movimientos": [{"t": "11+80", "x": -300}, {"t": "11+128", "x": 260}]},
        {"tipo": "efecto", "desde": "11+128", "hasta": "12", "efecto": "gota", "quien": "bit"},
        # 12 · «¿con tantos?»
        {"tipo": "manada", "desde": "12", "hasta": "13", "n": 10, "de_x": 80, "a_x": 1020, "prof": 210, "esc": 0.5, "dur": 30, "semilla": 9},
        # 13 · el plan, y lo que pasaría si no
        {"tipo": "tarjeta", "desde": "13", "hasta": "13+60", "titulo": "EL PLAN DE COLOMBIA", "y": 520,
         "filas": [{"texto": "ESTERILIZARLOS", "t": "13+2"}, {"texto": "LLEVARLOS A ZOOLÓGICOS", "t": "13+30"}]},
        {"tipo": "manada", "desde": "13+62", "hasta": "14", "n": 18, "de_x": 40, "a_x": 1060, "prof": 220, "esc": 0.42, "dur": 70, "semilla": 13},
        {"tipo": "portal", "desde": "13>-12", "hasta": "14+30", "x": 540, "y": 620, "r": 220, "absorbe": "13>-6", "escupe": "14+2"},
        {"tipo": "contador", "desde": "13+75", "hasta": "13>-10", "hasta_valor": 1200, "etiqueta": "EN MENOS DE 10 AÑOS, SI NO", "y": 330, "dur": 50, "color": "#FF5A4E"},
        # 14 · bucle: vuelven el corcho y los ojitos… ¡corre!
        {"tipo": "hipopotamo", "desde": "14+2", "x": -400, "esc": 0.8, "corre": True, "delante": True, "boca": ["14+97", "14+115"],
         "movimientos": [{"t": "14+59", "x": -150}, {"t": "14+100", "x": 130}]},
        {"tipo": "onomatopeya", "desde": "14+97", "texto": "¡ÑAM!", "x": 330, "y": 760, "size": 130, "color": "#FFE75A", "rot": -6},
        {"tipo": "sello", "desde": "14+97", "texto": "¡CORRE!", "y": 560},
    ],
}

json.dump(ep, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("ok", len(ep["elementos"]), "elementos")
