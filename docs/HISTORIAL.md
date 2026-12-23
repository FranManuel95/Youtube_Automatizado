# HISTORIAL — archivo del antiguo ESTADO.md (hasta el 23-dic-2026)

> **No es lo que toca hacer ahora** (eso está en `ESTADO.md`) **ni cómo se trabaja hoy** (eso está en `FLUJO.md`). Es el detalle de cada Short, por si hace
> falta consultar algo antiguo: qué se rehízo, por qué, portadas y piezas. La «plantilla obligatoria» de estudio y portal que aparece aquí está superada.

Última actualización: 2026-12-23 · Rama de trabajo: `claude/setup-dev-environment-Qa16G` (el 3D del 13, el 2D pintado del 14 y los guiones nuevos aún no están en `main`).

**Memoria del proyecto (competencia, temas, decisiones, próxima tanda): `MEMORIA.md`.**

## Qué es esto
Es un canal faceless de **Shorts animados «¿Qué pasaría si…? Ya pasó»**: «Bip, Ya Pasó», `UCL5598Kg1yVfNBPoufQJrPQ`.
- Mascotas: Chispa, Topo y Bit.
- Animación: Remotion. Voces: ElevenLabs. Sonido: sintetizado.
- El usuario revisa y decide. **No se sube nada a YouTube sin su permiso explícito para ESE vídeo.**

## YouTube: qué hay subido (17-dic)
| Short | ID | Estado |
|---|---|---|
| 04 emús | `yCTIZS-sh9Q` | público |
| 05 volcán v2 | `KMjz4Pb4HjM` | público |
| 06 melaza | `zNkkTwdpuIs` | público |
| 07 rayo v2 | `0RRFu1Ri-_c` | público |
| 08 hipopótamo v3 | `8M41AttxoLU` | público |
| 10 Kalachi (prueba) | `2MOjiR_OYOc` | público |
| 21 botella de luz (Moser) | `yFjm1AL2YmA` | público (el usuario lo publicó el 18-dic, con comentario). Portada v1 «1 BOTELLA ¿Y DA LUZ?». 19-dic: 1028 vistas, 2 likes |
| 17 edificio Indiana Bell (v5 historia primero) | `LGYbzPk08ZQ` | público (el usuario lo publicó el 19-dic). Portada v3 «600 PERSONAS DENTRO» + flecha, **reaplicada tras publicar** (YouTube mostraba la automática, igual que en el 18). Comentario para pegar y fijar en `publicacion.md` §4 |
| 22 Rjukan (espejos de sol) | `RZgGOMhbIzI` | público (lo publicó el usuario el 20-dic). Portada v1 «6 MESES SIN SOL» reaplicada tras publicar; comentario puesto por API |
| 23 Okene (burbuja de aire) | `Mk05lEtrSZM` | público (lo publicó el usuario el 20-dic). Portada v2 «3 DÍAS BAJO EL MAR» (texto más abajo: la v1 salía cortada en la cuadrícula del canal); comentario puesto por API |
| 19 v2 Apolo 13 (cinta, 1970) | `ddVUZ50LdT8` | público (lo publicó el usuario el 21-dic). Portada v1 «3 VIDAS / CON CINTA / ¿EN EL ESPACIO?» **reaplicada tras publicar**. Comentario puesto por el usuario en Studio (el token no tiene `force-ssl`: para comentar por API hay que re-autorizar con `yt-auto publish autorizar`) |
| 24 Alvarenga (náufrago, v2 gráficos + cierre «síguenos») | `BfHBmQVUi8A` | público (lo publicó el usuario el 21-dic). Portada v1 «+1 AÑO / A LA DERIVA / SIN PISAR TIERRA» **reaplicada tras publicar**. Comentario puesto por el usuario en Studio («Más de un año solo en el mar… ¿Qué es lo que más echarías de menos tú? 🌊👇»). Primera prueba del cierre «síguenos»: medir suscriptores por 1.000 vistas frente al 19, el 22 y el 23 |
| 25 el piloto fuera del avión (corte limpio) | `F-oPRqWnU4o` | público (lo publicó el usuario el 22-dic). Título 1, portada v1 «22 MINUTOS / FUERA DEL AVIÓN / ¿LO SUELTAN?» **reaplicada tras publicar**. Comentario: lo pone y lo fija el usuario en Studio (falta confirmarlo). Medir a las 48-72 h: % de vistos frente a deslizados (gancho de 1,2 s) y retención en los segundos 5-10 |
| 27 el niño del Niágara (corte limpio) | `jOKih6tkgwQ` | público (lo publicó el usuario el 23-dic, 20:05 UTC, con comentario). Título 1. Portada v1 «50 METROS / Y SOLO 7 AÑOS / ¿SE SALVA?» reaplicada tras publicar |
| 26 bajo el hielo (corte limpio) | `NWTf-3AiQMg` | público (lo publicó el usuario el 23-dic). Título 1, portada v1 «80 MINUTOS / BAJO EL HIELO / ¿SIGUE VIVA?» **reaplicada tras publicar** y comprobada. Medir a las 48-72 h: % de vistos y duración frente al 25 |
| 20 v2 los 33 (la nota de la mina) | `ujsr3DrKxBo` | público (lo publicó el usuario el 20-dic). Portada v2 «700 m BAJO TIERRA» (texto más abajo: la v1 salía cortada en la cuadrícula del canal); comentario puesto por API |
| 18 Koepcke (piloto de cine) | `AFXAfZxQYTk` | público (el usuario lo publicó el 18-dic). Portada «3 KM ¿Y SOBREVIVIÓ?» (`portada_18_koepcke_v2b.png`) reaplicada tras publicar (el canal mostraba un fotograma; ya sale bien). Comentario puesto a mano por el usuario |

- **Ver la portada que sirve YouTube:** `https://i.ytimg.com/vi/ID/maxresdefault.jpg` (host permitido desde el 22-dic en el entorno «n8n»). Comprobado en el 25: sale la nuestra. Ojo: `oar2.jpg` (vertical) es
  siempre un fotograma automático, en todos nuestros Shorts con portada propia (comprobado el 23-dic en seis): no significa que la portada haya fallado.
- **Al publicar, YouTube puede volver a la portada automática** (pasó con el 18 y el 17): en cuanto el usuario lo haga
  público, reaplicar la portada con `poner_portada` sin esperar a que lo pida.
  19-dic: reaplicadas también las del 08 (`portada_08_hipopotamos.png`) y el 21 (`portada_21_botella_v1.png`).
  **06 y 08 con portada nueva desde cero (19-dic, pedido del usuario), ya puestas en YouTube:**
  `portada_06_melaza_v2.png` («8,7 MILLONES DE LITROS ¿DE MELAZA?», ola rizada y Topo huyendo) y
  `portada_08_hipopotamos_v2.png` («DE 4 A 260 HIPOPÓTAMOS ¿EN COLOMBIA?», hipopótamo saliendo del río y Chispa huyendo).
- **20-dic: letras cortadas en la cuadrícula del canal** (lo vio el usuario).
  - Causa: el canal hace zoom y quita ~150 px arriba y abajo y ~55 por lado.
  - El kit vigente es el de `main`: recoloca el texto y avisa con «aviso portada:» (regla 11).
  - Portadas rehechas y ya puestas en YouTube: `portada_06_melaza_v3`, `portada_08_hipopotamos_v3`,
    `portada_17_edificio_v4`, `portada_18_koepcke_v3`, `portada_21_botella_v3` y `portada_22_rjukan_v2`. La del 20
    y la del 23 (v2) las rehizo la otra cuenta.
  - **Pendiente:** 07 (rayo; «7 RAYOS» cortado y un trozo de subtítulo) y 10 (el «?» toca el borde). Son
    fotogramas: rehacerlas desde cero si el usuario quiere.
- **Comentarios:** los 6 tienen un comentario-pregunta del canal (puesto por API). **El usuario tiene que fijarlos en Studio**: la API no puede fijar.
- **Short 10 = prueba de interacción.** Lleva:
  - cartel final «¿Y TÚ, QUÉ HABRÍAS HECHO? ¡CUÉNTANOS ABAJO!»;
  - título con MAYÚSCULAS;
  - hashtags #curiosidades #datoscuriosos #historiasreales;
  - portada compuesta `output/portadas/portada_10_pueblo_dormido_v2.png`.

  **Hacia el 24-dic:** comparar sus «me gusta» y comentarios por vista con 11-14. Si gana, aplicarlo a todos.
- **Subidas programadas: NINGUNA.** El usuario canceló las del 18-dic (15-17) y **no quiere subidas programadas**:
  se sube solo cuando él lo pide para ese vídeo, en ese momento. Nunca usar `send_later`/tareas para subir.
  15 Valdivia y 16 Skylab están listos (mp4 en la raíz) pero SIN SUBIR; el 17 se subió en privado el 19-dic. Títulos con paradoja y cifra ya
  puestos en sus `publicacion.md` (19-dic); falta que el usuario los elija.
- **Short 17 rehecho con la capa de cine (19-dic)**, sin gastar créditos (mismas voces): `episodios/short-17-edificio-movil/
  generar_episodio.py` parte del episodio.json y añade 31 tomas, grado nuevo `epoca` (sepia + grano, en `camara_cine.tsx`),
  luz de sol, polvo/rayos, ambientes nuevos `ciudad` (calle de 1930) y `oficina` (máquinas de escribir) en `sonido_cine.py`,
  vestuario (Chispa detective, Topo obrero), estados y pantallas de Bit. Auditoría sin avisos. Portada desde cero en 2
  variantes (`portada_17_edificio_v1.png` «600 PERSONAS DENTRO», `_v2` «11.000 TONELADAS», sello «¿Y LO MOVIERON?»).
  **19-dic, giro del usuario: «lo importante son las historias, no los personajes».** Las curvas reales le dan la razón:
  emús, melaza y volcán pierden 46/43/33 puntos entre los segundos 4 y 9 (justo «Bip. Ya pasó… Abriendo portal» + viaje),
  casi tanto como en todo el resto del vídeo (49/47/48). Hay otra caída menor en la frase en que Topo se equivoca adrede.
  **17 v5 «historia primero» (19-dic, pedido por el usuario):** guion nuevo verificado (`guion.md`) y voces nuevas
  (15 frases, 421 créditos). Sin estudio, sin portales (ni al principio ni al final), sin gags ni vestuario: cuenta el
  proceso entero (por qué, idea, rodillos y gatos, recorrido, conductos flexibles, pasarela, un mes) y el último plano
  repite el fotograma 0. Bit narra, Chispa pregunta, Topo una pregunta seria. **Mismo día, tras ver el render:** la
  frase 1 dice la hazaña entera («Movieron un edificio de once mil toneladas… con unas seiscientas personas dentro») y
  el final pasa a ser el éxito («¿Y funcionó?» → la sede nueva crece en el hueco → «Todo… para no cortar ni una
  llamada», que enlaza con la frase 1). El derribo y el CTA salen del vídeo; el derribo queda en la descripción.
  4 frases nuevas: 83 créditos. Piezas nuevas en `indiana.tsx`: `sede` (con `solida`), `red_telefonos`, `conductos`,
  `bell.derribo` (ya sin usar), `pasarela.gente`, `plano_calle` con brújula y cotas. Render con `SIN_AUDITAR_GAGS=1`. Lección en `short-animado-pro/references/lecciones.md`. **Si funciona tras
  publicarlo (curva entre 4 y 9 s), cambiar la regla 10 de CLAUDE.md.** El 15 y el 16 esperan a ese resultado.
  Curvas: se sacan con `consultar()` de `yt_auto.analytics.canal` + `retencion_episodio.py`.
- **Límite de subidas:** unas 3 al día, espaciadas. Si se pasa, la API devuelve `uploadLimitExceeded`.

## Listos para subir (los mp4 están en git, en la raíz; todos pasan la auditoría)
| Short | Duración | Pendiente |
|---|---|---|
| 11 apagón | 42,5 s | — |
| 12 Filomena | 43,7 s | verificar «−12 °C en Getafe» (AEMET) |
| **13 v3 Cheliábinsk en 3D** (44 niños bajo las mesas, 2013) | 59,3 s | «historia primero», 20 tomas de Blender sin IA (prueba suelta de estilo). Voces 459 créditos. Auditoría: −14,2 LUFS · −2,0 dBTP · 21 cortes · cine APTA; aviso: 5,9 s sin corte fuerte desde el 51,8 s (el patio). Portada v1 y `publicacion.md` hechas. **Enviado el 21-dic y otra vez el 22-dic (sonido corregido); no subido** (escuchar las frases 15 y 16) |
| **14 v3 Sau en 2D pintado** (60 años bajo el agua) | 54,0 s | «historia primero», 22 planos pintados por código (`sau_planos.tsx`), mascotas de siempre. Voces 400 créditos. Auditoría: −14,3 LUFS · −3,4 dBTP · 25 cortes · cine APTA; aviso: 4,9 s sin corte fuerte desde el 49,1 s (el final tranquilo). Portada v1 «60 AÑOS / BAJO EL AGUA / Y SIGUE EN PIE» (`portada_14_sau_v1.jpg`). **Enviado al usuario el 22-dic; no subido** (escuchar la frase 4, «Su iglesia») |
| **25 el piloto fuera del avión** (BAC 1-11, 1990) | 49,0 s | «historia primero» en **corte limpio** (estilo nuevo: contorno, colores planos, una idea por imagen), 26 planos en `piloto_planos.tsx` y `piloto_escenas.tsx`. Voces 369 créditos. Auditoría: −14,3 LUFS · −3,3 dBTP · 28 cortes · cine APTA; aviso: 3,3 s sin corte fuerte desde el 3,9 s. Portada v1 «22 MINUTOS / FUERA DEL AVIÓN / ¿LO SUELTAN?» (`portada_25_piloto_v1.jpg`). **Público desde el 22-dic: `F-oPRqWnU4o`** |
| **26 bajo el hielo** (Narvik, 1999) | 51,6 s | «historia primero» en **corte limpio**, 30 planos en `hielo_planos.tsx` (arroyo) y `hielo_hospital.tsx`. Voces 391 créditos. Auditoría: −14,3 LUFS · −3,1 dBTP · 32 cortes · cine APTA; aviso: 3,1 s sin corte fuerte desde el 46,9 s (las batas). Portada v1 «80 MINUTOS / BAJO EL HIELO / ¿SIGUE VIVA?». **Público** (`NWTf-3AiQMg`). |
| **27 el niño del Niágara** (9-jul-1960) | 54,7 s | «historia primero» en **corte limpio**, 33 planos en `niagara_planos.tsx` y `niagara_abajo.tsx` (decorado `niagara_set.tsx`). Voces ≈ 430 créditos. Auditoría: −14,3 LUFS · −3,4 dBTP · 31 cortes · mayor hueco 2,9 s · cine APTA · sin avisos. Portada v1 «50 METROS / Y SOLO 7 AÑOS / ¿SE SALVA?» (`portada_27_niagara_v1.jpg`). **Público desde el 23-dic: `jOKih6tkgwQ`** |
| 09 lotería | 44,4 s | confirmar 58268 / 400.000 € en loteriasyapuestas.es (host permitido) |
| **21 botella de luz** (Moser, Brasil 2002) | 53,1 s | YA SUBIDO en privado (`yFjm1AL2YmA`). Falta que el usuario escuche las frases 08/10/14/17 (Whisper oye «lefía», «entufe», «costado», «Sería»; rehacerlas ≈143 créditos, solo con su OK) y elija título y portada (`portada_21_botella_v1/v2.png`) |
| **22 Rjukan** (espejos de sol, Noruega 2013) | 63,0 s | «historia primero», 1.ª prueba de 60-75 s. Voces 531 créditos. Portada v1 «6 MESES SIN SOL / ¿Y CON ESPEJOS?». Final con 1,7 s de cola y fundido. **Público (lo publicó el usuario el 20-dic): `RZgGOMhbIzI`**. Portada v1 reaplicada tras publicar y comentario del canal puesto (falta que lo fije él en Studio). Rama `claude/short22-rjukan` |
| **20 v2 los 33** (la nota de la mina, Chile 2010) | 50,3 s | «historia primero» con el **gancho reforzado** (regla del 20-dic en MEMORIA: misterio en el fotograma 0, frase 1 de 2,9 s, corte en el 3,3 s). Voces 422 créditos. Piezas nuevas en `los33.tsx` (sonda con nota, corte de mina, galería, nota, atún, Fénix, rescate) y ambiente «mina». Portada v1 «700 m BAJO TIERRA / ¿Y ESTABAN VIVOS?». **Público (`ujsr3DrKxBo`, 20-dic)**, portada reaplicada y comentario puesto. Rama `claude/short20-los33-v2` |
| **23 Okene** (burbuja de aire, Nigeria 2013) | 63,8 s | «historia primero», tono serio. Voces 529 créditos. Portada v1 «3 DÍAS BAJO EL MAR / ¿Y SEGUÍA VIVO?». Público (`Mk05lEtrSZM`, 20-dic). Rama `claude/short23-okene`. **20-dic:** pasillo y vaso rehechos en 3D sin IA (`animacion/src/mascotas/tres/`: manos con esqueleto WebXR MIT, cel shading, linterna con luz real; dedos corregidos). Palma corregida (dedos doblan hacia la palma). Re-render hecho (`short23_final.mp4`, 63,8 s, −14,2 LUFS, apto) y enviado al usuario. Mojulo probado y descartado: sus manos son de pocos polígonos y se ven peor en primer plano |
| **19 v2 Apolo 13** (el «buzón» de cinta, 1970) | 59,5 s | «historia primero» con gancho reforzado (F0: la caja flota en la cabina con la alarma roja a tope; frase 1 de 2,8 s; cortes en el 1,6 y el 3,2 s). Voces 459 créditos. Piezas SVG sin IA en `apolo.tsx`. Auditoría: −14,3 LUFS · −3,1 dBTP · 26 cortes · cine APTA; aviso: 4,6 s sin corte fuerte desde el 24,8 s. Portada v1 «3 VIDAS / CON CINTA / ¿EN EL ESPACIO?» (`portada_19_apolo13_v1.jpg`). **PUBLICADO el 21-dic** (`ddVUZ50LdT8`, ver tabla de YouTube) |
| **24 Alvarenga** (náufrago, 2012-2014) | 59,1 s | «historia primero» con gancho reforzado (F0: en la playa de un atolón, un hombre de pelo y barba larguísimos baja tambaleándose de una barca llena de lapas; frase 1 de 2,4 s; cortes en el 1,4 y el 2,8 s; vuelve a esa playa al final). Voces 462 créditos. Piezas SVG sin IA en `alvarenga.tsx` (atolón, puerto, mar abierto, mapa de la deriva con la simulación de Hawái, comida, calendario, regreso). **v2 (20-dic, por «Hay q mejorar más los gráficos de personas y en general tdo»)**: personas con el rig nuevo `persona.tsx` (cara genérica con expresión, manos, sombreado) y decorados con `acabado.tsx` (nubes, rayos de luz, brillos, textura, sombras); comparativa en el scratchpad de la sesión. **Cierre «síguenos» (21-dic, prueba):** rótulo sin voz «¿Más historias que YA PASARON? · SÍGUENOS 🔔» en los últimos 2,4 s (elemento `siguenos`; tabla de preguntas por tipo de vídeo en `MEMORIA.md` §6). Auditoría: −14,3 LUFS · −3,4 dBTP · 30 cortes · cine APTA (31 tomas); aviso: 4,8 s sin corte fuerte desde el 52,7 s (el regreso a casa). Portada v1 «+1 AÑO / A LA DERIVA / SIN PISAR TIERRA» (`portada_24_alvarenga_v1.jpg`). **PUBLICADO el 21-dic** (`BfHBmQVUi8A`, ver tabla de YouTube) |

- Portadas: `output/portadas/portada_XX_*.png`. **Desde el 18 se hacen DESDE CERO** (decisión del usuario, 18-dic): mascota
  en pose extrema recortada (`portada_personaje.py`) + fondo propio luminoso + cifra gigante + sello rojo (`portada_kit.py`).
  Ejemplo: `episodios/short-18-koepcke/portada.py`. Guía: skill `thumbnail-checklist` § «Flujo del canal». Las antiguas se quedan.
- Fichas (título, descripción, fuentes): `episodios/short-XX-*/publicacion.md`. La subida las lee solas.
- Propuesta: 11 primero; 12-14 después de verificar sus datos; luego el 09.

## OAuth de YouTube (hay que hacerlo en cada sesión nueva: `token.json` no está en git)

**18-dic:** el `token.json` actual solo tiene upload + readonly + analytics. Si no se ha re-autorizado, el subidor usa esos
permisos y avisa (suficiente para subir y poner portada). El usuario eligió «acceso completo»: re-autorizar cuando pueda.
1. El usuario pone `client_secret.json` en la raíz.
2. Ejecuta `yt-auto publish autorizar`. El enlace sale partido en varias líneas: **únelo** antes de dárselo.
3. El usuario abre el enlace y elige el canal de marca **«Bip, Ya Pasó»**, no el personal.
4. Ejecuta `yt-auto publish autorizar --respuesta '<url localhost>'` y comprueba que el canal que imprime es el correcto.

Permisos: acceso completo (`youtube`, `force-ssl`, `upload`, `readonly`, `analytics`, `analytics-monetary`).

La clave de la Data API del entorno da «API key not valid». Para `competitive` usa el token OAuth: script de ejemplo en el
historial de la rama `claude/jolly-davinci-82vjmv` (transporte httpx con `Authorization: Bearer`).

## Comandos clave
- **Subir:** `yt-auto publish upload shortXX_final.mp4 --episodio short-XX-slug [--titulo "…"] [--portada IMG]`
  - Siempre en PRIVADO, con contenido sintético marcado.
  - Hacerlo público solo si el usuario lo pide para ese vídeo, y después de su revisión humana (regla 1).
- **Comentar como el canal:** `yt-auto publish comentar VIDEO_ID "texto"`. Solo funciona en vídeos públicos.
- **Estadísticas:**
  - `yt-auto analytics canal [--dias 28]`
  - competencia: `yt-auto competitive canal <ids…>`; informe del 17-dic en `output/canales/informe_competencia_20261217.md`.
- **Render:** desde `animacion/`, `bash herramientas/render_mascotas.sh short-XX`. Crea `shortXX_final.mp4` en la raíz y lo audita (~2,5 min un Short de 43 s). Para iterar: `BORRADOR=1` (540×960, ~1 min); `PERFIL=1` lista los fotogramas lentos. Un render a la vez (bloqueo automático).
- **Fotogramas:** `npx remotion still` falla aquí. Usa:
  `node herramientas/hoja_contactos.mjs Mascotas "f1,f2" OUT.jpg escala cols '{"episodio":"short-XX"}'`
  - Para sacar fotogramas sin subtítulos: copia `public/short-XX` a una carpeta temporal y pon `subtitulos_y: 9000` en el JSON.
- **Voces sin créditos:** `herramientas/armar_dialogo.py EP --tempo T`, `quitar_frase.py`, `recortar_frase.py`.
- **Medios en git:** van con `git add -f RUTA`. Secretos jamás: `token.json`, `client_secret.json`, `output/_oauth_estado.json`.

## Vestuario y estados (17-dic, rama `claude/vestuario`, ya fusionada)
Trajes completos (22), accesorios de mano (14), estados que crecen (11), pantallas de Bit (9), luz (oscuro con haces reales,
alarma, selva, agua) y estudio vestido (6 temas), todo declarativo en `episodio.json`. Guía: `mascotas.md` §Vestuario.
Muestras: `output/vestuario_muestra.png` y `output/vestuario_demo.mp4` (demo sin voz, NO publicar). Pensado para 18-20.

## Motor de cine (18-dic, rama `claude/cine`; piloto: Short 18)
Planos con intención declarados en `episodio.json` (todo opcional; sin estas claves los Shorts antiguos salen idénticos):
`tomas` (tamaño, ángulo, movimiento, raccord de miradas, hombro, subjetivo, profundidad por toma), `profundidad`, `atmosfera`
(niebla, lluvia por capas, rayos, polvo, bokeh), `primer_termino` (hojas/ramas/gotas desenfocadas), `luz_cine`, `grado`
(presets estudio · selva · tormenta · amanecer · noche · calido · frio · nublado · neutro · epoca), `relampagos`, `pausas`,
`sonido.ambientes` (con J-cut) y `subtitulos_sombra`. Código: `src/mascotas/camara_cine.tsx`, mundos `selva.tsx`,
sonido `herramientas/sonido_cine.py`, auditor `scripts/auditar_cine.py`, texturas `herramientas/precalcular_cine.py`.
El 18 se genera con `episodios/short-18-koepcke/generar_episodio.py` (tabla de 44 tomas en `planificacion.md`).
Lección: con etalonaje oscuro el detector de cortes (umbral 0,22) no ve los cortes entre planos del mismo tono; hacen
falta cambios de luz reales (relámpago, fogonazo de salto de tiempo, preset claro, inserto de otro color).
**Pendiente:** recetas de secuencia reutilizables (caída, viaje, rescate…) para que 19 y 20 salgan combinándolas.

**Short 21 (18-dic, segundo episodio de cine):** decorados `src/mascotas/brasil.tsx` (barrio y casa de día/noche, botella de
luz en el techo, botella de 2 L, tejado con taladro, vela, ventana que se apaga, ojos en la oscuridad, mapa de luces, tejados
que se encienden, coche de 1974). La oscuridad admite fuentes `zona` (rectángulos fuera del velo) y `fundido: 0`. Sonidos y
ambientes nuevos (barrio, barrio_noche, casa, casa_noche) en `sonido_cine.py`. Generador: `episodios/short-21-botella-luz/
generar_episodio.py`. Lecciones: un texto/onomatopeya dentro de un plano detalle se escala ×3,3 (ponerlo pequeño y centrado);
`portada_personaje.json` debe vaciar `luz` y subir a la mascota (el recorte ignora el 30 % inferior).
Ojo: cada render deja un bundle de ~200 MB en `/tmp/remotion-webpack-bundle-*`; si el disco se llena, bórralos.

## Plantilla obligatoria de cada Short
Detalle en `.claude/skills/short-animado-pro/references/lecciones.md`.
- Fotograma 0 lleno, en el ESTUDIO, con el suceso y una tarjeta de cifra o pregunta.
- Frase 2 = «Bip. Ya pasó.», con el portal enseguida.
- Tarjeta «ESPERA…» a los 7-9 s.
- Un golpe cada 6-8 s; nunca más de 3 s sin un cambio fuerte.
- Duración: 40-45 s.
- Vuelta al estudio al final (regla 10).
- Al menos 2 gags propios.

Biblioteca de animación: `references/mascotas.md` §«Biblioteca» (locomoción, poses, interacciones, gags, props, infografías).

## Retención real (analytics del 19-dic, `output/analytics/canal_2026-12-18.md`)
Solo hay curvas de 3 Shorts (la API va 2-3 días por detrás): volcán (41,6 s) 68 % visto y 38 % llega al final; melaza
(44,7 s) 48 % y 21 %; emús (59 s) 37 % y 13 %. Todos los públicos rondan 1.000-1.400 vistas (prueba inicial del feed).
Coincide con el análisis de Studio del 19-dic (más de 100 Shorts de 2x en el nicho): títulos de afirmación con giro y cifra
concreta, gancho con número en los 2 primeros segundos, y probar píldoras de 25-30 s frente a mini-historias de 50-70 s.
**17 «historia primero», primeras 2 h (Studio, 19-dic):** 1.154 vistas, 472 interesadas, 47,9 % «se quedaron viendo»,
22 s de media (46,7 %), 8 likes (~10 ‰, de los mejores del canal). Retención media como la melaza; peor que el volcán.
**Curva del 17, mirada el 22-dic (API):** 1) la caída del principio **no** desaparece: pierde el 47 % entre el s 4 y el 10, como los emús y peor
que el volcán (33 %). 2) La gente **no** se va a los 22-23 s (ahí está plano), sino en la frase 3, la del lugar y el año (s 5-9). 3) **No** pasa de 1.400:
1.344 vistas, mismo techo. Media 22 s (47 %), 45 % se quedan, 0 suscriptores. El formato «historia primero» sin un gancho visual fuerte no basta.

## Hecho el 21-dic (noche): Short 13 en 3D y Short 14 en 2D pintado
- **13 (3D):** tomas en `public/short-13/3d/*.mp4` (en git), montaje con `generar_episodio.py . short-13` y
  `SIN_AUDITAR_GAGS=1 render_mascotas.sh short-13`. Las tomas salen de `animacion/blender/short13.py`; solo hay que rehacerlas para cambiar algo.
- **14 (2D pintado):** el motor acepta `pintados: [{t, plano}]` en `episodio.json` (planos a pantalla completa de `planos_pintados.tsx`).
  Piezas grandes en `sau_piezas.tsx`; sonidos nuevos en `sonido_fx.py` (gota, riada, crujido, bocinas, trueno…). Ver un plano suelto:
  `node herramientas/foto2d.mjs PlanoPintado "20" DIR 0.35 '{"plano":"sau_tapa","dur":60}'`.
- Guiones 09, 11, 12, 15 y 16 reescritos (`episodios/GUIONES_NUEVO_FORMATO.md`), sin voces.

## Siguiente paso (23-dic)
000. **Short 27, el niño del Niágara** (`episodios/short-27-niagara/`): **terminado el 23-dic** (guion verificado, voces, vídeo, portada y ficha).
   **Público desde el 23-dic** (`jOKih6tkgwQ`), con comentario y portada reaplicada. Falta: la revisión del usuario (qué miró y minutos) y medir
   a las 48-72 h (25-26 dic) contra el 25 y el 26. Visitas el 23-dic a las 19:45 UTC: Short 25 = 2.417 · Short 26 = 1.472.
00. **Short 26, 80 minutos bajo el hielo** (`episodios/short-26-bajo-el-hielo/`): **terminado el 23-dic** (guion, voces, vídeo, portada y ficha; el usuario
   autorizó hacerlo todo de una vez). **Publicado el 23-dic por el usuario** (`NWTf-3AiQMg`), portada reaplicada. Al reaplicarla llevaba
   181 vistas y 3 me gusta. Falta medir a las 48-72 h (¿repite la receta del 25?) y que el usuario dé su revisión (qué miró y minutos).
0. **Short 25, el piloto fuera del avión** (`episodios/short-25-piloto-ventana/`): **publicado el 22-dic** por el usuario
   (`F-oPRqWnU4o`), portada reaplicada. **Es el más visto del canal: 1.778 vistas en 9,6 h; 69 % se quedan y ≈ 79 % visto** (Studio). Lectura y receta en
   `MEMORIA.md` (22-dic). Falta la curva de retención (API, hacia el 24-25 dic). La próxima historia debe seguir esa receta.
   El 13 (3D) y el 14 (2D pintado) están terminados y **sin subir**: el usuario prefirió buscar una historia más fuerte.
   El 09 (lotería) caduca: el sorteo es hoy, 22-dic.
1. **Próxima historia**, en formato «historia primero» con el gancho reforzado (`MEMORIA.md` §6):
   - **Apolo 13 v2** (`episodios/short-19-apolo13`): **hecho el 20-dic** (`short19_final.mp4`, portada y `publicacion.md`).
     Espera la revisión del usuario; no se sube sin su permiso (en privado y marcado como sintético).
     Novedades del motor: `MarcaLuz.fase` (y `fase` en `cabina_lm`): la alarma roja a tope en el fotograma 0; la sirena
     sigue la fase global del latido.
   - **Alvarenga** (náufrago 2012-2014, `episodios/short-24-alvarenga`): **hecho el 20-dic** (`short24_final.mp4`, 59,1 s,
     portada v1 y `publicacion.md`). Voces revisadas por el usuario (16, 11 y 04 bien); no se sube sin su permiso.
     Ambientes nuevos de sonido: `playa`, `playa_noche`, `mar_tormenta`; efecto `fuera_borda()` (motor de lancha).
     **v2 de gráficos (20-dic):** `persona.tsx` + `acabado.tsx`; usarlos en TODA historia nueva (lección en `lecciones.md`).
     Falta que el usuario vea la v2; no se sube sin su permiso.
   - Siguiente historia: elegir de `MEMORIA.md` (próxima tanda).
2. **Medir el gancho:** en Analytics, el porcentaje de vistos frente a deslizados del 20 v2 (gancho de 2,9 s) comparado
   con el 23 (gancho de 4,6 s), cuando haya datos (1-2 días).
3. Fijar en Studio los comentarios del 20 y el 23 (eso lo hace el usuario).

## Ideas de la competencia, pendientes de probar
- Constancia: 1 Short al día.
- Una prueba de 55-65 s.
- Temas «David contra Goliat» o latinoamericanos (público de MX, CO y PE), siempre con datos verificados.
- Series en varias partes.
- 19-dic, 2.ª tanda de canales (`output/canales/informe_canales_nuevos_20261219.md`):
  - fórmula de título fija como serie (Un Minuto de Porqués pasó de 46 k a 800 k de mediana con «Lo condenaron a…»);
  - duraciones de 60-180 s;
  - ingeniería que parece imposible («Ese techo NO tiene columnas… y no se cae», 25 M);
  - temas por verificar: Rjukan (espejos), hielo a la India, techos sin columnas.

## Dudas abiertas
- 16: ¿multa «a la NASA» o «a EE. UU.»?
- 17: la frase 2 suena «Vid»; dura 38,6 s.
- Destello blanco del portal.

## Cómo trabajar sin gastar tokens
- El entorno se instala solo; `PY_VOZ` ya está definido.
- Lee solo la sección de `AGENTS.md` que toque y el `SKILL.md` de `short-animado-pro`.
- No leas `docs/`, `research_notes/`, `reports/` ni `animacion/src/` entero. Para los JSON de los episodios bastan `tipos.ts` y `mascotas.md`.
- ElevenLabs: di el coste antes y espera el OK.
  - Voces: chispa `JXKC6g96nvqwJJ4ZfeLH`, topo `zfAnVqMiY4hPF30s4KLM`, bit `UHXz0uB51wGSSDX9prQb`.
  - Modelo: `eleven_v3`.
- Al terminar: commit y push en tu rama, y actualizar este archivo.
