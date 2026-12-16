"""Tests del radar de nichos (sin red: httpx.MockTransport)."""

from __future__ import annotations

from datetime import datetime, timedelta

import httpx
import pytest

from yt_auto.competitive import YouTubeDataClient, scanner
from yt_auto.competitive.client import PROXY_KEY
from yt_auto.competitive.radar import csv_canales, csv_virales, html_panel, radar, resumen


def _iso(dias: int) -> str:
    return (datetime.utcnow() - timedelta(days=dias)).replace(microsecond=0).isoformat() + "Z"


CANALES = {
    "UCpeq": {"subs": 10_000, "views": 3_000_000, "edad": 120, "titulo": "Pequeño Viral"},
    "UCgrande": {"subs": 2_000_000, "views": 900_000_000, "edad": 3000, "titulo": "Canal Enorme"},
    "UCnuevo": {"subs": 50_000, "views": 6_000_000, "edad": 60, "titulo": "Nuevo <Rápido>"},
}
VIDEOS = {
    "v1": {"canal": "UCpeq", "views": 800_000, "dur": "PT45S"},  # 80x sus subs → viral
    "v2": {"canal": "UCgrande", "views": 5_000_000, "dur": "PT50S"},  # canal grande → fuera
    "v3": {"canal": "UCpeq", "views": 12_000, "dur": "PT30S"},  # 1.2x → no llega al ratio
    "v4": {
        "canal": "UCnuevo",
        "views": 400_000,
        "dur": "PT25M",
    },  # no es Short → fuera en formato short
}


def _handler(peticiones: list[httpx.Request]):
    def h(req: httpx.Request) -> httpx.Response:
        peticiones.append(req)
        p = dict(req.url.params)
        if req.url.path.endswith("/search"):
            if p["type"] == "video":
                return httpx.Response(200, json={"items": [{"id": {"videoId": v}} for v in VIDEOS]})
            return httpx.Response(200, json={"items": [{"id": {"channelId": "UCnuevo"}}]})
        if req.url.path.endswith("/videos"):
            items = [
                {
                    "id": v,
                    "snippet": {
                        "channelId": d["canal"],
                        "title": f"Vídeo {v}",
                        "publishedAt": _iso(10),
                    },
                    "statistics": {"viewCount": str(d["views"])},
                    "contentDetails": {"duration": d["dur"]},
                }
                for v, d in VIDEOS.items()
                if v in p["id"].split(",")
            ]
            return httpx.Response(200, json={"items": items})
        if req.url.path.endswith("/channels"):
            items = [
                {
                    "id": c,
                    "snippet": {"title": d["titulo"], "publishedAt": _iso(d["edad"])},
                    "statistics": {
                        "subscriberCount": str(d["subs"]),
                        "viewCount": str(d["views"]),
                        "videoCount": "30",
                    },
                }
                for c, d in CANALES.items()
                if c in p["id"].split(",")
            ]
            return httpx.Response(200, json={"items": items})
        return httpx.Response(404)

    return h


@pytest.fixture(autouse=True)
def _cache_temporal(tmp_path, monkeypatch):
    monkeypatch.setattr(scanner, "DEFAULT_CACHE_DIR", tmp_path)


def test_radar_filtra_virales_y_canales_nuevos():
    pet: list[httpx.Request] = []
    with YouTubeDataClient("k", transport=httpx.MockTransport(_handler(pet))) as cli:
        inf = radar(cli, ["que pasaria si"], formato="short", rpm=0.05)
    assert [f.video.video_id for f in inf.virales] == ["v1"]
    assert inf.virales[0].ratio == pytest.approx(80)
    nombres = [f.canal.channel_id for f in inf.canales_nuevos]
    assert nombres[0] == "UCnuevo" and "UCgrande" not in nombres
    nuevo = inf.canales_nuevos[0]
    assert nuevo.vistas_mes == pytest.approx(6_000_000 / 60 * 30)
    assert nuevo.ingresos_mes_est == pytest.approx(nuevo.vistas_mes / 1000 * 0.05)
    assert inf.cuota == 200 + 2
    busqueda = next(r for r in pet if r.url.params.get("type") == "video")
    assert (
        busqueda.url.params["videoDuration"] == "short" and "publishedAfter" in busqueda.url.params
    )


def test_salidas_escapan_html_y_csv():
    with YouTubeDataClient("k", transport=httpx.MockTransport(_handler([]))) as cli:
        inf = radar(cli, ["x"], formato="cualquiera")
    pagina = html_panel(inf)
    assert "Nuevo &lt;Rápido&gt;" in pagina and "<Rápido>" not in pagina
    assert csv_virales(inf).splitlines()[0].startswith("ratio_vistas_subs")
    assert "UCnuevo" in csv_canales(inf)
    assert "Virales de canales pequeños" in resumen(inf)


def test_cache_evita_gastar_cuota_dos_veces():
    pet: list[httpx.Request] = []
    with YouTubeDataClient("k", transport=httpx.MockTransport(_handler(pet))) as cli:
        radar(cli, ["x"])
        n = sum(1 for r in pet if r.url.path.endswith("/search"))
        radar(cli, ["x"])
    assert sum(1 for r in pet if r.url.path.endswith("/search")) == n


def test_modo_proxy_no_pone_la_clave_en_la_url():
    pet: list[httpx.Request] = []
    with YouTubeDataClient(PROXY_KEY, transport=httpx.MockTransport(_handler(pet))) as cli:
        cli.channels(["UCpeq"])
    assert "key" not in pet[0].url.params
    assert pet[0].headers["X-Goog-Api-Key"] == PROXY_KEY


def test_formato_invalido():
    with (
        YouTubeDataClient("k", transport=httpx.MockTransport(_handler([]))) as cli,
        pytest.raises(ValueError),
    ):
        radar(cli, ["x"], formato="vertical")
