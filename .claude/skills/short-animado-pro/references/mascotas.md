# Plantilla de episodio con mascotas (Chispa, Topo, Bit)

> **Formato antiguo (Shorts 03-16, 18 y 21).** Los Shorts nuevos siguen `FLUJO.md`: sin estudio, portales ni gags. De aquí siguen valiendo las marcas de
> tiempo, el formato de `episodio.json`, la música, los efectos y las acciones de las mascotas.

Episodio de referencia: **Short 03 «diez días»** (`animacion/public/short-03/episodio.json`).
Todo el vídeo sale de un JSON: no hay que escribir código nuevo por episodio.

## Flujo (≈ 8 pasos)

| # | Paso | Comando / herramienta | Puerta |
|---|---|---|---|
| 1 | Esqueleto | `python animacion/herramientas/nuevo_episodio_mascotas.py short-04 tema "Título"` | — |
| 2 | Guion + datos | editar `episodios/short-04-tema/frases.json` y `guion.md` (skill `fact-check-datos`) | tabla verificada + **aprobación del usuario** |
| 3 | Voces | ElevenLabs MCP `creative_generate_speech`, una llamada por frase, `eleven_v3`, `generations_count: 1`, voice_id de `animacion/public/personajes/voces_mascotas.json`, todas en el mismo `flow_id`. Descargar en orden a `animacion/public/short-04/frases/NN.mp3` (o `voces_elevenlabs.py short-04 --si` con API key) | decir el coste antes (~0,5 créditos/carácter). Nunca repetir una llamada para reintentar |
| 4 | Diálogo | `animacion/herramientas/armar_dialogo.py short-04 --tempo 1.07` (con `.venv-voz`): monta `voz.wav`, `linea_tiempo.json` con **tiempos por palabra** (faster-whisper) y las envolventes | ≤ 60 s contando la `cola`; si no, pausas negativas o `--tempo 1.09` |
| 5 | Pronunciación | transcribir con faster-whisper (decodificar a wav 16 kHz con ffmpeg) | dudas → al usuario |
| 6 | Escena | rellenar `animacion/public/short-04/episodio.json` (formato abajo) | `npx tsc --noEmit` |
| 7 | Revisión rápida | `node herramientas/hoja_contactos.mjs Mascotas "f1,f2,…" hoja.jpg 0.33 6 '{"episodio":"short-04"}'` | nada tapado, textos legibles |
| 8 | Render final | `animacion/herramientas/render_mascotas.sh short-04` (sonido + vídeo + mezcla + auditoría) | auditor sin bloqueos → revisión humana |

Studio: composición **Mascotas**; cambiar la prop `episodio` para ver otro.

## Marcas de tiempo (relativas a las frases)

`"3"` inicio de la frase 3 · `"3+20"` 20 fotogramas después · `"3-6"` 6 antes · `"3>"` final de la frase 3 · `"3>+10"`.
30 fps → 15 fotogramas = medio segundo. Si se regenera una voz, todo se recoloca solo.
Un elemento sin `hasta` desaparece al empezar la frase siguiente a su `desde`.

## episodio.json

```jsonc
{
  "titulo": "…",
  "voz": "short-04/voz.wav",
  "reparto": {                              // los tres o solo algunos
    "chispa": {"x": 220, "aparece": "1-6"}, // aparece: cuándo cae (por defecto, justo antes de su 1.ª frase)
    "topo":   {"x": 540},
    "bit":    {"x": 860, "espejo": true},   // espejo: mira hacia la izquierda
    // movimientos: se desplaza a x en la marca t (brusco = empujón con rebote)
    // "topo": {"x": 540, "movimientos": [{"t": "4+6", "x": 640, "brusco": true}, {"t": "5+10", "x": 540}]}
  },
  "escala": {"base": 0.62, "crece": 0.08},  // opcional: tamaño y cuánto crece el que habla
  "golpe_cada_turno": 0.6,                  // sacudida suave en cada cambio de turno
  "golpes": [{"t": "9+32", "fuerza": 1.4}], // ≥ 1.3 añade sub-grave y la música se calla justo antes del más fuerte
  "noche": [["16", "17+2"]],                // tramos de noche (luna, estrellas, música baja)
  "cola": 19,                               // fotogramas tras la última frase
  "sonido": {"bips": ["2", "12"], "tempo": 132, "sin_musica": false},
  "planos": [                               // cámara (opcional); zoom 1 = plano general
    {"t": "1-6", "zoom": 1.9, "quien": "chispa", "corte": true}, // primer plano de quien (la cara queda bajo el subtítulo)
    {"t": "1+90", "zoom": 1, "corte": true},  // corte seco a general (cuenta como cambio fuerte)
    {"t": "12+19", "zoom": 1.35, "quien": "topo"}, // sin corte: la cámara viaja con un muelle
    {"t": "4", "zoom": 1.15, "x": 440, "y": 1150} // o encuadre por coordenadas
  ],
  "acciones": {                             // además de la caída inicial automática
    "chispa": [{"t": "1+16", "accion": "presenta"}, {"t": "2", "accion": "reposo", "mira": [1, 0]}]
  },
  "elementos": [ … ]                        // ver tabla
}
```

**Actuación de voz (eleven_v3)**: etiquetas en inglés al principio de la frase en `frases.json`: `[clears throat]`, `[scoffs]`,
`[proudly]`, `[laughing]`, `[yawns]`, `[gasps]`, `[sighs]`, `[whispers]`. Se envían a ElevenLabs pero `armar_dialogo.py` las quita
del subtítulo. Cada etiqueta de sonido (risa, bostezo) añade 0,3-0,9 s: recalcula la duración.
Acompaña la etiqueta con la acción del muñeco (risa → `rie`, bostezo → `bosteza`, orgullo → `orgulloso`).

**Acciones**: `reposo · entra · saluda · senala · presenta · levanta · piensa · sorpresa · salta (en bucle) · corre · sale (se va por la derecha)`
· **gags**: `empuja` (brazos al frente, inclinado) · `golpeado` (aplastado, tambaleo y ojos en espiral) · `rie` (ojos ^ ^, vibra) ·
`bosteza` (se estira, ojos cerrados) · `orgulloso` (manos en la cintura, saca pecho) · `enfada` (cejas hundidas, tiembla) ·
`triste` (cejas caídas, mira al suelo, se desinfla).
`mira: [x, y]` entre -1 y 1. En el personaje con `espejo`, x positivo mira hacia la izquierda.
Truco de la pelea: los que no hablan miran al que habla (`reposo` + `mira`).

**Elementos** (todos llevan `desde` y opcionalmente `hasta`):

| tipo | campos | uso típico |
|---|---|---|
| `rotulo` | texto, y, size, rot, fondo, color | titular de 1-4 palabras |
| `sello` | texto, x, y, size, rot, color | golpe: «MITO», «−10 DÍAS», «¡ZAS!» |
| `contador` | hasta_valor, etiqueta, y, dur, color | cifra que se cuenta delante del espectador |
| `reloj` | texto, minutos, y | tiempo |
| `taco` | cabecera, hojas[{t, dia, nombre}], rafaga{t, de, a, cada, nombre, final}, y, escala[ini, fin] | fechas; las hojas arrancadas salen volando |
| `mes` | titulo, dias, tachar[a, b], tacha_desde, resaltar[], y | calendario mensual con tachones |
| `tarjeta` | titulo, filas[{texto, t, color}], y | ficha con filas que aparecen una a una |
| `cartel` | texto, x, y, rot, cae | protesta; `cae` lo tira |
| `bocadillo` | texto, quien, y (870), color | frase corta sobre un personaje |
| `zzz` | x, y, color | sueño |
| `lottie` | src (`lottie/x.json`), x, y, ancho, loop | animación de LottieFiles (`lottie_bajar.py`) |
| `efecto` | efecto (`gota` · `vena` · `estrellas` · `rayos` · `signo`), quien, texto (signo: «?», «!?»), color | cómic pegado a la cabeza de la mascota (la sigue y se acerca con la cámara) |
| `gag` | gag, quien, hasta? (por defecto la duración del gag), objeto?, propio? | gag de reacción de la biblioteca (ver «Biblioteca de gags»): deforma/colorea a la mascota y suena solo |
| `cuadro` | src (`short-04/archivo/x.jpg`), credito, x, y, ancho, alto, rot, marco (`oro`/`papel`), titulo | imagen de archivo enmarcada con zoom lento y **crédito/licencia en el pie** |

Capas: `cartel`, `bocadillo`, `zzz` y `efecto` viven «en el mundo» (se acercan con la cámara); el resto es grafismo fijo en
pantalla (siempre legible). Se puede forzar con `"capa": "mundo" | "pantalla"`.

**Imágenes de archivo** (autoridad real, anti-AI-slop): Wikimedia Commons. Licencia con
`api.php?action=query&prop=imageinfo&iiprop=url|extmetadata&titles=File:…` (campo `LicenseShortName`); solo dominio público,
CC0, CC BY o CC BY-SA (con atribución en el `credito`). Descargar miniaturas `…/thumb/…/1280px-…` de `upload.wikimedia.org`
despacio (Wikimedia devuelve 429 si hay ráfagas: 1 descarga cada 20-60 s). Anotar fuente y licencia en
`public/<ep>/archivo/CREDITOS.md` y en la descripción del vídeo.

Zonas: atrezo entre y≈100 y y≈850 · subtítulos desde y=880 · cabezas de las mascotas ≈ y 1150 · pies 1555 ·
por debajo de 1560 va la interfaz de YouTube (no poner nada importante).

### Cierre «síguenos» (en prueba desde el Short 24)
`{"tipo": "siguenos", "desde": "<última>>-20", "texto": "¿Más historias que *YA PASARON*?"}` al final de `elementos`
(encima de todo). Opcionales: `boton` (por defecto «SÍGUENOS»), `y` (300). Pregunta según el tipo de vídeo: tabla en
`MEMORIA.md` §6. Sin voz.

## Nivel 2: boca, escenarios, sonido real (Short 03 v3)

- **Visemas**: `armar_dialogo.py` escribe `public/<ep>/visemas.json` (una letra por fotograma y mascota, sacada de los
  tiempos por palabra). El muñeco dibuja la boca según la vocal/consonante (A abierta, E/I estiradas con dientes, O/U
  redondas, M/B/P labios cerrados, F/V dientes) mientras la envolvente dice que habla. Si falta el archivo, boca por volumen.
- **Escenarios** (siluetas al fondo, cambian con fundido): `"escenarios": [{"t": "3", "tipo": "muralla"}, …]`.
  Tipos: `roma` (cúpula y columnatas) · `templo` · `muralla` (Ávila) · `pueblo` (casas y campanario) · `campo` · `ninguno`.
  Uno por bloque del relato, no por frase.
- **Sonido real de ElevenLabs** (opcional, gasta créditos; avisar antes): efectos con `eleven_text_to_sound_v3`
  (`duration_seconds`) y música con `eleven_music_v2_5` (`instrumental: true`, `duration_seconds` = duración del vídeo),
  vía MCP `creative_generate_in_flow`. Se guardan en `public/<ep>/sonido/` (fuera de git) y se declaran en `episodio.json`:
  `"sonido": {"musica_archivo": "short-03/sonido/musica.mp3", "musica_vol": 0.32,
  "archivos": [{"t": "1+70", "src": "short-03/sonido/gallo.mp3", "vol": 0.45}]}`. La música se automatiza sola: entrada
  suave, hueco antes del golpe más fuerte, más baja de noche, fundido final. Sin archivos → música y efectos sintetizados.
  Coste del 03: 4 efectos + 60 s de música ≈ 470 créditos.

## Modo cine: viajes a la historia (Short 04 · `src/mascotas/cine.tsx`)

Para episodios donde las mascotas **viajan dentro** de la historia. Todo es opcional en `episodio.json`:

| Campo / elemento | Qué hace |
|---|---|
| `mundos: [{t, tipo, luz?, viaje?}]` | decorado desde t: `estudio` (fondo de color de siempre), `outback`, `presa`, `camino`; luz `dia/amanecer/atardecer/noche`; `viaje` = travelling en px/s (el decorado se desplaza en parallax de 4 capas) |
| `bandas: [[a, b]]` | bandas negras de cine (úsalas solo en 2-3 momentos de acción) |
| `lento: [[a, b, factor]]` | cámara lenta del «tiempo del mundo» (emús, partículas, ruedas); la voz sigue normal |
| `plano.latigo: true` | barrido con desenfoque y desplazamiento (cuenta como corte); bueno para disimular cambios de sitio |
| `reparto.X.trajes: [{t, traje}]` | `general` (sombrero de ala con 3 estrellas), `soldado`, `salacot`, `gorra`, `ninguno` |
| `portal {x, y, r, absorbe, escupe}` | remolino; en `absorbe` las mascotas encogen girando hacia él (14 f) y desaparecen; en `escupe` vuelven a caer (`entra`). Hay destello blanco en ambos. Pon el cambio de `mundos` en la marca de `escupe` y deja ≥ 15 f entre absorbe y escupe |
| `emu {x, y?, esc, corre, jefe, mira:'frente'/'camara', espejo, delante, soloCabeza, movimientos}` | emú suelto; `jefe` = más grande, negro, con ceño |
| `bandada {n, de_x, a_x, y, prof:[p0,p1], semilla, dur, quietos, dispersa}` | N emús en profundidad; los cercanos (d > 0.85) se pintan delante de las mascotas. `quietos` + `de_x = a_x` = rebaño pastando en el horizonte. Un emú que cruza rápido = bandada de 1 con `prof [1,1]` |
| `camion {x}` | camión de 1930 delante de las mascotas (la caja les tapa las piernas) y ellas botan con él. Ponlas dentro: caja de x−420 a x+140 |
| `ametralladora {x, esc, espejo, dispara, atasca}` | de dibujo, sin realismo; delante de las mascotas (Topo «la maneja»); al atascarse humea y se cae el cañón |
| `onomatopeya {texto, x, y, size, color, rot}` · `particulas {clase: polvo/plumas/confeti}` · `cartela {texto, sub, y}` | grafismo de cómic, partículas y título de película con máquina de escribir |

`"nombres": false` en `episodio.json` quita la etiqueta con el nombre de quien habla (recomendado: el usuario la ve innecesaria).

Reglas del modo cine:
- Sin sangre ni bajas dibujadas: el «daño» va en contadores, plumas y onomatopeyas.
- En los decorados no cambia el color de fondo con quien habla: compensa con más cortes (cada 2-4 s).
- Al cambiar de mundo, mueve a las mascotas con `movimientos brusco` y tapa el desplazamiento con `latigo`, una caída (`entra`) o un plano cerrado a otra cosa.
- Revisa siempre la hoja de contactos: los emús de una bandada lenta pueden no entrar nunca en plano (ajusta `de_x`/`dur`).

## Música: sintetizada y gratis por defecto (decisión dic-2026)

La música de ElevenLabs costaba ~450 créditos por episodio (casi la mitad del total). Ahora se usa
`herramientas/musica_sintetica.py` (gratis, sin licencias), con 5 estilos: `comedia`, `aventura`, `tension`, `misterio` y
`epica` (persecuciones y clímax: imita la pista de ElevenLabs del Short 04 — 117 bpm, do mayor, F–Fm–C–G, cuerdas en
semicorcheas, taikos, platillos, metales heroicos y coro; equilibrada midiendo su reparto de energía por bandas).
En `episodio.json`:

```json
"sonido": {"musica_vol": 0.6, "musica": {"estilo": "aventura", "secciones": [
  {"t": "1-10", "estilo": "comedia", "nivel": 0.5}, {"t": "6", "estilo": "tension", "nivel": 0.5},
  {"t": "6+38", "estilo": "aventura", "nivel": 1.0}]}}
```

`nivel` (0-1) suma capas: en aventura, ≥ 0.3 ostinato grave, ≥ 0.5 timbales y caja, ≥ 0.7 metales. Pon los cambios de
sección en los cortes. Sin `secciones` se calcula sola (bandas = clímax, cámara lenta = tensión). `musica_archivo`
sigue funcionando si algún día se quiere una pista externa. Para cambiar solo el sonido de un vídeo ya renderizado
(~1 min, sin volver a renderizar): `bash herramientas/remezclar_mascotas.sh short-04 short04_guerra_emus.mp4`.
Ahorro también en efectos: reutiliza los de `public/short-0X/sonido/` antes de generar nuevos.

## Versión en otro idioma (Short 03 → `short-03-en`)

1. `episodios/<ep>-en-*/frases.json` traducido (mismas etiquetas de actuación; el contenido verificado es el mismo).
2. Voces: las mismas voice_id hablan inglés con `eleven_v3` (≈ 570 créditos el 03).
3. `armar_dialogo.py <ep>-en --tempo 1.14 --idioma en` (el inglés se alarga: ajustar tempo y pausas hasta ≤ 60 s;
   `--idioma` cambia cómo se leen los años para alinear palabras: 1752 → «seventeen fifty-two»).
4. `public/<ep>-en/episodio.json`: copia del español con `voz` cambiada, **todos los textos en pantalla traducidos**
   (rótulos, taco, tarjetas, carteles, créditos) y las marcas `N+k` reajustadas: el desplazamiento se escala por la
   duración de la frase y los golpes ligados a una palabra se ponen a mano mirando sus tiempos en `linea_tiempo.json`.
   Imágenes y sonidos se reutilizan del episodio original (rutas `short-03/...`).
5. Hoja de contactos: los textos ingleses son más largos; revisar solapes (en el 03, «CAESAR'S CALENDAR» → «CALENDAR»).

## Después de publicar: curva de retención

```bash
python animacion/herramientas/retencion_episodio.py short-03 curva.csv
```
`curva.csv` = exportación de «Retención de la audiencia» de YouTube Studio (posición en s, mm:ss o %). Lista la retención a
3 s, las caídas más fuertes con la frase, el plano, la actuación y lo que había en pantalla, y las subidas (relecturas).
Cada caída es una hipótesis que se anota en `lecciones.md`.

## Reglas aprendidas (Short 03)

- Cámara: primer plano con corte en el gancho y en cada remate; plano general con corte cuando entra el grafismo. Así no hay
  tramos de > 5 s sin cambio fuerte (el 03 v1 tenía uno de 7,7 s entre 4,4 y 12,2 s).
- **Biblioteca de gags (dic-2026, `src/short/gags.tsx`)** — usar en vez de repetir `golpeado`/`gota`/`estrellas`.
  Muestra visual: `output/gags_muestra.png` (composición `GagsMuestra`). Cada gag trae su sonido sintetizado (`sonido_gag`).
  | gag | quién | qué pasa (duración por defecto) |
  |---|---|---|
  | `tortita` | todos | aplastado plano y recupera con «boing» (34) |
  | `carbonizado` | todos | negro de hollín, humeando; solo parpadean los ojos (70) |
  | `congelado` | todos | bloque de hielo, el tiempo se para; estalla al final (70) |
  | `chicle` | todos | pegado al suelo, se estira con hebras rosas y vuelve de golpe (50) |
  | `disparado` | todos | sale disparado fuera de plano y cae en plano (56) |
  | `flan` | todos | tiembla como un flan (40) |
  | `globo` | todos | se deshincha revoloteando y se rehincha (56) |
  | `alma` | todos | el alma sale con aureola y vuelve de golpe (54) |
  | `sin_casco` | Topo | el casco sale volando y rebota; se tapa la calva (64) |
  | `incrustado` | todos | objeto clavado en la cabeza; `objeto`: chatarra · ladrillo · tornillo (90) |
  | `mandibula` | todos | mandíbula al suelo y lengua desenrollada (40) |
  | `escondido` | Topo | se mete en el casco; solo asoman los ojos (60) |
  | `abollado` | Topo | casco abollado hundido hasta las gafas (60) |
  | `hundido` | todos | cae por una grieta, solo asoma la mano, sale de un salto (70) |
  | `vuela_paraguas` | todos | el paraguas se lo lleva el viento; se da la vuelta y cae (80; `objeto: izquierda`) |
  | `enredado` | todos | enredado en cables con enchufe y auricular (70) |
  | `pegado` | todos | aplastado contra una pared y se despega (56; `objeto: derecha`) |
  | `error404` | Bit | pantalla «ERROR 404» con glitch y reinicio (46) |
  | `antena_chispas` | Bit, Chispa | la antena echa chispas (40) |
  | `erizada` | Chispa | se eriza entera, pinchos alrededor (40) |
  | `ojos_tapados` | Chispa | se tapa los ojos y mira entre los dedos (54) |
  Reglas (las vigila `auditar_gags.py`): ninguna reacción/efecto/gag > 2 veces por vídeo; ≥ 2 gags `"propio": true`
  (exclusivos de la historia, p. ej. `hundido` en la grieta de Valdivia); no repetir un gag que ya está en ≥ 3 de los
  últimos 5 episodios. Que Chispa y Bit no reaccionen igual ni a la vez que Topo.
- Gag físico = acción + efecto + sonido: empujón (`empuja` + `movimientos` brusco + `golpeado` + `gota`), golpe del sello
  (`golpe` ≥ 1.3 + `golpeado` + `estrellas`). `sonido_mascotas.py` pone los efectos solo.
- No pongas `bocadillo` con la misma frase que el subtítulo en un primer plano: se duplica.
- Un `cuadro` no convive con otro grafismo grande: dale su propio hueco (p. ej. retrato → luego el calendario).
- Un zoom con muelle (sin `corte`) no lo cuenta el auditor como cambio fuerte: en frases largas (> 4 s) usar `corte`
  también para volver al plano general.
- Un primer plano tapado por un grafismo grande tampoco cuenta: dale zoom ≥ 2 o sepáralo del grafismo.

- Cada turno de voz cambia el color de fondo y hace crecer al que habla: cuenta como «cambio fuerte de plano».
- Un elemento visual nuevo cada 2-4 s; el auditor avisa si un tramo pasa de 5 s sin cambio fuerte.
- Las cifras dichas → `contador`; las negaciones/correcciones de Bit → `sello` rojo + `bocadillo` «ERROR».
- El cierre en bucle: el último elemento repite el visual del gancho (en el 03, el taco vuelve al «JUEVES 4»).
- Topo puede decir cosas falsas solo si Bit las corrige en pantalla en la frase siguiente.

## Biblioteca de movimiento y elementos (dic-2026)
Todo es declarativo desde `episodio.json` y retrocompatible (los episodios 03-17 se ven idénticos). Hojas de muestra:
`output/biblioteca_personajes.png` (composición `CatalogoPersonajes`), `output/biblioteca_elementos.png`
(`CatalogoElementos`), catálogo animado `Catalogo` en Studio y demo `output/biblioteca_demo.mp4` (episodio
`public/biblioteca-demo`, NO publicable). Código: `src/short/locomocion.ts`, `src/short/utileria.tsx`,
`src/mascotas/movimiento.ts`, `src/mascotas/biblioteca.tsx`, `src/mascotas/biblioteca_elementos.tsx`; sonido en
`herramientas/sonido_biblioteca.py` (sale solo, sin configurar nada).

### Movimiento real de las mascotas
| Qué | Cómo | Valores |
|---|---|---|
| Desplazarse con ciclo de pasos | `reparto.X.movimientos[]` con `accion` | `anda` · `corre` · `gatea` · `nada` · `vuela` · `trepa` · `resbala` · `arrastrado` · `salta` (arco, `alto`) · `cae` (gravedad) |
| Parámetros del trayecto | `{t, x, y?, accion, dur?, alto?, gira?, objeto?}` | `y` = altura sobre el suelo (px); los pies siguen la distancia (no patinan); se gira sola hacia donde va (`gira: false` lo evita) |
| Poses de cuerpo | `acciones.X[] = {t, accion, objeto?}` | `agacha` · `sienta` · `tropieza` · `tira` (cuerda) · `carga` (`objeto`: caja/roca/saco/cofre/sandia) · `montado` · `espalda` |
| Actuación | ídem | `explica` · `discute` · `llora` · `asustado` · `celebra` · `encoge` · `cruza` · `aplaude` · `facepalm` · `susurra` · `duerme` · `come` (`objeto`: muslo/manzana/pizza/helado/bocata) · `mapa` · `prismaticos` · `lupa` |
| Interacciones | `{"tipo":"interaccion","clase":…, "quien":…, "con":…, "desde", "hasta"}` | `choca` · `abrazo` · `empujon` · `carga` · `hombros` · `pelea` · `esconde` · `tira_mano` |
| Gags nuevos | `{"tipo":"gag",…}` | `corazones` · `bombilla` · `derretida` · `mareo` · `vapor` · `revolcon` · `ojos_estrella` · `sonrojo`; solo Bit: `pantallazo_azul` · `cortocircuito` · `escaneo` · `descargando` |

Si una mascota anda mientras tiene una pose (`explica`, `mapa`…), los brazos siguen la pose y las piernas el ciclo.

### Elementos genéricos (`src/mascotas/biblioteca_elementos.tsx`)
| tipo | Campos | Valores |
|---|---|---|
| `fx` | `fx`, `x`, `y` (o `quien` + `dy`), `esc`, `color`, `n`, `ancho`, `fuerza`, `delante` | `humo` · `polvo` · `fuego` · `salpicadura` · `explosion` · `chispas` · `nieve`* · `lluvia`* · `viento` · `onda` · `velocidad`* · `impacto`* · `brillos` · `burbujas` · `confeti` · `rayo` · `temblor` (sacude la cámara) — *fijos en pantalla |
| `prop` | `prop`, `x`, `y` (base; def. suelo), `esc`, `color`, `rot`, `espejo`, `texto`, `anima`, `movimientos[{t,x,y,dur}]`, `lleva[{quien,dx}]`, `delante` | vehículos `coche` `bici` `barco` `avion` `cohete` `globo` · herramientas `martillo` `llave` `pala` `escalera` · comida `pizza` `manzana` `tarta` · animales `perro` `gato` `pajaro` `vaca` `pez` · `casa` `bloque` · `arbol` `pino` `roca` `arbusto` · `mesa` `silla` `sofa` `cama` `estanteria` · `cartel` (`texto`) `farol` `movil` `portatil` `reloj_pared` `paraguas` `maleta` `libro` `bombilla` `tele` `caja` `cofre` |
| `transicion` | `clase`, `dur` (16), `color`, `x`, `y` | `barrido` · `iris` · `zoom` · `papel` · `glitch` — tapa del todo a mitad: ponla en `"N-8"` si el mundo cambia en `"N"` |
| `dato` | `valor`, `etiqueta`, `y`, `color`, `rot` | tarjeta de cifra grande (¡cifras verificadas!) |
| `linea_tiempo` | `hitos[{t, anio, texto}]`, `y` | cada hito se enciende en su marca |
| `mapa_pin` | `lugar`, `sub`, `px`, `py` (0-1), `y` | mapa ESTILIZADO, no real: para mapas reales, OSM |
| `flecha` | `x`, `y`, `a_x`, `a_y`, `texto`, `color` | en el mundo (se acerca con la cámara) |
| `comparativa` | `objeto`, `n`, `etiqueta`, `y` | `autobus` `persona` `coche` `campo` `piso` `elefante` `ballena` `torre` |
| `cronometro` | `segundos`, `cuenta_atras`, `etiqueta`, `x`, `y` | corre en tiempo real |
| `barras` | `datos[{etiqueta, valor, color}]`, `titulo`, `y` | crecen una tras otra |

**Montar mascotas:** un `prop` vehículo con `lleva` coloca a esas mascotas en el asiento (acción `montado`, se mueven con
él, la carrocería delantera las tapa) entre `desde` y `hasta`; al acabar vuelven a su acción declarada.

**Decorados genéricos** (`mundos[].tipo`, con `luz` dia/atardecer/amanecer/noche y `viaje` para travelling):
`campo` · `playa` · `montana` · `casa` · `laboratorio` · `espacio` · `desierto` · `mar` · `urbe` · `arboleda`.

**Cámara** (`planos[]`): seguimiento = `quien` · whip pan = `latigo: true` · plano detalle = `zoom` 2.2-3 ·
paneo/dolly = `a: {x?, y?, zoom?, quien?, dur?}` (tras encuadrar, viaja hasta `a` en `dur` fotogramas) · temblor =
`golpes` o `fx: temblor`.

Ejemplo (coche con dos mascotas que cruza el campo, frenazo con polvo y dato):
```json
{"mundos": [{"t": "3", "tipo": "campo", "viaje": 250}],
 "elementos": [
  {"tipo": "transicion", "clase": "barrido", "desde": "3-10", "hasta": "3+8"},
  {"tipo": "prop", "prop": "coche", "x": -300, "esc": 1.2, "desde": "3", "hasta": "4",
   "lleva": [{"quien": "chispa", "dx": -130}, {"quien": "topo", "dx": 130}],
   "movimientos": [{"t": "3", "x": 540, "dur": 45}]},
  {"tipo": "fx", "fx": "polvo", "x": 300, "desde": "3+45", "hasta": "3+75"},
  {"tipo": "dato", "valor": "120 km/h", "etiqueta": "VELOCIDAD", "desde": "3+50"}]}
```
Límites: no hay vista de perfil real (`espalda` es de espaldas; el giro es un aplastamiento); `montado` sin vehículo
oculta las piernas; las celdas de interacción del catálogo son aproximadas; `pantallazo_azul`/`escaneo`/`descargando`
solo para Bit (el auditor lo vigila). El auditor `auditar_gags.py` también limita a 2 por vídeo las reacciones
nuevas (`asustado`, `llora`, `facepalm`, `encoge`), cada `interaccion` y los golpes `fx` (explosion/impacto/rayo/temblor).

## § Vestuario: trajes, estados, pantallas de Bit, luz y estudio vestido (dic-2026)
Código: `src/short/vestuario.tsx` (dibujo) · `src/mascotas/vestuario_episodio.tsx` (resolución + luz + estudio) · sonidos en
`herramientas/sonido_vestuario.py`. Muestra: `node herramientas/hoja_contactos.mjs VestuarioMuestra "70" out.png 0.5 1` ·
demo: `public/vestuario-demo` (`SIN_AUDITAR_GAGS=1 bash herramientas/render_mascotas.sh vestuario-demo out.mp4`).
**Retrocompatible:** sin estas claves el episodio sale idéntico al píxel (comprobado con 04, 11 y 15).
La marca `"0"` (y `"0-14"`, `"0+5"`) es ya válida: fotograma 0 del vídeo.

- **Trajes completos** (`traje`): astronauta · minero (casco con lámpara) · explorador (salacot, chaleco, mochila) · chubasquero ·
  buzo · piloto · azafata · bombero · medico · cientifico · cocinero · granjero · invierno (gorro y bufanda) · playa · policia ·
  detective · pirata · rey · obrero · deportista · superheroe · mago. Siguen siendo válidos los sombreros antiguos (general,
  soldado, salacot, gorra, paja, guardabosques) y `"ninguno"`. Capas: espalda (detrás), cuerpo (ropa recortada a la silueta y
  SIEMPRE por debajo de la boca), cabeza (sustituye al casco de Topo), frente (escafandra, máscara, gafas). Tiñen mangas,
  perneras, guantes y zapatos. Al cambiar de traje sale una nube «¡puf!» (14 f) y suena la cremallera (`poof:false` la quita).
- **Mano** (`mano` = derecha, `manoI` = izquierda, `null` suelta): linterna · mapa · brujula · cinta (americana) · calcetin ·
  walkie · cuerda · paraguas · baston · lupa · llave · antorcha · bandera · nota. Giran con el brazo: combínalo con la pose
  (`senala` apunta la linterna, `levanta` alza paraguas/bandera/antorcha, `presenta` enseña mapa/nota).
- **Estados** (0-1, combinables): barro · tiznado · mojado (gotas que caen + goteo) · roto (rotos en la ropa) · cansado (ojeras,
  párpado a media asta, se desinfla) · barba (de días) · hojas (en la cabeza) · despeinado · sudor · frio (vaho y tiritona) ·
  quemado (por el sol). En `vestuario[].estado` cambian de golpe; en `estados` se funden en `dur` fotogramas (30 por defecto).
- **Pantallas de Bit** (`pantallas`, sustituyen los ojos; la boca sigue hablando; con espejo se lee bien): gps (`texto`) ·
  brujula (`valor` = rumbo) · radar (`texto`) · co2 (`valor` %; ≥70 parpadea en rojo) · dias (`valor`, cuenta hasta él) ·
  senal (`valor` 0-4 barras) · fenix (cápsula que sube por el pozo) · texto · bateria (se gasta). `dur` = lo que tarda la animación;
  `hasta` la quita; `"modo":"ninguno"` vuelve a los ojos.
- **Luz** (`luz`, lista u objeto; `hasta`, `fundido`, `nivel`):
  `oscuro` = velo negro en el mundo con haces REALES desde la linterna (sigue al brazo) y la lámpara del casco (`lampara:true`,
  `apunta` = grados hacia abajo) + antorcha; `ver` (0.28) = cuánto se ve a las mascotas fuera del haz · `alarma` = pulso rojo y
  baliza (suena la sirena) · `selva` = haces filtrados, motas y sombra de hojas · `agua` = azul, cáusticas y burbujas.
  Valen en cualquier decorado (estudio incluido).
- **Estudio vestido** (`estudio`: `{t, hasta?, tema}`): selva (lianas) · nave (paneles y ojo de buey) · mina (vigas, bombilla,
  raíles) · mar · nieve · desierto. Es un marco sobre el fondo de color: el estudio se sigue reconociendo (regla 10, fotograma 0).

```json
"estudio": [{"t": "0", "tema": "mina"}],
"vestuario": [
  {"t": "0", "quien": "topo", "traje": "minero", "estado": {"tiznado": 0.2}, "mano": "linterna"},
  {"t": "2+20", "quien": "chispa", "traje": "explorador", "mano": "mapa"},
  {"t": "3+20", "quien": "topo", "lampara": true}
],
"estados": [{"t": "9", "quien": "topo", "tiznado": 0.8, "barba": 0.6, "dur": 240}],
"pantallas": [{"t": "5", "modo": "co2", "valor": 85}, {"t": "8", "modo": "dias", "valor": 17}],
"luz": [{"t": "3+45", "hasta": "8", "tipo": "oscuro"}, {"t": "5+30", "hasta": "6", "tipo": "alarma"}]
```
Límites: los haces se calculan en el plano (no hay sombras proyectadas por objetos); la oscuridad tapa también las piezas del
mundo dibujadas antes de las mascotas (las de `delante` y los grafismos de pantalla quedan encima); la pantalla de Bit oculta sus
ojos, así que sus gags de ojos (p. ej. `error404`) no se ven mientras haya pantalla.
