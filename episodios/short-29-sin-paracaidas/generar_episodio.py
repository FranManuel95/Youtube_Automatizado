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
    ("2-3", "sal_cara", "primer", "mano", "2 · su cara llena la pantalla: mira abajo"),
    ("2+18", "sal_alto", "gran_general", "dolly_out", "2 · la cámara se aleja: el avión ardiendo, diminuto · 5.500 METROS"),
    ("3-3", "sal_edad", "primer", "mano", "3 · su cara, con el fuego delante · ALEMANIA, 1944"),
    ("3+42", "sal_solo", "gran_general", "fija", "3 · solo en la punta del avión"),
    ("3+80", "sal_pies", "medio", "mano", "3 · las llamas le ganan sitio"),
    ("4-3", "sal_busca", "general", "travelling", "4 · «¿Y el paracaídas?», en off: él mira adentro y la cámara va hasta donde cuelga"),
    ("5-3", "sal_mochila", "detalle", "fija", "5 · el paracaídas, en llamas"),
    ("6-3", "sal_quema", "primer", "mano", "6 · mira el fuego"),
    ("6+41", "sal_abajo", "detalle", "dolly_in", "6 · lo que ve él: sus botas y nada debajo"),
    ("7-3", "sal_suelta", "detalle", "fija", "7 · la mano se abre"),
    ("7+14", "sal_cae1", "general", "mano", "7 · cae; la cola en llamas se queda arriba"),
    ("8-3", "sal_cae2", "medio", "mano", "8 · cae de cara a nosotros"),
    ("8+38", "sal_cae3", "gran_general", "fija", "8 · diminuto delante de la luna"),
    ("8+62", "sal_caecara", "primer", "mano", "8 · la cara, contra el viento"),
    ("9-3", "sal_ramas", "general", "travelling", "9 · rompe seis ramas"),
    ("9+72", "sal_nieve", "general", "mano", "9 · la nieve lo recoge y queda un hoyo"),
    ("10-3", "sal_asoman", "medio", "mano", "10 · Topo y Chispa se asoman al hoyo (su único plano)"),
    ("11-3", "sal_mueve", "medio", "mano", "11 · un brazo, el otro, la pierna"),
    ("12-3", "sal_vivo", "primer", "mano", "12 · «¡Está vivo!», en off: su cara sale de la nieve, riendo"),
    ("13-3", "sal_mira", "general", "mano", "13 · señala la luz que se aleja en el cielo"),
    ("13+36", "sal_cojea", "medio", "mano", "13 · da un paso: ¡AY!"),
    ("14-3", "sal_captura", "general", "mano", "14 · dos soldados lo alumbran con linternas"),
    ("14+33", "sal_nadie", "medio", "mano", "14 · lo cuenta con las manos; no se lo creen"),
    ("15-3", "sal_restos", "general", "travelling", "15 · cavan junto a la cola del avión"),
    ("15+50", "sal_halla", "detalle", "fija", "15 · sacan el paracaídas quemado"),
    ("15+100", "sal_pasma", "medio", "mano", "15 · se quedan con la boca abierta"),
    ("16-3", "sal_demas", "primer", "fija", "16 · «¿Y los demás?», en off: su cara, serio, ante los cascos"),
    ("17-3", "sal_siete", "medio", "fija", "17 · siete cascos; cuatro se quedan en sombra"),
    ("18-3", "sal_firma", "detalle", "fija", "18 · le sellan el papel"),
    ("18+50", "sal_ensena", "medio", "mano", "18 · lo enseña, feliz"),
    ("18>-4", "sal_final", "general", "mano", "cierre · vuelve al fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "3", "hasta": "3+40", "texto": "ALEMANIA, 1944", "sub": "24 de marzo, de noche", "y": 170},
    {"tipo": "siguenos", "desde": "18>-2", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

MUSICA = [("0", "tension", 0.85), ("3+42", "misterio", 0.45), ("3+80", "tension", 0.8), ("4-3", "misterio", 0.25), ("5-3", "tension", 0.8), ("6-3", "tension", 0.6), ("6+41", "misterio", 0.1),
          ("7+14", "tension", 0.9), ("9-3", "aventura", 0.85), ("9+80", "misterio", 0.0), ("10-3", "misterio", 0.15), ("11-3", "misterio", 0.35), ("12-3", "epica", 0.85), ("13+36", "misterio", 0.3), ("14-3", "tension", 0.6), ("14+33", "misterio", 0.35),
          ("15-3", "misterio", 0.5), ("15+50", "epica", 0.6), ("16-3", "misterio", 0.15), ("18-3", "epica", 0.65), ("18>-4", "tension", 0.85)]

SFX = [("0", "viento", 0.4, 1.7), ("0+9", "golpe_seco", 0.3, 0.4), ("2+18", "viento", 0.3, 1.4), ("3+80", "crujido", 0.12, 1.1), ("5-3", "crujido", 0.14, 0.7), ("6+43", "corazon", 0.3, 0.5), ("6+57", "corazon", 0.35, 0.5),
       ("6>+4", "corazon", 0.4, 0.5), ("7+14", "viento", 0.6, 1.4), ("8-3", "viento", 0.45, 1.3), ("8+62", "viento", 0.5, 1.0),
       ("9+5", "crujido", 0.2, 0.6), ("9+5", "golpe_seco", 0.5, 0.4), ("9+16", "golpe_seco", 0.5, 0.4), ("9+27", "crujido", 0.2, 0.6), ("9+27", "golpe_seco", 0.5, 0.4), ("9+38", "golpe_seco", 0.5, 0.4), ("9+49", "crujido", 0.2, 0.6), ("9+49", "golpe_seco", 0.5, 0.4), ("9+60", "golpe_seco", 0.5, 0.4),
       ("9+83", "golpe_seco", 0.9, 0.5), ("11+2", "golpe_seco", 0.25, 0.3), ("11+37", "golpe_seco", 0.25, 0.3), ("11+75", "golpe_seco", 0.25, 0.3), ("12-3", "vitores", 0.14, 1.3), ("13+48", "golpe_seco", 0.5, 0.4), ("14-3", "clic_movil", 0.5, 0.3),
       ("15+12", "golpe_seco", 0.2, 0.3), ("15+30", "golpe_seco", 0.2, 0.3), ("15+54", "golpe_seco", 0.4, 0.4), ("18+16", "golpe_seco", 0.6, 0.4), ("18>-4", "viento", 0.45, 1.5)]

AMBIENTES = [("0", "avion", 0.7), ("2+18", "avion", 0.5), ("3-3", "avion", 0.6), ("4-3", "avion", 0.5), ("6+41", "cielo", 0.4), ("7+14", "cielo", 0.9), ("9-3", "cielo", 0.6), ("9+84", "barrio_noche", 0.12),
             ("12-3", "barrio_noche", 0.2), ("14+33", "casa", 0.35), ("15-3", "barrio", 0.3), ("15+100", "casa", 0.35), ("16-3", "barrio", 0.2), ("18-3", "casa", 0.35), ("18>-4", "avion", 0.75)]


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
        "golpes": [{"t": "5-3", "fuerza": 0.4}, {"t": "7+14", "fuerza": 0.4}, {"t": "9+5", "fuerza": 0.5}, {"t": "9+27", "fuerza": 0.5}, {"t": "9+83", "fuerza": 0.9}, {"t": "13+48", "fuerza": 0.4}, {"t": "18+16", "fuerza": 0.5}],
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
