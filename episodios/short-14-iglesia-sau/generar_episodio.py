"""Short 14 v3 «historia primero» en 2D pintado: la iglesia de Sau que pasó 60 años bajo el agua.

Cada toma es un plano de `animacion/src/mascotas/sau_planos.tsx` (o `sau_pintura.tsx`), pedido por nombre en «pintados». El motor pone encima
subtítulos, cifras, cierre «síguenos» y sonido. Las mascotas salen dentro de los planos, con su dibujo de siempre.

Uso (desde la raíz): python episodios/short-14-iglesia-sau/generar_episodio.py . [EP]
Ver un plano suelto: composición PlanoPintado con props {plano, dur} (animacion/herramientas/foto2d.mjs).
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-14"
PUB = RAIZ / "animacion/public" / EP
COLA = 45

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "sau_niebla", "general", "dolly_in", "1 · fotograma 0: niebla; del pantano sale, chorreando, la punta de un campanario"),
    ("1+42", "sau_ventana", "detalle", "dolly_in", "1 · bajo el agua: un pez cruza la ventana del campanario"),
    ("2-3", "sau_barca", "medio", "mano", "2 · Chispa, en una barca con Topo y Bit: «¿Y sigue en pie?»"),
    ("3-3", "sau_pueblo", "general", "travelling", "3 · el pueblo antes del pantano · SAU · CATALUÑA"),
    ("4-3", "sau_estaciones", "gran_general", "dolly_in", "4 · primavera, verano, otoño e invierno pasan sobre la iglesia · 1061"),
    ("5-3", "sau_grifo", "detalle", "dolly_in", "5 · la ciudad tiene sed: un grifo que gotea en un cubo vacío"),
    ("5+50", "sau_presa", "gran_general", "dolly_out", "5 · la presa crece bloque a bloque y su sombra cae sobre el pueblo"),
    ("6-3", "sau_topo", "medio", "dolly_in", "6 · Topo ante una casa, con las maletas en la puerta"),
    ("7-3", "sau_mudanza", "general", "travelling", "7 · un camión con la casa a cuestas; los vecinos, a pie"),
    ("7+62", "sau_inunda", "general", "mano", "7 · el agua sube por las casas y la iglesia · 1962"),
    ("8-3", "sau_vaiven", "general", "dolly_in", "8 · pasan días y noches; el nivel sube y baja y asoma el campanario"),
    ("9-3", "sau_grietas", "gran_general", "dolly_in", "9 · el agua se retira, el fondo se agrieta y la barca queda varada"),
    ("9+64", "sau_nivel_baja", "general", "dolly_in", "9 · el pantano en corte, con su regla: baja hasta < 7 %"),
    ("10-3", "sau_chispa", "medio", "dolly_in", "10 · Chispa, en el barro seco: «¿Y la iglesia?»"),
    ("11-3", "sau_entera", "detalle", "grua", "11 · de la puerta al campanario, y se abre: entera por primera vez"),
    ("12-3", "sau_moviles", "general", "dolly_out", "12 · la gente la graba con el móvil"),
    ("12+42", "sau_atasco", "gran_general", "dolly_in", "12 · la carretera, colapsada de coches"),
    ("13-3", "sau_gota", "medio", "dolly_in", "13 · Topo: «¿Y se quedó así?»; le cae una gota en el casco"),
    ("14-3", "sau_lluvia", "general", "dolly_in", "14 · la tormenta: los charcos se juntan alrededor de la iglesia"),
    ("14+80", "sau_nivel_sube", "general", "dolly_in", "14 · la regla corre del 5 al 68 % · 1 MES"),
    ("15-3", "sau_tapa", "general", "dolly_in", "15 · el agua sube por la puerta, las ventanas y el campanario"),
    ("16-4", "sau_final", "general", "dolly_out", "16 · solo queda la punta entre la niebla: el fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cifra", "desde": "1+16", "hasta": "2-5", "texto": "60 AÑOS", "sub": "BAJO EL AGUA", "y": 250, "size": 190},
    {"tipo": "cartela", "desde": "3", "hasta": "4-6", "texto": "SAU · CATALUÑA", "sub": "antes del pantano", "y": 250},
    {"tipo": "cifra", "desde": "4+8", "hasta": "5-6", "texto": "1061", "sub": "CONSAGRADA", "y": 250, "size": 210},
    {"tipo": "cifra", "desde": "7+68", "hasta": "8-6", "texto": "1962", "sub": "ADIÓS AL PUEBLO", "y": 250, "size": 210},
    {"tipo": "cifra", "desde": "9+126", "hasta": "10-6", "texto": "< 7 %", "sub": "ABRIL DE 2023", "y": 250, "size": 210},
    {"tipo": "cifra", "desde": "14+163", "hasta": "15-6", "texto": "1 MES", "sub": "DEL 5 % AL 68 %", "y": 250, "size": 210},
    {"tipo": "siguenos", "desde": "16>-20", "texto": "¿Más curiosidades que *YA PASARON*?"},
]

MUSICA = [("0", "misterio", 0.5), ("3-3", "aventura", 0.4), ("5-3", "misterio", 0.35), ("5+50", "epica", 0.5), ("6", "misterio", 0.35),
          ("7+60", "misterio", 0.12), ("8-3", "misterio", 0.45), ("9-3", "tension", 0.5), ("10-3", "misterio", 0.22), ("11-3", "epica", 0.62),
          ("12-3", "aventura", 0.45), ("13-3", "misterio", 0.3), ("14-3", "tension", 0.6), ("15-3", "epica", 0.55), ("16-4", "misterio", 0.5)]

SFX = [("0", "chorreo", 0.13, 1.6), ("1+40", "burbujas", 0.24, 1.6), ("2-3", "riada", 0.12, 1.4), ("3+4", "campana", 0.35, 2.4),
       ("4+2", "campana_hundida", 0.16, 2.6), ("4", "viento", 0.35, 2.4), ("5+18", "gota", 0.55, 0.9), ("5+44", "gota", 0.6, 0.9),
       ("5+50", "obra", 0.26, 2.2), ("7-3", "motor", 0.22, 2.6), ("7+60", "riada", 0.36, 3.0), ("7+72", "burbujas", 0.25, 2.0),
       ("8-3", "tic_tac", 0.22, 3.6), ("8", "riada", 0.16, 3.4), ("9", "crujido", 0.24, 2.4), ("9+18", "viento", 0.5, 2.0),
       ("9+64", "desague", 0.18, 2.4), ("9+146", "golpe_seco", 0.8, 0.5), ("10-3", "viento", 0.6, 1.4), ("11-3", "campana", 0.35, 2.6),
       ("11+55", "campana_hundida", 0.25, 3.0), ("12-3", "gentio", 0.24, 1.7), ("12+15", "clic_movil", 0.4, 0.25), ("12+24", "clic_movil", 0.45, 0.25),
       ("12+33", "clic_movil", 0.4, 0.25), ("12+42", "bocinas", 0.24, 1.7), ("13+28", "gota", 0.6, 0.9), ("13+31", "trueno", 0.22, 2.4),
       ("14+6", "trueno", 0.42, 3.0), ("14+55", "trueno", 0.24, 3.0), ("14+80", "riada", 0.17, 3.4), ("14+167", "golpe_seco", 0.8, 0.5),
       ("15-3", "riada", 0.26, 2.4), ("15+10", "burbujas", 0.28, 2.0), ("16+30", "campana_hundida", 0.2, 3.4), ("16>", "burbujas", 0.18, 1.4)]

AMBIENTES = [("0", "lago", 0.5), ("1+42", "bajo_agua", 0.5), ("2-3", "lago", 0.5), ("3-3", "valle", 0.6), ("5-3", "ciudad", 0.35), ("5+50", "valle", 0.35),
             ("7+62", "tormenta", 0.3), ("8-3", "lago", 0.5), ("9-3", "sequia", 0.6), ("12-3", "sequia", 0.35), ("13-3", "sequia", 0.4),
             ("14-3", "tormenta", 0.9), ("15-3", "bajo_agua", 0.6), ("16-4", "lago", 0.5)]


def main() -> None:
    lineas = json.loads((PUB / "linea_tiempo.json").read_text())

    def f(m: str) -> int:  # misma sintaxis que tipos.ts
        n, fin, d = re.fullmatch(r"(\d+)(>)?([+-]\d+)?", m).groups()
        if n == "0":
            return int(d or 0)
        ln = lineas[int(n) - 1]
        return round((ln["fin"] if fin else ln["ini"]) * 30) + int(d or 0)

    total = round(lineas[-1]["fin"] * 30) + COLA
    ini = [f(t[0]) for t in TOMAS] + [total]
    oculto = {q: {"oculto": True} for q in ("chispa", "topo", "bit")}
    nuevo = {
        "titulo": "La iglesia que pasó 60 años bajo el agua (Sau)",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "7+62", "fuerza": 0.9}, {"t": "14+6", "fuerza": 0.6}, {"t": "9+146", "fuerza": 0.5}],
        "noche": [], "cola": COLA, "bandas": [], "mundos": [], "acciones": {}, "estados": [], "pantallas": [], "vestuario": [],
        "pintados": [{"t": t, "plano": n} for t, n, *_ in TOMAS],
        "tomas": [{"t": t, "tam": tam, "x": 540, "y": 960, "mov": mov, "pos": oculto} for t, _, tam, mov, _ in TOMAS],
        "subtitulos_sombra": True,
        "elementos": ELEMENTOS,
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "sfx": [{"t": t, "fx": n, "vol": v, "dur": d} for t, n, v, d in SFX],
            "musica": {"estilo": "misterio", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": t, "lugar": lg, "nivel": n} for t, lg, n in AMBIENTES],
        },
    }
    (PUB / "episodio.json").write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {ini[k]}-{ini[k + 1]} | `{n}` | {tam} | {q} |" for k, (t, n, tam, _, q) in enumerate(TOMAS))
    (RAIZ / "episodios/short-14-iglesia-sau/planificacion.md").write_text(
        "# Short 14 · planificación (2D pintado)\n\nCada toma es un plano de `animacion/src/mascotas/sau_planos.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
