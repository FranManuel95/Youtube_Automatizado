"""Short 36 «historia primero» en corte limpio: el alcalde que pidió un muro de 15,5 m contra el mar (Fudai, Japón, 1933-2011).

Cada toma es un plano de `animacion/src/mascotas/fudai_planos.tsx` o `fudai_planos2.tsx`, pedido por nombre en «pintados».
El valle, el mar, la compuerta y el corte están en `fudai_set.tsx`. Datos, fuentes y lo que NO se puede decir, en guion.md.

Uso (desde la raíz): python3 episodios/short-36-muro-fudai/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-36"
PUB = RAIZ / "animacion/public" / EP
COLA = 40

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "fu_f0", "medio", "mano", "1 · fotograma 0: de noche, un joven de rojo corre hacia nosotros con un farol y la ola se curva sobre él"),
    ("2-3", "fu_arrasa", "gran_general", "travelling", "2 · en corte: la ola llega a las casas y él, en la ladera, lo ve · HISTORIA REAL, Fudai, 1933"),
    ("2+58", "fu_rompe", "general", "mano", "2 · la ola arranca las casas, con un barco encima"),
    ("3-3", "fu_dos", "detalle", "dolly_in", "3 · dos piedras: 1896 y 1933"),
    ("4-3", "fu_barro", "medio", "fija", "4 · amanece: él, de espaldas, ve pasar camillas tapadas"),
    ("4+50", "fu_mudo", "primer", "dolly_in", "4 · su cara manchada de barro, sin palabras"),
    ("5-3", "fu_alcalde", "medio", "fija", "5 · años después: el mismo, con corbata, en el despacho con el mar en la ventana"),
    ("5+56", "fu_tresno", "detalle", "fija", "5 · 1896, 1933 y… la mano para la tercera ola"),
    ("6-3", "fu_plano", "detalle", "dolly_in", "6 · dibuja el muro junto a una casa y una persona · 15,5 METROS"),
    ("6+45", "fu_valle", "general", "fija", "6 · en el valle, el muro transparente sube donde está el mar"),
    ("7-3", "fu_tanalta", "gran_general", "dolly_in", "7 · Topo y Chispa miran arriba junto a la escala (su único plano)"),
    ("8-3", "fu_carteles", "medio", "mano", "8 · los vecinos protestan · ¿TÚ LO PAGARÍAS?"),
    ("9-3", "fu_nocede", "primer", "dolly_in", "9 · él no se mueve, entre las pancartas"),
    ("9+26", "fu_marca", "gran_general", "fija", "9 · hasta dónde llegó la ola de 1896, por encima de las casas"),
    ("10-3", "fu_obra", "general", "fija", "10 · el contador de 1972 a 1984 y el muro que crece"),
    ("10+48", "fu_calma", "detalle", "fija", "10 · terminado: el mar en calma y una gaviota encima"),
    ("11-3", "fu_jubila", "medio", "fija", "11 · 1987: él, ya viejo, mira el muro desde un banco"),
    ("11+43", "fu_muere", "medio", "fija", "11 · 1997: el mismo banco, vacío, con su bastón y flores"),
    ("12-3", "fu_fecha", "general", "dolly_in", "12 · nieva · 11 DE MARZO DE 2011"),
    ("13-3", "fu_tiembla", "general", "mano", "13 · la tierra tiembla: caen tejas y dos vecinos se abrazan"),
    ("13+29", "fu_bajan", "general", "fija", "13 · las cuatro compuertas bajan"),
    ("13+60", "fu_atasca", "detalle", "fija", "13 · la puerta amarilla de la carretera se queda a medias: ¡CLONC!"),
    ("14-3", "fu_hueco", "detalle", "dolly_in", "14 · «¡Ahora no!», en off: por el hueco, una raya blanca en el horizonte"),
    ("15-3", "fu_suben", "general", "travelling", "15 · dos bomberos suben la escalera de la torre"),
    ("15+35", "fu_amano", "medio", "mano", "15 · uno tira de la palanca MANUAL; la ola se ve por la ventana"),
    ("15+62", "fu_encamino", "gran_general", "fija", "15 · desde arriba: la ola llega al pinar"),
    ("16-3", "fu_cierra", "detalle", "fija", "16 · la puerta cae y cierra"),
    ("16+21", "fu_crac", "primer", "mano", "16 · se vuelven: ¡CRAC!"),
    ("16+47", "fu_arboles", "general", "mano", "16 · los árboles se parten delante de la ola · 15:27"),
    ("17-3", "fu_alcoche", "general", "mano", "17 · corren al coche; la ola asoma por encima del muro"),
    ("18-3", "fu_escapan", "medio", "travelling", "18 · el coche escapa con la espuma en las ruedas"),
    ("18+37", "fu_masalta", "gran_general", "fija", "18 · la ola, más alta que el muro"),
    ("19-3", "fu_encima", "general", "mano", "19 · cae por encima"),
    ("19+22", "fu_separa", "detalle", "dolly_in", "19 · la lengua de agua pierde fuerza y se para antes de la primera casa"),
    ("20-3", "fu_falta", "detalle", "fija", "20 · su bicicleta, sola en el muelle, y una cuerda suelta"),
    ("20+30", "fu_vecino", "medio", "fija", "20 · un rato antes: iba a ver su barco"),
    ("21-3", "fu_despide", "medio", "dolly_in", "21 · 1987: su despedida, con flores y micrófono"),
    ("21+50", "fu_entienden", "general", "dolly_in", "21 · los mismos que protestaban, ya mayores, llevan flores a su tumba; detrás, el muro"),
    ("21>+1", "fu_bucle", "medio", "fija", "cierre · el encuadre del fotograma 0, de día y con el muro; vuelve la noche y la ola (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "2-2", "hasta": "2+57", "texto": "HISTORIA REAL", "sub": "Fudai, Japón, 1933", "y": 170},
    {"tipo": "siguenos", "desde": "21+72", "texto": "¿Más historias que *YA PASARON*?", "y": 108},
]

# arranca arriba, se vacía con los muertos, camina con el alcalde, casi calla en el banco, aprieta desde el temblor y se corta cuando el agua se para
MUSICA = [("0", "tension", 0.8), ("2+58", "tension", 0.9), ("3-3", "misterio", 0.35), ("4-3", "misterio", 0.25), ("5-3", "misterio", 0.4), ("5+56", "tension", 0.45), ("6-3", "epica", 0.35), ("7-3", "tension", 0.35), ("8-3", "tension", 0.5),
          ("9-3", "tension", 0.3), ("9+26", "tension", 0.65), ("10-3", "epica", 0.5), ("10+48", "misterio", 0.3), ("11-3", "misterio", 0.3), ("11+43", "misterio", 0.12), ("12-3", "tension", 0.4), ("13-3", "tension", 0.75), ("13+60", "tension", 0.95),
          ("14-3", "tension", 0.6), ("15-3", "tension", 0.85), ("16-3", "tension", 0.6), ("16+21", "tension", 0.2), ("16+47", "tension", 0.95), ("17-3", "tension", 1.0), ("18+37", "tension", 0.8), ("19-3", "tension", 1.0), ("19+44", "misterio", 0.1),
          ("20-3", "misterio", 0.15), ("21-3", "epica", 0.35), ("21+50", "epica", 0.75), ("21>+26", "tension", 0.7)]

SFX = [("0+0", "riada", 0.24, 1.4), ("0+2", "zancadas", 0.22, 1.0), ("2-3", "riada", 0.4, 2.2), ("2+60", "crujido", 0.45, 1.2), ("2+62", "golpe_seco", 0.6, 0.5), ("2+66", "riada", 0.5, 1.8), ("3+2", "golpe_seco", 0.35, 0.4), ("3+44", "golpe_seco", 0.5, 0.5), ("4+6", "pasos", 0.15, 1.2),
       ("5+2", "papel", 0.25, 0.5), ("5+60", "golpe_seco", 0.3, 0.3), ("5+76", "golpe_seco", 0.4, 0.4), ("6-1", "papel", 0.35, 0.7), ("6+24", "golpe_seco", 0.35, 0.4), ("6+49", "acero", 0.2, 0.9), ("8-3", "gentio", 0.35, 2.3), ("8+26", "golpe_seco", 0.3, 0.3), ("9+26", "riada", 0.3, 1.5), ("9+58", "golpe_seco", 0.35, 0.4),
       ("10-3", "obra", 0.35, 1.7), ("11+43", "campana", 0.12, 1.6), ("12+0", "golpe_seco", 0.35, 0.4), ("12+4", "viento", 0.25, 1.6), ("13-3", "temblor", 0.6, 1.3), ("13+6", "cristales", 0.12, 0.7), ("13+22", "sirena", 0.16, 3.2), ("13+30", "acero", 0.18, 0.8), ("13+54", "golpe_seco", 0.35, 0.4),
       ("13+60", "acero", 0.35, 0.5), ("13+74", "golpe_seco", 0.8, 0.5), ("13+76", "frenazo", 0.25, 0.4), ("14+0", "corazon", 0.25, 0.5), ("14+16", "corazon", 0.3, 0.5), ("15-3", "pasos", 0.4, 1.3), ("15+36", "acero", 0.35, 0.8), ("15+56", "golpe_seco", 0.35, 0.3), ("15+62", "riada", 0.35, 1.3),
       ("16+5", "golpe_seco", 0.85, 0.6), ("16+6", "acero", 0.3, 0.6), ("16+26", "rama", 0.6, 0.35), ("16+34", "rama", 0.45, 0.35), ("16+49", "rama", 0.4, 0.35), ("16+61", "rama", 0.4, 0.35), ("16+73", "rama", 0.45, 0.35), ("16+49", "riada", 0.24, 2.6),
       ("17+0", "zancadas", 0.35, 1.4), ("18-4", "motor", 0.45, 1.6), ("18-2", "frenazo", 0.25, 0.5), ("18+37", "riada", 0.45, 2.2), ("19-3", "riada", 0.65, 1.5), ("19-1", "trueno", 0.3, 1.6), ("19+22", "desague", 0.3, 1.9), ("20+0", "gota", 0.25, 0.3), ("20+30", "pasos", 0.2, 1.4),
       ("21+0", "gentio", 0.12, 1.2), ("21+52", "tela", 0.2, 0.5), ("21>+4", "golpe_seco", 0.2, 0.3), ("21>+24", "riada", 0.45, 0.9)]

AMBIENTES = [("0", "mar_noche", 0.8), ("3-3", "mar_noche", 0.4), ("4-3", "mar_amanecer", 0.4), ("5-3", "casa", 0.4), ("6+45", "playa", 0.45), ("9-3", "playa", 0.35), ("10+48", "playa", 0.5), ("12-3", "valle_invierno", 0.45), ("15+35", "casa", 0.4), ("15+62", "mar_tormenta", 0.6),
             ("16-3", "valle_invierno", 0.5), ("16+47", "mar_tormenta", 0.7), ("19+50", "mar_amanecer", 0.35), ("21-3", "casa", 0.35), ("21+50", "bosque_dia", 0.45), ("21>+24", "mar_noche", 0.7)]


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
        "titulo": "El muro de 15 metros",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "2+62", "fuerza": 0.8}, {"t": "3+44", "fuerza": 0.4}, {"t": "13+1", "fuerza": 0.6}, {"t": "13+74", "fuerza": 0.8}, {"t": "16+5", "fuerza": 0.8}, {"t": "16+49", "fuerza": 0.5}, {"t": "19-1", "fuerza": 0.9}],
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
    (RAIZ / "episodios/short-36-muro-fudai/planificacion.md").write_text(
        "# Short 36 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/fudai_planos.tsx` o `fudai_planos2.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
