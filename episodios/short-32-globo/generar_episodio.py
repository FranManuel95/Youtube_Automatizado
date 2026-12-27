"""Short 32 «historia primero» en corte limpio: el globo cosido en casa (Alemania Oriental, 16 de septiembre de 1979).

Cada toma es un plano de `animacion/src/mascotas/globo_planos.tsx`, `globo_planos2.tsx` o `globo_planos3.tsx`, pedido por nombre en «pintados».
El decorado y los personajes están en `globo_set.tsx`. Datos, fuentes y mapa de tensión en guion.md.

Uso (desde la raíz): python episodios/short-32-globo/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-32"
PUB = RAIZ / "animacion/public" / EP
COLA = 42

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "glo_f0", "general", "mano", "1 · fotograma 0: ocho personas caen de noche en un globo sin llama; suben los árboles"),
    ("2-3", "glo_familias", "primer", "travelling", "2 · las caras, una a una"),
    ("2+32", "glo_retales", "detalle", "mano", "2 · la tela, de cerca: sábanas y retales cosidos; una costura cede"),
    ("2+68", "glo_gas", "detalle", "fija", "2 · el quemador tose y se apaga; Peter abre la llave a tope y nada"),
    ("3-3", "glo_borde", "gran_general", "fija", "3 · la valla: ESTE en rojo, OESTE en verde; el globo, justo encima"),
    ("3+54", "glo_carcel", "medio", "fija", "3 · la cárcel, imaginada: caen los barrotes delante de Peter"),
    ("4-3", "glo_abismo", "detalle", "mano", "4 · lo que ven: sus zapatos en el borde y, debajo, un interrogante"),
    ("4+33", "glo_mira", "primer", "mano", "4 · la cara de Peter, mirando abajo · ALEMANIA ORIENTAL, 1979"),
    ("5-3", "glo_primera", "gran_general", "mano", "5 · la otra vez: un globo más pequeño, solo con su familia, cae antes de la valla"),
    ("5+44", "glo_200", "general", "fija", "5 · Peter asoma detrás de una mata: la valla, a 200 METROS"),
    ("6-3", "glo_vuelve", "general", "travelling", "6 · los cuatro escapan agachados entre los pinos; un foco pasa por encima"),
    ("6+59", "glo_dejado", "general", "mano", "6 · el globo tirado en el bosque; una linterna encuentra sus cosas"),
    ("7-3", "glo_diario", "detalle", "dolly_out", "7 · sus cosas, muy de cerca… y la cámara se aleja: están en el periódico que él tiene en las manos"),
    ("8-3", "glo_miedo", "primer", "mano", "8 · su cara; los faros de un coche barren la pared"),
    ("9-3", "glo_huye", "medio", "fija", "9 · mira por la ventana: a lo lejos, las torres de la frontera"),
    ("9+30", "glo_cerco", "gran_general", "fija", "9 · el mapa: el cerco se cierra sobre su casa"),
    ("9+68", "glo_grande", "detalle", "fija", "9 · dos globos en el plano: el de antes y uno mucho mayor"),
    ("10-3", "glo_compra", "medio", "fija", "10 · en la tienda, un trocito de tela cada vez; la vendedora lo mira"),
    ("10+40", "glo_lejos", "general", "travelling", "10 · el coche, lejos de casa: ROSTOCK"),
    ("10+70", "glo_sospecha", "primer", "fija", "10 · alguien espía entre las cortinas"),
    ("11-3", "glo_cose", "medio", "fija", "11 · su amigo cose; en la ventana pasan los días y las noches · HASTA SÁBANAS"),
    ("11+52", "glo_buscan", "general", "travelling", "11 · dos policías con linternas entre los pinos"),
    ("12-7", "glo_hincha", "gran_general", "fija", "12 · el claro, de madrugada: el globo se hincha"),
    ("12+38", "glo_suben", "general", "fija", "12 · suben a la plataforma de uno en uno, hasta ocho"),
    ("12+74", "glo_nene", "primer", "fija", "12 · el más pequeño, en brazos de su madre · 2, 5, 11 Y 15 AÑOS"),
    ("13-3", "glo_cuerda", "detalle", "mano", "13 · una cuerda sigue atada a su estaca; tiran y no sale"),
    ("13+47", "glo_inclina", "general", "mano", "13 · el globo se vence: la llama se acerca a la tela"),
    ("14-3", "glo_arde", "general", "mano", "14 · la tela arde sobre sus cabezas"),
    ("15-3", "glo_apagan", "medio", "mano", "15 · el amigo vacía el extintor"),
    ("15+25", "glo_sube", "gran_general", "grua", "15 · suben por encima de las nubes · 2.000 METROS"),
    ("16-2", "glo_agujero", "detalle", "mano", "16 · arriba, un agujero: el aire caliente se escapa"),
    ("16+36", "glo_aguja", "detalle", "fija", "16 · la aguja del gas llega a cero"),
    ("17-2", "glo_focos", "gran_general", "fija", "17 · desde muy arriba: el globo cruza la franja de la frontera entre los focos"),
    ("17+29", "glo_rozan", "general", "mano", "17 · los focos barren justo por debajo de ellos; nadie se mueve"),
    ("18-3", "glo_mascotas", "medio", "fija", "18 · Chispa y Topo, escondidos detrás de una nube (su único plano)"),
    ("18>+3", "glo_apaga", "medio", "mano", "19 · las ocho caras miran la llama, que se apaga"),
    ("19+57", "glo_cae", "gran_general", "fija", "19 · caen y se los tragan los pinos; golpe y silencio"),
    ("20-3", "glo_vivos", "general", "fija", "20 · de debajo de la tela van saliendo ocho cabezas"),
    ("21-3", "glo_donde", "gran_general", "dolly_out", "21 · un montoncito de colores en un bosque enorme y oscuro"),
    ("22-3", "glo_esconden", "medio", "fija", "22 · las madres y los niños, detrás de unas matas"),
    ("22+56", "glo_andan", "general", "travelling", "22 · Peter y su amigo andan a oscuras entre los troncos"),
    ("23-3", "glo_faros", "medio", "fija", "23 · unos faros, al fondo de la carretera"),
    ("23+27", "glo_coche", "general", "fija", "23 · es un coche de policía"),
    ("23+52", "glo_bajan", "general", "fija", "23 · bajan dos siluetas con gorra"),
    ("24-3", "glo_ayno", "primer", "mano", "24 · la cara de Peter, deslumbrada («Ay, no…», en off)"),
    ("25-3", "glo_cara2", "general", "fija", "25 · los cuatro, frente a frente"),
    ("25+47", "glo_pregunta", "primer", "mano", "25 · Peter lo pregunta"),
    ("25>+2", "glo_calla", "primer", "dolly_in", "silencio · el policía, a contraluz, no contesta"),
    ("26-2", "glo_claro", "primer", "fija", "26 · se hace la luz: uniforme verde y una sonrisa"),
    ("27-3", "glo_oeste", "gran_general", "fija", "27 · la misma frontera del principio: el rastro cruza la valla y acaba en el OESTE"),
    ("27+61", "glo_abrazo", "general", "mano", "27 · las dos familias saltan y se abrazan"),
    ("27>+9", "glo_final", "general", "mano", "cierre · vuelve al fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "4-1", "hasta": "5-4", "texto": "ALEMANIA ORIENTAL, 1979", "sub": "Huir era delito", "y": 170},
    {"tipo": "cartela", "desde": "11+2", "hasta": "11+52", "texto": "HASTA CON SÁBANAS", "sub": "y retales de colores", "y": 170},
    {"tipo": "cartela", "desde": "12+75", "hasta": "13-3", "texto": "2, 5, 11 Y 15 AÑOS", "sub": "los cuatro niños", "y": 170},
    {"tipo": "siguenos", "desde": "27+61", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

# baja en los secretos, sube en la fuga, casi nada cuando se apaga la llama y ante los policías; se abre con «claro que sí»
MUSICA = [("0", "tension", 0.9), ("2+68", "tension", 0.55), ("3-3", "tension", 0.75), ("4-3", "misterio", 0.4), ("5-3", "tension", 0.55), ("6-3", "misterio", 0.45), ("6+59", "misterio", 0.3), ("7-3", "tension", 0.5),
          ("8-3", "tension", 0.6), ("9+30", "tension", 0.7), ("9+68", "epica", 0.4), ("10-3", "misterio", 0.45), ("11-3", "tension", 0.6), ("12-7", "misterio", 0.35), ("13-3", "tension", 0.75), ("14-3", "tension", 0.85),
          ("15+25", "epica", 0.75), ("16-2", "misterio", 0.4), ("17-2", "tension", 0.6), ("18-3", "misterio", 0.15), ("18>+3", "misterio", 0.1), ("19+57", "tension", 0.9), ("19+70", "misterio", 0.0), ("20-3", "epica", 0.35),
          ("21-3", "misterio", 0.25), ("22-3", "misterio", 0.35), ("23-3", "tension", 0.55), ("24-3", "misterio", 0.15), ("25-3", "misterio", 0.1), ("25>+2", "misterio", 0.0), ("26-2", "epica", 0.7), ("27-3", "epica", 0.55),
          ("27+61", "epica", 1.0), ("27>+9", "tension", 0.6)]

SFX = [("0+1", "tela", 0.5, 1.2), ("2+34", "tela", 0.35, 0.8), ("2+50", "crujido", 0.3, 0.6), ("2+70", "sin_gas", 0.5, 1.1), ("3+57", "golpe_seco", 0.6, 0.5), ("3+57", "acero", 0.3, 0.9), ("4+1", "viento", 0.3, 1.2),
       ("4+36", "corazon", 0.3, 0.5), ("4+54", "corazon", 0.3, 0.5), ("5+32", "crujido", 0.45, 0.8), ("5+50", "golpe_seco", 0.3, 0.3), ("6+2", "tela", 0.12, 0.6), ("6+78", "buho", 0.14, 1.1), ("6+94", "clic_movil", 0.3, 0.2),
       ("7+0", "papel", 0.3, 0.7), ("7+30", "papel", 0.35, 0.6), ("8+2", "motor", 0.16, 1.5), ("8+4", "corazon", 0.2, 0.5), ("8+24", "corazon", 0.2, 0.5),
       ("9+34", "golpe_seco", 0.3, 0.3), ("9+46", "golpe_seco", 0.35, 0.3), ("9+58", "golpe_seco", 0.4, 0.3), ("9+94", "papel", 0.16, 0.5), ("9+114", "golpe_seco", 0.3, 0.3),
       ("10+4", "tela", 0.12, 0.3), ("10+17", "tela", 0.12, 0.3), ("10+30", "tela", 0.12, 0.3), ("10+40", "motor", 0.25, 1.0), ("10+73", "tela", 0.14, 0.4), ("11-3", "maquina_coser", 0.24, 1.7), ("11+66", "crujido", 0.1, 0.5),
       ("12-5", "quemador", 0.3, 1.4), ("12+42", "golpe_seco", 0.16, 0.2), ("12+50", "golpe_seco", 0.16, 0.2), ("12+58", "golpe_seco", 0.16, 0.2), ("12+66", "golpe_seco", 0.16, 0.2),
       ("13+4", "crujido", 0.24, 0.9), ("13+26", "crujido", 0.24, 0.7), ("13+50", "acero", 0.28, 1.5), ("14+2", "llamarada", 0.42, 1.5), ("14+22", "llamarada", 0.3, 1.0),
       ("15-2", "extintor", 0.35, 1.0), ("15+26", "quemador", 0.3, 1.6), ("16+0", "viento", 0.25, 1.2), ("16+40", "tic_tac", 0.3, 1.3), ("17+31", "corazon", 0.4, 0.5), ("17+46", "corazon", 0.4, 0.5),
       ("18>+4", "quemador", 0.22, 0.8), ("19+4", "sin_gas", 0.45, 1.9), ("19+56", "tela", 0.55, 0.6), ("19+70", "golpe_seco", 1.0, 0.7), ("19+70", "crujido", 0.6, 0.8),
       ("20+3", "tela", 0.2, 0.4), ("20+24", "tela", 0.16, 0.4), ("21+20", "buho", 0.25, 1.1), ("22+2", "crujido", 0.14, 0.5), ("22+62", "crujido", 0.1, 0.3), ("22+80", "crujido", 0.1, 0.3), ("22+98", "crujido", 0.1, 0.3), ("22+116", "crujido", 0.1, 0.3),
       ("23+2", "motor", 0.2, 1.7), ("23+52", "golpe_seco", 0.4, 0.3), ("23+61", "golpe_seco", 0.4, 0.3), ("24>+1", "corazon", 0.4, 0.5),
       ("25>+3", "corazon", 0.6, 0.5), ("25>+17", "corazon", 0.7, 0.5), ("26-1", "campana", 0.2, 1.4), ("27+45", "golpe_seco", 0.35, 0.3), ("27+62", "vitores", 0.2, 1.4), ("27>+10", "tela", 0.5, 1.1)]

AMBIENTES = [("0", "globo_cae", 0.6), ("3+54", "casa_noche", 0.2), ("4-3", "globo_cae", 0.45), ("5-3", "bosque_noche", 0.4), ("7-3", "casa_noche", 0.3), ("10-3", "oficina", 0.16), ("10+40", "barrio", 0.3), ("10+70", "casa_noche", 0.3),
             ("11+52", "bosque_noche", 0.4), ("14-3", "globo", 0.5), ("16-2", "globo", 0.4), ("18>+3", "globo", 0.25), ("19+38", "globo_cae", 0.5), ("19+72", "bosque_noche", 0.2), ("20-3", "bosque_noche", 0.4),
             ("25>+2", "bosque_noche", 0.12), ("26-2", "bosque_noche", 0.35), ("27>+9", "globo_cae", 0.6)]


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
        "titulo": "El globo cosido en casa",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "3+57", "fuerza": 0.5}, {"t": "5+32", "fuerza": 0.4}, {"t": "14+2", "fuerza": 0.6}, {"t": "19+70", "fuerza": 1.0}, {"t": "23+52", "fuerza": 0.3}, {"t": "23+61", "fuerza": 0.3}],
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
    (RAIZ / "episodios/short-32-globo/planificacion.md").write_text(
        "# Short 32 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/globo_planos.tsx`, `globo_planos2.tsx` o `globo_planos3.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
