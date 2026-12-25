# Guía operativa para Claude Code

**Arranque (sin gastar tokens):** `ESTADO.md` (qué está hecho y qué toca; el hook de inicio ya te lo muestra e instala el entorno) →
**`FLUJO.md`** (cómo se hace un Short hoy, paso a paso y con órdenes) → `MEMORIA.md` (qué funciona, qué ha decidido el usuario).
Si vienes de otra cuenta, antes `CONTINUAR_EN_OTRA_CUENTA.md`. Para otras tareas, la tabla de `AGENTS.md` §4.2.
Si algo se contradice: reglas de aquí > `FLUJO.md` > `MEMORIA.md` > el resto. `docs/HISTORIAL.md` es archivo, no instrucciones.

## Proyecto

Pipeline de producción asistida de YouTube, **faceless total** (sin cara ni voz del usuario).
Línea activa: canal «Bip, Ya Pasó», Shorts animados de **historias reales de peligro** («historia primero» + dibujo «corte limpio»).
Bit narra; Chispa y Topo aparecen un momento (voces ElevenLabs diseñadas, animación Remotion por código, música y sonido
sintetizados, sin imágenes de IA). Referencias: **Shorts 25, 26 y 27**.
La metodología de `docs/` (retención, packaging, anti-AI-Slop) sigue vigente; sus conclusiones de nicho
(finanzas US-Hispanic, luego inmobiliarias) están superadas.

Filosofía anti-purga: YouTube penaliza el contenido 100 % IA sin intervención humana. El agente automatiza lo
repetitivo y el usuario revisa, decide y sube. NO convertir esto en generación de vídeo 100 % automática.

## Reglas que Claude NUNCA debe romper

1. No publicar contenido sin un paso de edición humana documentado (`compliance.HumanReviewLog`).
2. No commitear `.env`, `client_secret.json`, `token.json` ni binarios pesados. No pegar API keys en chat.
   (Excepción pedida por el usuario el 18-dic: voces, `shortXX_final.mp4` y portadas sí, con `git add -f`.)
3. No subir audio/video a servicios públicos (YouTube incluido) sin autorización explícita del usuario para ese vídeo.
4. No tocar la rama `main`. Trabajar sobre `claude/setup-dev-environment-Qa16G` u otra rama de feature.
5. No apelar desmonetizaciones de forma automatizada.
6. **No incluir datos/estadísticas en guiones sin verificar contra fuente primaria** (skill `fact-check-datos`).
7. No automatizar el screencast ni eliminar la revisión humana: ese 30 % manual es el foso contra la purga anti-AI-Slop.
8. Responder siempre en español. Servicios de pago (ElevenLabs…): decir el coste antes y esperar el OK.
9. **No subir vídeos a YouTube sin permiso explícito del usuario para ESE vídeo** (gasta cuota/créditos). Primero
   se le enseña el mp4 aquí (SendUserFile) y solo se sube si lo pide.
10. **Estructura de los Shorts: «historia primero»** (decisión del usuario del 19-dic; sustituye a la del estudio y el portal). El fotograma 0
    es ya el peligro de la historia, la primera frase dura ≤ 1,5 s, el lugar y el año llegan después, y el último plano vuelve al
    primero (bucle). Sin estudio, sin portales, sin gags. **Las mascotas no son las protagonistas** (el usuario lo ha repetido el 19 y el 25-dic): Chispa y
    Topo, 3-4 planos en total como mucho; sus preguntas, en off sobre el protagonista. Receta completa: `FLUJO.md` §0.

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

Commit + push en la rama de trabajo y actualizar `ESTADO.md`: siguiente paso y tablas, **menos de 100 líneas** (si es largo, el arranque
solo enseña el principio; lo viejo, a `docs/HISTORIAL.md`). Decisiones y datos, a `MEMORIA.md`; dibujo, sonido y herramientas, a `lecciones.md`; si cambia
la forma de trabajar, a `FLUJO.md`. Un script útil se guarda en `animacion/herramientas/`, nunca solo en la carpeta temporal.
