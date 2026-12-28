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
    ("2-3", "are_fueella", "primer", "mano", "2 · la cara de ella, con el agua subiendo"),
    ("2+26", "are_botaella", "detalle", "fija", "2 · su bota, muy de cerca: la arena se cierra por los dos lados y tira"),
    ("2+58", "are_agarra", "detalle", "fija", "2 · la mano de él agarra la muñeca de ella"),
    ("2+78", "are_saca", "general", "mano", "2 · tira y ella sale"),
    ("3-3", "are_alivio", "medio", "mano", "3 · los dos de pie, a salvo: el respiro dura un segundo"),
    ("3+20", "are_cede", "detalle", "fija", "3 · bajo el agua, el fondo cede debajo de la bota de él"),
    ("3+45", "are_hunde", "medio", "mano", "3 · y es él quien se hunde"),
    ("4-3", "are_cavan", "medio", "mano", "4 · los dos sacan arena con las manos · PARQUE DE ZION, 2019"),
    ("4+31", "are_cierra", "detalle", "fija", "4 · en corte: el hoyo se rellena solo alrededor de la pierna"),
    ("5-3", "are_movil", "detalle", "mano", "5 · el móvil de ella, sin cobertura"),
    ("5+31", "are_ruta", "gran_general", "fija", "5 · el camino de vuelta, desde arriba · 3 HORAS"),
    ("6-3", "are_pide", "medio", "mano", "6 · cogidos de la mano: ella dice que no con la cabeza y él le señala el camino"),
    ("6+52", "are_lodeja", "primer", "dolly_in", "6 · la cara de ella"),
    ("7-3", "are_ropa", "medio", "fija", "7 · ella le echa su abrigo rojo por los hombros"),
    ("7+42", "are_seva", "general", "fija", "7 · él la mira alejarse por el cañón"),
    ("8-3", "are_anochece", "general", "fija", "8 · se hace de noche sobre él y la nieve lo cubre"),
    ("8+61", "are_tira", "medio", "mano", "8 · tira de la pierna con las dos manos"),
    ("8+95", "are_bota", "detalle", "fija", "8 · la bota, muy de cerca: la arena aprieta por los dos lados"),
    ("9-3", "are_huellas", "general", "fija", "9 · las huellas de ella se pierden cañón arriba y la nieve las tapa"),
    ("9+36", "are_reloj", "detalle", "fija", "9 · su reloj, con nieve · 8 HORAS"),
    ("10-3", "are_vacio", "general", "dolly_in", "10 · por encima de su hombro: el cañón, vacío"),
    ("11-3", "are_pesan", "primer", "mano", "11 · los párpados, enormes, bajan"),
    ("11+45", "are_parpados", "general", "fija", "11 · lo que ve él: el cañón se cierra"),
    ("12-3", "are_secae", "general", "mano", "12 · cae de espaldas al agua"),
    ("13-3", "are_palo", "detalle", "fija", "13 · clava un palo en el fondo"),
    ("13+29", "are_aguanta", "medio", "mano", "13 · se sujeta al palo, temblando"),
    ("13+66", "are_muerto", "primer", "dolly_in", "13 · su cara, helada"),
    ("14-3", "are_luz", "primer", "mano", "14 · una luz le da en la cara"),
    ("14+27", "are_alguien", "gran_general", "fija", "14 · al fondo del cañón, una figura con un frontal"),
    ("14+58", "are_vecosas", "general", "mano", "14 · en un marco de nube, lo de antes: tres figuras de nieve lo saludan y él alarga la mano"),
    ("14+100", "are_noestan", "medio", "fija", "14 · se deshacen en copos: no había nadie"),
    ("15-3", "are_miran", "medio", "fija", "15 · Topo y Chispa miran desde detrás de una roca (su único plano)"),
    ("15+38", "are_toca", "detalle", "fija", "15 · un guante le agarra la mano"),
    ("16-1", "are_esreal", "medio", "mano", "16 · el rescatador, a su lado"),
    ("16+31", "are_dice", "primer", "mano", "16 · la cara del rescatador, con el frontal"),
    ("16+62", "are_llego", "general", "mano", "16 · ella sale del cañón y se agarra al cartel del principio de la ruta"),
    ("17-3", "are_hipotermia", "medio", "mano", "17 · los guardas la envuelven en una manta; tirita"),
    ("17+46", "are_consiguio", "primer", "fija", "17 · lo de antes: ella con el teléfono, por fin con cobertura"),
    ("18-3", "are_tiran", "general", "mano", "18 · cuatro rescatadores tiran; la pierna no se mueve"),
    ("18+42", "are_horas", "detalle", "fija", "18 · la pierna, con la cinta y la pala · 1 HORA, 2 HORAS"),
    ("19-1", "are_sale", "general", "mano", "19 · la pierna sale de golpe"),
    ("20-3", "are_lasaca", "general", "mano", "20 · el mismo encuadre del principio: esta vez la agarra y la saca"),
    ("20+53", "are_camina", "general", "travelling", "20 · ella, sola, de noche, contra la ventisca"),
    ("20+98", "are_rojo", "medio", "dolly_in", "20 · él, ya fuera, se toca la ropa roja que ella le dejó"),
    ("20>+14", "are_antes", "general", "mano", "cierre · los instantes de antes del fotograma 0: él llega y tiende la mano (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "4-1", "hasta": "4+68", "texto": "PARQUE DE ZION, 2019", "sub": "Estados Unidos", "y": 170},
    {"tipo": "siguenos", "desde": "20+104", "texto": "¿Más historias que *YA PASARON*?", "y": 108},
]

# empieza arriba, cede un segundo al salir ella, crece hasta la caída, casi silencio hasta saber si es real, y se abre con «Ella había llegado»
MUSICA = [("0", "tension", 0.85), ("2+58", "tension", 0.95), ("3-3", "epica", 0.4), ("3+20", "tension", 0.35), ("3+45", "tension", 0.85), ("4-3", "tension", 0.65), ("5-3", "misterio", 0.4), ("5+31", "misterio", 0.5),
          ("6-3", "misterio", 0.3), ("7-3", "misterio", 0.4), ("7+42", "misterio", 0.5), ("8-3", "tension", 0.45), ("8+61", "tension", 0.65), ("9-3", "misterio", 0.45), ("9+36", "tension", 0.6), ("10-3", "misterio", 0.25),
          ("11-3", "misterio", 0.15), ("12-1", "tension", 0.75), ("12+19", "tension", 0.95), ("13+29", "tension", 0.65), ("13>+3", "misterio", 0.0), ("14-3", "misterio", 0.25), ("14+58", "misterio", 0.45), ("15-3", "misterio", 0.15),
          ("16-1", "epica", 0.45), ("16+62", "epica", 0.7), ("17-3", "epica", 0.45), ("18-3", "tension", 0.65), ("18+42", "tension", 0.75), ("19-1", "epica", 0.95), ("20-3", "epica", 0.55), ("20+53", "epica", 0.6),
          ("20+98", "epica", 0.75), ("20>+14", "tension", 0.6)]

SFX = [("0+1", "chorreo", 0.3, 0.8), ("0+14", "desague", 0.3, 0.7), ("2+0", "chapuzon", 0.35, 0.8), ("2+27", "desague", 0.35, 1.1), ("2+62", "golpe_seco", 0.55, 0.3), ("2+82", "chapuzon", 0.45, 0.8),
       ("3+0", "chorreo", 0.2, 0.6), ("3+22", "crujido", 0.35, 0.6), ("3+26", "desague", 0.3, 0.7), ("3+47", "chapuzon", 0.5, 0.9), ("4+2", "chorreo", 0.25, 0.9), ("4+36", "desague", 0.35, 1.2), ("5+0", "clic_movil", 0.4, 0.2),
       ("5+14", "monitor_pip", 0.12, 0.16), ("5+34", "papel", 0.2, 0.5), ("6+0", "chorreo", 0.12, 1.2), ("7+4", "tela", 0.35, 0.7), ("7+46", "chorreo", 0.14, 0.9), ("8+4", "viento", 0.25, 1.4), ("8+34", "viento", 0.3, 1.2),
       ("8+66", "desague", 0.22, 0.8), ("8+97", "crujido", 0.28, 0.6), ("9+0", "viento", 0.28, 1.2), ("9+38", "tic_tac", 0.4, 1.2), ("10+4", "viento", 0.35, 1.3), ("11+0", "corazon", 0.35, 0.5), ("11+24", "corazon", 0.3, 0.5),
       ("11+50", "corazon", 0.25, 0.5), ("11+76", "corazon", 0.18, 0.5), ("12+19", "chapuzon", 0.65, 1.2), ("12+21", "hielo", 0.3, 0.9), ("13+7", "golpe_seco", 0.8, 0.5), ("13+8", "crujido", 0.35, 0.6), ("13+34", "crujido", 0.22, 0.9),
       ("13+70", "corazon", 0.35, 0.5), ("14+2", "corazon", 0.28, 0.5), ("14+29", "chorreo", 0.14, 0.6), ("14+60", "campana", 0.12, 1.4), ("14+104", "viento", 0.35, 1.1), ("15+2", "corazon", 0.3, 0.5), ("15+58", "golpe_seco", 0.5, 0.35),
       ("16+2", "campana", 0.16, 1.2), ("16+66", "viento", 0.22, 0.9), ("16+78", "golpe_seco", 0.3, 0.3), ("17+2", "tela", 0.3, 0.7), ("17+50", "monitor_pip", 0.14, 0.16), ("17+54", "monitor_pip", 0.14, 0.16), ("17+58", "monitor_pip", 0.14, 0.16),
       ("18+2", "crujido", 0.28, 0.7), ("18+22", "crujido", 0.28, 0.7), ("18+44", "tic_tac", 0.3, 1.5), ("18+70", "desague", 0.25, 0.8), ("19+0", "chapuzon", 0.62, 1.2), ("19+2", "desague", 0.3, 0.7), ("19+9", "vitores", 0.22, 0.9),
       ("20+0", "golpe_seco", 0.4, 0.3), ("20+9", "chapuzon", 0.45, 0.9), ("20+56", "viento", 0.35, 1.3), ("20+106", "tela", 0.16, 0.6), ("20>+16", "chorreo", 0.3, 0.9)]

AMBIENTES = [("0", "arroyo", 0.5), ("2+26", "bajo_agua", 0.35), ("2+58", "arroyo", 0.5), ("3+20", "bajo_agua", 0.35), ("3+45", "arroyo", 0.45), ("4+31", "bajo_agua", 0.3), ("5-3", "arroyo", 0.35), ("8+20", "canon_nieve", 0.5),
             ("8+95", "bajo_agua", 0.35), ("9-3", "canon_nieve", 0.5), ("11-3", "canon_nieve", 0.25), ("12-3", "canon_nieve", 0.55), ("13>+3", "canon_nieve", 0.3), ("15+38", "canon_nieve", 0.4), ("18+42", "bajo_agua", 0.25),
             ("19-1", "canon_nieve", 0.45), ("20-3", "arroyo", 0.4), ("20+53", "canon_nieve", 0.55), ("20+98", "canon_nieve", 0.3), ("20>+14", "arroyo", 0.5)]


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
        "golpes": [{"t": "2+62", "fuerza": 0.4}, {"t": "3+47", "fuerza": 0.6}, {"t": "12+19", "fuerza": 1.0}, {"t": "13+7", "fuerza": 0.8}, {"t": "15+58", "fuerza": 0.4}, {"t": "19+0", "fuerza": 0.9}],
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
