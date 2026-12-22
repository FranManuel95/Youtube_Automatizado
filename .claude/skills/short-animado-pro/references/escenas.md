# Catálogo de escenas y hoja de ruta

## Componentes disponibles (`animacion/src/`)

| Componente | Archivo | Para qué | Parámetros clave |
|---|---|---|---|
| `GanchoOla` | `short/Gancho.tsx` | ola que se alza sobre tejados + sello de lugar/fecha + cifra que golpea con su palabra | `dur, t21` (fotograma de la palabra) |
| `Revelacion` | `short/Gancho.tsx` | barrido + palabra tachada → palabra real que gotea (giro del gancho) | `dur` |
| `MapaEEUU` | `ShortMapa.tsx` | zoom de país → ciudad (d3-geo + us-atlas) | coordenadas destino |
| `NorthEnd` | `ShortMapa.tsx` | mapa grabado OSM con cámara por fotogramas clave, mancha que se expande, escombros, termómetro | `Cam[]`, `T(i)`/`FIN(i)` |
| `Hoja` | `ShortMapa.tsx` | transición: hoja de papel que entra con giro | `lado` ±1 |
| `TanqueLateral` | `short/Cortes.tsx` | objeto técnico en vista lateral: filas que se montan, rayos X con nivel, goteo, pintura, grieta, huecos | `filas, nivel, goteo, pintura, grieta, huecos` |
| `CorteInfo` | `short/Cortes.tsx` | infografía: llenado + contador + cota + persona a escala | `dur` |
| `CorteConstruccion` | `short/Cortes.tsx` | montaje por piezas + sello que golpea | `dur` |
| `CorteGoteo` | `short/Cortes.tsx` | defecto visible que luego se tapa | `dur` |
| `CorteCalendario` | `short/Cortes.tsx` | fecha con hojas que pasan + sol + termómetro | `dur` |
| `CorteRemaches` | `short/Cortes.tsx` | primer plano de fallo en cadena con temblor y destello | `dur` |
| `CorteFrio` | `short/CortesFinal.tsx` | cambio físico: gota viscosa que se frena + termómetro que baja | `dur` |
| `CorteBomba` | `short/CortesFinal.tsx` | la versión/excusa de alguien (objeto + mecha encendida) | `dur` |
| `CorteJuicio` | `short/CortesFinal.tsx` | refutación: tachón, contador de años, prueba, sello del veredicto | `dur` |
| `CorteFirma` | `short/CortesFinal.tsx` | consecuencia normativa: plano que se dibuja, firma, sello | `dur` |
| `CorteMoraleja` | `short/CortesFinal.tsx` | moraleja: la cifra del gancho vuelve (mismo estilo, relleno ámbar sobre papel) y sube; en la palabra clave entra el tanque y cae el sello SIN PROBAR | `dur`, `tProbar` |
| `Placa`, `OlaFinal` | `short/CortesFinal.tsx` | placa ilustrativa (ya sin uso en short-01) · barrido final que enlaza con el gancho (bucle) | `op`, `dur` |
| `Rotulo`, `FondoPapel` | `short/comun.tsx` | tarjeta de texto y fondo grabado | `texto, sub, y, grande` |
| `FotoArchivo` | `short/FotoArchivo.tsx` | foto real a pantalla completa: flash de magnesio, barrido lento sin bordes, crédito y rótulo opcional | `src, ancho, alto, de, a, credito` |
| `SubtitulosPalabra` | `short/Subtitulos.tsx` | palabra a palabra (tiempos de `palabras.json`), bloques por pausas, rebote, claves en caja ámbar, zona segura | `frases, palabras` |
| `GuiasZonaSegura` | `short/Subtitulos.tsx` | zonas que tapa la interfaz de Shorts (solo stills) | `--props='{"guias":true}'` |
| `FiltroHervor`, `GranoPapel` | `short/comun.tsx` | acabado: trazo que vibra a 10 fps + grano de papel | `f` |

Patrones reutilizables para otros temas: *objeto técnico que falla*
(TanqueLateral → presa, puente, barco), *infografía de escala* (contador +
persona), *calendario* (cualquier fecha), *mapa con mancha que se expande*
(inundación, incendio, epidemia).

### Personas y acabado (dic-2026) · `src/mascotas/persona.tsx` y `src/mascotas/acabado.tsx`
- `Persona({x, y, esc, pose, piel, pelo, colorPelo, largo, barba, camisa, manga, pantalon, pantalonLargo, vestido,
  zapatos, gorra, cara, espejo, rot, op, luz, cabezaEsc})`: esqueleto `Pose` (cadera, hombros, cabeza, brazos y
  piernas [codo/rodilla, mano/pie]); origen en los pies, y hacia arriba negativo, mira a la izquierda. Pelo: corto,
  rizado, naufrago, gorra, mono, largo, calvo, moño. Caras: neutra, triste, alegre, cansada, sorpresa, cerrados.
- Poses: `POSE_PIE`, `poseAnda(fase, amp, inclina)`, `POSE_SENTADO`, `POSE_CABIZBAJO`, `POSE_TUMBADO`,
  `POSE_SUJETADO`, `POSE_ABRAZA`, `POSE_LLAMA`.
- Acabado: `Nube` (dia/tarde/noche, deriva y da la vuelta), `RayosLuz`, `Destellos`, `Grano` (arena o tierra),
  `MataPrimerTermino`, `SombraSuelo`, `Neblina`. Ejemplo completo de uso: `alvarenga.tsx` (atolón, puerto, regreso).

### Tomas 3D · `animacion/blender/` + `planos3d` (dic-2026)
- `episodio.json` → `"planos3d": [{"t": marca, "archivo": "short-13/3d/x.mp4", "ini": s}]`: el clip llena la pantalla y no se
  pintan ni el mundo 2D ni las mascotas 2D; subtítulos, `cifra`, `siguenos`, golpes y sonido siguen igual.
- Tomas del 13 (reutilizables con otro texto): aula (misterio, cerca, grito, cristales, ilesos), ciudad nevada (ciudad, bólido,
  onda, calle rota), fachada con gente asomada, roca sobre la Tierra, patio en la nieve, puertas de cristal, portada.
- `sonido.sfx: [{"t", "fx", "vol", "dur"}]` (`herramientas/sonido_fx.py`): meteoro, estallido_lejano, onda_expansiva, cristales,
  viento, alarma_coche, pitido_oidos, latido, tic_tac, pupitres, vitores, campana, golpe_seco.

## Herramientas (`animacion/herramientas/`)

`voz_frases.py` (Chatterbox + caché por frase) · `mapa_grabado.py` (OSM →
grabado) · `profundidad.py` + `parallax.py` (2.5D) · `sonido_short.py`
(música/SFX procedurales) · `mezclar_short.sh` (ducking + -14 LUFS).

## Siguiente nivel (una mejora por episodio, medir su efecto)

Ordenadas por impacto estimado / esfuerzo. Marcar con fecha al implementarla.

1. ~~Fotos de archivo reales de dominio público~~ (v6: 3 fotos de Commons, `tono_archivo.py` + `FotoArchivo`).
   Antes: (Library of Congress,
   Boston Public Library / Digital Commonwealth, Wikimedia Commons con licencia
   comprobada) con parallax 2.5D y acabado sepia. Aporta autoridad real
   (anti-AI-slop) y sustituye la ilustración IA. Sin coste.
2. ~~Subtítulos alineados por palabra~~ (hecho en v5: `alinear_palabras.py`, faster-whisper).
3. ~~Cortes también después del clímax~~ (v4) y ~~gancho cinético~~ (v5).
4. ~~Textura y acabado~~ (v5: hervor, grano, viñeta que respira, estela en zooms).
5. ~~Tipografía cinética en la cifra del gancho~~ (v5).
6. **SFX grabados reales CC0** (Freesound, filtrando por CC0) para los
   impactos; la síntesis procedural se queda para la música de fondo.
7. **Música**: probar una pista de la YouTube Audio Library frente a la
   procedural, comparando la retención de ambas versiones.
8. **Variantes A/B del gancho** (2-3 primeros segundos) para probar en Shorts.
9. **Plantilla por episodio**: extraer `ShortMapa` a una composición
   parametrizada por un JSON de escenas para no tocar código en cada episodio.

## Catálogo Short 02 (St. Francis) · `src/short/presa/`

| Escena | Qué hace | Props (anclas → fotograma local) |
|---|---|---|
| `GanchoPresa` | presa de día, sello SEGURA, noche en 0,3 s, grieta, 400+ con golpe | tSegura, tNoche, t400 |
| `MapaValle` | mapa OSM vectorial; `ubicacion` (zoom a la presa) u `ola` (frente por el cauce hasta el mar, 20 m, pueblos) | datos, modo, tOla, tMar, t20 |
| `CorteAltura` | sección de 60 m junto a un edificio de 20 plantas; el embalse se llena | tSesenta, tAgua, tLA |
| `CorteRecrecido` | capas que suben, extra en ámbar, «LA BASE, IGUAL» | tAlta, tObra, tBase |
| `CorteRoca` | filtraciones, granos que se van, hueco bajo la base | tRoca, tDeshacia |
| `CorteFuga` | teléfono que suena + chorro que pasa de agua a barro | tAvisa, tFugas, tBarro |
| `CortePortapapeles` | nombre tecleado, casillas ✔, sello SEGURA | tNombre, tInspecciona, tSegura |
| `CorteRotura` | reloj 23:57 → la presa estalla (queda en pie la columna central) | tRevienta |
| `CorteCita` | ficha mecanografiada con la cita y el original en inglés | tCita, tFin |
| `CorteBalanza` | balanza presa vs. un hombre, sello VEREDICTO | tConcluyo, tSolo |
| `MoralejaPresa` | `CorteMoraleja` con 400+ y la presa agrietada | tSello |

Parametrizadas: `MapaEEUU` (lon, lat, estado, rotulo), `CorteCalendario` (mes, dia, anio…), `CorteFirma`
(plano tanque/presa, sello, fondo), `CorteMoraleja` (cifra, etiqueta, sello, objeto), `OlaFinal` (colores).

## Personajes y fondos generados (dic-2026)

- **Presentador** (`short/Presentador.tsx`): fondo ilustrado con deriva + marioneta hablando.
  Props: `rig` (`@topo` → `public/personajes/topo/rig.json`), `dir`, `envolvente` (`@env`), `fondo {src, ancho, alto, zoom?, x?}`,
  `lado` izquierda|derecha|centro, `altura` (px de la figura), `pose` habla|reposo|asombro|duda, `entra`, `rotulo`.
  ShortEscenas pasa `desde` (fotograma global) para sincronizar la boca.
- **Marioneta** (`short/Marioneta.tsx`): capas cuerpo/cabeza de `herramientas/marioneta.py` + boca y párpados en SVG.
- Flujo: `generar_imagen.py` (diseño y fondos, registro de prompts) → `marioneta.py DIR` (capas) →
  `envolvente.py voz.wav env.json` (boca) → escena `Presentador`. Prueba: composición `PruebaTopo`.
- **PresentadorPoses** (`short/PresentadorPoses.tsx`) — **preferido** (la marioneta de brazos girados se rechazó):
  un dibujo entero por pose y 3 bocas por pose (cerrada/media/abierta) elegidas por los picos de la envolvente a 15 fps.
  Props: `rig` (`public/personajes/profesor/rig_poses.json`), `dir` `personajes/profesor`, `envolvente`, `fondo`, `lado`,
  `altura` (px hasta los pies, 1150), `poses [{f, pose}]` (cambio con «pop»), `pose` inicial, `entra`, `espejo`, `rotulo`.
  Poses del profesor: reposo, exclama, levanta, presenta, piensa (esta sin bocas: tapa la boca con la mano → usar en silencios).
  Flujo: `poses_personaje.py` (ControlNet OpenPose + IP-Adapter, semilla fija) → `bocas_personaje.py` (inpaint de la
  boca) → `elenco.py DIR` (sin fondo, mismo recorte, webp) . Prueba: composición `PruebaPoses`.

## Kit de herramientas pro (dic-2026)

- **Skills oficiales de Remotion**: `animacion/.agents/skills` (enlazadas en `animacion/.claude/skills`), instaladas con
  `npx remotion skills add`; `/remotion-best-practices` enruta al resto (markup, captions, maps, elements, render…).
- **Elements** (componentes de vídeo listos, código propio en el repo):
  `NODE_USE_ENV_PROXY=1 npx remotion elements use https://www.remotion.dev/elements/<cat>/<nombre> --composition ID --yes`.
  Catálogo: `curl https://www.remotion.dev/elements/index.md` (captions animados, contadores, gráficos, marcadores a mano,
  líneas de velocidad, mapas, globo…). Vienen con texto de ejemplo en inglés: parametrizarlos (ver `src/demo/*.element.tsx`).
  **Fuentes**: cambiar `@remotion/google-fonts` por `@fontsource/*` (el navegador del render no pasa por el proxy y
  fallaría al bajar la fuente; además así no depende de internet).
- **PersonajePeep** (`short/PersonajePeep.tsx`): personaje vectorial dibujado a mano (Open Peeps CC0 vía `react-peeps` MIT).
  27 cuerpos de pie (`RestingWB`, `PointingFingerWB`, `CrossedArmsWB`, `EasingWB`, `WalkingWB`…), 34 caras, pelo, gafas,
  barba. Props: `envolvente`, `desde`, `marcas [{f, cuerpo?, cara?}]`, `tono` neutro|alegre|asombro (caras para hablar),
  `pelo`, `gafas`, `barba`, `tinta`, `relleno`, `alto` (px), `plano` entero|busto, `x`, `y` (pies), `espejo`, `entra`.
  Habla alternando caras cerrada/media/abierta por picos de la voz; parpadea en silencios.
- **LottieArchivo** (`short/LottieArchivo.tsx`): `src` (`lottie/x.json`), `loop`, `velocidad`, `style`.
  Bajar: `python herramientas/lottie_bajar.py buscar TEMA` / `bajar URL NOMBRE` (Lottie Simple License: uso comercial,
  sin atribución obligatoria; queda registrado en `public/lottie/registro.json`).
- **Manim** (`.venv-manim` con `bash scripts/setup.sh --manim`, o `/home/user/.venv-manim` en la nube; Manim CE 0.22, sin LaTeX → usar `Text`): escenas en `animacion/manim/*.py`,
  render con fondo transparente `-t --format webm -r 1080,1080` → `public/manim/` → `<OffthreadVideo transparent>`.
  ~12 s por clip. Ideal para física/escalas/gráficos de «¿qué pasaría si…?».
- **Rive** (`@remotion/rive`, `RemotionRiveCanvas`): instalado; falta un `.riv` (se crean/remezclan en rive.app).
- Demo de todo junto: composición `KitDemo` (`src/demo/`).

## Mascota animada por código (`short/Muneco.tsx`) — preferida para personajes con dinamismo

Estilo cartoon «rubber hose»: brazos/piernas son tubos curvos (no se cortan), squash & stretch, anticipación y rebote,
ojos con mirada y parpadeo, cejas, boca por la voz (picos de la envolvente). Diseños en `DISENOS`: `chispa` (gota azul
con antena), `topo` (pera gris-violeta, casco y gafas), `bit` (robot naranja con pantalla). Nuevo diseño = colores y
accesorios (`forma` gota|pera|robot, `gafas`, `casco`, `antena`, `orejas`, `nariz`, `mejillas`, `dientes`).
Props: `diseno`, `acciones [{f, accion, mira?}]`, `envolvente`, `desde`, `x`, `y` (pies), `escala`, `espejo`, `id` (único).
Acciones: reposo, entra (cae del cielo y aplasta), saluda, senala, presenta, levanta, piensa, sorpresa (saltito),
salta (celebra en bucle), corre (ciclo de carrera), sale (arranca corriendo). Con escala 1.2 en x≈490 la mano que señala
cabe en 1080. Demo con fondo de rayos y golpes de cámara: composición `Casting` (`src/demo/Casting.tsx`).


## Acabado «pintura» en 2D (21-dic, muestra con el arranque del Short 14)

Todo SVG por código, sin IA ni 3D. Kit en `src/mascotas/pintura.tsx`; ejemplo completo en `src/mascotas/sau_pintura.tsx`
(composición `MuestraPintura`). Fotogramas de prueba en segundos: `node herramientas/foto2d.mjs MuestraPintura "20,75" CARPETA 0.4`.

| Pieza | Para qué |
|---|---|
| `FiltrosPintura` | filtros por plano: `vs/vm/vg` (volumen según el tamaño de la pieza), `brocha/fina` (textura), `d4…d50` (desenfoques), `agua`, `causticas` |
| `Reflejo` | refleja cualquier dibujo en el agua; las ondas avanzan y el dibujo no se mueve |
| `Haces`, `Motas`, `Acabado` | rayos de luz, polvo o sedimento, y luz de color + viñeta + grano de todo el plano |
| `pierna`, `Pierna` | andar de verdad: rodilla hacia delante, talón-planta-punta y pie clavado en el suelo; la fase sale de los px recorridos (`Mujer`, `Nino` de ejemplo) |
| `Sillares`, `Miembro` | pared de piedra con canto iluminado; brazo o pierna que se afina y se dobla |
| `Pintado`, `Mascota`, `habla` | capa pintada, mascota de siempre con su propio parpadeo, y bocas a partir de sílabas (`pintura.tsx`) |
| `Torre`, `Risco`, `Casa`, `Arbol`, `Cumulo`, `Pez`, `Mujer`, `Nino`, `Gallina` | piezas de `sau_pintura.tsx` para copiar |

Reglas aprendidas:
- **Las mascotas NO se pintan (decisión del usuario, 21-dic):** Chispa, Topo y Bit salen con el `Muneco` de siempre (contorno y color plano).
  La pintura es para decorados, objetos, animales y personas de la historia. Orden: `Pintado` de atrás con su `Acabado` → mascotas → `Pintado`
  de delante (barca, hierba). El color, la viñeta y el grano no pasan por encima de ellas.
- Sin contorno negro en lo pintado: el borde sale del volumen (luz de un lado, sombra fría del otro). Una sola dirección de luz (`az`) por plano.
- La textura de brocha, suave: con ganancia 2,4 rayaba las caras; 1,05 en paredes y fondos, 0,42 en la piel.
- Tres distancias siempre: fondo con neblina, tema nítido y un primer término oscuro desenfocado.
- Con varias mascotas en el plano, un `ade` distinto en cada `Mascota`: si no, parpadean todas a la vez al empezar.
- La red de luz del fondo del agua: turbulencia de una sola octava y solo sus valores cercanos a 0. Con dos octavas salían «gusanos».

### Un episodio entero en «pintura» (Short 14, 22 planos)
- **Motor:** en `episodio.json`, `"pintados": [{"t": "5+50", "plano": "sau_presa"}]`. Cada plano ocupa la pantalla hasta el siguiente y tapa el
  mundo 2D antiguo; subtítulos, cifras, cierre y sonido siguen encima. Registro: `planos_pintados.tsx`. Props: `f` (local), `dur`, `voz` (visemas ya recortados).
- **Plano suelto:** `node herramientas/foto2d.mjs PlanoPintado "20" DIR 0.35 '{"plano":"sau_tapa","dur":60}'` (2 s por foto).
- **Piezas de `sau_piezas.tsx`:** `Iglesia` (teja, nieve, barro), `SueloSeco` (placas en perspectiva que se abren), `Barca`, `CocheAtras`,
  `CamionMudanza`, `DeEspaldas` (persona que graba con el móvil), `Grifo`, `Maleta`, `Lluvia`, `Salpicaduras`, `Nubarrones`.
- **De `sau_planos.tsx` para copiar:** `AguaCorte` (la cámara, a medias dentro del agua), `PlanoNivel` (embalse en corte con regla), `PlanoPresa`
  (bloques y grúas), `PlanoAtasco` (carretera en perspectiva), `PlanoEstaciones` (cuatro estaciones sobre el mismo encuadre).
- **Coste:** borrador (`BORRADOR=1`) ≈ 6 min para 54 s.
- **Trampas:** (1) `mixBlendMode: multiply` dentro de un grupo con `clipPath` no ve lo de detrás: se pone en el propio grupo recortado. (2) Los ids
  `${p}-so`, `-ci`, `-lz`, `-hz`, `-gr`, `-vs`… ya son del kit: un degradado propio con ese nombre cambia el cielo entero.
