"""Short 23 «historia primero» (Harrison Okene, Nigeria 2013: casi tres días en una burbuja de aire).

Como el 17 v5 y el 22: sin estudio, sin portales, sin gags. Tono serio (murieron 11 personas).
Orden: gancho (la mano agarra al buzo en el pasillo oscuro) → dónde (el remolcador vuelca de madrugada) → Okene en el
baño, el barco gira → el agua sube y deja una bolsa de aire → Topo: ¿cómo? → el vaso boca abajo → el barco en el fondo,
30 m → casi tres días (contador de horas) → arriba solo buscan cuerpos (buzos bajan) → la linterna encuentra la mano →
¡vivo! → la cámara de descompresión → remate y vuelta al pasillo oscuro (bucle).

Reescribe animacion/public/short-23/episodio.json (conserva la voz) y planificacion.md.
Uso: python episodios/short-23-okene/generar_episodio.py .   (desde la raíz del repo; se puede repetir)
"""
import json
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = RAIZ / "animacion/public/short-23/episodio.json"
PLAN = RAIZ / "episodios/short-23-okene/planificacion.md"

NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}
SOLO = {q: {k: {"oculto": True} for k in ("chispa", "topo", "bit") if k != q} for q in ("chispa", "topo", "bit")}

# (marca, toma, qué se ve)
TOMAS = [
    ("0", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "1 · fotograma 0: pasillo del barco hundido a oscuras; la linterna del buzo barre · «−30 m»"),
    ("1+60", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "1 · «…y una mano»: la luz se queda en una mano que sale de una puerta"),
    ("1+105", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "1 · primer plano (cámara 3D): la mano agarra la muñeca del buzo"),
    ("2", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "2 · Chispa (traje de buzo), en el pasillo: «¿¡Una mano!?»"),
    ("3", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "3 · flashback: el remolcador en el oleaje de madrugada · NIGERIA · 2013"),
    ("3+80", {"tam": "medio", "x": 540, "y": 1000, "mov": "mano", "pos": NADIE},
     "3 · «…vuelca»: da la vuelta y se hunde"),
    ("4", {"tam": "general", "x": 540, "y": 1000, "mov": "dolly_in", "pos": NADIE},
     "4 · corte del barco: Okene (silueta) en el baño; el barco gira 180°"),
    ("5", {"tam": "general", "x": 540, "y": 1000, "mov": "mano", "pos": NADIE},
     "5 · el agua entra y sube…"),
    ("5+60", {"tam": "detalle", "x": 340, "y": 990, "mov": "mano", "pos": NADIE},
     "5 · …y deja una bolsa de aire en la oficina, con Okene dentro"),
    ("6", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]},
     "6 · Topo (traje de buzo), en el fondo del mar: «¿Y cómo va a quedar aire…?»"),
    ("7", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "7 · inserto: un vaso boca abajo entra en el agua; el aire se queda dentro"),
    ("8", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "8 · el barco boca abajo en el fondo; brillo de la bolsa de aire · cota «30 m»"),
    ("9", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "9 · Chispa en el fondo: «¿Y cuánto tiempo aguantó ahí?»"),
    ("10", {"tam": "medio", "x": 340, "y": 1000, "mov": "dolly_in", "pos": NADIE},
     "10 · la bolsa de aire en la oscuridad · contador 0 → 60 HORAS"),
    ("11", {"tam": "general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "11 · de día: el barco de buzos arriba; dos buzos bajan por el cabo"),
    ("12", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "12 · el pasillo: la linterna barre…"),
    ("12+70", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "12 · «…vio una mano»: la luz se queda en la mano"),
    ("13", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "13 · Chispa, en susurro: «Y la mano se movió…»"),
    ("14+5", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "14 · CLÍMAX (primer plano, cámara 3D): la mano agarra al buzo (rima con el fotograma 0) · ¡VIVO!"),
    ("15", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]},
     "15 · Topo: «¡Tres días en el fondo del mar!»"),
    ("16", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "16 · inserto: la cámara de descompresión, el manómetro baja · «≈ 60 h»"),
    ("17", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "17 · el barco en el fondo con la burbuja encendida · «1 DE 12»"),
    ("17>", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "cola · el pasillo a oscuras con la linterna (bucle con el fotograma 0)"),
]

ELEMENTOS = [
    # 1-2 · gancho: la mano
    {"tipo": "pasillo", "desde": "0", "hasta": "3", "mano": "1+70", "agarra": "1+105"},
    {"tipo": "cifra", "desde": "1-8", "hasta": "1+60", "texto": "−30 m", "sub": "DENTRO DE UN BARCO HUNDIDO", "y": 300, "size": 150},
    # 3 · el remolcador vuelca
    {"tipo": "mar_noche", "desde": "3", "hasta": "4", "vuelca": "3+88"},
    {"tipo": "cartela", "desde": "3", "hasta": "3+80", "texto": "NIGERIA · 2013", "sub": "de madrugada", "y": 250},
    # 4-5 · el corte: gira y se inunda
    {"tipo": "corte_barco", "desde": "4", "hasta": "6", "gira": "4+88", "agua": "5+10"},
    # 6 · Topo en el fondo
    {"tipo": "fondo_mar", "desde": "6", "hasta": "7", "burbuja": True},
    # 7 · el vaso
    {"tipo": "vaso", "desde": "7", "hasta": "8", "mete": "7+5"},
    # 8-9 · el fondo, 30 m
    {"tipo": "fondo_mar", "desde": "8", "hasta": "10", "burbuja": True, "cota": "8+30"},
    # 10 · casi tres días
    {"tipo": "corte_barco", "desde": "10", "hasta": "11", "volcado": True},
    {"tipo": "contador", "desde": "10", "hasta": "11", "hasta_valor": 60, "etiqueta": "HORAS", "y": 250, "dur": 110, "color": "#FFE75A"},
    # 11 · arriba, los buzos
    {"tipo": "fondo_mar", "desde": "11", "hasta": "12", "burbuja": True, "superficie": True, "dia": True, "buzos": "11"},
    # 12-14 · la linterna encuentra la mano
    {"tipo": "pasillo", "desde": "12", "hasta": "15", "mano": "12+80", "agarra": "14+5"},
    {"tipo": "sello", "desde": "14+25", "hasta": "15", "texto": "¡VIVO!", "y": 330},
    # 15 · Topo
    {"tipo": "fondo_mar", "desde": "15", "hasta": "16", "burbuja": True, "superficie": True, "dia": True},
    # 16 · la cámara
    {"tipo": "camara_deco", "desde": "16", "hasta": "17", "baja": "16"},
    {"tipo": "cifra", "desde": "16+10", "hasta": "17", "texto": "≈ 60 h", "sub": "PARA VOLVER A LA PRESIÓN NORMAL", "y": 250, "size": 130},
    # 17 · remate y bucle
    {"tipo": "fondo_mar", "desde": "17", "hasta": "17>", "burbuja": True},
    {"tipo": "cifra", "desde": "17+60", "hasta": "17>", "texto": "1 DE 12", "sub": "EL ÚNICO SUPERVIVIENTE", "y": 300, "size": 140},
    {"tipo": "pasillo", "desde": "17>", "hasta": "17>+60"},
]

ACCIONES = {
    "chispa": [{"t": "2", "accion": "sorpresa", "mira": [0.8, -0.6]}, {"t": "2>", "accion": "reposo", "mira": [0.8, -0.6]},
               {"t": "9", "accion": "reposo", "mira": [1, -0.3]}, {"t": "13", "accion": "reposo", "mira": [1, -0.2]}],
    "topo": [{"t": "6", "accion": "reposo", "mira": [1, -0.4]}, {"t": "15", "accion": "sorpresa", "mira": [0.6, -1]}],
    "bit": [],
}

MUSICA = [("0", "misterio", 0.5), ("3", "tension", 0.5), ("4+88", "tension", 0.6), ("6", "misterio", 0.4),
          ("8", "misterio", 0.45), ("10", "tension", 0.45), ("12", "tension", 0.55), ("14", "epica", 0.7),
          ("16", "aventura", 0.45), ("17", "misterio", 0.5)]


def main() -> None:
    e = json.loads(EP.read_text()) if EP.exists() else {}
    nuevo = {
        "titulo": "La burbuja de aire (Harrison Okene, Nigeria 2013)",
        "voz": e.get("voz", "short-23/voz.wav"),
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "1+105", "fuerza": 0.5}, {"t": "3+88", "fuerza": 0.6}, {"t": "14+5", "fuerza": 0.7}],
        "noche": [],
        "cola": 51,
        "mundos": [{"t": "0", "tipo": "mar", "luz": "noche"}],
        "bandas": [],
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "musica": {"estilo": "misterio", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": "0", "lugar": "bajo_agua", "nivel": 0.8}, {"t": "3", "lugar": "mar_noche", "nivel": 0.8},
                          {"t": "4+88", "lugar": "bajo_agua", "nivel": 0.8}, {"t": "7", "lugar": "estudio", "nivel": 0.6},
                          {"t": "8", "lugar": "bajo_agua", "nivel": 0.8}, {"t": "16", "lugar": "estudio", "nivel": 0.6},
                          {"t": "17", "lugar": "bajo_agua", "nivel": 0.8}],
        },
        "acciones": ACCIONES,
        "elementos": ELEMENTOS,
        "subtitulos_sombra": True,
        "vestuario": [{"t": "0", "quien": "chispa", "traje": "buzo", "poof": False},
                      {"t": "0", "quien": "topo", "traje": "buzo", "poof": False}],
        "estados": [],
        "pantallas": [],
        "grado": [{"t": "0", "preset": "frio", "fundido": 0}, {"t": "3", "preset": "noche", "fundido": 0},
                  {"t": "4", "preset": "frio", "fundido": 0}, {"t": "7", "preset": "neutro", "fundido": 0},
                  {"t": "8", "preset": "frio", "fundido": 0}, {"t": "11", "preset": "neutro", "fundido": 0},
                  {"t": "12", "preset": "frio", "fundido": 0}, {"t": "15", "preset": "neutro", "fundido": 0},
                  {"t": "17", "preset": "frio", "fundido": 0}],
        "tomas": [{"t": t, **d} for t, d, _ in TOMAS],
    }
    EP.write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {d['tam']}{' · ' + d['quien'] if 'quien' in d else ''} | {q} |" for t, d, q in TOMAS)
    PLAN.write_text(
        "# Short 23 · planificación «historia primero»\n\n"
        "Sin estudio, sin portales, sin gags. Tono serio. Las mascotas salen solo cuando hablan (traje de buzo).\n"
        "Okene es una silueta sin rasgos. El último plano vuelve al pasillo oscuro del fotograma 0 (bucle).\n\n"
        "| Marca | Toma | Qué se ve |\n|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {len(ELEMENTOS)} elementos → {EP}")


if __name__ == "__main__":
    main()
