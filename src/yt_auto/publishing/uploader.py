"""Subida a YouTube por API (OAuth de escritorio) — SIEMPRE en privado.

Se ejecuta en el PC del usuario: la primera vez abre el navegador para autorizar la cuenta
del canal y guarda `token.json` (fuera de git). Publicar (pasar a público) lo hace el usuario
en YouTube Studio tras revisar el vídeo: así se mantiene el paso humano (CLAUDE.md, regla 1).

Partes puras: `leer_publicacion`, `cuerpo_video`. Side effects: `credenciales`, `subir`.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

# Subir vídeos, leer la lista y las estadísticas del canal y, con youtube.force-ssl (pedido por el
# usuario el 17-dic), comentar como el canal; luego pidió acceso completo. Fijar: solo en Studio.
SCOPES = [
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube.force-ssl",
    "https://www.googleapis.com/auth/youtube",  # gestión completa (listas, metadatos, borrar…)
    "https://www.googleapis.com/auth/yt-analytics-monetary.readonly",  # ingresos (YPP)
    "https://www.googleapis.com/auth/youtube.readonly",
    "https://www.googleapis.com/auth/yt-analytics.readonly",
]
CATEGORIA_EDUCACION = "27"
MAX_TITULO = 100
MAX_ETIQUETAS_CHARS = 450  # YouTube admite 500; margen por comillas/comas


@dataclass
class Metadatos:
    titulo: str
    descripcion: str
    etiquetas: list[str] = field(default_factory=list)


def leer_publicacion(texto: str) -> Metadatos:
    """Extrae título (#1 del A/B), descripción (bloque ``` de «Descripción») y hashtags."""
    titulo = ""
    for linea in texto.splitlines():
        celdas = [c.strip() for c in linea.strip().strip("|").split("|")]
        if len(celdas) >= 3 and celdas[0] == "1":
            titulo = celdas[2]
            break
    descripcion = ""
    patron = r"^##\s*\d*\.?\s*Descripci[oó]n.*?```[a-z]*\n(.*?)```"
    sec = re.search(patron, texto, re.S | re.M | re.I)
    if sec:
        descripcion = sec.group(1).strip()
    etiquetas = [h.lstrip("#") for h in re.findall(r"#\w+", descripcion)]
    if not titulo or not descripcion:
        raise ValueError("publicacion.md sin título #1 en la tabla o sin bloque de descripción")
    return Metadatos(titulo=titulo, descripcion=descripcion, etiquetas=etiquetas)


def recortar_etiquetas(etiquetas: list[str]) -> list[str]:
    salida: list[str] = []
    total = 0
    for e in dict.fromkeys(t.strip() for t in etiquetas if t.strip()):
        if total + len(e) + 1 > MAX_ETIQUETAS_CHARS:
            break
        salida.append(e)
        total += len(e) + 1
    return salida


def cuerpo_video(meta: Metadatos, idioma: str = "es") -> dict[str, Any]:
    """Cuerpo de `videos.insert`: privado, no para niños, contenido sintético declarado."""
    if len(meta.titulo) > MAX_TITULO:
        raise ValueError(f"Título de {len(meta.titulo)} caracteres (máx. {MAX_TITULO})")
    return {
        "snippet": {
            "title": meta.titulo,
            "description": meta.descripcion,
            "tags": recortar_etiquetas(meta.etiquetas),
            "categoryId": CATEGORIA_EDUCACION,
            "defaultLanguage": idioma,
            "defaultAudioLanguage": idioma,
        },
        "status": {
            "privacyStatus": "private",
            "selfDeclaredMadeForKids": False,
            "containsSyntheticMedia": True,
        },
    }


def _token_con_permisos_previos(token: Path) -> Any:  # pragma: no cover - red
    """Si se añadieron permisos a SCOPES y el usuario aún no ha re-autorizado, usa los que ya
    concedió (basta con youtube.upload para subir y poner portada) y avisa de re-autorizar."""
    import json
    import sys

    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials

    concedidos = json.loads(token.read_text(encoding="utf-8")).get("scopes") or []
    if "https://www.googleapis.com/auth/youtube.upload" not in concedidos:
        return None
    creds = Credentials.from_authorized_user_file(str(token))
    try:
        creds.refresh(Request())
    except Exception:
        return None
    token.write_text(creds.to_json(), encoding="utf-8")
    print("Aviso: uso el token con los permisos de antes; para el acceso completo, "
          "`yt-auto publish autorizar`.", file=sys.stderr)
    return creds


def credenciales(client_secret: Path, token: Path) -> Any:  # pragma: no cover - requiere navegador
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from google_auth_oauthlib.flow import InstalledAppFlow  # type: ignore[import-untyped]

    creds = None
    if token.exists():
        creds = Credentials.from_authorized_user_file(str(token), SCOPES)
    if creds and creds.expired and creds.refresh_token:
        try:
            creds.refresh(Request())
        except Exception:  # token caducado (app en pruebas: 7 días) o sin los permisos nuevos
            creds = _token_con_permisos_previos(token)
    if not creds or not creds.valid:
        if not client_secret.exists():
            raise FileNotFoundError(
                f"No encuentro {client_secret}. Descárgalo de Google Cloud (ID de cliente OAuth, "
                "app de escritorio) y déjalo en la carpeta del proyecto."
            )
        flow = InstalledAppFlow.from_client_secrets_file(str(client_secret), SCOPES)
        creds = flow.run_local_server(port=0, prompt="consent")
        token.write_text(creds.to_json(), encoding="utf-8")
    return creds


def subir(video: Path, cuerpo: dict[str, Any], creds: Any) -> str:  # pragma: no cover - red
    """Subida reanudable en trozos de 8 MB. Devuelve el ID del vídeo."""
    from googleapiclient.discovery import build  # type: ignore[import-untyped]
    from googleapiclient.http import MediaFileUpload  # type: ignore[import-untyped]

    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    media = MediaFileUpload(
        str(video), mimetype="video/mp4", chunksize=8 * 1024 * 1024, resumable=True
    )
    req = yt.videos().insert(part="snippet,status", body=cuerpo, media_body=media)
    resp = None
    while resp is None:
        estado, resp = req.next_chunk()
        if estado:
            print(f"  subido {int(estado.progress() * 100)} %")
    return str(resp["id"])


def poner_portada(video_id: str, imagen: Path, creds: Any) -> None:  # pragma: no cover - red
    """Sube la portada (JPG/PNG ≤ 2 MB) con `thumbnails.set`; vale el permiso youtube.upload."""
    from googleapiclient.discovery import build  # type: ignore[import-untyped]
    from googleapiclient.http import MediaFileUpload  # type: ignore[import-untyped]

    if imagen.stat().st_size > 2 * 1024 * 1024:
        raise ValueError(f"{imagen.name} pesa más de 2 MB (límite de YouTube): pásala a JPG")
    tipo = "image/png" if imagen.suffix.lower() == ".png" else "image/jpeg"
    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    media = MediaFileUpload(str(imagen), mimetype=tipo)
    yt.thumbnails().set(videoId=video_id, media_body=media).execute()


def resumen_estado(item: dict[str, Any]) -> str:
    """Una línea con lo que hay que mirar tras publicar (elemento de `videos.list`)."""
    st, n = item["status"], item.get("statistics", {})
    estado = {"public": "PÚBLICO", "private": "PRIVADO", "unlisted": "OCULTO"}.get(
        st["privacyStatus"], st["privacyStatus"]
    )
    return (
        f"{estado} · {st.get('uploadStatus', '?')} · «{item['snippet']['title']}» · "
        f"{n.get('viewCount', 0)} vistas · {n.get('likeCount', 0)} me gusta · "
        f"{n.get('commentCount', 0)} comentarios · desde {item['snippet']['publishedAt']}"
    )


def estado_video(video_id: str, creds: Any) -> dict[str, Any]:  # pragma: no cover - red
    """Elemento de `videos.list` (snippet, status, statistics) de un vídeo del canal."""
    from googleapiclient.discovery import build  # type: ignore[import-untyped]

    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    items = yt.videos().list(part="snippet,status,statistics", id=video_id).execute()["items"]
    if not items:
        raise ValueError(f"No existe el vídeo {video_id} (o este canal no puede verlo)")
    return dict(items[0])


def comentar(video_id: str, texto: str, creds: Any) -> str:  # pragma: no cover - red
    """Publica un comentario de primer nivel como el canal autorizado. Devuelve su ID."""
    from googleapiclient.discovery import build  # type: ignore[import-untyped]

    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    cuerpo = {"snippet": {"videoId": video_id,
                          "topLevelComment": {"snippet": {"textOriginal": texto}}}}
    resp = yt.commentThreads().insert(part="snippet", body=cuerpo).execute()
    return str(resp["id"])


def autorizar_sin_navegador(
    client_secret: Path, token: Path, estado: Path, respuesta: str | None = None
) -> str:  # pragma: no cover - red
    """OAuth en dos pasos para entornos sin navegador (sesión en la nube).

    1.º sin `respuesta`: devuelve el enlace que el usuario abre en SU navegador (guarda el
       verificador PKCE en `estado`). 2.º con `respuesta` = la dirección `http://localhost/?code=…`
       a la que Google le redirige: canjea el código y guarda `token`.
    """
    import json

    from google_auth_oauthlib.flow import Flow  # type: ignore[import-untyped]

    flow = Flow.from_client_secrets_file(
        str(client_secret), SCOPES, redirect_uri="http://localhost"
    )
    if respuesta is None:
        url, st = flow.authorization_url(access_type="offline", prompt="consent")
        estado.write_text(json.dumps({"state": st, "verifier": flow.code_verifier}), "utf-8")
        return str(url)
    datos = json.loads(estado.read_text("utf-8"))
    flow = Flow.from_client_secrets_file(
        str(client_secret), SCOPES, redirect_uri="http://localhost", state=datos["state"]
    )
    flow.code_verifier = datos["verifier"]
    import os

    os.environ.setdefault("OAUTHLIB_INSECURE_TRANSPORT", "1")  # redirect http://localhost
    flow.fetch_token(authorization_response=respuesta.strip())
    token.write_text(flow.credentials.to_json(), encoding="utf-8")
    estado.unlink(missing_ok=True)
    return str(token)
