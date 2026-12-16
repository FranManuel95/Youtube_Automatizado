# ESTADO — léeme primero (actualizar al final de cada sesión, máx. ~40 líneas)

Última actualización: 2026-12-16 (noche)

## Qué es esto en una frase
Canal de YouTube faceless de **Shorts animados «¿Qué pasaría si…? Ya pasó»** con tres mascotas (Chispa, Topo, Bit),
hechos por código (Remotion) con voces ElevenLabs y música/sonido sintetizados gratis. El usuario revisa y sube.

## Hecho
- **Canal creado** (dic-2026): «Bip, Ya Pasó» · https://www.youtube.com/channel/UCL5598Kg1yVfNBPoufQJrPQ
  (identificador recomendado `@BipYaPaso`, sin tilde). Branding en `output/canal/` (no en git; regenerar con
  `node animacion/herramientas/marca_canal.mjs`). No creado para niños; subidas en Privado por defecto.
- **Short 07 (Roy Sullivan, 7 rayos) producido y subido en PRIVADO** (`qSNkVb_S1lo`); estrena la «apertura en frío» (el suceso en el fotograma 0). Pendiente de tu revisión: `episodios/short-07-rayo/publicacion.md`.
- Shorts 01-06 producidos. **04, 05 v2 y 06 PÚBLICOS** (04 `yCTIZS-sh9Q`, 05 v2 `KMjz4Pb4HjM`, 06 `zNkkTwdpuIs`); 07 `qSNkVb_S1lo` en privado;
  paquetes en `episodios/short-0X-*/publicacion.md`); pendientes de tu revisión antes de hacerlos públicos. Referencias: **Short 03** (diálogo de mascotas) y **Short 04** (modo cine: viajes,
  decorados, persecuciones) → `episodios/short-0X-*/` y `animacion/public/short-0X/episodio.json`.
- Subida: `yt-auto publish upload VIDEO --episodio short-0X-…` (siempre privado, contenido sintético marcado). En la nube:
  `uploader.autorizar_sin_navegador` (enlace → dirección localhost de vuelta); `client_secret.json`/`token.json` fuera de git.
- Motor de mascotas, modo cine (piezas: `milpa`, `volcan`, `torre`, `jinete`, `edificio`, `northend`, `tanque`, `ola`, `elevado`, `termometro`, `bomba`), música sintetizada (`musica_sintetica.py`), auditor, versión inglés, retención.
- Investigación de nichos gratis: `yt-auto competitive radar` (virales de canales pequeños + canales nuevos) y
  `yt-auto competitive canal` (radiografía de un canal). Hallazgo dic-2026: lo que más rinde es lo **cercano al
  espectador** (su casa, su cuerpo, su día a día), en **series/plantillas** de 35-55 s y con mucho volumen
  (referentes: MapaVerso, Por Dentro De Todo).

- **Short 08 (hipopótamos de Colombia) rehecho con la estructura de los primeros** (estudio con el hipopótamo
  mordiendo a Topo en el fotograma 0 → portal → río → portal → estudio). La versión anterior (`OKF-PNU3J38`, privada)
  arrancaba en el río: bórrala o sustitúyela cuando apruebes la nueva. **No se sube nada sin tu permiso.**
  Paquete: `episodios/short-08-hipopotamos/publicacion.md`. Piezas nuevas: mundo `rio`, `hipopotamo`, `manada`,
  `verja`, `sedal`, `bicho`; sonido de portal sintetizado (ya no depende de `short-04/sonido/portal.mp3`).
- **Shorts 09 (lotería de Sodeto) y 10 (pueblo dormido de Kalachi): guiones verificados**, pendientes de tu OK y
  de las voces (≈ 460 y ≈ 476 créditos). El 09 necesita que confirmes a mano 58268 / 400.000 € en loteriasyapuestas.es.
- Cuenta nueva configurada: entorno «Youtube_Automatizado» (red), plugin ElevenLabs (voces OK), OAuth YouTube.

## Pendiente del usuario
- Short 07: revisar (escuchar «veintitrés», «Bah», «Récord Guinness»), registrar revisión y hacerlo público.
- Short 04: público; falta registrar su revisión humana (`yt-auto publish review short-04-guerra-emus ...`).
- Shorts 05 v2 y 06 revisados y públicos. Primer dato: 50 % se quedó viendo → desde el 07, gancho en frío (suceso en el fotograma 0).
- Si la subida por API queda «Bloqueado (privado)», subir el mp4 a mano (la app de Google no está auditada).
- Guardar la clave de YouTube Data API como secreto de red (host `www.googleapis.com`, cabecera `X-Goog-Api-Key`).

## Siguiente paso propuesto
Revisar el Short 08 (escuchar «hacienda Nápoles», «crías», «zoológico») y hacerlo público. Aprobar guiones y voces
de los Shorts 09 y 10 → animación (decorado `pueblo`). Los Shorts 04/07 usan `portal.mp3`, que no está en esta cuenta:
si se vuelven a renderizar, quitar esa entrada de `sonido.archivos`.

## Otra cuenta / listón de calidad
Ver `CONTINUAR_EN_OTRA_CUENTA.md` (qué reponer: entorno, ElevenLabs, OAuth) y su «Listón de calidad».

## Cómo trabajar sin gastar tokens
- El entorno se instala solo al abrir la sesión (`.claude/hooks/session-start.sh`); `PY_VOZ` ya está definido.
- Lee **solo** la sección de `AGENTS.md` que toque a la tarea y, si hay skill, su `SKILL.md`.
- **No leas** salvo que haga falta: `docs/`, los `.docx` de la raíz, `research_notes/`, `reports/`, `src/` entero,
  `animacion/src/` entero (para el JSON de episodios basta `animacion/src/mascotas/tipos.ts`).
- Para datos (radar, canal, auditor) lee el **resumen impreso**, no los HTML/CSV.
- Al terminar: commit + push en la rama de trabajo y actualizar este archivo (Hecho / Pendiente / Siguiente paso).
