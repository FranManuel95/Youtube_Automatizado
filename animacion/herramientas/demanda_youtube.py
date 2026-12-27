"""¿Está muy contada esta historia? Busca Shorts y enseña vistas, duración y fecha (solo lee; cada búsqueda gasta 100 de las 10.000 unidades diarias).

Uso, desde la raíz del repo: python animacion/herramientas/demanda_youtube.py "globo casero Alemania Oriental 1979|es" "East Germany balloon escape|en"
"""
import sys; sys.path.insert(0,'src')
from pathlib import Path
from googleapiclient.discovery import build
from yt_auto.config import get_settings
from yt_auto.publishing.uploader import credenciales
s=get_settings(); c=credenciales(Path(s.youtube_client_secrets_file).resolve(),Path(s.youtube_token_file).resolve())
yt=build("youtube","v3",credentials=c,cache_discovery=False)
for q,l in [tuple(a.split("|")) for a in sys.argv[1:]]:
    r=yt.search().list(part="snippet",q=q,type="video",videoDuration="short",relevanceLanguage=l,maxResults=10).execute()["items"]
    v=yt.videos().list(part="snippet,statistics,contentDetails",id=",".join(x["id"]["videoId"] for x in r)).execute()["items"]
    print("==",q)
    for x in sorted(v,key=lambda x:-int(x["statistics"].get("viewCount",0))): print("  ",x["statistics"].get("viewCount"),x["contentDetails"]["duration"],x["snippet"]["publishedAt"][:10],x["snippet"]["title"][:78])
