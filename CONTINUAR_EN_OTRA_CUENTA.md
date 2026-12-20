# Continuar el proyecto desde otra cuenta de Claude (sin perder calidad)

Lo que vive en git viaja solo (código, guiones, `ESTADO.md`, lecciones). Lo que **no** viaja hay que reponerlo:

| Qué | Dónde se repone | Cómo |
|---|---|---|
| Repo | claude.ai/code → nueva sesión | Conectar GitHub con acceso a `FranManuel95/Youtube_Automatizado` (push incluido) y elegir la rama de trabajo (o `main` si ya está fusionada). |
| Entorno de red | Ajustes del entorno (Claude Code en la nube) | Red **limitada** con gestores de paquetes y MCP permitidos, y estos hosts: `api.us.elevenlabs.io`, `elevenlabsusercontent.com`, `www.googleapis.com`, `www.remotion.dev`, `overpass-api.de`, `api.openstreetmap.org`, `commons.wikimedia.org`, `upload.wikimedia.org`, `elevation-tiles-prod.s3.amazonaws.com`, `huggingface.co`, `cdn-lfs.huggingface.co`, `cas-bridge.xethub.hf.co`, `cas-server.xethub.hf.co`, `cdn.hf.co`, `us.aws.cdn.hf.co`. El agente puede proponerlo él mismo si se le pide «configura el entorno». |
| Dependencias | Nada | El hook `.claude/hooks/session-start.sh` instala Python, `.venv-voz`, ffmpeg y Remotion al abrir. |
| Voces | Conector **ElevenLabs** de claude.ai | Conectarlo a la **misma cuenta de ElevenLabs** (las voces de Chispa, Topo y Bit viven allí; IDs en `animacion/public/personajes/voces_mascotas.json`). Con otra cuenta de ElevenLabs las voces cambian. Sin `ELEVENLABS_API_KEY` en el entorno, se generan con la herramienta `creative_generate_speech` del conector (modelo `eleven_v3`, 1 toma por frase, todas en un mismo flujo) y se descargan a `animacion/public/short-XX/frases/NN.mp3`; luego `armar_dialogo.py`. ~0,5 créditos por carácter. |
| Clave YouTube (radar) | Secreto de red del entorno | Host `www.googleapis.com`, cabecera `X-Goog-Api-Key`. Nunca en el chat. |
| Subida a YouTube | Adjuntar el archivo en el chat | Subir `client_secret_….json` (OAuth de escritorio) como adjunto y pedir «autoriza la subida»: el agente usa `uploader.autorizar_sin_navegador` (enlace → pegas la dirección `http://localhost/?…`). `token.json` no viaja: se re-autoriza en cada sesión nueva. |
| Binarios (mp3/wav/mp4/png) | Nada | Desde el 18-dic el usuario pidió versionarlos con `git add -f`: voces, `shortXX_final.mp4` y portadas viajan en git. Nunca `token.json`, `client_secret.json` ni `output/_oauth_estado.json`. |

## Primer mensaje recomendado en la nueva cuenta

> Lee ESTADO.md, MEMORIA.md y CONTINUAR_EN_OTRA_CUENTA.md. Trabaja en segundo plano. Siguiente: la próxima historia en
> formato «historia primero» con el gancho reforzado, sin gastar créditos sin decirme el coste.

## Listón de calidad (no bajar de aquí) · actualizado 20-dic

- **Formato vigente: «historia primero»** (decisión del usuario del 19-dic, sustituye a la regla 10 de CLAUDE.md): sin
  estudio, sin portales y sin gags; la historia desde el fotograma 0 y bucle al final con el primer plano.
  Referencias: **Short 22** (Rjukan), **Short 23** (Okene) y **Short 20 v2** (los 33).
  Generador por episodio: `episodios/short-XX-*/generar_episodio.py` (tomas + elementos + sonido) y piezas propias en
  `animacion/src/mascotas/<tema>.tsx` (`rjukan.tsx`, `okene.tsx`, `los33.tsx`).
- **Gancho reforzado (20-dic, recomendación de YouTube Analytics):** el cuerpo retiene hasta ~35 s, pero se desliza al
  principio. Misterio en el fotograma 0; frase 1 de ≤ 2,5-3 s (≤ 9 palabras) sin presentación; corte de plano antes
  del segundo 3. Título #1 = la frase del gancho.
- **Mascotas:** solo en primeros planos cuando preguntan, con el traje del tema (buzo, minero…); Bit narra.
  Personas reales = siluetas sin rasgos.
- **Gráficos sin IA** (el usuario la rechazó: «en los videojuegos se ha hecho siempre sin IA»): vectores SVG a mano y,
  para manos y primeros planos difíciles, **3D por código** en `animacion/src/mascotas/tres/` (Three.js con
  `@remotion/three`, manos WebXR con esqueleto, licencia MIT, en `animacion/public/modelos/manos/`, cel shading y
  contorno). Ojo: en esas manos la palma es −X (derecha) / +X (izquierda): los dedos se doblan hacia la palma.
  Render con `GL=angle`. Mojulo (npm, personajes procedurales) se probó y se descartó: manos de pocos polígonos.
- **Portada:** fotograma del propio vídeo sin subtítulos + recorte de la mascota + cifra grande + sello rojo
  (`episodios/short-XX-*/portada.py`, `animacion/herramientas/portada_kit.py`). Al hacerse público, **reaplicarla**
  con `poner_portada` y poner el comentario con `yt-auto publish comentar` (no funciona en privado).
  **Zona segura obligatoria** (regla 11 de `CLAUDE.md`): cifra a ≥ 330 px de arriba, sello rojo centrado; el kit avisa.
- `render_mascotas.sh` exige al menos un plano `detalle` (auditar_cine).
- Auditoría: ≤ 60 s, −14 ± 1,5 LUFS, pico ≤ −1 dBTP, ningún hueco sin cambio fuerte > 3,0 s.
- **No subir nada a YouTube sin permiso explícito del usuario para ese vídeo concreto.**
- Datos verificados con fuente primaria (skill `fact-check-datos`); revisión humana registrada antes de publicar.
