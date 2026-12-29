"""Short 35 «historia primero» en corte limpio: el turista al que no engancharon al ala delta (Interlaken, Suiza, 2018).

Cada toma es un plano de `animacion/src/mascotas/ala_planos.tsx` u `ala_planos2.tsx`, pedido por nombre en «pintados».
El ala, los dos hombres y el valle están en `ala_set.tsx`. Datos, fuentes y lo que NO se puede decir, en guion.md.

Uso (desde la raíz): python3 episodios/short-35-ala-delta/generar_episodio.py . [EP]
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = sys.argv[2] if len(sys.argv) > 2 else "short-35"
PUB = RAIZ / "animacion/public" / EP
COLA = 50

# (marca, plano, tamaño, movimiento, qué se ve)
TOMAS = [
    ("0", "ala_f0", "general", "mano", "1 · fotograma 0: cuelga de una mano bajo el ala, sobre el valle, y su gancho amarillo baila suelto"),
    ("2-3", "ala_lejos", "gran_general", "travelling", "2 · el ala, diminuta, en mitad del cielo, con él colgando · HISTORIA REAL, Interlaken, 2018"),
    ("2+33", "ala_ladera", "general", "travelling", "2 · un minuto antes: los dos corren ladera abajo, sonriendo"),
    ("3-3", "ala_pulgar", "medio", "fija", "3 · el piloto levanta el pulgar; la cinta amarilla cuelga sola entre los dos"),
    ("3+33", "ala_gancho", "detalle", "fija", "3 · el gancho pasa por su espalda y no se engancha en la anilla"),
    ("4-3", "ala_despega", "general", "travelling", "4 · los pies dejan el suelo… y él se queda colgando"),
    ("4+50", "ala_sinsuelo", "detalle", "mano", "4 · bajo sus botas se acaba la ladera"),
    ("5-3", "ala_unamano", "medio", "mano", "5 · cuelga de la barra con una sola mano"),
    ("5+53", "ala_agarra", "primer", "mano", "5 · con la otra se agarra al piloto"),
    ("6-3", "ala_sujeta", "detalle", "fija", "6 · la mano del piloto se cierra en su arnés"),
    ("6+52", "ala_unasola", "general", "mano", "6 · y vuela con la que le queda; el ala se inclina"),
    ("7-3", "ala_quiere", "primer", "mano", "7 · «Pues que baje ya», en off sobre él"),
    ("8-3", "ala_baja", "general", "mano", "8 · el piloto empuja el morro hacia abajo"),
    ("8+27", "ala_viento", "gran_general", "fija", "8 · y el aire los levanta: flechas hacia arriba"),
    ("9-3", "ala_alto", "gran_general", "fija", "9 · desde el suelo, Topo y Chispa los ven hacerse pequeños (su único plano)"),
    ("10-3", "ala_mira", "primer", "fija", "10 · mira hacia abajo"),
    ("10+24", "ala_abajo", "detalle", "dolly_in", "10 · lo que ve: sus botas y, muy abajo, el valle"),
    ("10+52", "ala_piensa", "primer", "dolly_in", "10 · cierra los ojos"),
    ("11-3", "ala_resbala", "medio", "mano", "11 · la mano derecha se le va"),
    ("11+24", "ala_pierna", "medio", "mano", "11 · y solo alcanza la pierna del piloto"),
    ("12-3", "ala_dedos", "detalle", "dolly_in", "12 · en la barra, los dedos se abren uno a uno"),
    ("13-3", "ala_esamano", "primer", "mano", "13 · «¡Esa mano no!», en off: mira hacia arriba"),
    ("14-3", "ala_prado", "gran_general", "dolly_in", "14 · un prado grande y vacío"),
    ("14+40", "ala_rapido", "general", "mano", "14 · bajan a ras de hierba · 70 KM/H"),
    ("15-3", "ala_cinco", "detalle", "mano", "15 · solo quedan dos dedos · 5 SEGUNDOS"),
    ("15+35", "ala_cincocara", "primer", "mano", "15 · la cara, apretando los dientes"),
    ("16-3", "ala_toca", "detalle", "mano", "16 · las botas tocan la hierba"),
    ("16+40", "ala_escapa", "detalle", "fija", "16 · y los dedos sueltan la barra"),
    ("16>+1", "ala_rueda", "general", "mano", "16 · rueda por el prado; el ala se va"),
    ("17-3", "ala_vivo", "primer", "fija", "17 · tumbado en la hierba, abre los ojos"),
    ("17+30", "ala_sentado", "medio", "fija", "17 · se sienta y se mira la mano"),
    ("17+57", "ala_reloj", "primer", "dolly_in", "17 · la mano que ha aguantado · 2 MIN 14 S"),
    ("18-3", "ala_muneca", "medio", "fija", "18 · la escayola y el cabestrillo aparecen con la voz"),
    ("19-3", "ala_vuelve", "gran_general", "travelling", "19 · el mismo prado de despegue: vuelve andando hacia un ala"),
    ("19+40", "ala_acerca", "medio", "fija", "19 · otro piloto le acerca el gancho; él no lo pierde de vista"),
    ("20-3", "ala_clic", "detalle", "fija", "20 · el gancho se cierra en la anilla: ¡CLIC!"),
    ("20+30", "ala_bucle", "general", "mano", "cierre · el encuadre del fotograma 0, enganchado y riéndose (bucle)"),
]

ELEMENTOS = [
    {"tipo": "cartela", "desde": "2-2", "hasta": "2+32", "texto": "HISTORIA REAL", "sub": "Interlaken, Suiza, 2018", "y": 170},
    {"tipo": "siguenos", "desde": "20+32", "texto": "¿Más historias que *YA PASARON*?", "y": 108},
]

# arranca arriba, se relaja en la ladera, aprieta desde el despegue, casi calla al mirar abajo, crece hasta el prado y se corta en seco al soltarse
MUSICA = [("0", "tension", 0.75), ("2-3", "tension", 0.55), ("2+33", "misterio", 0.45), ("3+33", "misterio", 0.3), ("4+20", "tension", 0.7), ("5-3", "tension", 0.6), ("6-3", "tension", 0.55), ("7-3", "tension", 0.4), ("8-3", "tension", 0.6),
          ("8+27", "tension", 0.75), ("9-3", "misterio", 0.4), ("10-3", "misterio", 0.15), ("11-3", "tension", 0.95), ("12-3", "tension", 0.6), ("13-3", "tension", 0.8), ("14-3", "tension", 0.6), ("14+40", "tension", 0.95),
          ("15-3", "tension", 0.5), ("16-3", "tension", 1.0), ("16+55", "misterio", 0.0), ("17-3", "misterio", 0.05), ("17+30", "epica", 0.35), ("17+57", "epica", 0.7), ("18-3", "epica", 0.45), ("19-3", "epica", 0.6), ("20-3", "misterio", 0.2), ("20+16", "epica", 0.85)]

SFX = [("0+0", "tela", 0.3, 0.7), ("0+12", "mosqueton", 0.3, 0.35), ("2+33", "zancadas", 0.4, 1.4), ("3+12", "mosqueton", 0.3, 0.35), ("3+33", "tela", 0.25, 0.5), ("3+44", "mosqueton", 0.45, 0.35), ("4+0", "zancadas", 0.45, 0.8), ("4+22", "tela", 0.55, 0.7),
       ("4+24", "golpe_seco", 0.5, 0.4), ("4+50", "viento", 0.35, 1.6), ("5+4", "tela", 0.25, 0.6), ("5+66", "golpe_seco", 0.4, 0.3), ("6-3", "golpe_seco", 0.45, 0.35), ("6+54", "tela", 0.4, 0.8), ("6+60", "acero", 0.2, 1.0), ("8+0", "tela", 0.3, 0.8),
       ("8+30", "viento", 0.5, 2.2), ("9+0", "viento", 0.2, 1.4), ("10+2", "corazon", 0.35, 0.5), ("10+26", "viento", 0.35, 1.2), ("10+54", "corazon", 0.4, 0.5), ("10+78", "corazon", 0.35, 0.5), ("10+102", "corazon", 0.3, 0.5),
       ("11+2", "tela", 0.55, 0.6), ("11+7", "golpe_seco", 0.35, 0.3), ("11+36", "golpe_seco", 0.55, 0.4), ("11>+1", "acero", 0.2, 0.7), ("12+12", "mosqueton", 0.25, 0.3), ("12+50", "mosqueton", 0.25, 0.3), ("12>+2", "corazon", 0.4, 0.5),
       ("14+4", "viento", 0.3, 1.2), ("14+40", "viento", 0.45, 2.0), ("14+66", "golpe_seco", 0.35, 0.3), ("15-6", "corazon", 0.35, 0.5), ("15+23", "corazon", 0.18, 0.5), ("15>+2", "corazon", 0.4, 0.5), ("16+8", "zancadas", 0.4, 0.9), ("16+45", "tela", 0.4, 0.4),
       ("16+56", "golpe_seco", 0.6, 0.4), ("16>+3", "golpe_seco", 0.9, 0.5), ("16>+10", "tela", 0.5, 0.7), ("16>+16", "golpe_seco", 0.5, 0.4), ("17-2", "bufido", 0.2, 0.8), ("17+30", "tela", 0.25, 0.5), ("17+57", "golpe_seco", 0.3, 0.3), ("17+82", "golpe_seco", 0.3, 0.3),
       ("18+9", "golpe_seco", 0.3, 0.3), ("18+43", "tela", 0.35, 0.4), ("19+0", "pasos", 0.25, 1.3), ("19+44", "mosqueton", 0.3, 0.35), ("20+9", "mosqueton", 0.4, 0.2), ("20>+2", "enganche", 0.3, 0.6), ("20+30", "viento", 0.3, 2.0), ("20+34", "tela", 0.25, 0.7)]

AMBIENTES = [("0", "cielo", 0.7), ("2+33", "valle", 0.6), ("4+22", "cielo", 0.6), ("9-3", "valle", 0.5), ("10-3", "cielo", 0.45), ("11-3", "cielo", 0.7), ("16+56", "silencio", 0.2), ("17-3", "bosque_dia", 0.5),
             ("18-3", "casa", 0.35), ("19-3", "valle", 0.6), ("20+30", "cielo", 0.45)]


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
        "titulo": "¡No te sueltes!",
        "voz": f"{EP}/voz.wav",
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "4+24", "fuerza": 0.7}, {"t": "5+66", "fuerza": 0.5}, {"t": "8+30", "fuerza": 0.5}, {"t": "11+7", "fuerza": 0.7}, {"t": "11+36", "fuerza": 0.7}, {"t": "16+9", "fuerza": 0.6}, {"t": "16>+3", "fuerza": 0.9}],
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
    (RAIZ / "episodios/short-35-ala-delta/planificacion.md").write_text(
        "# Short 35 · planificación (corte limpio)\n\nCada toma es un plano de `animacion/src/mascotas/ala_planos.tsx` u `ala_planos2.tsx`.\n\n"
        "| Marca | Fotogramas | Plano | Tamaño | Qué se ve |\n|---|---|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {total / 30:.1f} s · la más larga {max(b - a for a, b in zip(ini, ini[1:])) / 30:.1f} s")


if __name__ == "__main__":
    main()
