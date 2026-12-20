"""Short 22 «historia primero» (Rjukan, Noruega: el pueblo sin sol que se lo trajo con espejos).

Como el 17 v5: sin estudio, sin portales, sin gags. Bit narra (fuera de cuadro), Chispa pregunta, Topo una vez.
Orden: gancho (la hazaña entera: sombra → haz → plaza encendida) → dónde → por qué no hay sol (corte del valle, SEP→MAR)
→ 1913: el boceto, a la papelera → giro 1928: el teleférico para subir al sol → casi cien años después el boceto sale
→ los espejos de cerca (persona a escala, 450 m) → el ordenador los gira (haz fijo) → energía solar → 2013: 3, 2, 1
→ ¡sol en la plaza! → 600 m² desde arriba → remate que enlaza con el principio (bucle).

Reescribe animacion/public/short-22/episodio.json (conserva la voz) y planificacion.md.
Uso: python episodios/short-22-rjukan/generar_episodio.py .   (desde la raíz del repo; se puede repetir)
"""
import json
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = RAIZ / "animacion/public/short-22/episodio.json"
PLAN = RAIZ / "episodios/short-22-rjukan/planificacion.md"

NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}
SOLO = {q: {k: {"oculto": True} for k in ("chispa", "topo", "bit") if k != q} for q in ("chispa", "topo", "bit")}

# (marca, toma, qué se ve)
TOMAS = [
    ("0", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "1 · fotograma 0: el valle en sombra azul, gente con abrigo en la plaza · «≈ 6 MESES SIN SOL»"),
    ("1+40", {"tam": "detalle", "x": 874, "y": 730, "mov": "mano", "pos": NADIE},
     "1 · detalle: los 3 espejos brillan en la ladera soleada"),
    ("1+92", {"tam": "medio", "x": 700, "y": 1250, "mov": "dolly_in", "pos": NADIE},
     "1 · «…y lo arreglaron con espejos»: el haz baja de la ladera y enciende el óvalo de la plaza; la gente levanta los brazos"),
    ("2", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "2 · Chispa (gorro y bufanda), mirando arriba: «¿Con espejos?»"),
    ("3", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "3 · flashback: el valle en sombra, sin espejos · cartela RJUKAN · NORUEGA"),
    ("3+60", {"tam": "medio", "x": 900, "y": 1250, "mov": "mano", "pos": NADIE},
     "3 · «junto a una gran fábrica»: la fábrica, la chimenea y la cascada"),
    ("4", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "4 · corte del valle: el sol bajo roza la cumbre y la sombra tapa el pueblo · SEP→MAR se vuelven grises"),
    ("5", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "5 · Chispa tiritando (vaho): «¿Medio año a la sombra?»"),
    ("6", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "6 · etalonaje de época · «1913» · el boceto del espejo («solspeil»)"),
    ("6+90", {"tam": "medio", "x": 540, "y": 1150, "mov": "mano", "pos": NADIE},
     "6 · «…pero se quedó en idea»: se arruga y cae a la papelera"),
    ("7", {"tam": "medio", "x": 880, "y": 980, "mov": "grua", "pos": NADIE},
     "7 · GIRO «1928»: la cabina del teleférico sube de la sombra a la ladera soleada; arriba, gente al sol"),
    ("8", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]},
     "8 · Topo, en serio: «¿Y nadie volvió a intentar lo del espejo?»"),
    ("9", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "9 · el boceto sale de la papelera, se alisa… y se llena de color"),
    ("10", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "10 · inserto: los 3 espejos de cerca, persona a escala · «17 m² CADA UNO»"),
    ("10+90", {"tam": "medio", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "10 · cota «≈ 450 m» hasta el pueblo (el inserto se acerca solo)"),
    ("11", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "11 · Chispa siguiendo el sol con la cabeza: «¿Y cómo siguen al sol?»"),
    ("12", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "12 · el sol cruza el cielo y los espejos giran; el haz se queda clavado en la plaza"),
    ("13+20", {"tam": "medio", "x": 760, "y": 1150, "mov": "dolly_in", "pos": NADIE},
     "13 · «…con energía solar»: aparece la placa solar"),
    ("14", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "14 · «2013»: la plaza llena, todos miran arriba · 3, 2, 1"),
    ("15", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "15 · CLÍMAX: el haz cae, el óvalo se enciende · Chispa: «¡Hay sol en la plaza!»"),
    ("16", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "16 · la plaza desde arriba: el óvalo crece sobre la nieve, la gente entra · «≈ 600 m²»"),
    ("17", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "17 · «…solo tiene que bajar a la plaza»: el plano del fotograma 0, ya con sol (bucle)"),
]


def valle(desde, hasta, **kw):
    return {"tipo": "valle", "desde": desde, "hasta": hasta, **kw}


ELEMENTOS = [
    # 1 · gancho: la hazaña entera
    valle("0", "3", espejos=True, gente=True, sol="1+97"),
    {"tipo": "cifra", "desde": "0", "hasta": "1+92", "texto": "6 MESES", "sub": "CASI MEDIO AÑO SIN SOL", "y": 300, "size": 150},
    {"tipo": "sello", "desde": "1+118", "hasta": "2", "texto": "¡ESPEJOS!", "y": 330},
    # 3-5 · dónde y por qué
    valle("3", "6", gente=True),
    {"tipo": "cartela", "desde": "3", "hasta": "3+58", "texto": "RJUKAN · NORUEGA", "sub": "un valle muy hondo", "y": 250},
    {"tipo": "seccion_valle", "desde": "4", "hasta": "5", "y": 160, "meses": "4+60"},
    # 6 · 1913: el boceto a la papelera
    valle("6", "9", gente=True, epoca=True),
    {"tipo": "cifra", "desde": "6", "hasta": "6+70", "texto": "1913", "y": 250, "size": 150},
    {"tipo": "boceto", "desde": "6+20", "hasta": "7", "y": 290, "arruga": "6+128"},
    # 7 · giro 1928: el teleférico
    valle("7", "8", gente=True, epoca=True, teleferico="7+28"),
    {"tipo": "cifra", "desde": "7", "hasta": "7+60", "texto": "1928", "y": 250, "size": 150},
    # 9 · casi cien años después, el boceto sale
    valle("9", "10", gente=True),
    {"tipo": "boceto", "desde": "9", "hasta": "10", "y": 290, "arruga": "9-27", "rescata": "9+8"},
    # 10 · los espejos de cerca
    {"tipo": "espejos_cerca", "desde": "10", "hasta": "11", "cota": "10+95"},
    # 11 · Chispa, con los espejos ya en la ladera
    valle("11", "12", espejos=True, gente=True),
    # 12-13 · el ordenador los gira; energía solar
    {"tipo": "espejos_cerca", "desde": "12", "hasta": "14", "gira": "12", "placa": "13+28"},
    # 14-15 · 2013: cuenta atrás y ¡sol!
    valle("14", "16", espejos=True, gente=True, sol="15"),
    {"tipo": "cifra", "desde": "14", "hasta": "14+40", "texto": "2013", "y": 250, "size": 150},
    {"tipo": "cifra", "desde": "14+44", "hasta": "14+58", "texto": "3", "y": 330, "size": 220},
    {"tipo": "cifra", "desde": "14+60", "hasta": "14+74", "texto": "2", "y": 330, "size": 220},
    {"tipo": "cifra", "desde": "14+76", "hasta": "15", "texto": "1", "y": 330, "size": 220},
    {"tipo": "sello", "desde": "15+18", "hasta": "16", "texto": "¡SOL!", "y": 330},
    # 16 · desde arriba
    {"tipo": "plaza_cenital", "desde": "16", "hasta": "17", "crece": "16"},
    # 17 · remate y bucle
    valle("17", "17>+60", espejos=True, gente=True, sol="17-40"),
]

ACCIONES = {
    "chispa": [{"t": "2", "accion": "sorpresa", "mira": [0.6, -1]}, {"t": "2>", "accion": "reposo", "mira": [0.6, -1]},
               {"t": "5", "accion": "reposo", "mira": [1, -0.3]}, {"t": "11", "accion": "reposo", "mira": [0.8, -1]},
               {"t": "15", "accion": "sorpresa", "mira": [0.6, -1]}],
    "topo": [{"t": "8", "accion": "reposo", "mira": [1, -0.4]}],
    "bit": [],
}

MUSICA = [("0", "misterio", 0.5), ("1+92", "epica", 0.6), ("3", "misterio", 0.45), ("6", "tension", 0.45),
          ("7", "aventura", 0.5), ("9", "aventura", 0.55), ("12", "aventura", 0.5), ("14", "tension", 0.6),
          ("15", "epica", 0.7), ("17", "aventura", 0.55)]


def main() -> None:
    e = json.loads(EP.read_text()) if EP.exists() else {}
    nuevo = {
        "titulo": "El pueblo sin sol que se lo trajo con espejos (Rjukan, Noruega)",
        "voz": e.get("voz", "short-22/voz.wav"),
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "1+97", "fuerza": 0.6}, {"t": "15", "fuerza": 0.8}],
        "noche": [],
        "cola": 51,
        "mundos": [{"t": "0", "tipo": "montana", "luz": "dia"}],
        "bandas": [],
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "musica": {"estilo": "aventura", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": "0", "lugar": "valle_invierno", "nivel": 0.8}],
        },
        "acciones": ACCIONES,
        "elementos": ELEMENTOS,
        "subtitulos_sombra": True,
        "vestuario": [{"t": "0", "quien": "chispa", "traje": "invierno", "poof": False},
                      {"t": "0", "quien": "topo", "traje": "invierno", "poof": False}],
        "estados": [{"t": "5", "quien": "chispa", "frio": 1, "dur": 10}, {"t": "6", "quien": "chispa", "frio": 0, "dur": 10}],
        "pantallas": [],
        "grado": [{"t": "0", "preset": "frio", "fundido": 0}, {"t": "1+97", "preset": "calido", "fundido": 20},
                  {"t": "3", "preset": "frio", "fundido": 0}, {"t": "6", "preset": "epoca", "fundido": 0},
                  {"t": "9+30", "preset": "neutro", "fundido": 12}, {"t": "11", "preset": "frio", "fundido": 0},
                  {"t": "12", "preset": "neutro", "fundido": 0}, {"t": "14", "preset": "frio", "fundido": 0},
                  {"t": "15", "preset": "calido", "fundido": 16}],
        "tomas": [{"t": t, **d} for t, d, _ in TOMAS],
    }
    EP.write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {d['tam']}{' · ' + d['quien'] if 'quien' in d else ''} | {q} |" for t, d, q in TOMAS)
    PLAN.write_text(
        "# Short 22 · planificación «historia primero»\n\n"
        "Sin estudio, sin portales, sin gags. Las mascotas salen solo cuando hablan (Chispa y Topo, con ropa de invierno).\n"
        "Frío en la sombra, cálido con el sol, sepia en 1913-1928; el último plano repite el fotograma 0 ya con sol (bucle).\n\n"
        "| Marca | Toma | Qué se ve |\n|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {len(ELEMENTOS)} elementos → {EP}")


if __name__ == "__main__":
    main()
