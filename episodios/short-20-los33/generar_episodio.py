"""Short 20 v2 «historia primero» (los 33 de la mina San José, Chile 2010).

Como el 17 v5, el 22 y el 23: sin estudio, sin portales, sin gags. Gancho reforzado (regla del 20-dic en MEMORIA.md):
la nota sale de la tierra en el fotograma 0, la frase 1 dura 2,9 s y hay corte antes del segundo 3,3.
Orden: la sonda sale con la nota → Chispa: ¿quién? → Chile 2010, el derrumbe → 700 m sin avisar → Topo: ¿qué comían?
→ la lata de atún → las sondas fallan, 17 días → Chispa: ¿y si…? → la sonda 8 acierta y sube con la nota → la nota
se escribe → Topo: ¿cómo los sacas? → la Fénix, 53 cm → sube y baja 33 veces → sale de noche, 69 días → la nota en
blanco: ¿qué habrías escrito tú? → la sonda saliendo (bucle con el fotograma 0).

Reescribe animacion/public/short-20/episodio.json (conserva la voz) y planificacion.md.
Uso: python episodios/short-20-los33/generar_episodio.py .   (desde la raíz del repo; se puede repetir)
"""
import json
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = RAIZ / "animacion/public/short-20/episodio.json"
PLAN = RAIZ / "episodios/short-20-los33/planificacion.md"

NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}
SOLO = {q: {k: {"oculto": True} for k in ("chispa", "topo", "bit") if k != q} for q in ("chispa", "topo", "bit")}
G = {"tam": "general", "x": 540, "y": 960, "pos": NADIE}

TOMAS = [
    ("0", {**G, "mov": "dolly_in"}, "1 · fotograma 0: la sonda sale del agujero de noche con un papel atado, letras rojas a medio ver"),
    ("2", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]}, "2 · Chispa (minero), en la galería: «¿Quién está ahí abajo?»"),
    ("3", {**G, "tam": "gran_general", "mov": "grua"}, "3 · corte de la mina en el desierto · CHILE · 2010"),
    ("3+50", {**G, "tam": "medio", "y": 820, "mov": "mano"}, "3 · «se derrumba»: la roca cae y tapa la rampa"),
    ("4", {**G, "y": 1250, "mov": "dolly_in"}, "4 · el refugio con las 33 luces, muy abajo · cota 700 m"),
    ("5", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]}, "5 · Topo (minero): «¿Y qué comían?»"),
    ("6", {**G, "mov": "dolly_in"}, "6 · inserto: la lata de atún y dos cucharadas"),
    ("7", {**G, "mov": "grua"}, "7 · las sondas bajan a ciegas y fallan · contador 1 → 17 DÍAS"),
    ("7+75", {**G, "tam": "medio", "y": 1250, "mov": "mano"}, "7 · más sondas que no llegan"),
    ("8", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]}, "8 · Chispa, en susurro: «¿Y si ya no estaban vivos?»"),
    ("9", {**G, "mov": "grua"}, "9 · la sonda 8 baja…"),
    ("9+45", {**G, "tam": "detalle", "x": 600, "y": 1540, "mov": "mano"}, "9 · detalle: la sonda atraviesa el techo del refugio (destello) y las 33 luces"),
    ("9+86", {**G, "mov": "dolly_in"}, "9 · «subió con esta nota»: la sonda sale con el papel (rima con el fotograma 0)"),
    ("10", {**G, "mov": "dolly_in"}, "10 · inserto: la nota se escribe en rojo · «ESTAMOS BIEN EN EL REFUGIO LOS 33»"),
    ("11", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]}, "11 · Topo: «¿Y cómo los sacas de ahí?»"),
    ("12", {**G, "mov": "dolly_in"}, "12 · inserto: la cápsula Fénix · cota 53 cm"),
    ("13", {**G, "y": 1000, "mov": "grua"}, "13 · la cápsula sube y baja por el pozo · contador 1 → 33"),
    ("14", {**G, "mov": "grua"}, "14 · de noche, la cápsula sale del pozo entre focos y flashes · 69 DÍAS"),
    ("15", {**G, "mov": "dolly_in"}, "15 · la nota en blanco: «¿Qué habrías escrito tú?»"),
    ("15>", {**G, "mov": "dolly_in"}, "cola · la sonda saliendo con la nota (bucle con el fotograma 0)"),
]

ELEMENTOS = [
    # 1 · gancho
    {"tipo": "sonda_nota", "desde": "0", "hasta": "2", "sube": "0"},
    {"tipo": "cifra", "desde": "1+20", "hasta": "2", "texto": "700 m", "sub": "BAJO TIERRA", "y": 1560, "size": 150},
    # 2 · Chispa
    {"tipo": "galeria", "desde": "2", "hasta": "3"},
    # 3-4 · la mina
    {"tipo": "mina_corte", "desde": "3", "hasta": "3+50"},
    {"tipo": "cartela", "desde": "3", "hasta": "3+50", "texto": "CHILE · 2010", "sub": "mina San José", "y": 250},
    {"tipo": "mina_corte", "desde": "3+50", "hasta": "5", "derrumbe": "3+55", "cota": "4+10"},
    # 5 · Topo
    {"tipo": "galeria", "desde": "5", "hasta": "6"},
    # 6 · el atún
    {"tipo": "atun", "desde": "6", "hasta": "7"},
    {"tipo": "cifra", "desde": "6+30", "hasta": "7", "texto": "CADA 2 DÍAS", "y": 300, "size": 110},
    # 7 · las sondas fallan
    {"tipo": "mina_corte", "desde": "7", "hasta": "8", "derrumbe": "3+55", "sondas": "7"},
    {"tipo": "contador", "desde": "7+60", "hasta": "8", "hasta_valor": 17, "etiqueta": "DÍAS SIN NOTICIAS", "y": 250, "dur": 70, "color": "#FFE75A"},
    # 8 · Chispa
    {"tipo": "galeria", "desde": "8", "hasta": "9"},
    # 9 · la sonda 8 acierta y sube con la nota
    {"tipo": "mina_corte", "desde": "9", "hasta": "9+86", "derrumbe": "3+55", "acierta": "9+10"},
    {"tipo": "sonda_nota", "desde": "9+86", "hasta": "10", "sube": "9+86"},
    # 10 · la nota
    {"tipo": "nota", "desde": "10", "hasta": "11", "escribe": "10"},
    # 11 · Topo
    {"tipo": "galeria", "desde": "11", "hasta": "12"},
    # 12 · la Fénix
    {"tipo": "fenix", "desde": "12", "hasta": "13", "cota": "12+40"},
    # 13 · uno a uno
    {"tipo": "mina_corte", "desde": "13", "hasta": "14", "derrumbe": "3+55", "capsula": "13"},
    {"tipo": "contador", "desde": "13+40", "hasta": "14", "hasta_valor": 33, "etiqueta": "MINEROS", "y": 250, "dur": 70, "color": "#FFE75A"},
    # 14 · el rescate
    {"tipo": "rescate", "desde": "14", "hasta": "15", "sale": "14+5"},
    {"tipo": "sello", "desde": "14+45", "hasta": "15", "texto": "69 DÍAS", "y": 330},
    # 15 · la nota en blanco y bucle
    {"tipo": "nota", "desde": "15", "hasta": "15>", "vacia": True},
    {"tipo": "sonda_nota", "desde": "15>", "hasta": "15>+60", "sube": "15>"},
]

ACCIONES = {
    "chispa": [{"t": "2", "accion": "sorpresa", "mira": [0.8, 0.6]}, {"t": "2>", "accion": "reposo", "mira": [0.8, 0.6]},
               {"t": "8", "accion": "reposo", "mira": [1, 0.3]}],
    "topo": [{"t": "5", "accion": "reposo", "mira": [1, -0.2]}, {"t": "11", "accion": "reposo", "mira": [0.8, 0.5]}],
    "bit": [],
}

MUSICA = [("0", "misterio", 0.5), ("3", "tension", 0.5), ("3+50", "tension", 0.65), ("5", "misterio", 0.4),
          ("7", "tension", 0.5), ("9", "tension", 0.55), ("9+86", "epica", 0.65), ("11", "aventura", 0.45),
          ("14", "epica", 0.7), ("15", "misterio", 0.45)]


def main() -> None:
    e = json.loads(EP.read_text()) if EP.exists() else {}
    nuevo = {
        "titulo": "La nota de los 33 (mina San José, Chile 2010)",
        "voz": e.get("voz", "short-20/voz.wav"),
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "3+55", "fuerza": 0.7}, {"t": "9+46", "fuerza": 0.5}, {"t": "14+40", "fuerza": 0.5}],
        "noche": [],
        "cola": 51,
        "mundos": [{"t": "0", "tipo": "desierto", "luz": "noche"}],
        "bandas": [],
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "musica": {"estilo": "misterio", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": "0", "lugar": "barrio_noche", "nivel": 0.7}, {"t": "2", "lugar": "mina", "nivel": 0.8},
                          {"t": "6", "lugar": "estudio", "nivel": 0.5}, {"t": "7", "lugar": "mina", "nivel": 0.8},
                          {"t": "9+86", "lugar": "barrio_noche", "nivel": 0.7}, {"t": "10", "lugar": "estudio", "nivel": 0.5},
                          {"t": "11", "lugar": "mina", "nivel": 0.8}, {"t": "12", "lugar": "estudio", "nivel": 0.5},
                          {"t": "13", "lugar": "mina", "nivel": 0.8}, {"t": "14", "lugar": "barrio_noche", "nivel": 0.8},
                          {"t": "15", "lugar": "estudio", "nivel": 0.5}],
        },
        "acciones": ACCIONES,
        "elementos": ELEMENTOS,
        "subtitulos_sombra": True,
        "vestuario": [{"t": "0", "quien": "chispa", "traje": "minero", "lampara": True, "poof": False},
                      {"t": "0", "quien": "topo", "traje": "minero", "lampara": True, "poof": False}],
        "estados": [],
        "pantallas": [],
        "grado": [{"t": "0", "preset": "noche", "fundido": 0}, {"t": "2", "preset": "calido", "fundido": 0},
                  {"t": "3", "preset": "neutro", "fundido": 0}, {"t": "5", "preset": "calido", "fundido": 0},
                  {"t": "7", "preset": "neutro", "fundido": 0}, {"t": "8", "preset": "calido", "fundido": 0},
                  {"t": "9", "preset": "neutro", "fundido": 0}, {"t": "9+86", "preset": "noche", "fundido": 0},
                  {"t": "10", "preset": "calido", "fundido": 0}, {"t": "12", "preset": "neutro", "fundido": 0},
                  {"t": "14", "preset": "noche", "fundido": 0}, {"t": "15", "preset": "calido", "fundido": 0},
                  {"t": "15>", "preset": "noche", "fundido": 0}],
        "tomas": [{"t": t, **d} for t, d, _ in TOMAS],
    }
    EP.write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {d['tam']}{' · ' + d['quien'] if 'quien' in d else ''} | {q} |" for t, d, q in TOMAS)
    PLAN.write_text(
        "# Short 20 v2 · planificación «historia primero»\n\n"
        "Sin estudio, sin portales, sin gags. Gancho reforzado: la nota en el fotograma 0 y corte antes del segundo 3,3.\n"
        "Las mascotas salen solo cuando hablan (casco de minero, en la galería). Los mineros son siluetas sin rasgos.\n\n"
        "| Marca | Toma | Qué se ve |\n|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {len(ELEMENTOS)} elementos → {EP}")


if __name__ == "__main__":
    main()
