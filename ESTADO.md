# ESTADO — léeme primero (actualizar al final de cada sesión, máx. ~40 líneas)

Última actualización: 2026-12-16

## Qué es esto en una frase
Canal de YouTube faceless de **Shorts animados «¿Qué pasaría si…? Ya pasó»** con tres mascotas (Chispa, Topo, Bit),
hechos por código (Remotion) con voces ElevenLabs y música/sonido sintetizados gratis. El usuario revisa y sube.

## Hecho
- **Canal creado** (dic-2026): «Bip, Ya Pasó» · https://www.youtube.com/channel/UCL5598Kg1yVfNBPoufQJrPQ
  (identificador recomendado `@BipYaPaso`, sin tilde). Branding en `output/canal/` (no en git; regenerar con
  `node animacion/herramientas/marca_canal.mjs`). No creado para niños; subidas en Privado por defecto.
- Shorts 01-06 producidos. **04, 05 y 06 subidos en PRIVADO por API** (04 `yCTIZS-sh9Q`, 05 v2 `KMjz4Pb4HjM` (borrar la v1 `Lf2cN8Kx1Lc`), 06 `zNkkTwdpuIs`;
  paquetes en `episodios/short-0X-*/publicacion.md`); pendientes de tu revisión antes de hacerlos públicos. Referencias: **Short 03** (diálogo de mascotas) y **Short 04** (modo cine: viajes,
  decorados, persecuciones) → `episodios/short-0X-*/` y `animacion/public/short-0X/episodio.json`.
- Subida: `yt-auto publish upload VIDEO --episodio short-0X-…` (siempre privado, contenido sintético marcado). En la nube:
  `uploader.autorizar_sin_navegador` (enlace → dirección localhost de vuelta); `client_secret.json`/`token.json` fuera de git.
- Motor de mascotas, modo cine (piezas: `milpa`, `volcan`, `torre`, `jinete`, `edificio`, `northend`, `tanque`, `ola`, `elevado`, `termometro`, `bomba`), música sintetizada (`musica_sintetica.py`), auditor, versión inglés, retención.
- Investigación de nichos gratis: `yt-auto competitive radar` (virales de canales pequeños + canales nuevos) y
  `yt-auto competitive canal` (radiografía de un canal). Hallazgo dic-2026: lo que más rinde es lo **cercano al
  espectador** (su casa, su cuerpo, su día a día), en **series/plantillas** de 35-55 s y con mucho volumen
  (referentes: MapaVerso, Por Dentro De Todo).

## Pendiente del usuario
- Short 04: escuchar frases 7, 12 y 14; comprobar artículos Trove 2315329 y 18516559; registrar revisión; hacer público.
- Short 05: escuchar «Bip»/«Bah»/«bueyes»; comprobar USGS Bulletin 965-D; registrar revisión; hacer público.
- Short 06: escuchar las palabras dudosas de `publicacion.md` §4; confirmar «pintado de marrón»; registrar; publicar.
- Si la subida por API queda «Bloqueado (privado)», subir el mp4 a mano (la app de Google no está auditada).
- Guardar la clave de YouTube Data API como secreto de red (host `www.googleapis.com`, cabecera `X-Goog-Api-Key`).

## Siguiente paso propuesto
**Revisión del usuario de los Shorts 04-06** (ver Pendiente) y elegir el tema del Short 07 en
`episodios/serie-que-pasaria-si.md` (ideas por tema; cierre en bucle con la frase 1).

## Cómo trabajar sin gastar tokens
- El entorno se instala solo al abrir la sesión (`.claude/hooks/session-start.sh`); `PY_VOZ` ya está definido.
- Lee **solo** la sección de `AGENTS.md` que toque a la tarea y, si hay skill, su `SKILL.md`.
- **No leas** salvo que haga falta: `docs/`, los `.docx` de la raíz, `research_notes/`, `reports/`, `src/` entero,
  `animacion/src/` entero (para el JSON de episodios basta `animacion/src/mascotas/tipos.ts`).
- Para datos (radar, canal, auditor) lee el **resumen impreso**, no los HTML/CSV.
- Al terminar: commit + push en la rama de trabajo y actualizar este archivo (Hecho / Pendiente / Siguiente paso).
