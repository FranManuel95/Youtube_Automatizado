# Continuar desde otra cuenta de Claude (u otra máquina) sin perder nada

**Primer mensaje para pegar en la sesión nueva:**

> Lee ESTADO.md, FLUJO.md y MEMORIA.md. Trabaja en segundo plano y respóndeme siempre en español. Sigue el flujo de FLUJO.md para el
> próximo Short. Antes de gastar créditos de ElevenLabs, dime el coste y espera mi OK. No subas nada a YouTube sin que te lo pida para ese
> vídeo; cuando lo subas, en privado y marcado como contenido sintético.

Lo que está en git viaja solo: código, guiones, voces, vídeos finales, portadas, herramientas y todo lo aprendido. Lo demás se repone así:

| Qué falta | Quién | Cómo |
|---|---|---|
| **Repo** | usuario | claude.ai/code → sesión nueva → conectar GitHub con permiso de escritura en `FranManuel95/Youtube_Automatizado` y dejar la rama por defecto (`main`): está al día. Si `ESTADO.md` nombra una rama de trabajo más nueva, elegir esa. Pesa unos 2 GB: el arranque tarda. |
| **Programas** | nadie | El hook `.claude/hooks/session-start.sh` instala Python, `.venv-voz`, ffmpeg y Remotion al abrir. En local: `bash scripts/setup.sh` (`AGENTS.md` §3). |
| **Red** | usuario, o el agente si se le pide «configura el entorno» | Red limitada, con gestores de paquetes y servidores MCP permitidos, y los hosts de abajo. |
| **Voces** | usuario | Conector **ElevenLabs** de claude.ai, con la **misma cuenta de ElevenLabs**: Chispa, Topo y Bit son voces diseñadas que viven allí (IDs en `animacion/public/personajes/voces_mascotas.json`). Con otra cuenta no existen: no sirve crear unas parecidas, el canal cambiaría de voz. |
| **YouTube** | los dos | Ver «Autorizar YouTube». `token.json` no viaja: se repite en cada sesión nueva. |

## Hosts que necesita el flujo
- Voces: `api.us.elevenlabs.io`, `elevenlabsusercontent.com`
- YouTube: `www.googleapis.com`, `youtubeanalytics.googleapis.com`, `i.ytimg.com` (para comprobar la portada)
- Whisper (modelo): `huggingface.co`, `cdn-lfs.huggingface.co`, `cas-bridge.xethub.hf.co`, `cas-server.xethub.hf.co`, `us.aws.cdn.hf.co`, `cdn.hf.co`
- Render: `www.remotion.dev`
- Solo a veces (mapas, fotos de archivo, informes, Lottie): `overpass-api.de`, `api.openstreetmap.org`, `elevation-tiles-prod.s3.amazonaws.com`, `commons.wikimedia.org`,
  `upload.wikimedia.org`, `www.gov.uk`, `assets.publishing.service.gov.uk`, `www.sec.state.ma.us`, `lottiefiles.com`, `lottie.host`, `assets-v2.lottiefiles.com`

Para verificar datos en otra web hay que añadir su host o leerla con el buscador.

## Autorizar YouTube (una vez por sesión)
1. El usuario adjunta su `client_secret_….json` (OAuth de escritorio) en el chat. El agente lo copia a la raíz como `client_secret.json` (git lo ignora).
2. `yt-auto publish autorizar` imprime un enlace larguísimo. Sale **partido en varias líneas: unirlo** antes de dárselo.
3. El usuario lo abre, elige **el canal de marca «Bip, Ya Pasó»** (no su cuenta personal), acepta, y pega la dirección `http://localhost/?…` de la página que «no carga».
4. `yt-auto publish autorizar --respuesta "http://localhost/?…"` → debe decir `canal: Bip, Ya Pasó`.

**Nunca en git ni en el chat:** `token.json`, `client_secret.json`, `output/_oauth_estado.json`, `.env`. Los mp4, mp3, wav y portadas sí van en git, con `git add -f`
(decisión del usuario del 18-dic, para que otra cuenta pueda seguir).

## Comprobar que todo funciona (2 minutos, sin gastar créditos)
```bash
python -m pytest -q
python3 episodios/short-27-niagara/generar_episodio.py . && git status --short        # no debe cambiar nada
cd animacion && npx tsc --noEmit
node herramientas/fotos_planos.mjs /tmp/prueba 0.3 nia_f0:35:0 && cd ..                # mirar la foto: el niño, al borde de la catarata
```

## Listón de calidad
Los Shorts **25, 26 y 27**. Mirar `short27_final.mp4` antes de empezar: el siguiente tiene que verse y sonar al menos así.
Otros estilos probados: 3D por código (Short 13, receta en `stack.md` de la skill), 2D pintado (14) y «historia primero» con mascotas (17-24).
