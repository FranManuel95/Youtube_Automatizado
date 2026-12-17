# Storyboard · Short 18 «Cayó de un avión a 3 KM… y caminó 11 días por la selva»

Estructura fija (regla 10): **estudio vestido de selva → portal → historia (selva amazónica de Perú, 1971) → portal →
estudio**. El gancho ocurre EN el estudio desde el fotograma 0 y se entiende sin sonido. **Prueba de 55-60 s.**
Sin nombres en pantalla salvo la cartela. Ninguna frase con «cabezas hablando»: en cada una se VE algo.

## Vestuario y dirección de arte

### Paleta y luz del episodio
- **Estudio (fotograma 0):** el fondo de color de siempre, pero «vestido» de selva: lianas que cuelgan del techo,
  hojas gigantes en los bordes y una gotera de lluvia en primer plano. Verde húmedo `#2f6b3a` sobre el color del estudio.
  El estudio NO cambia de estructura; solo lleva decoración temática.
- **Selva:** verde húmedo (de `#1f4d2b` a `#5d9b4a`), niebla baja y **luz filtrada** en rayos diagonales entre las copas.
  Lluvia casi constante (`fx: lluvia` suave, más fuerte en las frases 10-11). Las sombras van azuladas y no hay cielo
  a la vista salvo en la caída.
- **Caída (frases 6-8):** cielo gris de tormenta con relámpagos (`fx: rayo`); debajo, un mar de copas tipo brócoli.
- **Vuelta al estudio:** las mascotas salen del portal goteando y sueltan barro y hojas en el suelo limpio.

### Vestuario de cada mascota (nombres propuestos para el sistema de vestuario)
| Mascota | Vestuario | Cambios de estado |
|---|---|---|
| **Topo** | `cabeza: salacot` (casco colonial de explorador), `cuerpo: camisa_exploradora` con bolsillos | f1 limpio y atado al asiento → f7 pierde el salacot en la caída (sale volando, `gag: sin_casco`) → f10-14 `estado.barro` 0,3→0,8, `estado.rasgado` 0,5 (manga rota), `estado.hojas: true` (hojas pegadas en la cabeza) → f14 `estado.mojado: 1` (sale del río chorreando) → estudio: sucio, con una sandalia (guiño), recupera el salacot que cae del techo |
| **Chispa** | `cuerpo: chubasquero` amarillo + `accesorio: mochila` | Limpia al principio; capucha puesta con la lluvia (f10); `estado.mojado` 0,6 al vadear (f14); siempre la más preparada (saca cosas de la mochila: linterna, mapa) |
| **Bit** | `pantalla: brujula` (rosa de los vientos que gira) que cambia a `pantalla: gps` (mapa con flecha azul siguiendo el río) | f12-14 la pantalla muestra el río en GPS y una flecha «RÍO ABAJO»; con la lluvia, gotas resbalando por la pantalla; f15 pantalla con icono de gasolina |

Estados progresivos que debe permitir el sistema: `barro`, `mojado`, `rasgado`, `hojas`, `cansado` (ojeras, hombros
caídos; Topo en f13). Si el sistema admite **una venda** (`accesorio: vendaje`), ponérsela a Topo tras la caída: alude a
la clavícula rota sin decirlo.

## Plano a plano

| # | Frase (resumen) | Plano / acción | Piezas |
|---|---|---|---|
| 1 | Topo: ¡Que alguien me desabroche! ¿Caer a 3 km y vivir? | **Fotograma 0:** del techo del estudio-selva cae en picado una **fila de tres asientos de avión** con Topo atado (cinturón cruzado); choca contra el suelo y rebota (`fx: impacto`, `polvo`); Topo forcejea con la hebilla. Chispa (chubasquero) da un salto atrás. Tarjeta grande **«3 KM · ¿Y SOBREVIVES?»** ya visible en el fotograma 0 | estudio vestido (lianas, gotera), **`asiento_avion` (nuevo: fila de 3 asientos con cinturones)**, `dato` «3 KM», cámara `temblor` |
| 2 | Bit: Bip. Ya pasó. | Bit se acerca con `pantalla: brujula`, pulsa un botón: sello «¡YA PASÓ!» y el portal se abre DEBAJO del asiento; los tres caen dentro (`accion: cae`) | `sello`, `portal` |
| 3 | Chispa: ¿A quién le pasó? | Llegan a la selva bajo la lluvia (`transicion: iris` desde el portal); Chispa se pone la capucha. Cartela **«PERÚ · 24-DIC-1971»** + `mapa_pin` en la Amazonía peruana (Lima → Pucallpa con línea de vuelo) | **mundo `selva_amazonica` (nuevo)**, `mapa_pin`, `fx: lluvia` |
| 4 | Bit: Juliane, 17 años. Un rayo… el avión se partió | **Corte al cielo de tormenta:** silueta de avión de hélices (Electra) atraviesa las nubes; **un rayo cae en el ala** (`fx: rayo`, destello) y el avión se parte en dos. Tarjeta «17 AÑOS» | `prop: avion` con **estado `partido` (nuevo)**, `fx: rayo`, `dato` |
| 5 | Topo: Yo habría saltado a tiempo | **Tarjeta «ESPERA… SIN GAFAS Y CON UNA SANDALIA» (s ~8)**. Topo, en el cielo con el asiento, saca pecho y se ajusta el salacot… | `rotulo` ESPERA (bucle abierto), pose `cruza` |
| 6 | Bit: Error. «Yo no dejé el avión; el avión me dejó a mí» | …y el avión se aleja dejándole atrás: Topo queda colgado en el aire con el asiento (gag de dibujos: mira abajo antes de caer). La cita aparece letra a letra en un bocadillo | **GAG PROPIO «el avión me deja»**: `prop: avion` se va, Topo flota 1 s y cae |
| 7 | Chispa: ¡Cayó atada a su asiento, girando como una semilla! | **Plano picado:** el asiento gira como una semilla de arce (helicóptero) con Topo dentro; su salacot sale volando (`gag: sin_casco`); a su lado cae una semilla de arce real girando igual (comparativa visual) | **GAG PROPIO «asiento-semilla»**: rotación tipo hélice; **`semilla_arce` (nuevo, pequeño)**, `gag: mareo` en Topo |
| 8 | Bit: Los árboles parecían brócoli. Sobrevivió. La única | Vista desde arriba: las copas de los árboles se transforman en **cabezas de brócoli** (morph) y vuelven a ser árboles; el asiento atraviesa las copas (`fx: hojas/impacto`). Tarjeta «LA ÚNICA SUPERVIVIENTE» | **GAG PROPIO «selva de brócoli»** (copas → brócoli), `dato` |
| 9 | Topo: Pues ya está. A casita | Topo se suelta de una liana, cae de culo en el barro, se sacude y echa a andar con prisa en dirección contraria (`accion: anda`)… y se choca con un tronco | `accion: anda`, `interaccion: choca` (contra el árbol) |
| 10 | Bit: Error. Sin gafas, una sandalia, caramelos. Selva. Lluvia | **Inventario infográfico** que cae del cielo como en un videojuego: gafas tachadas, una sandalia, bolsita de caramelos, gota de lluvia. La lluvia se intensifica; Topo pisa barro descalzo de un pie | **`inventario` (infografía nueva: 4 iconos con tachado)**, `fx: lluvia` fuerte |
| 11 | Chispa: ¿Y cómo se sale de ahí? | Plano subjetivo **borroso** (como vería una miope): la selva desenfocada; Chispa levanta su linterna y la luz no ayuda | efecto `desenfoque` en el plano, `prop: linterna` |
| 12 | Bit: Su padre le enseñó: busca agua que corra y síguela | Bit cambia a `pantalla: gps`; un **mapa animado**: un hilo de agua azul nace junto a ellos y se va ensanchando. Chispa encuentra el arroyo y señala (pose `explica`) | `pantalla: gps`, `flecha` animada a lo largo del agua |
| 13 | Topo: ¿Y cuánto tuvo que andar? | Topo, `estado.cansado`, con hojas en la cabeza, se arrastra detrás (`accion: gatea`) | `accion: gatea`, estados `barro` + `hojas` |
| 14 | Bit: Once días. Andando, vadeando y nadando. Arroyo → río | **Montaje de locomoción** con `cronometro` de días 1→11 en la esquina: los tres `anda` entre lianas (barrido lateral) → `vadea` con agua a la cintura → `nada` en el río ancho (Topo agarrado a la mochila de Chispa, `interaccion: tira_mano`). El cauce crece en tres planos: arroyo, riachuelo, río | `accion: anda` / `nada`, **vadear (agua a la cintura, nuevo si no existe)**, `cronometro` «DÍA 11», `linea_tiempo` arroyo→río |
| 15 | Bit: Trabajadores del bosque. Gasolina… para sacarle los gusanos | Claro con **campamento de madera** y una canoa; una lata de gasolina; de la manga de Topo salen gusanitos (dibujo simpático, no gore) que huyen despavoridos del chorro | **`campamento_selva` (nuevo: cabaña, canoa)**, **GAG PROPIO «gusanos en desbandada»**, `prop: bidon` |
| 16 | Topo: Puaj | Topo se pone verde (`gag: vapor` de asco por las orejas) y se lava en el río | `gag: vapor` |
| 17 | Chispa: Si te pierdes en la selva, busca agua que corra… | **Portal de vuelta al estudio.** Salen chorreando y dejan barro en el suelo; Chispa, mirando a cámara, saca de la mochila un cartel-mapa con **«AGUA QUE CORRE → RÍO ABAJO → GENTE»** (infografía con tres iconos encadenados); cae del techo otro asiento vacío (bucle con el fotograma 0) y Topo se aparta de un salto. Cartel final **«¿Y TÚ, QUÉ HABRÍAS HECHO? ¡CUÉNTANOS ABAJO!»** | `portal`, infografía `flecha` en 3 pasos, `asiento_avion`, rótulo CTA |

**Reacciones usadas (máx. 2 de cada una):** `mareo` ×1, `sin_casco` ×1, `vapor` ×1, `choca` ×1. **Gags propios: 4**
(el avión me deja, asiento-semilla, selva de brócoli, gusanos en desbandada). Sin `tortita`, `carbonizado` ni
`congelado` (variedad frente a 15-17).

**Piezas nuevas:** `asiento_avion`, mundo `selva_amazonica` (lluvia, niebla, rayos de luz filtrada, lianas, arroyo →
río), `avion` estado `partido`, `semilla_arce`, `inventario`, `campamento_selva`, decoración temática del estudio
(lianas + gotera). **Vestuario nuevo:** `salacot`, `camisa_exploradora`, `chubasquero`, `mochila`, pantallas
`brujula`/`gps`; estados `barro`, `mojado`, `rasgado`, `hojas`, `cansado`. **Reutilizadas:** estudio, portal, sello,
`mapa_pin`, `dato`, `cronometro`, `linea_tiempo`, `flecha`, `fx` lluvia/rayo/impacto. **Sonido:** lluvia continua,
trueno sintetizado en la frase 4, «fiuuu» de caída, crujido de ramas, chapoteo, canto de pájaros sintetizado; sin coste.
