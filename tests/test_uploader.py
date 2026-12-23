from pathlib import Path

import pytest

from yt_auto.publishing.uploader import (
    Metadatos,
    cuerpo_video,
    leer_publicacion,
    recortar_etiquetas,
    resumen_estado,
)

ROOT = Path(__file__).resolve().parents[1]


def test_leer_publicacion_short05() -> None:
    pub = ROOT / "episodios/short-05-paricutin/publicacion.md"
    meta = leer_publicacion(pub.read_text("utf-8"))
    assert meta.titulo == "¿Y si te sale un volcán en el huerto? Ya pasó"
    assert meta.descripcion.startswith("¿Y si un día")
    assert "paricutin" in meta.etiquetas


def test_cuerpo_siempre_privado_y_sintetico() -> None:
    c = cuerpo_video(Metadatos("Título", "Desc", ["a", "b", "a"]))
    assert c["status"] == {
        "privacyStatus": "private",
        "selfDeclaredMadeForKids": False,
        "containsSyntheticMedia": True,
    }
    assert c["snippet"]["tags"] == ["a", "b"]
    assert c["snippet"]["categoryId"] == "27"


def test_limites() -> None:
    with pytest.raises(ValueError):
        cuerpo_video(Metadatos("x" * 101, "d"))
    assert sum(len(e) + 1 for e in recortar_etiquetas(["e" * 40] * 20)) <= 450
    with pytest.raises(ValueError):
        leer_publicacion("sin nada")


def test_resumen_estado_distingue_privado() -> None:
    item = {
        "snippet": {"title": "Niágara", "publishedAt": "2026-12-23T20:05:26Z"},
        "status": {"privacyStatus": "private", "uploadStatus": "processed"},
        "statistics": {"viewCount": "7"},
    }
    t = resumen_estado(item)
    assert t.startswith("PRIVADO · processed") and "7 vistas" in t and "0 me gusta" in t
    item["status"]["privacyStatus"] = "public"
    assert resumen_estado(item).startswith("PÚBLICO")
