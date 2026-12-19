# Continuar el proyecto desde otra cuenta de Claude (sin perder calidad)

Lo que vive en git viaja solo (código, guiones, `ESTADO.md`, lecciones). Lo que **no** viaja hay que reponerlo:

| Qué | Dónde se repone | Cómo |
|---|---|---|
| Repo | claude.ai/code → nueva sesión | Conectar GitHub con acceso a `FranManuel95/Youtube_Automatizado` (push incluido) y elegir la rama de trabajo (o `main` si ya está fusionada). |
| Entorno de red | Ajustes del entorno (Claude Code en la nube) | Red **limitada** con gestores de paquetes y MCP permitidos, y estos hosts: `api.us.elevenlabs.io`, `elevenlabsusercontent.com`, `www.googleapis.com`, `www.remotion.dev`, `overpass-api.de`, `api.openstreetmap.org`, `commons.wikimedia.org`, `upload.wikimedia.org`, `elevation-tiles-prod.s3.amazonaws.com`, `huggingface.co`, `cdn-lfs.huggingface.co`, `cas-bridge.xethub.hf.co`, `cas-server.xethub.hf.co`, `cdn.hf.co`, `us.aws.cdn.hf.co`. El agente puede proponerlo él mismo si se le pide «configura el entorno». |
| Dependencias | Nada | El hook `.claude/hooks/session-start.sh` instala Python, `.venv-voz`, ffmpeg y Remotion al abrir. |
| Voces | Conector **ElevenLabs** de claude.ai | Conectarlo a la **misma cuenta de ElevenLabs** (las voces de Chispa, Topo y Bit viven allí; IDs en `animacion/public/personajes/voces_mascotas.json`). Con otra cuenta de ElevenLabs las voces cambian. |
| Clave YouTube (radar) | Secreto de red del entorno | Host `www.googleapis.com`, cabecera `X-Goog-Api-Key`. Nunca en el chat. |
| Subida a YouTube | Adjuntar el archivo en el chat | Subir `client_secret_….json` (OAuth de escritorio) como adjunto y pedir «autoriza la subida»: el agente usa `uploader.autorizar_sin_navegador` (enlace → pegas la dirección `http://localhost/?…`). `token.json` no viaja: se re-autoriza en cada sesión nueva. |
| Binarios (mp3/wav/mp4) | No hace falta | Fuera de git. Para re-renderizar un Short viejo sin pagar voces otra vez, guarda tú las carpetas `animacion/public/short-0X/frases/`. |

## Primer mensaje recomendado en la nueva cuenta

> Lee ESTADO.md, MEMORIA.md y CONTINUAR_EN_OTRA_CUENTA.md. Trabaja en segundo plano. Siguiente: el Short que toque, al
> nivel de los Shorts 04, 05 v2 y 07 (apertura en frío), sin gastar créditos sin decirme el coste.

## Listón de calidad (no bajar de aquí)
- Referencias: **Short 04** (emús), **Short 05 v2** (volcán) y **Short 07** (rayo). Lecciones en
  `.claude/skills/short-animado-pro/references/lecciones.md`.
- **Estructura fija** (como los Shorts 01-04): empieza en el **estudio de fondo de color** → portal → la historia →
  portal de vuelta al estudio. Nunca empezar en el lugar de la historia (es incongruente).
- **Gancho**: el suceso **irrumpe en el estudio** desde el fotograma 0 (un rayo cae en el estudio sobre Topo, un
  hipopótamo entra intentando comérselos…), entendible sin sonido, con cifra grande.
- Las tres mascotas desde la frase 1; nada de mascotas en fila mirando (> 3 s); gags físicos sobre Topo;
  persecución/carrera; primeros planos; cifras grandes con golpe; cierre en bucle con «¡CORRE!».
- **Portada** (`output/portadas/portada_NN_tema.png`, fotograma del propio vídeo): el objeto del suceso (volcán, ola,
  nube de rayos, emús, edificio) + la cifra grande + las mascotas reaccionando; nunca el estudio vacío, el portal
  ni un primer plano sin contexto. Referencias aprobadas: 05 volcán, 06 melaza, 07 rayo.
- **Plantilla de retención (dic-2026, obligatoria):**
  1. **Fotograma 0 lleno**: el suceso ya está ocurriendo en el estudio (marcas negativas `"1-30"`) y la pregunta o
     cifra grande ya está en pantalla (`cifra` «7 RAYOS · ¿A LA MISMA PERSONA?»). Nada de fondo vacío ni mascotas entrando.
  2. **Sin tramo muerto**: Bit solo dice «Bip. Ya pasó.» y el portal se los traga al acabar (`absorbe: "2>"`);
     lugar y año en `cartela` al llegar. Para aprovechar una voz ya generada: `animacion/herramientas/recortar_frase.py`.
  3. **Bucle abierto** hacia el s 7-9: `rotulo` sin voz que adelanta lo más loco («ESPERA… LLEGÓ HASTA JAPÓN»).
  4. **Un golpe cada 6-8 s** (cifra gigante, gag sobre Topo o cambio de plano); nunca dos explicaciones de Bit
     seguidas en plano fijo.
  5. **40-45 s**, cierre en bucle con «¡CORRE!» y «¿La próxima? Síguenos».
- **Anti-repetición (dic-2026, obligatoria):** reacciones de la **biblioteca de gags** (`{"tipo": "gag", …}`, tabla en
  `references/mascotas.md`, muestra en `output/gags_muestra.png`) en vez de `golpeado` + `estrellas` siempre. Por vídeo:
  ninguna reacción/efecto/gag > 2 veces, **≥ 2 gags exclusivos de la historia** (`"propio": true`) y nada sobreusado
  (≥ 3 de los 5 episodios anteriores). Chispa y Bit con reacciones propias (`erizada`, `ojos_tapados`, `error404`,
  `antena_chispas`). Lo vigila `scripts/auditar_gags.py` (lo lanza `render_mascotas.sh`).
- Auditoría: ≤ 60 s, −14 ± 1,5 LUFS, pico ≤ −1 dBTP, ningún hueco sin cambio fuerte > 3,0 s.
- **No subir nada a YouTube sin permiso explícito del usuario para ese vídeo concreto.**
- Datos verificados con fuente primaria (skill `fact-check-datos`); revisión humana registrada antes de publicar.
