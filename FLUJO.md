# FLUJO — cómo se hace un Short hoy (de la idea a la publicación)

Este es el flujo con el que se hicieron los Shorts **25 (piloto), 26 (bajo el hielo) y 27 (Niágara)**, los que mejor funcionan. Si otro documento
dice otra cosa (estudio, portales, «Bip. Ya pasó», gags), es historia antigua: **manda este**. Modelo para copiar: `episodios/short-27-niagara/`.

Tiempo de trabajo del agente: una sesión. Coste: unos 400 créditos de ElevenLabs; todo lo demás es gratis (dibujo, música y sonido por código).

## 0. La receta (no se negocia)

1. **Fotograma 0:** una persona en peligro AHORA. Se entiende sin sonido y sin leer.
2. **Frase 1:** una exclamación, orden o pregunta de **≤ 1,5 s** («¡No lo sueltes!», «¡Se va a caer!»). Corte de plano justo al acabar.
3. **Una cifra o un reloj** antes del segundo 4 (22 minutos, 80 minutos, 50 metros).
4. **Una duda que no se resuelve hasta el segundo 35 o más** («¿lo sueltan?», «¿se salva?»).
5. **Antes del segundo 5 se sabe quiénes son y que es real, sin parar la acción** (el usuario, 28-dic, con la 33: «no dice quiénes son o que es una historia real»).
   - Quiénes: en la frase 2, por su situación, no por su nombre («una pareja va de excursión y ella se hunde…»). Nunca «su novia» o «él» sin haberlos presentado, y nunca una ficha
     («Iba en barca, con su hermana…»): el verbo principal es lo que les está pasando.
   - Que es real: en la voz («Esto pasó de verdad:») y en el rótulo «HISTORIA REAL» + lugar y año, al acabar la frase 1. El lugar y el año no se dicen en la voz: ahí se va la gente.
   - En el dibujo: un plano abierto con todos ellos y un objeto que diga qué hacían (dos mochilas en la orilla).
6. Uno o dos **giros finales** y el último plano **vuelve al fotograma 0** (bucle).
7. **45-55 s**, 25-35 planos, ninguno de más de 3 s. (Si el usuario pide «más historia», hasta 75 s y unos 50 planos: Short 32, en prueba.)
8. Cierre sin voz: rótulo `¿Más historias que *YA PASARON*?` + SÍGUENOS (tabla por tipo de vídeo en `MEMORIA.md` §6).
9. **La historia es de quien está en peligro; las mascotas, un momento.** Bit narra y no sale. Chispa y Topo: **3-4 planos EN TOTAL entre los dos** (mejor 1-2),
   de 1-2 s, menos del 12 % del vídeo y como mucho uno antes del segundo 15. Preguntan lo que se pregunta quien mira, pero **su pregunta va casi siempre en off,
   con la cara del protagonista en pantalla**. No se meten en la acción, no comparten plano con él en los momentos fuertes y no le quitan la reacción
   («¡Está vivo!» es la cara de él). Sin gags. El auditor lo mide y corta el render si se pasa.
10. Si murió alguien: se dice una vez, no se dibuja, y sin nombres propios.

## 1. Elegir la historia
- Reservas y candidatas: `MEMORIA.md` §6 y §7. Proponer 2-3 al usuario **por el gancho**, no por el tema; no repetir el tema del anterior.
- ¿Está muy contada? `python animacion/herramientas/demanda_youtube.py "búsqueda|es"`.
- ¿Cuál de varias? `python animacion/herramientas/comparar_temas.py --desde AAAA-MM-DD "búsqueda|palabra1,palabra2" …` (solo canales pequeños; ~102 unidades por tema; diferencias de menos de 10-15 puntos son azar).
- **Si pide una curiosidad:** en el fotograma 0, lo imposible en vez del peligro; una pregunta que quien mira ya se ha hecho; un reloj o una bomba igual que en las historias. Cierre: `¿Más curiosidades que *YA PASARON*?` Modelo: el 37.
- Prueba: ¿se puede dibujar el peligro en una imagen que se entienda a 100 px? Si no, otra historia.

## 2. Datos y guion → `episodios/short-XX-slug/guion.md` y `frases.json`
- Skill `fact-check-datos`, **antes** de escribir. Tabla «Dato · Fuente · Estado» y lista de «No decir». Se verifican también los rótulos y **quién hace qué**
  en cada dibujo. Si dos fuentes no coinciden, ese detalle no se dice.
- La red del entorno no abre casi ninguna web: se lee con el buscador (y decirlo en `guion.md`) o se pide permiso para ese host.
- `frases.json`: `[[pausa_antes_s, "bit|chispa|topo", "[etiqueta] texto"], …]`. 18-20 frases (de Chispa y Topo, 4-6 en total), ≤ 12 palabras, números en letra. Etiquetas de `eleven_v3` en inglés:
  `[shouting] [gasps] [whispers] [excited] [serious]`.
- **Cómo se cuenta** (25-dic, el usuario: «tiene que haber más tensión y contar las cosas para que haya más interés»). El guion no es una lista de hechos:
  1. **La bomba bajo la mesa.** Antes del segundo 9, quien mira sabe algo terrible que el protagonista no sabe («ni moverse… ni gritar» · «va a abrir los ojos»).
     Desde ahí no espera datos: espera que estalle. Si la historia no tiene bomba, buscarla en las fuentes o cambiar de historia.
  2. **Prohibido parar para explicar cómo empezó** antes del segundo 15. En los cuatro vídeos mirados frase a frase (19, 23, 24 y 25) ahí hay una caída
     fuerte (s 5-10); en el 23 y el 24 es la mayor. El 27 es el caso más claro: 33 puntos en tres segundos con «Iba en barca, con su hermana…»; el 26 aguanta porque su origen ya es un accidente
     («cayó de cabeza en un arroyo helado»). Es una coincidencia repetida, no una prueba: el Short 30 la pone a prueba. El origen se ve en el dibujo o va en un rótulo.
  3. **Las preguntas de las mascotas son miedos, no dudas** («No… ahora no…», no «¿Y qué hace ahí?»), y no se contestan en la frase siguiente.
  4. **Frases unidas por «pero» o «hasta que», nunca por «y luego».** Cada alivio trae algo peor.
  5. **Al llegar al clímax, el tiempo se frena:** frases de 2-4 palabras, un silencio de 0,5-0,8 s antes del golpe, la música callada.
  6. **Bit actúa:** al menos la mitad de sus frases con etiqueta (`[whispers]` `[softly]` `[serious]` `[nervous]`). Del 25 al 29, 51 frases suyas y ninguna la llevaba.
     **Con David de narrador (Short 36) esto no vale:** el usuario lo quiere hablando normal, sin susurros, sin bajar la voz y sin pausas de suspense. `revisar_tension.py` dará «OJO» en «Bit actúa» y en «Silencios»: es lo esperado.
  7. **La última imagen cambia el sentido de la primera frase.** El bucle no solo encaja: se entiende otra cosa al oírla de nuevo.

  8. **En orden y con frases enteras** (28-dic, el usuario sobre la 33 v1: «No me gusta nada como se cuenta la historia»; de la v2, en orden: «Mejor»). Sin saltos en el tiempo, sin telegramas de 2-3 palabras seguidos,
     una sola duda grande y **un solo final**. Lo que sobre (una segunda noche, el helicóptero), al comentario fijado.

  En `guion.md`, tabla «mapa de tensión»: qué teme quien mira en cada frase. Si en dos seguidas teme lo mismo o nada, sobra una. Comprobar antes de pagar voces:
  `python3 animacion/herramientas/revisar_tension.py episodios/short-XX-slug/frases.json`
- **Puerta:** enseñar el guion y el coste (**1 crédito por carácter** desde el 1-ene-2027, antes 0,5; cuenta también las etiquetas; confírmalo gratis con `estimate_only: true` antes de dar la cifra) y esperar el OK, salvo que haya pedido «el flujo completo» para esa historia.

## 3. Voces (ElevenLabs, conector de claude.ai)
1. `account_get_usage` (créditos que quedan) → `creative_create_flow` {name}.
2. Una llamada por frase, todas en paralelo: `creative_generate_speech` {flow_id, model_id: `eleven_v3`, generations_count: 1, voice_id, prompt}.
   `voice_id` en `animacion/public/personajes/voces_mascotas.json` (`narrador` = David, desde el 36; en `frases.json` va con la clave `bit`). Con David, mejor en 4 párrafos seguidos, sin etiquetas ni «…», y partir por la pausa más silenciosa entre frases: el tono sale igual en todo el vídeo. **Nunca repetir una llamada para reintentar: cobra otra vez.** Apuntar cada `session_id`.
3. `creative_get_flow_run_status` {flow_id, session_ids (de 10 en 10)} hasta `all_completed`.
4. Bajar, escuchar y montar:

```bash
python3 animacion/herramientas/bajar_voces.py short-XX ID1 ID2 …          # frases/NN.mp3, en orden. Si el estado del flujo salió a un archivo por largo: --transcripcion ARCHIVO
.venv-voz/bin/python animacion/herramientas/oir_frases.py short-XX        # Whisper contra el guion; mirar las «REVISAR» (con susurros, MODELO=medium delante: el pequeño se equivoca mucho)
python3 animacion/herramientas/partir_parrafos.py short-XX "A=2,4,6,7@4.33,8.45,13.62"   # si David va en párrafos: un mp3 por frase, cortando en lo más silencioso (A = archivo en parrafos/, @ = segundos aproximados)
python3 animacion/herramientas/recortar_silencios.py short-XX --mas 09:0.28   # quita pausas internas (gratis; guarda originales). Susurros: --umbral -34
.venv-voz/bin/python animacion/herramientas/armar_dialogo.py short-XX --tempo 1.08   # voz.wav, linea_tiempo, visemas, envolventes
python3 animacion/herramientas/tiempos.py short-XX                        # fotogramas de cada frase y palabra
```
- La **frase 1 se comprueba antes que nada**: si no se entiende, se cambia el texto (una frase corta ≈ 12 créditos, avisando).
- Pasa de 55 s: quitar una frase o convertirla en rótulo, no acelerar más.

## 4. Dibujar: «corte limpio» → `animacion/src/mascotas/<tema>_set.tsx` y `<tema>_planos.tsx`
**Primero el decorado, después los planos.** Un solo decorado en corte de perfil, con estados por props, da la mitad de los planos o más (`Avion` en `piloto_planos.tsx`, `Arroyo`
en `hielo_set.tsx`, `Catarata` en `niagara_set.tsx`). Cada plano nuevo cuesta 5-10 líneas: la misma escena con otra cámara (`<Cam x y z>`) y otro estado.

- Colores planos, contorno `#1B2040`, sin texturas ni filtros. **Una idea por imagen, 3 elementos como mucho.**
- El protagonista tiene **un color que nadie más lleva** (el naranja del niño), está siempre al mismo lado y se recorta sobre otro color.
- La acción se lee en la silueta. Primer plano = fondo liso. Dos `id` de SVG iguales rompen el dibujo sin avisar: prefijo distinto por plano.
- Personas: `Medio` (`niagara_set.tsx`, media figura o entera) y `Persona` (`hielo_set.tsx`, con ropa de abrigo). Contar brazos, mirar rodillas y codos;
  para andar, `pierna`/`Pierna` de `pintura.tsx`. Mascotas con `Bicho` (`hielo_planos.tsx`), **enteras dentro del cuadro** en su fotograma más ancho.
- Rótulos dentro del plano: `Texto` y `Golpe` (`piloto_escenas.tsx`). Nunca sobre una cara, ni amarillo sobre amarillo, ni claro sobre claro.
- Ayudas de tiempo (`pintura.tsx`): `tramo(f,a,b)` 0→1 suave, `rebote`, `mez`, `lim`, `rnd`.
- Registrar los planos: exportar `PLANOS_<TEMA>` y añadirlo a `planos_pintados.tsx`.
- **Los subtítulos ocupan y ≈ 1.420-1.620** (de 1.920) y los botones de YouTube el lado derecho de abajo: ahí no va nada importante.

Mirar cada tanda antes de seguir (`S` = carpeta temporal; 10-12 fotos por orden, ~20 s; se pueden lanzar dos a la vez):
```bash
S=/ruta/temporal bash animacion/herramientas/ver_planos.sh a 6 gru_f0:31:0,28 gru_entera:38:30 …     # NOMBRE COLUMNAS plano:duración:fotogramas → $S/a.png (dos hojas a la vez: SIN_TSC=1)
```
Preguntas al mirarla: ¿en cuántos planos hay mascota (máx. 4)?, ¿vuelve la cara del protagonista en cada etapa?, ¿se dice qué pasa en 5 palabras?, ¿hay algo cortado o tapado?, ¿brazos y piernas bien?, ¿pasa algo que ninguna fuente dice?

## 5. Montaje y sonido → `episodios/short-XX-slug/generar_episodio.py`
Copiar el del 31 (o el del 30) y cambiar `TOMAS` (marca, plano, tamaño, movimiento, qué se ve), `ELEMENTOS`, `MUSICA`, `SFX`, `AMBIENTES`, `golpes`, título y rutas.
- Marcas: `"9"` inicio de la frase 9 · `"9+58"` 58 fotogramas después · `"9>"` su final · `"9-3"` 3 antes (los cortes van 3 fotogramas antes de la frase).
- Al menos 4 tamaños de plano distintos y un `detalle` (de `gran_general`, `general`, `medio`, `primer`, `detalle`), o el render se niega. Dejar `subtitulos_y: 1455` y `subtitulos_corte: 38`.
- Efectos disponibles: funciones de `animacion/herramientas/sonido_fx.py`; ambientes: cabecera de `sonido_cine.py`. Golpes fuertes, en el corte o en la pausa.

```bash
python3 episodios/short-XX-slug/generar_episodio.py .                     # episodio.json + planificacion.md; dice la toma más larga
cd animacion && ../.venv-voz/bin/python herramientas/sonido_mascotas.py short-XX $S/son \
  && ../.venv-voz/bin/python herramientas/margen_voz.py short-XX $S/son   # toda frase a ≥ 7 dB de los efectos
```

## 6. Render y auditoría (en segundo plano, 3-4 min; uno a la vez)
```bash
cd animacion; SIN_AUDITAR_GAGS=1 bash herramientas/render_mascotas.sh short-XX $S/v1.mp4 > $S/render.log 2>&1
ffmpeg -i $S/v1.mp4 -vf "fps=1.2,scale=216:-1,tile=11x6:padding=4" -frames:v 1 $S/hoja.png   # el vídeo entero, con subtítulos
.venv-voz/bin/python animacion/herramientas/oir_frases.py $S/v1.mp4                          # ¿se entiende la mezcla? (desde la raíz)
```
- Objetivos: 1080×1920, ≤ 60 s, −14 ± 1,5 LUFS, pico ≤ −1 dBTP, nada estático > 2,5 s, ningún hueco > 3 s, cine APTA.
- **Siempre hay una segunda vuelta:** la hoja con subtítulos enseña cosas que las fotos sueltas no (rótulos y subtítulos que se pisan).
- El bueno se copia a `shortXX_final.mp4` en la raíz.

## 7. Portada y ficha
- `episodios/short-XX-slug/portada.py` (copiar la del 27): un plano propio `xxx_portada` con la imagen del gancho y sitio libre arriba + `portada_kit`:
  **cifra** amarilla (y ≈ 366), **línea** blanca (≈ 522) y **sello rojo** con la duda, centrado (≈ 702). Sin «aviso portada:» (regla 11 de `CLAUDE.md`).
- Mirarla a 108 px de ancho **y** recortada un 12,5 % por arriba y por abajo (la cuadrícula del canal). Guardar JPG < 2 MB en `output/portadas/portada_XX_tema_v1.jpg`.
- `publicacion.md` (copiar la del 27): la fila 1 de la tabla de títulos es la que se sube, igual que el gancho («Cayó por el NIÁGARA con 7 años… ¿se salva? 🌊😱»);
  descripción con fuentes, hashtags, y comentario-pregunta para fijar.

## 8. Entregar, subir y publicar
1. `git add -f` del mp4, la portada y `public/short-XX/` + commit + push. Actualizar `ESTADO.md`.
2. Enseñar el mp4 y la portada en el chat (SendUserFile) con: qué escuchar, qué dudas hay y cuánto costó. **Esperar «súbelo»** para ese vídeo.
3. `yt-auto publish upload shortXX_final.mp4 --episodio short-XX-slug --portada output/portadas/portada_XX_tema_v1.jpg` (sube en **privado** y marcado como sintético).
   La marca de sintético se envía, pero la API no la devuelve en ningún vídeo (comprobado el 28-dic en cinco): que el usuario mire en Studio que pone «Sí».
   Autorizar YouTube en una sesión nueva: `CONTINUAR_EN_OTRA_CUENTA.md`.
4. Lo publica **el usuario** en Studio, pone y fija el comentario. Nunca programar subidas.
5. Cuando diga «ya está»: `yt-auto publish portada ID` (¿es público de verdad? puede que Studio no guardara) y `yt-auto publish portada ID IMAGEN`
   (**al publicar, YouTube vuelve a la portada automática**). Mirar la imagen que guarda en `output/portadas/vista_canal/`.
6. Pedirle qué revisó y cuántos minutos, y registrarlo solo si lo dice: `yt-auto publish review short-XX-slug --stage editing --minutes N --notes "…"`.

## 9. Medir y aprender (a las 48-72 h)
```bash
yt-auto analytics curva ID                                                # se quedan, % visto y retención segundo a segundo
python3 animacion/herramientas/retencion_episodio.py short-XX output/analytics/curva_ID.csv   # qué frase sonaba en cada caída
```
Comparar «se quedan» y «% visto» con la tabla de `MEMORIA.md` §2. Lo aprendido va a `MEMORIA.md` (decisiones y datos) y a
`.claude/skills/short-animado-pro/references/lecciones.md` (dibujo, sonido y herramientas).
