"""Mapa estilo grabado sepia a partir de un extracto .osm (API oficial de OpenStreetMap).

Uso: python mapa_grabado.py osm.xml SALIDA_DIR --sur S --oeste O --norte N --este E \
        --semilla-agua LAT,LON [--ppm 3.4] [--marcar "Nombre de parque"]

Genera en SALIDA_DIR:
  mapa_base.png     papel + agua rayada + parques + calles + edificios
  mapa_meta.json    bbox, tamaño, px/metro y coordenadas en píxeles de lo marcado
Proyección: equirectangular local (x escalado por cos(lat)); exacta de sobra para ~1 km.
Datos © OpenStreetMap contributors (ODbL) — citarlo en la descripción del vídeo.
"""

import argparse
import json
import math
import xml.etree.ElementTree as ET
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

PAPEL = (243, 230, 200)
TINTA = (64, 44, 28)
TINTA_SUAVE = (120, 92, 62)
EDIFICIO = (226, 207, 170)
PARQUE = (222, 214, 172)
CALLE = (250, 241, 220)

ANCHO_CALLE = {  # metros aproximados de calzada dibujada
    "motorway": 14, "trunk": 13, "primary": 12, "secondary": 10, "tertiary": 9,
    "unclassified": 7, "residential": 7, "living_street": 6, "service": 4,
    "pedestrian": 5, "motorway_link": 8, "primary_link": 8, "secondary_link": 7,
}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("osm")
    ap.add_argument("salida")
    for k in ("sur", "oeste", "norte", "este"):
        ap.add_argument(f"--{k}", type=float, required=True)
    ap.add_argument("--semilla-agua", required=True)
    ap.add_argument("--ppm", type=float, default=3.4, help="píxeles por metro")
    ap.add_argument("--marcar", action="append", default=[])
    a = ap.parse_args()

    lat0 = (a.sur + a.norte) / 2
    m_lat = 111_320.0
    m_lon = 111_320.0 * math.cos(math.radians(lat0))
    W = int((a.este - a.oeste) * m_lon * a.ppm)
    H = int((a.norte - a.sur) * m_lat * a.ppm)

    def px(lat: float, lon: float) -> tuple[float, float]:
        return ((lon - a.oeste) * m_lon * a.ppm, (a.norte - lat) * m_lat * a.ppm)

    raiz = ET.parse(a.osm).getroot()
    nodos = {n.get("id"): (float(n.get("lat")), float(n.get("lon"))) for n in raiz.iter("node")}
    vias = []
    for w in raiz.iter("way"):
        tags = {t.get("k"): t.get("v") for t in w.iter("tag")}
        pts = [px(*nodos[nd.get("ref")]) for nd in w.iter("nd") if nd.get("ref") in nodos]
        if len(pts) >= 2:
            vias.append((tags, pts, w.get("id")))

    # --- agua: costa dibujada como barrera + relleno desde una semilla en el puerto
    barrera = Image.new("L", (W, H), 0)
    db = ImageDraw.Draw(barrera)
    for tags, pts, _ in vias:
        if tags.get("natural") == "coastline" or tags.get("man_made") in ("pier", "breakwater"):
            db.line(pts, fill=255, width=4)
        if tags.get("man_made") == "pier" and pts[0] == pts[-1]:
            db.polygon(pts, fill=255)
    lat_s, lon_s = map(float, a.semilla_agua.split(","))
    sx, sy = map(int, px(lat_s, lon_s))
    relleno = barrera.convert("RGB")
    ImageDraw.floodfill(relleno, (sx, sy), (0, 0, 255), thresh=10)
    agua = Image.eval(ImageChops.difference(relleno.split()[2], barrera), lambda v: 255 if v > 128 else 0)
    agua = agua.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))

    # --- lienzo
    img = Image.new("RGB", (W, H), PAPEL)
    d = ImageDraw.Draw(img)
    rayas = Image.new("RGB", (W, H), PAPEL)
    dr = ImageDraw.Draw(rayas)
    for y in range(0, H, 7):  # agua = rayado horizontal fino, como los mapas grabados
        dr.line([(0, y), (W, y)], fill=TINTA_SUAVE, width=2)
    img.paste(rayas, (0, 0), agua)
    borde = agua.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.MaxFilter(3))
    img.paste(Image.new("RGB", (W, H), TINTA), (0, 0), borde)

    for tags, pts, _ in vias:  # parques
        if tags.get("leisure") in ("park", "garden", "playground", "pitch") and pts[0] == pts[-1]:
            d.polygon(pts, fill=PARQUE, outline=TINTA_SUAVE)
    for tags, pts, _ in vias:  # calles: contorno de tinta + relleno de papel
        hw = tags.get("highway")
        if hw in ANCHO_CALLE and tags.get("tunnel") != "yes":
            w = int(ANCHO_CALLE[hw] * a.ppm)
            d.line(pts, fill=TINTA, width=w + 4, joint="curve")
    for tags, pts, _ in vias:
        hw = tags.get("highway")
        if hw in ANCHO_CALLE and tags.get("tunnel") != "yes":
            d.line(pts, fill=CALLE, width=int(ANCHO_CALLE[hw] * a.ppm), joint="curve")
    for tags, pts, _ in vias:  # edificios con sombreado diagonal
        if "building" in tags and pts[0] == pts[-1]:
            d.polygon(pts, fill=EDIFICIO, outline=TINTA)
    sombreado = Image.new("RGB", (W, H), EDIFICIO)
    ds = ImageDraw.Draw(sombreado)
    for k in range(-H, W, 9):
        ds.line([(k, 0), (k + H, H)], fill=TINTA_SUAVE, width=1)
    mascara_edif = Image.new("L", (W, H), 0)
    dm = ImageDraw.Draw(mascara_edif)
    for tags, pts, _ in vias:
        if "building" in tags and pts[0] == pts[-1]:
            dm.polygon(pts, fill=150)
    img.paste(sombreado, (0, 0), mascara_edif.filter(ImageFilter.MinFilter(5)))

    # --- marcas solicitadas (centroides) para animar encima en Remotion
    marcas = {}
    for nombre in a.marcar:
        for tags, pts, _ in vias:
            if tags.get("name") == nombre and pts[0] == pts[-1]:
                xs, ys = zip(*pts)
                marcas[nombre] = {"x": sum(xs) / len(xs), "y": sum(ys) / len(ys),
                                  "poligono": [[round(x, 1), round(y, 1)] for x, y in pts]}
                break
    calles = {}
    for tags, pts, _ in vias:
        n = tags.get("name")
        if n in ("Commercial Street",) and tags.get("highway"):
            calles.setdefault(n, []).append([[round(x, 1), round(y, 1)] for x, y in pts])

    sal = Path(a.salida)
    sal.mkdir(parents=True, exist_ok=True)
    img.save(sal / "mapa_base.png", optimize=True)
    meta = {"ancho": W, "alto": H, "ppm": a.ppm, "bbox": [a.sur, a.oeste, a.norte, a.este],
            "marcas": marcas, "calles": calles,
            "atribucion": "© OpenStreetMap contributors (ODbL)"}
    (sal / "mapa_meta.json").write_text(json.dumps(meta, ensure_ascii=False), encoding="utf-8")
    print("ok", W, "x", H, "marcas:", list(marcas), "calles:", {k: len(v) for k, v in calles.items()})


if __name__ == "__main__":
    main()
