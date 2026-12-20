# Guía operativa para Claude Code

**Arranque (sin gastar tokens):** lee `ESTADO.md` y luego `MEMORIA.md` (lo aprendido: canales, temas, decisiones) (y, si vienes de otra cuenta, `CONTINUAR_EN_OTRA_CUENTA.md`) (qué está hecho, qué falta, siguiente paso). El hook de inicio
ya instala el entorno y te lo muestra. Luego abre solo la sección de `AGENTS.md` que toque a la tarea
(§4.1 episodio nuevo · §4.2 tabla de tareas · §5 skills · §7 mapa de archivos). `AGENTS.md` es la guía
universal para cualquier agente; si algo se contradice, mandan las reglas de aquí.

## Proyecto

Pipeline de producción asistida de YouTube, **faceless total** (sin cara ni voz del usuario).
Línea activa: Shorts animados «¿Qué pasaría si…? Ya pasó» con las mascotas Chispa, Topo y Bit (voces ElevenLabs
diseñadas, animación Remotion por código, música y sonido sintetizados). Referencias: Short 03 y Short 04.
La metodología de `docs/` (retención, packaging, anti-AI-Slop) sigue vigente; sus conclusiones de nicho
(finanzas US-Hispanic, luego inmobiliarias) están superadas.

Filosofía anti-purga: YouTube penaliza el contenido 100 % IA sin intervención humana. El agente automatiza lo
repetitivo y el usuario revisa, decide y sube. NO convertir esto en generación de vídeo 100 % automática.

## Reglas que Claude NUNCA debe romper

1. No publicar contenido sin un paso de edición humana documentado (`compliance.HumanReviewLog`).
2. No commitear `.env`, `client_secret.json`, `token.json` ni binarios pesados. No pegar API keys en chat.
3. No subir audio/video a servicios públicos (YouTube incluido) sin autorización explícita del usuario para ese vídeo.
4. No tocar la rama `main`. Trabajar sobre `claude/setup-dev-environment-Qa16G` u otra rama de feature.
5. No apelar desmonetizaciones de forma automatizada.
6. **No incluir datos/estadísticas en guiones sin verificar contra fuente primaria** (skill `fact-check-datos`).
7. No automatizar el screencast ni eliminar la revisión humana: ese 30 % manual es el foso contra la purga anti-AI-Slop.
8. Responder siempre en español. Servicios de pago (ElevenLabs…): decir el coste antes y esperar el OK.
9. **No subir vídeos a YouTube sin permiso explícito del usuario para ESE vídeo** (gasta cuota/créditos). Primero
   se le enseña el mp4 aquí (SendUserFile) y solo se sube si lo pide.
10. **Estructura de los Shorts (como los primeros):** se abre en el fondo de color (estudio) con el suceso del gancho
    ocurriendo ahí en el fotograma 0 (p. ej. el hipopótamo intenta comerse a las mascotas); Bit abre el portal y
    viajan al decorado de la historia, donde se quedan; al final vuelven por el portal al estudio (bucle con el
    inicio). Nunca empezar en el decorado de la historia para luego pasar al estudio y volver a viajar.

11. **Portadas (regla del usuario, 20-dic): todo el texto ENTERO dentro de la zona segura.** La cuadrícula de Shorts del
    canal recorta arriba y abajo: la cifra grande empieza a ≥ 330 px del borde superior (centro, como el «3 KM» del 18),
    la segunda línea hacia 510, y el sello rojo **centrado** y sin salirse por los lados. `portada_kit.py` lo vigila
    (encoge o recoloca y avisa con «aviso portada:»); si sale un aviso, revisa la composición. Antes de subir, mira la
    portada a tamaño de cuadrícula.

## Contexto técnico

- Python 3.11+ (`pyproject.toml`, CLI `yt-auto`, `src/yt_auto/` + `tests/`), `pydantic-settings` con `.env`.
- Remotion 4 + React en `animacion/`; audio con `$PY_VOZ` (`.venv-voz`).
- Calidad: `python -m pytest -q` · `ruff check src/ tests/` · `mypy` · `cd animacion && npx tsc --noEmit`.
- Convenciones: funciones puras; side effects en `*/client.py` (testeables con `httpx.MockTransport`); type hints en
  funciones públicas; tests sin red; HTTP externo con retry `tenacity`.
- Claves en la nube: secretos de red del entorno (YouTube: host `www.googleapis.com`, cabecera `X-Goog-Api-Key`).

## Datos del repo que son ESTIMACIONES

RPM y CPAs (docs, skills, `monetization/catalog.py`, `--rpm`) vienen de blogs del sector, no de YouTube; las
URL de afiliado son placeholders. Las proyecciones de ingresos son escenarios, no promesas. La afirmación sobre
ElevenLabs v3 («GA feb-2026, +68 % precisión») no está verificada: no citarla en contenido público.

## Al terminar una sesión

Commit + push en la rama de trabajo y actualizar `ESTADO.md` (Hecho / Pendiente / Siguiente paso), breve.
