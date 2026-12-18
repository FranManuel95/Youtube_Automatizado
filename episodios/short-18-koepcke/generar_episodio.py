"""Genera public/short-18/episodio.json y episodios/short-18-koepcke/planificacion.md desde una sola lista de tomas."""
import json
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1])
TL = json.loads((RAIZ / "animacion/public/short-18/linea_tiempo.json").read_text())
OC = {"oculto": True}
CIELO = {"chispa": OC, "bit": OC}
TODOS = {"chispa": OC, "bit": OC, "topo": OC}

# (marca, toma, planificación: frase, primer término / medio / fondo, luz-paleta, sonido, transición, gag-vestuario)
TOMAS = [
    ("0", {"tam": "general", "angulo": "contrapicado"},
     "1 «¡Que alguien me desabroche!»", "—", "Topo cae del techo atado a la fila de asientos; Chispa y Bit a los lados", "estudio vestido de selva (lianas, gotera)",
     "estudio saturado, sin grado de cine", "fiuuu + golpe sordo al caer", "abre en el fotograma 0 (suceso + «3 KM»)", "Chispa `erizada`; Topo explorador (salacot), Chispa chubasquero"),
    ("0+44", {"tam": "detalle", "x": 540, "y": 1440, "mov": "mano"},
     "1 (forcejeo)", "hebilla del cinturón", "manos de Topo tirando", "asiento azul", "estudio", "clic-clic de la hebilla", "corte en acción (tras el rebote)", "INSERTO"),
    ("1+62", {"tam": "primer", "quien": "topo", "hacia": "chispa", "mov": "mano"},
     "1 «¿Caer de un avión a 3 km… y vivir?»", "—", "Topo atado, enfadado", "lianas desenfocadas", "estudio", "voz", "corte", ""),
    ("1+118", {"tam": "medio", "quien": "chispa", "angulo": "hombro", "hombro": "topo", "hacia": "topo", "pos": {"chispa": {"x": 400}}},
     "1 «¡Imposible!»", "hombro/silueta de Topo", "Chispa reacciona", "estudio", "estudio", "voz", "corte (contraplano)", ""),
    ("2-6", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "hacia": "topo"},
     "2 «Bip. Ya pasó.»", "—", "Bit pulsa: sello ¡YA PASÓ!", "estudio", "estudio", "bip + sello", "corte", "pantalla brújula"),
    ("2+18", {"tam": "general", "angulo": "picado", "mov": "dolly_in"},
     "2 (portal)", "—", "el portal se abre BAJO el asiento y los traga", "estudio", "estudio", "zumbido del portal; J-cut: entra la lluvia de la selva 10 f antes", "portal (absorbe)", ""),
    ("3-2", {"tam": "gran_general", "mov": "grua", "pos": {"chispa": {"x": 330, "p": 0.75}, "topo": {"x": 560, "p": 0.55}, "bit": {"x": 770, "p": 0.85}}},
     "3 «¿A quién le pasó?»", "hojas desenfocadas a ambos lados", "las mascotas, diminutas, caen del portal", "árboles gigantes por capas, niebla, rayos de luz",
     "selva verde húmeda desaturada; rim cálido; viñeta", "ambiente selva (lluvia, insectos, pájaros)", "portal (escupe) + grúa que baja", "cartela PERÚ · 1971; ESPERA…"),
    ("4+36", {"tam": "general", "angulo": "contrapicado", "mov": "travelling", "pos": TODOS},
     "4 «Juliane, 17 años…»", "—", "avión de hélices cruzando la tormenta", "nubes por capas", "tormenta: azul frío, contraste alto", "motor de hélice + lluvia + viento", "corte (cambio de mundo)", "dato 17 AÑOS"),
    ("4+84", {"tam": "detalle", "x": 430, "y": 860, "pos": TODOS},
     "4 «Un rayo cayó en el ala»", "—", "el ala; el rayo la alcanza", "nubes", "relámpago ilumina toda la escena", "¡KRAK! + trueno", "corte en acción (justo antes del rayo)", "INSERTO"),
    ("4+100", {"tam": "general", "angulo": "holandes", "pos": TODOS},
     "4 «…y el avión se partió en el aire»", "—", "el avión se parte en dos", "nubes", "tormenta", "PAUSA 0,4 s (silencio) → golpe grave + chapa", "corte", ""),
    ("5-2", {"tam": "medio", "quien": "topo", "angulo": "contrapicado", "mov": "mano", "pos": CIELO},
     "5 «Yo habría saltado a tiempo.»", "—", "Topo en su asiento, en el aire, sacando pecho", "nubes que pasan", "tormenta, rim azul", "viento", "corte", "Topo `orgulloso`"),
    ("6", {"tam": "primer", "quien": "topo", "angulo": "picado", "mov": "dolly_in", "pos": CIELO},
     "6 «Error. Ella no saltó.»", "—", "Topo pierde la sonrisa", "nubes", "tormenta", "viento", "corte", ""),
    ("6+54", {"tam": "gran_general", "mov": "travelling", "pos": {"chispa": OC, "bit": OC, "topo": {"p": 0.6}}},
     "6 «Lo contó así:»", "—", "Topo diminuto en el cielo inmenso", "nubes por capas", "tormenta, relámpago", "trueno lejano", "corte (escala)", ""),
    ("6+94", {"tam": "general", "pos": CIELO, "mov": "mano"},
     "6 «yo no dejé el avión; el avión me dejó a mí»", "—", "el avión se va y deja a Topo flotando", "nubes", "tormenta", "motor que se aleja", "corte", "GAG PROPIO «el avión me deja»: `mandibula`"),
    ("6+150", {"tam": "primer", "quien": "topo", "angulo": "picado", "pos": CIELO},
     "6 «…a mí»", "—", "Topo mira abajo… y cae", "vacío", "tormenta", "fiuuu de caída", "corte", ""),
    ("7", {"tam": "general", "angulo": "cenital", "pos": TODOS},
     "7 «¡Y cayó atada a su asiento,»", "—", "la fila de asientos gira como una sámara, alejándose", "selva desde arriba", "verde profundo", "zumbido de sámara + fiuuu", "corte", "GAG PROPIO «asiento-semilla»"),
    ("7+62", {"tam": "detalle", "x": 785, "y": 745, "angulo": "contrapicado", "match": True, "pos": TODOS},
     "7 «girando como una semilla!»", "—", "una semilla de arce gira igual", "cielo encapotado (contrapicado, contraluz)", "nublado (claro)", "zumbido", "MATCH CUT (asiento → semilla)", "INSERTO"),
    ("8", {"tam": "general", "angulo": "cenital", "mov": "dolly_in", "pos": TODOS},
     "8 «Desde arriba, los árboles parecían brócoli.»", "—", "las copas se convierten en brócoli y vuelven", "río serpenteando", "verde", "pop al convertirse", "corte", "GAG PROPIO «selva de brócoli»"),
    ("8+84", {"tam": "general", "angulo": "picado"},
     "8 «Sobrevivió.»", "—", "Topo atraviesa las copas y se estampa en el barro", "selva", "selva", "PAUSA 0,4 s → golpe grave", "corte (cambio de mundo)", "estados: barro, hojas, roto"),
    ("8+118", {"tam": "primer", "quien": "topo", "angulo": "contrapicado"},
     "8 «La única.»", "hojas a la izquierda", "Topo aturdido", "selva", "selva, rim cálido", "ambiente", "corte", "`mareo` (propio, del giro); dato LA ÚNICA"),
    ("9", {"tam": "medio", "quien": "topo", "angulo": "hombro", "hombro": "chispa", "hacia": "chispa", "pos": {"topo": {"x": 640}}},
     "9 «Pues ya está. A casita.»", "hombro/silueta de Chispa", "Topo se desabrocha", "selva", "selva", "voz", "corte (plano/contraplano)", ""),
    ("9+40", {"tam": "general", "mov": "travelling", "dir": 1},
     "9 (se va… ¡TOC!)", "—", "Topo se va andando y se choca con un árbol", "selva", "selva", "pasos en barro + ¡TOC!", "corte", "`ojos_estrella`"),
    ("10", {"tam": "primer", "quien": "bit", "hacia": "topo", "tercio": "der"},
     "10 «Error.»", "—", "Bit (brújula) señala", "selva", "selva", "voz; inventario: blips", "corte", "INVENTARIO entra"),
    ("10+44", {"tam": "detalle", "x": 690, "y": 1585},
     "10 «con una sola sandalia»", "—", "UNA sandalia junto al pie de Topo", "barro", "selva", "blip", "corte", "INSERTO"),
    ("10+80", {"tam": "detalle", "x": 445, "y": 1490},
     "10 «y una bolsita de caramelos»", "—", "la bolsita de caramelos en el barro", "barro", "selva", "blip", "corte", "INSERTO"),
    ("10+104", {"tam": "gran_general", "mov": "grua_baja"},
     "10 «En la selva. Lloviendo.»", "—", "los tres, diminutos, bajo el aguacero", "selva inmensa", "selva más oscura, lluvia fuerte", "lluvia fuerte", "corte (escala)", "Chispa mojada"),
    ("11", {"tam": "general", "angulo": "subjetivo", "quien": "topo", "borroso": True},
     "11 «¿Y cómo se sale de ahí?»", "gotas en la «lente»", "— (lo que ve una miope)", "selva desenfocada (precalculada)", "verde borroso", "lluvia", "corte", "subjetivo de Juliane sin gafas"),
    ("12", {"tam": "primer", "quien": "bit", "angulo": "contrapicado", "hacia": "chispa"},
     "12 «Su padre le enseñó:»", "—", "Bit cambia a GPS", "selva", "selva", "voz", "corte", "pantalla gps «RÍO ABAJO»"),
    ("12+42", {"tam": "detalle", "x": 700, "y": 1505, "mov": "travelling", "pos": TODOS},
     "12 «busca agua que corra»", "—", "el arroyo corriendo", "barro", "selva", "J-cut: arroyo 10 f antes", "corte", "INSERTO"),
    ("12+76", {"tam": "medio", "quien": "chispa", "hacia": "bit", "pos": {"chispa": {"x": 330}}},
     "12 «y síguela.»", "ramas que cruzan", "Chispa señala el arroyo", "selva", "selva", "voz", "corte", ""),
    ("13", {"tam": "medio", "quien": "topo", "angulo": "picado"},
     "13 «¿Y cuánto tuvo que andar?»", "—", "Topo, agotado, gatea", "selva", "selva", "voz + barro", "corte", "estado cansado"),
    ("14", {"tam": "detalle", "quien": "bit", "mov": "dolly_in", "hacia": "topo"},
     "14 «Once días.»", "—", "Bit cuenta los días", "selva", "selva", "voz", "corte", "pantalla días → 11; dato 11 DÍAS"),
    ("14+30", {"tam": "gran_general", "mov": "travelling", "dir": -1},
     "14 «Andando,»", "hojas que cruzan", "los tres andan (travelling)", "arroyo", "selva", "pasos + arroyo", "corte", ""),
    ("14+62", {"tam": "medio", "mov": "travelling", "x": 540, "y": 1180},
     "14 «vadeando»", "agua a la cintura", "vadean el riachuelo", "riachuelo", "selva", "chapoteo", "corte", "mojados"),
    ("14+92", {"tam": "general", "mov": "mano"},
     "14 «y nadando.»", "agua al pecho", "nadan; Topo agarrado a Chispa", "río", "selva", "río", "corte", "`tira_mano`"),
    ("14+116", {"tam": "gran_general", "mov": "dolly_out"},
     "14 «Del arroyo al río.»", "—", "el río, ancho; ellos diminutos", "río", "selva", "río", "corte", ""),
    ("15", {"tam": "gran_general", "mov": "grua"},
     "15 «Dio con unos trabajadores del bosque.»", "—", "aparece el campamento (cabaña, canoa)", "amanecer entre los árboles", "AMANECER cálido (la luz cuenta el rescate)", "J-cut: campamento 10 f antes", "corte", ""),
    ("15+56", {"tam": "detalle", "x": 680, "y": 1300, "pos": TODOS},
     "15 «Le echaron gasolina»", "—", "la lata vierte", "campamento", "amanecer", "chorro", "corte", "INSERTO"),
    ("15+92", {"tam": "medio", "quien": "topo", "hacia": "bit"},
     "15 «…para sacarle los gusanos.»", "hojas a la derecha", "los gusanitos huyen de la manga", "campamento", "amanecer", "chillidos", "corte", "GAG PROPIO «gusanos en desbandada»"),
    ("15+124", {"tam": "detalle", "x": 540, "y": 1480, "pos": TODOS},
     "15 «…los gusanos.»", "—", "INSERTO: los gusanitos huyen por el barro", "barro", "amanecer", "chillidos", "corte", "gag gusanos (remate)"),
    ("16-2", {"tam": "primer", "quien": "topo", "angulo": "contrapicado"},
     "16 «Puaj.»", "—", "Topo asqueado", "campamento", "amanecer", "siseo", "corte", "`vapor`"),
    ("16>", {"tam": "general", "angulo": "picado"},
     "16 (portal)", "—", "el portal los traga", "campamento", "amanecer", "zumbido; J-cut al estudio", "portal", ""),
    ("17+6", {"tam": "general", "angulo": "contrapicado"},
     "17 «Si te pierdes en la selva,»", "—", "salen del portal chorreando barro", "estudio vestido", "estudio saturado", "sala", "portal (escupe)", "mojados"),
    ("17+40", {"tam": "medio", "quien": "chispa", "mov": "dolly_in", "tercio": "izq"},
     "17 «busca agua que corra y síguela río abajo: ahí suele haber gente.»", "—", "Chispa enseña el mapa", "estudio", "estudio", "pops por paso", "corte", "cartel AGUA → RÍO ABAJO → GENTE"),
    ("17+100", {"tam": "general", "angulo": "contrapicado"},
     "17 (final)", "—", "cae otro asiento vacío; Topo salta", "estudio", "estudio", "fiuuu + golpe", "corte; bucle con el fotograma 0", "bucle"),
]


def resolver(m: str) -> int:
    import re
    r = re.match(r"^\s*(\d+)\s*(>)?\s*([+-]\s*\d+)?\s*$", m)
    d = int(r.group(3).replace(" ", "")) if r.group(3) else 0
    if int(r.group(1)) == 0:
        return d
    li = TL[int(r.group(1)) - 1]
    return round((li["fin"] if r.group(2) else li["ini"]) * 30) + d


SUELO = 1555
ep = {
    "titulo": "Cayó de un avión a 3 KM… y caminó 11 días por la selva",
    "voz": "short-18/voz.wav",
    "nombres": False,
    "cola": 30,
    "subtitulos_sombra": True,
    "golpe_cada_turno": 0,
    "reparto": {
        "chispa": {"x": 250, "aparece": "0-20", "movimientos": [
            {"t": "14+30", "x": 330, "accion": "anda", "dur": 30}, {"t": "14+92", "x": 400, "accion": "nada", "dur": 22},
            {"t": "15", "x": 250, "dur": 2}]},
        "topo": {"x": 540, "aparece": "0-20", "movimientos": [
            {"t": "0-2", "x": 540, "y": 1050, "accion": "vuela", "dur": 1}, {"t": "0", "x": 540, "y": 0, "accion": "cae", "dur": 40},
            {"t": "4+36", "x": 540, "y": 560, "accion": "vuela", "dur": 2},
            {"t": "6+170", "x": 540, "y": -1500, "accion": "cae", "dur": 22},
            {"t": "8+60", "x": 540, "y": 520, "accion": "vuela", "dur": 2},
            {"t": "8+84", "x": 540, "y": 0, "accion": "cae", "dur": 26},
            {"t": "9+42", "x": 850, "accion": "anda", "dur": 20},
            {"t": "9+64", "x": 790, "brusco": True},
            {"t": "10+6", "x": 540, "accion": "anda", "dur": 22},
            {"t": "13", "x": 440, "accion": "gatea", "dur": 50},
            {"t": "14+30", "x": 540, "accion": "anda", "dur": 30}, {"t": "14+92", "x": 560, "accion": "nada", "dur": 22},
            {"t": "15", "x": 520, "dur": 2},
            {"t": "17+104", "x": 830, "accion": "salta", "alto": 200, "dur": 18}]},
        "bit": {"x": 830, "aparece": "0-20", "movimientos": [
            {"t": "14+30", "x": 860, "accion": "anda", "dur": 30}, {"t": "14+92", "x": 760, "accion": "nada", "dur": 22},
            {"t": "15", "x": 840, "dur": 2}]},
    },
    "acciones": {
        "topo": [{"t": "0", "accion": "sorpresa"}, {"t": "0+46", "accion": "empuja"}, {"t": "1+62", "accion": "enfada"},
                 {"t": "2+18", "accion": "sorpresa"}, {"t": "5-2", "accion": "orgulloso"}, {"t": "6+10", "accion": "reposo"},
                 {"t": "6+128", "accion": "sorpresa"}, {"t": "8+118", "accion": "reposo"}, {"t": "9+18", "accion": "rie"},
                 {"t": "10", "accion": "triste"}, {"t": "12", "accion": "reposo"}, {"t": "15+92", "accion": "sorpresa"},
                 {"t": "16-2", "accion": "enfada"}, {"t": "17+6", "accion": "reposo"}, {"t": "17+100", "accion": "sorpresa"}],
        "chispa": [{"t": "0", "accion": "sorpresa"}, {"t": "1+10", "accion": "reposo", "mira": [1, 0]}, {"t": "3", "accion": "piensa"},
                   {"t": "7", "accion": "sorpresa"}, {"t": "9", "accion": "reposo"}, {"t": "11", "accion": "piensa"},
                   {"t": "12+76", "accion": "senala", "mira": [1, 0.4]}, {"t": "13", "accion": "reposo"},
                   {"t": "17+6", "accion": "sorpresa"}, {"t": "17+40", "accion": "presenta"}, {"t": "17+100", "accion": "rie"}],
        "bit": [{"t": "0", "accion": "sorpresa"}, {"t": "2-6", "accion": "senala"}, {"t": "3", "accion": "reposo"},
                {"t": "10", "accion": "senala"}, {"t": "10+60", "accion": "reposo"}, {"t": "12", "accion": "presenta"},
                {"t": "14", "accion": "presenta"}, {"t": "15", "accion": "reposo"}],
    },
    "golpes": [{"t": "0+40", "fuerza": 1.6}, {"t": "4+115", "fuerza": 1.1}, {"t": "8+110", "fuerza": 1.2},
               {"t": "9+62", "fuerza": 0.9}, {"t": "17+112", "fuerza": 1.3}],
    "mundos": [
        {"t": "0", "tipo": "estudio"}, {"t": "3-2", "tipo": "selva_amazonica"}, {"t": "4+36", "tipo": "cielo_tormenta"},
        {"t": "7", "tipo": "cielo_tormenta", "viaje": 900}, {"t": "8+84", "tipo": "selva_amazonica"},
        {"t": "12+40", "tipo": "selva_amazonica", "agua": "arroyo"},
        {"t": "14+30", "tipo": "selva_amazonica", "agua": "arroyo", "viaje": 160},
        {"t": "14+62", "tipo": "selva_amazonica", "agua": "riachuelo", "viaje": 120},
        {"t": "14+92", "tipo": "selva_amazonica", "agua": "rio", "viaje": 90},
        {"t": "15", "tipo": "selva_amazonica", "agua": "rio", "campamento": True},
        {"t": "17+6", "tipo": "estudio"}],
    "estudio": [{"t": "0", "tema": "selva"}],
    "vestuario": [
        {"t": "0", "quien": "topo", "traje": "explorador", "poof": False},
        {"t": "0", "quien": "chispa", "traje": "chubasquero", "poof": False},
        {"t": "17+40", "quien": "chispa", "mano": "mapa"}],
    "estados": [
        {"t": "8+110", "quien": "topo", "barro": 0.35, "hojas": 0.8, "roto": 0.4, "dur": 12},
        {"t": "10+104", "quien": "chispa", "mojado": 0.5, "dur": 30},
        {"t": "13", "quien": "topo", "cansado": 0.8, "barro": 0.6, "hojas": 0.8, "roto": 0.4, "dur": 30},
        {"t": "14+62", "quien": "topo", "mojado": 1, "cansado": 0.8, "barro": 0.4, "hojas": 0.8, "roto": 0.4, "dur": 20},
        {"t": "14+62", "quien": "chispa", "mojado": 1, "dur": 20},
        {"t": "14+62", "quien": "bit", "mojado": 0.6, "dur": 20}],
    "pantallas": [
        {"t": "2", "quien": "bit", "modo": "brujula", "valor": 40},
        {"t": "12", "quien": "bit", "modo": "gps", "texto": "RÍO ABAJO"},
        {"t": "14", "quien": "bit", "modo": "dias", "valor": 11, "dur": 26},
        {"t": "15", "quien": "bit", "modo": "texto", "texto": "GASOLINA"},
        {"t": "17+6", "quien": "bit", "modo": "ninguno"}],
    "grado": [{"t": "0", "preset": "estudio", "fundido": 0}, {"t": "3-2", "preset": "selva", "fundido": 4},
              {"t": "4+36", "preset": "tormenta", "fundido": 3}, {"t": "7", "preset": "selva", "fundido": 0},
              {"t": "7+62", "preset": "nublado", "fundido": 0}, {"t": "8", "preset": "selva", "fundido": 0},
              {"t": "10+104", "preset": "tormenta", "fundido": 12, "vineta": 0.55}, {"t": "12", "preset": "selva", "fundido": 0},
              {"t": "15", "preset": "amanecer", "fundido": 0}, {"t": "17+6", "preset": "estudio", "fundido": 4}],
    "luz_cine": [
        {"t": "3-2", "hasta": "4+36", "dir": -35, "principal": "#FFF2C8", "ambiente": "#0F3A22", "rim": "#FFF0C0", "sombra": 0.55, "fundido": 4},
        {"t": "4+36", "hasta": "7", "dir": 25, "principal": "#C8D8FF", "ambiente": "#18223A", "rim": "#BFD3FF", "sombra": 0, "fundido": 3},
        {"t": "8+84", "dir": -35, "principal": "#FFF2C8", "ambiente": "#0F3A22", "rim": "#FFF0C0", "sombra": 0.55, "fundido": 4},
        {"t": "15", "hasta": "17+6", "dir": -65, "principal": "#FFC27A", "ambiente": "#5A2A10", "rim": "#FFD08A", "sombra": 0.75, "fundido": 14}],
    "atmosfera": [
        {"t": "3-2", "hasta": "4+36", "niebla": 0.6, "rayos": 0.8, "lluvia": 0.45, "polvo": 0.3, "bokeh": 0.4, "fundido": 4},
        {"t": "4+36", "hasta": "7", "lluvia": 0.9, "viento": 0.7, "fundido": 3},
        {"t": "8+84", "niebla": 0.7, "rayos": 0.6, "lluvia": 0.4, "polvo": 0.3, "bokeh": 0.3, "fundido": 4},
        {"t": "10+104", "niebla": 0.5, "lluvia": 1, "viento": 0.4, "rayos": 0.15, "fundido": 10},
        {"t": "12", "niebla": 0.5, "rayos": 0.7, "lluvia": 0.3, "polvo": 0.4, "bokeh": 0.3, "fundido": 12},
        {"t": "15", "hasta": "17+6", "niebla": 0.35, "rayos": 1, "polvo": 0.6, "bokeh": 0.5, "fundido": 14}],
    "primer_termino": [
        {"t": "3-2", "hasta": "4+36", "tipo": "hojas", "lado": "ambos", "fundido": 0},
        {"t": "8+118", "hasta": "9+40", "tipo": "hojas", "lado": "izq", "fundido": 0},
        {"t": "11", "hasta": "12", "tipo": "gotas", "fundido": 0},
        {"t": "12+76", "hasta": "13", "tipo": "ramas", "lado": "der", "cruza": True, "fundido": 0},
        {"t": "14+30", "hasta": "14+62", "tipo": "hojas", "lado": "ambos", "cruza": True, "fundido": 0},
        {"t": "15+92", "hasta": "15+124", "tipo": "hojas", "lado": "der", "fundido": 0}],
    "relampagos": ["4+40", "4+86", "5+20", "6+50", "6+120", "7", "11", "14+92"],
    "pausas": [{"t": "4+103", "dur": 12}, {"t": "8+98", "dur": 12}],
    "sonido": {
        "bips": ["2"], "musica_vol": 0.6,
        "musica": {"estilo": "aventura", "secciones": [
            {"t": "0", "estilo": "tension", "nivel": 0.8}, {"t": "3-2", "estilo": "misterio", "nivel": 0.45},
            {"t": "4+36", "estilo": "tension", "nivel": 0.9}, {"t": "7", "estilo": "epica", "nivel": 0.7},
            {"t": "8+112", "estilo": "misterio", "nivel": 0.4}, {"t": "9+18", "estilo": "comedia", "nivel": 0.45},
            {"t": "10+104", "estilo": "tension", "nivel": 0.55}, {"t": "12", "estilo": "aventura", "nivel": 0.55},
            {"t": "14", "estilo": "epica", "nivel": 0.75}, {"t": "15", "estilo": "aventura", "nivel": 0.6},
            {"t": "17+6", "estilo": "comedia", "nivel": 0.6}]},
        "ambientes": [
            {"t": "0", "lugar": "estudio"}, {"t": "3-2", "lugar": "selva", "j": 10}, {"t": "4+36", "lugar": "tormenta", "j": 6},
            {"t": "5-2", "lugar": "cielo"}, {"t": "7", "lugar": "cielo", "nivel": 1.3}, {"t": "8+84", "lugar": "selva", "j": 8},
            {"t": "10+104", "lugar": "lluvia", "nivel": 1.2}, {"t": "12", "lugar": "selva"}, {"t": "12+42", "lugar": "rio", "j": 10, "nivel": 0.8},
            {"t": "15", "lugar": "campamento", "j": 10}, {"t": "17+6", "lugar": "estudio", "j": 8}]},
    "elementos": [
        {"tipo": "cifra", "desde": "0", "hasta": "1+60", "texto": "3 KM", "sub": "¿Y SOBREVIVES?", "y": 330, "size": 230},
        {"tipo": "asiento_avion", "desde": "0", "hasta": "2>+4", "quien": "topo", "parte": "todo"},
        {"tipo": "asiento_avion", "desde": "0", "hasta": "2>+4", "quien": "topo", "parte": "cinturon", "delante": True},
        {"tipo": "fx", "fx": "polvo", "desde": "0+40", "hasta": "1+20", "x": 540, "y": SUELO, "n": 14},
        {"tipo": "onomatopeya", "desde": "0+40", "hasta": "0+64", "texto": "¡PUMBA!", "x": 760, "y": 700, "size": 120, "color": "#FFE75A", "rot": 8},
        {"tipo": "gag", "gag": "erizada", "quien": "chispa", "desde": "0+40", "hasta": "0+80"},
        {"tipo": "sello", "desde": "2", "hasta": "2+30", "texto": "¡YA PASÓ!", "y": 250},
        {"tipo": "portal", "desde": "2+10", "hasta": "3+12", "x": 540, "y": 1400, "r": 240, "absorbe": "2>", "escupe": "3-2"},
        {"tipo": "cartela", "desde": "3-2", "hasta": "4+30", "texto": "PERÚ · 1971", "sub": "24 DE DICIEMBRE", "y": 1390},
        {"tipo": "rotulo", "desde": "3+6", "hasta": "4+36", "texto": "ESPERA… SIN GAFAS Y CON UNA SANDALIA", "y": 300, "size": 50, "fondo": "#FFE75A"},
        {"tipo": "avion_lansa", "desde": "4+36", "hasta": "5-2", "x": 200, "y": 760, "a_x": 760, "a_y": 820, "dur": 80, "rayo": "4+86", "parte": "4+116"},
        {"tipo": "onomatopeya", "desde": "4+86", "hasta": "4+110", "texto": "¡KRAK!", "x": 760, "y": 430, "size": 130, "color": "#DDE8FF", "rot": -8},
        {"tipo": "dato", "desde": "4+38", "hasta": "4+84", "valor": "17 AÑOS", "y": 330},
        {"tipo": "asiento_avion", "desde": "5-2", "hasta": "7", "quien": "topo", "parte": "todo"},
        {"tipo": "asiento_avion", "desde": "5-2", "hasta": "7", "quien": "topo", "parte": "cinturon", "delante": True},
        {"tipo": "avion_lansa", "desde": "6+94", "hasta": "6+150", "x": 700, "y": 560, "a_x": 1750, "a_y": 470, "dur": 50, "esc": 0.8},
        {"tipo": "gag", "gag": "mandibula", "quien": "topo", "desde": "6+128", "hasta": "6+168", "propio": True},
        {"tipo": "copas_brocoli", "desde": "7", "hasta": "7+62", "zoom": 0.12},
        {"tipo": "copas_brocoli", "desde": "8", "hasta": "8+84", "morph": "8+50", "vuelve": "8+80", "zoom": 0.25},
        {"tipo": "asiento_giro", "desde": "7", "hasta": "8+84", "x": 540, "y": 900, "esc": 1.1, "a_esc": 0.1, "dur": 175, "giro": 16},
        {"tipo": "semilla_arce", "desde": "7+40", "hasta": "8", "x": 770, "y": 640, "a_y": 1000, "dur": 80, "esc": 0.55, "giro": 24},
        {"tipo": "asiento_avion", "desde": "8+84", "hasta": "9+30", "quien": "topo", "parte": "todo"},
        {"tipo": "asiento_avion", "desde": "8+84", "hasta": "9+30", "quien": "topo", "parte": "cinturon", "delante": True},
        {"tipo": "fx", "fx": "impacto", "desde": "8+110", "hasta": "8+130", "x": 540, "y": SUELO - 100, "delante": True},
        {"tipo": "gag", "gag": "mareo", "quien": "topo", "desde": "8+118", "hasta": "9", "propio": True},
        {"tipo": "dato", "desde": "8+126", "hasta": "9", "valor": "LA ÚNICA", "etiqueta": "SUPERVIVIENTE", "y": 330},
        {"tipo": "prop", "prop": "arbol", "desde": "9", "hasta": "10", "x": 1010, "esc": 1.5},
        {"tipo": "onomatopeya", "desde": "9+62", "hasta": "9+84", "texto": "¡TOC!", "x": 820, "y": 900, "size": 120, "color": "#FFE75A", "rot": -6},
        {"tipo": "gag", "gag": "ojos_estrella", "quien": "topo", "desde": "9+62", "hasta": "10+26"},
        {"tipo": "destello", "desde": "9+62", "hasta": "9+74", "color": "#FFFFFF", "pico": 0.75, "dur": 7, "halo": False},
        {"tipo": "agua_frente", "desde": "12+42", "hasta": "12+76", "y": 1430, "alto": 420, "color": "#86C8DD", "delante": True},
        {"tipo": "inventario", "desde": "10+8", "hasta": "11", "y": 430, "items": [
            {"t": "10+20", "icono": "gafas", "tacha": True}, {"t": "10+48", "icono": "sandalia", "texto": "SOLO 1"},
            {"t": "10+88", "icono": "caramelos"}, {"t": "10+133", "icono": "lluvia"}]},
        {"tipo": "sandalia", "desde": "10", "hasta": "11", "x": 690, "y": SUELO + 45, "esc": 1.1, "rot": 10},
        {"tipo": "caramelos", "desde": "10", "hasta": "11", "x": 445, "y": SUELO - 50, "esc": 0.85, "rot": -12},
        {"tipo": "destello", "desde": "14", "hasta": "14+14", "color": "#FFFFFF", "pico": 0.85, "dur": 10, "halo": False},
        {"tipo": "dato", "desde": "14+4", "hasta": "14+60", "valor": "11 DÍAS", "y": 330},
        {"tipo": "agua_frente", "desde": "14+62", "hasta": "14+92", "y": SUELO - 190, "alto": 700, "delante": True},
        {"tipo": "agua_frente", "desde": "14+92", "hasta": "15", "y": SUELO - 300, "alto": 800, "color": "#3F7896", "delante": True},
        {"tipo": "interaccion", "clase": "tira_mano", "quien": "chispa", "con": "topo", "desde": "14+92", "hasta": "15"},
        {"tipo": "bidon", "desde": "15+56", "hasta": "15+92", "x": 700, "y": 1330, "esc": 1.0, "vierte": "15+64", "espejo": True},
        {"tipo": "gusanos", "desde": "15+92", "hasta": "16", "quien": "topo", "huyen": "15+128", "n": 7},
        {"tipo": "gag", "gag": "vapor", "quien": "topo", "desde": "16-2", "hasta": "16+30"},
        {"tipo": "portal", "desde": "16-4", "hasta": "17+30", "x": 540, "y": 700, "r": 220, "absorbe": "16>+2", "escupe": "17+6"},
        {"tipo": "cartel_ruta", "desde": "17+40", "hasta": "17+116", "y": 560, "pasos": [
            {"icono": "gota", "texto": "AGUA QUE CORRE", "t": "17+43"}, {"icono": "rio", "texto": "RÍO ABAJO", "t": "17+81"},
            {"icono": "gente", "texto": "GENTE", "t": "17+121"}]},
        {"tipo": "asiento_avion", "desde": "17+96", "x": 540, "y": SUELO, "esc": 0.85, "cae": "17+100"},
    ],
    "tomas": [{"t": m, **d} for m, d, *_ in TOMAS],
}
(RAIZ / "animacion/public/short-18/episodio.json").write_text(json.dumps(ep, ensure_ascii=False, indent=1))

# ---------- planificación ----------
tot = round(TL[-1]["fin"] * 30) + ep["cola"]
fr = [resolver(m) for m, *_ in TOMAS] + [tot]
filas = []
for k, (m, d, frase, pt, mt, fd, luz, son, tr, gag) in enumerate(TOMAS):
    mov = d.get("mov", "fijo")
    mov = "+".join(mov) if isinstance(mov, list) else mov
    filas.append(f"| {k + 1} | `{m}` · {fr[k] / 30:.1f} s ({(fr[k + 1] - fr[k]) / 30:.1f} s) | {frase} | **{d['tam']}** | {d.get('angulo', 'normal')} | {mov} "
                 f"| {pt} / {mt} / {fd} | {luz} | {son} | {tr} | {gag} |")
from collections import Counter
tams = Counter(d["tam"] for _, d, *_ in TOMAS)
angs = Counter(d.get("angulo", "normal") for _, d, *_ in TOMAS)
md = f"""# Planificación de cine · Short 18 «Cayó de un avión a 3 KM… y caminó 11 días por la selva»

Piloto del **motor de cine** (`src/mascotas/camara_cine.tsx`, guía en `references/mascotas.md` §Cine). Duración {tot / 30:.1f} s,
**{len(TOMAS)} tomas** (media {tot / 30 / len(TOMAS):.1f} s). Tamaños: {dict(tams)}. Ángulos: {dict(angs)}.
Generado desde la misma lista que `animacion/public/short-18/episodio.json` (clave `tomas`), así que tabla y vídeo coinciden.

**Plantilla de retención intacta:** fotograma 0 en el estudio con el suceso (Topo cae atado a la fila de asientos) y la tarjeta
«3 KM · ¿Y SOBREVIVES?» · frase 2 «Bip. Ya pasó.» con el portal bajo el asiento · «ESPERA… SIN GAFAS Y CON UNA SANDALIA» a los 7,4 s ·
nada > 3 s sin un corte o un movimiento · vuelta al estudio por el portal y bucle (cae otro asiento vacío).

**Teatro → cine, en este episodio:** planos con intención (cada tamaño dice algo: gran general = soledad y escala; detalle = el
objeto que cuenta la historia; picado = vulnerable; contrapicado = amenaza o fanfarronería; holandés = el avión se rompe;
subjetivo = la miopía de Juliane) · profundidad (primer término de hojas desenfocadas precalculadas, niebla por capas, selva en
4 capas de paralaje, mascotas diminutas en los generales) · luz (principal direccional con sombras proyectadas, contraluz, y la luz
como narración: tormenta fría → selva verde → **amanecer** cálido cuando llega el rescate) · etalonaje por escena (estudio más
saturado que la historia) · montaje (match cut asiento → semilla, cortes en acción, insertos, 2 pausas dramáticas de 0,4 s con
silencio y golpe grave, J-cuts de ambiente) · sonido por capas (selva: lluvia + insectos + pájaros + río; avión: hélice; tormenta).

**Mostrar, no decir:** caramelos y sandalia en insertos, gafas tachadas en el inventario, árboles → brócoli, asiento girando como
una sámara (con la semilla al lado), gusanitos que huyen (nada gore). Reacciones: `erizada`, `mandibula`*, `mareo`*, `ojos_estrella`,
`vapor` (* propios). Gags propios de pieza: el avión me deja · asiento-semilla · selva de brócoli · gusanos en desbandada.

| # | Marca · inicio (dura) | Frase | Tamaño | Ángulo | Movimiento | Primer término / medio / fondo | Luz y paleta | Sonido | Transición | Gag · vestuario · grafismo |
|---|---|---|---|---|---|---|---|---|---|---|
""" + "\n".join(filas) + """

## Piezas nuevas (reutilizables, con sonido)
`asiento_avion` (fila con cinturón; sigue a una mascota o cae del techo) · `avion_lansa` (hélices, genérico sin logotipos; `rayo`,
`parte`) · `semilla_arce` · `asiento_giro` (vista cenital) · `copas_brocoli` (morph) · `inventario` · `caramelos` · `sandalia` ·
`gusanos` · `bidon` · `agua_frente` (vadear/nadar) · `cartel_ruta` · mundos `selva_amazonica` (agua: arroyo → riachuelo → río;
`campamento`: cabaña sobre pilotes + canoa) y `cielo_tormenta`. Sonidos en `herramientas/sonido_cine.py`.
"""
(RAIZ / "episodios/short-18-koepcke/planificacion.md").write_text(md)
print("ok", len(TOMAS), "tomas", tot / 30, "s", dict(tams))
