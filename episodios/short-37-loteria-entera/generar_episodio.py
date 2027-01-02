"""Short 37 «historia primero» en corte limpio, curiosidad: ¿y si compras TODOS los números de la lotería? (Virginia, EE. UU., 1992).

Cada toma es un plano de `animacion/src/mascotas/loteria_planos.tsx` o `loteria_planos2.tsx`, pedido por nombre en «pintados».
Los boletos, el muro de números, el supermercado y el mapa están en `loteria_set.tsx`. Datos, fuentes y lo que NO se puede decir, en guion.md.

Uso (desde la raíz): python3 episodios/short-37-loteria-entera/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-37"
PUB = RAIZ / "animacion/public" / EP
COLA = 40

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "lo_f0", "medio", "mano", "1 · fotograma 0: una ola de boletos se curva sobre la caja; delante, alguien de morado con los brazos abiertos y una maleta de billetes"),
    ("2-3", "lo_super", "general", "travelling", "2 · el grupo entra en el supermercado con sus maletas · HISTORIA REAL, Virginia, 1992"),
    ("2+52", "lo_rollo", "detalle", "fija", "2 · una tira sin fin con todas las combinaciones, y la mano que las va tachando"),
    ("3-3", "lo_uno", "detalle", "dolly_out", "3 · un boleto… y son miles"),
    ("4-3", "lo_cuestan", "general", "dolly_in", "4 · el contador llega a 7.059.052 · un boleto = 1 dólar"),
    ("4+64", "lo_balanza", "detalle", "fija", "4 · la balanza: 7 millones contra 27"),
    ("5-3", "lo_seguro", "general", "dolly_in", "5 · Topo salta entre billetes y Chispa duda (su único plano)"),
    ("6-3", "lo_muro", "general", "dolly_out", "6 · la pared de números se completa"),
    ("6+46", "lo_falta", "detalle", "dolly_in", "6 · cae uno y queda un hueco negro: ¿y si sale este?"),
    ("6+98", "lo_pierden", "medio", "mano", "6 · el dinero se va por el agujero"),
    ("7-3", "lo_calendario", "detalle", "fija", "7 · del miércoles 12 al sábado 15: ¡3 días!"),
    ("7+45", "lo_sorteo", "general", "dolly_in", "7 · el bombo espera al sábado"),
    ("8-3", "lo_mapa", "gran_general", "fija", "8 · Virginia: los números salen hacia las tiendas, que se van encendiendo"),
    ("8+66", "lo_maquina", "detalle", "mano", "8 · la máquina roja no para de escupir boletos"),
    ("9-3", "lo_45mil", "detalle", "dolly_in", "9 · el contador se queda en 45.000 AL DÍA; la máquina echa humo"),
    ("9+60", "lo_faltan", "medio", "dolly_in", "9 · ya es viernes y la barra de los que faltan casi no baja"),
    ("10-3", "lo_persiana", "general", "mano", "10 · sábado: corren, pero la persiana cae delante"),
    ("10+50", "lo_sincomprar", "medio", "dolly_in", "10 · se hunde entre los boletos negros: +1.000.000 SIN COMPRAR"),
    ("11-3", "lo_agujero", "gran_general", "dolly_out", "11 · «¿Y si sale uno de esos?», en off: la bola va al agujero enorme"),
    ("12-3", "lo_bolas", "general", "dolly_in", "12 · salen las seis bolas de verdad: 8, 11, 13, 15, 19 y 20"),
    ("12+35", "lo_brilla", "detalle", "fija", "12 · de la montaña sale ese boleto"),
    ("13-3", "lo_ricos", "general", "mano", "13 · el grupo salta: ¡son ricos!"),
    ("14-3", "lo_lupa", "medio", "fija", "14 · el de la lotería mira el boleto con lupa"),
    ("14+54", "lo_duda", "detalle", "mano", "14 · ¡PUM!: ¿VÁLIDO?"),
    ("15-3", "lo_notienda", "general", "travelling", "15 · pasa de largo de la tienda y lleva la maleta a las oficinas"),
    ("15+46", "lo_trampa", "medio", "dolly_in", "15 · frente a frente: ¿TRAMPA?"),
    ("16-3", "lo_semanas", "detalle", "fija", "16 · vuelan las hojas del calendario, del 15 de febrero al 10 de marzo, y el grupo se duerme"),
    ("16+56", "lo_pagado", "detalle", "mano", "16 · sello verde: PAGADO"),
    ("17-3", "lo_multitud", "gran_general", "dolly_out", "17 · se abre el plano: son 2.500 (dibujados uno a uno)"),
    ("17+52", "lo_reparto", "general", "fija", "17 · todas las manos piden su parte y la montaña baja"),
    ("17+80", "lo_400", "medio", "fija", "17 · le quedan cuatro billetes: 400 $ AL AÑO, DURANTE 20 AÑOS"),
    ("18-3", "lo_limite", "general", "fija", "18 · en la tienda baja el cartel: LÍMITE POR TIENDA"),
    ("18+50", "lo_puerta", "general", "dolly_in", "18 · se abre la puerta y entra alguien de morado, con su maleta"),
    ("18>+1", "lo_bucle", "medio", "fija", "cierre · el encuadre del fotograma 0; llega a la caja y se levanta la ola (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "2-2", "hasta": "2+51", "texto": "HISTORIA REAL", "sub": "Virginia, EE. UU., 1992", "y": 170},
    {"tipo": "siguenos", "desde": "18+52", "texto": "¿Más curiosidades que *YA PASARON*?", "y": 108},
]

# empieza juguetona, se aprieta con el reloj, calla en la pregunta de Chispa, estalla al ganar y se queda en nada con los 400 dólares
MUSICA = [("0", "aventura", 0.8), ("2+52", "comedia", 0.6), ("3-3", "comedia", 0.5), ("4-3", "aventura", 0.55), ("5-3", "comedia", 0.8), ("6-3", "aventura", 0.5), ("6+46", "misterio", 0.3), ("6+98", "tension", 0.7), ("7-3", "tension", 0.75),
          ("8-3", "aventura", 0.7), ("9-3", "tension", 0.6), ("9+60", "tension", 0.85), ("10-3", "tension", 0.95), ("10+29", "misterio", 0.2), ("10+50", "tension", 0.5), ("11-3", "misterio", 0.15), ("12-3", "tension", 0.8), ("12+35", "epica", 0.8), ("13-3", "epica", 1.0),
          ("14-3", "misterio", 0.2), ("14+54", "tension", 0.4), ("15-3", "misterio", 0.45), ("15+46", "tension", 0.5), ("16-3", "comedia", 0.35), ("16+78", "epica", 0.75), ("17-3", "aventura", 0.55), ("17+52", "aventura", 0.7), ("17+80", "misterio", 0.15), ("17+111", "comedia", 0.4),
          ("18-3", "comedia", 0.5), ("18+50", "aventura", 0.65), ("18>+8", "aventura", 0.8)]

SFX = [("0+0", "papel", 0.35, 1.3), ("0+2", "riada", 0.16, 1.4), ("2-2", "pasos", 0.3, 1.6), ("2+52", "papel", 0.3, 1.5), ("2+62", "maquina_coser", 0.16, 1.4), ("3+0", "golpe_seco", 0.3, 0.3), ("3+10", "papel", 0.4, 1.0), ("4-2", "maquina_coser", 0.16, 0.7), ("4+19", "golpe_seco", 0.45, 0.4),
       ("4+34", "papel", 0.3, 0.4), ("4+80", "acero", 0.25, 0.8), ("4+84", "golpe_seco", 0.45, 0.4), ("5+2", "papel", 0.3, 1.2), ("6-3", "papel", 0.35, 1.2), ("6+49", "golpe_seco", 0.3, 0.3), ("6+71", "corazon", 0.4, 0.5), ("6+84", "corazon", 0.4, 0.5), ("6+98", "desague", 0.3, 1.4),
       ("7+0", "papel", 0.3, 0.5), ("7+28", "golpe_seco", 0.5, 0.4), ("7+45", "tic_tac", 0.35, 1.8), ("8+10", "pasos", 0.2, 1.4), ("8+66", "maquina_coser", 0.32, 1.9), ("9-3", "maquina_coser", 0.24, 2.0), ("9+50", "sin_gas", 0.22, 1.0), ("9+62", "tic_tac", 0.35, 1.2),
       ("10-3", "zancadas", 0.35, 1.1), ("10+6", "acero", 0.16, 0.7), ("10+26", "golpe_seco", 0.9, 0.6), ("10+27", "acero", 0.35, 0.8), ("10+74", "golpe_seco", 0.45, 0.4), ("11-3", "corazon", 0.18, 0.5), ("11+31", "corazon", 0.3, 0.5),
       *[(f"12+{4 + k * 4}", "golpe_seco", 0.28, 0.25) for k in range(6)], ("12+36", "campana", 0.28, 1.0), ("13-3", "vitores", 0.34, 1.3), ("14-1", "frenazo", 0.16, 0.3), ("14+64", "golpe_seco", 0.95, 0.6), ("15-3", "pasos", 0.3, 1.5), ("15+27", "golpe_seco", 0.45, 0.4), ("15+52", "golpe_seco", 0.5, 0.4),
       ("16-1", "papel", 0.4, 1.0), ("16+20", "papel", 0.3, 0.8), ("16+78", "golpe_seco", 0.95, 0.6), ("16+80", "campana", 0.25, 1.0), ("17-3", "gentio", 0.28, 1.9), ("17+52", "vitores", 0.2, 0.9), ("17+53", "papel", 0.3, 0.9), ("17+81", "golpe_seco", 0.35, 0.3), ("17+111", "gota", 0.25, 0.4),
       ("18+20", "acero", 0.25, 0.7), ("18+21", "golpe_seco", 0.45, 0.4), ("18+56", "pasos", 0.35, 1.4), ("18>+2", "golpe_seco", 0.3, 0.3), ("18>+8", "papel", 0.4, 1.0), ("18>+12", "riada", 0.16, 0.9)]

AMBIENTES = [("0", "supermercado", 0.6), ("3-3", "supermercado", 0.3), ("5-3", "supermercado", 0.5), ("6-3", "casa_noche", 0.15), ("7-3", "supermercado", 0.3), ("8-3", "barrio", 0.4), ("8+66", "supermercado", 0.6), ("10-3", "barrio_noche", 0.5), ("10+50", "casa_noche", 0.2), ("12-3", "supermercado", 0.3),
             ("14-3", "oficina", 0.35), ("15-3", "barrio", 0.5), ("15+46", "oficina", 0.3), ("17-3", "barrio", 0.4), ("17+80", "barrio_noche", 0.3), ("18-3", "supermercado", 0.6)]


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
        "titulo": "Todos los números de la lotería",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "4+19", "fuerza": 0.3}, {"t": "10+26", "fuerza": 0.9}, {"t": "14+64", "fuerza": 0.9}, {"t": "16+78", "fuerza": 0.9}],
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
    (RAIZ / "episodios/short-37-loteria-entera/planificacion.md").write_text(
        "# Short 37 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/loteria_planos.tsx` o `loteria_planos2.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
