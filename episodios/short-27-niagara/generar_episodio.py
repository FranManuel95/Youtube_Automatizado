"""Short 27 «historia primero» en corte limpio: el niño que cayó por el Niágara (9 de julio de 1960).

Cada toma es un plano de `animacion/src/mascotas/niagara_planos.tsx` (hasta el borde) o `niagara_abajo.tsx`, pedido por nombre en «pintados».
El decorado con estados está en `niagara_set.tsx`. Datos y fuentes en guion.md. Mismo motor y misma sintaxis de marcas que los Shorts 25 y 26.

Uso (desde la raíz): python episodios/short-27-niagara/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-27"
PUB = RAIZ / "animacion/public" / EP
COLA = 42

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "nia_f0", "gran_general", "mano", "1 · fotograma 0: el borde del Niágara en corte; el río se lleva al niño con los pies por delante"),
    ("2-3", "nia_cara", "primer", "mano", "2 · su cara, en el agua: ve el vacío"),
    ("2+27", "nia_borde", "gran_general", "dolly_out", "2 · la catarata entera; él, un punto naranja · 50 METROS"),
    ("3-3", "nia_chispa", "medio", "mano", "3 · Chispa en la orilla: «¿Y qué hace ahí?»"),
    ("4-3", "nia_barca", "general", "travelling", "4 · antes: los tres en la barca, al fondo la bruma"),
    ("4+41", "nia_amigo", "medio", "dolly_in", "4 · el amigo de la familia, al timón"),
    ("5-3", "nia_helice", "detalle", "fija", "5 · bajo el agua: la hélice da en la roca"),
    ("5+46", "nia_arrastra", "general", "travelling", "5 · sin motor, el río se los lleva hacia el borde"),
    ("6-3", "nia_rema", "medio", "mano", "6 · el hombre a los remos"),
    ("6+43", "nia_cuentas", "detalle", "fija", "6 · 3 PERSONAS, 2 CHALECOS"),
    ("7-3", "nia_lleva", "medio", "mano", "7 · el niño lleva uno"),
    ("7+44", "nia_pone", "primer", "mano", "7 · el hombre le pone el otro a la hermana"),
    ("8-3", "nia_vuelca", "general", "mano", "8 · la barca da la vuelta en los rápidos"),
    ("9-3", "nia_brazo", "general", "travelling", "9 · alguien se asoma por el muro y alarga el brazo"),
    ("9+58", "nia_pulgar", "detalle", "mano", "9 · las dos manos: resbala y se agarra al pulgar"),
    ("10-3", "nia_chispa2", "medio", "mano", "10 · Chispa señala el agua: «¿Y el niño?»"),
    ("11-3", "nia_pasa", "general", "travelling", "11 · pasa de largo, la mano no llega, y se va por el borde"),
    ("12-3", "nia_caida", "medio", "mano", "12 · cae junto a una regla: de 0 a 50 metros"),
    ("12+37", "nia_rocas", "gran_general", "mano", "12 · las rocas del fondo, con la silueta de una casa encima"),
    ("13-3", "nia_topo", "medio", "dolly_in", "13 · Topo entre la niebla: «De ahí no sale nadie… ¿no?»"),
    ("14-3", "nia_barco", "general", "travelling", "14 · el barco de turistas; una persona señala"),
    ("14+52", "nia_naranja", "detalle", "mano", "14 · por los prismáticos: algo naranja que flota"),
    ("15-3", "nia_vivo", "primer", "dolly_in", "15 · saca la cabeza y tose"),
    ("16-3", "nia_lanza", "general", "mano", "16 · primer flotador: se queda corto · EL PRIMERO, sin barril"),
    ("16+60", "nia_falla", "medio", "mano", "16 · segundo: demasiado lejos"),
    ("16+97", "nia_tercera", "primer", "mano", "16 · y el tercero le cae encima"),
    ("17-3", "nia_traga", "medio", "dolly_in", "17 · en cubierta, con una manta, suelta medio río"),
    ("17+50", "nia_agua", "primer", "dolly_in", "17 · le dan un vaso de agua"),
    ("18-3", "nia_topo2", "medio", "dolly_in", "18 · Topo ve el sombrero en el agua"),
    ("19-3", "nia_solo", "detalle", "dolly_in", "19 · el sombrero, solo"),
    ("19+34", "nia_hermana", "primer", "dolly_in", "19 · ella, con el chaleco puesto y el sombrero en las manos"),
    ("20-3", "nia_muelle", "medio", "mano", "20 · esa mañana, en el muelle: le abrochan el chaleco"),
    ("20+42", "nia_final", "general", "dolly_out", "20 · su cara en el agua → se abre hasta el fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "4", "hasta": "4+38", "texto": "9 DE JULIO DE 1960", "sub": "río Niágara", "y": 230},
    {"tipo": "cartela", "desde": "16+2", "hasta": "16+57", "texto": "EL PRIMERO", "sub": "en sobrevivir sin barril", "y": 170},
    {"tipo": "siguenos", "desde": "20>-20", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

MUSICA = [("0", "tension", 0.8), ("3-3", "misterio", 0.4), ("4-3", "aventura", 0.55), ("5+14", "tension", 0.75), ("7-3", "misterio", 0.4), ("8-3", "tension", 0.9), ("10-3", "misterio", 0.25), ("11-3", "tension", 0.6),
          ("11+36", "misterio", 0.08), ("12-3", "tension", 0.85), ("13-3", "misterio", 0.2), ("14-3", "misterio", 0.45), ("15-3", "epica", 0.8), ("16-3", "aventura", 0.6), ("16+124", "epica", 0.8), ("17-3", "aventura", 0.45),
          ("18-3", "misterio", 0.15), ("19-3", "misterio", 0.35), ("20-3", "epica", 0.4), ("20+42", "tension", 0.55)]

SFX = [("0", "riada", 0.35, 1.4), ("2-3", "burbujas", 0.3, 0.9), ("2+27", "riada", 0.3, 1.5), ("2+42", "golpe_seco", 0.4, 0.5), ("4-3", "motor", 0.16, 1.6), ("4+41", "motor", 0.14, 1.3),
       ("5-3", "burbujas", 0.35, 0.8), ("5+14", "golpe_seco", 0.7, 0.5), ("5+14", "crujido", 0.35, 0.9), ("5+46", "riada", 0.45, 1.6), ("6", "chorreo", 0.25, 1.2), ("6+56", "golpe_seco", 0.35, 0.3), ("6+60", "golpe_seco", 0.35, 0.3), ("6+64", "golpe_seco", 0.35, 0.3), ("6+82", "golpe_seco", 0.35, 0.4),
       ("7+80", "clic_movil", 0.3, 0.3), ("8+3", "chapuzon", 0.5, 1.4), ("8+6", "golpe_seco", 0.45, 0.4), ("9-3", "riada", 0.3, 1.6), ("9+75", "golpe_seco", 0.35, 0.4), ("9+107", "golpe_seco", 0.5, 0.4),
       ("11-3", "riada", 0.35, 1.3), ("11+36", "viento", 0.35, 0.9), ("12-3", "viento", 0.5, 1.3), ("12+47", "chapuzon", 0.55, 1.5), ("12+47", "golpe_seco", 0.5, 0.5), ("12+64", "golpe_seco", 0.35, 0.4), ("13+12", "gota", 0.1, 0.8), ("13+34", "gota", 0.1, 0.8),
       ("14+72", "golpe_seco", 0.3, 0.4), ("15-3", "chapuzon", 0.4, 1.0), ("15+18", "vitores", 0.12, 1.3), ("16+13", "viento", 0.18, 0.8), ("16+50", "chapuzon", 0.32, 0.9), ("16+80", "chapuzon", 0.32, 0.9),
       ("16+125", "golpe_seco", 0.4, 0.4), ("16+125", "chapuzon", 0.25, 1.0), ("16+136", "vitores", 0.16, 1.6), ("17+5", "chorreo", 0.4, 1.3), ("17+76", "campana", 0.12, 0.9), ("20+25", "clic_movil", 0.35, 0.3), ("20+42", "riada", 0.4, 1.8)]

AMBIENTES = [("0", "rio", 0.6), ("4-3", "lago", 0.5), ("5-3", "bajo_agua", 0.5), ("5+46", "rio", 0.65), ("6+43", "rio", 0.25), ("7-3", "rio", 0.55), ("9+58", "rio", 0.4), ("11-3", "rio", 0.65), ("12-3", "rio", 0.8), ("13-3", "rio", 0.28),
             ("14-3", "lago", 0.6), ("17-3", "lago", 0.4), ("18-3", "lago", 0.25), ("20-3", "lago", 0.45), ("20+42", "rio", 0.6)]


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
        "titulo": "El niño que cayó por el Niágara",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "2+42", "fuerza": 0.4}, {"t": "5+14", "fuerza": 0.8}, {"t": "8+4", "fuerza": 0.7}, {"t": "9+107", "fuerza": 0.5}, {"t": "12+47", "fuerza": 0.9}, {"t": "15-3", "fuerza": 0.4}, {"t": "16+125", "fuerza": 0.5}],
        "noche": [], "cola": COLA, "bandas": [], "mundos": [], "acciones": {}, "estados": [], "pantallas": [], "vestuario": [],
        "pintados": [{"t": t, "plano": n} for t, n, *_ in TOMAS],
        "tomas": [{"t": t, "tam": tam, "x": 540, "y": 960, "mov": mov, "pos": oculto} for t, _, tam, mov, _ in TOMAS],
        "subtitulos_sombra": True, "subtitulos_y": 1455, "subtitulos_corte": 38,
        "elementos": ELEMENTOS,
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "sfx": [{"t": t, "fx": n, "vol": v, "dur": d} for t, n, v, d in SFX],
            "musica": {"estilo": "tension", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": t, "lugar": lg, "nivel": n} for t, lg, n in AMBIENTES],
        },
    }
    (PUB / "episodio.json").write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {ini[k]}-{ini[k + 1]} | `{n}` | {tam} | {q} |" for k, (t, n, tam, _, q) in enumerate(TOMAS))
    (RAIZ / "episodios/short-27-niagara/planificacion.md").write_text(
        "# Short 27 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/niagara_planos.tsx` o `niagara_abajo.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
