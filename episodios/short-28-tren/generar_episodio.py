"""Short 28 «historia primero» en corte limpio: el tren sin maquinista (Ohio, 15 de mayo de 2001).

Cada toma es un plano de `animacion/src/mascotas/tren_planos.tsx` (hasta el salto) o `tren_final.tsx`, pedido por nombre en «pintados».
El decorado está en `tren_set.tsx`. Datos y fuentes en guion.md. Mismo motor y misma sintaxis de marcas que los Shorts 25, 26 y 27.

Uso (desde la raíz): python episodios/short-28-tren/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-28"
PUB = RAIZ / "animacion/public" / EP
COLA = 42

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "tren_f0", "general", "mano", "1 · fotograma 0: corre pegado al tren, con la mano a un palmo de la barra; en la cabina no hay nadie"),
    ("2-3", "tren_vacia", "medio", "mano", "2 · la cabina por dentro: la butaca vacía y la vía que viene"),
    ("2+26", "tren_intento", "primer", "mano", "2 · él y la barra · UN INTENTO"),
    ("3-3", "tren_chispa", "medio", "mano", "3 · Chispa, junto a la vía: «¿Y el maquinista?»"),
    ("4-3", "tren_aguja", "medio", "mano", "4 · el maquinista, en tierra, mueve el cambio de agujas"),
    ("4+41", "tren_solo", "general", "travelling", "4 · el tren se va sin él"),
    ("5-3", "tren_corre", "general", "travelling", "5 · corre y se agarra"),
    ("5+37", "tren_resbala", "detalle", "fija", "5 · la mano resbala por la barra mojada"),
    ("5+63", "tren_cae", "medio", "mano", "5 · rueda por el suelo; el tren sigue"),
    ("6-3", "tren_entero", "gran_general", "fija", "6 · desde el aire: los 47 vagones, contados"),
    ("6+43", "tren_toxico", "general", "travelling", "6 · dos cisternas blancas con el rombo de tóxico"),
    ("7-3", "tren_topo", "medio", "dolly_in", "7 · Topo: «¿Y cómo se para eso?»"),
    ("8-3", "tren_trampa", "detalle", "fija", "8 · dos manos ponen un descarrilador sobre el carril"),
    ("8+42", "tren_aparta", "detalle", "mano", "8 · la rueda lo lanza por los aires"),
    ("9-3", "tren_policia", "medio", "mano", "9 · un policía dispara al tren que pasa"),
    ("9+31", "tren_boton", "detalle", "fija", "9 · el botón de apagado, chispazos alrededor · NADA"),
    ("10-3", "tren_rapido", "medio", "travelling", "10 · él, en la camioneta que va al lado, dice que no con la cabeza"),
    ("11-3", "tren_chispa2", "medio", "mano", "11 · Chispa: «¿Entonces?»"),
    ("12-3", "tren_persigue", "gran_general", "travelling", "12 · desde arriba: la locomotora verde se acerca a la cola"),
    ("12+49", "tren_alcanza", "general", "travelling", "12 · casi lo toca"),
    ("12+81", "tren_engancha", "detalle", "mano", "12 · ¡CLANC! los dos enganches"),
    ("13-3", "tren_frena", "detalle", "fija", "13 · la zapata contra la rueda, chispas"),
    ("13+25", "tren_baja", "detalle", "fija", "13 · la aguja de la velocidad cae"),
    ("14-3", "tren_lado", "general", "travelling", "14 · él corre a su lado · CASI 2 HORAS"),
    ("15-3", "tren_topo2", "medio", "dolly_in", "15 · Topo: «Un intento…»"),
    ("15+30", "tren_pies", "primer", "mano", "15 · sus botas, a un palmo de las ruedas"),
    ("16-3", "tren_agarra", "detalle", "mano", "16 · la mano se cierra en la barra"),
    ("16+20", "tren_sube", "general", "mano", "16 · sube los escalones"),
    ("16+45", "tren_apaga", "detalle", "fija", "16 · baja la palanca y la luz del motor se apaga"),
    ("17-3", "tren_parado", "general", "mano", "17 · el tren, quieto; él, con los brazos en alto · 106 KM SIN NADIE"),
    ("18-3", "tren_topo3", "medio", "dolly_in", "18 · Topo, delante del tren: «¿Y por qué corría tanto?»"),
    ("19-3", "tren_marcha", "primer", "dolly_in", "19 · antes: el maquinista, tranquilo; él cree que está frenando"),
    ("19+70", "tren_palanca", "detalle", "fija", "19 · el selector sigue en MOTOR; FRENO, vacío"),
    ("20-3", "tren_potencia", "detalle", "fija", "20 · la potencia, al máximo"),
    ("20+29", "tren_final", "general", "dolly_out", "20 · la cabina vacía → se abre hasta el fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "4", "hasta": "4+38", "texto": "OHIO, 2001", "sub": "15 de mayo", "y": 170},
    {"tipo": "cartela", "desde": "14", "hasta": "14+62", "texto": "CASI 2 HORAS", "sub": "sin nadie a los mandos", "y": 170},
    {"tipo": "cartela", "desde": "17+2", "hasta": "17>+2", "texto": "106 KM", "sub": "recorridos sin maquinista", "y": 130},
    {"tipo": "siguenos", "desde": "20>-14", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

MUSICA = [("0", "tension", 0.85), ("3-3", "misterio", 0.4), ("4-3", "misterio", 0.45), ("4+41", "tension", 0.7), ("5+63", "misterio", 0.3), ("6-3", "aventura", 0.6), ("6+43", "tension", 0.7), ("7-3", "misterio", 0.25),
          ("8-3", "tension", 0.75), ("11-3", "misterio", 0.25), ("12-3", "aventura", 0.8), ("13-3", "tension", 0.8), ("14-3", "tension", 0.55), ("15-3", "misterio", 0.2), ("15+30", "misterio", 0.1),
          ("16-3", "epica", 0.85), ("17-3", "epica", 0.7), ("18-3", "misterio", 0.25), ("19-3", "misterio", 0.4), ("20-3", "tension", 0.8)]

SFX = [("0", "bocina_tren", 0.3, 1.3), ("2+26", "golpe_seco", 0.35, 0.4), ("3-3", "viento", 0.35, 1.1), ("4+20", "enganche", 0.3, 0.6), ("4+45", "motor", 0.25, 1.6), ("5+17", "golpe_seco", 0.4, 0.4), ("5+40", "chorreo", 0.25, 0.7),
       ("5+70", "golpe_seco", 0.6, 0.5), ("6-3", "tic_tac", 0.2, 1.1), ("6+43", "golpe_seco", 0.4, 0.4), ("8+14", "enganche", 0.3, 0.6), ("8+49", "enganche", 0.5, 0.9), ("8+50", "crujido", 0.12, 0.8),
       ("9+11", "disparo", 0.45, 0.4), ("9+18", "disparo", 0.4, 0.4), ("9+25", "disparo", 0.35, 0.4), ("9+34", "disparo", 0.25, 0.3), ("9+40", "disparo", 0.25, 0.3), ("9+47", "disparo", 0.2, 0.3), ("9+70", "golpe_seco", 0.35, 0.4),
       ("10+10", "motor", 0.15, 1.5), ("12-3", "bocina_tren", 0.2, 1.2), ("12+91", "enganche", 0.7, 0.9), ("13-3", "frenazo", 0.3, 1.2), ("13+25", "frenazo", 0.12, 1.2), ("15+30", "corazon", 0.2, 0.5), ("15+50", "corazon", 0.25, 0.5),
       ("16+4", "golpe_seco", 0.6, 0.4), ("16+34", "golpe_seco", 0.35, 0.3), ("16+60", "clic_movil", 0.5, 0.3), ("16+60", "golpe_seco", 0.4, 0.4), ("17-3", "frenazo", 0.18, 0.8), ("17+10", "vitores", 0.14, 1.4),
       ("19+20", "clic_movil", 0.35, 0.3), ("20+8", "golpe_seco", 0.5, 0.4), ("20+29", "bocina_tren", 0.3, 1.6)]

AMBIENTES = [("0", "tren", 0.75), ("4-3", "barrio", 0.4), ("4+41", "tren_lento", 0.6), ("5+63", "tren_lento", 0.4), ("6-3", "tren", 0.55), ("7-3", "tren", 0.4), ("8-3", "barrio", 0.4), ("8+42", "tren", 0.8), ("11-3", "tren", 0.45),
             ("12-3", "tren", 0.75), ("13+25", "tren_lento", 0.6), ("15-3", "tren_lento", 0.35), ("16-3", "tren_lento", 0.6), ("17-3", "barrio", 0.6), ("19-3", "tren_lento", 0.35), ("20-3", "tren", 0.75)]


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
        "titulo": "El tren sin maquinista",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "2+26", "fuerza": 0.3}, {"t": "5+70", "fuerza": 0.7}, {"t": "8+49", "fuerza": 0.9}, {"t": "9+70", "fuerza": 0.4}, {"t": "12+91", "fuerza": 0.9}, {"t": "16+4", "fuerza": 0.6}, {"t": "16+60", "fuerza": 0.4}, {"t": "20+8", "fuerza": 0.6}],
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
    (RAIZ / "episodios/short-28-tren/planificacion.md").write_text(
        "# Short 28 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/tren_planos.tsx` o `tren_final.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
