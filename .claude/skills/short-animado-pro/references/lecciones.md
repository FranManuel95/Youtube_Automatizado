# Lecciones aprendidas

Formato: **fecha · episodio/versión** — lo que dijo el usuario (literal, si lo
hay) → causa → regla → dónde quedó aplicada. Las que se repiten se promueven
(ver SKILL.md, "Bucle de mejora").

## Narrativa

- **2026-12 · short-01 v2** — *"lo de los tornillos, que lo pintaron de marrón
  porque goteaba, eso iría antes que cuando estalla, ¿no?"* → la causa iba
  como epílogo y el espectador no la conectaba con la tragedia → **orden
  causal: el defecto antes del fallo** → SKILL.md "Estructura narrativa".

- **2026-12 · short-01 v3** — *"el final queda muy cutre, no cuenta nada"* →
  el cierre solo describía el presente ("hay un parque") sin consecuencia ni
  sentido; el desenlace más fuerte (excusa → juicio → cambio de normas) estaba
  verificado en el piloto y se había quedado fuera por recortar → **el cierre
  responde "¿y qué?": consecuencia o lección + vuelta al gancho para el
  bucle**. Antes de recortar un guion largo, comprobar que no se pierde el
  remate → SKILL.md "Estructura narrativa", rúbrica #11.

- **2026-12 · short-01 v7** — *"no me acaba de gustar el final, lo de la placa
  de la ola que no era de agua"* → repetir literalmente la frase del gancho
  para forzar el bucle suena a truco y diluye el remate tras la consecuencia →
  **última frase = moraleja rotunda y corta (cifra + causa); el bucle se hace
  con la imagen** (vuelve el «21» del gancho con el mismo estilo y la ola
  barre a la pantalla inicial). Dejar 0,7 s de silencio antes de la moraleja y
  ≥ 1 s de cola tras ella para que el último sello se lea.

## Dinamismo

- **2026-12 · short-01 v2** — *"me gustaría que hubiera más escenas o cosas
  más dinámicas"* → 45 s de un único mapa con cámara lenta; el auditor da 0
  cortes fuertes → **cambio fuerte cada ≤ 5 s y animar cada verbo de acción**
  → SKILL.md "Densidad visual", rúbrica #4, `auditar_short.py`.
  Resultado v3: *"Mucho mejor, la verdad."*
- **2026-12 · short-01 v3 (auditor)** — tras el estallido quedan 19,9 s sin
  cambio fuerte (solo mapa) → pendiente: un corte en el "giro" (víctimas
  atrapadas / rescate) y otro en el cierre (placa) → próximo episodio.

## Visual

- **short-01 v5** — el gancho arrancaba con una ilustración estática y fundidos
  (12 s sin cambio fuerte) → **gancho cinético**: algo grande en pantalla desde el
  fotograma 0, la cifra golpea exactamente con su palabra (tiempos de
  `palabras.json`) y el giro ("no era de agua") tiene su propio corte.
- **short-01 v5** — un desenfoque de movimiento aplicado a toda la escena emborronaba
  también el rótulo → la estela solo en la capa que se mueve, nunca en los textos.
- **short-01 v5** — los subtítulos invadían la columna de botones de Shorts → zona
  segura fija (`ZONA_SUBS`) y guía roja en los stills de revisión.

- **short-01 v1** — en los stills, las palabras de los subtítulos se pegaban
  ("MILNOVECIENTOS") → `display:inline-block`, `gap 10px 34px`, padding.
- **short-01 v1** — la melaza tapaba el tanque cuando la voz hablaba de él →
  el elemento del que habla la voz debe verse siempre (bajar opacidad de lo
  que lo tape).
- **short-01 v1** — el parallax 2.5D enseñaba el borde reflejado al final →
  zoom base ≥ 1,10 en `parallax.py`.
- **short-01** — la ilustración de prueba tenía dos tanques (había uno) →
  revisar las imágenes IA contra los hechos, no solo la estética.
- **short-01 v3** — un tanque gris en el mapa contradecía "lo pintaron de
  marrón" → el color de un objeto debe ser coherente con lo narrado.

- **short-01 v6** — las fotos reales de 1919 (dominio público) colocadas en la
  palabra exacta («arrasó», «vías», «atrapó») con flash de magnesio pasan de 14 a 22
  cortes fuertes y dan autoridad real → **material de archivo en el clímax y en las
  consecuencias; el dibujo, para explicar lo que no se fotografió** (el interior del
  tanque, el juicio). Comprobar la licencia en la página de cada archivo de
  Commons: la portada del Globe era CC BY, no dominio público.
- **Entorno** — Commons limita las peticiones (429) a clientes anónimos: reintentar con
  espera y pedir miniaturas (`/thumb/…/1920px-…`) si falla el original.

## Audio

- **2026-12 · short-01 v8 (bloque F)** — el clímax sonaba "plano" aunque el
  golpe era fuerte → **la tensión se construye con contraste, no con volumen**:
  riser (ruido con filtro que se abre + tono ascendente) durante los remaches,
  **0,35-0,4 s de silencio digital total** (música y efectos a cero; la voz ya
  calla) y en la rotura golpe + caída de sub-grave 60→30 Hz (+16 dB bajo 60 Hz
  frente al fondo). Reverb por escena con máscara suave: seca en los cortes de
  papel, amplia en el mapa. Ojo: el sub-grave sube el pico real tras el AAC
  (-0,5 dBTP con limitador 0.75) → limitador final a 0.66 (-3,3 dBTP, -15 LUFS).

- **short-01 v1** — `loudnorm` de una pasada dejó -16,8 LUFS → medir con
  `ebur128` y aplicar ganancia + limitador (`mezclar_short.sh`).
- **short-01 v3 (auditor)** — pico real de +0,2 dBTP tras codificar en AAC con
  el limitador a 0,89 → limitador a 0,75 → -14,4 LUFS / -2,2 dBTP.
- **short-01 v4** — Chatterbox avisó de "forcing EOS" (posible final
  cortado) y no había forma de comprobarlo → `verificar_voz.py` transcribe cada
  frase con faster-whisper y la compara con el guion. Señaló "Coteaba" y "días"
  (por "Goteaba" y "vías") en frases ya aprobadas: pendiente de oído humano.
- **short-01 v4** — un contador de años llegaba a "1 año" cuando la voz decía
  "cinco" → los números animados deben alcanzar su valor en la palabra que
  los dice, no al final de la frase.
- **short-01 v5** — regenerar con otra semilla las frases que Whisper entendía mal
  ("Coteaba", "días") las dejó correctas (13/13 en `verificar_voz.py`). Regla: si
  Whisper falla una palabra, probar otra toma antes de molestar al usuario.
- **short-01 v5** — 65 s → 59,9 s sin quitar contenido: pausas 0,45 → 0,3 s,
  `--tempo 1.04` y una frase compactada; la cola final se acorta porque la última
  pausa ya está en la línea de tiempo.
- Claude no puede escuchar: todo juicio de timbre, ritmo o naturalidad de la
  voz lo da el usuario. Generar solo las frases nuevas (caché de
  `voz_frases.py`) para que el usuario solo tenga que volver a escuchar esas.

## Entorno

- HF Xet bloqueado → `HF_HUB_DISABLE_XET=1` para descargar modelos.
- Overpass API se cae a través del proxy → usar la API oficial de OSM
  (`api.openstreetmap.org/api/0.6/map?bbox=…`).
- Créditos de Higgsfield agotados y el usuario rechazó Kaggle y ElevenLabs:
  no volver a pedirlos; las imágenes siguen siendo el eslabón débil.

## Short 02 · St. Francis v1 (plantilla escenas.json)

- **Plantilla**: un episodio nuevo = `public/short-NN/escenas.json` + escenas nuevas en `src/short/registro.tsx`.
  Las anclas (`{"f": frase, "p": "regex", "fin", "s", "k"}`) se resuelven igual en TS (`short/anclas.ts`) y en
  Python (`herramientas/anclas.py`); `sonido_escenas.py` lee el mismo JSON → imagen y sonido no se desincronizan.
  Whoosh + papel en cada «hoja» y flash en cada foto se añaden solos.
- **Voz**: Chatterbox deja 1-2 s de «basura» a −20/−30 dB al final de algunas frases → `recortar_colas.py`
  (Whisper + corte a 0,15 s de la última palabra). `--compactar 0.6` quita silencios internos largos.
  El verificador normaliza cifras con num2words (400/1928/60 ya no dan falsos avisos).
- **Mapas sin Overpass**: si overpass-api.de corta la conexión, la API oficial de OSM basta:
  `node/{id}/ways` permite seguir un cauce aguas abajo y una costa way a way; bbox diminutos para pueblos.
  Mapa vectorial en SVG (`presa/MapaValle.tsx`) en vez de PNG: nítido a cualquier zoom, etiquetas en pantalla.
- **Auditor y hojas de papel**: una hoja crema que entra sobre fondo crema NO cuenta como «cambio fuerte»
  (scene < 0,22) aunque el ojo sí lo vea. Alternar fondos (noche, azul) en tramos largos de cortes lo resuelve:
  el hueco pasó de 18,4 s a 13,0 s. Pendiente: el tramo 7-20 s (mapa → altura → recrecido → roca), todo papel.
- **Foto vertical**: buscar fotos en álbumes escaneados (Rijksmuseum CC0): una copia vertical recortada llena el 9:16
  sin perder nada.
- **Plano 3D del valle (`Valle3D`, @remotion/three)**: relieve real (Terrain Tiles/USGS, `herramientas/relieve_valle.py`)
  en estilo grabado por shader (papel + sombreado + curvas de nivel). Claves: suavizar el MDT 1 pasada (más = dunas);
  el agua solo donde el terreno queda bajo «lecho + calado» (si no, es una mancha que ignora el valle); cámara baja en
  el cañón que sube hacia el mar. Sin GPU va bien con `--gl=swangle` (render completo 4 min 40 s, igual que sin 3D).
  `relieve.bin` e `inundacion.png` no van a git: se regeneran con el script.
- **Generador local (SDXL + Lightning, CPU)**: ~30-40 s por imagen, 0 €. Cargar en bfloat16 con `torch_dtype`
  (en diffusers 0.35 `dtype=` se ignora y carga float32 → sin memoria). Ignora «no props / fondo blanco» a menudo:
  elegir semilla y limpiar al recortar. No sirve para mapas ni datos (inventa continentes).
- **Marioneta desde una imagen**: borrar la boca original con un degradado de piel (el inpaint de OpenCV arrastra
  líneas de tinta) y dibujar la boca en SVG; la cabeza separa bien rotando ±3° si el cuerpo conserva una franja de solape.
- **Personaje en poses (no marioneta)**: recortar el diseño y girar brazos queda «a negasto» (rechazado). Funciona
  generar cada pose entera con ControlNet OpenPose (xinsir, CN 1.0) + IP-Adapter Plus (0.55) y **la misma semilla y
  prompt base** para todas: con semilla 7 la ropa no cambia; con otra semilla (3) la chaqueta cambiaba de color.
  SDXL no dibuja un índice señalando (pone un objeto en la mano): evitar «señalar», usar «presenta» (palma abierta).
  «Reposo» con el brazo colgando sacaba dos bastones: mano sobre la barriga lo arregla. Memoria: codificadores en un
  proceso y UNet+ControlNet en otro (juntos no caben en 14 GB). Bocas: inpaint solo de la boca a 2x sobre recorte de la
  cara y pegado con máscara suave → fuera de la boca píxeles idénticos (sin parpadeo). Boca por picos de la voz, no por
  umbral fijo: con umbral se quedaba abierta medio segundo seguido.
- **Personaje: vectorial por piezas > imagen de IA**. El topo de SDXL (marioneta o poses) se rechazó: manos cortadas,
  poses rígidas, cara que cambia. Open Peeps (vectorial, CC0) cambia de pose y de cara sin cortes. Ojo al encuadre:
  `react-peeps` encuadra un busto (viewBox 850x1200); para cuerpo entero usar ~1460x2760 o la mano que señala se sale.
- **Remotion 4.0.539 → 4.0.550** (para Elements): Short 02 renderiza igual (comprobado con hoja de contactos).


## Short 03 · diez días (dic-2026) — primer episodio con las tres mascotas

- **Diálogo multipersonaje**: una frase por línea en `frases.json` (`[pausa, personaje, texto]`), una llamada
  ElevenLabs por frase con la voz guardada (`voces_mascotas.json`), `eleven_v3`, 1 toma. ~0,5 créditos/carácter.
- **Bajar de 60 s sin recortar guion**: quitar silencios de cada frase, solapes negativos (-0,1 s) donde un
  personaje interrumpe (queda más cómico) y `atempo=1.07`. 65,4 s → 59,9 s.
- **Boca por personaje**: una envolvente por mascota (solo sus frases) → nadie mueve la boca cuando habla otro.
- **Quién habla**: el que habla crece (+0,08 de escala con muelle) y el fondo cambia al color de su turno:
  cambio fuerte de plano en cada turno sin cortar la escena.
- Subtítulos con `-webkit-text-stroke` gordo empastan las letras: usar contorno con `textShadow` (16 direcciones).
- Transcribir con faster-whisper: PyAV falla al abrir mp3 → decodificar con ffmpeg a wav 16 kHz y pasar numpy.

## Short 03 v2 · «más top» (dic-2026) — actuación, gags, cámara, palabra a palabra, archivo

- **Actuación de voz**: etiquetas de eleven_v3 al inicio de 6 frases (`[clears throat]`, `[scoffs]`, `[proudly]`,
  `[laughing]`, `[yawns]`, `[gasps]`): 146 créditos. La risa y el bostezo suenan de verdad, pero suman ~2,4 s →
  hubo que apretar pausas (Chispa se ríe *encima* de Topo: solape −0,4 s) y subir a `--tempo 1.09`. 62,4 s → 59,6 s.
- **Subtítulo palabra a palabra**: `armar_dialogo.py` pasa cada frase recortada por faster-whisper (`small`) y alinea con
  el texto del guion (`alinear_palabras.py`). Cada palabra entra con un pequeño «pop» justo cuando se dice.
  La API de ElevenLabs también devuelve tiempos por palabra (`words`), pero sin el recorte/tempo aplicados.
- **Cámara**: primeros planos con corte en gancho y remates; la cara se encuadra en el tercio bajo (`cab − 330/zoom`)
  para no quedar debajo del subtítulo. El grafismo va en capa fija (no se acerca) y los efectos en el mundo.
- **Gags físicos**: el empujón (frase 4) y el sello «MITO» que deja a Topo con ojos en espiral y estrellas (frase 12)
  son lo que más «cartoon» se siente. Cada gag = acción + efecto + sonido.
- **Archivo real**: 3 obras de Wikimedia (Pulzone, Juan de la Miseria, Hogarth) con crédito en pantalla. Commons limita
  descargas: miniaturas 1280px, 1 cada 20-60 s, reintentos con espera; el original de la bula daba 429 y la miniatura 400.

## Short 03 v3 · nivel 2 y 3 (dic-2026) — boca, escenarios, sonido real, inglés, retención

- **Visemas**: una forma de boca por letra (A/E/I/O/U/M/F) vende más el diálogo que la boca por volumen, sobre todo en
  primeros planos. Coste cero: sale de los tiempos por palabra que ya calculamos.
- **Expresiones nuevas** `enfada` (Bit corrigiendo) y `triste` (Topo tras el «MITO») dan el contrapunto emocional
  que faltaba entre gag y gag.
- **Escenarios** de silueta al 15 % de opacidad: sitúan cada bloque (Ávila, Roma, pueblo inglés) sin competir con el
  grafismo. Uno por bloque del relato.
- **Sonido ElevenLabs** (gallo, campanas, multitud, ronquido + música de 60 s ≈ 470 créditos): mucho más rico que el
  sintetizado; mantener la automatización (hueco antes del golpe fuerte) y volumen de música ≈ 0,3 bajo la voz.
- **Auditor**: los zooms con muelle no cuentan como «cambio fuerte»; en frases largas hay que volver al plano general
  con `corte`. Al arreglar un hueco puede aparecer otro (v3: 37,9 s arreglado → apareció 6,4 s en la frase de Topo).
- **Inglés**: el mismo guion dura ~8 % más; tempo 1,14 y pausas mínimas para quedarse en 60 s. Las marcas `N+k`
  se escalan por la duración de cada frase y se fijan a mano las ligadas a una palabra. Los rótulos ingleses son más
  largos: revisar solapes en la hoja de contactos.
- **Retención**: `retencion_episodio.py` liga cada caída a frase, plano, actuación y elementos. Pendiente de datos
  reales tras publicar.

## Short 04 · Guerra de los Emús (dic-2026) — modo cine

- Formato «viajan dentro»: las mascotas caen en 1932 por un portal, disfrazadas. Piezas nuevas en `src/mascotas/cine.tsx`
  (decorado con parallax, emús/bandadas, portal, camión, ametralladora, onomatopeyas, partículas, bandas, cartela) y trajes
  en `Muneco.tsx`. Documentado en `mascotas.md` § «Modo cine».
- Dejar pausas sin diálogo (portal 0,9 s, persecución 0,45 s) **antes** de sintetizar: con tempo 1.12 la voz terminó a 58,3 s.
- Fallos vistos en la hoja de contactos y corregidos: onomatopeyas descentradas (contenedor sin ancho → `width: 0`),
  cartela demasiado ancha, emú jefe con la cabeza agachada picoteando (el jefe no picotea), bandada que llegaba tarde al plano,
  emú del gancho demasiado rápido (movimiento con muelle → bandada lineal de 1).
- Coste ElevenLabs del episodio ≈ 975 créditos (voces 483, efectos 41, música 450).
- Coste: la música ElevenLabs (450) era casi la mitad del episodio → el usuario eligió **música sintetizada gratis**
  (`musica_sintetica.py`, secciones por estilo y nivel). El Short 04 final ya usa esta música. Objetivo: ~500 créditos por
  episodio (solo voces + efectos nuevos).
- Para imitar una pista de referencia sin pagar: analizarla con librosa (tempo, tonalidad, acordes cada 2 s, % de energía
  por bandas) y ajustar el estilo sintetizado hasta parecerse. Primer intento de `epica`: 64 % de energía < 120 Hz
  (taikos y bajo) frente al 25 % de la referencia, que tiene su peso en 500-1000 Hz (cuerdas y metales).
- Revisión del usuario (Short 04): (1) sobran las etiquetas con el nombre encima del subtítulo → `"nombres": false`;
  (2) una voz puede traer pausas largas grabadas dentro de la frase (Bit se quedaba 1,2 s callado entre «Con» y «dos
  soldados») → `armar_dialogo.py` acorta ahora a 0,3 s todo silencio interno > 0,45 s (`--pausa-max`) y hay que
  revisar las marcas «N+x» que dependan de palabras de esa frase; (3) los emús parecían flotar: el bote del cuerpo
  arrastraba las patas → la cadera sigue al cuerpo y el pie se queda en el suelo; en el camino, la bandada va en
  `y ≈ suelo + 170` (sobre la carretera).

## Short 05 · Paricutín (dic-2026) — primer episodio de la plantilla fija

- **La serie es la del canal** («¿Qué pasaría si…? Ya pasó»), con hechos de cualquier sitio: no enmarcar por países ni
  cerrar con «mañana otro…» (promete un ritmo de subida que no controlamos). Cierre bueno = **bucle con la frase 1**
  devolviendo la situación al espectador («Así que si tu huerto empieza a temblar… ¡corre!»). Plantilla en
  `episodios/serie-que-pasaria-si.md`.
- Corto de verdad: 12 frases y ~115 palabras → 41,4 s de voz con tempo 1,1. Coste de voces ≈ 355 créditos en total
  (incluidos ~26 de una frase 12 descartada): **cambiar el cierre antes de sintetizar**.
- Piezas nuevas reutilizables: mundo `milpa`, `volcan` con `fases` (0 grieta · 1 montículo · 2 cerro con bombas ·
  3 cono con lava; cada fase con `dur` en fotogramas, `dur: 1` = corte), `edificio` (escala), `torre` (campo de lava),
  `jinete` (silueta con bueyes), partículas `ceniza`, traje `paja`. Sonidos sintetizados nuevos: retumbo por fase del
  volcán, galope del jinete, siseo para onomatopeyas «¡FS…!».
- Lo que el horizonte esconde: todo lo que nace en el suelo del fondo (`y ≈ suelo - 330`) queda **detrás de las
  cabezas** a zoom 1. La grieta y el montículo solo se veían al apartar a Bit (`movimientos`) y poner el volcán en el
  hueco entre dos mascotas. Para enseñar algo del fondo (la torre) con subtítulos en y 880: plano con `zoom` ~1,3 y
  `y` ~770, que baja a las mascotas fuera de cuadro.
- Rótulos de referencia de escala («10 PISOS») chocan con los subtítulos: mejor que el dibujo se explique solo y la
  frase lo diga.
- El mismo volcancito en la frase 1 y en la 12 hace que el bucle se note.

## Short 06 · Melaza de Boston (dic-2026)

- **Mascotas desde la frase 1**: el motor hace entrar a cada mascota justo antes de su primera frase; si una no habla
  hasta tarde (Topo en el 05), no aparece en el arranque. Poner `reparto.<mascota>.aparece: "1"` para Chispa y Topo;
  Bit puede seguir entrando en su «Bip. Ya pasó» como gag.
- Piezas nuevas reutilizables: mundo `northend` (calle de 1919 con tren elevado), `tanque` con `fases` (0 entero ·
  1 marrón con goteras · 2 remaches · 3 reventado), `ola` (frente que avanza de `de_x` a `a_x`, `espesa`, `delante`),
  `elevado` que se dobla (`dobla`), `termometro`, `bomba` tachable (`tacha`), partículas `melaza`.
- Rótulo bajo un `contador`: el contador ocupa hasta y ≈ 620 con su etiqueta; un rótulo extra va en y ≈ 720 (en 560
  pisaba «PERSONAS MURIERON» y en 800 rozaba los subtítulos).
- Tono con víctimas reales: frases 8-9 sin gags, banda negra + cámara lenta en la cifra de muertos.
- Producción interrumpida a mitad: guardar el trabajo parcial con commit (tsc limpio) para que otra sesión lo retome.
## Short 05 v2 (Paricutín) — de «espectadores» a «protagonistas» (dic-2026)
- El usuario notó que el 05 no llegaba al nivel del 04 sin saber por qué. Causa medida en la hoja de contactos: las
  mascotas **miraban el volcán en fila ~25 s**. Regla: en cada frase, al menos una mascota *le pasa algo* (gag, golpe,
  huida) además de reaccionar; la amenaza tiene que **alcanzarlas** (lava a los pies, piedra en la cabeza), no quedarse al fondo.
- Piezas nuevas en `animacion/src/mascotas/volcan2.tsx`: `cifra` (número gigante con onda, sustituye a contadores
  pequeños), `lava` (río que persigue), `tapon` (gag del sombrero que tapa la grieta y sale disparado), `cae` (piedra que
  rebota / sombrero que vuelve a la cabeza). Reparto: `espejos` para girar a una mascota (Bit huye en la misma dirección).
- Persecución barata como en el 04: mascotas con `corre` en el sitio + `mundos.viaje` (travelling) + bandas de cine +
  amenaza que entra por detrás (`lava` con `capa: "mundo"`). Plano con `quien` para que el subtítulo no tape la cara.
- Gag encadenado = memoria del espectador: el sombrero que sale volando en la frase 6 cae en la cabeza de Topo en la 7.
- Resultado: 26 cortes (antes 17), hueco máximo 2,8 s (antes 5,0 s), sin gastar créditos (mismas voces).

## Short 07 · Roy Sullivan, 7 rayos (dic-2026)

- **Estructura fija: estudio → portal → historia → portal → estudio. El gancho irrumpe EN el estudio; nunca abrir
  en el lugar de la historia.** (v1 del 07 abría en el bosque de la tormenta, luego pasaba al estudio y volvía a
  teletransportarse: incoherente, el usuario la rechazó.) Dato real del canal: en el primer Short publicado solo el
  50 % se quedó (fotograma 0 = Chispa quieta sobre el fondo amarillo). Solución v2: frase 1 en el estudio de color,
  pero el suceso entra en él desde el fotograma 0 (pieza `nube` de tormenta que irrumpe y le cae el rayo a Topo: pelo
  de punta, humo, cifra gigante «7 RAYOS», temblor de cámara). Frase 2: Bit «Bip. Ya pasó… Abriendo portal» → portal
  → historia; cierre por el portal de vuelta al estudio. Sirve para cualquier tema («el hipopótamo entra en el
  estudio intentando comérselos»). El primer fotograma tiene que entenderse sin sonido.
- Truco técnico: para que el fotograma 0 ya esté «en marcha», las marcas pueden ser negativas: `aparece: "1-30"`
  (la caída de las mascotas ya terminó), impacto del rayo en `"1-7"` (rayo visible + destello que parpadea) y
  `cifra` desde `"1-10"` (si empieza justo en 0 su golpe de escala la deja cortada o invisible). `poner()` recorta los
  sonidos que empiezan antes del vídeo. Ojo: 0,15 s × 30 = 4,5 → Python redondea a 4 y JS a 5.
- Piezas nuevas en `animacion/src/mascotas/rayo.tsx`: `nube` (tormenta que irrumpe con lluvia y `destellos` en las
  marcas de los rayos; `capa: "mundo"`), mundo `bosque` (tormenta con lluvia y relámpagos lejanos),
  `rayo` (impactos sobre `quien` o en x/y, destello, `delante`), `rascacielos`, `torre_vigia` (`fuego`), `silueta`
  (corre/pesca), `vineta` (montaje de cómic con impacto en una parte del cuerpo) y `chamusca` (pelo de punta, hollín,
  humo; dale `hasta` antes de un `sale`, porque no sigue a la mascota cuando se va). Traje `guardabosques`.
  Sonido: `trueno`, `chisporroteo`, `fuego`.
- Montaje de viñetas: filas arriba (y 190-750) y abajo (y 1065-1625) dejan libre la franja de subtítulos.
- El detector de cortes no siempre cuenta un cambio de zoom suave: en tramos de estudio, cortes cada ≤ 1 s.

## Datos reales de retención (Ask Studio, 17-dic-2026, primeras horas)

| Short | Duración | Se quedaron viendo | % medio visto | Estructura |
|---|---:|---:|---:|---|
| 05 v2 volcán | ~45 s | **69,9 %** | **67,9 %** | gags + persecución + cifras gigantes |
| 07 v2 rayo | 42 s | 63,3 % | 56,1 % | el suceso irrumpe en el estudio en el fotograma 0 |
| 06 melaza | ~45 s | 51,7 % | 47,7 % | arranque antiguo |
| 04 emús | 59 s | 50,0 % | 36,7 % | arranque antiguo, casi 1 min |

Conclusiones: (1) el gancho en el estudio desde el fotograma 0 + acción física sube ~15-20 puntos el «se quedaron
viendo»; (2) a partir de ~50 s el % visto cae en picado: objetivo 40-47 s; (3) publicar con horas de separación,
no dos a la vez (compiten por la misma audiencia de prueba).

## Plantilla de retención (aplicada a 15, 16 y 17 · dic-2026)

1. **Fotograma 0 lleno**: suceso en marcha en el estudio + pregunta/cifra grande (`cifra` desde `"1-30"`, `sub`
   ≤ ~20 caracteres: «EL MÁS FUERTE JAMÁS MEDIDO» se sale por los lados). Si algo cae, arranca su caída antes de 0
   para que en f0 se vea en el aire y no detrás del cartel (caída cuadrática: a los 10/14 ya va por la mitad).
2. **«Bip. Ya pasó.» y portal**: sello «¡YA PASÓ!» arriba (`y` 250) y portal debajo (`y` 640) para que no se tapen;
   `absorbe: "2>"`, `escupe` y cambio de mundo en `"3-2"` (la absorción dura 14 fotogramas; con 0,6 s de pausa
   cabe justo); `cartela` desde `"3+6"`, cuando el portal ya se cerró (`hasta: "3+8"`). Sin zoom a Bit en la frase 2.
   Ahorro: 3,5-4,5 s por Short. `recortar_frase.py EP 02 --hasta pasó` recorta la voz vieja sin gastar créditos.
3. **Bucle abierto** `rotulo` (`y` 300, fondo amarillo) entre `"3+66"` y `"4"` (s ~7), sin voz; vigilar que no lo
   tape un `bocadillo` con la cámara en primer plano.
4. **Golpes**: el detector de cortes (umbral 0,22) no ve un zoom 1,0→1,3 ni zooms sobre fondos oscuros (noche):
   ahí usar zoom ≥ 2 a una mascota de color vivo (Chispa) o alternar sujeto. La auditoría ya avisa > 3,0 s.
5. **Duración**: 15 → 42,7 s, 16 → 43,2 s; el 17 se queda en 38,6 s (no se rellenó con pausas: sería tramo muerto).

## Anti-repetición (dic-2026)
El usuario detectó que Topo reaccionaba siempre igual (`golpeado` ≈ 6 veces por vídeo, con `estrellas`/`gota`): eso
huele a plantilla (riesgo de «contenido inauténtico») y aburre. Regla: biblioteca de gags (`src/short/gags.tsx`, 21 gags
con sonido propio), máx. 2 usos por reacción/efecto/gag y vídeo, ≥ 2 gags `"propio": true` ligados a la historia, nada
sobreusado en los últimos 5 episodios. `auditar_gags.py` lo comprueba antes del render.

## Historia primero (19-dic-2026 · Short 17 v5)
Usuario (literal): «nos centramos mucho en los personajes cuando lo importante son las historias» y «quitamos lo del
portal al final también, nos dejamos de las tonterías de topo y contamos mucho más lo de la historia».
Causa real: en emús, melaza y volcán la curva pierde 33-46 puntos entre los segundos 4 y 9, justo en el ritual de
mascotas («Bip. Ya pasó… Abriendo portal»), casi tanto como en todo el resto del vídeo.
Regla nueva (en prueba con el 17 v5; si funciona, pasa a CLAUDE.md regla 10 y a `mascotas.md`):
- fotograma 0 = el suceso; sin estudio, sin portales, sin gags ni vestuario;
- se cuenta el PROCESO en orden causal (por qué → idea → cómo → obstáculo → giro final) y el último plano repite el
  fotograma 0 para el bucle;
- Bit narra; Chispa pregunta lo que se preguntaría el espectador; Topo, como mucho una pregunta seria;
- render con `SIN_AUDITAR_GAGS=1` (la regla de ≥ 2 gags propios no aplica a este formato).

## Personas y acabado de decorados (20-dic-2026 · Short 24)
Usuario (literal): «Hay q mejorar más los gráficos de personas y en general tdo».
Causa real: las personas eran palotes (cápsulas sin cara ni manos, cabeza-círculo) y los decorados, planos de color
sin luz, sombra ni textura; al lado de las mascotas, muy trabajadas, se notaba la diferencia.
Regla nueva (aplica a toda historia):
- **personas** solo con `src/mascotas/persona.tsx` (`Persona` + poses `POSE_PIE`, `poseAnda`, `POSE_SENTADO`,
  `POSE_CABIZBAJO`, `POSE_SUJETADO`, `POSE_ABRAZA`…): contorno único por grupo, sombreado cel, cara genérica con
  expresión y parpadeo, pelo, ropa y calzado. Cara genérica, nunca un retrato de la persona real;
- **decorados** con `src/mascotas/acabado.tsx`: `Nube`, `RayosLuz`, `Destellos`, `Grano`, `Neblina`, `SombraSuelo` y
  `MataPrimerTermino`, para que todo plano tenga luz, sombra en el suelo, textura y al menos dos capas de profundidad;
- la figura por defecto mira a la IZQUIERDA; con `espejo`, las x de la pose se invierten: en un abrazo, la figura en
  espejo también lleva los brazos en x negativa (en el 24 la madre abrazaba al aire);
- texturas pequeñas: con plano detalle (×3,3) todo se triplica (los percebes de 9 px parecían setas). Revisa los
  planos detalle a escala 1 antes del render.

## Cierre «síguenos» adaptado al vídeo (21-dic-2026 · Short 24)
Usuario (literal): «en los proximos videos deberíamos crrrar con algo de para más historias, curiosisdades o algo así
siguenos» y «dependiendo del video lo tendremos que adaptar por si es una historia una curiosidad etc».
Causa real: el canal no convierte vistas en suscriptores y ningún Short lo pedía.
Regla (en prueba): elemento `siguenos` (`src/mascotas/cine.tsx`), sin voz, arriba (y 300), desde `"<última>>-20"` hasta
el final, con la pregunta adaptada al tipo de vídeo (tabla en `MEMORIA.md` §6). Se funde en los últimos 8 fotogramas
para que el bucle no tenga salto; la letra se ajusta sola a la longitud de la pregunta. Nunca hablado (rompe el bucle y
cuesta créditos) ni con promesas de ritmo («mañana otro…», lección del Short 05).

## 3D por código con Blender (21-dic-2026 · Short 13 v3)
Usuario (literal): «quiero ver su maximo potencial y ver cuanto mejora los gráficos en los videos», «de uno que no está
subido para poder aprovecharlo» y «adapta lo guiones a los nuevos formatos».
Causa real: el SVG plano ya no daba más de sí en luz, volumen y personas. Regla (en prueba, medir con el 13): las historias
con personas y sucesos físicos se hacen en 3D (`animacion/blender/`, Cycles, sin IA); encima van los subtítulos, las cifras
y el sonido de siempre (`planos3d` en `episodio.json`). Receta en `stack.md` § «3D con Blender».
- **Aspecto:** plastilina en stop-motion a 15 poses/s. Es estilo y además reduce a la mitad los fotogramas.
- **Encuadre:** los subtítulos ocupan y 870-1030 (de 1920): ninguna cara ahí. Previa de cada toma con `hoja.py -g` antes de renderizar.
- **Previa antes del render largo:** foto al 40 % de cada toma (10 s) → animática en Remotion → render final. Así se vieron a
  tiempo una pared delante de la cámara (toma en negro), caras tapadas y los «ojos ciegos».
- **Ojos cerrados:** el destello del ojo asoma por encima del párpado. `Cara.expresion` lo esconde y pone la línea de pestañas.
- **Fotograma 0:** nadie parpadea ni tiene la cara cortada (el parpadeo es automático: revisar la fase).
- **Verdad de la imagen:** la portada y el plano de los cristales no enseñan a Yulia en el aula, porque la hirieron en otras
  puertas. Una imagen espectacular también es un dato: comprobarla contra la tabla de verificación.
- **Cristales rotos:** sobre un cielo claro no se ven; `trozo_mat(tinte, opaco, fuerza)` más opaco (0,28-0,50).

## 21-dic · Muestra 2D del Short 14: «el niño parece que tiene las piernas al revés, la mujer igual»
- **Causa:** el ciclo levantaba el pie cuando iba hacia atrás (andaba como en *moonwalk*), algunos codos doblaban hacia delante y la
  cadencia no tenía relación con la velocidad, así que los pies patinaban.
- **Regla:** nadie anda con senos puestos a ojo. Se usa `pierna`/`Pierna` (`pintura.tsx`) con la fase = distancia / (2 · paso). El pie se
  levanta **solo cuando avanza**; rodilla hacia delante, codo hacia atrás, brazo contrario a la pierna.
- **Comprobación:** tira de 8-10 fotogramas seguidos recortada sobre las piernas, antes del render. En una foto suelta no se ve.
- `poseAnda` (`persona.tsx`) está revisado: levanta el pie al avanzar y dobla bien.
- **Gente que flota (3D, Short 13):** la nieve tiene ondas; con una altura fija las sombras no tocaban los pies. `pisar(x, y)` (`short13.py`)
  busca el suelo real. Al revisar una toma, ampliar los pies: a tamaño de hoja no se nota.

## 22-dic · Efectos que tapaban la voz (Short 13 y 14, visto al medir)
- **Golpe fantasma a los 0,3 s:** `sonido_mascotas.py` ponía el «boing» de caída de las tres mascotas aunque un plano 3D o pintado las tapara.
  Sonaba justo sobre la primera frase. Arreglado: con `planos3d`/`pintados` desde el fotograma 0 no suena.
- **Efectos continuos demasiado altos** (riada, onda expansiva, meteoro): quedaban a 0-4 dB de la voz. La auditoría final no lo ve (solo mide el total).
- **Regla:** antes del render, `sonido_mascotas.py EP DIR` y `margen_voz.py EP DIR`; toda frase con ≥ 7 dB de margen. El estruendo fuerte va
  en la pausa o en el corte, nunca sobre palabras que hacen falta para entender.
- Arreglar el sonido no obliga a repetir el render: `mezclar_short.sh voz musica efectos VIDEO_YA_HECHO.mp4 SALIDA.mp4` (3 s).

## 22-dic · «Los gráficos son una mierda, no se entiende nada» (Short 25, primeros dibujos)
- **Causa:** camisa blanca sobre avión blanco; papeles, tornillos y texturas alrededor del protagonista; un interior donde el cuerpo salía cortado por la
  ventana y parecía no tener cabeza. Mucho acabado y poca lectura.
- **Reglas:** (1) una idea por imagen, máximo 3 elementos; (2) el protagonista se recorta sobre un fondo de otro color (nunca claro sobre claro);
  (3) si hay dentro y fuera, **vista en corte de perfil**, siempre la misma, y la cámara se mueve por ella; (4) la acción se lee en la silueta (uno tira hacia
  un lado, otro hacia el otro); (5) lo que aún no toca contar se tapa y se descubre (el morro que se abre).
- **Prueba antes de enseñar nada:** el fotograma a 100 px de ancho y sin subtítulo. Si no se puede decir qué pasa en 5 palabras, se rehace.
- De paso: sin filtros de textura, 8,6 s se renderizan en 30 s a tamaño final.

## 22-dic · Short 25 completo en «corte limpio» (reglas de taller)
- **Un solo decorado con estados** (`Avion`: piloto dentro/fuera, auxiliares, cristal, patadas, ruedas) dio 20 de los 26 planos: se reconoce el sitio al
  instante y cada plano nuevo cuesta 5-10 líneas. Para la próxima historia, diseñar primero ese decorado y sus estados.
- **Subtítulos por trozos** (`subtitulos_corte: 38` en `episodio.json`): nunca más de 2 líneas ni palabras sueltas; letra a 66 px. Usarlo en todo episodio nuevo.
- Los rótulos (cartela, cifra, «síguenos») se miran **en el plano donde caen**: taparon al piloto en la pista y salió amarillo sobre amarillo. «síguenos» admite `y`.
- Quién hace qué también es un dato: el informe dice que el primero lo cogió por la cintura y el segundo por los tobillos, así que el del gancho es el segundo.

## 23-dic · Short 26 completo en «corte limpio» (80 minutos bajo el hielo)
- **Segundo decorado con estados que funciona** (`Arroyo` en `hielo_set.tsx`: quién tira, corriente, hueco, bolsa de aire, frío, corazón): 17 de los 30 planos salen de él.
  El segundo decorado (`hielo_hospital.tsx`) mantiene a la protagonista con la cabeza **al mismo lado** que en el primero: no hay que volver a buscarla.
- **Primer plano = fondo liso** (`liso`): las montañas ampliadas dejaban un pico suelto arriba que no se entendía. En un plano cerrado se quita todo lo que no se reconoce entero.
- **Mascota invitada, entera dentro del cuadro:** Topo y Chispa salían cortados por el borde en cuatro planos (al saltar se ensanchan). Mirarlas en su fotograma más ancho.
- **Ids de SVG únicos:** dos `id` iguales (un recorte y un degradado) hacían que las piernas se vieran a través del agua, sin ningún error. Sufijo distinto por tipo.
- **Efectos con golpe corto a la vez que la voz** (pala, latido, hielo): a la mitad de lo que pide el cuerpo. A la primera, 6 de 19 frases quedaban por debajo de 7 dB.
- **También los rótulos se verifican:** «unos metros más abajo» no estaba en la tabla de datos (solo «más abajo») y se cambió por «arroyo abajo».

## 23-dic · Short 27 completo en «corte limpio» (el niño del Niágara)
- **Color identificador:** el protagonista es *lo único naranja* de todo el vídeo (chaleco). Se le encuentra a 40 px, de espaldas, en la niebla y cayendo.
  Elegir un color así por protagonista y no usarlo en nada más.
- **Velo de agua:** un azul al 30 % por encima del naranja da marrón y el chaleco parecía un barril. Velo claro (`#8FE3FF`, 20 %).
- **El peligro se dibuja con los pies:** en el borde, de pie y vertical parecía que saludaba; inclinado y con los pies por delante, sobre el vacío, se entiende sin leer.
- **Contar brazos:** cuando un brazo se dibuja aparte para que haga algo, hay que quitar el del cuerpo (`sinBrazo` en `Medio`, `niagara_set.tsx`). Al hombre le salían tres.
- **Medir comparando:** «50 metros» con una regla que pasa, «rocas como casas» con la silueta de una casa encima. Mejor que un rótulo.
- **Lo que hace cada uno también se verifica:** el hombre le abrochaba el chaleco al niño y ninguna fuente lo dice → se lo abrocha él.
- **Voz:** comprobar de oído (o con Whisper) la frase del gancho antes de montar: «¡Que se cae!» se entendía mal y se cambió por «¡Se va a caer!» (12 créditos).
  Recortar silencios internos (`silenceremove`) quitó 4,5 s sin tocar las palabras.
- La acción «triste» de las mascotas ya dibuja la boca hacia abajo (antes sonreían).

## 23-dic · Forma de trabajar
- **Lo que solo vive en la carpeta temporal se pierde.** Las fotos en tanda, la hoja de planos, la descarga de voces, la escucha con Whisper y la curva de retención
  llevaban varios Shorts reescribiéndose desde la sesión. Ahora están en `animacion/herramientas/` y en `yt-auto`. Si escribes algo útil dos veces, guárdalo allí.
- **`ESTADO.md` corto.** Con 27 KB, el arranque solo enseñaba sus primeros ~2.000 caracteres y una sesión nueva no veía ni el siguiente paso. Con 4 KB se ve entero.
- **«Ya lo publiqué» se comprueba:** el 27 seguía en privado cuando el usuario dijo que ya estaba. `yt-auto publish portada ID` lo dice sin tocar nada.
- **Documento que cambia, documento que se corrige:** la regla 10 y la plantilla del estudio siguieron escritas cuatro días después de abandonarlas. Al cambiar de formato, actualizar
  `FLUJO.md` y `CLAUDE.md` en la misma sesión.

## Short 28 (el tren sin maquinista, 23-dic)
- **Vehículo que corre todo el vídeo:** el tren está quieto en el mundo y se mueve el paisaje (`Paisaje s=`, `tren_set.tsx`); así la mano y la barra nunca se separan y el
  bucle solo necesita que la cámara vuelva a su sitio. El que corre va siempre en la misma dirección.
- **Colores por papel:** tren fugado, morado; el que ayuda, verde; naranja solo para el protagonista. Se entiende sin leer.
- **Sonidos nuevos:** `bocina_tren`, `frenazo`, `enganche`, `disparo` (`sonido_fx.py`) y ambientes `tren` y `tren_lento` (`sonido_cine.py`).
  Los golpes graves (`corazon`, `enganche`) tapan la voz susurrada: `corazon` a 0,2 bajo un susurro; con 0,6 quedaba a 0 dB de margen.
- **Fotos que no salen («unsettled top-level await»):** una acción de mascota que no existe (`celebra`), colada con `as never`. No usar `as never` en `accion`.

## 24-dic · Por qué el 28 no está a la altura del 26 y el 27 (comparados plano a plano)
El usuario: «Valiente mierda de video» y «estás haciendo lo q te da la gana». El 28 cumplía la lista de `FLUJO.md` §0 y aun así falla. Lo que el 26 y el 27 tienen y él no:
- **La cara manda.** En el 27 la cara del protagonista llena la pantalla en el segundo 1 y vuelve en cada etapa: susto, tos, risa, pena. En el 28 hay palancas, relojes, ruedas y una pared morada.
- **Un solo protagonista, siempre presente.** En el 28 el del fotograma 0 casi desaparece entre el segundo 6 y el 31, y en medio hay otro hombre haciendo lo mismo.
- **Personas entre sí.** Amigos que tiran, un brazo desconocido, un chaleco que se da. En el 28 cada uno está solo con una máquina.
- **Corregido tras ver el 25:** no hace falta cambiar de sitio (el 25, el más visto, pasa casi entero en el mismo avión) ni un momento cómico. Hace falta que **alguien sujete, busque o ceda algo a otro**, que se vean sus caras y que cada respuesta empeore la situación.
- **Un respiro cómico y uno triste** (pide agua / el sombrero que flota). El 28 no tiene ninguno.
- **Los datos se dibujan con cosas** (regla, casa, chalecos), no con indicadores.
- **La historia también cuenta:** si el peligro es de una máquina y no de una persona, no sirve, aunque el hecho sea espectacular.
**Prueba nueva, antes de pedir voces:** columna «Qué se ve» completa; en ≥ 60 % de los planos hay una cara con emoción; cada frase de Bit hasta la mitad empeora la situación; nada de lugar, año ni explicaciones en la voz entre los segundos 5 y 10.

## Short 29 (salto sin paracaídas, 24-dic): dibujo
- `salto_set.tsx` → `Cuerpo`: muñeco por pose (hombros, cadera, manos y pies) que sirve para protagonista y soldados. De frente, `ancho` separa los hombros; sin eso el brazo cruza el pecho o la cara.
- Una mano levantada delante de la cabeza tapa la cara: el brazo que se agarra arriba va por detrás.
- Al alejar la cámara, el zoom se interpola en logaritmo y con el punto de interés como origen; si no, el personaje se sale del cuadro.
- Suelos altos: los pies por encima de y ≈ 1400, para que el subtítulo (1455) no los pise.

## 25-dic · Short 29 v1 → v2: las mascotas se comían la historia
El usuario: «no está siguiendo los pasos de los últimos vídeos que nosotros hicimos, le sigue dando mucho protagonismo a los tres personajes». Tenía razón y se podía medir:
7 planos con Chispa o Topo (18 % del tiempo), tres antes del segundo 15, subidos al avión en llamas y al lado de él en «¡Está vivo!». El 25 y el 27 tienen 3-4 planos y el 10-11 %.
- **Causa:** `FLUJO.md` §0.9 decía «2-3 planos cada uno» (hasta 6) y el auditor no lo miraba. Ahora dice 3-4 en total y `auditar_cine.py` corta el render si se pasa.
- **Arreglo sin gastar créditos:** la voz de la mascota se queda **en off** y el plano pasa a ser del protagonista: «¿Y el paracaídas?» sobre él mirando adentro y la cámara
  que llega a la mochila; «¡Está vivo!» sobre su cara llenando la pantalla; «¿Y los demás?» sobre su cara, serio, ante los cascos.
- **Preguntas que sobran:** «¿Y por qué no se queda dentro?», «Entonces… ¿salta?», «¿Y abajo qué hay?». Si la imagen ya lo pregunta, la frase se quita: 51 → 46 s y más ritmo.
- **Recortar una frase pagada:** «Porque dentro está ardiendo» → «Está ardiendo», cortando el mp3 antes de «está» (0,74 s) y comprobándolo con Whisper.
- **Cambiar el orden de los mp3:** renumerar también `frases_orig/`, o `recortar_silencios.py` mezclará frases.
- **Noche clara:** azul vivo arriba y lila claro abajo (`Noche`, `salto_set.tsx`). La noche casi negra apagaba los dos primeros tercios.

## 25-dic · Short 30, guion v1 → v2: contar con tensión
- Usuario: «nos falla un poco el cómo contamos la historia… tiene que haber más tensión». Causa: el guion era una lista de hechos bien ordenada; pregunta de mascota y respuesta inmediata.
- La misma historia cambia entera con una sola pieza: decir pronto qué NO puede pasar («ni moverse… ni gritar») y que va a pasar («va a abrir los ojos»).
- El gancho pasa de «¡Que no lo toque!» (se resuelve en 15 s) a «¡Que no se despierte!» (se resuelve en 35 s y al final significa otra cosa: un padre mirando dormir a su hijo).
- Dibujo: el plano de más tensión es el que casi no se mueve (la carota a un palmo; el ojo con el gorila dentro). El corte por parecido pide el mismo encuadre: mismo sitio, misma postura, misma mano.
- Herramienta nueva: `animacion/herramientas/revisar_tension.py` (antes de pagar las voces).

## 25-dic · Short 30: dibujar la tensión
- **Sembrar y recoger:** la regla se dibuja con dos planos fijos (la mano quieta, la boca cerrada) y, cuando se rompe, vuelven **los mismos encuadres** con el dedo que se mueve y la boca
  abierta. No hace falta explicar nada. Igual con el retrato del gorila: «+100 KG» en el s 3 y, en el 48, el mismo plano con otras cejas.
- **Silencio con imagen:** tras el grito, 0,8 s sin voz ni música con el gorila asustado. Los latidos se ponen en los huecos de la voz: encima de un susurro la tapan (3,7 dB).
- **Grupo de animales iguales:** el mismo tamaño y ~430 px entre uno y otro; si se amontonan, solo se ve un bulto. El protagonista, el único con el color oscuro y la espalda plateada.
- **Niño en brazos:** la cabeza del niño por debajo de la barbilla del adulto y el brazo que sujeta, dibujado delante (`EnBrazos`, `gorila_planos2.tsx`).
- **Texto de frase pagada:** «Y eso que lo mira… pesa más de cien kilos» y «Uno de la ambulancia salta al foso» se quitaron cortando el mp3; el dato pasó a rótulo o a imagen (59,6 → 54,4 s).
- Sonidos nuevos en `sonido_fx.py`: `bufido`, `grunido`. Ambientes nuevos en `sonido_cine.py`: `zoo`, `zoo_gente`.

## 25-dic · Curvas del 26 y el 27: la frase tranquila es la que echa a la gente
- Mismo dibujo, misma receta y casi los mismos que se quedan (55 y 56 %), pero el 26 se ve al 76 % y el 27 al 48 %. La diferencia está en 3 segundos: «¿Y qué hace ahí?» → «Iba en barca, con su hermana y un amigo de la familia» (−33 puntos).
- **Hipótesis:** el origen se puede decir si él mismo es un golpe («cayó de cabeza en un arroyo helado», −14 en 4 s). Prueba para cada frase de los segundos 5-15: ¿la situación empeora al decirla? Si no, a rótulo o fuera.

## 26-dic · Short 31: fuego, altura y acero en corte limpio
- **El peligro se ve en el color del objeto, no en un rótulo:** la grúa es blanca y se pone roja desde abajo (`Viga` con `calor`, degradado por altura; `alRojo(k)`). En dos segundos se entiende que el fuego sube.
- **«Lo que pasaría» sin mentir:** la grúa nunca cayó, así que la caída se dibuja como una **copia transparente** que se vuelca con él dentro y una flecha roja; la de verdad sigue en pie. A rayas no se
  entendía. Lo que alguien piensa, en un **bocadillo** con él debajo.
- **Fuego desde arriba:** llamas sueltas con dos puntas parecen hojas de otoño. Filas de llamas de verdad, una detrás de otra (`MarFuego`). Y en fuego macizo, más lenguas por dentro, o queda una mancha amarilla lisa.
- **Manos y cabeza:** a menos de ~100 px del centro de la cabeza, la mano tapa los ojos. Colgado de un cable: las dos manos en el arnés y la anilla por encima de las cabezas (`Par`).
- **«firme» parece enfado** en primer plano. Decisión serena: `ojos: 'calma'` + `boca: 'floja'`; sonrisa pequeña, `leve`.
- **No añadir drama que no consta:** el guion no dice que la mano resbale; se dibuja que busca el borde y no llega, y luego se agarra.
- **Portada:** la cuadrícula recorta abajo; si el peligro (el fuego) está en el tercio inferior, desaparece. Tiene que subir por los lados, a la altura del protagonista.
- **«Síguenos» tapa de y 110 a 340** durante los últimos 3 s: en ese plano, nada importante ahí arriba.
- Sonidos nuevos: `llamarada`, `chamusca`, `mosqueton`, `acero` (`sonido_fx.py`); ambientes `incendio`, `incendio_heli`, `campo_heli`, `cabina_grua` (`sonido_cine.py`). El gemido de acero ocupa la misma zona
  que la voz: por debajo de 0,12 de volumen si se habla encima.
- Herramienta nueva: `animacion/herramientas/ver_planos.sh` (tsc + fotos + hoja en una orden, ~20 s). Se pueden lanzar dos a la vez.

## 27-dic · Short 32: ocho personas, una historia larga y mucha noche
- **Ocho personajes en un sitio se dibujan una vez** (`OCHO(humor, f, peter)`, `globo_set.tsx`): dos filas, la de atrás más alta, cada uno con un color, y el «humor» cambia las ocho caras a la vez
  (cae, quieto, mira, feliz). `Globo` lleva la tela, la plataforma y la gente, y vale para el primer plano y para verlo a 200 px.
- **Una pregunta geográfica necesita dos colores fijos:** ESTE a la izquierda y en rojo, OESTE a la derecha y en verde, desde el segundo 5. Al final, el mismo dibujo contesta la pregunta sin una palabra de más.
- **Ocultar sin mentir:** los policías salen a contraluz (`Silueta`, todo de un color con dos faros detrás) y solo se ve el uniforme en la frase 26.
- **Fuego que trepa:** dibujar primero las llamas de arriba y luego las de abajo, que les tapan el pie. Al revés parecen piñas flotando.
- **Celebrar en grupo:** la fila de atrás, brazos arriba y pegados a la cabeza; la de delante, brazos bajos. Si no, las manos tapan las caras del vecino.
- **Revisar los dibujos contra la tabla de datos, no solo el guion:** el foco les daba de lleno y la fuente dice que no los alcanzó. Se vio al releer `guion.md` antes del render final.
- **De noche, el cielo es azul vivo** (`Cielo`: #2438A6 → #8C9AF2) y solo se oscurece cuando la historia lo pide (la llama se apaga, el bosque). Con todo oscuro no se ve nada en el móvil.
- **Portada:** dos textos bastan (cifra y sello) si el dibujo lleva la pregunta: suelo partido en ESTE rojo y OESTE verde. Con tres líneas arriba, el globo desaparecía.
- Sonidos nuevos: `quemador`, `sin_gas`, `papel`, `maquina_coser`, `tela`, `extintor`, `buho` (`sonido_fx.py`); ambientes `bosque_noche`, `globo`, `globo_cae` (`sonido_cine.py`).
- **Rótulos dibujados y subtítulos:** el subtítulo vive entre y 1.390 y 1.530; ESTE y OESTE cayeron justo ahí. En los planos con palabras, el suelo o el cartel por encima de y 1.330.
- Un latido encima de un susurro de Topo lo tapa entero (−2,4 dB): los latidos, en el hueco de después.

## 27-dic · Short 33: un solo decorado en corte, de noche y de día
- **Un decorado con «d» (0 noche, 1 día) vale por dos** (`arenas_set.tsx`: `Canon`, `Rio`, `FondoR`): el recuerdo es el mismo arroyo con la roca naranja y sin nieve, y se entiende al instante que es «antes».
- **Quien está atrapado se dibuja con cadera y pies por separado** (`El {cad, pie, g}`): la pierna se queda clavada y el cuerpo gira sobre ella. Así se vence, cae, tira y sale con el mismo dibujo.
- **Ojos que se duermen:** `Cabeza ojos="sueno" cierre={0-1}` (párpado de verdad, que sube y baja). Con «cerrados» parecía contento; a medio cerrar, agotado.
- **Portada con cara:** la cifra y el sello ocupan de y 330 a 720, así que la cara va de 740 a 1.150. Cabeza al 160 % (`q={{...EL_Q, cab: 1.62, h: 112}}`) y boca en «o»: con la boca hacia abajo parecía enfadado.
- **Un golpe de sonido justo encima de una palabra corta la tapa** («¡Y se cae!», 5,4 dB). Se retrasó el golpe al final de la palabra: se oye y además hay más suspense.
- **Ropa clara junto a la piel parece desnudo:** el jersey de ella en color salmón se leía como espalda al aire. Blanco con bufanda roja.
- Ambientes nuevos: `canon_nieve`, `arroyo`, `heli_tormenta`, `heli_claro` (`sonido_cine.py`).
- **Disco lleno (ENOSPC) a mitad de sesión:** `.venv-voz/bin/python -m pip cache purge` libera unos 6,5 GB, y se pueden borrar los `bundle_*` viejos de la carpeta temporal. No borrar los modelos de `~/.cache/huggingface`: Whisper vive ahí.

## 28-dic · Short 33 v2: rehacer un vídeo rechazado sin tirar el dibujo
- **Lo que falló en la v1 no era el dibujo, era el orden.** Con planos sueltos pedidos por nombre se cambió el guion entero y se aprovecharon 33 de los 46; nuevos, 13 (`arenas_planos4.tsx`).
- **El fotograma 0 y el final son el mismo componente** (`Dame {u, s, t, coge}`): `u` acerca a los personajes, `t` los separa del suelo. Con `f - dur` en el último plano, el bucle enlaza sin salto, y la misma
  composición sirve para «él la sacó» al final.
- **Dos personas que se tienden la mano:** el hombro queda a unos 130 de la mano para que el brazo se vea estirado, y entre las dos manos, unos 85. Con menos, los brazos salen doblados y las manos se tapan.
- **Un recuerdo o algo imaginado, dentro de un marco de nube blanca** (`Nube`, en `arenas_planos2.tsx`): se entiende al instante que no está pasando ahora.
- **La boca «leve» se lee como sonrisa.** En una escena triste, «floja».
- **Al regenerar las voces de un episodio, vaciar antes `frases_orig/`:** `recortar_silencios.py` parte siempre de esos originales y habría puesto las voces viejas.
- **Portada:** el giro en dos golpes («LA SACÓ» y el sello «¡Y SE HUNDIÓ ÉL!»). Siete letras caben a 200; con puntos suspensivos había que encoger el texto a 150.
- **Meter una frase en medio de un episodio hecho:** mover `NN.mp3` en `frases/` y en `frases_orig/`, sumar uno a todas las marcas de `generar_episodio.py` desde ahí (con una expresión regular) y `bajar_voces.py --desde N`.
- **Presentar a la gente con un objeto:** dos mochilas en la orilla dicen «excursión» sin una palabra. En un plano abierto, el agua a la misma altura que en los demás: al pecho parecía que se ahogaban.
- **Un gesto de esfuerzo no puede durar más que el esfuerzo:** al alargar el plano, a los 0,7 s de sacarla él pasa a sonreír (y el giro duele más).

## 29-dic · Short 34: un animal grande encima de una persona, sin sangre
- **Un decorado con un mando, no dos decorados:** `Bosque` recibe `d` de 0 a 1 (claro y luminoso → cerrado y oscuro). El primer ataque va a 0 y el segundo a 1, y se sabe en cuál estamos sin decirlo.
- **Una marca para reconocer a alguien:** el espray le deja el hocico naranja. Cuando sale de los arbustos, «es la misma osa» ya se ve antes de oírlo. Vale para cualquier historia en la que alguien vuelve.
- **Encima en tres capas:** cuerpo de la osa, persona, y cabeza con la pata de delante por encima (`parte: 'cuerpo' | 'cabeza'`). Para el mordisco, el brazo acaba en un punto calculado de la boca (`enBoca`) y sigue a la cabeza cuando sacude.
- **Dolor sin heridas:** manga rota, tierra en la cara, dientes apretados y el «¡CRAC!» en letras sobre negro. No hace falta más.
- **El silencio también se dibuja:** ondas amarillas que salen de su boca y llegan a la oreja de ella. Se entiende que lo ha oído sin sonido.
- **Lo que sube desde detrás de una mata hay que recortarlo a la altura del suelo** (`clipPath`): si no, las patas asoman por debajo antes de tiempo. Solo se vio en la hoja del vídeo entero, no en las fotos sueltas.
- **Rugidos y voz:** el rugido cae en la misma zona que la voz. A más de 0,25 de volumen debajo de una frase la tapa; el golpe fuerte va en el hueco de antes. Sonidos nuevos en `sonido_fx.py`: `rugido_osa`, `zancadas`, `pasos`, `rama`; ambientes `bosque_dia` y `bosque_quieto`.
- **Plano con cifra y subtítulo:** la cifra arriba (y 330) y el personaje por encima de y 1.390; si no, el subtítulo le cae en el cuerpo.

## 29-dic · Short 35: alguien que cuelga de una mano durante todo el vídeo
- **Colgar es calcular desde la mano, no desde el cuerpo:** `Turista` recibe el punto de la barra (`m`) y el ángulo del cuerpo; el resto sale de ahí. La mano no se separa nunca de la barra aunque se balancee, y eso es lo que hace creíble el peligro.
- **Dos posturas y no diez:** «una mano en la barra y otra en el pecho del piloto» y «más abajo, agarrado a la pierna». Cambiar de postura en la frase 11 dice «va perdiendo» sin explicarlo.
- **El objeto que falta, siempre a la vista y de un solo color:** el gancho amarillo suelto sale en casi todos los planos del vuelo. Al final se cierra en la anilla y el último plano es el del fotograma 0 con la cinta tensa.
- **Una mano gigante como cuenta atrás:** `ManoBarra` abre los dedos de uno en uno (`abre` de 0 a 4). Vale para cualquier historia de aguantar.
- **Mirar abajo:** plano vertical con sus botas y el valle (`Planta`). Es el único plano que enseña la altura y basta con uno.
- **La vuelta con otra persona se dibuja con otra persona:** si las fuentes dicen que fue con otro piloto, otro color de ropa y de casco.
- **Un «clic» encima de una palabra la tapa:** el golpe metálico va en la pausa de antes (0,2 s) y la cola, al acabar la frase. De −0,1 dB a 13 dB de margen.
- **Portada:** «¡SIN ATAR!» son diez caracteres y caben a 157. Para ir a 220, siete letras como mucho.

## 30-dic · Short 36: un muro contra el mar (y narrador nuevo)
- **Nunca entregar un vídeo unido con `concat -c copy`:** la comparación de tres voces solo sonaba con la primera («¿Y las otras? Solo está Bit»). Una sola codificación y `+faststart`.
- **La ola de frente parece un tejado; la de lado, una ola.** `OlaLado` se curva sobre el personaje y sirve de amenaza; `OlaFrente`, solo para verla venir por encima de algo (muro, pinar).
- **Dos vistas bastan para todo el valle:** `Frente` (desde el pueblo hacia el mar, con el muro en medio) y `Corte` (de perfil, a escala: 30 px = 1 m). La segunda es la única que explica «más alta que el muro» y «se para antes de la casa».
- **El paso del tiempo, con el mismo encuadre:** 1987, él en el banco; 1997, el banco vacío con su bastón. Cuenta la muerte sin decirla con dibujo.
- **La amenaza en los segundos sin peligro:** sombra de ola en el cielo (`sombra`) y raya de 1896 sobre las casas en los planos de las frases 5 a 11.
- **Un plano dentro de otro:** `Pintado` crea su propia capa; no se puede meter dentro de un `<g>` (no se ve y no avisa). Para fundir dos planos, dos capas hermanas con `AbsoluteFill` y opacidad.
- **Letreros con y subtítulo:** el subtítulo ocupa de y 1.400 a 1.510. Un cartel en el pecho del personaje, a 1.640.
- **Quien corre necesita más de 11 px por fotograma** si la cámara también se mueve; a 8 parece que trota en el sitio.
- **Espuma en fila = collar de perlas:** radios de 24 a 60, cada 45 px y con desorden vertical.
- Sonidos nuevos en `sonido_fx.py`: `temblor` (tierra con loza) y `sirena` (aviso municipal, lejos).

## 2-ene · Short 37: una curiosidad de números, en corte limpio
- **Cada idea, un color y siempre el mismo:** morado quien compra, amarillo los boletos, rojo las máquinas, **negro el número que falta**, verde el dinero. La barra, el hueco del muro y la montaña negra se entienden sin rótulo.
- **Una cifra enorme se enseña alejándose, no escribiéndola:** de un boleto a miles (`lo_uno`) y de una cara a 2.500 personas dibujadas de verdad (`MULTITUD`, 50 × 50 en tres trazos). De lejos es solo textura: lo que impresiona es el trayecto.
- **«Falta uno» = un muro de números con un hueco.** El mismo muro sirve para tres momentos: completo, con un hueco y con un agujero enorme.
- **La ola vale para cualquier cosa:** `Relleno` llena un polígono de piezas (boletos o billetes) y `OlaBol` le da la forma de la ola de Fudai. Sirve para la amenaza, la montaña y la portada.
- **Manos a la cabeza, una vez o dos por vídeo:** salían en cuatro planos casi seguidos. Alternativas usadas: correr con el brazo estirado, hundirse con los brazos fuera, señalar.
- **Persona (`hielo_set`) y `flip`:** las manos van en coordenadas de pantalla, no del cuerpo. Con `flip={-1}` hay que cambiarles el signo de la x o cruzan la cara.
- **Un estado dibujado solo parece una isla:** el mapa necesita la tierra de los vecinos, apagada, y el mar en su sitio.
- **Texto grande:** 7-9 cifras, tamaño 156-172; «¿TRAMPA?», 172. Con la cámara acercándose, lo que cabe justo en el primer fotograma se sale en el último: mirar siempre el último.
- **Precio de las voces:** se dijo ~500 créditos y eran 1.013, porque ElevenLabs dobló el precio. `estimate_only` antes de dar una cifra, siempre.
- `maquina_coser` sirve de impresora de boletos. Ambiente nuevo: `supermercado`.
