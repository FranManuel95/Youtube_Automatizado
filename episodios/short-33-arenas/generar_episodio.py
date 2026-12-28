"""Short 33 v2 «historia primero» en corte limpio, contado en orden: atrapado en arenas movedizas (parque de Zion, 16 de febrero de 2019).

Cada toma es un plano de `animacion/src/mascotas/arenas_planos.tsx`, `arenas_planos2.tsx`, `arenas_planos3.tsx` o `arenas_planos4.tsx`, pedido por nombre en «pintados».
El decorado y los personajes están en `arenas_set.tsx`. Datos y fuentes en guion.md y guion_v2.md (el montaje de la v1, en el historial de git: 6212144).

Uso (desde la raíz): python3 episodios/short-33-arenas/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-33"
PUB = RAIZ / "animacion/public" / EP
COLA = 42

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "are_dame", "general", "mano", "1 · fotograma 0: de día, ella con la pierna metida en la arena (en corte) y él tendiéndole la mano; se rozan y ella se escurre"),
    ("2-3", "are_fueella", "primer", "mano", "2 · la cara de ella, con el agua subiendo · HISTORIA REAL, Parque de Zion, 2019"),
    ("2+31", "are_pareja", "gran_general", "fija", "2 · el cañón entero: la pareja en el arroyo y sus mochilas en la orilla"),
    ("2+70", "are_botaella", "detalle", "fija", "2 · su bota, muy de cerca: la arena se cierra por los dos lados y tira"),
    ("3-3", "are_agarra", "detalle", "fija", "3 · la mano de él agarra la muñeca de ella"),
    ("3+26", "are_saca", "general", "mano", "3 · tira y ella sale"),
    ("4-3", "are_alivio", "medio", "mano", "4 · los dos de pie, a salvo: el respiro dura un segundo"),
    ("4+20", "are_cede", "detalle", "fija", "4 · bajo el agua, el fondo cede debajo de la bota de él"),
    ("4+45", "are_hunde", "medio", "mano", "4 · y es él quien se hunde"),
    ("5-3", "are_cavan", "medio", "mano", "5 · los dos sacan arena con las manos"),
    ("5+31", "are_cierra", "detalle", "fija", "5 · en corte: el hoyo se rellena solo alrededor de la pierna"),
    ("6-3", "are_movil", "detalle", "mano", "6 · el móvil de ella, sin cobertura"),
    ("6+31", "are_ruta", "gran_general", "fija", "6 · el camino de vuelta, desde arriba · 3 HORAS"),
    ("7-3", "are_pide", "medio", "mano", "7 · cogidos de la mano: ella dice que no con la cabeza y él le señala el camino"),
    ("7+52", "are_lodeja", "primer", "dolly_in", "7 · la cara de ella"),
    ("8-3", "are_ropa", "medio", "fija", "8 · ella le echa su abrigo rojo por los hombros"),
    ("8+42", "are_seva", "general", "fija", "8 · él la mira alejarse por el cañón"),
    ("9-3", "are_anochece", "general", "fija", "9 · se hace de noche sobre él y la nieve lo cubre"),
    ("9+61", "are_tira", "medio", "mano", "9 · tira de la pierna con las dos manos"),
    ("9+95", "are_bota", "detalle", "fija", "9 · la bota, muy de cerca: la arena aprieta por los dos lados"),
    ("10-3", "are_huellas", "general", "fija", "10 · las huellas de ella se pierden cañón arriba y la nieve las tapa"),
    ("10+36", "are_reloj", "detalle", "fija", "10 · su reloj, con nieve · 8 HORAS"),
    ("11-3", "are_vacio", "general", "dolly_in", "11 · por encima de su hombro: el cañón, vacío"),
    ("12-3", "are_pesan", "primer", "mano", "12 · los párpados, enormes, bajan"),
    ("12+45", "are_parpados", "general", "fija", "12 · lo que ve él: el cañón se cierra"),
    ("13-3", "are_secae", "general", "mano", "13 · cae de espaldas al agua"),
    ("14-3", "are_palo", "detalle", "fija", "14 · clava un palo en el fondo"),
    ("14+29", "are_aguanta", "medio", "mano", "14 · se sujeta al palo, temblando"),
    ("14+66", "are_muerto", "primer", "dolly_in", "14 · su cara, helada"),
    ("15-3", "are_luz", "primer", "mano", "15 · una luz le da en la cara"),
    ("15+27", "are_alguien", "gran_general", "fija", "15 · al fondo del cañón, una figura con un frontal"),
    ("15+58", "are_vecosas", "general", "mano", "15 · en un marco de nube, lo de antes: tres figuras de nieve lo saludan y él alarga la mano"),
    ("15+100", "are_noestan", "medio", "fija", "15 · se deshacen en copos: no había nadie"),
    ("16-3", "are_miran", "medio", "fija", "16 · Topo y Chispa miran desde detrás de una roca (su único plano)"),
    ("16+38", "are_toca", "detalle", "fija", "16 · un guante le agarra la mano"),
    ("17-1", "are_esreal", "medio", "mano", "17 · el rescatador, a su lado"),
    ("17+31", "are_dice", "primer", "mano", "17 · la cara del rescatador, con el frontal"),
    ("17+62", "are_llego", "general", "mano", "17 · ella sale del cañón y se agarra al cartel del principio de la ruta"),
    ("18-3", "are_hipotermia", "medio", "mano", "18 · los guardas la envuelven en una manta; tirita"),
    ("18+46", "are_consiguio", "primer", "fija", "18 · lo de antes: ella con el teléfono, por fin con cobertura"),
    ("19-3", "are_tiran", "general", "mano", "19 · cuatro rescatadores tiran; la pierna no se mueve"),
    ("19+42", "are_horas", "detalle", "fija", "19 · la pierna, con la cinta y la pala · 1 HORA, 2 HORAS"),
    ("20-1", "are_sale", "general", "mano", "20 · la pierna sale de golpe"),
    ("21-3", "are_lasaca", "general", "mano", "21 · el mismo encuadre del principio: esta vez la agarra y la saca"),
    ("21+53", "are_camina", "general", "travelling", "21 · ella, sola, de noche, contra la ventisca"),
    ("21+98", "are_rojo", "medio", "dolly_in", "21 · él, ya fuera, se toca la ropa roja que ella le dejó"),
    ("21>+14", "are_antes", "general", "mano", "cierre · los instantes de antes del fotograma 0: él llega y tiende la mano (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "2-2", "hasta": "2+72", "texto": "HISTORIA REAL", "sub": "Parque de Zion, EE. UU., 2019", "y": 170},
    {"tipo": "siguenos", "desde": "21+104", "texto": "¿Más historias que *YA PASARON*?", "y": 108},
]

# empieza arriba, cede un segundo al salir ella, crece hasta la caída, casi silencio hasta saber si es real, y se abre con «Ella había llegado»
MUSICA = [("0", "tension", 0.85), ("3-3", "tension", 0.95), ("4-3", "epica", 0.4), ("4+20", "tension", 0.35), ("4+45", "tension", 0.85), ("5-3", "tension", 0.65), ("6-3", "misterio", 0.4), ("6+31", "misterio", 0.5),
          ("7-3", "misterio", 0.3), ("8-3", "misterio", 0.4), ("8+42", "misterio", 0.5), ("9-3", "tension", 0.45), ("9+61", "tension", 0.65), ("10-3", "misterio", 0.45), ("10+36", "tension", 0.6), ("11-3", "misterio", 0.25),
          ("12-3", "misterio", 0.15), ("13-1", "tension", 0.75), ("13+19", "tension", 0.95), ("14+29", "tension", 0.65), ("14>+3", "misterio", 0.0), ("15-3", "misterio", 0.25), ("15+58", "misterio", 0.45), ("16-3", "misterio", 0.15),
          ("17-1", "epica", 0.45), ("17+62", "epica", 0.7), ("18-3", "epica", 0.45), ("19-3", "tension", 0.65), ("19+42", "tension", 0.75), ("20-1", "epica", 0.95), ("21-3", "epica", 0.55), ("21+53", "epica", 0.6),
          ("21+98", "epica", 0.75), ("21>+14", "tension", 0.6)]

SFX = [("0+1", "chorreo", 0.3, 0.8), ("0+14", "desague", 0.3, 0.7), ("2+0", "chapuzon", 0.35, 0.8), ("2+72", "desague", 0.35, 1.1), ("3+4", "golpe_seco", 0.55, 0.3), ("3+31", "chapuzon", 0.45, 0.8),
       ("4+0", "chorreo", 0.2, 0.6), ("4+22", "crujido", 0.35, 0.6), ("4+26", "desague", 0.3, 0.7), ("4+47", "chapuzon", 0.5, 0.9), ("5+2", "chorreo", 0.25, 0.9), ("5+36", "desague", 0.35, 1.2), ("6+0", "clic_movil", 0.4, 0.2),
       ("6+14", "monitor_pip", 0.12, 0.16), ("6+34", "papel", 0.2, 0.5), ("7+0", "chorreo", 0.12, 1.2), ("8+4", "tela", 0.35, 0.7), ("8+46", "chorreo", 0.14, 0.9), ("9+4", "viento", 0.25, 1.4), ("9+34", "viento", 0.3, 1.2),
       ("9+66", "desague", 0.22, 0.8), ("9+97", "crujido", 0.28, 0.6), ("10+0", "viento", 0.28, 1.2), ("10+38", "tic_tac", 0.4, 1.2), ("11+4", "viento", 0.35, 1.3), ("12+0", "corazon", 0.35, 0.5), ("12+24", "corazon", 0.3, 0.5),
       ("12+50", "corazon", 0.25, 0.5), ("12+76", "corazon", 0.18, 0.5), ("13+19", "chapuzon", 0.65, 1.2), ("13+21", "hielo", 0.3, 0.9), ("14+7", "golpe_seco", 0.8, 0.5), ("14+8", "crujido", 0.35, 0.6), ("14+34", "crujido", 0.22, 0.9),
       ("14+70", "corazon", 0.35, 0.5), ("15+2", "corazon", 0.28, 0.5), ("15+29", "chorreo", 0.14, 0.6), ("15+60", "campana", 0.12, 1.4), ("15+104", "viento", 0.35, 1.1), ("16+2", "corazon", 0.3, 0.5), ("16+58", "golpe_seco", 0.5, 0.35),
       ("17+2", "campana", 0.16, 1.2), ("17+66", "viento", 0.22, 0.9), ("17+78", "golpe_seco", 0.3, 0.3), ("18+2", "tela", 0.3, 0.7), ("18+50", "monitor_pip", 0.14, 0.16), ("18+54", "monitor_pip", 0.14, 0.16), ("18+58", "monitor_pip", 0.14, 0.16),
       ("19+2", "crujido", 0.28, 0.7), ("19+22", "crujido", 0.28, 0.7), ("19+44", "tic_tac", 0.3, 1.5), ("19+70", "desague", 0.25, 0.8), ("20+0", "chapuzon", 0.62, 1.2), ("20+2", "desague", 0.3, 0.7), ("20+9", "vitores", 0.22, 0.9),
       ("21+0", "golpe_seco", 0.4, 0.3), ("21+9", "chapuzon", 0.45, 0.9), ("21+56", "viento", 0.35, 1.3), ("21+106", "tela", 0.16, 0.6), ("21>+16", "chorreo", 0.3, 0.9)]

AMBIENTES = [("0", "arroyo", 0.5), ("2+70", "bajo_agua", 0.35), ("3-3", "arroyo", 0.5), ("4+20", "bajo_agua", 0.35), ("4+45", "arroyo", 0.45), ("5+31", "bajo_agua", 0.3), ("6-3", "arroyo", 0.35), ("9+20", "canon_nieve", 0.5),
             ("9+95", "bajo_agua", 0.35), ("10-3", "canon_nieve", 0.5), ("12-3", "canon_nieve", 0.25), ("13-3", "canon_nieve", 0.55), ("14>+3", "canon_nieve", 0.3), ("16+38", "canon_nieve", 0.4), ("19+42", "bajo_agua", 0.25),
             ("20-1", "canon_nieve", 0.45), ("21-3", "arroyo", 0.4), ("21+53", "canon_nieve", 0.55), ("21+98", "canon_nieve", 0.3), ("21>+14", "arroyo", 0.5)]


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
    assert ini == sorted(ini), "tomas desordenadas"
    oculto = {q: {"oculto": True} for q in ("chispa", "topo", "bit")}
    nuevo = {
        "titulo": "¡Dame la mano!",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "3+4", "fuerza": 0.4}, {"t": "4+47", "fuerza": 0.6}, {"t": "13+19", "fuerza": 1.0}, {"t": "14+7", "fuerza": 0.8}, {"t": "16+58", "fuerza": 0.4}, {"t": "20+0", "fuerza": 0.9}],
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
    (RAIZ / "episodios/short-33-arenas/planificacion.md").write_text(
        "# Short 33 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/arenas_planos.tsx`, `arenas_planos2.tsx`, `arenas_planos3.tsx` o `arenas_planos4.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
