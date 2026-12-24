"""Short 29 «historia primero» en corte limpio: el salto sin paracaídas (Alemania, 24 de marzo de 1944).

Cada toma es un plano de `animacion/src/mascotas/salto_planos.tsx` (hasta la nieve) o `salto_tierra.tsx`, pedido por nombre en «pintados».
El decorado está en `salto_set.tsx`. Datos y fuentes en guion.md.

Uso (desde la raíz): python episodios/short-29-sin-paracaidas/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-29"
PUB = RAIZ / "animacion/public" / EP
COLA = 42

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "sal_f0", "general", "mano", "1 · fotograma 0: encogido en el borde de la cola; el fuego llega por detrás; un pie resbala al vacío"),
    ("2-3", "sal_cara", "primer", "mano", "2 · su cara: mira abajo"),
    ("2+18", "sal_alto", "gran_general", "dolly_out", "2 · la cámara se aleja: el avión ardiendo, diminuto · 5.500 METROS"),
    ("3-3", "sal_chispa", "medio", "mano", "3 · Chispa, encima de la cola"),
    ("4-3", "sal_arde", "general", "travelling", "4 · el avión en corte: el fuego corre por dentro hacia él"),
    ("5-3", "sal_topo", "medio", "mano", "5 · Topo, dentro, busca el paracaídas"),
    ("6-3", "sal_mochila", "detalle", "fija", "6 · el paracaídas, colgado y en llamas"),
    ("7-3", "sal_edad", "primer", "mano", "7 · su cara, con el fuego delante"),
    ("7+40", "sal_solo", "gran_general", "fija", "7 · solo en la punta del avión"),
    ("7+77", "sal_pies", "medio", "mano", "7 · las llamas le ganan sitio"),
    ("8-3", "sal_topo2", "medio", "dolly_in", "8 · Topo: «¿salta?»"),
    ("9-3", "sal_quema", "primer", "mano", "9 · mira el fuego"),
    ("9+42", "sal_abajo", "detalle", "dolly_in", "9 · lo que ve él: sus botas y nada debajo"),
    ("10-3", "sal_suelta", "detalle", "fija", "10 · la mano se abre"),
    ("10+14", "sal_cae1", "general", "mano", "10 · cae; la cola en llamas se queda arriba"),
    ("11-3", "sal_cae2", "medio", "mano", "11 · cae de cara a nosotros"),
    ("11+38", "sal_cae3", "gran_general", "fija", "11 · diminuto delante de la luna"),
    ("11+62", "sal_caecara", "primer", "mano", "11 · la cara, contra el viento"),
    ("12-3", "sal_chispa2", "medio", "mano", "12 · Chispa, entre las copas, lo ve venir"),
    ("13-3", "sal_ramas", "general", "travelling", "13 · rompe cuatro ramas"),
    ("13+72", "sal_nieve", "general", "mano", "13 · la nieve lo recoge y queda un hoyo"),
    ("14-3", "sal_topo3", "medio", "dolly_in", "14 · Topo, asomado al hoyo"),
    ("15-3", "sal_mueve", "medio", "mano", "15 · un brazo, el otro, la pierna"),
    ("16-3", "sal_vivo", "general", "mano", "16 · sale de la nieve con los brazos en alto"),
    ("17-3", "sal_mira", "general", "mano", "17 · señala la luz que se aleja en el cielo"),
    ("17+36", "sal_cojea", "medio", "mano", "17 · da un paso: ¡AY!"),
    ("18-3", "sal_captura", "general", "mano", "18 · dos soldados lo alumbran con linternas"),
    ("18+33", "sal_nadie", "medio", "mano", "18 · lo cuenta con las manos; no se lo creen"),
    ("19-3", "sal_restos", "general", "travelling", "19 · cavan junto a la cola del avión"),
    ("19+50", "sal_halla", "detalle", "fija", "19 · sacan el paracaídas quemado"),
    ("19+99", "sal_pasma", "medio", "mano", "19 · se quedan con la boca abierta"),
    ("20-3", "sal_topo4", "general", "dolly_in", "20 · Topo ante siete cascos"),
    ("21-3", "sal_siete", "medio", "fija", "21 · cuatro se quedan en sombra"),
    ("22-3", "sal_firma", "detalle", "fija", "22 · le sellan el papel"),
    ("22+50", "sal_ensena", "medio", "mano", "22 · lo enseña, feliz"),
    ("22>-4", "sal_final", "general", "mano", "cierre · vuelve al fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "7", "hasta": "7+38", "texto": "ALEMANIA, 1944", "sub": "24 de marzo, de noche", "y": 170},
    {"tipo": "siguenos", "desde": "22>-2", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

MUSICA = [("0", "tension", 0.85), ("3-3", "misterio", 0.35), ("4-3", "tension", 0.75), ("5-3", "misterio", 0.3), ("6-3", "tension", 0.8), ("7+40", "misterio", 0.45), ("7+77", "tension", 0.8), ("8-3", "misterio", 0.2), ("9-3", "tension", 0.6), ("9+42", "misterio", 0.1),
          ("10+14", "tension", 0.9), ("12-3", "misterio", 0.3), ("13-3", "aventura", 0.85), ("13+80", "misterio", 0.0), ("14-3", "misterio", 0.15), ("15-3", "misterio", 0.35), ("16-3", "epica", 0.85), ("17+36", "misterio", 0.3), ("18-3", "tension", 0.6), ("18+33", "misterio", 0.35),
          ("19-3", "misterio", 0.5), ("19+50", "epica", 0.6), ("20-3", "misterio", 0.2), ("22-3", "epica", 0.65), ("22>-4", "tension", 0.85)]

SFX = [("0", "viento", 0.4, 1.7), ("0+9", "golpe_seco", 0.3, 0.4), ("2+18", "viento", 0.3, 1.4), ("4-3", "crujido", 0.12, 1.2), ("6-3", "crujido", 0.14, 0.7), ("7+77", "crujido", 0.12, 1.1), ("8+20", "corazon", 0.25, 0.5), ("9+44", "corazon", 0.3, 0.5), ("9+58", "corazon", 0.35, 0.5),
       ("9>+4", "corazon", 0.4, 0.5), ("10+14", "viento", 0.6, 1.4), ("11-3", "viento", 0.45, 1.3), ("11+62", "viento", 0.5, 1.0), ("12+10", "viento", 0.2, 1.0),
       ("13+5", "crujido", 0.2, 0.6), ("13+5", "golpe_seco", 0.5, 0.4), ("13+16", "golpe_seco", 0.5, 0.4), ("13+27", "crujido", 0.2, 0.6), ("13+27", "golpe_seco", 0.5, 0.4), ("13+38", "golpe_seco", 0.5, 0.4), ("13+49", "crujido", 0.2, 0.6), ("13+49", "golpe_seco", 0.5, 0.4), ("13+60", "golpe_seco", 0.5, 0.4),
       ("13+83", "golpe_seco", 0.9, 0.5), ("15+2", "golpe_seco", 0.25, 0.3), ("15+37", "golpe_seco", 0.25, 0.3), ("15+75", "golpe_seco", 0.25, 0.3), ("16-3", "vitores", 0.14, 1.3), ("17+48", "golpe_seco", 0.5, 0.4), ("18-3", "clic_movil", 0.5, 0.3),
       ("19+12", "golpe_seco", 0.2, 0.3), ("19+30", "golpe_seco", 0.2, 0.3), ("19+54", "golpe_seco", 0.4, 0.4), ("22+16", "golpe_seco", 0.6, 0.4), ("22>-4", "viento", 0.45, 1.5)]

AMBIENTES = [("0", "avion", 0.7), ("2+18", "avion", 0.5), ("3-3", "avion", 0.45), ("4-3", "avion", 0.65), ("8-3", "avion", 0.45), ("9+42", "cielo", 0.4), ("10+14", "cielo", 0.9), ("12-3", "cielo", 0.4), ("13-3", "cielo", 0.6), ("13+84", "barrio_noche", 0.12),
             ("16-3", "barrio_noche", 0.2), ("18+33", "casa", 0.35), ("19-3", "barrio", 0.3), ("19+99", "casa", 0.35), ("20-3", "barrio", 0.2), ("22-3", "casa", 0.35), ("22>-4", "avion", 0.75)]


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
        "titulo": "El salto sin paracaídas",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "6-3", "fuerza": 0.4}, {"t": "10+14", "fuerza": 0.4}, {"t": "13+5", "fuerza": 0.5}, {"t": "13+27", "fuerza": 0.5}, {"t": "13+83", "fuerza": 0.9}, {"t": "17+48", "fuerza": 0.4}, {"t": "22+16", "fuerza": 0.5}],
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
    (RAIZ / "episodios/short-29-sin-paracaidas/planificacion.md").write_text(
        "# Short 29 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/salto_planos.tsx` o `salto_tierra.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
