"""Short 25 «historia primero» en corte limpio: el piloto que voló 22 minutos fuera de la cabina (BAC 1-11, 1990).

Cada toma es un plano de `animacion/src/mascotas/piloto_planos.tsx` o `piloto_escenas.tsx`, pedido por nombre en «pintados».
Datos: informe AAIB 1/92 (ver guion.md). Mismo motor y misma sintaxis de marcas que el Short 14.

Uso (desde la raíz): python episodios/short-25-piloto-ventana/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-25"
PUB = RAIZ / "animacion/public" / EP
COLA = 45

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "piloto_fuera", "general", "mano", "1 · fotograma 0: medio piloto fuera del avión; un auxiliar le agarra las piernas"),
    ("2-3", "piloto_cara", "detalle", "mano", "2 · la cara del piloto contra el viento"),
    ("2+26", "piloto_entero", "gran_general", "mano", "2 · el avión entero, abierto en corte, y sigue volando · 22 MINUTOS"),
    ("3-3", "piloto_copiloto", "medio", "mano", "3-4 · el morro se abre: el copiloto, solo a los mandos"),
    ("4+66", "piloto_pasaje", "general", "travelling", "4 · detrás, las filas de pasajeros"),
    ("5-3", "piloto_antes", "medio", "dolly_in", "5 · un segundo antes: el cristal tiembla, salta y se lleva al piloto"),
    ("6-3", "piloto_radio", "detalle", "mano", "6 · el copiloto grita por radio: ¡MAYDAY!"),
    ("6+38", "piloto_sordo", "detalle", "mano", "6 · la respuesta llega y el viento se la lleva letra a letra"),
    ("7-3", "piloto_agarra", "medio", "mano", "7 · el primer auxiliar llega corriendo y lo agarra"),
    ("7+54", "piloto_hielo", "detalle", "mano", "7 · sus brazos se ponen azules y se llenan de hielo"),
    ("8-3", "piloto_releva", "medio", "mano", "8 · otro auxiliar lo releva"),
    ("8+32", "piloto_escurre", "general", "mano", "8 · el piloto se escurre un palmo más · 20 CM MÁS"),
    ("9-3", "piloto_topo", "medio", "mano", "9 · Topo, dentro de la cabina: «¿Está vivo?»"),
    ("10-3", "piloto_inerte", "detalle", "mano", "10 · la cara del piloto, con los ojos cerrados"),
    ("11-3", "piloto_manos", "detalle", "mano", "11 · las manos resbalan pierna abajo"),
    ("12-3", "piloto_tobillos", "medio", "mano", "12 · sentado y atado, el auxiliar cierra las manos en los tobillos"),
    ("13-3", "piloto_patada", "medio", "mano", "13 · las piernas dan patadas; Chispa lo ve"),
    ("14-3", "piloto_alivio", "general", "mano", "14 · ¡está vivo!: sonríen el copiloto y el auxiliar"),
    ("14+40", "piloto_aproxima", "gran_general", "dolly_in", "14 · el avión baja a la pista, con el piloto fuera"),
    ("14+94", "piloto_ruedas", "general", "mano", "14 · las ruedas tocan el suelo"),
    ("15-3", "piloto_pregunta", "medio", "dolly_in", "15 · Topo, ante el hueco vacío: «¿Y por qué saltó el cristal?»"),
    ("16-3", "piloto_taller", "general", "dolly_in", "16 · la víspera, de noche: un mecánico atornilla el cristal nuevo"),
    ("16+48", "piloto_tornillos", "detalle", "dolly_in", "16 · los 90 tornillos: 84 se ponen rojos"),
    ("16+128", "piloto_hueco", "detalle", "dolly_in", "16 · el tornillo fino baila en su hueco y la presión lo expulsa"),
    ("17-3", "piloto_milimetro", "detalle", "dolly_in", "17 · el bueno y el malo, uno encima del otro · 0,66 MM"),
    ("18-3", "piloto_final", "general", "dolly_out", "18 · las manos que no sueltan → se abre hasta el fotograma 0 (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cifra", "desde": "2+34", "hasta": "3-5", "texto": "22 MINUTOS", "sub": "COLGANDO ASÍ", "y": 300, "size": 138},
    {"tipo": "cartela", "desde": "5", "hasta": "5+50", "texto": "UN SEGUNDO ANTES", "sub": "a 5.270 metros", "y": 250},
    {"tipo": "cifra", "desde": "8+66", "hasta": "9-6", "texto": "20 CM MÁS", "sub": "SE ESCURRE", "y": 250, "size": 150},
    {"tipo": "cartela", "desde": "14+44", "hasta": "14+92", "texto": "SOUTHAMPTON", "sub": "22 minutos después", "y": 250},
    {"tipo": "cartela", "desde": "16", "hasta": "16+44", "texto": "CRISTAL NUEVO", "sub": "la víspera del vuelo", "y": 250},
    {"tipo": "cifra", "desde": "17+12", "hasta": "18-6", "texto": "0,66 MM", "sub": "DE DIFERENCIA", "y": 270, "size": 180},
    {"tipo": "siguenos", "desde": "18>-20", "texto": "¿Más historias que *YA PASARON*?", "y": 130},
]

MUSICA = [("0", "tension", 0.8), ("5-3", "misterio", 0.35), ("5+53", "tension", 0.75), ("7-3", "tension", 0.7), ("9-3", "misterio", 0.1), ("11-3", "misterio", 0.3),
          ("12-3", "tension", 0.6), ("13-3", "aventura", 0.6), ("14-3", "epica", 0.7), ("15-3", "misterio", 0.4), ("16-3", "misterio", 0.5), ("17-3", "tension", 0.4), ("18-3", "tension", 0.7)]

SFX = [("0", "viento", 0.9, 1.5), ("0+11", "golpe_seco", 0.8, 0.5), ("2-3", "viento", 1.0, 1.1), ("2+26", "viento", 0.6, 1.6), ("2+34", "golpe_seco", 0.8, 0.5),
       ("3+33", "golpe_seco", 0.6, 0.5), ("4", "viento", 0.35, 3.6), ("5+14", "crujido", 0.45, 1.5), ("5+53", "golpe_seco", 1.0, 0.6), ("5+53", "cristales", 0.3, 1.6),
       ("5+54", "viento", 1.0, 1.9), ("6-3", "alarma_coche", 0.07, 3.2), ("6-3", "viento", 0.45, 1.4), ("6+50", "viento", 0.9, 1.8), ("7+12", "golpe_seco", 0.9, 0.5),
       ("7", "viento", 0.4, 3.4), ("7+58", "crujido", 0.5, 1.6), ("8+10", "golpe_seco", 0.7, 0.5), ("8", "viento", 0.4, 3.2), ("8+62", "golpe_seco", 1.0, 0.5),
       ("8+63", "viento", 0.7, 1.2), ("9-3", "latido", 0.17, 4.2), ("9-3", "viento", 0.14, 4.0), ("11+50", "crujido", 0.3, 0.9), ("12+22", "golpe_seco", 1.0, 0.5),
       ("12", "viento", 0.4, 2.2), ("13+2", "golpe_seco", 0.45, 0.5), ("13+23", "golpe_seco", 0.45, 0.5), ("13+42", "golpe_seco", 0.45, 0.5), ("14", "vitores", 0.22, 1.6),
       ("14+40", "motor", 0.25, 2.0), ("14+107", "golpe_seco", 0.9, 0.5), ("14+107", "onda_expansiva", 0.12, 1.2), ("15", "viento", 0.25, 1.6), ("16-3", "obra", 0.16, 1.7),
       ("16+60", "tic_tac", 0.35, 1.5), ("16+100", "golpe_seco", 0.8, 0.5), ("16+145", "crujido", 0.45, 0.7), ("16+150", "golpe_seco", 0.6, 0.5), ("17+19", "golpe_seco", 0.55, 0.5),
       ("18-3", "viento", 0.5, 3.2), ("18+8", "golpe_seco", 0.5, 0.5)]

AMBIENTES = [("0", "avion", 0.3), ("5-3", "avion", 0.6), ("5+54", "avion", 0.35), ("9-3", "silencio", 0.0), ("12-3", "avion", 0.35), ("15-3", "silencio", 0.0), ("18-3", "avion", 0.35)]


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
        "titulo": "El piloto que voló 22 minutos fuera del avión",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "0+12", "fuerza": 0.7}, {"t": "2-3", "fuerza": 0.5}, {"t": "5+53", "fuerza": 1.0}],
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
    (RAIZ / "episodios/short-25-piloto-ventana/planificacion.md").write_text(
        "# Short 25 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/piloto_planos.tsx` o `piloto_escenas.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
