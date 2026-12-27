"""Short 33 «historia primero» en corte limpio: atrapado en arenas movedizas (parque de Zion, 16 y 17 de febrero de 2019).

Cada toma es un plano de `animacion/src/mascotas/arenas_planos.tsx`, `arenas_planos2.tsx` o `arenas_planos3.tsx`, pedido por nombre en «pintados».
El decorado y los personajes están en `arenas_set.tsx`. Datos, fuentes y mapa de tensión en guion.md.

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
    ("0", "are_f0", "general", "mano", "1 · fotograma 0: de noche y nevando, él se duerme de pie en el arroyo; debajo, en corte, la pierna metida en la arena"),
    ("2-3", "are_ojos", "primer", "fija", "2 · su cara: los párpados caen, los abre, vuelven a caer"),
    ("2+30", "are_caeria", "general", "fija", "2 · lo que pasaría: su silueta cae de espaldas al agua con hielo"),
    ("3-3", "are_tira", "medio", "mano", "3 · tira de la pierna con las dos manos"),
    ("3+42", "are_bota", "detalle", "fija", "3 · la bota, muy de cerca: la arena aprieta por los dos lados"),
    ("3+64", "are_mano", "detalle", "fija", "3 · apoya la mano en el fondo y también se hunde"),
    ("4-3", "are_grita", "medio", "mano", "4 · grita hacia el cañón"),
    ("5-3", "are_nadie", "gran_general", "fija", "5 · él, diminuto, entre dos paredes enormes · PARQUE DE ZION, 2019"),
    ("5+27", "are_huellas", "general", "fija", "5 · las huellas de ella se pierden cañón arriba y la nieve las tapa"),
    ("5+84", "are_reloj", "detalle", "fija", "5 · su reloj, con nieve · 8 HORAS"),
    ("6-3", "are_primero", "general", "travelling", "6 · de día: los dos andan por el arroyo y ella se hunde"),
    ("6+47", "are_fueella", "primer", "mano", "6 · la cara de ella, con el agua subiendo"),
    ("7-3", "are_agarra", "detalle", "fija", "7 · la mano de él agarra la muñeca de ella"),
    ("7+25", "are_saca", "general", "mano", "7 · tira y ella sale"),
    ("7+51", "are_hunde", "medio", "mano", "7 · y es él quien se hunde"),
    ("8-3", "are_cavan", "medio", "mano", "8 · los dos sacan arena con las manos"),
    ("8+16", "are_cierra", "detalle", "fija", "8 · en corte: el hoyo se rellena solo alrededor de la pierna"),
    ("9-3", "are_movil", "detalle", "mano", "9 · el móvil sin cobertura"),
    ("9+36", "are_ropa", "medio", "fija", "9 · ella le echa su abrigo rojo por los hombros"),
    ("9+84", "are_seva", "general", "fija", "9 · él la mira alejarse por el cañón"),
    ("10-3", "are_ruta", "gran_general", "fija", "10 · el camino desde arriba · 3 HORAS"),
    ("10+41", "are_pasan", "general", "fija", "10 · se hace de noche sobre él y la nieve lo cubre · de 3 a 8 HORAS"),
    ("10+78", "are_vacio", "general", "dolly_in", "10 · por encima de su hombro: el cañón, vacío"),
    ("11-3", "are_vecosas", "general", "mano", "11 · tres figuras de nieve lo saludan; él sonríe y alarga la mano"),
    ("11+45", "are_noestan", "medio", "fija", "11 · se deshacen en copos: no había nadie"),
    ("12-3", "are_pesan", "primer", "mano", "12 · los párpados, enormes, bajan"),
    ("12+30", "are_parpados", "general", "fija", "12 · lo que ve él: el cañón se cierra"),
    ("13-3", "are_secae", "general", "mano", "13 · cae de espaldas al agua"),
    ("14-3", "are_palo", "detalle", "fija", "14 · clava un palo en el fondo"),
    ("14+29", "are_aguanta", "medio", "mano", "14 · se sujeta al palo, temblando"),
    ("15-3", "are_luz", "primer", "mano", "15 · una luz le da en la cara"),
    ("15+28", "are_alguien", "gran_general", "fija", "15 · al fondo del cañón, una figura con un frontal"),
    ("16-3", "are_miran", "medio", "fija", "16 · Topo y Chispa miran desde detrás de una roca (su único plano)"),
    ("16+34", "are_toca", "detalle", "fija", "16 · un guante le agarra la mano"),
    ("17-3", "are_esreal", "medio", "mano", "17 · el rescatador, a su lado"),
    ("17+31", "are_consiguio", "primer", "fija", "17 · ella, fuera del cañón, con cobertura"),
    ("18-3", "are_dice", "primer", "mano", "18 · la cara del rescatador"),
    ("18+37", "are_muerto", "primer", "dolly_in", "18 · la cara de él, helada"),
    ("19-3", "are_tiran", "general", "mano", "19 · cuatro rescatadores tiran; la pierna no se mueve"),
    ("19+43", "are_horas", "detalle", "fija", "19 · la pierna, con la cinta y la pala · 1 HORA, 2 HORAS"),
    ("20-3", "are_sale", "general", "mano", "20 · la pierna sale de golpe"),
    ("21-3", "are_tormenta", "gran_general", "mano", "21 · el helicóptero lucha con la ventisca y da media vuelta"),
    ("21+58", "are_acampan", "general", "fija", "21 · la tienda, con luz, en mitad de la nevada"),
    ("22-3", "are_hueco", "gran_general", "grua", "22 · las nubes se apartan: cielo azul"),
    ("22+38", "are_izan", "gran_general", "fija", "22 · el helicóptero lo sube con el cable"),
    ("23-3", "are_ahora", "medio", "fija", "23 · dentro, tapado, con una rescatadora al lado"),
    ("23+21", "are_duerme", "primer", "dolly_in", "23 · los mismos párpados bajan otra vez, en calma"),
    ("23>+15", "are_final", "general", "mano", "cierre · los instantes de antes del fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "5-1", "hasta": "5+64", "texto": "PARQUE DE ZION, 2019", "sub": "Estados Unidos", "y": 170},
    {"tipo": "siguenos", "desde": "23+10", "texto": "¿Más historias que *YA PASARON*?", "y": 108},
]

# aprieta al principio, respira en el recuerdo, se apaga con el sueño, golpe en la caída, casi silencio hasta saber si es real; se abre al salir la pierna
MUSICA = [("0", "tension", 0.9), ("2+30", "tension", 0.75), ("3+42", "tension", 0.85), ("5-3", "misterio", 0.4), ("5+84", "misterio", 0.55), ("6-3", "tension", 0.45), ("6+12", "tension", 0.8), ("8-3", "tension", 0.6),
          ("9-3", "misterio", 0.4), ("9+84", "misterio", 0.5), ("10-3", "tension", 0.45), ("10+41", "tension", 0.65), ("10+78", "misterio", 0.3), ("11-3", "misterio", 0.5), ("11+45", "misterio", 0.3), ("12-3", "misterio", 0.15),
          ("13-1", "tension", 0.7), ("13+34", "tension", 0.95), ("14+29", "tension", 0.6), ("14>+3", "misterio", 0.0), ("15-3", "misterio", 0.25), ("16-3", "misterio", 0.15), ("16+54", "epica", 0.5), ("17+31", "epica", 0.7), ("18-3", "misterio", 0.3),
          ("19-3", "tension", 0.65), ("19+43", "tension", 0.75), ("20-1", "epica", 0.95), ("21-3", "tension", 0.75), ("21+58", "misterio", 0.35), ("22-3", "epica", 0.55), ("22+38", "epica", 0.85), ("23-3", "epica", 0.45),
          ("23+21", "misterio", 0.3), ("23>+15", "tension", 0.55)]

SFX = [("0+13", "golpe_seco", 0.35, 0.3), ("0+2", "viento", 0.3, 1.0), ("2+0", "corazon", 0.3, 0.5), ("2+18", "corazon", 0.3, 0.5), ("2+38", "viento", 0.25, 0.8), ("2+50", "chapuzon", 0.3, 0.9),
       ("3+4", "desague", 0.22, 0.9), ("3+22", "desague", 0.22, 0.8), ("3+44", "crujido", 0.28, 0.6), ("3+68", "desague", 0.32, 1.2), ("4+30", "viento", 0.2, 1.0), ("5+0", "viento", 0.3, 1.6),
       ("5+34", "viento", 0.2, 1.4), ("5+86", "tic_tac", 0.4, 1.2), ("6+0", "chorreo", 0.16, 0.5), ("6+11", "chapuzon", 0.55, 1.0), ("6+24", "desague", 0.2, 0.7), ("7+4", "golpe_seco", 0.5, 0.3), ("7+30", "chapuzon", 0.4, 0.8),
       ("7+53", "chapuzon", 0.6, 0.9), ("8+0", "chorreo", 0.25, 0.6), ("8+22", "desague", 0.35, 1.1), ("9+0", "clic_movil", 0.4, 0.2), ("9+14", "monitor_pip", 0.12, 0.16), ("9+44", "tela", 0.35, 0.7), ("9+90", "chorreo", 0.14, 1.0),
       ("10+0", "papel", 0.2, 0.5), ("10+46", "tic_tac", 0.3, 1.1), ("10+84", "viento", 0.35, 1.2), ("11+4", "campana", 0.12, 1.4), ("11+50", "viento", 0.35, 1.1), ("12+0", "corazon", 0.35, 0.5), ("12+24", "corazon", 0.3, 0.5),
       ("12+50", "corazon", 0.22, 0.5), ("13+19", "chapuzon", 0.6, 1.2), ("13+21", "hielo", 0.3, 0.9), ("14+7", "golpe_seco", 0.8, 0.5), ("14+8", "crujido", 0.35, 0.6), ("14+34", "crujido", 0.22, 0.9), ("14>+3", "gota", 0.25, 0.6),
       ("15+2", "corazon", 0.3, 0.5), ("15+30", "chorreo", 0.14, 0.6), ("16+2", "corazon", 0.3, 0.5), ("16+54", "golpe_seco", 0.5, 0.35), ("17+1", "campana", 0.16, 1.2), ("17+34", "monitor_pip", 0.14, 0.16), ("17+38", "monitor_pip", 0.14, 0.16),
       ("17+42", "monitor_pip", 0.14, 0.16), ("18+40", "corazon", 0.4, 0.5), ("18+56", "corazon", 0.4, 0.5), ("19+2", "crujido", 0.28, 0.7), ("19+22", "crujido", 0.28, 0.7), ("19+44", "tic_tac", 0.3, 1.5), ("19+66", "desague", 0.25, 0.8),
       ("20-1", "chapuzon", 0.9, 1.2), ("20+1", "desague", 0.45, 0.7), ("20+8", "vitores", 0.22, 0.9), ("21+2", "viento", 0.5, 2.0), ("21+34", "viento", 0.4, 1.2), ("21+62", "tela", 0.2, 0.8), ("22+4", "campana", 0.14, 1.4),
       ("23+0", "tela", 0.16, 0.6), ("23>+16", "viento", 0.35, 0.9)]

AMBIENTES = [("0", "canon_nieve", 0.55), ("3+42", "bajo_agua", 0.35), ("4-3", "canon_nieve", 0.5), ("6-3", "arroyo", 0.4), ("7-3", "arroyo", 0.4), ("8+16", "bajo_agua", 0.3), ("9-3", "arroyo", 0.35), ("10+41", "canon_nieve", 0.5),
             ("12-3", "canon_nieve", 0.25), ("13-3", "canon_nieve", 0.55), ("14>+3", "canon_nieve", 0.3), ("16+34", "canon_nieve", 0.4), ("19+43", "bajo_agua", 0.25), ("20-3", "canon_nieve", 0.45), ("21-3", "heli_tormenta", 0.6),
             ("21+58", "canon_nieve", 0.4), ("22-3", "canon_nieve", 0.2), ("22+20", "heli_claro", 0.45), ("23-3", "heli_claro", 0.22), ("23>+15", "canon_nieve", 0.55)]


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
        "titulo": "Atrapado en arenas movedizas",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "6+11", "fuerza": 0.4}, {"t": "7+4", "fuerza": 0.4}, {"t": "7+53", "fuerza": 0.5}, {"t": "13+19", "fuerza": 1.0}, {"t": "14+7", "fuerza": 0.8}, {"t": "16+54", "fuerza": 0.4}, {"t": "20-1", "fuerza": 0.9}],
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
        "# Short 33 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/arenas_planos.tsx`, `arenas_planos2.tsx` o `arenas_planos3.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
