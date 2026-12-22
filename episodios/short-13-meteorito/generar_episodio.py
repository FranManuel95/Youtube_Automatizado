"""Short 13 v3 «historia primero» en 3D (Yulia Karbysheva y los 44 niños; Cheliábinsk, 15-2-2013).

Las tomas son vídeos ya renderizados con Blender (animacion/blender/short13.py + acabar.py) en public/<EP>/3d/<toma>.mp4; Remotion pone
encima subtítulos, cifras, cierre «síguenos» y sonido. Las mascotas y el mundo 2D no se pintan (planos3d).

Uso (desde la raíz): python episodios/short-13-meteorito/generar_episodio.py . [EP] [--duraciones]
  EP             carpeta en public/ (short-13 por defecto; short-13-previa para la previa sin voces)
  --duraciones   solo dice cuánto dura cada toma en el montaje y cuántos fotogramas (a 15 fps) hay que renderizar
"""
import json
import sys
from pathlib import Path

args = [a for a in sys.argv[1:] if not a.startswith("--")]
RAIZ = Path(args[0] if args else ".")
EP = args[1] if len(args) > 1 else "short-13"
PUB = RAIZ / "animacion/public" / EP
COLA = 51

# (marca, toma 3D, segundos que se saltan del clip, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "misterio", 0, "general", "dolly_in", "1 · fotograma 0: aula al sol; los niños bajo las mesas y la profesora, sola y de pie"),
    ("1+42", "cerca", 0, "primer", "dolly_in", "1 · dos niños escondidos, muy de cerca"),
    ("2-3", "chispa_mesa", 0, "medio", "dolly_in", "2 · Chispa, escondida con ellos: «¿Por qué?»"),
    ("3-4", "ciudad", 0, "gran_general", "dolly_in", "3 · avenida nevada de Cheliábinsk al amanecer · CHELIÁBINSK · RUSIA"),
    ("4-4", "bolido", 0, "general", "mano", "4 · la bola de fuego cruza el cielo y las sombras giran por toda la calle"),
    ("5-3", "chispa_calle", 0, "medio", "mano", "5 · Chispa mira al cielo: «¿Qué era?»"),
    ("6-4", "roca", 0, "detalle", "dolly_in", "6 · la roca ardiendo sobre la Tierra · ≈ 20 METROS · +60.000 KM/H"),
    ("7-4", "estallido", 0, "gran_general", "mano", "7 · fogonazo; queda la estela · SILENCIO"),
    ("8-4", "fachada", 0, "general", "grua", "8 · un edificio entero asomado a las ventanas"),
    ("8+70", "ninos_ventana", 0, "medio", "dolly_in", "8 · los niños del colegio, pegados al cristal"),
    ("9-4", "yulia", 0, "primer", "dolly_in", "9 · Yulia se da cuenta de que falta algo · FALTA EL GOLPE"),
    ("10-3", "topo", 0, "medio", "mano", "10 · Topo, entre los niños: «¿Qué golpe?»"),
    ("11-4", "grito", 0, "general", "mano", "11 · ¡Bajo las mesas! · LUZ: YA · SONIDO: 2 MIN"),
    ("12-4", "onda", 0, "gran_general", "mano", "12 · la onda baja por la avenida y se traga la cámara"),
    ("12+56", "cristales", 0, "general", "mano", "12 · los ventanales del aula revientan a cámara lenta"),
    ("13-6", "calle_rota", 0, "gran_general", "grua", "13 · la calle con todas las ventanas rotas · ≈ 1.500 HERIDOS"),
    ("14-4", "ilesos", 0, "general", "dolly_out", "14-16 · Chispa pregunta; los niños salen de debajo · 44 DE 44"),
    ("17-4", "puertas", 0, "medio", "mano", "17 · Yulia corre a abrir las puertas de cristal"),
    ("18-4", "patio", 0, "general", "dolly_out", "18-19 · todos fuera, en la nieve; las mascotas cierran"),
    ("19>+6", "vuelta", 0, "general", "dolly_out", "cola · vuelve al aula del fotograma 0 (la toma inicial al revés: bucle sin salto)"),
]

ELEMENTOS = [
    {"tipo": "cifra", "desde": "1+20", "hasta": "2-4", "texto": "44", "sub": "NIÑOS ESCONDIDOS", "y": 250, "size": 230},
    {"tipo": "cartela", "desde": "3", "hasta": "4-6", "texto": "CHELIÁBINSK · RUSIA", "sub": "15 de febrero de 2013 · 9:20", "y": 250},
    {"tipo": "cifra", "desde": "6+12", "hasta": "6+66", "texto": "≈ 20 m", "sub": "COMO UN EDIFICIO DE 6 PISOS", "y": 250, "size": 190},
    {"tipo": "cifra", "desde": "6+70", "hasta": "7-6", "texto": "+60.000", "sub": "KM POR HORA", "y": 250, "size": 180},
    {"tipo": "cifra", "desde": "7+22", "hasta": "7+84", "texto": "+20 km", "sub": "DE ALTURA", "y": 250, "size": 190},
    {"tipo": "cartela", "desde": "11+4", "hasta": "12-6", "texto": "LUZ: YA · SONIDO: 2 MIN", "sub": "el estruendo aún viene de camino", "y": 250},
    {"tipo": "cifra", "desde": "13+4", "hasta": "14-6", "texto": "≈ 1.500", "sub": "PERSONAS HERIDAS", "y": 250, "size": 190},
    {"tipo": "cifra", "desde": "15+4", "hasta": "17-6", "texto": "44 DE 44", "sub": "SIN UN RASGUÑO", "y": 250, "size": 170},
    {"tipo": "siguenos", "desde": "19>-20", "texto": "¿Más historias que *YA PASARON*?"},
]

MUSICA = [("0", "misterio", 0.5), ("3", "aventura", 0.4), ("4", "tension", 0.55), ("6", "epica", 0.55), ("7+20", "misterio", 0.18),
          ("8", "misterio", 0.35), ("9", "tension", 0.5), ("11", "tension", 0.65), ("12", "epica", 0.6), ("13", "misterio", 0.4),
          ("15", "aventura", 0.5), ("17", "tension", 0.5), ("18", "epica", 0.6), ("19>", "misterio", 0.5)]

# el mundo 3D no tiene elementos 2D de los que deducir el sonido: efectos por nombre (sonido_fx.py)
SFX = [("0", "tic_tac", 0.30, 1.6), ("1+42", "latido", 0.55, 1.6), ("3", "viento", 0.9, 3.8), ("4-4", "meteoro", 1.4, 3.4),
       ("6-4", "meteoro", 1.5, 4.6), ("7", "estallido_lejano", 1.3, 3.0), ("7+66", "viento", 0.8, 2.4), ("8-4", "pupitres", 0.12, 1.2),
       ("9", "latido", 0.7, 4.0), ("10-3", "tic_tac", 0.28, 1.5), ("11-2", "pupitres", 0.55, 1.6), ("12-4", "onda_expansiva", 0.35, 4.8),
       ("12+56", "cristales", 1.5, 3.0), ("12+74", "cristales", 0.8, 2.4), ("13-6", "pitido_oidos", 0.6, 2.2), ("13", "alarma_coche", 0.22, 4.4),
       ("13+20", "cristales", 0.3, 1.6), ("15", "vitores", 0.22, 2.2), ("17+81", "cristales", 1.5, 2.4), ("17+81", "golpe_seco", 0.8, 0.5),
       ("18", "vitores", 0.25, 3.0), ("18", "viento", 0.5, 3.0), ("19>+6", "tic_tac", 0.30, 1.4)]

AMBIENTES = [("0", "estudio", 0.3)]


def main() -> None:
    lineas = json.loads((PUB / "linea_tiempo.json").read_text())

    def f(m: str) -> int:  # misma sintaxis que tipos.ts
        import re
        n, fin, d = re.fullmatch(r"(\d+)(>)?([+-]\d+)?", m).groups()
        if n == "0":
            return int(d or 0)
        ln = lineas[int(n) - 1]
        return round((ln["fin"] if fin else ln["ini"]) * 30) + int(d or 0)

    total = round(lineas[-1]["fin"] * 30) + COLA
    ini = [f(t[0]) for t in TOMAS] + [total]
    if (PUB / "visemas.json").exists():  # bocas de las mascotas dentro de cada toma 3D (las lee short13.py)
        vis = json.loads((PUB / "visemas.json").read_text())
        trozos = {t[1]: {q: vis[q][ini[k]:ini[k + 1]] for q in ("chispa", "topo") if vis[q][ini[k]:ini[k + 1]].strip()} for k, t in enumerate(TOMAS)}
        (PUB / "visemas_tomas.json").write_text(json.dumps({n: v for n, v in trozos.items() if v}, ensure_ascii=False, indent=1) + "\n")
    if "--duraciones" in sys.argv:
        for k, t in enumerate(TOMAS):
            d = (ini[k + 1] - ini[k]) / 30 + t[2]
            print(f"{t[1]} {d:.2f}s {int(d * 15 + 1.999)}")
        print(f"total {total / 30:.1f}s")
        return
    faltan = [t[1] for t in TOMAS if not (PUB / f"3d/{t[1]}.mp4").exists()]
    e = json.loads((PUB / "episodio.json").read_text()) if (PUB / "episodio.json").exists() else {}
    oculto = {q: {"oculto": True} for q in ("chispa", "topo", "bit")}
    nuevo = {
        "titulo": "La profesora que metió a 44 niños bajo las mesas (Cheliábinsk, 2013)",
        "voz": e.get("voz", f"{EP}/voz.wav"),
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "12-2", "fuerza": 1.2}, {"t": "12+58", "fuerza": 1.0}, {"t": "17+81", "fuerza": 0.7}],
        "noche": [], "cola": COLA, "bandas": [], "mundos": [], "acciones": {}, "estados": [], "pantallas": [], "vestuario": [],
        "planos3d": [{"t": t, "archivo": f"{EP}/3d/{n}.mp4", **({"ini": i} if i else {})} for t, n, i, *_ in TOMAS],
        "tomas": [{"t": t, "tam": tam, "x": 540, "y": 960, "mov": mov, "pos": oculto} for t, _, _, tam, mov, _ in TOMAS],
        "subtitulos_sombra": True,
        "elementos": ELEMENTOS,
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "sfx": [{"t": t, "fx": n, "vol": v, "dur": d} for t, n, v, d in SFX],
            "musica": {"estilo": "misterio", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": t, "lugar": lg, "nivel": n} for t, lg, n in AMBIENTES],
        },
    }
    (PUB / "episodio.json").write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | `{n}` | {tam} | {q} |" for t, n, _, tam, _, q in TOMAS)
    (RAIZ / "episodios/short-13-meteorito/planificacion.md").write_text(
        "# Short 13 · planificación (3D con Blender)\n\nCada toma es un vídeo de `animacion/blender/short13.py` acabado con `acabar.py`.\n\n"
        "| Marca | Toma | Tamaño | Qué se ve |\n|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s" + (f" · FALTAN: {', '.join(faltan)}" if faltan else ""))


if __name__ == "__main__":
    main()
