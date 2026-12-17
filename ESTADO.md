# ESTADO — léeme primero (actualizar al final de cada sesión, máx. ~40 líneas)

Última actualización: 2026-12-17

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

- **Short 08 (hipopótamos de Colombia) aprobado por ti y subido en PRIVADO: `L2Kq_usCPh0`** (estructura de los
  primeros + mordisco nuevo). Borra en Studio la versión vieja `OKF-PNU3J38`. **No se sube nada sin tu permiso.**
  Paquete: `episodios/short-08-hipopotamos/publicacion.md`. Piezas nuevas: mundo `rio`, `hipopotamo`, `manada`,
  `verja`, `sedal`, `bicho`; sonido de portal sintetizado (ya no depende de `short-04/sonido/portal.mp3`).
- **Shorts 09 (lotería de Sodeto) y 10 (pueblo dormido de Kalachi): hechos.** 09 subido en PRIVADO (`OUlloleuxUI`); 10 sin subir: YouTube devolvió `uploadLimitExceeded` (límite diario del canal) → reintentar mañana con tu permiso o súbelo a mano.
  `short09_final.mp4` (53,9 s, auditoría OK) y `short10_final.mp4` (58,6 s, auditoría OK) en la raíz; paquetes en `publicacion.md`.
  Decorados nuevos `pueblo`/`estepa` (`animacion/src/mascotas/pueblo.tsx`). El 09 necesita que confirmes a mano
  58268 / 400.000 € en loteriasyapuestas.es.
- **Short 07:** `episodio.json` ya reestructurado (estudio → portal → bosque), pero falta `voz.wav` en esta cuenta:
  regenerarla cuesta ≈ 340 créditos (pendiente de tu OK) o súbeme una copia.
- **Shorts 11 (apagón) y 12 (Filomena): hechos, SIN SUBIR** (`short11_final.mp4` 54,4 s y `short12_final.mp4`
  53,6 s, auditoría OK). Decorado nuevo `ciudad` (apagón/nevada) en `animacion/src/mascotas/ciudad.tsx`.
- **Shorts 13 (meteorito de Cheliábinsk) y 14 (iglesia de Sau): hechos, SIN SUBIR** (`short13_final.mp4` 50,6 s y
  `short14_final.mp4` 53,7 s, auditoría OK). Decorado nuevo `pantano` + `iglesia` (`animacion/src/mascotas/sau.tsx`). 13/14 v2: el suceso se ve (`escenas.tsx`).
- **Shorts 15 (terremoto de Valdivia), 16 (Skylab en Esperance) y 17 (edificio de Indiana Bell movido): hechos, SIN SUBIR**
  (`short15_final.mp4` 46,7 s, `short16_final.mp4` 47,3 s, `short17_final.mp4` 43,1 s; auditoría apta; portadas en
  `output/portadas/portada_1{5,6,7}_*.png`; paquetes en `episodios/short-1X-*/publicacion.md`). Piezas en
  `animacion/src/mascotas/{valdivia,skylab,indiana}.tsx`. Voces ≈1.122 créditos.
- **Shorts 15-17 rehechos con la plantilla de retención** (f0 lleno, «Bip. Ya pasó.», bucle abierto, golpe cada
  ≤ 3 s): `short15_final.mp4` 42,7 s, `short16_final.mp4` 43,2 s, `short17_final.mp4` 38,6 s (las v1 como
  `short1X_v1.mp4`). Sin gastar créditos (`recortar_frase.py`). Plantilla en el «Listón de calidad». **Sin subir.**
- **Biblioteca de gags + anti-repetición (17-dic):** 21 reacciones nuevas con sonido propio (`animacion/src/short/gags.tsx`,
  `{"tipo": "gag", …}`; muestra `output/gags_muestra.png`; tabla en `references/mascotas.md`) y auditor
  `scripts/auditar_gags.py` (lo lanza `render_mascotas.sh`: máx. 2 por reacción, ≥ 2 gags propios, nada sobreusado).
  **Shorts 15-17 v3 rehechos con gags** (0 «golpeado»): `short1X_final.mp4` (42,7 / 43,2 / 38,6 s, auditorías aptas);
  las v2 quedan como `short1X_v2.mp4`. **Sin subir.**
- **Biblioteca de movimiento y elementos (17-dic):** mascotas que andan/corren/saltan/nadan/vuelan/trepan con pasos sincronizados,
  25 poses de cuerpo y actuación, 8 interacciones (choca, abrazo, hombros, pelea…), 12 gags más; 17 efectos `fx`, 41 objetos `prop`
  (vehículos montables con `lleva`), 10 decorados genéricos con luz, 5 transiciones, 7 infografías y paneo/dolly. Todo en JSON,
  con sonido sintetizado y retrocompatible. Hojas `output/biblioteca_{personajes,elementos}.png`, demo `output/biblioteca_demo.mp4`
  (no publicable); guía en `references/mascotas.md` § Biblioteca.
- **Estadísticas sin ir a Studio:** `yt-auto analytics canal [--dias 28]` (contadores en vivo + Analytics: % visto,
  retención a 3 s/50 %/final, subs y tráfico por vídeo; Analytics tarda 1-3 días). Token con permiso de lectura
  autorizado en el canal «Bip, Ya Pasó» (`yt-auto publish autorizar` muestra el canal; ojo: no elegir el personal).
- Canal **verificado por teléfono** (miniaturas personalizadas disponibles). Aun así, el 17-dic la API dio `uploadLimitExceeded` (límite diario): reintento programado a las 23:00 UTC.
- **Medios en git (por petición del usuario, 17-dic):** `short08…14_final.mp4` en la raíz y las voces ElevenLabs
  (`animacion/public/short-08…14/voz.wav` + `frases/*.mp3`) están versionados (añadidos con `git add -f`), para que otra
  sesión pueda re-renderizar o subir sin regenerar voces. Secretos (`client_secret.json`, `token.json`) siguen fuera.
- Cuenta nueva configurada: entorno «Youtube_Automatizado» (red), plugin ElevenLabs (voces OK), OAuth YouTube.

## Pendiente del usuario
- Short 07: revisar (escuchar «veintitrés», «Bah», «Récord Guinness»), registrar revisión y hacerlo público.
- Short 04: público; falta registrar su revisión humana (`yt-auto publish review short-04-guerra-emus ...`).
- Shorts 05 v2 y 06 revisados y públicos. Primer dato: 50 % se quedó viendo → desde el 07, gancho en frío (suceso en el fotograma 0).
- Si la subida por API queda «Bloqueado (privado)», subir el mp4 a mano (la app de Google no está auditada).
- Guardar la clave de YouTube Data API como secreto de red (host `www.googleapis.com`, cabecera `X-Goog-Api-Key`).

## Siguiente paso propuesto
**Retención real (17-dic):** volcán v2 70 % se quedó / 68 % visto; rayo v2 63 %/56 %; melaza 52 %/48 %; emús 50 %/37 % (59 s). Gancho en el estudio + ≤47 s funciona → ver `lecciones.md`. Publicar espaciado (3/día con horas entre medias).
Revisar las v3 de los Shorts 15-17 (gags nuevos; dudas previas: el 17 dura 38,6 s; destello del portal; multa a «NASA» vs «EE. UU.» en el 16) y dar permiso de subida por vídeo.
Revisar el 09 en Studio; subir el 10 cuando se libere el límite (ya tiene tu permiso). Decidir la voz del Short 07 (≈ 340 créditos).
Siguiente tanda: mismo esquema (regla 10) y temas «cercanos al espectador», usando la biblioteca nueva (locomoción, vehículos, infografías) para crear más de cero.

## Otra cuenta / listón de calidad
Ver `CONTINUAR_EN_OTRA_CUENTA.md` (qué reponer: entorno, ElevenLabs, OAuth) y su «Listón de calidad».

## Cómo trabajar sin gastar tokens
- El entorno se instala solo al abrir la sesión (`.claude/hooks/session-start.sh`); `PY_VOZ` ya está definido.
- Lee **solo** la sección de `AGENTS.md` que toque a la tarea y, si hay skill, su `SKILL.md`.
- **No leas** salvo que haga falta: `docs/`, los `.docx` de la raíz, `research_notes/`, `reports/`, `src/` entero,
  `animacion/src/` entero (para el JSON de episodios basta `animacion/src/mascotas/tipos.ts`).
- Para datos (radar, canal, auditor) lee el **resumen impreso**, no los HTML/CSV.
- Al terminar: commit + push en la rama de trabajo y actualizar este archivo (Hecho / Pendiente / Siguiente paso).
