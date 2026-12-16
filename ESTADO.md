# ESTADO — léeme primero (actualizar al final de cada sesión, máx. ~40 líneas)

Última actualización: 2026-12-16

## Qué es esto en una frase
Canal de YouTube faceless de **Shorts animados «¿Qué pasaría si…? Ya pasó»** con tres mascotas (Chispa, Topo, Bit),
hechos por código (Remotion) con voces ElevenLabs y música/sonido sintetizados gratis. El usuario revisa y sube.

## Hecho
- **Canal creado** (dic-2026): «Bip, Ya Pasó» · https://www.youtube.com/channel/UCL5598Kg1yVfNBPoufQJrPQ
  (identificador recomendado `@BipYaPaso`, sin tilde). Branding en `output/canal/` (no en git; regenerar con
  `node animacion/herramientas/marca_canal.mjs`). No creado para niños; subidas en Privado por defecto.
- Shorts 01-04 producidos. Referencias: **Short 03** (diálogo de mascotas) y **Short 04** (modo cine: viajes,
  decorados, persecuciones) → `episodios/short-0X-*/` y `animacion/public/short-0X/episodio.json`.
- Motor de mascotas, modo cine, música sintetizada (`musica_sintetica.py`), auditor, versión inglés, retención.
- Investigación de nichos gratis: `yt-auto competitive radar` (virales de canales pequeños + canales nuevos) y
  `yt-auto competitive canal` (radiografía de un canal). Hallazgo dic-2026: lo que más rinde es lo **cercano al
  espectador** (su país, su cuerpo, su casa), en **series/plantillas** de 35-55 s y con mucho volumen
  (referentes: MapaVerso, Por Dentro De Todo).

## Pendiente del usuario
- Short 04: escuchar frases 7, 12 y 14; comprobar artículos Trove 2315329 y 18516559; registrar revisión humana; subir.
- Guardar la clave de YouTube Data API como secreto de red (host `www.googleapis.com`, cabecera `X-Goog-Api-Key`).

## Siguiente paso propuesto
**Short 05 «¿Y si te sale un volcán en el huerto? Ya pasó» (Paricutín, México 1943)** = capítulo 1 de la serie
«Ya pasó en tu país» (`episodios/serie-ya-paso-en-tu-pais.md`). Guion verificado y storyboard listos en
`episodios/short-05-paricutin/` (12 frases, ~42 s, ~660 créditos de ElevenLabs).
**Esperando la aprobación del guion del usuario.** Después: voces (avisar del coste) → construir mundo `milpa`,
elemento `volcan`, torre/lava, siluetas (~4 h, ver storyboard) → `AGENTS.md` §4.1 pasos 4-7.

## Cómo trabajar sin gastar tokens
- El entorno se instala solo al abrir la sesión (`.claude/hooks/session-start.sh`); `PY_VOZ` ya está definido.
- Lee **solo** la sección de `AGENTS.md` que toque a la tarea y, si hay skill, su `SKILL.md`.
- **No leas** salvo que haga falta: `docs/`, los `.docx` de la raíz, `research_notes/`, `reports/`, `src/` entero,
  `animacion/src/` entero (para el JSON de episodios basta `animacion/src/mascotas/tipos.ts`).
- Para datos (radar, canal, auditor) lee el **resumen impreso**, no los HTML/CSV.
- Al terminar: commit + push en la rama de trabajo y actualizar este archivo (Hecho / Pendiente / Siguiente paso).
