# ruff: noqa: E501  (plantilla HTML y tablas de texto: líneas largas a propósito)
"""Radar de nichos: encuentra ideas que funcionan por sí mismas, no por la audiencia del canal.

Dos listas a partir de una o varias búsquedas (YouTube Data API v3, gratis):

1. **Virales de canales pequeños** (filtro tipo «outlier»): vídeos recientes de canales con ≤ `max_subs`
   suscriptores cuyas vistas multiplican los suscriptores del canal (`ratio = vistas / suscriptores`).
   Si un canal de 20.000 suscriptores saca un vídeo de 800.000 vistas, lo que funcionó fue la idea.
2. **Canales nuevos que crecen**: canales creados hace ≤ `max_edad_dias` con sus vistas al mes
   (vistas totales / meses de vida). Son las referencias de la hoja de ruta (5-10 canales < 1 año).

Sin IA: todo es cálculo local. El resultado se guarda en CSV y en un panel HTML ordenable.
Cuota aproximada por búsqueda: 200 unidades (búsqueda de vídeos + de canales) + ~3 de detalles.
Los ingresos son una ESTIMACIÓN con el RPM que indique el usuario (YouTube no publica el RPM de otros).
"""

from __future__ import annotations

import csv
import html
import io
from datetime import datetime, timedelta

from pydantic import BaseModel

from yt_auto.competitive.client import YouTubeDataClient
from yt_auto.competitive.models import Channel, Video
from yt_auto.competitive.scanner import _cache_key, _read_cache, _write_cache

FORMATOS = {"short": "short", "medio": "medium", "largo": "long", "cualquiera": "any"}
MAX_SHORT_S = 180  # los Shorts pueden durar hasta 3 min


class FilaViral(BaseModel):
    video: Video
    canal: Channel
    ratio: float  # vistas del vídeo / suscriptores del canal

    @property
    def vistas_dia(self) -> float:
        return self.video.views_per_day


class FilaCanal(BaseModel):
    canal: Channel
    vistas_mes: float
    ingresos_mes_est: float | None = None


class InformeRadar(BaseModel):
    consultas: list[str]
    formato: str
    generado: datetime
    virales: list[FilaViral]
    canales_nuevos: list[FilaCanal]
    cuota: int
    rpm: float | None = None


def _vistas_mes(c: Channel) -> float:
    dias = max(30, c.age_days or 0)
    return c.statistics.view_count / dias * 30


def _buscar(
    client: YouTubeDataClient,
    consulta: str,
    formato: str,
    dias: int,
    max_edad_dias: int,
    idioma: str | None,
    region: str | None,
    usar_cache: bool,
) -> tuple[list[str], list[str]]:
    clave = _cache_key("radar", f"{consulta}|{formato}|{dias}|{max_edad_dias}|{idioma}|{region}")
    if usar_cache and (c := _read_cache(clave)):
        return c["videos"], c["canales"]
    ahora = datetime.utcnow()
    videos = client.search_videos(
        consulta,
        max_results=50,
        published_after=ahora - timedelta(days=dias),
        video_duration=FORMATOS[formato],
        relevance_language=idioma,
        region_code=region,
    )
    canales = client.search_channels(
        consulta,
        max_results=50,
        relevance_language=idioma,
        region_code=region,
        published_after=ahora - timedelta(days=max_edad_dias),
    )
    _write_cache(clave, {"videos": videos, "canales": canales})
    return videos, canales


def radar(
    client: YouTubeDataClient,
    consultas: list[str],
    *,
    formato: str = "short",
    dias: int = 90,
    max_subs: int = 250_000,
    min_ratio: float = 3.0,
    max_edad_dias: int = 365,
    min_vistas_mes: float = 0,
    idioma: str | None = "es",
    region: str | None = None,
    rpm: float | None = None,
    usar_cache: bool = True,
) -> InformeRadar:
    if formato not in FORMATOS:
        raise ValueError(f"formato debe ser uno de {list(FORMATOS)}")
    ids_v: list[str] = []
    ids_c: list[str] = []
    for q in consultas:
        encontrados_v, encontrados_c = _buscar(
            client, q, formato, dias, max_edad_dias, idioma, region, usar_cache
        )
        ids_v += [x for x in encontrados_v if x not in ids_v]
        ids_c += [x for x in encontrados_c if x not in ids_c]

    videos = client.videos(ids_v)
    if formato == "short":
        videos = [v for v in videos if 0 < v.duration_seconds <= MAX_SHORT_S]
    ids_c += [v.channel_id for v in videos if v.channel_id not in ids_c]
    canales = {c.channel_id: c for c in client.channels(ids_c)}

    virales: list[FilaViral] = []
    for v in videos:
        c = canales.get(v.channel_id)
        if c is None or c.statistics.hidden_subscriber_count:
            continue
        subs = c.statistics.subscriber_count
        if subs > max_subs:
            continue
        ratio = v.statistics.view_count / max(1, subs)
        if ratio >= min_ratio:
            virales.append(FilaViral(video=v, canal=c, ratio=ratio))
    virales.sort(key=lambda f: f.ratio, reverse=True)

    nuevos: list[FilaCanal] = []
    for c in canales.values():
        if c.age_days is None or c.age_days > max_edad_dias:
            continue
        vm = _vistas_mes(c)
        if vm < min_vistas_mes:
            continue
        nuevos.append(
            FilaCanal(canal=c, vistas_mes=vm, ingresos_mes_est=(vm / 1000 * rpm) if rpm else None)
        )
    nuevos.sort(key=lambda f: f.vistas_mes, reverse=True)

    return InformeRadar(
        consultas=consultas,
        formato=formato,
        generado=datetime.utcnow(),
        virales=virales,
        canales_nuevos=nuevos,
        cuota=client.quota.units_spent,
        rpm=rpm,
    )


# ---------------------------------------------------------------- salidas


def csv_virales(inf: InformeRadar) -> str:
    out = io.StringIO()
    w = csv.writer(out)
    w.writerow(
        [
            "ratio_vistas_subs",
            "vistas",
            "vistas_dia",
            "duracion_s",
            "edad_dias",
            "titulo",
            "url",
            "canal",
            "subs",
            "url_canal",
        ]
    )
    for f in inf.virales:
        v, c = f.video, f.canal
        w.writerow(
            [
                round(f.ratio, 1),
                v.statistics.view_count,
                round(f.vistas_dia),
                v.duration_seconds,
                v.age_days,
                v.title,
                v.url,
                c.title,
                c.statistics.subscriber_count,
                c.url,
            ]
        )
    return out.getvalue()


def csv_canales(inf: InformeRadar) -> str:
    out = io.StringIO()
    w = csv.writer(out)
    w.writerow(
        [
            "vistas_mes",
            "ingresos_mes_est",
            "edad_dias",
            "subs",
            "videos",
            "vistas_totales",
            "vistas_por_video",
            "pais",
            "canal",
            "url",
        ]
    )
    for f in inf.canales_nuevos:
        c = f.canal
        w.writerow(
            [
                round(f.vistas_mes),
                round(f.ingresos_mes_est, 2) if f.ingresos_mes_est is not None else "",
                c.age_days,
                c.statistics.subscriber_count,
                c.statistics.video_count,
                c.statistics.view_count,
                round(c.avg_views_per_video),
                c.country or "",
                c.title,
                c.url,
            ]
        )
    return out.getvalue()


def _n(x: float) -> str:
    return f"{x:,.0f}".replace(",", ".")


def html_panel(inf: InformeRadar) -> str:
    e = html.escape
    filas_v = (
        "".join(
            f"<tr><td data-v='{f.ratio:.2f}'><b>{f.ratio:,.1f}×</b></td>"
            f"<td><a href='{e(f.video.url)}' target='_blank'><img src='https://i.ytimg.com/vi/{e(f.video.video_id)}/mqdefault.jpg'"
            f" loading='lazy' alt=''></a></td>"
            f"<td class='t'><a href='{e(f.video.url)}' target='_blank'>{e(f.video.title)}</a>"
            f"<div class='s'><a href='{e(f.canal.url)}' target='_blank'>{e(f.canal.title)}</a></div></td>"
            f"<td data-v='{f.video.statistics.view_count}'>{_n(f.video.statistics.view_count)}</td>"
            f"<td data-v='{f.canal.statistics.subscriber_count}'>{_n(f.canal.statistics.subscriber_count)}</td>"
            f"<td data-v='{f.vistas_dia:.0f}'>{_n(f.vistas_dia)}</td>"
            f"<td data-v='{f.video.age_days}'>{f.video.age_days} d</td></tr>"
            for f in inf.virales
        )
        or "<tr><td colspan='7'>Sin resultados con estos filtros.</td></tr>"
    )
    ingresos = inf.rpm is not None
    filas_c = (
        "".join(
            f"<tr><td class='t'><a href='{e(f.canal.url)}' target='_blank'>{e(f.canal.title)}</a></td>"
            f"<td data-v='{f.vistas_mes:.0f}'><b>{_n(f.vistas_mes)}</b></td>"
            + (
                f"<td data-v='{f.ingresos_mes_est or 0:.2f}'>{(f.ingresos_mes_est or 0):,.0f} €</td>"
                if ingresos
                else ""
            )
            + f"<td data-v='{f.canal.age_days}'>{f.canal.age_days} d</td>"
            f"<td data-v='{f.canal.statistics.subscriber_count}'>{_n(f.canal.statistics.subscriber_count)}</td>"
            f"<td data-v='{f.canal.statistics.video_count}'>{f.canal.statistics.video_count}</td>"
            f"<td data-v='{f.canal.avg_views_per_video:.0f}'>{_n(f.canal.avg_views_per_video)}</td>"
            f"<td>{e(f.canal.country or '-')}</td></tr>"
            for f in inf.canales_nuevos
        )
        or "<tr><td colspan='8'>Sin canales nuevos con estos filtros.</td></tr>"
    )
    cab_ing = "<th>Ingresos/mes (est.)</th>" if ingresos else ""
    nota_rpm = (
        f"Ingresos estimados con RPM {inf.rpm} €/1.000 vistas (supuesto tuyo, no dato de YouTube)."
        if ingresos
        else "Sin RPM: pasa --rpm para una estimación de ingresos."
    )
    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Radar de nichos</title>
<style>
:root{{--bg:#fff;--tx:#1a1a1a;--mu:#666;--li:#e5e5e5;--ac:#c0392b}}
@media (prefers-color-scheme:dark){{:root{{--bg:#151515;--tx:#eee;--mu:#999;--li:#333;--ac:#ff7a6b}}}}
body{{background:var(--bg);color:var(--tx);font:15px/1.45 system-ui,sans-serif;margin:0;padding:16px;max-width:1200px;margin:auto}}
h1{{font-size:22px;margin:8px 0}} h2{{font-size:18px;margin:28px 0 6px}} .m{{color:var(--mu);font-size:13px}}
.w{{overflow-x:auto}} table{{border-collapse:collapse;width:100%}} th,td{{padding:6px 8px;border-bottom:1px solid var(--li);text-align:right;vertical-align:middle}}
th{{cursor:pointer;position:sticky;top:0;background:var(--bg);font-size:13px;white-space:nowrap}} td.t{{text-align:left;min-width:240px}}
img{{width:120px;border-radius:6px;display:block}} a{{color:inherit}} .s{{color:var(--mu);font-size:13px}} b{{color:var(--ac)}}
</style></head><body>
<h1>Radar de nichos</h1>
<div class="m">Búsquedas: {e(", ".join(inf.consultas))} · formato {e(inf.formato)} · {inf.generado:%Y-%m-%d %H:%M} UTC ·
cuota usada {inf.cuota} unidades (de 10.000/día gratis)</div>
<h2>Virales de canales pequeños ({len(inf.virales)})</h2>
<div class="m">Vídeos cuyas vistas multiplican los suscriptores de su canal: funcionó la idea, no la audiencia.</div>
<div class="w"><table class="o"><thead><tr><th>Vistas/subs</th><th></th><th style="text-align:left">Vídeo · canal</th>
<th>Vistas</th><th>Subs canal</th><th>Vistas/día</th><th>Edad</th></tr></thead><tbody>{filas_v}</tbody></table></div>
<h2>Canales nuevos que crecen ({len(inf.canales_nuevos)})</h2>
<div class="m">Vistas al mes = vistas totales / meses de vida. {e(nota_rpm)}</div>
<div class="w"><table class="o"><thead><tr><th style="text-align:left">Canal</th><th>Vistas/mes</th>{cab_ing}<th>Edad</th>
<th>Subs</th><th>Vídeos</th><th>Vistas/vídeo</th><th>País</th></tr></thead><tbody>{filas_c}</tbody></table></div>
<script>
document.querySelectorAll('table.o').forEach(t=>t.querySelectorAll('th').forEach((th,i)=>th.onclick=()=>{{
const b=t.tBodies[0],r=[...b.rows],d=th.dataset.d=th.dataset.d==='1'?'-1':'1';
const v=x=>{{const c=x.cells[i];return c&&c.dataset.v!==undefined?+c.dataset.v:(c?c.textContent:'')}};
r.sort((a,c)=>{{const p=v(a),q=v(c);return (p>q?1:p<q?-1:0)*(+d)}});r.forEach(x=>b.appendChild(x))}}));
</script></body></html>"""


def resumen(inf: InformeRadar, n: int = 10) -> str:
    """Texto corto (≈ 20 líneas) para que un agente lo interprete gastando pocos tokens."""
    lin = [
        f"Radar · {', '.join(inf.consultas)} · formato {inf.formato} · cuota {inf.cuota}",
        f"Virales de canales pequeños: {len(inf.virales)}",
    ]
    for f in inf.virales[:n]:
        lin.append(
            f"  {f.ratio:6.1f}x  {f.video.statistics.view_count:>10,} vistas  subs {f.canal.statistics.subscriber_count:>8,}"
            f"  {f.video.age_days:>3}d  {f.video.title[:60]}"
        )
    lin.append(f"Canales nuevos (≤ edad máx.): {len(inf.canales_nuevos)}")
    for fc in inf.canales_nuevos[:n]:
        lin.append(
            f"  {fc.vistas_mes:>11,.0f} vistas/mes  {fc.canal.age_days:>3}d  subs {fc.canal.statistics.subscriber_count:>8,}"
            f"  {fc.canal.title[:40]}"
        )
    return "\n".join(lin)
