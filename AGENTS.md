# AGENTS.md — Guía para cualquier agente de IA (Claude Code, ChatGPT/Codex, Cursor, Gemini CLI…)

Este archivo es la **fuente única** de cómo trabajar en este repo. **Para empezar sin gastar tokens**: lee
`ESTADO.md` (qué está hecho, qué falta y el siguiente paso), las reglas de §2 y, para un Short nuevo, **`FLUJO.md`**
(otras tareas: §4.2 · skills: §5 · mapa: §7). `CLAUDE.md` contiene las reglas del proyecto.
Al terminar, actualiza `ESTADO.md` en pocas líneas para el siguiente agente.

> Requisito: el agente tiene que poder **ejecutar comandos y editar archivos** en una copia del repo
> (Claude Code, Codex CLI/app, Cursor, Gemini CLI, Aider…). Un chat sin terminal solo puede redactar guiones.

## 1. Qué es este proyecto

Pipeline de producción asistida para YouTube, **faceless** (sin cara ni voz del usuario):

- `src/yt_auto/` — CLI Python `yt-auto` (guiones, audio, publicación, análisis de nichos, cumplimiento).
- `animacion/` — motor de vídeo por código (**Remotion 4 + React**): Shorts animados 9:16.
- `episodios/` — guiones, frases, tablas de verificación y storyboards de cada vídeo.
- `.claude/skills/*/SKILL.md` — **procedimientos** paso a paso (ver §5). Cualquier agente puede leerlos y seguirlos.

Línea de producción activa: canal **«Bip, Ya Pasó»**, Shorts de historias reales de peligro, dibujadas por código. Bit narra y
Chispa y Topo aparecen un momento (3-4 planos en total como mucho). Referencia: Short 27 (`episodios/short-27-niagara/`).

## 2. Reglas que no se rompen (resumen de CLAUDE.md)

1. Responder al usuario **en español**.
2. **Ningún dato sin fuente primaria** (skill `fact-check-datos`): tabla de verificación en `guion.md` antes de generar voz.
3. **Revisión humana obligatoria** antes de publicar (`compliance.HumanReviewLog`). El agente solo sube a YouTube si el
   usuario lo pide para ESE vídeo, y siempre en privado; publicarlo lo hace el usuario.
4. **Nunca** la voz del usuario ni de una persona real. Solo voces sintéticas propias (las de las mascotas).
5. **Servicios de pago** (ElevenLabs, APIs de imagen/vídeo): decir qué sale del equipo y cuánto cuesta **antes** de usarlos.
   No repetir una generación para «reintentar» si ya se cobró.
6. No commitear `.env`, claves ni tokens. Voces, vídeos finales y portadas sí, con `git add -f` (el `.gitignore` los oculta).
7. No trabajar en `main`: usar una rama de trabajo.
8. No automatizar al 100 %: el agente prepara, el usuario revisa y decide (anti «AI slop»).
9. Solo recursos con licencia clara (MIT/Apache/CC0/CC BY/ODbL/dominio público), con atribución si la piden.

## 3. Instalación (una vez por máquina)

**Claude Code en la nube: no hace falta nada**; el hook `.claude/hooks/session-start.sh` instala el núcleo al abrir
la sesión (solo la primera vez o si cambian las dependencias) y define `PY_VOZ`. En local u otros agentes:

Necesita Python ≥ 3.11, Node ≥ 20 y ffmpeg. En Windows, usar **WSL2** (Ubuntu).

```bash
bash scripts/setup.sh            # núcleo: .venv (yt-auto) + .venv-voz (audio) + Remotion
bash scripts/setup.sh --manim    # opcional: Manim · --chatterbox: voz local · --imagen: SDXL local
bash scripts/setup.sh --comprobar
cp .env.example .env             # y rellenar solo las claves que se vayan a usar
export PY_VOZ=$PWD/.venv-voz/bin/python
```

Claves (`.env`, nunca en el chat ni en git):

| Variable | Para qué | ¿Obligatoria? |
|---|---|---|
| `ELEVENLABS_API_KEY` | generar las voces de las mascotas | solo para voces |
| `YOUTUBE_API_KEY` | `yt-auto competitive scan` / `radar` (nichos) | solo para análisis. En la nube: secreto de red del host `www.googleapis.com`, cabecera `X-Goog-Api-Key` (sin `.env`; el cliente usa el modo `proxy`) |
| `ANTHROPIC_API_KEY` / `GEMINI_API_KEY` | funciones de `yt-auto` que llaman a modelos | no para los Shorts |

Variables opcionales: `REMOTION_CHROME` (navegador para renderizar; si no existe, Remotion descarga el suyo)
y `PY_VOZ` (Python del entorno de audio).

## 4. Qué se le puede pedir al agente y cómo hacerlo

### 4.1 «Haz un Short nuevo» (flujo principal)

**Seguir `FLUJO.md` de principio a fin.** Es el único flujo vigente. Con otro agente (sin el conector de ElevenLabs), las voces se hacen con
`$PY_VOZ animacion/herramientas/voces_elevenlabs.py short-XX` (estima) y `--si` (genera, tras el OK); el resto es igual.

### 4.1 bis Formato antiguo: mascotas en el estudio (Shorts 03-16, 18 y 21; NO usar para los nuevos)

Guía completa: `.claude/skills/short-animado-pro/references/mascotas.md`. En resumen:

```bash
# 1) esqueleto
python animacion/herramientas/nuevo_episodio_mascotas.py short-04 tema-corto "Título"
# 2) guion: editar episodios/short-04-*/frases.json  ([pausa_s, "chispa|topo|bit", "texto"])
#    + tabla de verificación en guion.md  → PEDIR APROBACIÓN DEL USUARIO
#    actuación opcional: etiquetas eleven_v3 al inicio de la frase («[laughing] ¡Topo…»); no salen en el subtítulo
# 3) voces (gasta créditos de ElevenLabs: primero estimar y avisar)
$PY_VOZ animacion/herramientas/voces_elevenlabs.py short-04          # estimación
$PY_VOZ animacion/herramientas/voces_elevenlabs.py short-04 --si     # tras el OK del usuario
# 4) diálogo: une frases, quita silencios, tiempos por palabra (Whisper) y boca de cada mascota
$PY_VOZ animacion/herramientas/armar_dialogo.py short-04 --tempo 1.07
#    (¿sobra el final de una frase ya generada? recortarla gratis antes: recortar_frase.py short-04 02 --hasta pasó)
# 5) escena: rellenar animacion/public/short-04/episodio.json (elementos, acciones, golpes, planos de cámara;
#    «modo cine» para viajes: mundos/portal/emús/camión/bandas/cámara lenta/trajes → mascotas.md § Modo cine;
#    música: sintetizada gratis por secciones (sonido.musica) → mascotas.md § Música; solo sonido: remezclar_mascotas.sh;
#    gags: empuja/golpeado/rie/bosteza/orgulloso/enfada/triste + efectos; cuadros de archivo de Wikimedia con licencia
#    comprobada; escenarios de fondo; opcional: efectos y música de ElevenLabs en sonido.archivos/musica_archivo)
#    biblioteca (andar/saltar/nadar…, poses, interacciones, fx, props y vehículos montables, decorados genéricos,
#    transiciones, infografías, paneo/dolly) → mascotas.md § Biblioteca; hojas output/biblioteca_{personajes,elementos}.png
cd animacion && npx tsc --noEmit
# 6) revisión rápida con fotogramas sueltos (mirar la imagen antes de seguir)
node herramientas/hoja_contactos.mjs Mascotas "60,300,600,900,1200,1500" ../hoja.jpg 0.33 6 '{"episodio":"short-04"}'
# 7) borrador para revisar en movimiento (540×960, ~3× más rápido) y, cuando esté bien, render final
BORRADOR=1 bash herramientas/render_mascotas.sh short-04   # → short04_borrador.mp4
bash herramientas/render_mascotas.sh short-04              # → short04_final.mp4 (PERFIL=1: fotogramas más lentos)
# 8) portada DESDE CERO (obligatorio, skill thumbnail-checklist § «Flujo del canal»; ejemplo: episodios/short-18-koepcke/portada.py)
python herramientas/portada_personaje.py short-04 FOTOGRAMA ../output/portadas/recortes/topo_04.png --ajustes ../episodios/short-04-*/portada_personaje.json
python ../episodios/short-04-*/portada.py     # fondo propio + mascota recortada + cifra gigante + sello rojo (portada_kit.py)
```

Versión inglesa: `armar_dialogo.py short-04-en --idioma en` + `public/short-04-en/episodio.json` traducido (ver
`mascotas.md` § «Versión en otro idioma»). Paquete de publicación de ejemplo: `episodios/short-03-diez-dias/publicacion.md`.
Tras publicar, con la curva de retención exportada de Studio:
`python animacion/herramientas/retencion_episodio.py short-04 curva.csv` → caídas ligadas a frase y elemento.

Entregar al usuario el mp4 y una lista de lo que debe comprobar de oído. Apuntar lo aprendido en
`.claude/skills/short-animado-pro/references/lecciones.md`.

Personalidades (mantenerlas): **Chispa** quiere contarlo todo e interrumpe; **Topo** es el sabelotodo mayor que
mete la pata (sus errores los corrige Bit en pantalla en la frase siguiente); **Bit** es el robot verificador («bip»).
Voces: `animacion/public/personajes/voces_mascotas.json` (voice_id de la cuenta ElevenLabs del usuario).

### 4.2 Otras tareas

| Petición | Dónde mirar / qué ejecutar |
|---|---|
| Comprobar los datos de un guion | skill `fact-check-datos` |
| Revisar un vídeo/guion antes de publicar | skill `anti-ai-slop` + `python .claude/skills/short-animado-pro/scripts/auditar_short.py VIDEO.mp4` |
| Títulos para A/B | skill `title-ab-generator` |
| Miniatura | skill `thumbnail-checklist` |
| ¿Este nicho/tema tiene hueco? | skill `niche-validator` + `yt-auto competitive scan --query "…"` → skill `interpretar-scan` |
| Buscar nichos/ideas automáticamente (virales de canales pequeños, canales nuevos que crecen) | `yt-auto competitive radar "búsqueda 1" "búsqueda 2" --formato short` (o `largo`; `--max-subs 250000 --ratio 3 --dias 90 --max-edad 365 --min-vistas-mes 500000 --rpm 0.05`) → panel `output/radar/*.html` + CSV; el agente solo lee el resumen impreso (~200 unidades de cuota por búsqueda, sin IA) |
| Radiografía de un canal de referencia (formato, fórmulas de título, ritmo, tendencia, top/peores) | `yt-auto competitive canal <url, UC… o @handle> [otro…] --rpm 0.05` → panel `output/canales/*.html` + CSV (~13 unidades por canal de 300 vídeos) |
| Subir un Short a YouTube en **privado** (en el PC del usuario; OAuth, 1.ª vez abre el navegador) | `client_secret.json` en la raíz (ignorado por git) → `yt-auto publish upload short05_paricutin.mp4 --episodio short-05-paricutin` (`--prueba` para test). Lee título #1 y descripción de `publicacion.md`, marca contenido sintético; publicar lo hace el usuario en Studio |
| Short documental con mapa/escenas (formato Shorts 01-02) | skill `short-animado-pro` (SKILL.md + `references/stack.md`) |
| Me han desmonetizado | skill `monetization-appeal` (nunca enviar automáticamente) |
| Vídeo largo / pipeline general | `yt-auto pipeline run "<tema>"`, `yt-auto info`, docs `docs/01…07` |
| Escuchar si la voz dice bien el texto | transcribir con faster-whisper (`$PY_VOZ`; decodificar a wav 16 kHz con ffmpeg antes) |
| Animación matemática | Manim en `animacion/manim/` (`.venv-manim`) → webm transparente → `<OffthreadVideo transparent>` |
| Animaciones Lottie gratuitas | `python animacion/herramientas/lottie_bajar.py buscar TEMA` / `bajar URL NOMBRE` |
| Previsualizar en el navegador | `cd animacion && npm run studio` (composición `Mascotas`, prop `episodio`) |

Tests y calidad del paquete Python: `.venv/bin/python -m pytest -q` · `.venv/bin/ruff check src/ tests/`.

## 5. Skills (procedimientos)

Están en `.claude/skills/<nombre>/SKILL.md` y también enlazadas en `.agents/skills/`.
**Claude Code** las carga solo. **Otros agentes**: cuando la tarea encaje con una, abrir su `SKILL.md`
y seguirlo literalmente, incluidos sus `references/` y `scripts/`.

| Skill | Cuándo |
|---|---|
| `short-animado-pro` | cualquier Short animado (incluye la plantilla de mascotas, rúbrica, auditor y lecciones) |
| `fact-check-datos` | cualquier guion con cifras o hechos — **bloqueante** |
| `anti-ai-slop` | antes de publicar |
| `title-ab-generator` | títulos |
| `thumbnail-checklist` | miniaturas |
| `niche-validator` · `interpretar-scan` | elegir nicho/tema con datos |
| `monetization-appeal` | desmonetizaciones |

Skills técnicas de Remotion (oficiales): `animacion/.agents/skills/` (`remotion-best-practices` y demás).

## 6. Herramientas opcionales con integración directa (MCP)

No son necesarias: todo tiene alternativa por script.

- **ElevenLabs** — Claude Code: plugin oficial (`github.com/elevenlabs/plugin`, INSTALL.md) con inicio de sesión en el navegador.
  Otros agentes: `voces_elevenlabs.py` con `ELEVENLABS_API_KEY` (mismo resultado, mismas voces).
  Diseñar voces nuevas: web de ElevenLabs → Voice Design, o la herramienta MCP `creative_design_voice`.
- **Remotion Elements** (componentes listos): `cd animacion && npx remotion elements use <url> --composition ID --yes`
  (si falla la red en entornos con proxy: `NODE_USE_ENV_PROXY=1`).

### Avisos de portabilidad

- Los **voice_id** de las mascotas son de la cuenta de ElevenLabs del usuario: hace falta una API key **de esa misma
  cuenta**. Con otra cuenta habría que rediseñar las voces (Voice Design) y actualizar `voces_mascotas.json`.
- Las voces, los vídeos finales y las portadas de los Shorts 04 al 27 están en git: se pueden volver a renderizar sin gastar créditos.

## 7. Mapa de archivos clave

```
ESTADO.md ← dónde vamos           FLUJO.md ← cómo se hace un Short        MEMORIA.md ← qué funciona y qué se ha decidido
AGENTS.md ← esta guía             CLAUDE.md ← reglas del proyecto         docs/HISTORIAL.md ← detalle de cada Short antiguo
src/yt_auto/                      ← CLI: competitive/ (radar, canal, scan), scripts/, audio/, publishing/, compliance/, analytics/
scripts/setup.sh                  ← instalación       .env.example ← claves
episodios/<ep>/                   ← guion.md, frases.json, generar_episodio.py, planificacion.md, portada.py, publicacion.md
animacion/src/mascotas/           ← motor (tipos.ts documenta el JSON) y dibujos: <tema>_set.tsx, <tema>_planos.tsx,
                                    planos_pintados.tsx (registro), pintura.tsx (ayudas de movimiento y piernas)
animacion/src/short/Muneco.tsx    ← motor de las mascotas (diseños en DISENOS)
animacion/public/<ep>/            ← episodio.json, voz.wav, linea_tiempo.json, envolventes.json
animacion/public/personajes/voces_mascotas.json
animacion/herramientas/           ← voces_elevenlabs.py, armar_dialogo.py, sonido_mascotas.py,
                                    render_mascotas.sh, fotos_planos.mjs + hoja_planos.py (mirar planos), bajar_voces.py,
                                    oir_frases.py, recortar_silencios.py, tiempos.py, margen_voz.py, portada_kit.py, …
.claude/skills/                   ← procedimientos (skills)
```

## 8. Cómo comportarse

- Antes de algo que cuesta dinero o es difícil de deshacer, decirlo y esperar el OK.
- Tras cada cambio visual: hoja de contactos y mirarla. Tras cada cambio de audio: pedir al usuario que lo escuche
  (el agente no oye; la transcripción solo ayuda).
- Entregar siempre: qué se hizo, qué falta que revise el usuario y cuánto se gastó.
- Si el usuario corrige algo, apuntar la lección en `references/lecciones.md` de la skill correspondiente.
