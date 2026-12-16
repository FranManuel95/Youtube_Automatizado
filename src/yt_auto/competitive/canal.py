# ruff: noqa: E501  (plantilla HTML y líneas de resumen: más legibles sin partir)
"""Radiografía de un canal: qué formato, fórmula, ritmo y tendencia le funcionan.

Gratis y sin IA: con la YouTube Data API v3 se traen TODOS los vídeos del canal (hasta
``max_videos``) y se calculan métricas puras:

- vistas por mes (mediana y máximo) y tendencia reciente;
- Shorts frente a vídeos largos, y vistas por tramo de duración;
- ritmo de publicación;
- concentración del éxito (cuánto pesan los 10 mejores, cuántos pasan del millón);
- fórmulas de título que se repiten (las 2-3 primeras palabras) y hashtags;
- top, últimos y peores vídeos.

Coste: ~1 unidad por cada 50 vídeos (×2) + 1 → un canal de 300 vídeos ≈ 13 unidades.
El agente solo necesita leer ``resumen()`` (~35 líneas); el detalle va al HTML/CSV.
"""

from __future__ import annotations

import csv
import html
import io
import re
import statistics as st
from collections import Counter, defaultdict
from datetime import datetime, timedelta

from pydantic import BaseModel

from yt_auto.competitive.client import YouTubeDataClient
from yt_auto.competitive.models import Channel, Video

MAX_SHORT_S = 180
TRAMOS = [(0, 30, "<30 s"), (30, 45, "30-45 s"), (45, 61, "45-60 s"), (61, 181, "1-3 min"),
          (181, 1200, "3-20 min"), (1200, 10**7, ">20 min")]


class Grupo(BaseModel):
    etiqueta: str
    n: int
    mediana: float
    maximo: int


class InformeCanal(BaseModel):
    canal: Channel
    videos: list[Video]
    generado: datetime
    cuota: int = 0
    rpm: float | None = None


# ---------------------------------------------------------------------------
# Obtención
# ---------------------------------------------------------------------------


def resolver_ref(ref: str) -> tuple[str, str]:
    """URL, ``UC…`` o ``@handle`` → (``"id"`` | ``"handle"``, valor)."""
    r = ref.strip()
    m = re.search(r"/channel/(UC[\w-]{20,})", r)
    if m:
        return "id", m.group(1)
    m = re.search(r"youtube\.com/(@[\w.\-%]+)", r)
    if m:
        return "handle", m.group(1)
    if re.fullmatch(r"UC[\w-]{20,}", r):
        return "id", r
    if r.startswith("@"):
        return "handle", r
    raise ValueError(f"No reconozco el canal «{ref}»: usa la URL, el id UC… o el @handle.")


def analizar_canal(
    client: YouTubeDataClient, ref: str, *, max_videos: int = 300, rpm: float | None = None
) -> InformeCanal:
    tipo, valor = resolver_ref(ref)
    cuota0 = client.quota.units_spent
    canal: Channel | None
    if tipo == "id":
        chs = client.channels([valor])
        canal = chs[0] if chs else None
    else:
        canal = client.channel_by_handle(valor)
    if canal is None:
        raise ValueError(f"Canal «{ref}» no encontrado.")
    ids = client.playlist_all(canal.uploads_playlist_id, max_videos=max_videos) if canal.uploads_playlist_id else []
    videos = client.videos(ids)
    return InformeCanal(canal=canal, videos=videos, generado=datetime.utcnow(),
                        cuota=client.quota.units_spent - cuota0, rpm=rpm)


# ---------------------------------------------------------------------------
# Métricas puras
# ---------------------------------------------------------------------------


def _med(xs: list[int]) -> float:
    return float(st.median(xs)) if xs else 0.0


def _vistas(vs: list[Video]) -> list[int]:
    return [v.statistics.view_count for v in vs]


def _grupo(etq: str, vs: list[Video]) -> Grupo:
    xs = _vistas(vs)
    return Grupo(etiqueta=etq, n=len(xs), mediana=_med(xs), maximo=max(xs, default=0))


def por_mes(vs: list[Video]) -> list[Grupo]:
    d: dict[str, list[Video]] = defaultdict(list)
    for v in vs:
        d[f"{v.published_at:%Y-%m}"].append(v)
    return [_grupo(k, d[k]) for k in sorted(d)]


def por_duracion(vs: list[Video]) -> list[Grupo]:
    out = []
    for a, b, etq in TRAMOS:
        g = [v for v in vs if a <= v.duration_seconds < b]
        if g:
            out.append(_grupo(etq, g))
    return out


def shorts_y_largos(vs: list[Video]) -> tuple[Grupo, Grupo]:
    return (_grupo("Shorts (≤3 min)", [v for v in vs if v.duration_seconds <= MAX_SHORT_S]),
            _grupo("Largos (>3 min)", [v for v in vs if v.duration_seconds > MAX_SHORT_S]))


def ritmo(vs: list[Video], *, hoy: datetime | None = None, dias: int = 30) -> float:
    """Vídeos publicados por día en los últimos ``dias``."""
    hoy = hoy or datetime.utcnow()
    desde = hoy - timedelta(days=dias)
    return sum(v.published_at.replace(tzinfo=None) >= desde for v in vs) / dias


def tendencia(vs: list[Video], *, hoy: datetime | None = None) -> tuple[float, float]:
    """(mediana de vídeos de 3-30 días, mediana de 31-90 días). Se ignoran los de <3 días: aún no han madurado."""
    hoy = hoy or datetime.utcnow()

    def edad(v: Video) -> int:
        return (hoy - v.published_at.replace(tzinfo=None)).days

    recientes = [v for v in vs if 3 <= edad(v) <= 30]
    previos = [v for v in vs if 31 <= edad(v) <= 90]
    return _med(_vistas(recientes)), _med(_vistas(previos))


def concentracion(vs: list[Video]) -> dict[str, float]:
    xs = sorted(_vistas(vs), reverse=True)
    total = sum(xs) or 1
    return {
        "pct_top10": round(sum(xs[:10]) / total * 100, 1),
        "mas_1m": sum(x >= 1_000_000 for x in xs),
        "menos_mitad_mediana": sum(x < _med(xs) / 2 for x in xs),
    }


def engagement(vs: list[Video]) -> tuple[float, float]:
    """(mediana likes/vistas %, mediana comentarios/vistas %)."""
    con = [v for v in vs if v.statistics.view_count > 0]
    likes = [v.statistics.like_count / v.statistics.view_count * 100 for v in con]
    coms = [v.statistics.comment_count / v.statistics.view_count * 100 for v in con]
    return (round(st.median(likes), 2) if likes else 0.0, round(st.median(coms), 3) if coms else 0.0)


_LIMPIA = re.compile(r"[^\wáéíóúüñ ]+", re.IGNORECASE)


def _apertura(titulo: str, n: int) -> str:
    sin_hash = re.sub(r"#\S+", " ", titulo)
    palabras = _LIMPIA.sub(" ", sin_hash.lower()).split()
    return " ".join(palabras[:n])


def formulas_titulo(vs: list[Video], *, n_palabras: int = 2, minimo: int = 3) -> list[Grupo]:
    """Aperturas de título que se repiten (p. ej. «qué pasaría», «si tu»), con sus vistas."""
    d: dict[str, list[Video]] = defaultdict(list)
    for v in vs:
        a = _apertura(v.title, n_palabras)
        if a:
            d[a].append(v)
    gs = [_grupo(k, g) for k, g in d.items() if len(g) >= minimo]
    return sorted(gs, key=lambda g: -g.mediana)


def hashtags(vs: list[Video], n: int = 10) -> list[tuple[str, int]]:
    c: Counter[str] = Counter()
    for v in vs:
        c.update({h.lower() for h in re.findall(r"#[\wáéíóúüñ]+", v.title + " " + v.description)})
    return c.most_common(n)


def _ingresos(inf: InformeCanal) -> float | None:
    if inf.rpm is None:
        return None
    edad = max(30, inf.canal.age_days or 30)
    return inf.canal.statistics.view_count / edad * 30 / 1000 * inf.rpm


# ---------------------------------------------------------------------------
# Salidas
# ---------------------------------------------------------------------------


def _n(x: float) -> str:
    return f"{x:,.0f}".replace(",", ".")


def resumen(inf: InformeCanal, n: int = 8) -> str:
    c, vs = inf.canal, inf.videos
    if not vs:
        return f"{c.title} ({c.url}): sin vídeos públicos. ¿Es el canal correcto? Prueba con la URL /channel/UC…"
    sh, la = shorts_y_largos(vs)
    rec, prev = tendencia(vs)
    con = concentracion(vs)
    lk, cm = engagement(vs)
    edad = c.age_days or 0
    vmes = c.statistics.view_count / max(30, edad) * 30
    lin = [
        f"=== {c.title} · {c.url} · país {c.country or '-'} · {edad} días · cuota {inf.cuota}",
        f"Subs {c.statistics.subscriber_count:,} · vistas {c.statistics.view_count:,} · ~{vmes:,.0f} vistas/mes · {len(vs)} vídeos analizados",
        f"Ritmo últimos 30 d: {ritmo(vs):.1f} vídeos/día",
        f"{sh.etiqueta}: {sh.n} · mediana {sh.mediana:,.0f}  |  {la.etiqueta}: {la.n} · mediana {la.mediana:,.0f}",
        f"Tendencia (mediana): 3-30 d {rec:,.0f}  vs  31-90 d {prev:,.0f}"
        + (f"  ({(rec / prev - 1) * 100:+.0f} %)" if prev else ""),
        f"Éxito: top10 = {con['pct_top10']} % de las vistas · {con['mas_1m']:.0f} vídeos ≥1M · likes/vistas {lk} % · coment./vistas {cm} %",
    ]
    ing = _ingresos(inf)
    if ing is not None:
        lin.append(f"Ingresos/mes estimados con RPM {inf.rpm}: ~{ing:,.0f} € (supuesto, no dato de YouTube)")
    lin.append("Por mes: " + " · ".join(f"{g.etiqueta} n{g.n} med {g.mediana:,.0f}" for g in por_mes(vs)))
    lin.append("Duración: " + " · ".join(f"{g.etiqueta} n{g.n} med {g.mediana:,.0f}" for g in por_duracion(vs)))
    fs = formulas_titulo(vs)[:6]
    if fs:
        lin.append("Fórmulas de título: " + " · ".join(f"«{g.etiqueta}…» n{g.n} med {g.mediana:,.0f}" for g in fs))
    hs = hashtags(vs, 6)
    if hs:
        lin.append("Hashtags: " + " ".join(f"{h}({k})" for h, k in hs))
    lin.append("TOP:")
    for v in sorted(vs, key=lambda v: -v.statistics.view_count)[:n]:
        lin.append(f"  {v.statistics.view_count:>11,} {v.duration_seconds:>4}s {v.published_at:%Y-%m-%d} {v.title[:80]}")
    lin.append("ÚLTIMOS:")
    for v in sorted(vs, key=lambda v: v.published_at)[-5:]:
        lin.append(f"  {v.statistics.view_count:>11,} {v.duration_seconds:>4}s {v.published_at:%Y-%m-%d} {v.title[:80]}")
    return "\n".join(lin)


def csv_videos(inf: InformeCanal) -> str:
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["fecha", "vistas", "likes", "comentarios", "duracion_s", "titulo", "url"])
    for v in sorted(inf.videos, key=lambda v: v.published_at):
        s = v.statistics
        w.writerow([f"{v.published_at:%Y-%m-%d}", s.view_count, s.like_count, s.comment_count,
                    v.duration_seconds, v.title, v.url])
    return buf.getvalue()


def _tabla_grupos(gs: list[Grupo], cab: str) -> str:
    e = html.escape
    filas = "".join(
        f"<tr><td class='t'>{e(g.etiqueta)}</td><td data-v='{g.n}'>{g.n}</td>"
        f"<td data-v='{g.mediana:.0f}'><b>{_n(g.mediana)}</b></td><td data-v='{g.maximo}'>{_n(g.maximo)}</td></tr>"
        for g in gs
    ) or "<tr><td colspan='4'>—</td></tr>"
    return (f"<div class='w'><table class='o'><thead><tr><th style='text-align:left'>{e(cab)}</th><th>Vídeos</th>"
            f"<th>Mediana vistas</th><th>Máximo</th></tr></thead><tbody>{filas}</tbody></table></div>")


def _tabla_videos(vs: list[Video]) -> str:
    e = html.escape
    filas = "".join(
        f"<tr><td><a href='{e(v.url)}' target='_blank'><img src='https://i.ytimg.com/vi/{e(v.video_id)}/mqdefault.jpg' loading='lazy' alt=''></a></td>"
        f"<td class='t'><a href='{e(v.url)}' target='_blank'>{e(v.title)}</a></td>"
        f"<td data-v='{v.statistics.view_count}'><b>{_n(v.statistics.view_count)}</b></td>"
        f"<td data-v='{v.duration_seconds}'>{v.duration_seconds} s</td>"
        f"<td data-v='{v.published_at:%Y%m%d}'>{v.published_at:%Y-%m-%d}</td></tr>"
        for v in vs
    ) or "<tr><td colspan='5'>—</td></tr>"
    return ("<div class='w'><table class='o'><thead><tr><th></th><th style='text-align:left'>Título</th><th>Vistas</th>"
            f"<th>Duración</th><th>Fecha</th></tr></thead><tbody>{filas}</tbody></table></div>")


def _seccion(inf: InformeCanal) -> str:
    e = html.escape
    c, vs = inf.canal, inf.videos
    orden = sorted(vs, key=lambda v: -v.statistics.view_count)
    return (
        f"<section><h1><a href='{e(c.url)}' target='_blank'>{e(c.title)}</a></h1>"
        f"<pre>{e(resumen(inf, n=0).split('TOP:')[0].strip())}</pre>"
        f"<div class='m'>{e(c.description[:400])}</div>"
        f"<h2>Por mes</h2>{_tabla_grupos(por_mes(vs), 'Mes')}"
        f"<h2>Por duración</h2>{_tabla_grupos(por_duracion(vs), 'Duración')}"
        f"<h2>Fórmulas de título que repite</h2>{_tabla_grupos(formulas_titulo(vs), 'Empieza por…')}"
        f"<h2>Top 20</h2>{_tabla_videos(orden[:20])}"
        f"<h2>Últimos 15</h2>{_tabla_videos(sorted(vs, key=lambda v: v.published_at)[-15:][::-1])}"
        f"<h2>Peores 10</h2>{_tabla_videos(orden[-10:][::-1])}</section>"
    )


def html_canales(informes: list[InformeCanal]) -> str:
    cuerpo = "<hr>".join(_seccion(i) for i in informes)
    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Análisis de canal</title>
<style>
:root{{--bg:#fff;--tx:#1a1a1a;--mu:#666;--li:#e5e5e5;--ac:#c0392b}}
@media (prefers-color-scheme:dark){{:root{{--bg:#151515;--tx:#eee;--mu:#999;--li:#333;--ac:#ff7a6b}}}}
body{{background:var(--bg);color:var(--tx);font:15px/1.45 system-ui,sans-serif;margin:0;padding:16px;max-width:1100px;margin:auto}}
h1{{font-size:22px;margin:8px 0}} h2{{font-size:17px;margin:24px 0 6px}} .m{{color:var(--mu);font-size:13px;white-space:pre-line}}
pre{{white-space:pre-wrap;font-size:13px;background:var(--li);padding:10px;border-radius:8px}} hr{{margin:40px 0;border:0;border-top:2px solid var(--li)}}
.w{{overflow-x:auto}} table{{border-collapse:collapse;width:100%}} th,td{{padding:6px 8px;border-bottom:1px solid var(--li);text-align:right;vertical-align:middle}}
th{{cursor:pointer;background:var(--bg);font-size:13px;white-space:nowrap}} td.t{{text-align:left;min-width:220px}}
img{{width:110px;border-radius:6px;display:block}} a{{color:inherit}} b{{color:var(--ac)}}
</style></head><body>{cuerpo}
<script>
document.querySelectorAll('table.o').forEach(t=>t.querySelectorAll('th').forEach((th,i)=>th.onclick=()=>{{
const b=t.tBodies[0],r=[...b.rows],d=th.dataset.d=th.dataset.d==='1'?'-1':'1';
const v=x=>{{const c=x.cells[i];return c&&c.dataset.v!==undefined?+c.dataset.v:(c?c.textContent:'')}};
r.sort((a,c)=>{{const p=v(a),q=v(c);return (p>q?1:p<q?-1:0)*(+d)}});r.forEach(x=>b.appendChild(x))}}));
</script></body></html>"""
