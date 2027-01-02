# MEMORIA del canal — lo aprendido y decidido (léela tras `ESTADO.md`)

`ESTADO.md` dice **qué toca hacer ahora**. Este archivo guarda **por qué**: lo que se ha hablado, descubierto y decidido con el usuario.
Cada informe tiene su detalle en el enlace. Al aprender algo nuevo, añádelo aquí en una línea con la fecha.

## 0. Lo esencial en un minuto (23-dic)
- **Qué funciona:** historia real + una persona en peligro YA en el fotograma 0 + frase de ≤ 1,5 s + cifra o reloj + una duda que no se resuelve hasta casi el
  final. Con eso, el Short 25 fue el primero en pasar del techo de ~1.390 vistas: 2.417 en un día. El 26 iba por 1.472 a las 11 h. El 27, por 642 en menos de 2 h.
- **Qué dibujo:** «corte limpio» 2D (colores planos, contorno, una idea por imagen). El usuario rechazó el acabado «pintura» («no se entiende nada») y la IA.
- **Qué no:** estudio de color, portales, gags de las mascotas, lugar y año al empezar, repetir el tema del anterior.
- **Qué falta saber:** si la receta funciona siempre o fue el piloto (medir 25, 26 y 27 desde el 25-26 dic), y cómo ganar «me gusta» y suscriptores: 17 suscriptores
  con 20.323 vistas.
- **30-dic, por qué no despega:** ~1.300 vistas es la mediana de los canales nuevos, no un castigo; pulir la retención no ha traído vistas; la mejor pista es cambiar de «le pasa algo» a «hace algo que parece una locura y tenía razón» (§2, 30-dic).
- Cómo se hace, paso a paso: `FLUJO.md`. **Ojo al leer lo que sigue: está en orden cronológico y lo último manda.**

## 1. Preferencias del usuario (fijas)
- Trabajar **en segundo plano**, sin preguntar lo obvio. Responder en español.
- **Subidas:**
  - Solo con su OK para ESE vídeo.
  - Antes se le enseña el mp4 aquí (SendUserFile).
  - Suben en privado y marcadas como contenido sintético.
- **Si pide «súbelo ya», se sube ya**, sin programar. El 17-dic dijo «no programes, súbelo ya».
- **Quiere que el agente lo haga todo:** título, descripción, portada (identificativa y llamativa) y comentario. Por eso pidió acceso OAuth completo el 17-dic.
- **Lo único que la API no puede hacer** y le toca a él en Studio: fijar comentarios, pantallas finales, publicaciones de comunidad y vincular Shorts.
- **Al cerrar una sesión:** todo se sube a `main` (pidiéndolo él) para que otra cuenta siga sin gastar contexto.
- **Coste:** ElevenLabs y otros servicios de pago siempre con el coste por delante y su OK.
- **Nunca programar subidas** (18-dic: «no quiero que programes subidas ninguna»). Él publica cada vídeo en Studio.
- **Razonar antes de gastar:** «antes de trabajar y gastar token razona y háblame en español».
- **Las historias mandan sobre las mascotas** (19-dic: «nos centramos mucho en los personajes cuando lo importante son las historias»; 25-dic, sobre el 29: «le sigue
  dando mucho protagonismo a los tres personajes»). Medido: 25 = 3 planos, 10 % del tiempo; 26 = 5, 14 %; 27 = 4, 11 %; 29 v1 = 7, 18 %, tres antes del segundo 15. Tope en `FLUJO.md` §0.9.
- **La forma de contar es lo que falta para «el boom definitivo»** (25-dic: «nos falla un poco el cómo contamos la historia… tiene que haber más tensión y contar las cosas para
  que haya más interés»). Diagnóstico con datos: en el 19, el 23, el 24 y el 25 hay una caída fuerte (s 5-10) justo en la frase que explica el origen (la mayor en el 23 y el 24; en el 19 pesa más la pregunta de Chispa y en el 25, el segundo 1-2); Bit no actúa nunca (0 de 51 frases
  con emoción del 25 al 29) y casi no hay silencios. Reglas nuevas en `FLUJO.md` §2 «Cómo se cuenta»; el Short 30 es la primera prueba: compararlo con la curva del 25.
  **Primer dato (26-dic):** 2.432 vistas y 20 me gusta en 24 h, el doble que el 29 (1.208, 12) y casi como el 25 en cuatro días. Buena señal, pero es un solo vídeo y falta la curva. El 31 es la segunda prueba.
- **Se fija mucho en:** que las portadas no salgan cortadas, que piernas y manos sean creíbles, y que cada imagen se entienda a la primera.

## 2. Cómo va nuestro canal (datos reales)
- **17-dic, ~21 h:** cada Short se estanca en unas **1.000-1.300 vistas** (04: 1.286 · 05: 1.197 · 07: 1.109 · 06: 1.075 · 08: ~1.080).
- **«Me gusta» por vista:** 0,6-1,4 %. La competencia está en 3-6,5 %.
- **Short 10** (prueba con pregunta final, título en MAYÚSCULAS y portada compuesta):
  - **2,6 % de «me gusta» por vista**, el mejor del canal;
  - 241 vistas en su primera hora.

  **Hacia el 24-dic:** comparar con 11-14.
- **Retención:** YouTube Analytics tarda 1-2 días; el 17-dic aún no había datos. Hay que revisar «vistos vs deslizados».
- **Qué se deduce:** el muro de unas 1.000 vistas es la prueba inicial que YouTube hace a cada Short. Para pasarla hacen falta más interacción, más constancia y mejores títulos.
- **Quién nos ve (API, 16-19 dic):** de 12.678 vistas, 40 son de suscriptores (0,3 %); el 97 % llega del feed de Shorts. Los 14 públicos
  están entre 1.038 y 1.390 vistas (21-dic), con cualquier formato: casi nadie compara un vídeo con el anterior y hay un techo por romper.
- **Ganchos medidos (API, 16-22 dic).** «Se quedan» = no deslizan en el acto:
  | Short | Se quedan | Retención a 3 / 5 / 10 / 20 s |
  |---|---|---|
  | 08 hipopótamo | 58 % | 112 / 97 / 61 / 39 |
  | 07 rayo | 57 % | 111 / 104 / 65 / 47 |
  | 05 volcán | 57 % | 123 / 114 / 81 / 64 |
  | 10 Kalachi | 55 % | 114 / 107 / 68 / 41 |
  | 04 emús · 22 Rjukan · 21 botella | 49-50 % | a los 10 s: 58 · 66 · 57 |
  | 06 melaza (ojo: dato raro) | 50 % | 158 / 148 / 111 / 89 |
  | 17 Indiana Bell · 18 Koepcke | 45 % · 39 % | |

  1. Entre el 40 y el 60 % desliza en el acto. Ganan los ganchos con un **peligro o disparate que se entiende sin sonido**.
     La melaza no sirve de modelo: su media saltó del 48 al 93 % por unas 200 vistas del 18-dic que la repitieron más de 3 veces cada una.
  2. Hay una **segunda fuga en todos, entre el segundo 5 y el 10** (de ~105 a ~60 %), justo donde damos lugar y año. Ahí va una pregunta
     nueva o algo que empeore; el lugar y el año, después o en pantalla. Un golpe a los 0, 3, 6 y 9 s.
     **Confirmado segundo a segundo con el 17:** de 115 % (s 4) a 61 % (s 10), justo durante «Indianápolis, mil novecientos treinta. La telefónica
     quería una sede más grande…». Después del s 20 casi no pierde a nadie (40 → 26 %).

- **24-dic, todos los publicados antes del 27, comparados (API; el 25, el 26 y el 27 aún sin curva).** Vistas a las 10:20 UTC: 25 = 2.449 · 26 = 1.840 · 27 = 1.245 en 14 h; los demás, 1.044-1.390.
  | | Públicos anteriores (17-24) | 25 · 26 · 27 |
  |---|---|---|
  | Frase 1 | 2,5-5,4 s, cuenta un hecho | 1,2-1,5 s, un grito sobre alguien en peligro |
  | Palabras por frase | 8,6-11,4 | 7,3-7,6 |
  | Lugar y año | dichos en la frase 3 (s 5-10) | en un rótulo |
  | Personas | pequeñas, a lo lejos; caras de mascota | caras grandes con emoción, siempre |
  | Decorado | oscuro, mapas y esquemas | claro, en corte, siempre el mismo eje |

  1. **La fuga está medida segundo a segundo:** el 24 cae de 104 a 59 % entre el s 5 y el 10, justo en «Costa de México, finales de dos mil doce…»; el 23, de 109 a 67 % en «Nigeria, mayo de dos mil trece…».
  2. **Los que más se ven enteros** (volcán 69 %, cinta del Apolo 63 %) encadenan problemas: cada respuesta trae uno peor. El 25 hace lo mismo: ¿quién conduce? → uno solo → no oye → se le congelan los brazos → se escurre → ¿lo sueltan?
  4. **25-dic, curvas del 25, 26 y 27 (la misma receta):**
     | Short | Vistas | Se quedan | Visto | Retención a 3 / 5 / 10 / 20 s |
     |---|---:|---:|---:|---|
     | 25 piloto | 2.466 | 51 % | 78 % | 128 / 121 / 96 / 74 |
     | 26 hielo | 1.961 | 55 % | 76 % | 114 / 109 / 91 / 76 |
     | 27 Niágara | 1.338 | 56 % | **48 %** | 112 / 104 / **60** / 45 |
     | 29 paracaídas (27-dic) | 1.210 | 53 % | 65 % | 114 / 103 / 75 / 64 |
     | 30 gorila (27-dic) | **2.925** | 57 % | 67 % | 116 / 107 / 84 / 71 |
     | 31 grúa (28-dic) | 1.310 | 50 % | 60 % | 112 / 105 / 76 / 58 |
     | 32 globo (29-dic, 75,7 s) | 1.294 | 50 % | 60 % (45 s) | 114 / 112 / 91 / 73 |
     | 33 arenas (31-dic, 62,7 s) | 1.308 | 48 % | 62 % (39 s) | 116 / 107 / 82 / 61 |
     | 34 osa (2-ene, 56,8 s) | 1.226 | **44 %** | **83 % (47 s)** | 130 / 120 / 95 / 83 |
     | 35 ala delta (2-ene, 57,2 s) | 1.291 | 47 % | 64 % (37 s) | 121 / 110 / 84 / 64 |

     El 27 arranca igual de bien que el 26 y se hunde en una sola frase: de 104 % (s 5) a 71 % (s 8) en «Iba en barca, con su hermana y un amigo de la familia», justo tras
     «¿Y qué hace ahí?». El 26 también cuenta el origen ahí («Esquiaba… y cayó de cabeza en un arroyo helado») y solo pierde unos 14 puntos (s 5-9): su origen **ya es un accidente**.
     Lo que echa a la gente parece ser la frase tranquila, no el origen en sí. Son tres vídeos: pista fuerte, no prueba. El que más se ve entero es el que más vistas tiene.
     **27-dic, con el 29 y el 30:** puntos perdidos del segundo 5 al 10: 26 = 16 · 30 = 22 · 25 = 25 · 29 = 28 · 27 = 44. El 30 («contar con tensión») aguanta más que el 29 y el 27, y es ya el más visto,
     pero no supera la retención del 25 ni del 26 (dura algo más, 55 s). **La caída fuerte es siempre la frase 3 o 4, segundos 4-8, cuando se deja de actuar para informar:** en el 29, «Tiene veintiún años. Va solo
     en la cola…» con el rótulo del lugar y el año; en el 30, «Con un gorila hay una regla: ni moverse… ni gritar». Hipótesis para el próximo: en esos segundos, un peligro nuevo que se ve. Lo de «el que más
     se ve entero tiene más vistas» deja de cumplirse: el 30 gana con el 67 %.
     **28-dic, con el 31:** pierde 29 puntos del segundo 5 al 10, tantos como el 29, **y ahí no se explica nada: todo es peligro** («Si el acero cede… se cae con él» · «Aguanta…» · «La cabina quema»).
     Así que la hipótesis «peligro nuevo en los segundos 3-8 y no se van» **no se cumple** en su primera prueba. Lo que el 31 tiene distinto: nunca dice quién es él («No puede») y va en trozos de 2-5 palabras. Encaja con
     lo que dijo el usuario de la 33 (no se sabe quiénes son, se cuenta a trozos), pero es una pista, no una prueba. **El 33 v3 cambia justo eso:** comparar sus segundos 5-10 con estos.
     **29-dic, con el 32 (el largo, 75,7 s):** del segundo 5 al 10 pierde ~20 puntos, **como el 30 y menos que el 27, el 29 y el 31** (28-44). Ahí dice quiénes son («Dos familias») y qué se juegan («van a la cárcel»), sin explicaciones.
     Donde se vacía es **del 20 al 30: de 74 a 56** (en el 25, el 26, el 30 y el 31 pierden entre 5 y 9 puntos en ese tramo): son los preparativos («Necesita otro globo», «Compran tela a trocitos»), con el peligro parado. Se ven 45 s de media, lo más alto del 25 al 32
     (30 y 26, 39 s), pero solo se queda el 50 % y las vistas no suben. Por ahora: **menos de 60 s, y nada de preparativos sin alguien en peligro dentro del mismo plano.** Es un solo vídeo con unas 1.300 vistas: confirmar con el 33 (62,7 s) y el 34 (56,8 s).
     **31-dic, con el 33 v3 (presenta a la gente en la frase 2, frases enteras, en orden):** del segundo 5 al 10 pierde 25 puntos (31 = 29, 30 = 20, 26 = 15): **presentarlos no arregla esa caída.** 17 de esos puntos se van del 5 al 7, justo en
     «Él tira de ella y consigue sacarla»: el peligro del gancho parece resuelto antes de que se hunda él. Hipótesis: **no cerrar el primer peligro en el segundo 7; que el giro llegue en la misma frase** («la saca… y se hunde él»).
     A favor de contar en orden: del 25 al 50 solo pierde 7 puntos, el tramo más plano de todos (27 = 11, 31 = 13, 32 = 18, 30 = 19, 26 = 23). Es un solo vídeo.
     **2-ene, con el 34 y el 35:** el 34 (la osa que vuelve) es **el que más se ve de todo el canal, 83 % y 47 s**, y a la vez de los que menos frenan el dedo (44 %) y se queda en 1.226 vistas. Otra vez la retención sola no trae vistas (igual que el análisis del 30-dic):
     a este le faltó que se parasen a verlo. Del 5 al 10 pierden 25 y 26 puntos, lo de casi siempre. El 35 se vacía del 10 al 25 (de 84 a 57): una sola situación, colgado de la barra, sin nada que empeore; el 34 cambia de problema cada 5-8 s.
     Para los próximos: **el cuerpo, como el 34 (la amenaza se va y vuelve); el fotograma 0 y la primera frase, más raros.** Son dos vídeos: pista, no prueba.
  3. **Aviso:** el 18 (Koepcke, «cayó de un avión») es de los que menos se quedan (39 %). El tema de la caída no basta: manda el arranque.

- **27-dic, análisis de Studio que pegó el usuario, contrastado con la API.** Total: 29.093 vistas, 152 h, 28 suscriptores. «Se quedaron viendo» según Studio (no coincide con la API, que cuenta de otra forma):
  30 = 73,7 % · 25 = 69,7 % · 26 = 69,0 % · 07 rayo = 62,9 % · 10 Kalachi = 57,8 %. Suscriptores: 30 = 9 · 26 = 7 · 25 = 0.
  - **Lo que Studio no mira: el 27, el 29 y el 31 llevan la misma receta** (peligro real, título con incógnita, 46-55 s, cierre «síguenos») **y se quedaron en 1.214-1.342.** Ni el tipo de título ni la duración separan a los tres mejores.
  - **Lo que sí los separa es el % visto:** 25 = 78 · 26 = 76 · 30 = 67-70, frente a 27 = 48 y 29 = 65 (al 27 se quedan tantos como al 30, 58 %, y luego se van). Objetivo: **≥ 70 % visto**. No es una ley: el 05 llegó al 69 % con 1.239.
  - Parecido entre 25, 26 y 30: alguien **inmóvil** en peligro, con otro ser al lado del que depende, y dura casi todo el vídeo. En el 27 y el 29 es una caída, que pasa y se acaba. Son tres y tres: hipótesis, no prueba (el 31, inmóvil y solo, no despegó en 24 h).
  - El 97 % de las vistas llega del feed de Shorts. La llamada a seguir que recomienda Studio ya está en todos desde el 24: con ella hay vídeos con 9 y con 0 suscriptores.
  - El 32 dura 75,7 s: para el 70 % harían falta 53 s de media y el máximo del canal son 42. No juzgarlo solo por el %: mirar también los segundos vistos.
- **30-dic, «¿por qué no despegamos?» (API; 58 canales nuevos SIN elegir a los que triunfan, `animacion/herramientas/radar_temas.py`).**
  Nosotros: 14 días, 24 Shorts, 33.441 vistas, 34 suscriptores.
  1. **Las ~1.300 vistas son lo normal, no un castigo.** Mediana de esos 58 canales (creados desde octubre): 1.324; la nuestra, 1.318. Es la prueba que YouTube hace a casi todos. Solo el 14-16 % de los vídeos pasa de 5.000,
     y 10 de los 31 canales con 20 vídeos o más tampoco lo han logrado. Nosotros, 0 de 24 (25, 26 y 30 son los únicos que se movieron).
  2. **La retención no explica nuestras vistas** (22 vídeos, correlación ~0,1 a los 1, 5 y 10 s y en la media). El formato nuevo sí retiene mejor al principio (retención relativa a 5 s: 0,35 → 0,44; 0,5 es lo normal en YouTube
     para esa duración), pero eso no ha traído vistas. Seguir puliendo planos y segundos no es lo que falta.
  3. **Tipo de historia, la mejor pista.** «Le PASA algo terrible y sobrevive» está muy repetido (Koepcke, Okene, Titanic, las dos bombas). «HACE algo que parece una locura, no le creen y tenía razón» rompe más.
     Comparación justa, la misma búsqueda con canales de < 10.000 suscriptores (15-sep a 29-dic): Koepcke, piloto, Okene y Alvarenga, 17 de 185 pasan de 5.000 (**9 %**); Fudai 5 de 13, Tilly Smith 11 de 47, el bombero que encendió otro
     fuego 3 de 30 y Marshall 5 de 48: 24 de 138 (**17 %**), con los dos mayores éxitos (2,3 M y 1,3 M). **La mediana es la misma (1.250 y 1.300): cambia la probabilidad, no el suelo.** Por palabras del título salía 3 % contra 28 %, pero ahí se mezclan canales distintos: no citarlo.
  4. **Un mismo canal que lo cambió: Lube** (creado el 28-nov). 31 vídeos casi todos entre 1.400 y 3.000 («¿Por qué este agricultor…?»); al pasar a «Hizo X absurdo… y su vecino se burló», 27.800, 2,9 M, 2,1 M y 4,9 M. Los demás tardaron 12-20 vídeos en su primer éxito.
  5. **Duración:** en español, 60-100 s pasa de 5.000 bastante más que 45-60 s (21-25 % contra 7 %), y dentro del mismo canal gana en 10 de 15. En supervivencia no ayuda. Se contradice con nuestro 32 (un solo vídeo): no forzar los < 60 s si la historia da para más.
  6. **Nadie reacciona:** 24 comentarios, todos nuestros; 1 compartido en 32.188 vistas; 0,97 % de «me gusta» (la mediana de esos canales es 1,6 %). Nuestras historias asombran, pero no dan nada que opinar ni a quién mandárselo.
  7. **Público:** México 26 %, EE. UU. 14 %, Argentina 11 %, España 10 %; 25-44 años; **30 % en televisión**. El 97 %, del feed de Shorts. La descripción del canal aún habla de portales y de Chispa, Topo y Bit: anticuada.
  - **En marcha (el usuario aprobó el primero el 30-dic: Short 36, Fudai):** 6 Shorts con el mismo dibujo y el mismo gancho de peligro, pero con ese protagonista: hace algo que parece una locura, se ríen o no le creen, y tenía razón. Título con fórmula fija. Mirar si alguno pasa de 5.000 y si los
    «me gusta» suben del 2 %. Seis no son una prueba: aun acertando, hay un tercio de posibilidades de que ninguno rompa.
  - **Límites:** tipo de historia decidido por palabras o por búsqueda, 4 historias contra 4, vistas acumuladas hasta el 30-dic. Es una pista buena, no una ley.

## 3. Competencia: canales establecidos (17-dic) → [informe](output/canales/informe_competencia_20261217.md)
- **Canales analizados:** El Calacas (678 k), Empty M (CO, 6,7 vídeos/día), KyzenDatos (PE, nostalgia «¿Te acuerdas cuando…?»), LOKIRO (mascotas fijas), Efecto Infinito (HN, monigotes, 30-45 s), Con Razón, Duda Infinita (MX, «TACOS a los VIKINGOS»).
- **Lo que se repite:**
  - Publican cada día.
  - Duran 60-110 s.
  - Título con fórmula fija en 2.ª persona y 2-3 palabras en MAYÚSCULAS.
  - Nostalgia latinoamericana.
  - «David contra Goliat».
  - Series por partes.
  - Personajes fijos.
  - 3-6,5 % de «me gusta» por vista.
- **Público mayoritario:** México, Colombia y Perú. Conviene buscar temas latinoamericanos.

## 4. Canales nuevos con pocos suscriptores y muchas vistas (17-dic) → [informe](output/canales/informe_canales_nuevos_20261217.md)
- **Weird Little Facts** (50 días, 82 M vistas al mes): historias de ingenio con la fórmula **«Hizo X raro… y pasó Y 🏹»**. Varios vídeos superan los 10 M.
- **Te Fuiste de Paso** (35 días): consejos en 2.ª persona, del tipo «¿quién paga?» o «el idioma secreto de…».
- **¿Qué pasaría si…? MX** (45 días): mediana de 2 M con humor cotidiano, del tipo «¿Y si tu madre…?».
- **Pobre Paco** (44 días): personaje fijo y supervivencia, con «Si te pasa X, haz esto 😱».
- **Canales diminutos con un éxito:**
  - PelodeRana3D: «Apuntó 50 pisos más arriba… y acertó», 220 k.
  - Atlanza: Constantinopla, 468 k.
  - DatHistorico: Napoleón, 1,4 M.
- **Conclusiones:**
  - El título que funciona cuenta una **paradoja de acción concreta**: «… y …», 1-2 palabras en MAYÚSCULAS y un emoji al final.
  - Funcionan **ingenio y supervivencia** de alguien concreto.
  - El formato madura en 4-6 semanas de constancia.
- **2.ª tanda (19-dic)** → [informe](output/canales/informe_canales_nuevos_20261219.md):
  - **Desarmado** (MX, 49 días, 231 M vistas al mes): «Si te pasa X, lo peor que puedes hacer es…». Su mayor éxito,
    «Ese techo del estadio NO tiene columnas… y no se cae», 25 M.
  - **ÓRBITA** (BR, «Nessa cidade…»): mediana de 3,8 M.
  - **Un Minuto de Porqués** (VE): pasó de 46 k a 800 k de mediana con la serie «Lo condenaron a…».
  - **Conclusiones:**
    - una fórmula de título fija, repetida como serie;
    - duraciones de 60-180 s (las nuestras, 40-48 s);
    - funciona la ingeniería que parece imposible.
  - **Temas por verificar:** Rjukan (espejos para tener sol), hielo a la India sin neveras, techos sin columnas.
  - **No copiar:** Cosas de interes (clips de 5-8 s que parecen ajenos) ni Sorprendix (cifras sospechosas).

## 5. Temas que tratan los canales que funcionan (y cuáles nos sirven)
- **Sí nos sirven:**
  - ingenio;
  - hazañas reales;
  - supervivencia y «qué hacer si…»;
  - «¿quién paga?»;
  - humor familiar o nostalgia;
  - «¿Sabías que?» histórico.
- **Descartados:** salud (riesgo de desinformación) y famosos (derechos e imagen).

## 6. Decisiones tomadas
- **Retitular los Shorts ya subidos:** no penaliza, pero **no se hace**. La fórmula nueva de título se aplica solo a los próximos (11 en adelante).
- **Pregunta final** «¿Y TÚ, QUÉ HABRÍAS HECHO?» y comentario-pregunta del canal: en todos los Shorts nuevos, si el 10 confirma la mejora.
- **Hashtags:** `#yapaso #quepasariasi #curiosidades #datoscuriosos #historiasreales` y uno del tema.
- **Portada:**
  - fotograma del momento clave, sin subtítulos;
  - texto Inter Black amarillo `#FFE75A` con borde `#1B1531`;
  - una línea con «LUGAR · YA PASÓ»;
  - se pone por API con `--portada`.
- **Pendiente de probar:**
  - 1 Short al día a una hora fija;
  - una prueba de 55-75 s;
  - una serie en 2 partes.

- **Gancho de los 2-3 primeros segundos (20-dic, recomendación de YouTube Analytics que pasó el usuario):** el ritmo del
  cuerpo funciona (retiene hasta el segundo ~35), pero se desliza al principio. En cada Short nuevo: el misterio en el
  fotograma 0, frase 1 de ≤ 2,5 s (≤ 9 palabras) sin presentación, y un corte de plano antes del segundo 3. El 23 tenía
  7,6 s sin corte desde el 4,6: evitarlo.

- **Portadas: margen arriba (20-dic).** En la cuadrícula de Shorts del canal, el texto de arriba de las portadas del 20 y
  el 23 salía cortado (cifra a y = 190-200 px). No sé exactamente cómo recorta YouTube: el 22, con el texto a la misma
  altura, se veía bien. Regla práctica: la cifra a **y ≥ 330** y la segunda línea a ~510 (como el «3 KM» del 18, que
  sale entero). Aplicado en `portada_20_los33_v2.jpg` y `portada_23_okene_v2.png`, ya puestas en YouTube. El sello rojo, **siempre centrado** (en la v1 del 20 estaba desplazado y el «¿» se salía por la izquierda).

- **Cierre «síguenos» (21-dic, idea del usuario; en prueba con el 24):** al final de cada Short, un rótulo SIN voz
  (elemento `siguenos`, desde `"<última>>-20"` hasta el final) con una pregunta adaptada al tipo de vídeo y el botón rojo
  «SÍGUENOS 🔔». Va arriba (y 300), se funde en los últimos 8 fotogramas para no romper el bucle y no alarga el vídeo.
  Hablado no: avisa de que se acabó (la gente desliza) y costaría créditos y segundos. La pregunta, ≤ 6 palabras, con lo
  resaltado entre asteriscos y SIN prometer un ritmo de subidas («mañana otro…»):

  | Tipo de vídeo | Pregunta |
  |---|---|
  | Historia real (supervivencia, rescate, desastre) | ¿Más historias que *YA PASARON*? |
  | Curiosidad o dato raro | ¿Más curiosidades que *YA PASARON*? |
  | Invento o ingenio (cinta del Apolo 13, botella de luz) | ¿Más ideas locas que *FUNCIONARON*? |
  | Ingeniería u obra imposible (Indiana Bell, Rjukan) | ¿Más obras imposibles que *YA PASARON*? |
  | Animales (emús, hipopótamo) | ¿Más locuras animales que *YA PASARON*? |
  | Espacio o ciencia | ¿Más misiones que casi *SALEN MAL*? |

  Medir: suscriptores ganados por cada 1.000 vistas y vistos frente a deslizados del 24 contra el 19, el 22 y el 23.
  Si sube sin bajar la retención, pasa a la plantilla (`mascotas.md`).

- **21-dic, salto de gráficos (pedido del usuario):** 3D por código con Blender, sin IA, en un Short **sin subir** (13, Cheliábinsk).
  Si gusta y funciona, será el estilo de las historias nuevas.
- **21-dic, 2D mejorado (vio la muestra del Short 14):** «dejaría los personajes principales como siempre y sí metería los cambios en
  las demás escenas». Por tanto: Chispa, Topo y Bit con su dibujo de siempre; decorados, objetos y personas de la historia, con el acabado
  «pintura» (kit y reglas en `escenas.md` de la skill). Le preocupa que un cambio brusco de estilo perjudique al canal: el 13 en 3D es una
  prueba suelta y el resto sigue en 2D.
  **Aprobado tras la v3 de la muestra («ahora mucho mejor»):** es el estilo 2D del canal. Se fija mucho en cómo andan las personas: usar
  siempre `pierna`/`Pierna` y revisar los pies ampliados.
- **22-dic, los dos estilos ya están en vídeos terminados (sin subir):** el 13 entero en 3D y el 14 entero en 2D pintado. Plan: usar el 13 como
  prueba suelta y el 2D pintado para el resto; comparar retención y suscriptores por 1.000 vistas a las 48-72 h de cada uno.
- **22-dic, la historia se elige por el gancho (pedido del usuario: «una historia con más fuerza y que el gancho sea de lo más importante»):** prefirió
  buscar otra a subir el 14. Elegida: el piloto fuera del avión (`short-25-piloto-ventana`). Reservas: lago Peigneur 1980 y Tsutomu Yamaguchi.
- **22-dic, dibujo: «los gráficos son una mierda, no se entiende nada»** (sobre los primeros dibujos del 25, en acabado «pintura»). Manda la
  **claridad**: una idea por imagen, colores planos, contorno limpio como las mascotas, el protagonista recortado sobre el fondo y máximo 3 elementos.
  El acabado «pintura» no se usa por defecto hasta que el usuario lo diga.
  **22-dic:** el 25 entero está hecho así («corte limpio», 26 planos, 49 s) y es el que mejor ha funcionado (punto siguiente): usarlo por defecto.
- **22-dic, el 25 rompe el techo del canal (9,6 h tras publicarlo):** 1.778 vistas; los otros 14 públicos se habían quedado todos entre 1.043 y 1.390.
  | | 25 (dato de Studio que pegó el usuario) | Los 12 anteriores con datos (API, hasta el 20-dic) |
  |---|---|---|
  | Se quedan a verlo | 68,98 % | 38-58 % (vistas con interacción / vistas) |
  | Porcentaje medio visto | ≈ 79 % | 36-69 % (melaza, 93 %, es un caso aparte) |
  - **El tema solo no lo explica:** el 18 (Koepcke) también es avión y supervivencia, y se quedó en 39 % y 52 %. Lo que cambia en el 25: se abre en plena
    acción, frase de 1,2 s, imagen que se entiende sin sonido, sin lugar ni año al principio, dibujo limpio y menos duración (49 s frente a 58 s).
  - **Receta a repetir:** una persona en peligro AHORA en el fotograma 0 + una orden o pregunta de ≤ 1,5 s + un reloj o cifra + una duda que no se resuelve
    hasta el final («¿lo sueltan?»). El contexto, después del segundo 9.
  - **Flojo:** 6 «me gusta» (0,3 %; los demás, 0,5-1,8 %). Lo ven, pero reaccionan poco.
  - **Prudencia:** es un solo vídeo, pocas horas y cambiaron varias cosas a la vez. Confirmar con el siguiente. La curva de retención del 25 llegará
    a la API hacia el 24-25 dic (va con unos 2 días de retraso): `animacion/herramientas/retencion_episodio.py`.
- **22-dic, el siguiente NO tiene que ser de aviones (usuario):** se repite la receta, no el tema. Candidatas, sin cubrir por nosotros ni en los canales
  que seguimos (datos solo de una primera búsqueda: **falta verificar con fuente primaria antes del guion**):
  1. **Bajo el hielo → ELEGIDA por el usuario y hecha: Short 26 (publicado el 23-dic).** Datos verificados en su `guion.md`. (Anna Bågenholm, Noruega, 1999): 80 min en agua helada, sus dos amigos sujetándole los esquís, bolsa de aire, corazón parado, 13,7 °C, y se
     recuperó. Primaria: Gilbert et al., *Lancet* 2000;355:375-376 (cita confirmada; artículo sin leer). Ojo: se parece al 23 (burbuja de aire, 38 % se quedan) y
     al gancho del 25 («no lo sueltes»): hay que abrir distinto.
  2. **Niágara, 1960 → ELEGIDA por el usuario y hecha: Short 27 (público el 23-dic).** Datos verificados en su `guion.md`. (Roger Woodward, 7 años, solo con chaleco): a su hermana la agarran al borde; él cae y sobrevive. Murió el adulto que los llevaba: tratarlo con respeto.
  3. **Tren sin maquinista** (CSX 8888, Ohio, 2001): casi 2 h y unos 105 km sin nadie a bordo; un empleado sube en marcha. Falta el informe oficial.
  4. **Lago Peigneur, 1980:** ya en reserva; el número de mineros y de barcazas varía según la fuente (informe de la MSHA, 1981).
- **21-dic, guiones al formato nuevo:** 09, 11, 12, 13, 14, 15 y 16 reescritos en «historia primero», con gancho de ≤ 3 s y cierre «síguenos».
  Resumen para leerlos seguidos: `episodios/GUIONES_NUEVO_FORMATO.md`. Los antiguos quedan como `*_v2`. Con voces: 13 y 14; faltan las de los otros cinco
  (≈ 2.960 créditos los siete) y la imagen de todos menos el 13.
- **30-dic, narrador nuevo.** El usuario: «¿Y si cambiamos las voces por probar?». Entre Bit, David y Mem eligió **David, «que hable normal, es decir que no baje la voz ni nada de suspenses»**. Vale para el Short 36; Chispa y Topo siguen con su voz. Propuesta
  del agente, sin confirmar: mantener a David en los seis de la prueba, para que solo cambie la historia. En el 36 cambian a la vez narrador y tipo de historia: su resultado no dirá cuál de los dos ha sido.

## 7. Próximas historias → [ideas verificadas](output/canales/ideas_ingenio_supervivencia_20261217.md)
- **Hechas todas las de la lista:** 17 Indiana Bell · 18 Koepcke · 19 Apolo 13 · 20 los 33 · 22 Rjukan · 23 Okene · 24 Alvarenga · 25 piloto · 26 bajo el hielo · 27 Niágara.
- **Candidatas para el 29 (elige el usuario; todas SIN verificar):**
  1. **Tren sin maquinista → hecha: Short 28. RECHAZADO por el usuario al verlo (24-dic), sin explicar el motivo.** No subir ni repetir trenes.
  2. **William Rankin** (EE. UU., 1959): piloto que salta en paracaídas y queda atrapado dentro de una tormenta. Ojo: otra vez avión.
  3. **Lago Peigneur** (Luisiana, 1980): un lago entero se cuela por un agujero en una mina. Las cifras de mineros y barcazas varían según la fuente (informe MSHA, 1981).
  4. **Tsutomu Yamaguchi** (Japón, 1945): sobrevivió a las dos bombas atómicas. Tratarlo con mucho respeto.
- **Propuestas del 24-dic (primera búsqueda, solo extractos; falta verificar):**
  1. **Buzo en la boca de una ballena** (Michael Packard, Cape Cod, 2021), la recomendada: unos 30 s dentro según él (su hermana dijo 20) y la ballena lo escupe. NPR, Smithsonian, WBUR.
     Decir «en la boca», no «tragado»: por la garganta no cabe una persona.
  2. **Salto sin paracaídas** (Nicholas Alkemade, 1944): 5.500 m, pinos y nieve; la Gestapo no le cree hasta ver los restos. RAF Museum, Smithsonian. Ojo: avión y guerra.
  3. **Ascensor del Empire State** (Betty Lou Oliver, 1945): choca un avión y luego cae 75 pisos en ascensor. Guinness. Murió gente; por qué sobrevivió no está claro.
- **25-dic:** hechas la 29 (salto sin paracaídas) y elegida la 30: **el niño que cayó al foso de los gorilas** (Jersey, 1986). Fuentes: Durrell y Jersey Evening Post.
- **26-dic, hecha la 31: el hombre atrapado en la grúa sobre el incendio** (Atlanta, 1999), elegida por el usuario. En reserva: el niño del balcón de París (2018; menor reconocible) y la tumbona con globos (1982).
- **27-dic, hecha la 32 (pública): el globo cosido en casa** (Alemania Oriental, 1979; `episodios/short-32-globo/guion.md`), por encargo del usuario: «un vídeo que te cuente más la historia, pero teniendo en cuenta
  los giros de guion, suspense, etc.». Se quedó en 75,7 s porque Bit susurra más despacio: gancho en plena caída, cómo han llegado ahí, vuelta a la caída y final. En reserva: la cuerda del Siula Grande (guion escrito, pero muy contada) y el teleférico de Pakistán
  (2023; casi nadie lo ha contado, pero se parece a la grúa).
- **27-dic, hecha la 33: atrapado en arenas movedizas** (Zion, 2019; `episodios/short-33-arenas/guion.md`), elegida por el usuario de la lista de abajo. 59,3 s. Lo que prueba: ninguna explicación entre los segundos 3 y 8.
- **28-dic, el usuario sobre la 33 v1: «No me gusta nada como se cuenta la historia».** Hipótesis (él no concretó): narración a trozos de 2-3 palabras, saltos en el tiempo, datos repetidos y tres finales. La v2 lo cuenta en orden, con frases enteras, una sola duda (¿llegó ella?) y un solo final (`episodios/short-33-arenas/guion_v2.md`). El usuario aprobó el guion («Sí, genera las voces»).
  **Al ver la v2: «Mejor, pero no dice quiénes son o que es una historia real».** Aprobó («Me vale») dos frases nuevas al principio, el rótulo «HISTORIA REAL» y que sea norma: `FLUJO.md` §0.5. Hecho en la v3 (62,7 s).
  Contar en orden, con frases enteras, una sola duda y un solo final le parece mejor: ya está en `FLUJO.md` §2.
- **29-dic, cuatro ideas de Studio que pegó el usuario, contrastadas** (búsquedas de YouTube del 29-dic):
  1. **La osa que atacó dos veces (Montana, 2016): la recomendada para el 34.** **ELEGIDA («Vamos», 29-dic) y hecha: Short 34**, pública desde el 29-dic (`episodios/short-34-osa/`). En inglés, dos Shorts con unas 430.000-440.000 vistas; en español casi sin contar en Shorts (los que se reconocen: 69-2.388).
  2. **Barco hundido «cuatro días»: ya es nuestro Short 23** (Okene, 1.314 vistas), y fueron unas 60 horas, no cuatro días. No repetir.
  3. **Vesna Vulović (10.000 m sin paracaídas):** muy quemada (varios Shorts en diciembre, uno el mismo 29) y sería la tercera caída, tras el 18 y el 29, de los menos vistos. Murieron 27 personas. No.
  4. **Epidemia de baile (Estrasburgo, 1518):** cuatro Shorts entre octubre y diciembre, casi todos con 700-6.500 vistas; murió gente (cuánta, no está claro) y no hay una persona en peligro que seguir. En reserva.
- **29-dic, segunda lista de Studio (sin animales), contrastada:** los nueve ejemplos existen y con esas vistas (API), pero siete son de canales con 36.500-711.000 suscriptores y otro de 5,1 millones. El único pequeño: «¿Y si caes a las vías del metro?» (706.159 vistas, 2.410 suscriptores, 58 s).
  1. **Ala delta sin enganchar (Interlaken, 2018): elegida por el usuario («Si», 29-dic) y hecha, Short 35.** Guion en `episodios/short-35-ala-delta/guion.md`. El vídeo original, 12,5 millones; en español, un solo Short claro (28.696).
  2. **El hombre que se tiró a las vías del metro (Nueva York, 2007):** en reserva. En español, tres o cuatro Shorts con 300-2.600 vistas. Lleva un tren, y el 28 se rechazó.
  3. **El astronauta que casi se ahoga (2013):** quemada, más de diez Shorts en español entre noviembre y diciembre, casi todos por debajo de 4.300. **Leónov (1965):** igual.
- **27-dic, propuestas para el 33** (contrastadas solo con extractos del buscador; falta la tabla de `guion.md`):
  1. **Arenas movedizas, Zion (EE. UU., 16-feb-2019), la recomendada.** La pierna hundida hasta la rodilla en mitad de un arroyo helado; su novia sale sola a pedir ayuda, unas 3 h de camino; nieva; se duerme y cae al agua (Fox 13);
     los guardas tiran 2 h; noche allí con 10 cm más de nieve; el helicóptero no puede volar hasta la tarde siguiente. Gancho: «¡No te duermas!». NPS (nota oficial), ABC, Outside (relato suyo). Casi sin contar en español (1.657 y 8.291 vistas).
     No decir que «se lo tragaba»; las horas varían (10-12; él dice 11 en el agua); su nombre no hace falta.
  2. **El polizón de La Habana a Madrid (Iberia, junio de 1969):** 17 años, escondido en el hueco de las ruedas. Muy de público hispano, pero en diciembre ya hay cuatro iguales con 1.100-3.100 vistas, y sería el tercer avión. Fecha (3 o 4 de junio) y destino del compañero, según la fuente.
  3. **La bebé del pozo (Midland, Texas, 1987):** 58 h en un tubo de 20 cm; la oyen cantar y el peligro es el silencio. **Ojo: en España recuerda a Julen (2019).** Muy contada.
  - Descartadas: cocodrilo de Kakadu y la ballena de Cape Cod (muy repetidas en noviembre y diciembre, 958-3.304 vistas casi todas).
- **1-ene-2027, el usuario: «Prepárame uno de curiosidad».** Comparadas 20 (`comparar_temas.py`): mediana ~1.030-1.990 en casi todas y >5.000 entre el 0 y el 18 %, diferencias que caben en el azar. Elegida **la lotería entera (Virginia, 1992), Short 37**
  (`episodios/short-37-loteria-entera/guion.md`). En reserva: clip rojo por una casa, el avión de Pepsi, Dagen H (Suecia cambia de carril), el billete de avión ilimitado y el oso Wojtek (muy caliente a finales de diciembre, pero otro oso).
- **1-ene-2027, precio de ElevenLabs:** el conector cobra 1 crédito por carácter (comprobado: 421 caracteres = 421 créditos; el 30-dic eran 0,5). Igual en v3, v4 y flash v2.5. Un Short de ~1.000 caracteres cuesta ~1.000 créditos. Pedir siempre `estimate_only` antes de decir el coste.
- **Antes de elegir, mirar si está quemada:** `python animacion/herramientas/demanda_youtube.py "búsqueda|es"`. En noviembre y diciembre las historias conocidas salen diez veces en un mes, casi siempre con 1.000-5.000 vistas.
- **La hora de publicar no parece influir** (19 vídeos, 25-dic): a las 14:30, uno hizo 1.268 y otro 2.466; a la 1:32 de la madrugada, 1.278. Sí conviene no sacar dos a la vez.
- **Reserva de ingeniería** (menos peligro, gancho más flojo): Citigroup Center, la elevación de Chicago, la Torre de Pisa.

## 8. Lecciones técnicas que costaron caro
- **OAuth:** `token.json` no está en git y se pierde en cada sesión (pasos en `CONTINUAR_EN_OTRA_CUENTA.md`). El enlace de autorización sale partido en varias líneas y hay que unirlo. El usuario debe elegir el canal de marca.
- **`uploadLimitExceeded`:** unas 3 subidas al día. Esperar y reintentar.
- **La clave de la Data API del entorno no es válida.** `competitive` usa el token OAuth (`cliente_datos` en `competitive/client.py`).
- **No se puede comentar en vídeos privados.**
- **Remotion:**
  - `npx remotion still` falla; usar `hoja_contactos.mjs`;
  - las carpetas temporales de episodio tienen que ser copias, no enlaces simbólicos;
  - las teselas tienen 24 px de cabecera.
- **Rótulos:** con `size` 70 o más, los rótulos largos tocan el borde. Usar 60.
- **Hipopótamo (Short 08):** el usuario lo vio «feo» y pidió más animación y que en el gancho huyeran de él. Además, la pregunta «¿y qué hicieron?» debe verse en pantalla.

- **3D (21-dic):** `bpy` se instala con `uv` en cada contenedor nuevo; un Short son 2-3 h de render. Receta en `stack.md` de la skill.

## 9. Ritmo y duración de la competencia (CSV del 17-dic; últimos 30 días)
- **Ritmo de publicación:**
  - casi todos suben **1-3 al día**, todos los días o casi;
  - Empty M es el extremo: unos 17 al día en sus últimos 12 días;
  - KyzenDatos sube 0,6 al día y le basta, porque la nostalgia rinde mucho.
- **Duración mediana de los Shorts:**
  - Weird Little Facts 59 s · Te Fuiste de Paso 69 s · ¿Qué pasaría si…? MX 89 s · El Calacas 83 s · KyzenDatos 71 s · Pobre Paco 44 s;
  - nosotros, 45 s;
  - sus 10 mejores Shorts duran lo mismo que su mediana: cada canal tiene una duración fija.
- **Interacción:**
  - «me gusta» por vista: El Calacas 5,3 %, Empty M 3,5 %, la mayoría 1-3 %;
  - comentarios: 0,03-0,3 por cada 1.000 vistas.
- **Límite de los datos:** el CSV solo trae la fecha, sin hora, así que no se sabe a qué hora publican.
