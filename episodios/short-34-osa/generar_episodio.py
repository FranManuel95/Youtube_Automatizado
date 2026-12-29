"""Short 34 «historia primero» en corte limpio: el hombre al que la misma osa atacó dos veces (Montana, 1 de octubre de 2016).

Cada toma es un plano de `animacion/src/mascotas/osa_planos.tsx` u `osa_planos2.tsx`, pedido por nombre en «pintados».
El bosque, la osa y él están en `osa_set.tsx`. Datos, fuentes y lo que NO se puede decir, en guion.md.

Uso (desde la raíz): python3 episodios/short-34-osa/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-34"
PUB = RAIZ / "animacion/public" / EP
COLA = 42

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "osa_f0", "general", "mano", "1 · fotograma 0: la osa, enorme, con la boca abierta sobre la nuca de él, tumbado boca abajo"),
    ("2-3", "osa_solo", "gran_general", "travelling", "2 · él, diminuto, solo entre pinos gigantes · HISTORIA REAL, Montana, 2016"),
    ("2+70", "osa_crias", "medio", "fija", "2 · la osa levanta la cabeza; a su lado, dos crías"),
    ("2+108", "osa_carga", "general", "mano", "2 · se le echa encima: carga de frente a cámara"),
    ("3-3", "osa_espray", "medio", "mano", "3 · él vacía el espray; la nube naranja la tapa"),
    ("3+38", "osa_atraviesa", "primer", "mano", "3 · y ella la atraviesa, con el hocico teñido de naranja"),
    ("4-3", "osa_tumba", "general", "mano", "4 · se tira boca abajo"),
    ("4+33", "osa_nuca", "detalle", "fija", "4 · las dos manos en la nuca; el hocico entra por arriba"),
    ("5-3", "osa_muerde", "medio", "mano", "5 · le muerde un brazo por encima de la manga"),
    ("5+30", "osa_dolor", "primer", "mano", "5 · la cara de él, apretando los dientes"),
    ("5+74", "osa_seva", "general", "fija", "5 · la osa se marcha con sus crías"),
    ("6-3", "osa_ojo", "primer", "fija", "6 · «Que no vuelva», en off: abre un ojo y mira"),
    ("7-3", "osa_levanta", "medio", "mano", "7 · se levanta, con las mangas rotas"),
    ("7+26", "osa_mapa", "gran_general", "fija", "7 · el sendero desde arriba, hasta el coche · CASI 5 KM"),
    ("8-3", "osa_baja", "general", "travelling", "8 · baja deprisa, mirando atrás"),
    ("8+30", "osa_botas", "detalle", "travelling", "8 · las botas, a ras de suelo"),
    ("8+62", "osa_detras", "medio", "dolly_in", "8 · detrás de él, algo enorme sale de los arbustos"),
    ("9-3", "osa_misma", "primer", "fija", "9 · el hocico naranja: es la misma"),
    ("10-3", "osa_otravez", "primer", "mano", "10 · «¡Otra vez no!», en off sobre su cara"),
    ("11-3", "osa_tira", "general", "mano", "11 · se tira al suelo y ella ya está encima"),
    ("11+33", "osa_hueso", "detalle", "mano", "11 · la mandíbula se cierra sobre la manga (sin sangre)"),
    ("12-3", "osa_crac", "detalle", "fija", "12 · ¡CRAC! sobre negro"),
    ("12+24", "osa_gemido", "primer", "mano", "12 · se le escapa el gemido, y el sonido sube hacia ella"),
    ("13-3", "osa_oreja", "detalle", "fija", "13 · la oreja gira hacia el sonido"),
    ("13+28", "osa_masmuerde", "general", "mano", "13 · lo sacude"),
    ("14-3", "osa_aguanta", "primer", "fija", "14 · quieto, con el hocico respirándole encima"),
    ("14+54", "osa_callan", "medio", "fija", "14 · Topo y Chispa, detrás de un tronco, con las manos en la boca (su único plano)"),
    ("15-3", "osa_para", "medio", "fija", "15 · suelta el brazo y levanta la cabeza"),
    ("15+33", "osa_zarpa", "detalle", "fija", "15 · la zarpa se planta a su lado"),
    ("16-3", "osa_depie", "gran_general", "fija", "16 · se abre el plano: ella, de pie encima de él, sin moverse"),
    ("17-3", "osa_diez", "primer", "fija", "17 · él, sin respirar · 10 s"),
    ("17+38", "osa_veinte", "detalle", "fija", "17 · una gota de baba cae a un palmo de su cara · 20 s"),
    ("17+64", "osa_treinta", "primer", "fija", "17 · lo que ve él: ella, desde abajo · 30 s"),
    ("18-3", "osa_fin", "general", "fija", "18 · se marcha entre los pinos, con las crías"),
    ("19-3", "osa_llega", "general", "mano", "19 · llega andando al coche"),
    ("19+33", "osa_conduce", "medio", "mano", "19 · al volante, él solo"),
    ("19+66", "osa_carretera", "gran_general", "fija", "19 · la carretera hasta el hospital"),
    ("20-3", "osa_sheriff", "medio", "mano", "20 · el sheriff lo cuenta"),
    ("20+44", "osa_muerto", "general", "fija", "20 · ella lo olfatea, él no se mueve, y pierde el interés"),
    ("20+76", "osa_bucle", "general", "dolly_in", "cierre · los segundos de antes del fotograma 0: baja la cabeza hacia él (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "2-2", "hasta": "2+69", "texto": "HISTORIA REAL", "sub": "Montana, EE. UU., 2016", "y": 170},
    {"tipo": "siguenos", "desde": "20+80", "texto": "¿Más historias que *YA PASARON*?", "y": 108},
]

# empieza arriba, respira al marcharse ella, crece otra vez, corta en seco en el «¡crac!» y se queda casi en silencio hasta que se va de verdad
MUSICA = [("0", "tension", 0.6), ("2-3", "misterio", 0.4), ("2+70", "tension", 0.55), ("2+108", "tension", 0.95), ("4-3", "tension", 0.8), ("5-3", "tension", 0.75), ("5+74", "misterio", 0.25), ("6-3", "misterio", 0.1),
          ("7-3", "epica", 0.35), ("7+26", "misterio", 0.45), ("8-3", "misterio", 0.6), ("8+62", "tension", 0.45), ("9-3", "tension", 0.6), ("10-3", "tension", 0.85), ("11-3", "tension", 0.95), ("12-3", "misterio", 0.0), ("12+24", "misterio", 0.15),
          ("13-3", "tension", 0.4), ("13+28", "tension", 1.0), ("14-3", "misterio", 0.2), ("14+54", "misterio", 0.1), ("15-3", "misterio", 0.05), ("16-3", "tension", 0.3), ("17-3", "misterio", 0.0), ("17+64", "tension", 0.25),
          ("18-3", "epica", 0.35), ("19-3", "epica", 0.6), ("19+66", "epica", 0.8), ("20-3", "epica", 0.4), ("20+44", "misterio", 0.3), ("20+76", "tension", 0.6)]

SFX = [("0+0", "rugido_osa", 0.13, 1.0), ("1>+4", "bufido", 0.3, 0.5), ("2+0", "pasos", 0.22, 2.1), ("2+76", "bufido", 0.35, 0.7), ("2+108", "zancadas", 0.6, 0.9), ("2+114", "rugido_osa", 0.45, 1.0), ("3+0", "extintor", 0.26, 1.1), ("3+38", "rugido_osa", 0.27, 1.1),
       ("4+6", "golpe_seco", 0.6, 0.4), ("4+8", "zancadas", 0.4, 0.7), ("4+36", "tela", 0.3, 0.4), ("4+44", "bufido", 0.4, 0.6), ("5+3", "golpe_seco", 0.38, 0.3), ("5+4", "grunido", 0.2, 0.9), ("5+16", "tela", 0.22, 0.6),
       ("5+38", "grunido", 0.2, 0.9), ("5+50", "tela", 0.2, 0.5), ("5+78", "zancadas", 0.22, 0.9), ("6-6", "corazon", 0.22, 0.5), ("6+36", "corazon", 0.24, 0.5), ("7+0", "tela", 0.3, 0.6), ("7+32", "papel", 0.2, 0.5),
       ("8+0", "pasos", 0.42, 2.0), ("8+66", "tela", 0.4, 0.8), ("8+76", "rama", 0.4, 0.35), ("8+92", "bufido", 0.45, 0.9), ("8>+1", "grunido", 0.5, 0.55), ("9-3", "golpe_seco", 0.35, 0.3), ("9+8", "bufido", 0.1, 1.0), ("10+0", "zancadas", 0.4, 1.3),
       ("11+5", "golpe_seco", 0.42, 0.4), ("11+8", "rugido_osa", 0.22, 0.8), ("11+39", "golpe_seco", 0.42, 0.3), ("11+44", "grunido", 0.27, 1.1), ("12-3", "rama", 0.95, 0.35), ("12-2", "golpe_seco", 0.5, 0.5),
       ("13+0", "bufido", 0.4, 0.8), ("13+28", "rugido_osa", 0.5, 0.9), ("13+36", "tela", 0.45, 0.6), ("13+54", "grunido", 0.5, 0.8), ("14+2", "bufido", 0.35, 1.1), ("14+40", "corazon", 0.3, 0.5), ("14+60", "corazon", 0.26, 0.5), ("14+80", "corazon", 0.22, 0.5),
       ("15+2", "bufido", 0.3, 0.9), ("15+34", "golpe_seco", 0.6, 0.45), ("16+4", "bufido", 0.4, 1.2), ("16+40", "bufido", 0.32, 1.0), ("16>+3", "corazon", 0.4, 0.4), ("17+20", "corazon", 0.36, 0.5), ("17+38", "corazon", 0.34, 0.5), ("17+50", "gota", 0.45, 0.4),
       ("17+66", "bufido", 0.42, 1.1), ("17+90", "corazon", 0.3, 0.5), ("18+0", "pasos", 0.12, 1.5), ("19+0", "pasos", 0.3, 0.8), ("19+31", "golpe_seco", 0.4, 0.3), ("19+33", "motor", 0.28, 2.0), ("20+46", "bufido", 0.35, 0.8),
       ("20+80", "bufido", 0.4, 1.0), ("20>+10", "grunido", 0.5, 1.1)]

AMBIENTES = [("0", "bosque_quieto", 0.4), ("2-3", "bosque_dia", 0.6), ("2+108", "bosque_quieto", 0.4), ("6-3", "bosque_quieto", 0.5), ("7-3", "bosque_dia", 0.45), ("8+62", "bosque_quieto", 0.45), ("12-3", "bosque_quieto", 0.1),
             ("13-3", "bosque_quieto", 0.4), ("18-3", "bosque_dia", 0.4), ("20+44", "bosque_quieto", 0.45)]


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
        "titulo": "¡No hagas ruido!",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "2+116", "fuerza": 0.5}, {"t": "3+40", "fuerza": 0.7}, {"t": "4+6", "fuerza": 0.6}, {"t": "9-1", "fuerza": 0.5}, {"t": "11+5", "fuerza": 0.7}, {"t": "11+39", "fuerza": 0.7}, {"t": "12-2", "fuerza": 0.9}, {"t": "15+34", "fuerza": 0.5}],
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
    (RAIZ / "episodios/short-34-osa/planificacion.md").write_text(
        "# Short 34 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/osa_planos.tsx` u `osa_planos2.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
