"""¿Cómo les va a los canales NUEVOS que hacen algo parecido a lo nuestro, sin elegir solo a los que triunfan? (solo lee)

Busca Shorts recientes POR FECHA (no por vistas), se queda con los canales creados desde --desde y mira sus últimos 50 vídeos: mediana del canal,
cuántos vídeos pasan de 5.000 vistas y reparto por tipo de título (supervivencia / ingenio o conflicto) y por duración.
Cada búsqueda gasta 100 de las 10.000 unidades diarias; el resto, casi nada. El tipo se decide por palabras del título: es una aproximación.

Uso, desde la raíz del repo: python animacion/herramientas/radar_temas.py --desde 2026-10-01 "historia real animada shorts" "historias reales increíbles animación"
"""
import argparse, datetime as D, re, statistics as st, sys
sys.path.insert(0, "src")
from pathlib import Path
from googleapiclient.discovery import build
from yt_auto.config import get_settings
from yt_auto.publishing.uploader import credenciales

NUESTRO = "UCL5598Kg1yVfNBPoufQJrPQ"
SUPERV = re.compile(r"sobreviv|cay[oó] |atrapad|perdid[oa]|n[aá]ufrag|hundi|ahog|avalancha|días sol|en el mar|fondo del|sin paraca|rescat|aguant[oó]|salv[oó]|Titanic|muri[oó]|accidente", re.I)
INGENIO = re.compile(r"constru|invent|vend[ií]|vendió|rompi|le puso|pint[oó]|truco|trampa|enga|burl|cambi[oó]|compr[oó]|estafa|rob[oó]|ladr|dinero|gratis|tap[oó]|cav[aoó]|sold[oó]|puso|apag[oó]|quem[oó]|regla|castig|ingenier|solo con|con un[ao]? ", re.I)


def segundos(iso: str) -> int:
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso or "")
    return int(m[1] or 0) * 3600 + int(m[2] or 0) * 60 + int(m[3] or 0) if m else 0


def tipo(titulo: str) -> str:
    s, i = bool(SUPERV.search(titulo)), bool(INGENIO.search(titulo))
    return "supervivencia" if s and not i else "ingenio/conflicto" if i and not s else "mezcla" if s else "otro"


def resumen(x: list) -> str:
    v = [w[0] for w in x]
    return f"{len(v):4d} vídeos de {len({w[3] for w in x}):2d} canales | mediana {int(st.median(v)):6d} | >5k {100 * sum(n > 5000 for n in v) / len(v):3.0f}%" if v else "   0 vídeos"


def main() -> None:
    p = argparse.ArgumentParser(); p.add_argument("busquedas", nargs="+"); p.add_argument("--desde", required=True); a = p.parse_args()
    s = get_settings(); c = credenciales(Path(s.youtube_client_secrets_file).resolve(), Path(s.youtube_token_file).resolve())
    yt = build("youtube", "v3", credentials=c, cache_discovery=False)
    hoy = D.datetime.now(D.timezone.utc); f = lambda d: d.strftime("%Y-%m-%dT00:00:00Z")
    ids = set()
    for q in a.busquedas:  # de hace 10 días a ayer: lo de hoy aún no ha terminado su prueba
        r = yt.search().list(part="snippet", q=q, type="video", videoDuration="short", order="date", maxResults=50, relevanceLanguage="es",
                             publishedAfter=f(hoy - D.timedelta(days=10)), publishedBefore=f(hoy - D.timedelta(days=1))).execute()["items"]
        ids |= {x["snippet"]["channelId"] for x in r}
    ids.discard(NUESTRO); ids = sorted(ids); todo, filas = [], []
    for i in range(0, len(ids), 50):
        for ch in yt.channels().list(part="snippet,statistics,contentDetails", id=",".join(ids[i:i + 50])).execute()["items"]:
            if ch["snippet"]["publishedAt"] < a.desde: continue
            n = ch["snippet"]["title"].strip()
            pl = yt.playlistItems().list(part="contentDetails", maxResults=50, playlistId=ch["contentDetails"]["relatedPlaylists"]["uploads"]).execute()["items"]
            v = yt.videos().list(part="snippet,statistics,contentDetails", id=",".join(x["contentDetails"]["videoId"] for x in pl)).execute()["items"]
            w = [(int(x["statistics"].get("viewCount", 0)), segundos(x["contentDetails"]["duration"]), x["snippet"]["title"], n) for x in v if x["snippet"]["publishedAt"] < f(hoy - D.timedelta(days=1))]
            if len(w) < 5: continue
            todo += w; m = max(w); filas.append((st.median([z[0] for z in w]), m[0], len(w), n[:28], ch["statistics"].get("subscriberCount"), m[2][:70]))
    if not filas: sys.exit("Ningún canal nuevo con 5 vídeos o más: prueba otras búsquedas o una fecha --desde más antigua.")
    print("mediana | mejor | vídeos | canal | suscriptores | su mejor título")
    for z in sorted(filas, reverse=True): print(*z, sep=" | ")
    print(f"\n{len(filas)} canales | mediana de medianas {st.median([z[0] for z in filas]):.0f} | con algún vídeo >5k: {sum(z[1] > 5000 for z in filas)}")
    for k in ("supervivencia", "ingenio/conflicto", "mezcla", "otro"): print(f"  {k:18s}", resumen([w for w in todo if tipo(w[2]) == k]))
    for d, h in ((20, 45), (45, 60), (60, 100), (100, 181)): print(f"  {d:3d}-{h:3d} s         ", resumen([w for w in todo if d < w[1] <= h]))


if __name__ == "__main__":
    main()
