"""Short 26 «historia primero» en corte limpio: 80 minutos bajo el hielo (Narvik, Noruega, 1999).

Cada toma es un plano de `animacion/src/mascotas/hielo_planos.tsx` (arroyo) o `hielo_hospital.tsx`, pedido por nombre en «pintados».
El decorado con estados está en `hielo_set.tsx`. Datos y fuentes en guion.md. Mismo motor y misma sintaxis de marcas que el Short 25.

Uso (desde la raíz): python episodios/short-26-bajo-el-hielo/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-26"
PUB = RAIZ / "animacion/public" / EP
COLA = 45

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "hielo_f0", "gran_general", "mano", "1 · fotograma 0: el arroyo en corte; dos tiran de los esquís y ella está debajo del hielo"),
    ("2-3", "hielo_cara", "primer", "mano", "2 · su cara contra la losa: está viva"),
    ("2+26", "hielo_tiran", "medio", "mano", "2 · los dos tiran, sube un palmo y se les vuelve a ir · 80 MINUTOS"),
    ("3-3", "hielo_respira", "medio", "mano", "3 · Chispa, encima del hielo, la mira: «¿Y cómo respira?»"),
    ("4-3", "hielo_bolsa", "primer", "dolly_in", "4 · la bolsa de aire se ilumina · AIRE"),
    ("5-3", "hielo_esquia", "general", "travelling", "5 · unos minutos antes: baja esquiando y tropieza"),
    ("5+28", "hielo_cae", "general", "mano", "5 · atraviesa el hielo de cabeza"),
    ("6-3", "hielo_agarran", "medio", "mano", "6 · se hunde; llegan los dos y agarran los esquís"),
    ("6+72", "hielo_corriente", "general", "mano", "6 · tiran, y la corriente tira más"),
    ("7-3", "hielo_ayuda", "general", "travelling", "7 · llegan corriendo con una pala"),
    ("7+33", "hielo_pala", "medio", "mano", "7 · la pala de nieve se dobla contra la losa · 20 CM"),
    ("8-3", "hielo_topo", "medio", "mano", "8 · Topo, asomado: «¿Cuánto va a aguantar?»"),
    ("9-3", "hielo_cuarenta", "primer", "dolly_in", "9 · el reloj llega a 40 y se le cierran los ojos"),
    ("9+45", "hielo_para", "detalle", "dolly_in", "9 · el corazón late cada vez menos y se para"),
    ("10-3", "hielo_rompe", "medio", "mano", "10 · más abajo, una pala de punta rompe la losa · MINUTO 80"),
    ("10+52", "hielo_sacan", "general", "mano", "10 · la sacan"),
    ("11-3", "hielo_camilla", "general", "dolly_in", "11 · Topo junto al trineo: «Ya es tarde… ¿no?»"),
    ("12-3", "hosp_plana", "general", "dolly_in", "12 · la línea plana en el monitor"),
    ("12+38", "hosp_grados", "detalle", "fija", "12 · el termómetro cae de 37 a 13,7"),
    ("13-3", "hosp_medico", "medio", "dolly_in", "13 · van a taparla y el médico para la sábana"),
    ("13+73", "hosp_caliente", "medio", "mano", "13 · señala la meta: 37 °C"),
    ("14-3", "hosp_sangre", "medio", "travelling", "14 · la sangre sale azul y la máquina la calienta"),
    ("14+61", "hosp_vuelve", "primer", "dolly_in", "14 · vuelve roja y a ella se le va el azul de la cara"),
    ("15-3", "hosp_late", "general", "mano", "15 · la línea salta"),
    ("16-3", "hosp_cerebro", "detalle", "dolly_in", "16 · su cabeza en corte: el frío, y el cerebro protegido"),
    ("17-3", "hosp_nadie", "general", "dolly_in", "17 · nueve retratos apagados · 0 SUPERVIVIENTES"),
    ("17+63", "hosp_ocho", "general", "dolly_out", "17 · se enciende ella, y después ocho más"),
    ("18-3", "hielo_amigo", "medio", "mano", "18 · Topo señala al amigo del esquí"),
    ("19-3", "hosp_batas", "medio", "dolly_out", "19 · el amigo cambia el abrigo por la bata, y llega ella con la suya"),
    ("19+89", "hielo_final", "general", "dolly_out", "19 · las manos en el esquí → se abre hasta el fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cifra", "desde": "2+30", "hasta": "3-5", "texto": "80 MINUTOS", "sub": "BAJO EL HIELO", "y": 210, "size": 138},
    {"tipo": "cartela", "desde": "5", "hasta": "5+27", "texto": "NORUEGA, 1999", "sub": "20 de mayo", "y": 250},
    {"tipo": "cifra", "desde": "7+58", "hasta": "8-5", "texto": "20 CM", "sub": "DE HIELO", "y": 170, "size": 140},
    {"tipo": "cartela", "desde": "10", "hasta": "10+49", "texto": "MINUTO 80", "sub": "arroyo abajo", "y": 190},
    {"tipo": "siguenos", "desde": "19>-20", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

MUSICA = [("0", "tension", 0.8), ("3-3", "misterio", 0.4), ("5-3", "aventura", 0.6), ("5+37", "tension", 0.8), ("8-3", "misterio", 0.2), ("9+45", "misterio", 0.06), ("10-3", "tension", 0.6),
          ("11-3", "misterio", 0.25), ("13-3", "misterio", 0.35), ("14-3", "aventura", 0.55), ("15-3", "epica", 0.8), ("16-3", "misterio", 0.4), ("17+63", "epica", 0.65), ("18-3", "misterio", 0.35), ("19-3", "epica", 0.55), ("19+89", "tension", 0.7)]

SFX = [("0", "riada", 0.35, 1.5), ("0+13", "golpe_seco", 0.6, 0.5), ("2-3", "burbujas", 0.5, 1.0), ("2+30", "golpe_seco", 0.5, 0.5), ("2+36", "crujido", 0.2, 1.0), ("4-3", "burbujas", 0.3, 1.2),
       ("5-3", "viento", 0.5, 1.1), ("5+21", "golpe_seco", 0.7, 0.4), ("5+37", "hielo", 0.6, 1.2), ("5+37", "chapuzon", 0.5, 1.4), ("6+14", "golpe_seco", 0.6, 0.4), ("6+22", "golpe_seco", 0.6, 0.4),
       ("6+72", "crujido", 0.35, 1.0), ("6+84", "riada", 0.4, 1.4), ("7+40", "golpe_seco", 0.45, 0.4), ("7+54", "golpe_seco", 0.5, 0.4), ("7+68", "golpe_seco", 0.6, 0.5), ("7+68", "hielo", 0.2, 0.8),
       ("9-3", "tic_tac", 0.25, 1.5), ("9+47", "corazon", 0.6, 0.5), ("9+59", "corazon", 0.48, 0.5), ("9+73", "corazon", 0.32, 0.5), ("9+92", "burbujas", 0.3, 1.0),
       ("10+6", "hielo", 0.28, 0.6), ("10+21", "hielo", 0.32, 0.7), ("10+38", "hielo", 0.62, 1.4), ("10+38", "chapuzon", 0.3, 1.2), ("10+53", "chorreo", 0.4, 1.0), ("11-3", "viento", 0.25, 1.8),
       ("12-3", "monitor_plano", 0.16, 1.4), ("12+61", "golpe_seco", 0.7, 0.5), ("13+13", "golpe_seco", 0.7, 0.4), ("14", "burbujas", 0.25, 1.4), ("14+31", "motor", 0.15, 1.6), ("14+63", "burbujas", 0.3, 1.0),
       ("15-1", "monitor_pip", 0.24, 0.16), ("15+13", "monitor_pip", 0.2, 0.16), ("15+27", "monitor_pip", 0.2, 0.16), ("15+41", "monitor_pip", 0.2, 0.16), ("15-1", "corazon", 0.45, 0.5), ("15+13", "corazon", 0.36, 0.5), ("15+27", "corazon", 0.36, 0.5),
       ("15+6", "vitores", 0.1, 1.6), ("16", "hielo", 0.2, 0.9), ("16+43", "golpe_seco", 0.6, 0.5), ("17+2", "golpe_seco", 0.5, 0.5), ("17+64", "campana", 0.16, 1.2), ("17+102", "vitores", 0.12, 1.4),
       ("18-3", "riada", 0.2, 1.4), ("19+13", "golpe_seco", 0.45, 0.4), ("19+89", "riada", 0.4, 1.6)]

AMBIENTES = [("0", "valle_invierno", 0.6), ("2-3", "bajo_agua", 0.5), ("2+26", "valle_invierno", 0.6), ("4-3", "bajo_agua", 0.45), ("5-3", "valle_invierno", 0.7), ("8-3", "valle_invierno", 0.35), ("9-3", "bajo_agua", 0.45),
             ("9+80", "silencio", 0.0), ("10-3", "valle_invierno", 0.5), ("12-3", "silencio", 0.0), ("18-3", "valle_invierno", 0.5), ("19-3", "silencio", 0.0), ("19+89", "valle_invierno", 0.6)]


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
        "titulo": "80 minutos bajo el hielo",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "0+13", "fuerza": 0.6}, {"t": "2-3", "fuerza": 0.4}, {"t": "5+37", "fuerza": 0.9}, {"t": "10+38", "fuerza": 0.9}, {"t": "15-1", "fuerza": 0.6}],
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
    (RAIZ / "episodios/short-26-bajo-el-hielo/planificacion.md").write_text(
        "# Short 26 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/hielo_planos.tsx` o `hielo_hospital.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
