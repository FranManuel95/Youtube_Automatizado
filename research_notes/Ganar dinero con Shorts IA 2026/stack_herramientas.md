# Stack de herramientas para Shorts faceless con IA (finales de 2026)

> Notas de investigación, 2026-12-13. **Limitación de método:** en esta sesión, WebFetch no pudo llegar a las páginas primarias (developers.google.com, ai.google.dev y framesurfer.com no resuelven en la red de la sesión). Casi todas las cifras salen de resúmenes de búsqueda web de agregadores y blogs, y **muchos de esos blogs venden una herramienta de la competencia**. Cada fuente lleva su marca. Antes de presupuestar o publicar nada, hay que comprobar los precios en la página oficial de cada proveedor (regla 6 del repo: verificar contra fuente primaria).
>
> Marcas de fuente: **[VENDOR]** = escrito por un proveedor sobre su propia herramienta o sobre competidores. **[AGG]** = agregador o revendedor de APIs (a menudo con su propio precio de reventa). **[OFICIAL]** = documentación del proveedor de la plataforma.

## Generación de vídeo IA: calidad, duración de clip, 9:16, precio, API, condiciones comerciales y marca de agua

### Takeaway
A finales de 2026 los generadores con API que se usan de verdad son **Google Veo 3.1** (Standard, Fast y Lite), **Kling 3.0**, **Seedance 2.x** (ByteDance), **Hailuo 2.3** (MiniMax) y, a través de agregadores como fal o kie, otros modelos. **Sora 2 ya no existe:** OpenAI cerró la app el 26-abr-2026 y la API el 24-sep-2026. El clip útil está entre unos 0,05 y 0,40 $/s. Un Short con unos 30 s de metraje generado cuesta aproximadamente 1,5-12 $ antes de regenerar.

### Cited Findings
**Google Veo 3.1 (Gemini API y Vertex)**
- Tarifas de la Gemini API leídas en octubre de 2026: Standard ≈ 0,40 $/s a 720p y 1080p, y 0,60 $/s en 4K. Fast ≈ 0,10 $/s a 720p, 0,12 $/s a 1080p y 0,30 $/s en 4K. Lite ≈ 0,05 $/s a 720p y 0,08 $/s a 1080p — [BenchLM, AGG](https://benchlm.ai/media-pricing/veo); [CloudZero](https://www.cloudzero.com/blog/veo-3-pricing/); [Trezalabs](https://www.trezalabs.com/blog/veo-3-1-api-pricing-through-a-pipeline)
- Hay conflicto entre fuentes: una guía de marzo de 2026 daba Fast a 0,15 $/s. Algunos sitios separan el precio con audio del precio sin audio, y otros revendedores cobran una tarifa plana por vídeo de 4-8 s (Unifically dice "desde 0,075 $/vídeo") — [Unifically, AGG](https://unifically.com/blogs/veo-3.1); [aifreeapi, AGG](https://www.aifreeapi.com/en/posts/veo-3-1-pricing); [OpenRouter, AGG](https://openrouter.ai/google/veo-3.1)
- Ninguna fuente encontrada dice que el formato 9:16 cambie el precio. La tabla oficial de la Gemini API no se pudo abrir. — (gap; ver la sección Gaps)
- **Veo gratis dentro de YouTube Shorts:** desde septiembre de 2025, Veo 3 Fast está integrado en Shorts sin coste. Genera clips de 480p con sonido y un máximo de 8 s, lleva etiqueta visible "AI-generated" y una marca de agua invisible SynthID — [YouTube Blog, OFICIAL](https://blog.youtube/news-and-events/generative-ai-creation-tools-made-on-youtube-2025/); [TechRadar](https://www.techradar.com/ai-platforms-assistants/youtube-shorts-now-lets-you-turn-text-into-8-second-videos-using-veo-3s-ai-magic)

**OpenAI Sora 2 (descatalogado)**
- OpenAI anunció el 24-mar-2026 que discontinuaba Sora "in the consumer app and API" — [Axios](https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app); [CBS News](https://www.cbsnews.com/news/sora-ai-openai-discontinues); [Engadget](https://engadget.com/ai/openai-is-shutting-down-its-sora-video-generation-app-211023358.html)
- Según el centro de ayuda de OpenAI, la app y la web cerraron el 26-abr-2026 y la API el 24-sep-2026. Afecta a la Videos API, sora-2, sora-2-pro y sus snapshots, y OpenAI no indica ningún reemplazo — [OpenAI Help, OFICIAL](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-app-discontinuation); [WaveSpeed, AGG](https://wavespeed.ai/blog/ai-guides/sora-2-api-shutdown-migration-guide/)
- El último precio conocido fue 0,10 $/s para sora-2 a 720p y 0,30-0,70 $/s para Pro — [eesel](https://www.eesel.ai/blog/sora-2-in-the-api-pricing). Una fuente sin verificar dice que Azure OpenAI seguía listando Sora 2 a 0,10 $/s el 30-nov-2026 — [resumen de búsqueda de framesurfer](https://framesurfer.com/blogs/sora-2-pricing) (**no confirmado**)
- Las plantillas de n8n que usan Sora 2 (p. ej. la #10455) están **obsoletas** — [n8n](https://n8n.io/workflows/10455-generate-and-publish-ai-faceless-videos-to-youtube-shorts-using-sora-2/)

**Kling 3.0 (Kuaishou)**
- Precio oficial por unidades (1 unidad = 0,14 $). Va de unos 0,084 $/s a 720p sin audio hasta 0,42 $/s en 4K. Con audio nativo, 720p sube a 0,126 $/s y 1080p a 0,168 $/s. Kling 2.5 Turbo cuesta desde 0,042 $/s (precios de septiembre de 2026) — [renderful, AGG](https://renderful.ai/blog/kling-api-pricing); [seedrouter, AGG](https://seedrouter.ai/blog/kling-3-0-api-pricing)
- Kie AI lo revende un ~10 % más barato (720p sin audio ≈ 0,0755 $/s) — [kie.ai, AGG/revendedor](https://kie.ai/kling-3-0). Krea da cifras más altas: ≈0,88 $ por clip std de 5 s, 1,18 $ en pro y 2,21 $ en 4K — [Krea, VENDOR](https://www.krea.ai/blog/kling-3-0-api-access-guide-pricing-code-examples-for-multi-shot-ai-video)

**Hailuo 2.3 (MiniMax) y Seedance (ByteDance)**
- Hailuo 2.3 cuesta ≈0,07-0,12 $/s sin audio nativo según una comparativa, y ≈0,047 $/s a 720p según otra. Hailuo 2.3 Fast I2V ≈0,042 $/s — [reapi, AGG](https://reapi.ai/blog/hailuo-ai-vs-other-ai-video-generators); [aiapi-pro, AGG](https://aiapi-pro.com/blog/ai-video-cost-per-5-second-2026)
- Seedance 2.0 Fast genera 1080p a ≈0,09 $/s y se describe como "la opción de calidad de producción más barata". Seedance 2.5 tiene audio nativo y cuesta 480p 0,14 $/s y 720p 0,32 $/s (otra fuente: ≈0,231 $/s oficial a 720p) — [Atlas Cloud, AGG](https://www.atlascloud.ai/blog/tips/cheapest-ai-video-generation-api-2026); [hiapi, AGG](https://hiapi.ai/en/blog/ai-video-generation-api-pricing)
- Coste aproximado de un clip de 5 s: Hailuo 2.3 ≈0,31-0,40 $; Seedance 2.0 Fast a 480p ≈0,27 $; Kling 3.0 a 720p sin audio ≈0,42 $; Kling 3.0 a 1080p con audio ≈0,84 $ — derivado de las fuentes anteriores [AGG]
- Guías de migración posteriores al cierre de Sora recomiendan Seedance 2.5, Wan 3.0 o MiniMax H3 — [WaveSpeed, AGG](https://wavespeed.ai/blog/ai-guides/sora-2-api-shutdown-migration-guide/)

**Higgsfield y Canva (observado en esta sesión)**
- En esta misma sesión de Claude Code ya hay conectados servidores MCP de **Higgsfield** (`generate_video`, `estimate_video_cost`, `reframe`, `editing_room_*`, `tiktok_prepare_publish`, `virality_predictor`…) y de **Canva** (`create-video`, `export-design`). Es una observación directa de la lista de herramientas de la sesión, no una fuente web. Higgsfield funciona como agregador de modelos (Kling, Veo, Seedance…) con créditos propios. Sus precios no se investigaron.

### Inferences
- Para el canal del repo (screencast de n8n/Make, inmobiliarias), el vídeo generativo sirve como **B-roll o hook opcional**, no como cuerpo del Short. Veo 3.1 Lite/Fast o Hailuo bastan para eso, y lo más barato es el Veo gratis de la app de Shorts (480p, con etiqueta forzada).
- Cualquier pipeline construido sobre Sora hay que rehacerlo. Conviene no comprometerse con un único proveedor: un agregador (fal, kie, OpenRouter o el MCP de Higgsfield) permite cambiar de modelo sin reescribir código.
- Es razonable presupuestar un factor de regeneración de ×2-3. Los creadores descartan muchas tomas, aunque no encontré cifras publicadas de esa tasa.

### Gaps
- No se pudieron abrir las páginas oficiales de precios (Gemini API, Kling, MiniMax o ByteDance BytePlus). Todas las cifras son de agregadores.
- Falta información verificada sobre el soporte nativo de 9:16 y la duración máxima de clip por modelo (Veo, unos 8 s según el dato de Shorts; los demás, sin confirmar).
- Las condiciones de uso comercial y las marcas de agua visibles en el plan gratuito de Kling, Hailuo y Seedance no aparecieron en los resultados.
- No hay datos de Runway, Pika ni Luma a finales de 2026 (no entraron en el presupuesto de búsqueda).

## Voz IA en español: ElevenLabs y alternativas

### Takeaway
ElevenLabs sigue siendo la referencia. Los planes van de Starter (5-6 $) a Creator (22 $) y Pro (99 $), y la API cobra por carácter (≈1 crédito/carácter; 1.000 caracteres ≈ 1 min). Las alternativas son 3-8 veces más baratas por carácter (Fish Audio S2, AssemblyAI TTS-1, Gemini TTS), pero **no encontré ninguna comparativa específica de calidad en español**: hay que hacer una prueba ciega propia.

### Cited Findings
- Planes de ElevenLabs: Free 0 $, Starter 6 $, Creator 22 $, Pro 99 $, Scale 299-330 $ (las fuentes discrepan), Business 990 $ y Enterprise a medida — [nocode.mba](https://www.nocode.mba/articles/elevenlabs-pricing); [eesel](https://eesel.ai/blog/elevenlabs-pricing); [ElevenLabs API pricing, OFICIAL](https://elevenlabs.io/pricing/api)
- Los créditos incluidos tampoco coinciden: Creator 100k o 121k al mes, Pro 500k o 600k al mes. 1 carácter = 1 crédito en los modelos estándar. El excedente ronda los 0,30 $/min en Creator y 0,24 $/min en Pro (Multilingual v2). El pago anual ahorra ~17 % — [dev.to/techsifted](https://dev.to/techsifted/elevenlabs-pricing-2026-plans-credits-and-api-costs-explained-1549); [smallest.ai, VENDOR competidor](https://smallest.ai/blog/elevenlabs-pricing-plans-cost-what-you-get-in-2026)
- Precio de API por modelo: ≈80 $/1M caracteres en v4, v3 y Multilingual v2, y ≈40 $/1M en v4 Turbo y Flash — [invideo, VENDOR](https://invideo.io/blog/ai-voice-model-pricing/)
- Alternativas: Fish Audio S2 Pro ≈15 $/1M caracteres, con pesos abiertos y opción de autoalojarlo (dato de mayo de 2026) — [rework](https://resources.rework.com/tools/ai-data-infra/best-text-to-speech-apis-2026). Gemini 3.1 Flash TTS Preview cuesta 1 $/1M tokens de entrada y 20 $/1M tokens de audio de salida (otra fuente lo equipara a ≈36,6 $/1M caracteres) — [invideo, VENDOR](https://invideo.io/blog/ai-voice-model-pricing/). AssemblyAI TTS-1 salió en GA el 27-oct-2026 a 15 $/1M caracteres. Speechify Simba 3.5 cuesta 10-15 $/1M — [resumen de búsqueda, varias fuentes](https://fast.io/resources/best-ai-text-to-speech-tools-2026/)
- MiniMax Speech-02-Turbo costaba 60 $/1M y HD 100 $/1M (datos de 2025, probablemente desfasados) — [deepgram, VENDOR competidor](https://deepgram.com/learn/text-to-speech-elevenlabs-alternatives)
- ElevenLabs tiene un **MCP oficial alojado** en `https://api.elevenlabs.io/v1/mcp` con OAuth en el navegador. El repo local anterior está archivado. Hay un conflicto sobre si también orquesta vídeo — [chatcut, VENDOR](https://chatcut.io/blog/elevenlabs-mcp); [Docker Hub mcp/elevenlabs](https://hub.docker.com/r/mcp/elevenlabs)
- Pipelines de bajo coste usan Edge TTS (gratis) o Kokoro TTS en lugar de ElevenLabs — [n8n #17566](https://n8n.io/workflows/17566-render-faceless-vertical-shorts-with-gemini-or-claude-edge-tts-and-ffmpeg/)

### Inferences
- Un Short de 40-50 s lleva unos 600-800 caracteres. El plan Creator (100k créditos) cubre unos 120-160 Shorts al mes, de sobra para 1-2 al día. El repo ya integra ElevenLabs `eleven_v3` (`audio/`), así que mantenerlo es lo más barato en tiempo.
- Fish Audio o AssemblyAI pueden servir de respaldo barato si el volumen crece, siempre que pasen una prueba de escucha en español de España y de LatAm.

### Gaps
- No hay ninguna evaluación independiente de calidad en español para estos motores.
- No se pudo comprobar en la web oficial la cifra exacta de créditos por plan de ElevenLabs a diciembre de 2026.

## Edición automática, subtítulos y montaje de Shorts (cuáles se pueden programar)

### Takeaway
Para un pipeline con agente, lo que de verdad se puede programar es **FFmpeg** (gratis), **Remotion** (código React) y las APIs de render JSON (**Shotstack**, **Creatomate**, **JSON2Video**). Opus Clip y Submagic son apps de suscripción: Opus Clip solo da API completa en el tier Business, y de Submagic no encontré API confirmada. CapCut no apareció con API pública en los resultados.

### Cited Findings
- Shotstack: Starter 39 $ por 250 min (≈0,16 $/min), Pro 99 $ por 750 min y Scale 199 $ por 2.000 min. Otra fuente da 0,30 $/min en PAYG y 0,20 $/min con suscripción — [wireflow](https://www.wireflow.ai/blog/shotstack-pricing); [Shotstack pricing, OFICIAL (página con poco detalle)](https://www.shotstack.io/pricing)
- Creatomate cobra por créditos según píxeles, fps y duración. Desde ≈54 $/mes por 2.000 créditos, y 1 min a 1080p30 ≈ 37 créditos. Es más caro por minuto que Shotstack — [wireflow](https://www.wireflow.ai/blog/creatomate-pricing)
- JSON2Video cobra 1 crédito/s a cualquier resolución: Professional 49,95 $ por 200 min y Startup 99,95 $ por 500 min. Según su web, las voces gestionadas (incluida ElevenLabs) no consumen créditos — [JSON2Video, VENDOR](https://json2video.com/how-to/shotstack-alternative/)
- Opus Clip: Starter 15 $/mes (150 créditos) y Pro 29 $/mes (14,50 $ en anual). La API completa solo está en Business, con precio a consultar — [castmagic, VENDOR competidor](https://www.castmagic.io/blog/opus-clip-pricing); [eesel](https://eesel.ai/blog/opusclip-pricing)
- Submagic: Starter 19 $/mes por 15 vídeos de hasta 2 min. ≈1,27 $/vídeo estimado. No se encontró precio oficial de API — [activepieces](https://www.activepieces.com/blog/submagic-pricing-plans-costs-and-limits-2026.md)
- Remotion: su MCP oficial (`@remotion/mcp`) solo daba acceso a documentación y **se cerró el 26-oct-2026** a favor de Agent Skills. Hay servidores MCP comunitarios que sí renderizan — [tella, VENDOR](https://www.tella.com/blog/best-mcp-servers-for-video-editing); [devmotion, VENDOR](https://devmotion.app/blog/video-editors-with-mcp-server)
- Editores con MCP oficial: Kapwing, Descript, OpusClip, invideo y DevMotion. Shotstack y Creatomate renderizan desde JSON o plantillas — [opus.pro, VENDOR](https://www.opus.pro/blog/best-mcp-servers-for-video); [screenweaver](https://www.screenweaver.ai/blog/mcp-servers-for-video-production)
- Plantillas reales de n8n: (a) imágenes FLUX + clips Kling 2.5 Turbo de 5 s vía fal + ElevenLabs + Shotstack — [n8n #21952](https://n8n.io/workflows/21952-create-narrated-faceless-youtube-shorts-with-openai-flux-kling-and-elevenlabs/); (b) Claude + Shotstack a ≈5 créditos de Shotstack por Short — [n8n #19628](https://n8n.io/workflows/19628-create-faceless-youtube-shorts-with-zvid-elevenlabs-and-openrouter/); (c) Gemini o Claude + Edge TTS + FFmpeg, con el guion a ≈0,0017 $/vídeo usando Claude Haiku — [n8n #17566](https://n8n.io/workflows/17566-render-faceless-vertical-shorts-with-gemini-or-claude-edge-tts-and-ffmpeg/)

### Inferences
- En el entorno Linux cloud, FFmpeg (con subtítulos ASS quemados generados desde los timestamps de ElevenLabs o con Whisper) o Remotion cubren el montaje a coste cero. Encaja con el módulo `editing/` del repo. Shotstack o JSON2Video solo compensan si se quiere evitar mantener el código de render.
- El screencast y el montaje fino en el PC Windows (CapCut o DaVinci) deben seguir siendo manuales, según la regla 7 del repo.

### Gaps
- No se confirmó si existe API o MCP para CapCut ni para Captions.app.
- Los precios oficiales de Opus Clip y Submagic no se pudieron verificar.

## Subida y programación: YouTube Data API v3, TikTok, Instagram y autoposting multiplataforma

### Takeaway
La YouTube Data API permite subir Shorts (no hay endpoint específico: un vídeo vertical corto se trata como Short), pero **los proyectos sin verificar creados después del 28-jul-2020 solo pueden subir en privado** hasta pasar una auditoría de cumplimiento. TikTok aplica la misma regla a los clientes sin auditar. Instagram permite 50 publicaciones por API cada 24 h. Los SaaS de programación (Postiz, Blotato, Metricool) evitan todas esas auditorías porque usan apps ya auditadas.

### Cited Findings
- YouTube `videos.insert`: los vídeos subidos desde proyectos de API sin verificar creados después del 28-jul-2020 quedan restringidos a privado. Para levantar la restricción hace falta una auditoría — [Google videos.insert, OFICIAL (vía resumen de búsqueda)](https://developers.google.com/youtube/v3/docs/videos/insert)
- El coste de cuota es contradictorio: una versión de la documentación da 1 unidad en un bucket aparte de "Video Uploads" y otra da 100 unidades. La guía de auditoría habla de 100 llamadas a `videos.insert` al día por defecto. Ampliar la cuota exige el formulario de auditoría — [Quota and Compliance Audits, OFICIAL](https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits); [formulario yt_api_form](https://support.google.com/youtube/contact/yt_api_form?hl=en)
- Los vídeos bloqueados en privado por una API sin verificar no se pueden apelar: hay que resubirlos — [codewords.ai (blog)](https://www.codewords.ai/blog/automatic-youtube-uploader.md); [singhamandeep (consultora)](https://singhamandeep.com/?p=1462)
- TikTok Content Posting API: con un cliente sin auditar todo se publica en privado, hay un máximo de 5 usuarios en 24 h y la cuenta debe ser privada (si no, devuelve 403). Hace falta una auditoría. Las directrices exigen previsualización, consentimiento expreso y no añadir marcas de agua promocionales — [TikTok Content Sharing Guidelines, OFICIAL](https://developers.tiktok.com/docs/en/content-sharing-guidelines); [Direct Post reference, OFICIAL](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post). Lo publicado sin auditar sigue privado aunque luego se apruebe la auditoría — [bundle.social (VENDOR)](https://bundle.social/blog/tiktok-api-approval)
- Instagram Graph API: 50 publicaciones por API en 24 h móviles (documentación actualizada el 30-jun-2026; una página antigua dice 100) y 400 contenedores en 24 h. Requiere cuenta profesional — [Meta Content Publishing, OFICIAL](https://developers.facebook.com/docs/instagram-platform/content-publishing/); [content_publishing_limit, OFICIAL](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/content_publishing_limit)
- Programadores con API o MCP: **Postiz** cuesta 29 $/mes por 5 canales en la versión alojada, con API y MCP en todos los planes, y se puede **autoalojar gratis**. **Blotato** cuesta 29 $/mes por 5 cuentas con API y MCP incluidos (la prueba de 7 días no incluye la API) y tiene tiers de 97 $ y 499 $. **Metricool** cuesta ≈20-25 $/mes en el tier de entrada, la API REST solo está en tiers superiores (53-77 $ según la fuente) y su MCP funciona en el plan gratis — [Blotato research, **VENDOR, escribe sobre sus competidores**](https://www.blotato.com/research/social-media-agent-pricing); [post2all, VENDOR](https://www.post2all.com/blog/social-media-api-pricing-compared); [ryandoser (posible afiliado)](https://ryandoser.com/blotato-vs-metricool/)
- Postiz documenta su integración con TikTok — [Postiz docs](https://docs.postiz.com/providers/tiktok)

### Inferences
- Para un operador solo, hay dos caminos: (a) pedir la auditoría de la YouTube API (lenta, pero gratis y bajo control propio), o (b) subir a YouTube con un SaaS ya auditado (Postiz alojado o Blotato, unos 29 $/mes) y usar su MCP desde Claude Code. Para TikTok e Instagram, la opción (b) es casi obligatoria.
- Como la regla 1 del repo exige revisión humana antes de publicar, subir en privado o programado y pasar a público a mano encaja bien incluso con un proyecto sin auditar. Aun así, hay que confirmar que un vídeo bloqueado por la restricción se puede pasar a público después: las fuentes dicen que no.

### Gaps
- Coste exacto de cuota de `videos.insert` a diciembre de 2026 (1 frente a 100 unidades) y plazos reales de la auditoría de YouTube y de TikTok.
- No se confirmó que Blotato, Postiz o Metricool publiquen como "Short" de YouTube (en la práctica basta con vídeo vertical de ≤3 min, pero no se verificó).
- Repurpose.io no se investigó.

## Servidores MCP e integraciones con agentes (oficiales y comunitarios); cómo se usan Claude y los agentes en pipelines de Shorts

### Takeaway
Las piezas oficiales que existen son el MCP alojado de ElevenLabs, los MCP de editores (Descript, Kapwing, OpusClip, invideo), los de programadores (Postiz, Blotato, Metricool) y los de agregadores generativos (Higgsfield y Canva, ya conectados en esta sesión). **No hay MCP oficial de YouTube**: hay servidores comunitarios o se usa la Data API directamente. En la práctica, los creadores orquestan con **n8n** y llaman a Claude como un paso más, no lo usan como agente.

### Cited Findings
- No existe ningún MCP oficial de YouTube. El de vidIQ es de vidIQ, y se cuentan unos 11 servidores comunitarios de subida — [devmotion, VENDOR](https://devmotion.app/blog/video-editors-with-mcp-server); [chatforest](https://chatforest.com/guides/mcp-content-creation-podcasting-video/); [vloggingpro](https://vloggingpro.com/ai/mcp/)
- MCP oficial alojado de ElevenLabs (OAuth) — [chatcut, VENDOR](https://chatcut.io/blog/elevenlabs-mcp); [beevaults](https://beevaults.com/elevenlabs-mcp/)
- El MCP de documentación de Remotion se cerró el 26-oct-2026 y fue sustituido por Agent Skills — [tella, VENDOR](https://www.tella.com/blog/best-mcp-servers-for-video-editing)
- MCP de Postiz, Blotato y Metricool — [Blotato research, VENDOR](https://www.blotato.com/research/social-media-agent-pricing); [marketsplash](https://marketsplash.com/best-social-media-schedulers-for-ai-agents/)
- Los flujos publicados que funcionan son plantillas de n8n del tipo guion (Claude, OpenAI u OpenRouter) → voz (ElevenLabs o Edge TTS) → imágenes o clips (FLUX, Kling vía fal) → render (Shotstack o FFmpeg) → subida — [n8n #21952](https://n8n.io/workflows/21952-create-narrated-faceless-youtube-shorts-with-openai-flux-kling-and-elevenlabs/); [n8n #17566](https://n8n.io/workflows/17566-render-faceless-vertical-shorts-with-gemini-or-claude-edge-tts-and-ffmpeg/); [n8n community](https://community.n8n.io/t/generate-faceless-youtube-shorts-with-n8n-script-voice-and-captions/326966). Muchos posts de dev.to del tipo "automatización de 20 $" son contenido promocional — [dev.to ejemplo](https://dev.to/tamayerd/i-was-skeptical-about-ai-video-tools-until-i-tried-this-20-automation-3mdb)
- **Riesgo de política:** la regla del YPP sobre "contenido no auténtico" (contenido masivo o repetitivo, renombrada en julio de 2025) se aplica también a los Shorts monetizados. En 2026 se aclararon tres categorías no monetizables: genérico o repetitivo, insatisfactorio, y personajes IA sobre temas sensibles. Las voces IA sin comentario propio y los formatos muy repetitivos "especialmente en Shorts" pueden quedar fuera — [YouTube Help, OFICIAL](https://support.google.com/youtube/answer/1311392); [TechCrunch jul-2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/); [Gizmodo](https://gizmodo.com/youtube-cant-put-pandoras-ai-slop-back-in-the-box-2000626819); [Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/)
- Desde mayo de 2026, YouTube etiqueta automáticamente el contenido IA fotorrealista que detecte (con C2PA o SynthID) aunque no se declare. En Shorts la etiqueta aparece abajo a la izquierda. YouTube dice que la etiqueta por sí sola no afecta a la recomendación ni a la monetización — [YouTube Blog, OFICIAL](https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/); [9to5Google](https://9to5google.com/2026/05/27/youtube-updating-ai-content-labels/)

### Inferences
- Con Claude Code y MCP, el stack mínimo sería: el CLI propio del repo (`yt-auto`) para guion, audio y packaging; el MCP de ElevenLabs o la integración que ya existe; el MCP de Higgsfield como agregador de vídeo para B-roll puntual; FFmpeg o Remotion en Linux para el montaje; y el MCP de Postiz o Blotato para publicar, siempre con el paso de revisión humana (`HumanReviewLog`) antes de pasar a público.
- La política de contenido no auténtico refuerza la tesis del repo: pipelines 100 % IA con formato repetitivo ponen en riesgo la monetización, y el screencast real más la edición humana son el diferencial.

### Gaps
- No encontré hilos de Reddit de 2026 con costes reales por Short ni listas verificadas de servidores MCP comunitarios de YouTube con repos concretos (los registros Smithery y Glama no se consultaron directamente).

## Coste mensual realista: 1-2 Shorts/día frente a 3-5/semana

### Takeaway
Es una estimación propia, derivada de las cifras de arriba, no una fuente. Con vídeo IA generado, un ritmo de 1-2 al día cuesta unos **160-420 $/mes**, y la partida principal es la generación de vídeo. Con 3-5 a la semana baja a **55-170 $/mes**. Con el formato screencast del repo, sin vídeo generativo, queda en **25-60 $/mes**.

### Cited Findings
- Insumos usados: Veo 3.1 Lite a 0,05 $/s y Fast a 0,12 $/s en 1080p — [BenchLM](https://benchlm.ai/media-pricing/veo); Kling 3.0 a 720p ≈0,084 $/s — [renderful](https://renderful.ai/blog/kling-api-pricing); ElevenLabs Creator a 22 $/mes — [nocode.mba](https://www.nocode.mba/articles/elevenlabs-pricing); Postiz alojado a 29 $ o autoalojado gratis, y Blotato a 29 $ — [Blotato research, VENDOR](https://www.blotato.com/research/social-media-agent-pricing); Shotstack desde 39 $ — [wireflow](https://www.wireflow.ai/blog/shotstack-pricing); guion con Claude Haiku ≈0,0017 $/vídeo — [n8n #17566](https://n8n.io/workflows/17566-render-faceless-vertical-shorts-with-gemini-or-claude-edge-tts-and-ffmpeg/)

### Inferences
Supuestos: unos 30 s de metraje generado por Short, factor de regeneración ×2, voz de unos 700 caracteres, render con FFmpeg (0 $) o Shotstack (39 $). La suscripción a Claude Code no se cuenta.

| Concepto | 1-2/día (~45/mes) | 3-5/semana (~16/mes) | Screencast sin vídeo IA (~16-45/mes) |
|---|---|---|---|
| Vídeo IA (1,5-3,6 $/Short ×2) | 135-325 $ | 48-115 $ | 0 $ (o el Veo gratis de la app de Shorts) |
| Voz ElevenLabs | 22 $ (Creator) | 6-22 $ | 6-22 $ |
| Montaje y subtítulos | 0-39 $ | 0-39 $ | 0 $ (FFmpeg) |
| Publicación multiplataforma | 0-29 $ | 0-29 $ | 0-29 $ |
| LLM de guion por API | <5 $ | <2 $ | <5 $ |
| **Total aproximado** | **~160-420 $** | **~55-200 $** | **~10-60 $** |

- Con "unos cientos de euros", el ritmo de 3-5 a la semana con B-roll IA puntual cabe holgadamente. El de 1-2 al día con vídeo generativo completo consume todo el presupuesto y, además, se acerca al perfil "masivo y repetitivo" que penaliza el YPP.
- Usar Veo 3.1 Lite o Hailuo en lugar de Veo Fast o Kling con audio reduce la partida de vídeo a menos de la mitad.

### Gaps
- No encontré desgloses de coste de creadores reales de 2026 que fueran verificables y no promocionales.
- El tipo de cambio €/$ y el IVA no están incluidos.
