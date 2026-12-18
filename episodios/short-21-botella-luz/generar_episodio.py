"""Genera public/short-21/episodio.json y episodios/short-21-botella-luz/planificacion.md desde una sola lista de tomas.

Uso: python episodios/short-21-botella-luz/generar_episodio.py .   (desde la raíz del repo)
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
TL = json.loads((RAIZ / "animacion/public/short-21/linea_tiempo.json").read_text())
OC = {"oculto": True}
NADIE = {"chispa": OC, "topo": OC, "bit": OC}

# (marca, toma, frase, qué se ve, luz, sonido, transición, gag · grafismo)
TOMAS = [
    ("0", {"tam": "general", "angulo": "contrapicado"},
     "1 «¿Una botella de agua…»", "estudio A OSCURAS; del techo, una botella encendida echa un haz sobre Topo",
     "oscuro + haz cálido", "¡CLAC! de apagón + brillo de la botella", "abre en el fotograma 0 (suceso + tarjeta)", "tarjeta SIN ENCHUFE · ¿Y DA LUZ?"),
    ("1+50", {"tam": "detalle", "x": 540, "y": 300, "angulo": "contrapicado"},
     "1 «…que alumbra como una bombilla?»", "INSERTO: la botella brilla en el techo", "haz", "zumbido de luz", "corte", "Bit `escaneo`"),
    ("1+84", {"tam": "primer", "quien": "topo", "angulo": "contrapicado", "hacia": "bit"},
     "1 «¡Imposible!»", "Topo, iluminado desde arriba, se enfada", "haz cenital", "voz", "corte", ""),
    ("2-4", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "hacia": "topo"},
     "2 «Bip. Ya pasó.»", "Bit pulsa: sello ¡YA PASÓ!", "oscuro", "bip + sello", "corte", "pantalla GPS BRASIL"),
    ("2+14", {"tam": "general", "angulo": "picado", "mov": "dolly_in"},
     "2 (portal)", "el portal se abre bajo ellos y los traga", "oscuro + remolino", "portal; J-cut del barrio de noche", "portal (absorbe)", ""),
    ("3+2", {"tam": "gran_general", "mov": "grua", "pos": {"chispa": {"x": 330, "p": 0.6}, "topo": {"x": 560, "p": 0.5}, "bit": {"x": 770, "p": 0.6}}},
     "3 «¿A quién le pasó?»", "caen en una calle de Uberaba de noche; casas con luz y fábricas al fondo", "noche azul",
     "grillos, perro lejano", "portal (escupe) + grúa", "cartela BRASIL · 2002; ESPERA…"),
    ("4", {"tam": "medio", "quien": "bit", "hacia": "chispa", "mov": "mano"},
     "4 «Alfredo Moser, mecánico en Brasil.»", "Bit explica", "noche", "voz", "corte", "pantalla GPS BRASIL"),
    ("4+56", {"tam": "general", "pos": NADIE},
     "4 «Había apagones…»", "INSERTO: una ventana encendida de noche; ¡CLAC! parpadea y se apaga", "luz cálida → negro",
     "apagón (clac + zumbido que cae)", "corte (cambio de luz real)", "¡CLAC!"),
    ("4+88", {"tam": "general", "angulo": "contrapicado"},
     "4 «…y solo…»", "la calle entera a oscuras; Chispa se tapa los ojos", "noche, solo luna", "grillos", "corte", "Chispa `ojos_tapados`"),
    ("4+94", {"tam": "gran_general", "mov": "dolly_out", "pos": {"chispa": {"p": 0.75}, "topo": {"p": 0.75}, "bit": {"p": 0.75}}},
     "4 «…y solo las fábricas tenían luz.»", "el barrio a oscuras y, al fondo, solo las fábricas encendidas", "noche; fábricas cálidas",
     "zumbido de fábrica", "corte (escala)", ""),
    ("5-3", {"tam": "medio", "quien": "topo", "angulo": "contrapicado", "hacia": "bit"},
     "5 «Yo habría comprado velas.»", "casa a oscuras; Topo presume con una vela", "vela: círculo cálido en la oscuridad", "voz", "corte (cambio de mundo)", "vela"),
    ("6", {"tam": "general", "mov": "mano"},
     "6 «Error.»", "¡FFF! la vela se apaga y todo queda negro", "oscuro total", "soplido + siseo", "corte", "GAG PROPIO «vela apagada»"),
    ("6+22", {"tam": "detalle", "x": 950, "y": 1230, "pos": NADIE},
     "6 «Él cogió una botella de dos litros y la llenó de agua.»", "INSERTO: botella de 2 L que se llena", "día, casa en penumbra",
     "chorro de agua", "fogonazo (salto de tiempo)", "2 LITROS"),
    ("7", {"tam": "medio", "quien": "chispa", "angulo": "picado", "hacia": "bit"},
     "7 «¿Solo agua?»", "Chispa, dudosa, en la penumbra", "penumbra", "voz", "corte", ""),
    ("8", {"tam": "detalle", "x": 950, "y": 1230, "pos": NADIE},
     "8 «Y dos tapones de lejía…»", "INSERTO: +1, +2 tapones", "penumbra", "plic plic", "corte", "2 TAPONES"),
    ("8+40", {"tam": "detalle", "x": 900, "y": 1180, "pos": NADIE},
     "8 «…para que el agua no se ponga verde.»", "la botella SIN LEJÍA se pone verde y sale un alga que saluda", "penumbra", "burbujeo", "corte",
     "GAG PROPIO «alga que saluda»"),
    ("9", {"tam": "general", "angulo": "contrapicado"},
     "9 «Hizo un agujero en el tejado,»", "corte del tejado: cielo arriba, casa a oscuras abajo; el taladro agujerea la teja", "cielo fuera de la oscuridad",
     "taladro", "corte", "¡RRRRR!"),
    ("9+40", {"tam": "detalle", "x": 540, "y": 690, "angulo": "picado"},
     "9 «metió la botella…»", "INSERTO: la botella entra en el agujero", "cielo", "¡plop!", "corte", "¡PLOP!"),
    ("9+86", {"tam": "gran_general", "angulo": "contrapicado", "mov": "grua_baja"},
     "9 «…y el sol hizo el resto.»", "el sol toca la botella y se abre un abanico de luz dentro de la casa", "haz ancho (refracción)",
     "PAUSA 0,3 s → golpe grave + brillo", "corte", ""),
    ("10", {"tam": "general", "angulo": "contrapicado", "mov": "dolly_in"},
     "10 «¡Alumbra como una bombilla!»", "dentro: el haz de la botella del techo cae sobre los tres", "haz cálido, polvo en el aire", "brillo", "corte", "40-60 W"),
    ("10+44", {"tam": "primer", "quien": "chispa", "angulo": "contrapicado", "hacia": "topo"},
     "10 «¡Y sin enchufe!»", "Chispa maravillada", "haz", "voz", "corte", "GAG PROPIO `bombilla`; sello SIN ENCHUFE"),
    ("11", {"tam": "primer", "quien": "topo", "angulo": "picado", "hacia": "bit"},
     "11 «¿Y de noche?»", "Topo desconfía", "haz", "voz", "corte", "efecto «?»"),
    ("12", {"tam": "general"},
     "12 «De noche… nada.»", "se hace de noche de golpe: negro total, solo se ven los ojos", "negro", "grillos", "corte", "GAG PROPIO «solo ojos»"),
    ("12+44", {"tam": "medio", "quien": "bit", "hacia": "topo"},
     "12 «Es luz del sol.»", "solo los ojos de Bit en el negro", "negro", "grillos", "corte", "0 W DE NOCHE"),
    ("13", {"tam": "medio", "quien": "topo", "angulo": "contrapicado", "hacia": "bit"},
     "13 «Ja. Pues vaya invento.»", "amanece: vuelve el haz; Topo se burla", "haz", "fogonazo + risa", "fogonazo", "Topo `rie`"),
    ("14", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "hacia": "topo"},
     "14 «Error. Costaba un dólar.»", "fuera, de día; Bit corrige", "día cálido", "sello", "corte (cambio de mundo)", "ERROR; 1 $"),
    ("14+47", {"tam": "general", "angulo": "contrapicado", "miran": "bit"},
     "14 «Y en 2013 ya estaba en más de quince países.»", "mapamundi: Brasil y luego 15 puntos que se encienden", "día", "blips que suben", "corte", "MAPA DE LUCES"),
    ("15", {"tam": "medio", "quien": "chispa", "angulo": "contrapicado", "miran": "bit"},
     "15 «Solo en Filipinas,»", "zoom del mapa a Filipinas", "día", "brillo", "corte", "FILIPINAS"),
    ("15+30", {"tam": "gran_general", "mov": "dolly_out", "pos": NADIE},
     "15 «…ciento cuarenta mil casas.»", "mar de tejados de chapa que se encienden uno a uno", "sol tropical", "tintineos", "corte", "contador 140.000"),
    ("16", {"tam": "medio", "quien": "topo", "angulo": "contrapicado", "mov": "mano"},
     "16 «¡Pues se haría millonario!»", "Topo con corona y lluvia de billetes", "día", "¡puf! + billetes", "corte", "traje rey"),
    ("17", {"tam": "primer", "quien": "bit", "hacia": "topo"},
     "17 «Qué va.»", "Bit niega", "día", "voz", "corte", "la corona desaparece"),
    ("17+26", {"tam": "general", "mov": "fijo",
               "pos": {"chispa": OC, "topo": {"x": 170}, "bit": {"x": 930}}},
     "17 «Seguía con su coche de 1974.»", "coche viejo de los 70; petardea y tizna a Topo", "día", "¡PUM! del escape", "corte",
     "GAG PROPIO `carbonizado`; 1974"),
    ("17+98", {"tam": "gran_general", "mov": "grua"},
     "17 «Él decía: Dios le dio el sol a todo el mundo, y la luz es para todos.»", "el barrio entero bajo el sol", "día dorado",
     "música que se abre", "corte (escala)", "cartela con la cita"),
    ("17+200", {"tam": "general", "angulo": "picado"},
     "17 (portal)", "el portal los traga", "día", "portal; J-cut al estudio", "portal (absorbe)", ""),
    ("18+2", {"tam": "general", "angulo": "contrapicado"},
     "18 «Y a veces…»", "vuelven al estudio a oscuras (bucle con el fotograma 0)", "oscuro", "sala", "portal (escupe)", ""),
    ("18+24", {"tam": "primer", "quien": "chispa", "angulo": "contrapicado"},
     "18 «…cabe en una botella.»", "Chispa mira al techo", "oscuro", "voz", "corte", ""),
    ("18+46", {"tam": "general", "angulo": "contrapicado"},
     "18 (final)", "la botella del techo se enciende: el mismo plano del fotograma 0", "haz", "brillo", "corte; bucle", "bucle"),
]


def resolver(m: str) -> int:
    r = re.match(r"^\s*(\d+)\s*(>)?\s*([+-]\s*\d+)?\s*$", m)
    d = int(r.group(3).replace(" ", "")) if r.group(3) else 0
    if int(r.group(1)) == 0:
        return d
    li = TL[int(r.group(1)) - 1]
    return round((li["fin"] if r.group(2) else li["ini"]) * 30) + d


SUELO = 1555
ep = {
    "titulo": "Inventó una luz que no gasta nada… y nunca se hizo rico",
    "voz": "short-21/voz.wav",
    "nombres": False,
    "cola": 30,
    "subtitulos_sombra": True,
    "golpe_cada_turno": 0,
    "reparto": {
        "chispa": {"x": 250, "aparece": "0-20"},
        "topo": {"x": 540, "aparece": "0-20"},
        "bit": {"x": 830, "aparece": "0-20"},
    },
    "acciones": {
        "topo": [{"t": "0", "accion": "sorpresa", "mira": [0, -1]}, {"t": "1+60", "accion": "senala", "mira": [0, -1]},
                 {"t": "1+100", "accion": "enfada"}, {"t": "2+14", "accion": "sorpresa"}, {"t": "3+2", "accion": "reposo"},
                 {"t": "5-3", "accion": "presenta"}, {"t": "6+8", "accion": "sorpresa"}, {"t": "6+22", "accion": "reposo"},
                 {"t": "9+90", "accion": "sorpresa", "mira": [0, -1]}, {"t": "10+20", "accion": "reposo"}, {"t": "11", "accion": "cruza"},
                 {"t": "12+4", "accion": "asustado"}, {"t": "13", "accion": "rie"}, {"t": "14", "accion": "reposo"},
                 {"t": "16", "accion": "celebra"}, {"t": "17+4", "accion": "triste"}, {"t": "17+98", "accion": "reposo"},
                 {"t": "18+2", "accion": "sorpresa", "mira": [0, -1]}, {"t": "18+50", "accion": "celebra"}],
        "chispa": [{"t": "0", "accion": "sorpresa", "mira": [0.3, -1]}, {"t": "1+40", "accion": "piensa"}, {"t": "3+2", "accion": "piensa"},
                   {"t": "4", "accion": "reposo", "mira": [1, 0]}, {"t": "7", "accion": "piensa"}, {"t": "9+90", "accion": "sorpresa", "mira": [0, -1]},
                   {"t": "10+30", "accion": "celebra"}, {"t": "11", "accion": "reposo", "mira": [1, 0]}, {"t": "14+47", "accion": "reposo", "mira": [0.4, -1]},
                   {"t": "16", "accion": "reposo", "mira": [1, 0]}, {"t": "18+2", "accion": "senala", "mira": [0, -1]}, {"t": "18+50", "accion": "celebra"}],
        "bit": [{"t": "0", "accion": "reposo", "mira": [-0.3, -1]}, {"t": "2-4", "accion": "senala"}, {"t": "3+2", "accion": "reposo"},
                {"t": "4", "accion": "explica"}, {"t": "5", "accion": "reposo"}, {"t": "6", "accion": "senala"}, {"t": "6+22", "accion": "reposo"},
                {"t": "8", "accion": "explica"}, {"t": "9+90", "accion": "sorpresa", "mira": [0, -1]}, {"t": "10+20", "accion": "reposo"},
                {"t": "12+44", "accion": "explica"}, {"t": "13", "accion": "reposo"}, {"t": "14", "accion": "senala"},
                {"t": "14+30", "accion": "presenta"}, {"t": "16", "accion": "reposo"}, {"t": "17", "accion": "explica"},
                {"t": "17+98", "accion": "presenta"}, {"t": "18+2", "accion": "reposo", "mira": [-0.3, -1]}],
    },
    "golpes": [{"t": "4+76", "fuerza": 0.9}, {"t": "6+6", "fuerza": 0.6}, {"t": "9+96", "fuerza": 1.3}, {"t": "12+4", "fuerza": 1.0},
               {"t": "14", "fuerza": 1.0}, {"t": "17+50", "fuerza": 1.3}, {"t": "18+48", "fuerza": 1.0}],
    "mundos": [
        {"t": "0", "tipo": "estudio"},
        {"t": "3+2", "tipo": "barrio_brasil", "luz": "noche"},
        {"t": "4+76", "tipo": "barrio_brasil", "luz": "noche", "apagon": True},
        {"t": "5-3", "tipo": "casa_brasil", "luz": "noche"},
        {"t": "6+22", "tipo": "casa_brasil", "luz": "dia"},
        {"t": "12+4", "tipo": "casa_brasil", "luz": "noche"},
        {"t": "13", "tipo": "casa_brasil", "luz": "dia"},
        {"t": "14", "tipo": "barrio_brasil", "luz": "dia"},
        {"t": "18+2", "tipo": "estudio"}],
    "luz": [
        {"t": "0", "hasta": "3+2", "tipo": "oscuro", "nivel": 0.8, "ver": 0.3, "fundido": 0},
        {"t": "5-3", "hasta": "6+22", "tipo": "oscuro", "nivel": 0.9, "ver": 0.2, "fundido": 0},
        {"t": "6+22", "hasta": "9", "tipo": "oscuro", "nivel": 0.55, "ver": 0.4, "fundido": 0},
        {"t": "9", "hasta": "12+4", "tipo": "oscuro", "nivel": 0.86, "ver": 0.25, "fundido": 0},
        {"t": "12+4", "hasta": "13", "tipo": "oscuro", "nivel": 1, "ver": 0, "fundido": 0},
        {"t": "13", "hasta": "14", "tipo": "oscuro", "nivel": 0.86, "ver": 0.25, "fundido": 0},
        {"t": "18+2", "tipo": "oscuro", "nivel": 0.8, "ver": 0.3, "fundido": 0}],
    "vestuario": [
        {"t": "3+2", "quien": "topo", "traje": "paja", "poof": False},
        {"t": "16", "quien": "topo", "traje": "rey"},
        {"t": "17+4", "quien": "topo", "traje": "paja"},
        {"t": "18+2", "quien": "topo", "traje": "ninguno", "poof": False}],
    "estados": [{"t": "17+122", "quien": "topo", "tiznado": 0.45, "dur": 8}, {"t": "18+2", "quien": "topo", "tiznado": 0, "dur": 1}],
    "pantallas": [
        {"t": "2", "quien": "bit", "modo": "gps", "texto": "BRASIL"},
        {"t": "4+60", "quien": "bit", "modo": "ninguno"}],
    "grado": [{"t": "0", "preset": "estudio", "fundido": 0}, {"t": "3+2", "preset": "noche", "fundido": 4},
              {"t": "5-3", "preset": "calido", "fundido": 0}, {"t": "9", "preset": "neutro", "fundido": 0},
              {"t": "10", "preset": "calido", "fundido": 0}, {"t": "12+4", "preset": "noche", "fundido": 0},
              {"t": "13", "preset": "calido", "fundido": 0}, {"t": "18+2", "preset": "estudio", "fundido": 0}],
    "atmosfera": [{"t": "10", "hasta": "12+4", "polvo": 0.55, "fundido": 6}, {"t": "13", "hasta": "14", "polvo": 0.5, "fundido": 6},
                  {"t": "14", "hasta": "15+30", "polvo": 0.25, "fundido": 6}],
    "pausas": [{"t": "9+86", "dur": 10}],
    "sonido": {
        "bips": ["2"], "musica_vol": 0.6,
        "musica": {"estilo": "aventura", "secciones": [
            {"t": "0", "estilo": "misterio", "nivel": 0.55}, {"t": "2", "estilo": "aventura", "nivel": 0.6},
            {"t": "3+2", "estilo": "misterio", "nivel": 0.45}, {"t": "5-3", "estilo": "comedia", "nivel": 0.4},
            {"t": "6+22", "estilo": "comedia", "nivel": 0.55}, {"t": "9", "estilo": "aventura", "nivel": 0.6},
            {"t": "10", "estilo": "epica", "nivel": 0.65}, {"t": "12+4", "estilo": "misterio", "nivel": 0.3},
            {"t": "13", "estilo": "comedia", "nivel": 0.55}, {"t": "14", "estilo": "aventura", "nivel": 0.7},
            {"t": "16", "estilo": "comedia", "nivel": 0.6}, {"t": "17+98", "estilo": "epica", "nivel": 0.5},
            {"t": "18+2", "estilo": "misterio", "nivel": 0.45}]},
        "ambientes": [
            {"t": "0", "lugar": "estudio"}, {"t": "3+2", "lugar": "barrio_noche", "j": 8}, {"t": "5-3", "lugar": "casa_noche", "j": 6},
            {"t": "6+22", "lugar": "casa"}, {"t": "9", "lugar": "barrio", "j": 6}, {"t": "10", "lugar": "casa"},
            {"t": "12+4", "lugar": "casa_noche", "nivel": 1.3}, {"t": "13", "lugar": "casa"}, {"t": "14", "lugar": "barrio", "j": 6},
            {"t": "18+2", "lugar": "estudio", "j": 8}]},
    "elementos": [
        # --- estudio a oscuras (fotograma 0) ---
        {"tipo": "botella_techo", "desde": "0", "hasta": "3+2", "x": 540, "y": 60, "esc": 1.1},
        {"tipo": "cifra", "desde": "1-20", "hasta": "1+48", "texto": "SIN ENCHUFE", "sub": "¿Y DA LUZ?", "y": 520, "size": 150},
        {"tipo": "gag", "gag": "escaneo", "quien": "bit", "desde": "1+56", "hasta": "1+100"},
        {"tipo": "sello", "desde": "2", "hasta": "2+30", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+8", "hasta": "3+30", "x": 540, "y": 1400, "r": 240, "absorbe": "2+20", "escupe": "3+2"},
        # --- Brasil, de noche ---
        {"tipo": "cartela", "desde": "3+2", "hasta": "4+50", "texto": "BRASIL · 2002", "sub": "UBERABA", "y": 1390},
        {"tipo": "rotulo", "desde": "4+8", "hasta": "4+56", "texto": "ESPERA… NI UN SOLO CABLE", "y": 300, "size": 56, "fondo": "#FFE75A"},
        {"tipo": "ventana_noche", "desde": "4+56", "hasta": "4+88", "apaga": "4+76"},
        {"tipo": "onomatopeya", "desde": "4+76", "hasta": "4+96", "texto": "¡CLAC!", "x": 680, "y": 380, "size": 130, "color": "#FFE75A", "rot": 8},
        {"tipo": "gag", "gag": "ojos_tapados", "quien": "chispa", "desde": "4+89", "hasta": "4+130"},
        {"tipo": "flecha", "desde": "4+100", "hasta": "5-3", "x": 600, "y": 560, "a_x": 420, "a_y": 1000, "texto": "SOLO LAS FÁBRICAS", "color": "#FFE75A"},
        # --- la vela ---
        {"tipo": "vela", "desde": "5-3", "hasta": "6+22", "quien": "topo", "sopla": "6+6"},
        {"tipo": "efecto", "efecto": "gota", "quien": "topo", "desde": "6+10", "hasta": "6+22"},
        # --- la botella de 2 L ---
        {"tipo": "destello", "desde": "6+22", "hasta": "6+34", "color": "#FFFFFF", "pico": 0.8, "dur": 8, "halo": False},
        {"tipo": "botella_pet", "desde": "6+22", "hasta": "7", "x": 540, "y": 840, "llena": "6+56", "dur": 30, "lleno": 0.93, "etiqueta": "2 LITROS"},
        {"tipo": "botella_pet", "desde": "8", "hasta": "8+40", "x": 540, "y": 840, "tapones": ["8+6", "8+16"], "etiqueta": "2 TAPONES"},
        {"tipo": "botella_pet", "desde": "8+40", "hasta": "9", "x": 330, "y": 840, "esc": 0.82, "etiqueta": "CON LEJÍA"},
        {"tipo": "botella_pet", "desde": "8+40", "hasta": "9", "x": 770, "y": 840, "esc": 0.82, "verde": "8+50", "etiqueta": "SIN LEJÍA"},
        # --- el tejado ---
        {"tipo": "tejado", "desde": "9", "hasta": "10", "y": 700, "agujero": "9+8", "mete": "9+44", "sol": "9+96"},
        # --- la luz de día dentro de casa ---
        {"tipo": "botella_techo", "desde": "10", "hasta": "12+30", "x": 540, "y": 236, "apaga": "12+4"},
        {"tipo": "gag", "gag": "bombilla", "quien": "chispa", "desde": "10+24", "hasta": "10+84", "propio": True},
        {"tipo": "dato", "desde": "10+26", "hasta": "10+60", "valor": "40-60 W", "etiqueta": "COMO UNA BOMBILLA", "y": 330},
        {"tipo": "sello", "desde": "10+58", "hasta": "11", "texto": "SIN ENCHUFE", "y": 330, "rot": -6},
        {"tipo": "efecto", "efecto": "signo", "texto": "?", "quien": "topo", "desde": "11+4", "hasta": "12"},
        {"tipo": "ojos_noche", "desde": "12+6", "hasta": "13"},
        {"tipo": "dato", "desde": "12+48", "hasta": "13", "valor": "0 W", "etiqueta": "DE NOCHE", "y": 330},
        {"tipo": "destello", "desde": "13", "hasta": "13+12", "color": "#FFF6D0", "pico": 0.85, "dur": 8, "halo": False},
        {"tipo": "botella_techo", "desde": "13", "hasta": "14", "x": 540, "y": 236},
        # --- el mundo ---
        {"tipo": "sello", "desde": "14", "hasta": "14+14", "texto": "ERROR", "y": 300},
        {"tipo": "dato", "desde": "14+15", "hasta": "14+46", "valor": "1 $", "etiqueta": "CADA BOTELLA", "y": 330},
        {"tipo": "mapa_luces", "desde": "14+47", "hasta": "15+30", "y": 500, "brasil": "14+52", "paises": "14+80",
         "filipinas": "15+10", "zoom": "15+10", "texto": "EN 2013"},
        {"tipo": "tejados_luz", "desde": "15+30", "hasta": "16", "enciende": "15+33", "dur": 34},
        {"tipo": "contador", "desde": "15+33", "hasta": "16", "hasta_valor": 140000, "etiqueta": "CASAS EN FILIPINAS", "y": 220, "dur": 30},
        # --- millonario y coche de 1974 ---
        {"tipo": "billetes", "desde": "16", "hasta": "17+8", "n": 26},
        {"tipo": "coche_viejo", "desde": "17+26", "hasta": "17+98", "x": 560, "esc": 0.9, "petardea": ["17+50", "17+70"]},
        {"tipo": "gag", "gag": "carbonizado", "quien": "topo", "desde": "17+52", "hasta": "17+122", "propio": True},
        {"tipo": "dato", "desde": "17+40", "hasta": "17+96", "valor": "1974", "etiqueta": "SU COCHE", "y": 330},
        {"tipo": "cartela", "desde": "17+110", "hasta": "17+200", "texto": "«LA LUZ ES PARA TODOS»", "sub": "ALFREDO MOSER", "y": 420},
        {"tipo": "fx", "fx": "brillos", "desde": "17+98", "hasta": "17+200", "x": 540, "y": 1100, "n": 14, "ancho": 900},
        {"tipo": "portal", "desde": "17+196", "hasta": "18+34", "x": 540, "y": 1400, "r": 220, "absorbe": "17+212", "escupe": "18+2"},
        # --- vuelta al estudio (bucle) ---
        {"tipo": "botella_techo", "desde": "18+2", "x": 540, "y": 60, "esc": 1.1, "enciende": "18+48"},
    ],
    "tomas": [{"t": m, **d} for m, d, *_ in TOMAS],
}
(RAIZ / "animacion/public/short-21/episodio.json").write_text(json.dumps(ep, ensure_ascii=False, indent=1))

# ---------- planificación ----------
tot = round(TL[-1]["fin"] * 30) + ep["cola"]
fr = [resolver(m) for m, *_ in TOMAS] + [tot]
filas = []
for k, (m, d, frase, ve, luz, son, tr, gag) in enumerate(TOMAS):
    mov = d.get("mov", "fijo")
    filas.append(f"| {k + 1} | `{m}` · {fr[k] / 30:.1f} s ({(fr[k + 1] - fr[k]) / 30:.1f} s) | {frase} | **{d['tam']}** | {d.get('angulo', 'normal')} "
                 f"| {mov} | {ve} | {luz} | {son} | {tr} | {gag} |")
tams = Counter(d["tam"] for _, d, *_ in TOMAS)
md = f"""# Planificación de cine · Short 21 «{ep['titulo']}»

Duración {tot / 30:.1f} s, **{len(TOMAS)} tomas** (media {tot / 30 / len(TOMAS):.1f} s). Tamaños: {dict(tams)}.
Generado desde la misma lista que `animacion/public/short-21/episodio.json` (clave `tomas`).

**Plantilla de retención:** fotograma 0 en el ESTUDIO a oscuras con la botella encendida en el techo y la tarjeta
«SIN ENCHUFE · ¿Y DA LUZ?» · frase 2 «Bip. Ya pasó.» con el portal · «ESPERA… NI UN SOLO CABLE» a los 7 s · vuelta al
estudio a oscuras y la botella se enciende en «botella» (bucle con el fotograma 0).

**La luz cuenta la historia:** estudio a oscuras con haz → barrio con luz → ¡CLAC! apagón (solo las fábricas) → vela →
negro → penumbra de día → el sol entra por la botella (abanico de luz) → negro total de noche (solo ojos) → amanece.

**Gags propios:** vela apagada de un «Error» · alga que saluda en la botella sin lejía · `bombilla` sobre Chispa ·
solo ojos en la oscuridad · el coche de 1974 petardea y deja a Topo `carbonizado`.

| # | Marca · inicio (dura) | Frase | Tamaño | Ángulo | Movimiento | Qué se ve | Luz | Sonido | Transición | Gag · grafismo |
|---|---|---|---|---|---|---|---|---|---|---|
""" + "\n".join(filas) + """

## Piezas nuevas (reutilizables, `src/mascotas/brasil.tsx`, sonido en `herramientas/sonido_cine.py`)
Mundos `barrio_brasil` (luz dia/noche, `apagon`) y `casa_brasil` · `botella_techo` (haz real en la oscuridad) · `botella_pet`
(llenar, tapones, verde + alga, tachón) · `tejado` (taladro, botella, sol; el cielo queda fuera de la oscuridad) · `vela` ·
`ojos_noche` · `ventana_noche` · `mapa_luces` · `tejados_luz` · `coche_viejo`.
"""
(RAIZ / "episodios/short-21-botella-luz/planificacion.md").write_text(md)
print("ok", len(TOMAS), "tomas", round(tot / 30, 1), "s", dict(tams))
