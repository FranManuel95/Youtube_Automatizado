from yt_auto.analytics.canal import VideoStats, duracion_iso, filas, informe, punto_retencion


def test_filas_convierte_cabeceras():
    r = {"columnHeaders": [{"name": "video"}, {"name": "views"}], "rows": [["abc", 10]]}
    assert filas(r) == [{"video": "abc", "views": 10}]
    assert filas({}) == []


def test_duracion_iso():
    assert duracion_iso("PT47S") == 47.0
    assert duracion_iso("PT1M2S") == 62.0
    assert duracion_iso("") == 0.0


def test_punto_retencion_interpola():
    curva = [(0.0, 1.0), (0.5, 0.6), (1.0, 0.2)]
    assert punto_retencion(curva, 0.25) == 0.8
    assert punto_retencion(curva, 2.0) == 0.2
    assert punto_retencion([], 0.5) is None


def test_informe_ordena_y_suma():
    a = VideoStats("a", titulo="Emús", vistas=10, subs=1, duracion_s=30,
                   retencion=[(0.0, 1.0), (1.0, 0.5)], trafico={"SHORTS": 10})
    b = VideoStats("b", titulo="Volcán", vistas=20, subs=2)
    md = informe([a, b], "2026-12-01", "2026-12-16")
    assert "**30 vistas**" in md and "**3 suscriptores" in md
    assert md.index("Volcán") < md.index("Emús")
    assert "SHORTS: 10" in md


def test_contadores_texto():
    from yt_auto.analytics.canal import contadores_texto

    it = [{"snippet": {"title": "A", "publishedAt": "2026-12-16T1"},
           "status": {"privacyStatus": "public"}, "statistics": {"viewCount": "5"}},
          {"snippet": {"title": "B", "publishedAt": "2026-12-16T1"},
           "status": {"privacyStatus": "private"}, "statistics": {"viewCount": "9"}}]
    t = contadores_texto(it)
    assert t.index("| B |") < t.index("| A |")


def test_curva_en_texto_y_csv():
    from yt_auto.analytics.canal import curva_csv, puntos_curva

    curva = [(0.0, 1.0), (0.5, 0.6), (1.0, 0.2)]
    t = puntos_curva(curva, 20.0)
    assert t.startswith("1s:96 ") and "10s:60" in t and "20s" not in t
    assert puntos_curva(curva, 0.0) == ""
    assert curva_csv(curva).splitlines() == [
        "posicion,audiencia", "0.00,100.00", "50.00,60.00", "100.00,20.00",
    ]
