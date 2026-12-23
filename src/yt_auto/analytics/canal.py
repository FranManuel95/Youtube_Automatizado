"""Estadísticas del propio canal vía YouTube Analytics API v2 (solo lectura, OAuth).

Funciones puras (`filas`, `punto_retencion`, `informe`) + funciones de red (`consultar_*`)
que reciben las credenciales OAuth de `publishing.uploader.credenciales` (scopes
`yt-analytics.readonly` y `youtube.readonly`).
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Any

METRICAS = (
    "views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,"
    "likes,comments,shares,subscribersGained"
)


@dataclass
class VideoStats:
    video_id: str
    titulo: str = ""
    publicado: str = ""
    duracion_s: float = 0.0
    vistas: int = 0
    minutos: float = 0.0
    media_s: float = 0.0
    pct_visto: float = 0.0
    likes: int = 0
    comentarios: int = 0
    compartidos: int = 0
    subs: int = 0
    retencion: list[tuple[float, float]] = field(default_factory=list)  # (ratio, % que sigue)
    trafico: dict[str, int] = field(default_factory=dict)


def filas(respuesta: dict[str, Any]) -> list[dict[str, Any]]:
    """Convierte la respuesta `reports.query` (columnHeaders + rows) en una lista de dicts."""
    cabeceras = [c["name"] for c in respuesta.get("columnHeaders", [])]
    return [dict(zip(cabeceras, r, strict=False)) for r in respuesta.get("rows", []) or []]


def duracion_iso(iso: str) -> float:
    """PT1M2S -> 62.0."""
    m = re.fullmatch(r"P(?:\d+D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso or "")
    if not m:
        return 0.0
    h, mi, s = (int(x) if x else 0 for x in m.groups())
    return float(h * 3600 + mi * 60 + s)


def punto_retencion(curva: list[tuple[float, float]], ratio: float) -> float | None:
    """% de audiencia que sigue viendo en `ratio` (0-1) del vídeo, interpolando la curva."""
    if not curva:
        return None
    curva = sorted(curva)
    if ratio <= curva[0][0]:
        return curva[0][1]
    for (r0, v0), (r1, v1) in zip(curva, curva[1:], strict=False):
        if r0 <= ratio <= r1:
            return v0 + (v1 - v0) * (ratio - r0) / (r1 - r0 or 1)
    return curva[-1][1]


def puntos_curva(curva: list[tuple[float, float]], duracion_s: float) -> str:
    """La curva en texto: % de audiencia en los segundos que deciden un Short."""
    segundos = [*range(1, 11), 12, 15, 20, 25, 30, 35, 40, 45, 50, 55]
    puntos = []
    for s in segundos:
        v = punto_retencion(curva, s / duracion_s) if 0 < s < duracion_s else None
        if v is not None:
            puntos.append(f"{s}s:{100 * v:.0f}")
    return " ".join(puntos)


def curva_csv(curva: list[tuple[float, float]]) -> str:
    """CSV «posición %, audiencia %», el formato que lee `retencion_episodio.py`."""
    filas_csv = [f"{100 * r:.2f},{100 * v:.2f}" for r, v in sorted(curva)]
    return "\n".join(["posicion,audiencia", *filas_csv]) + "\n"


def informe(videos: list[VideoStats], desde: str, hasta: str) -> str:
    """Informe en Markdown, ordenado por vistas, con retención a los 3 s, 50 % y final."""
    total_v = sum(v.vistas for v in videos)
    total_s = sum(v.subs for v in videos)
    lineas = [
        f"# Estadísticas del canal ({desde} → {hasta})",
        "",
        f"Total: **{total_v} vistas**, **{total_s} suscriptores ganados**.",
        "",
        "| Vídeo | Vistas | % visto | Media | Sigue a 3 s | Sigue al 50 % | Llega al final "
        "| Subs | Likes |",
        "|---|---:|---:|---:|---:|---:|---:|---:|---:|",
    ]
    for v in sorted(videos, key=lambda x: -x.vistas):
        r3 = punto_retencion(v.retencion, 3 / v.duracion_s) if v.duracion_s else None
        r50 = punto_retencion(v.retencion, 0.5)
        r100 = punto_retencion(v.retencion, 0.99)

        def pct(x: float | None) -> str:
            return "—" if x is None else f"{x * 100:.0f} %"

        lineas.append(
            f"| {v.titulo[:48]} | {v.vistas} | {v.pct_visto:.0f} % | {v.media_s:.0f} s "
            f"| {pct(r3)} | {pct(r50)} | {pct(r100)} | {v.subs} | {v.likes} |"
        )
    trafico: dict[str, int] = {}
    for v in videos:
        for k, n in v.trafico.items():
            trafico[k] = trafico.get(k, 0) + n
    if trafico:
        lineas += ["", "## De dónde vienen las vistas", ""]
        for k, n in sorted(trafico.items(), key=lambda x: -x[1]):
            lineas.append(f"- {k}: {n} ({n / max(total_v, 1) * 100:.0f} %)")
    lineas += [
        "",
        "Notas: «% visto» > 100 % es normal en Shorts (repeticiones). «Sigue a 3 s» es la mejor",
        "aproximación pública a «se quedaron viendo / deslizaron», que la API no expone.",
    ]
    return "\n".join(lineas) + "\n"


# --------------------------- red (no se testea) ---------------------------


def consultar(  # pragma: no cover - red
    creds: Any, desde: str, hasta: str, retencion: bool = True
) -> list[VideoStats]:
    from googleapiclient.discovery import build  # type: ignore[import-untyped]

    ya = build("youtubeAnalytics", "v2", credentials=creds, cache_discovery=False)
    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)

    resp = (
        ya.reports()
        .query(
            ids="channel==MINE",
            startDate=desde,
            endDate=hasta,
            metrics=METRICAS,
            dimensions="video",
            sort="-views",
            maxResults=50,
        )
        .execute()
    )
    videos: list[VideoStats] = []
    for f in filas(resp):
        videos.append(
            VideoStats(
                video_id=f["video"],
                vistas=int(f["views"]),
                minutos=float(f["estimatedMinutesWatched"]),
                media_s=float(f["averageViewDuration"]),
                pct_visto=float(f["averageViewPercentage"]),
                likes=int(f["likes"]),
                comentarios=int(f["comments"]),
                compartidos=int(f["shares"]),
                subs=int(f["subscribersGained"]),
            )
        )
    if not videos:
        return videos

    info = (
        yt.videos()
        .list(part="snippet,contentDetails", id=",".join(v.video_id for v in videos))
        .execute()
    )
    por_id = {i["id"]: i for i in info.get("items", [])}
    for v in videos:
        i = por_id.get(v.video_id, {})
        v.titulo = i.get("snippet", {}).get("title", v.video_id)
        v.publicado = i.get("snippet", {}).get("publishedAt", "")[:10]
        v.duracion_s = duracion_iso(i.get("contentDetails", {}).get("duration", ""))

    for v in videos:
        filtro = f"video=={v.video_id}"
        if retencion:
            r = (
                ya.reports()
                .query(
                    ids="channel==MINE",
                    startDate=desde,
                    endDate=hasta,
                    metrics="audienceWatchRatio",
                    dimensions="elapsedVideoTimeRatio",
                    filters=filtro,
                )
                .execute()
            )
            v.retencion = [
                (float(f["elapsedVideoTimeRatio"]), float(f["audienceWatchRatio"]))
                for f in filas(r)
            ]
        t = (
            ya.reports()
            .query(
                ids="channel==MINE",
                startDate=desde,
                endDate=hasta,
                metrics="views",
                dimensions="insightTrafficSourceType",
                filters=filtro,
            )
            .execute()
        )
        v.trafico = {f["insightTrafficSourceType"]: int(f["views"]) for f in filas(t)}
    return videos


def consultar_curva(  # pragma: no cover - red
    creds: Any, video_id: str, desde: str, hasta: str
) -> tuple[VideoStats, int]:
    """Datos y curva de un vídeo. El 2.º valor son las vistas con interacción (no deslizaron)."""
    from googleapiclient.discovery import build  # type: ignore[import-untyped]

    ya = build("youtubeAnalytics", "v2", credentials=creds, cache_discovery=False)
    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    comun = {
        "ids": "channel==MINE",
        "startDate": desde,
        "endDate": hasta,
        "filters": f"video=={video_id}",
    }
    i = yt.videos().list(part="snippet,contentDetails", id=video_id).execute()["items"][0]
    v = VideoStats(
        video_id,
        titulo=i["snippet"]["title"],
        publicado=i["snippet"]["publishedAt"][:10],
        duracion_s=duracion_iso(i["contentDetails"]["duration"]),
    )
    met = "views,engagedViews,averageViewDuration,averageViewPercentage,likes,subscribersGained"
    m = filas(ya.reports().query(**comun, metrics=met).execute())
    if not m or not int(m[0]["views"]):
        return v, 0
    v.vistas, v.likes, v.subs = (int(m[0][k]) for k in ("views", "likes", "subscribersGained"))
    v.media_s = float(m[0]["averageViewDuration"])
    v.pct_visto = float(m[0]["averageViewPercentage"])
    r = ya.reports().query(
        **comun, metrics="audienceWatchRatio", dimensions="elapsedVideoTimeRatio"
    )
    v.retencion = [
        (float(f["elapsedVideoTimeRatio"]), float(f["audienceWatchRatio"]))
        for f in filas(r.execute())
    ]
    return v, int(m[0]["engagedViews"])


def contadores_texto(items: list[dict[str, Any]]) -> str:
    """Tabla con los contadores en vivo (Data API: vistas, likes, comentarios, estado)."""
    lineas = [
        "## Contadores en vivo (al minuto)",
        "",
        "| Vídeo | Estado | Vistas | Likes | Comentarios | Publicado |",
        "|---|---|---:|---:|---:|---|",
    ]
    for x in sorted(items, key=lambda i: -int(i["statistics"].get("viewCount", 0))):
        st = x["statistics"]
        lineas.append(
            f"| {x['snippet']['title'][:48]} | {x['status']['privacyStatus']} "
            f"| {st.get('viewCount', 0)} | {st.get('likeCount', 0)} "
            f"| {st.get('commentCount', 0)} | {x['snippet']['publishedAt'][:10]} |"
        )
    return "\n".join(lineas) + "\n"


def consultar_contadores(creds: Any) -> list[dict[str, Any]]:  # pragma: no cover - red
    from googleapiclient.discovery import build  # type: ignore[import-untyped]

    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    ch = yt.channels().list(part="contentDetails", mine=True).execute()["items"][0]
    up = ch["contentDetails"]["relatedPlaylists"]["uploads"]
    it = yt.playlistItems().list(part="contentDetails", playlistId=up, maxResults=50).execute()
    ids = ",".join(i["contentDetails"]["videoId"] for i in it.get("items", []))
    if not ids:
        return []
    res = yt.videos().list(part="snippet,statistics,status", id=ids).execute()
    return list(res.get("items", []))
