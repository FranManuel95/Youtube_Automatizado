"""Short 17 v5 «historia primero» (edificio de Indiana Bell, Indianápolis, 1930).

Sin estudio, sin portales, sin gags ni vestuario: todo el vídeo es la historia, contada en orden:
gancho → por qué → la idea → cómo → el recorrido → la gente dentro → la pasarela → un mes → giro final → bucle.
Las mascotas solo salen cuando hablan (Chispa pregunta, Topo una vez, Bit narra en dos momentos).
Las versiones anteriores (v1-v4, con mascotas y portal) están en el historial de git.

Reescribe animacion/public/short-17/episodio.json (conserva la voz) y planificacion.md.
Uso: python episodios/short-17-edificio-movil/generar_episodio.py .   (desde la raíz del repo; se puede repetir)
"""
import json
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = RAIZ / "animacion/public/short-17/episodio.json"
PLAN = RAIZ / "episodios/short-17-edificio-movil/planificacion.md"

NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}
SOLO = {q: {k: {"oculto": True} for k in ("chispa", "topo", "bit") if k != q} for q in ("chispa", "topo", "bit")}

# (marca, toma, qué se ve)
TOMAS = [
    ("0", {"tam": "primer", "x": 700, "y": 1150, "mov": "mano", "pos": NADIE},
     "1 · fotograma 0: el edificio en sección, con la gente trabajando, rodando por la calle · 11.000 t"),
    ("1+42", {"tam": "medio", "x": 960, "y": 900, "mov": "mano", "pos": NADIE},
     "1 · «unas seiscientas personas dentro»: las plantas con gente · contador 600"),
    ("1+84", {"tam": "general", "x": 760, "y": 960, "mov": "travelling", "pos": NADIE},
     "1 · «y el edificio… se está moviendo»: la calle entera, el edificio avanza"),
    ("2", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "2 · Chispa en la acera, mirándolo pasar: «¿Pero por qué?»"),
    ("3", {"tam": "gran_general", "x": 620, "y": 960, "mov": "grua", "pos": NADIE},
     "3 · flashback: el edificio quieto en su solar · cartela INDIANÁPOLIS 1930"),
    ("3+56", {"tam": "primer", "x": 760, "y": 1290, "mov": "mano", "pos": NADIE},
     "3 · «la telefónica…»: el rótulo TELÉFONOS de la fachada"),
    ("3+88", {"tam": "general", "x": 760, "y": 900, "pos": NADIE},
     "3 · «una sede más grande»: crece encima el contorno azul de la SEDE NUEVA"),
    ("3+132", {"tam": "medio", "x": 700, "y": 1230, "mov": "mano", "pos": NADIE},
     "3 · «justo en este solar»: flecha al solar"),
    ("4", {"tam": "medio", "x": 760, "y": 900, "mov": "dolly_in", "pos": NADIE},
     "4 · «dentro estaba la central»: el edificio se abre en sección · centralita"),
    ("4+60", {"tam": "gran_general", "x": 540, "y": 960, "pos": NADIE},
     "4 · «la ciudad no podía quedarse sin línea»: red de la central; las líneas se apagan · SIN LÍNEA"),
    ("5", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "pos": SOLO["bit"]},
     "5 · Bit narra: «los arquitectos propusieron algo más loco…»"),
    ("5+74", {"tam": "general", "x": 760, "y": 900, "pos": NADIE},
     "5 · «…moverlo»: el edificio da un tirón · sello ¡MOVERLO!"),
    ("6", {"tam": "medio", "x": 780, "y": 1200, "mov": "mano", "pos": NADIE},
     "6 · inserto RODILLOS Y GATOS"),
    ("6+78", {"tam": "detalle", "x": 840, "y": 1400, "mov": "travelling", "pos": NADIE},
     "6 · «poquito a poco»: detalle de los rodillos girando bajo la base"),
    ("7", {"tam": "gran_general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "7 · vista cenital con brújula: 16 m al sur, giro de 90°, 30 m al oeste; el hueco = SEDE NUEVA"),
    ("8", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "8 · Chispa: «¿Y la gente de dentro?» (detrás, el edificio en sección)"),
    ("9", {"tam": "primer", "x": 960, "y": 760, "mov": "mano", "pos": NADIE},
     "9 · «seguía trabajando»: oficinistas en sus mesas, con el edificio en marcha"),
    ("9+40", {"tam": "general", "x": 760, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "9 · inserto: AGUA, LUZ, GAS y TELÉFONO con tramos en acordeón que se estiran; zoom en «flexibles»"),
    ("10", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]},
     "10 · Topo, en serio: «¿Y cómo entraban, si la puerta se iba moviendo?»"),
    ("10+40", {"tam": "medio", "x": 830, "y": 1250, "mov": "mano", "pos": NADIE},
     "10 · la puerta alejándose"),
    ("11", {"tam": "primer", "x": 760, "y": 1370, "mov": "travelling", "pos": NADIE},
     "11 · la pasarela con gente cruzando"),
    ("11+38", {"tam": "general", "x": 860, "y": 1000, "pos": NADIE},
     "11 · edificio y pasarela avanzan juntos"),
    ("12", {"tam": "gran_general", "x": 540, "y": 960, "pos": NADIE},
     "12 · calendario UN MES"),
    ("12+36", {"tam": "medio", "x": 760, "y": 900, "pos": NADIE},
     "12 · centralita: la central no se corta"),
    ("13", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "13 · Chispa: «¿Y sigue allí?» (detrás, el edificio ya en su sitio)"),
    ("14", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "pos": SOLO["bit"]},
     "14 · Bit: «No.»"),
    ("14+10", {"tam": "general", "x": 760, "y": 900, "mov": "grua", "pos": NADIE},
     "14 · DÉCADAS DESPUÉS… el edificio se desploma en una nube de polvo"),
    ("15", {"tam": "primer", "x": 700, "y": 1150, "mov": "mano", "pos": NADIE},
     "15 · «Pero en 1930…»: mismo plano que el fotograma 0 (bucle)"),
]


def bell(desde, hasta, x, **kw):
    return {"tipo": "bell", "desde": desde, "hasta": hasta, "x": x, "esc": 1.3, **kw}


ELEMENTOS = [
    # 1 · gancho (mismo plano que el final, para el bucle)
    bell("0", "3", 900, rodillos=True, seccion="0-12", pasos=[{"t": "0-4", "x": 960}, {"t": "1+40", "x": 1010}, {"t": "2", "x": 1060}]),
    {"tipo": "cifra", "desde": "1", "hasta": "1+40", "texto": "11.000 t", "y": 300, "size": 200},
    {"tipo": "contador", "desde": "1+42", "hasta": "1+84", "hasta_valor": 600, "etiqueta": "PERSONAS DENTRO", "y": 300, "dur": 30},
    {"tipo": "rotulo", "desde": "1+120", "hasta": "1>+2", "texto": "¡Y SE MUEVE!", "y": 300, "size": 96, "fondo": "#FFE75A"},
    # 3 · por qué: el solar y la sede nueva
    bell("3", "4+60", 760, seccion="4"),
    {"tipo": "cartela", "desde": "3", "hasta": "3+56", "texto": "INDIANÁPOLIS · EE. UU.", "sub": "1930", "y": 250},
    {"tipo": "sede", "desde": "3+86", "hasta": "4", "x": 760, "esc": 1.2},
    {"tipo": "flecha", "desde": "3+134", "hasta": "4", "x": 560, "y": 1000, "a_x": 700, "a_y": 1330, "texto": "ESTE SOLAR"},
    # 4 · la central
    {"tipo": "centralita", "desde": "4", "hasta": "4+60", "y": 500},
    {"tipo": "red_telefonos", "desde": "4+60", "hasta": "5", "y": 500, "corta": "4+90"},
    # 5 · la idea
    bell("4+60", "6+78", 760, rodillos=True, pasos=[{"t": "5+78", "x": 790}]),
    {"tipo": "sello", "desde": "5+76", "hasta": "5>+4", "texto": "¡MOVERLO!", "y": 300},
    # 6 · cómo
    {"tipo": "rodillos", "desde": "6", "hasta": "6+78", "y": 500},
    bell("6+78", "8", 790, rodillos=True, pasos=[{"t": "6+78", "x": 900}]),
    # 7 · el recorrido
    {"tipo": "plano_calle", "desde": "7", "hasta": "8", "y": 500, "dur": 118},
    # 8-9 · la gente dentro y los suministros
    bell("8", "10", 860, rodillos=True, seccion="8-12", pasos=[{"t": "8", "x": 930}, {"t": "9+40", "x": 990}]),
    {"tipo": "conductos", "desde": "9+40", "hasta": "10", "y": 500, "marcas": ["9+45", "9+60", "9+70", "9+86"], "zoom": "9+124"},
    # 10-11 · la puerta y la pasarela
    bell("10", "12", 860, rodillos=True, pasos=[{"t": "10+30", "x": 900}, {"t": "11", "x": 950}, {"t": "11+40", "x": 1000}]),
    {"tipo": "pasarela", "desde": "10", "hasta": "12", "x": 700, "y": 1395, "ancho": 300, "gente": True,
     "pasos": [{"t": "10+30", "x": 740}, {"t": "11", "x": 790}, {"t": "11+40", "x": 840}]},
    # 12 · un mes, sin cortes
    {"tipo": "mes", "desde": "12", "hasta": "12+36", "titulo": "UN MES", "dias": 30, "tachar": [1, 30], "tacha_desde": "12+2", "y": 470},
    {"tipo": "centralita", "desde": "12+36", "hasta": "13", "y": 500},
    # 13-14 · el giro final: décadas después, lo derriban
    bell("12", "15", 760, derribo="14+56"),
    {"tipo": "cartela", "desde": "14+12", "hasta": "14+56", "texto": "DÉCADAS DESPUÉS…", "y": 250},
    # 15 · bucle con el fotograma 0
    bell("15", "15>+40", 840, rodillos=True, seccion="15-12", pasos=[{"t": "15-4", "x": 900}]),
    {"tipo": "rotulo", "desde": "15>+8", "texto": "¿La próxima? Síguenos", "y": 700, "size": 84, "fondo": "#1B1530", "color": "#FFE75A"},
]

ACCIONES = {
    "chispa": [{"t": "2", "accion": "sorpresa", "mira": [1, -0.5]}, {"t": "2>", "accion": "reposo", "mira": [1, -0.5]},
               {"t": "8", "accion": "reposo", "mira": [1, -0.6]}, {"t": "13", "accion": "reposo", "mira": [1, -0.3]}],
    "topo": [{"t": "10", "accion": "reposo", "mira": [1, -0.4]}],
    "bit": [{"t": "5", "accion": "reposo", "mira": [-0.3, 0]}, {"t": "14", "accion": "reposo", "mira": [-0.3, 0]}],
}

MUSICA = [("0", "tension", 0.55), ("3", "misterio", 0.45), ("5", "aventura", 0.5), ("7", "epica", 0.65),
          ("8", "aventura", 0.5), ("12", "epica", 0.6), ("13", "misterio", 0.45), ("15", "tension", 0.55)]


def main() -> None:
    e = json.loads(EP.read_text())
    nuevo = {
        "titulo": "El edificio que se movió con 600 personas dentro (Indianápolis, 1930)",
        "voz": e["voz"],
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 310, "aparece": "0"}, "topo": {"x": 430, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "5+80", "fuerza": 0.8}, {"t": "14+58", "fuerza": 1.3}],
        "noche": [],
        "cola": 40,
        "mundos": [{"t": "0", "tipo": "ciudad", "luz": "dia"}],
        "bandas": [],
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "musica": {"estilo": "aventura", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": "0", "lugar": "ciudad"}, {"t": "9", "lugar": "oficina", "nivel": 0.7, "j": 4},
                          {"t": "10", "lugar": "ciudad", "j": 4}, {"t": "12+36", "lugar": "oficina", "nivel": 0.7, "j": 4},
                          {"t": "13", "lugar": "ciudad", "j": 4}],
        },
        "acciones": ACCIONES,
        "elementos": ELEMENTOS,
        "subtitulos_sombra": True,
        "vestuario": [], "estados": [], "pantallas": [],
        "grado": [{"t": "0", "preset": "epoca", "fundido": 0}],
        "luz_cine": [{"t": "0", "dir": -40, "principal": "#FFE9C0", "ambiente": "#3A2A18", "rim": "#FFE6B0", "sombra": 0.5, "fundido": 0}],
        "atmosfera": [{"t": "0", "hasta": "14+56", "rayos": 0.3, "polvo": 0.2, "fundido": 0},
                      {"t": "14+56", "hasta": "15", "polvo": 0.85, "rayos": 0.2, "fundido": 4},
                      {"t": "15", "rayos": 0.3, "polvo": 0.2, "fundido": 0}],
        "tomas": [{"t": t, **d} for t, d, _ in TOMAS],
    }
    EP.write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {d['tam']}{' · ' + d['quien'] if 'quien' in d else ''} | {q} |" for t, d, q in TOMAS)
    PLAN.write_text(
        "# Short 17 v5 · planificación «historia primero»\n\n"
        "Sin estudio, sin portales, sin gags ni vestuario. Las mascotas salen solo cuando hablan.\n"
        "Etalonaje de época todo el vídeo; el último plano repite el fotograma 0 para el bucle.\n\n"
        "| Marca | Toma | Qué se ve |\n|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {len(ELEMENTOS)} elementos → {EP}")


if __name__ == "__main__":
    main()
