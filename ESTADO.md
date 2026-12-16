# ESTADO — léeme primero (actualizar al final de cada sesión, máx. ~40 líneas)

Última actualización: 2026-12-16

## Qué es esto en una frase
Canal de YouTube faceless de **Shorts animados «¿Qué pasaría si…? Ya pasó»** con tres mascotas (Chispa, Topo, Bit),
hechos por código (Remotion) con voces ElevenLabs y música/sonido sintetizados gratis. El usuario revisa y sube.

## Hecho
- **Canal creado** (dic-2026): «Bip, Ya Pasó» · https://www.youtube.com/channel/UCL5598Kg1yVfNBPoufQJrPQ
  (identificador recomendado `@BipYaPaso`, sin tilde). Branding en `output/canal/` (no en git; regenerar con
  `node animacion/herramientas/marca_canal.mjs`). No creado para niños; subidas en Privado por defecto.
- Shorts 01-05 producidos (05 pendiente de tu revisión). Referencias: **Short 03** (diálogo de mascotas) y **Short 04** (modo cine: viajes,
  decorados, persecuciones) → `episodios/short-0X-*/` y `animacion/public/short-0X/episodio.json`.
- Motor de mascotas, modo cine (piezas nuevas: mundo `milpa`, `volcan` por fases, `torre`, `jinete`, `edificio`, ceniza, sombrero `paja`), música sintetizada (`musica_sintetica.py`), auditor, versión inglés, retención.
- Investigación de nichos gratis: `yt-auto competitive radar` (virales de canales pequeños + canales nuevos) y
  `yt-auto competitive canal` (radiografía de un canal). Hallazgo dic-2026: lo que más rinde es lo **cercano al
  espectador** (su casa, su cuerpo, su día a día), en **series/plantillas** de 35-55 s y con mucho volumen
  (referentes: MapaVerso, Por Dentro De Todo).

## Pendiente del usuario
- Short 04: escuchar frases 7, 12 y 14; comprobar artículos Trove 2315329 y 18516559; registrar revisión humana; subir.
- Guardar la clave de YouTube Data API como secreto de red (host `www.googleapis.com`, cabecera `X-Goog-Api-Key`).

## Siguiente paso propuesto
**Revisión del usuario del Short 05 «¿Y si te sale un volcán en el huerto? Ya pasó»** (Paricutín, 1943): vídeo en
`short05_paricutin.mp4` (raíz, fuera de git); paquete en `episodios/short-05-paricutin/publicacion.md` (títulos,
descripción con fuentes, lista: escuchar «Bip»/«bueyes», comprobar USGS Bulletin 965-D a mano, casilla IA, registro).
Es el primer episodio de la plantilla de la serie del canal **«¿Qué pasaría si…? Ya pasó»** (hechos de cualquier
sitio, cierre en bucle con la frase 1): `episodios/serie-que-pasaria-si.md` (ideas por tema). Después: Short 06.

## Cómo trabajar sin gastar tokens
- El entorno se instala solo al abrir la sesión (`.claude/hooks/session-start.sh`); `PY_VOZ` ya está definido.
- Lee **solo** la sección de `AGENTS.md` que toque a la tarea y, si hay skill, su `SKILL.md`.
- **No leas** salvo que haga falta: `docs/`, los `.docx` de la raíz, `research_notes/`, `reports/`, `src/` entero,
  `animacion/src/` entero (para el JSON de episodios basta `animacion/src/mascotas/tipos.ts`).
- Para datos (radar, canal, auditor) lee el **resumen impreso**, no los HTML/CSV.
- Al terminar: commit + push en la rama de trabajo y actualizar este archivo (Hecho / Pendiente / Siguiente paso).
