# ESTADO — léeme primero (actualizar al final de cada sesión)

Última actualización: 2026-12-17 (tarde) · Rama de trabajo: `claude/setup-dev-environment-Qa16G` (todo fusionado aquí).

## Qué es esto en una frase
Canal faceless de **Shorts animados «¿Qué pasaría si…? Ya pasó»** («Bip, Ya Pasó», `UCL5598Kg1yVfNBPoufQJrPQ`) con
Chispa, Topo y Bit, hechos por código (Remotion) con voces ElevenLabs y sonido sintetizado. El usuario revisa y decide;
**nada se sube a YouTube sin su permiso explícito para ESE vídeo**.

## TRASPASO A OTRA SESIÓN (17-dic, tarde) — leer entero
1. **Medios en git (excepción a la regla 2, pedida por el usuario):** vídeos finales en la raíz (`short02_stfrancis_v2_3d`,
   `short03_diez_dias_v3`, `short03_ten_days_en`, `short04_guerra_emus`, `short05_paricutin_v2`, `short06_melaza`,
   `short07_rayo_v2`, `short08…17_final.mp4`), TODAS las voces (`animacion/public/<ep>/voz.wav` + `frases/*.mp3`,
   incluida la del 07), sonidos, archivo y `output/` útil (portadas, branding del canal, hojas de la biblioteca, demo,
   radar, `_compliance/human_review.jsonl`). Se añadieron con `git add -f` (siguen en `.gitignore`): para versionar
   uno nuevo, `git add -f RUTA`. Las versiones viejas (`*_v1/_v2`) NO se subieron. Secretos jamás (`token.json`,
   `client_secret.json`, `output/_oauth_estado.json`).
2. **Rehechos con plantilla de retención + biblioteca (no subidos):** 08 hipopótamos 44,6 s · 09 lotería 44,4 s ·
   10 Kalachi 42,8 s · 11 apagón 42,5 s (08 y 09 sin locomoción nueva; 10 y 11 sí). **12 Filomena, 13 Cheliábinsk y
   14 Sau: EN CURSO** en la rama `claude/rehacer-08-14` (lo estaba haciendo un agente de la sesión anterior). Al
   empezar: `git fetch origin claude/rehacer-08-14` y mira su log; si están los commits «Short 12/13/14 v2», fusiónala
   (`git merge origin/claude/rehacer-08-14`) — ojo: los mp4 nuevos NO van en esa rama (solo los JSON): re-renderiza
   con `bash animacion/herramientas/render_mascotas.sh short-1X short1X_final.mp4` y `git add -f`. Si faltan,
   hazlos tú siguiendo el punto 5. Los `short12/13/14_final.mp4` que hay ahora en git son las versiones VIEJAS (50-54 s).
3. **Subidas programadas en la SESIÓN ANTERIOR** (18-dic, privado, con permiso del usuario «Subir 15 16 y 17»):
   15 a las 13:00, 16 a las 18:00, 17 a las 21:30 (hora de España). Disparan en aquella sesión, no en esta.
   **No subas 15-17 desde aquí** sin confirmar con el usuario que esas no se ejecutaron (evitar duplicados; IDs de
   tarea `trig_016YA4aQAVGobQGnhFwL4zhH`, `trig_017nyHPb8wNo4dRGp5yrmXjj`, `trig_011FUuMy3y81ZncfRjfv2262`).
   El 17-dic la API devolvía `uploadLimitExceeded` (límite diario, por las muchas subidas del 16): máx. ~3/día espaciadas.
4. **OAuth YouTube en la nueva sesión:** el usuario sube `client_secret.json` a la raíz; luego `yt-auto publish
   autorizar` → enlace → elegir el canal de marca **«Bip, Ya Pasó»** (NO el personal) → pegar la URL localhost de vuelta
   con `--respuesta`. El comando imprime el canal autorizado: compruébalo. Host `youtubeanalytics.googleapis.com` en la red.
5. **Plantilla obligatoria de cada Short** (detalle en `CONTINUAR_EN_OTRA_CUENTA.md` «Listón» y
   `.claude/skills/short-animado-pro/references/lecciones.md`): f0 lleno en el ESTUDIO con el suceso + tarjeta de
   cifra/pregunta · frase 2 = «Bip. Ya pasó.» (`herramientas/recortar_frase.py`, sin créditos) y portal inmediato ·
   tarjeta «ESPERA…» a los 7-9 s · golpe cada 6-8 s, hueco sin cambio fuerte ≤ 3 s · 40-45 s · vuelta al estudio
   (regla 10) · ≥ 2 gags propios (`"propio": true`), máx. 2 por reacción (`scripts/auditar_gags.py`, lo lanza el render).

## Hecho (resumen)
- Short 08 v3 (hipopótamo redibujado, gancho de persecución) subido en PRIVADO el 17-dic: `8M41AttxoLU` (rama `claude/jolly-davinci-82vjmv`).
- Short 10 con prueba de interacción (pregunta final, título con MAYÚSCULAS, hashtags del nicho): SUBIDO en PRIVADO el 17-dic `2MOjiR_OYOc`
  (la subida programada del 19-dic quedó desactivada). Comparar a los 7 días con 11-14.
  Informe de competencia: `output/canales/informe_competencia_20261217.md`.
- OAuth (17-dic) con acceso completo: youtube, force-ssl, upload, readonly, analytics e ingresos. Comandos nuevos:
  `publish upload … --portada IMG` (pone la portada) y `publish comentar ID "texto"` (fijar solo en Studio: la API no puede).
  Short 08 y 10 ya PÚBLICOS (los publicó el usuario). Comentario-pregunta del canal puesto en los 6 públicos
  (04, 05, 06, 07, 08, 10) el 17-dic; falta fijarlos en Studio.
- Shorts 01-17 producidos. Públicos: 04 emús `yCTIZS-sh9Q`, 05 v2 volcán `KMjz4Pb4HjM`, 06 melaza `zNkkTwdpuIs`,
  07 rayo v2 (ID en Studio). El usuario **borró** 08 (hipopótamos) y 09 (lotería) para rehacerlos.
- **Biblioteca de animación** (17-dic): 11 locomociones articuladas sin patinar, 25 poses, 8 interacciones, 33 gags,
  17 efectos, 41 props (vehículos con `lleva`), 10 fondos con luz, 5 transiciones, 7 infografías, cámara. Guía:
  `references/mascotas.md` §«Biblioteca»; hojas `output/biblioteca_*.png`, `output/gags_muestra.png`, demo `output/biblioteca_demo.mp4`.
- Estadísticas sin Studio: `yt-auto analytics canal [--dias 28]` (escribe `output/analytics/canal_<fecha>.md`).
- Retención real (17-dic): volcán v2 70 % se quedó / 68 % visto; rayo v2 63/56; melaza 52/48; emús 50/37 (59 s).

## Pendiente
- **Agente/sesión:** terminar 12-14 (punto 2); portadas de 08-14 (objeto del suceso + cifra grande + mascotas
  reaccionando) en `output/portadas/`; mejoras de render propuestas y sin aplicar aún (borrador a media resolución
  `--scale=0.5`, quitar la segunda codificación de `render_mascotas.sh` muxeando con `-c:v copy`, perfilar efectos
  lentos, un render a la vez: la máquina tiene 4 núcleos).
- **Usuario:** revisar 08-11 (y luego 12-14) y dar permiso de subida por vídeo; poner portadas a mano (no por API);
  borrar duplicados `Lf2cN8Kx1Lc`, `qSNkVb_S1lo`, `OKF-PNU3J38` (versiones viejas); registrar revisiones humanas
  (`yt-auto publish review …`, nunca sin que lo confirme); fijar comentarios.
- Dudas abiertas: 16 multa «a la NASA» vs «a EE. UU.»; 17 frase 2 suena «Vid»; destello blanco del portal; 17 dura 38,6 s;
  09 confirmar 58268 / 400.000 € en loteriasyapuestas.es.
- En 1-3 días: `yt-auto analytics canal` para validar la plantilla con curvas reales.

## Siguiente paso propuesto
Cerrar 12-14 → enseñar al usuario los mp4 (SendUserFile) → subir espaciado solo con su permiso → medir retención →
siguiente tanda con temas «cercanos al espectador» usando la biblioteca (trayecto en vehículo, una interacción,
1-2 infografías con cifras verificadas).

## Cómo trabajar sin gastar tokens
- El entorno se instala solo (`.claude/hooks/session-start.sh`); `PY_VOZ` ya está definido.
- Lee solo la sección de `AGENTS.md` que toque y el `SKILL.md` de `short-animado-pro`. No leas `docs/`, `.docx`,
  `research_notes/`, `reports/` ni `animacion/src/` entero (para JSON de episodios basta `tipos.ts` + `mascotas.md`).
- ElevenLabs: decir el coste antes y esperar OK (voces: chispa `JXKC6g96nvqwJJ4ZfeLH`, topo `zfAnVqMiY4hPF30s4KLM`,
  bit `UHXz0uB51wGSSDX9prQb`, modelo `eleven_v3`).
- Al terminar: commit + push en la rama de trabajo y actualizar este archivo.
