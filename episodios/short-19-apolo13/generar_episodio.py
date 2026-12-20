"""Short 19 v2 «historia primero» (Apolo 13, abril de 1970: el «buzón» de cinta que salvó a los tres astronautas).

Como el 17 v5, el 20 v2, el 22 y el 23: sin estudio, sin portales, sin gags. Bit narra en off; Chispa y Topo salen solo
cuando preguntan (traje de astronauta).
Gancho reforzado (MEMORIA §6): fotograma 0 = el buzón flotando en la cabina oscura con la alarma; corte al detalle en el
1,6 s y a Chispa en el 3,2 s; cartela ESPACIO · ABRIL 1970 en el 5,9 s.
Orden: el buzón (misterio) → la nave → explota el tanque → bote salvavidas → filtros para 2 y 30 h, pero eran 3 y 4 días
→ alarma de CO₂ → filtros cuadrados, hueco redondo → Houston junta cinta, bolsas, cartón y manguera → radio, paso a paso
→ el buzón funciona → amerizaje → el buzón se quedó en el módulo lunar, que soltaron → vuelta a la cabina (bucle).

Reescribe animacion/public/short-19/episodio.json (conserva la voz) y planificacion.md.
Uso: python episodios/short-19-apolo13/generar_episodio.py .   (desde la raíz del repo; se puede repetir)
"""
import json
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = RAIZ / "animacion/public/short-19/episodio.json"
PLAN = RAIZ / "episodios/short-19-apolo13/planificacion.md"

NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}
SOLO = {q: {k: {"oculto": True} for k in ("chispa", "topo", "bit") if k != q} for q in ("chispa", "topo", "bit")}

# la cabina del fotograma 0 (y del último plano, para el bucle)
# fase 15 = el rojo de la alarma a tope en el fotograma 0 (la MarcaLuz lleva la misma fase)
CABINA_F0 = {"tipo": "cabina_lm", "alarma": True, "co2": 0.85, "buzon": True, "fase": 15}

# (marca, toma, qué se ve)
TOMAS = [
    ("0", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "1 · fotograma 0: la cabina del módulo lunar a oscuras, alarma roja; flota una caja de cinta con una manguera"),
    ("1+45", {"tam": "medio", "x": 540, "y": 900, "mov": "mano", "pos": NADIE},
     "1 · «…de cinta»: más cerca de la caja (cinta gris, bolsa, cartón) · «3 ASTRONAUTAS»"),
    ("2", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "2 · Chispa (casco), con la alarma: «¿Con cinta… en el espacio?»"),
    ("3", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "3 · la nave cruza las estrellas, con la Tierra y la Luna · ESPACIO · ABRIL 1970"),
    ("3+60", {"tam": "primer", "x": 720, "y": 1060, "mov": "mano", "pos": NADIE},
     "3 · «El Apolo 13…»: el casco de la nave llena la pantalla (corte fuerte) · rótulo APOLO 13"),
    ("4", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "4 · «Y de repente…»: la nave sigue su camino"),
    ("4+28", {"tam": "detalle", "x": 824, "y": 1180, "mov": "mano", "pos": NADIE},
     "4 · detalle: salta el panel del módulo de servicio; nube de gas sin fuego, temblor"),
    ("4+52", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "4 · la nave da tumbos y pierde oxígeno por el boquete"),
    ("5", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "5 · se apaga la nave grande, se enciende el módulo lunar; tres cascos pasan por el túnel"),
    ("5+51", {"tam": "medio", "x": 300, "y": 1060, "mov": "mano", "pos": NADIE},
     "5 · «como en un bote salvavidas»: el módulo lunar encendido"),
    ("6", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]},
     "6 · Topo (casco), en la cabina con luz: «¿Y ahí estaban a salvo?»"),
    ("7", {"tam": "medio", "x": 540, "y": 1150, "mov": "dolly_in", "pos": NADIE},
     "7 · «No»: el filtro redondo del módulo lunar"),
    ("7+56", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "7 · ficha: 2 astronautas · ≈ 30 h"),
    ("8", {"tam": "medio", "x": 540, "y": 1180, "mov": "mano", "pos": NADIE},
     "8 · «Eran tres»: el 3.º en rojo · 4 DÍAS"),
    ("9", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "9 · la cabina a oscuras · DÍA Y MEDIO DESPUÉS"),
    ("9+33", {"tam": "medio", "x": 540, "y": 420, "mov": "mano", "pos": NADIE},
     "9 · «saltó la alarma»: la luz MASTER ALARM"),
    ("9+84", {"tam": "detalle", "x": 910, "y": 1010, "mov": "mano", "pos": NADIE},
     "9 · detalle: la barra de CO₂ sube a rojo"),
    ("10", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "10 · Chispa, en susurro, con la alarma: «¿Y los filtros de la nave grande?»"),
    ("11", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "11 · «Había de sobra»: montón de filtros cuadrados"),
    ("11+49", {"tam": "medio", "x": 540, "y": 1300, "mov": "mano", "pos": NADIE},
     "11 · «…eran cuadrados»"),
    ("11+87", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "11 · «…y el hueco, redondo»: el cubo choca contra el hueco y rebota (¡clonc!)"),
    ("12", {"tam": "primer", "quien": "topo", "pos": SOLO["topo"]},
     "12 · Topo: «¿Cómo metes un cuadrado en un círculo?» · icono ■ ≠ ●"),
    ("13", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "13 · la sala de control de Houston en 1970, luz cálida"),
    ("13+44", {"tam": "medio", "x": 420, "y": 1330, "mov": "mano", "pos": NADIE},
     "13 · «con lo que había a bordo»: la mesa; caen la cinta y las bolsas"),
    ("13+113", {"tam": "medio", "x": 700, "y": 1330, "mov": "mano", "pos": NADIE},
     "13 · caen el cartón y la manguera"),
    ("14", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "14 · inserto: ondas de radio de Houston a la nave"),
    ("14+30", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "14 · inserto: el buzón se monta paso a paso (1 cartón · 2 bolsa · 3 cinta · 4 manguera)"),
    ("15+40", {"tam": "general", "x": 540, "y": 960, "mov": "dolly_in", "pos": NADIE},
     "15 · «…y funcionó»: el buzón enchufado; el CO₂ baja, se apaga la alarma, vuelve la luz · ¡FUNCIONÓ!"),
    ("16", {"tam": "gran_general", "x": 540, "y": 960, "mov": "grua", "pos": NADIE},
     "16 · amanecer en el Pacífico: la cápsula baja con tres paracaídas · PACÍFICO SUR · 17 ABR"),
    ("16+72", {"tam": "medio", "x": 520, "y": 1150, "mov": "mano", "pos": NADIE},
     "16 · «Volvieron los tres»: la cápsula flota · 3 astronautas en verde"),
    ("17", {"tam": "primer", "quien": "chispa", "pos": SOLO["chispa"]},
     "17 · Chispa, en la cabina tranquila: «¿Y qué pasó con el buzón?»"),
    ("18", {"tam": "medio", "x": 640, "y": 830, "mov": "mano", "pos": NADIE},
     "18 · la nave de mando y el módulo lunar, con la Tierra cerca"),
    ("18+46", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "18 · «que soltaron»: el módulo lunar se separa y se aleja"),
    ("18>", {"tam": "general", "x": 540, "y": 960, "mov": "mano", "pos": NADIE},
     "cola · la cabina vacía con el buzón flotando y la alarma (bucle con el fotograma 0)"),
]

ELEMENTOS = [
    # 1-2 · gancho: el buzón flotando en la cabina oscura
    {**CABINA_F0, "desde": "0", "hasta": "2"},
    # en el primer plano de Chispa el buzón no le cae detrás del casco
    {**CABINA_F0, "buzon": False, "desde": "2", "hasta": "3"},
    {"tipo": "cifra", "desde": "1+50", "hasta": "2", "texto": "3", "sub": "ASTRONAUTAS", "y": 300, "size": 200},
    # 3-5 · la nave, la explosión y el bote salvavidas
    {"tipo": "cosmos", "desde": "3", "hasta": "6", "tierra": [870, 1700, 280]},
    {"tipo": "apolo", "desde": "3", "hasta": "4", "de": [1000, 1200], "a": [600, 1250], "dur": 200, "esc": 0.9,
     "rotulo": "APOLO 13", "rotulo_t": "3+63", "rotulo_dy": 360},
    {"tipo": "cartela", "desde": "3", "hasta": "3+58", "texto": "ESPACIO · ABRIL 1970", "sub": "rumbo a la Luna", "y": 250},
    {"tipo": "apolo", "desde": "4", "hasta": "5", "de": [770, 1235], "a": [750, 1241], "dur": 90, "explota": "4+34"},
    {"tipo": "apolo", "desde": "5", "hasta": "6", "x": 700, "y": 1250, "roto": True, "luces": "lm", "apaga": "5+4", "traslado": "5+18"},
    # 6 · Topo en la cabina, con luz
    {"tipo": "cabina_lm", "desde": "6", "hasta": "7", "luz": "encendida", "co2": 0.25},
    # 7-8 · filtros para 2 personas y 30 h; eran 3 y hacían falta 4 días
    {"tipo": "filtros", "desde": "7", "hasta": "9", "modo": "redondo", "etiqueta": "FILTRO DEL MÓDULO LUNAR"},
    {"tipo": "tripulacion", "desde": "7+56", "hasta": "8", "n": 2, "plazo": "≈ 30 h", "icono": "reloj", "plazo_t": "7+86"},
    {"tipo": "tripulacion", "desde": "8", "hasta": "9", "tercera": "8+8", "aparece_t": "8-30", "plazo": "4 DÍAS",
     "icono": "calendario", "plazo_t": "8+42"},
    # 9-10 · la alarma de CO₂
    {"tipo": "cabina_lm", "desde": "9", "hasta": "11", "co2": 0.45, "co2_sube": "9+75", "alarma_desde": "9+33"},
    {"tipo": "cartela", "desde": "9", "hasta": "9+32", "texto": "DÍA Y MEDIO DESPUÉS", "y": 250},
    # 11-12 · filtros de sobra, pero cuadrados; el hueco, redondo
    {"tipo": "filtros", "desde": "11", "hasta": "11+87", "modo": "cuadrados", "etiqueta": "DE SOBRA EN LA NAVE GRANDE"},
    {"tipo": "filtros", "desde": "11+87", "hasta": "13", "modo": "encaje", "choca": "11+88"},
    {"tipo": "filtros", "desde": "12", "hasta": "13", "modo": "icono", "capa": "pantalla", "y": 420},
    # 13 · Houston junta lo que había a bordo (cada objeto cae al nombrarlo)
    {"tipo": "control_mision", "desde": "13", "hasta": "14", "caen": ["13+78", "13+99", "13+113", "13+140"]},
    # 14-15 · por radio, paso a paso; el buzón funciona
    {"tipo": "radio_houston", "desde": "14", "hasta": "14+30"},
    {"tipo": "buzon", "desde": "14+30", "hasta": "15+40", "pasos": ["14+31", "14+39", "14+47", "14+55"],
     "rotulo": "EL BUZÓN", "rotulo_t": "15+20"},
    {"tipo": "cabina_lm", "desde": "15+40", "hasta": "16", "alarma": True, "alarma_fin": "15+52", "co2": 1, "co2_baja": "15+44",
     "buzon": True, "conectado": True, "enciende": "15+56"},
    {"tipo": "sello", "desde": "15+56", "hasta": "16", "texto": "¡FUNCIONÓ!", "y": 330},
    # 16 · el amerizaje
    {"tipo": "amerizaje", "desde": "16", "hasta": "17", "cae": "16+30"},
    {"tipo": "cartela", "desde": "16", "hasta": "16+60", "texto": "PACÍFICO SUR · 17 ABR", "sub": "1970", "y": 250},
    {"tipo": "tripulacion", "desde": "16+72", "hasta": "17", "n": 3, "verdes": True, "plazo": "A SALVO", "icono": "ninguno"},
    # 17 · Chispa en la cabina tranquila
    {"tipo": "cabina_lm", "desde": "17", "hasta": "18", "luz": "encendida", "co2": 0.12},
    # 18 · el módulo lunar (con el buzón dentro) se suelta antes de volver
    {"tipo": "cosmos", "desde": "18", "hasta": "18>", "tierra": [560, 1720, 560], "luna": None, "deriva": 0.5},
    {"tipo": "apolo", "desde": "18", "hasta": "18>", "x": 820, "y": 520, "esc": 0.9, "sin_servicio": True, "separa": "18+46"},
    # cola · vuelta al fotograma 0 (bucle)
    {**CABINA_F0, "desde": "18>", "hasta": "18>+60"},
]

ACCIONES = {
    "chispa": [{"t": "2", "accion": "sorpresa", "mira": [0.8, -0.6]}, {"t": "2>", "accion": "reposo", "mira": [0.8, -0.6]},
               {"t": "10", "accion": "reposo", "mira": [1, -0.3]}, {"t": "17", "accion": "reposo", "mira": [1, -0.3]}],
    "topo": [{"t": "6", "accion": "reposo", "mira": [1, -0.4]}, {"t": "12", "accion": "reposo", "mira": [0.8, -0.6]}],
    "bit": [],
}

MUSICA = [("0", "tension", 0.5), ("3", "misterio", 0.45), ("4+34", "tension", 0.6), ("6", "misterio", 0.4),
          ("9", "tension", 0.5), ("11", "tension", 0.55), ("13", "aventura", 0.5), ("15+40", "epica", 0.6),
          ("16", "epica", 0.65), ("17", "misterio", 0.45), ("18>", "tension", 0.45)]

AMBIENTES = [("0", "cabina", 0.8), ("3", "espacio", 0.7), ("6", "cabina", 0.7), ("13", "control_mision", 0.8),
             ("14", "espacio", 0.5), ("14+30", "cabina", 0.6), ("16", "mar_amanecer", 0.8), ("17", "cabina", 0.6),
             ("18", "espacio", 0.6), ("18>", "cabina", 0.8)]

# la luz «alarma» tiñe de rojo también a las mascotas; vol = volumen de la sirena (que no tape la voz)
LUZ = [{"t": "0", "hasta": "3", "tipo": "alarma", "nivel": 0.6, "vol": 0.5, "fase": 15},
       {"t": "9+33", "hasta": "11", "tipo": "alarma", "nivel": 0.7, "vol": 0.45},
       {"t": "15+40", "hasta": "15+52", "tipo": "alarma", "nivel": 0.6, "vol": 0.4},
       {"t": "18>", "tipo": "alarma", "nivel": 0.6, "vol": 0.5, "fase": 15}]


def main() -> None:
    e = json.loads(EP.read_text()) if EP.exists() else {}
    nuevo = {
        "titulo": "El buzón del Apolo 13 (espacio, abril de 1970)",
        "voz": e.get("voz", "short-19/voz.wav"),
        "nombres": False,
        "reparto": {"bit": {"x": 200, "aparece": "0"}, "chispa": {"x": 330, "aparece": "0"}, "topo": {"x": 450, "aparece": "0"}},
        "golpe_cada_turno": 0,
        "golpes": [{"t": "4+34", "fuerza": 0.8}, {"t": "9+33", "fuerza": 0.5}, {"t": "11+104", "fuerza": 0.5},
                   {"t": "16+30", "fuerza": 0.6}],
        "noche": [],
        "cola": 51,
        "mundos": [{"t": "0", "tipo": "espacio", "luz": "noche"}],
        "bandas": [],
        "sonido": {
            "bips": [], "musica_vol": 0.6, "archivos": [],
            "musica": {"estilo": "tension", "secciones": [{"t": t, "estilo": s, "nivel": n} for t, s, n in MUSICA]},
            "ambientes": [{"t": t, "lugar": lg, "nivel": n} for t, lg, n in AMBIENTES],
        },
        "acciones": ACCIONES,
        "elementos": ELEMENTOS,
        "subtitulos_sombra": True,
        "vestuario": [{"t": "0", "quien": "chispa", "traje": "astronauta", "poof": False},
                      {"t": "0", "quien": "topo", "traje": "astronauta", "poof": False}],
        "estados": [],
        "pantallas": [],
        "luz": LUZ,
        "grado": [{"t": "0", "preset": "frio", "fundido": 0}, {"t": "13", "preset": "calido", "fundido": 0},
                  {"t": "14", "preset": "frio", "fundido": 0}, {"t": "16", "preset": "calido", "fundido": 0},
                  {"t": "17", "preset": "frio", "fundido": 0}],
        "tomas": [{"t": t, **d} for t, d, _ in TOMAS],
    }
    EP.write_text(json.dumps(nuevo, ensure_ascii=False, indent=1) + "\n")
    filas = "\n".join(f"| `{t}` | {d['tam']}{' · ' + d['quien'] if 'quien' in d else ''} | {q} |" for t, d, q in TOMAS)
    PLAN.write_text(
        "# Short 19 v2 · planificación «historia primero»\n\n"
        "Sin estudio, sin portales, sin gags. Bit narra en off; Chispa y Topo salen solo cuando preguntan (casco de astronauta).\n"
        "Los astronautas y la gente de Houston son siluetas sin rasgos (personas reales). El último plano vuelve a la cabina\n"
        "del fotograma 0 (bucle).\n\n"
        "| Marca | Toma | Qué se ve |\n|---|---|---|\n" + filas + "\n")
    print(f"ok · {len(TOMAS)} tomas · {len(ELEMENTOS)} elementos → {EP}")


if __name__ == "__main__":
    main()
