"""Short 17 (edificio de Indiana Bell, 1930) con la capa de cine: tomas, etalonaje de época, atmósfera, ambientes,
vestuario, estados y pantallas de Bit. Parte del episodio.json existente (voces, tiempos, gags y decorados) y solo
cambia la puesta en escena; no gasta créditos de voz. Escribe también planificacion.md.

Uso: python episodios/short-17-edificio-movil/generar_episodio.py .   (desde la raíz del repo; se puede repetir)
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
EP = RAIZ / "animacion/public/short-17/episodio.json"
TL = json.loads((RAIZ / "animacion/public/short-17/linea_tiempo.json").read_text())

NADIE = {"chispa": {"oculto": True}, "topo": {"oculto": True}, "bit": {"oculto": True}}

# (marca, toma, frase, qué se ve, luz, sonido, transición, gag · grafismo)
TOMAS = [
    ("0", {"tam": "primer", "x": 700, "y": 1150, "mov": "mano", "pos": NADIE},
     "1 «¿Y si tu oficina…»", "fotograma 0: la calle de 1930 y el edificio en sección, con la gente trabajando, "
     "rodando sobre rodillos a sacudidas", "época", "crujido + teléfonos", "abre en el fotograma 0 YA en la historia (sin portal)",
     "tarjeta 11.000 t · ¿CON GENTE DENTRO? · Topo `flan`"),
    ("1+30", {"tam": "primer", "quien": "chispa", "angulo": "contrapicado", "hacia": "topo"},
     "1 «…se mueve contigo dentro?»", "Chispa, en la calle; detrás, el edificio con gente rueda", "época", "¡CRRRK!", "corte", ""),
    ("1+56", {"tam": "medio", "quien": "topo", "angulo": "holandes", "mov": "mano"},
     "1 (sacudida)", "plano torcido: suena el teléfono y Topo pierde el casco", "época", "¡RIIING!", "corte", "Topo `sin_casco`"),
    ("2-4", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "hacia": "topo"},
     "2 «Bip. Ya pasó.»", "Bit pulsa: sello ¡YA PASÓ! sobre el propio suceso", "época", "bip + sello", "corte",
     "pantalla GPS INDIANA"),
    ("3-2", {"tam": "medio", "quien": "topo", "hacia": "bit"},
     "3 «Bah. Sería una oficina pequeñita…»", "Topo, chulo, con su caja de cartón; detrás se ve el edificio de verdad",
     "época", "calle de 1930", "corte", "cartela INDIANÁPOLIS · 1930"),
    ("3+62", {"tam": "general", "angulo": "contrapicado"},
     "3 «…De cartón.»", "Topo señala la caja; detrás aparece el edificio de verdad", "época", "voz", "corte",
     "¡MI OFICINA! · ESPERA… CON 600 PERSONAS DENTRO"),
    ("4", {"tam": "medio", "x": 900, "y": 700, "angulo": "contrapicado", "mov": "grua_baja"},
     "4 «Error. Un edificio de ocho pisos.»", "panorámica de abajo arriba por la fachada", "época", "voz", "corte (escala)", "8 PISOS"),
    ("4+38", {"tam": "general"},
     "4 «Once mil toneladas.»", "el edificio rueda y aplasta la caja de cartón", "época + polvo", "¡CRUNCH! + golpe", "corte",
     "11.000 TONELADAS · Topo `tortita`"),
    ("4+72", {"tam": "primer", "quien": "topo", "angulo": "picado", "hacia": "bit"},
     "4 (reacción)", "Topo aplastado y lleno de polvo", "época + polvo", "voz", "corte", ""),
    ("5", {"tam": "medio", "quien": "chispa", "hacia": "bit", "mov": "mano"},
     "5 «¡Lo apartaron, lo giraron noventa grados…»", "vista de arriba: el edificio se aparta y gira 90°", "época", "chirrido de rodillos",
     "corte", "INSERTO plano de la calle · 90°"),
    ("5+70", {"tam": "primer", "quien": "chispa", "angulo": "contrapicado", "hacia": "bit"},
     "5 «…y lo volvieron a mover!»", "a Chispa le saltan chispas de la antena", "época", "voz", "corte", "Chispa `antena_chispas`"),
    ("6", {"tam": "general"},
     "6 «Sobre rodillos, empujado con gatos.»", "INSERTO: rodillos y gatos bajo el edificio", "época", "chirrido + crujido", "corte",
     "INSERTO rodillos"),
    ("6+30", {"tam": "medio", "quien": "topo", "angulo": "picado", "hacia": "bit"},
     "6 «Poquito a poco…»", "Topo se queda pegado", "época", "voz", "corte", "GAG PROPIO `pegado`"),
    ("6+95", {"tam": "general", "mov": "dolly_out"},
     "6 «…durante un mes.»", "calendario: UN MES, días tachados", "época", "tachones", "corte", "UN MES"),
    ("7", {"tam": "medio", "quien": "topo", "angulo": "contrapicado", "hacia": "bit"},
     "7 «Claro.»", "Topo, orgulloso", "época", "voz", "corte", ""),
    ("7+40", {"tam": "general", "mov": "travelling"},
     "7 «Y a los trabajadores los mandaron a casa.»", "Topo se va andando hacia casa", "época", "pasos", "corte", "¡A CASA!"),
    ("8", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "hacia": "topo"},
     "8 «Error.»", "Bit corrige", "época", "sello", "corte", "ERROR · Bit `error404`"),
    ("8+18", {"tam": "medio", "x": 600, "y": 800, "mov": "dolly_in"},
     "8 «Unas seiscientas personas siguieron trabajando dentro.»", "el edificio se abre en corte y se ve a la gente trabajando",
     "época", "contador que sube", "corte", "contador 600 PERSONAS"),
    ("9", {"tam": "medio", "quien": "topo", "hacia": "bit"},
     "9 «Y la central de teléfonos…»", "INSERTO de la centralita arriba; abajo, Topo enredado en los cables", "época (interior)",
     "¡RIIING! + oficina", "corte", "INSERTO centralita · GAG PROPIO `enredado`"),
    ("9+50", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "hacia": "topo"},
     "9 «…no dejó de funcionar ni un momento.»", "Bit, con la pantalla de señal a tope", "época", "voz", "corte",
     "pantalla SEÑAL"),
    ("10", {"tam": "gran_general", "mov": "travelling"},
     "10 «¿Y cómo entraban…»", "el edificio rueda; Topo corre detrás de la puerta", "época + polvo", "rodillos", "corte", ""),
    ("10+30", {"tam": "medio", "quien": "topo", "mov": "mano"},
     "10 «…si la puerta se iba?»", "Topo corre cámara en mano", "época + polvo", "pasos rápidos", "corte", ""),
    ("10+50", {"tam": "general", "angulo": "holandes"},
     "10 (golpe)", "¡PLAF! contra la fachada y se le escapa el alma", "época + polvo", "¡PLAF!", "corte en acción", "Topo `alma`"),
    ("11", {"tam": "medio", "x": 760, "y": 1300, "mov": "travelling"},
     "11 «Por una pasarela que se movía con el edificio.»", "la pasarela de madera rueda pegada al edificio", "época", "rodillos",
     "corte", ""),
    ("11+38", {"tam": "general", "angulo": "picado", "mov": "dolly_in"},
     "11 (portal)", "el portal los absorbe", "época + remolino", "portal; J-cut de la oficina", "portal (absorbe)", ""),
    ("12-4", {"tam": "general"},
     "12 «Así que si miras…»", "vuelven a la oficina del estudio (el mismo plano del fotograma 0)", "estudio", "máquinas de escribir",
     "portal (escupe)", "bucle"),
    ("12+30", {"tam": "detalle", "x": 800, "y": 560},
     "12 «…por la ventana… y la calle ha cambiado…»", "INSERTO: por la ventana la calle se convierte en campo", "estudio", "—",
     "corte", "la vista cambia"),
    ("12+56", {"tam": "primer", "quien": "topo", "hacia": "chispa"},
     "12 (Topo no entiende)", "Topo, con un «?»", "estudio", "—", "corte", "efecto «?»"),
    ("12+70", {"tam": "general", "mov": "mano"},
     "12 «¡corre!»", "la oficina vuelve a temblar y salen corriendo (vuelve al fotograma 0)", "estudio", "¡CRRRK!", "corte; bucle",
     "¡CORRE! · ¿La próxima? Síguenos"),
]


def resolver(m: str) -> int:
    r = re.match(r"^\s*(\d+)\s*(>)?\s*([+-]\s*\d+)?\s*$", m)
    d = int(r.group(3).replace(" ", "")) if r.group(3) else 0
    if int(r.group(1)) == 0:
        return d
    li = TL[int(r.group(1)) - 1]
    return round((li["fin"] if r.group(2) else li["ini"]) * 30) + d


ep = json.loads(EP.read_text())
ep.pop("planos", None)  # «tomas» sustituye a la cámara antigua
# PRUEBA «sin portal al principio» (19-dic): se abre ya en Indianápolis, 1930; el final sigue volviendo al estudio
els = [e for e in ep["elementos"] if not (e["tipo"] == "oficina" and e["desde"] == "1-30")
       and not (e["tipo"] == "portal" and e["desde"] == "2+2") and not (e["tipo"] == "bell" and e["desde"] == "0")]
for e in els:
    if e["tipo"] == "bell" and e["desde"] in ("3+60", "3+62"):
        e["desde"] = "3+62"  # el edificio en fachada entra en el corte al plano general
    if e["tipo"] == "gag" and e["gag"] == "flan":
        e["desde"], e["hasta"] = "1+30", "1+56"  # Topo tiembla en el plano de Chispa (en el 0 no se le ve)
ep["elementos"] = [{"tipo": "bell", "desde": "0", "hasta": "3+62", "x": 900, "esc": 1.3, "rodillos": True, "lento": False,
                    "seccion": "0-12", "pasos": [{"t": "0-4", "x": 960}, {"t": "1+28", "x": 900}, {"t": "1+56", "x": 980},
                                                 {"t": "2+20", "x": 930}, {"t": "2>-2", "x": 900}]}] + els
ep["mundos"] = [{"t": "0", "tipo": "ciudad", "luz": "dia"}, {"t": "12-4", "tipo": "estudio"}]
for q in ("chispa", "topo", "bit"):  # en la calle no hay sacudidas: fuera los saltos de la oficina del principio
    ep["reparto"][q]["movimientos"] = [m for m in ep["reparto"][q]["movimientos"]
                                       if m["t"] not in ("1+28", "1+56", "2+20", "2>-2", "3-2")]
ep.update({
    "subtitulos_sombra": True,
    "golpe_cada_turno": 0,
    "vestuario": [
        {"t": "0", "quien": "chispa", "traje": "detective", "poof": False},
        {"t": "0", "quien": "topo", "traje": "obrero", "poof": False},
        {"t": "12-4", "quien": "chispa", "traje": "ninguno", "poof": False},
        {"t": "12-4", "quien": "topo", "traje": "ninguno", "poof": False}],
    "estados": [
        {"t": "4+50", "quien": "topo", "tiznado": 0.35, "despeinado": 0.5, "dur": 6},
        {"t": "6", "quien": "topo", "tiznado": 0, "despeinado": 0, "dur": 12},
        {"t": "10+10", "quien": "topo", "sudor": 0.6, "dur": 10},
        {"t": "10+54", "quien": "topo", "despeinado": 0.7, "dur": 4},
        {"t": "12-4", "quien": "topo", "sudor": 0, "despeinado": 0, "dur": 1}],
    "pantallas": [
        {"t": "2", "quien": "bit", "modo": "gps", "texto": "INDIANA"},
        {"t": "3+40", "quien": "bit", "modo": "ninguno"},
        {"t": "9", "quien": "bit", "modo": "senal"},
        {"t": "10", "quien": "bit", "modo": "ninguno"}],
    "grado": [
        {"t": "0", "preset": "epoca", "fundido": 0},
        {"t": "12-4", "preset": "estudio", "fundido": 0}],
    "luz_cine": [
        {"t": "0", "hasta": "12-4", "dir": -40, "principal": "#FFE9C0", "ambiente": "#3A2A18", "rim": "#FFE6B0", "sombra": 0.5,
         "fundido": 4}],
    "atmosfera": [
        {"t": "0", "hasta": "4+36", "rayos": 0.35, "polvo": 0.2, "fundido": 0},
        {"t": "4+36", "hasta": "5", "polvo": 0.7, "rayos": 0.3, "fundido": 3},
        {"t": "5", "hasta": "10", "rayos": 0.3, "polvo": 0.2, "fundido": 6},
        {"t": "10", "hasta": "12-4", "polvo": 0.5, "rayos": 0.3, "fundido": 6}],
})
ep["sonido"]["ambientes"] = [
    {"t": "0", "lugar": "ciudad"},
    {"t": "9", "lugar": "oficina", "nivel": 0.8, "j": 4},
    {"t": "10", "lugar": "ciudad", "j": 4},
    {"t": "12-4", "lugar": "oficina", "j": 8}]
for e in ep["elementos"]:  # la tarjeta del gancho aguanta hasta el 1,7 s (antes se fundía al segundo)
    if e["tipo"] == "cifra" and e.get("texto") == "11.000 t":
        e["hasta"] = "1+52"
ep["tomas"] = [{"t": m, **d} for m, d, *_ in TOMAS]
EP.write_text(json.dumps(ep, ensure_ascii=False, indent=1))

# ---------- planificación ----------
tot = round(TL[-1]["fin"] * 30) + ep["cola"]
fr = [max(0, resolver(m)) for m, *_ in TOMAS] + [tot]
filas = []
for k, (m, d, frase, ve, luz, son, tr, gag) in enumerate(TOMAS):
    filas.append(f"| {k + 1} | `{m}` · {fr[k] / 30:.1f} s ({(fr[k + 1] - fr[k]) / 30:.1f} s) | {frase} | **{d['tam']}** | "
                 f"{d.get('angulo', 'normal')} | {d.get('mov', 'fijo')} | {ve} | {luz} | {son} | {tr} | {gag} |")
tams = Counter(d["tam"] for _, d, *_ in TOMAS)
md = f"""# Planificación de cine · Short 17 «Movieron un edificio de 11.000 toneladas… con 600 personas DENTRO»

Duración {tot / 30:.1f} s, **{len(TOMAS)} tomas** (media {tot / 30 / len(TOMAS):.1f} s). Tamaños: {dict(tams)}.
Generado desde la misma lista que `animacion/public/short-17/episodio.json` (clave `tomas`). Voces y tiempos sin
cambios respecto a la primera versión: solo cambia la puesta en escena (sin créditos de ElevenLabs).

**PRUEBA «sin portal al principio» (19-dic, decisión del usuario):** las curvas reales de emús, melaza y volcán pierden
33-46 puntos entre los segundos 4 y 9, justo en «Bip. Ya pasó… Abriendo portal» + el viaje. Aquí el fotograma 0 ya es
la historia: primer plano del edificio en sección con la gente trabajando mientras da sacudidas, con la tarjeta
«11.000 t · ¿CON GENTE DENTRO?»; «Bip. Ya pasó.» queda como sello sobre el suceso, sin viaje. Topo no ve el edificio que
tiene detrás («oficina de cartón») hasta el plano general. El final no cambia: portal de vuelta a «tu oficina» y
«¡corre!». Tras publicar: comparar su curva entre 4 y 9 s con la de los Shorts con portal.

**Época:** etalonaje nuevo `epoca` (sepia suave, viñeta y grano de película) solo en Indianápolis, 1930; el estudio
conserva su color. Chispa lleva sombrero de detective y Topo casco de obrero mientras están en 1930. Luz de sol con
sombras proyectadas, rayos y polvo cuando rueda el edificio. Ambientes: oficina (máquinas de escribir, «ding» del
carro, teléfono lejano) en el estudio y en la centralita; calle de 1930 (tráfico grave, bocina antigua, tranvía)
fuera, con J-cut en cada portal.

**Gags propios:** Topo `pegado` · Topo `enredado` en los cables de la centralita · la caja de cartón aplastada por el
edificio (`tortita`) · ¡PLAF! contra la fachada (`alma`). Sin pausa dramática: las frases van pegadas y la pausa
retrasaría el mundo respecto a los rótulos.

| # | Marca · inicio (dura) | Frase | Tamaño | Ángulo | Movimiento | Qué se ve | Luz | Sonido | Transición | Gag · grafismo |
|---|---|---|---|---|---|---|---|---|---|---|
""" + "\n".join(filas) + "\n"
(RAIZ / "episodios/short-17-edificio-movil/planificacion.md").write_text(md)
print("ok", len(TOMAS), "tomas", round(tot / 30, 1), "s", dict(tams))
