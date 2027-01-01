"""¿Qué tema rompe más en canales PEQUEÑOS? Compara varias búsquedas de Shorts en español (solo lee).

Por cada tema: Shorts publicados desde --desde, por relevancia, de canales con menos de --max suscriptores; mediana, cuántos pasan de 5.000 vistas y
los mayores. Solo cuenta los títulos que llevan alguna de las palabras clave, para que no se cuelen vídeos de otra cosa.
Cada tema gasta unas 102 de las 10.000 unidades diarias.

Uso, desde la raíz: python animacion/herramientas/comparar_temas.py --desde 2026-09-15 "pueblo vive en un solo edificio Alaska Whittier|whittier,edificio,alaska"
"""
import argparse, statistics as st, sys, unicodedata
sys.path.insert(0, "src")
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from googleapiclient.discovery import build
from yt_auto.config import get_settings
from yt_auto.publishing.uploader import credenciales


def plano(t: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", t.lower()) if unicodedata.category(c) != "Mn")


def tema(arg: str, cred: object, desde: str, maximo: int, idioma: str) -> str:
    q, _, claves = arg.partition("|")
    ks = [plano(k.strip()) for k in claves.split(",") if k.strip()]
    yt = build("youtube", "v3", credentials=cred, cache_discovery=False)  # uno por hilo: httplib2 no se comparte
    r = yt.search().list(part="snippet", q=q, type="video", videoDuration="short", relevanceLanguage=idioma, maxResults=50,
                         publishedAfter=f"{desde}T00:00:00Z").execute()["items"]
    ids = [x["id"]["videoId"] for x in r]
    if not ids:
        return f"== {q}: sin resultados"
    v = yt.videos().list(part="snippet,statistics,contentDetails", id=",".join(ids)).execute()["items"]
    c = {x["id"]: x["statistics"] for x in yt.channels().list(part="statistics", id=",".join({x["snippet"]["channelId"] for x in v}), maxResults=50).execute()["items"]}
    f = []
    for x in v:
        t = plano(x["snippet"]["title"] + " " + x["snippet"].get("description", "")[:300])
        if ks and not any(k in t for k in ks):
            continue
        s = int(c.get(x["snippet"]["channelId"], {}).get("subscriberCount", 0))
        f.append((int(x["statistics"].get("viewCount", 0)), s, int(x["statistics"].get("likeCount", 0)), int(x["statistics"].get("commentCount", 0)),
                  x["contentDetails"]["duration"][2:], x["snippet"]["publishedAt"][:10], x["snippet"]["title"][:70]))
    p = [w for w in f if w[1] < maximo]
    o = [f"== {q}: {len(f)} del tema, {len(p)} de canales pequeños"]
    if p:
        n = [w[0] for w in p]; tot = max(1, sum(n))
        o[0] += f" | mediana {int(st.median(n))} | >5k: {sum(a > 5000 for a in n)} ({100 * sum(a > 5000 for a in n) // len(n)} %) | me gusta {100 * sum(w[2] for w in p) / tot:.1f} % | comentarios/1.000 {1000 * sum(w[3] for w in p) / tot:.1f}"
    return "\n".join(o + ["   {0:>9,} v  {1:>9,} subs  {4:>6} {5}  {6}".format(*w) for w in sorted(f, reverse=True)[:6]])


def main() -> None:
    a = argparse.ArgumentParser(); a.add_argument("temas", nargs="+"); a.add_argument("--desde", required=True)
    a.add_argument("--max", type=int, default=10000); a.add_argument("--idioma", default="es"); n = a.parse_args()
    s = get_settings(); cred = credenciales(Path(s.youtube_client_secrets_file).resolve(), Path(s.youtube_token_file).resolve())
    with ThreadPoolExecutor(4) as e:
        for r in e.map(lambda t: tema(t, cred, n.desde, n.max, n.idioma), n.temas):
            print(r, flush=True)


if __name__ == "__main__":
    main()
