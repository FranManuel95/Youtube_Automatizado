"""Tests de la radiografía de canal (sin red: httpx.MockTransport)."""

from __future__ import annotations

from datetime import datetime, timedelta

import httpx
import pytest

from yt_auto.competitive import YouTubeDataClient
from yt_auto.competitive.canal import (
    analizar_canal,
    csv_videos,
    formulas_titulo,
    html_canales,
    por_duracion,
    resolver_ref,
    resumen,
    ritmo,
    shorts_y_largos,
    tendencia,
)
from yt_auto.competitive.models import Video, VideoStatistics

HOY = datetime(2026, 12, 16)


def _v(i: int, dias: int, vistas: int, dur: int, titulo: str) -> Video:
    return Video(
        video_id=f"v{i}",
        channel_id="UCx",
        title=titulo,
        published_at=HOY - timedelta(days=dias),
        duration_seconds=dur,
        statistics=VideoStatistics(view_count=vistas, like_count=vistas // 50),
    )


VS = [
    _v(1, 5, 100_000, 40, "¿Qué pasaría si MÉXICO desapareciera? #countryballs"),
    _v(2, 10, 300_000, 45, "¿Qué pasaría si PERÚ desapareciera?"),
    _v(3, 20, 200_000, 50, "¿Qué pasaría si CHILE desapareciera?"),
    _v(4, 40, 50_000, 55, "Si tu bandera tiene ROJO, desaparece"),
    _v(5, 50, 60_000, 58, "Si tu bandera tiene AZUL, desaparece"),
    _v(6, 60, 40_000, 600, "Compilación larga"),
]


def test_resolver_ref() -> None:
    assert resolver_ref("https://www.youtube.com/channel/UCBph5qZUXhFQc52G6DyV5BQ") == (
        "id",
        "UCBph5qZUXhFQc52G6DyV5BQ",
    )
    assert resolver_ref("https://www.youtube.com/@MapaVerso/shorts") == ("handle", "@MapaVerso")
    assert resolver_ref("@algo") == ("handle", "@algo")
    with pytest.raises(ValueError):
        resolver_ref("mapaverso")


def test_metricas() -> None:
    sh, la = shorts_y_largos(VS)
    assert (sh.n, la.n) == (5, 1)
    assert la.mediana == 40_000
    rec, prev = tendencia(VS, hoy=HOY)
    assert rec == 200_000  # 3-30 días: 100k, 300k, 200k
    assert prev == 50_000  # 31-90 días: 50k, 60k, 40k
    assert ritmo(VS, hoy=HOY) == pytest.approx(3 / 30)
    f = formulas_titulo(VS, minimo=2)
    assert [g.etiqueta for g in f] == ["qué pasaría", "si tu"]
    assert f[0].n == 3
    assert {g.etiqueta for g in por_duracion(VS)} == {"30-45 s", "45-60 s", "3-20 min"}


def test_analizar_canal_pagina_y_salidas() -> None:
    peticiones: list[httpx.Request] = []

    def h(req: httpx.Request) -> httpx.Response:
        peticiones.append(req)
        p = dict(req.url.params)
        if req.url.path.endswith("/channels"):
            assert p["forHandle"] == "@Canal"
            return httpx.Response(
                200,
                json={
                    "items": [
                        {
                            "id": "UCx",
                            "snippet": {
                                "title": "Canal <B>",
                                "publishedAt": "2026-10-01T00:00:00Z",
                            },
                            "statistics": {"subscriberCount": "1000", "viewCount": "900000"},
                            "contentDetails": {"relatedPlaylists": {"uploads": "UUx"}},
                        }
                    ]
                },
            )
        if req.url.path.endswith("/playlistItems"):
            pagina = p.get("pageToken")
            ids = ["a", "b"] if not pagina else ["c"]
            body: dict = {"items": [{"contentDetails": {"videoId": i}} for i in ids]}
            if not pagina:
                body["nextPageToken"] = "p2"
            return httpx.Response(200, json=body)
        if req.url.path.endswith("/videos"):
            return httpx.Response(
                200,
                json={
                    "items": [
                        {
                            "id": i,
                            "snippet": {
                                "channelId": "UCx",
                                "title": f"Vídeo <{i}>",
                                "publishedAt": "2026-12-01T00:00:00Z",
                            },
                            "statistics": {"viewCount": "1000"},
                            "contentDetails": {"duration": "PT40S"},
                        }
                        for i in p["id"].split(",")
                    ]
                },
            )
        raise AssertionError(req.url)

    with YouTubeDataClient("k", transport=httpx.MockTransport(h), max_attempts=1) as c:
        inf = analizar_canal(c, "https://www.youtube.com/@Canal", rpm=0.05)
    assert [v.video_id for v in inf.videos] == ["a", "b", "c"]
    assert inf.cuota == 4  # canal + 2 páginas + 1 lote de vídeos
    texto = resumen(inf)
    assert "Canal <B>" in texto and "Ingresos/mes" in texto
    pagina = html_canales([inf])
    assert "&lt;B&gt;" in pagina and "<B>" not in pagina
    assert csv_videos(inf).count("\n") == 4
