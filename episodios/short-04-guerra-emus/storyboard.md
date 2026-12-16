# Storyboard · Short 04 «La Guerra de los Emús» (cinematográfico)

Idea visual: **una peli de guerra en miniatura**. Formato 9:16, ≤ 60 s. Cambia el lenguaje del 03 (mascotas
delante de grafismo) por **mascotas dentro de un decorado con profundidad**: horizonte del outback, campos de
trigo, la presa, polvo, el camión, bandadas de emús en tres planos de profundidad y una cámara que se mueve.

## Las piezas nuevas que hay que construir en el motor (Remotion, por código)

| Pieza | Qué hace | Para qué escena |
|---|---|---|
| **Decorado con parallax** (`mundo`) | 3-4 capas (cielo con sol, colinas lejanas, trigo medio, suelo cercano) que se desplazan a distinta velocidad cuando la cámara se mueve; tipos `outback`, `presa`, `camino`, `atardecer` | todo el viaje |
| **Portal** | remolino de colores que se abre, absorbe a las mascotas y las escupe en el otro mundo (con caída y rebote) | frases 2 y 17 |
| **Emú** (personaje SVG) | ciclo de carrera de 8 poses, cabeza que picotea, mirada; variante **jefe** (más alto, plumaje negro, ceño) | frases 5-17 |
| **Bandada** | N emús con posición, profundidad (escala/desenfoque), retraso y dispersión «en guerrilla» | presa, persecución |
| **Vestuario** | sombrero de ala ancha y galones de «general» para Topo, casco para Chispa, gorra para Bit | desde la caída |
| **Atrezo** | ametralladora de dibujo (sin realismo), camión de 1930 con traqueteo y humo, presa con agua | 5-10 |
| **Polvo y plumas** | partículas: nubes de polvo bajo ruedas y patas; plumas que caen | 6-10 |
| **Cámara de cine** | travelling lateral que sigue al camión, «whip pan» entre plano y contraplano, cámara lenta (time-ramp) en «Esperad… esperad», bandas negras panorámicas en los momentos de acción | 5-10 |
| **Onomatopeyas** | «¡RATATÁ!», «¡CLIC!», «¡BRRUM!» con trazo de cómic y temblor | 6-9 |
| **Rótulo de película** | «AUSTRALIA OCCIDENTAL · NOV 1932» con máquina de escribir y barras de cine | frase 2 |
| **Gradación de luz** | luz de mediodía → atardecer naranja en la retirada → noche en el campamento | 12-13 |

Se reutiliza todo lo anterior: muñecos con visemas, acciones y gags, subtítulos por palabra, efectos de cómic,
contadores, sellos, sonido sintetizado + ElevenLabs.

## Plano a plano

| # | Quién / frase (resumen) | Plano y acción | Grafismo / sonido |
|---|---|---|---|
| 1 | Chispa: «¿Y si un ejército… contra pájaros?» | Primer plano de Chispa en el estudio de siempre; en el «pájaros» un emú cruza el plano de un salto (gancho visual a los 2 s) | silbido + graznido |
| 2 | Bit: «Ya pasó. Australia, 1932. Abriendo portal» | Bit gira la antena → **portal** se abre detrás; los tres son absorbidos (zoom brusco al remolino) | rótulo de cine «AUSTRALIA OCCIDENTAL · 1932»; «fwuuump» |
| 3 | Topo: «¡Soy el general Topo! ¡A por veinte mil emús!» | Caen sobre el trigo con rebote, ya disfrazados; Topo saluda **orgulloso**; contraplano: horizonte lleno de emús (gran plano general) | contador 20.000 EMÚS; corneta |
| 4 | Bit: «Mandaba el mayor Meredith. Dos soldados y dos ametralladoras» | Bit le quita los galones a Topo (sello «CORRECCIÓN»); ficha del mayor | tarjeta «MAYOR MEREDITH · 2 SOLDADOS · 2 AMETRALLADORAS»; foto de archivo si hay licencia libre |
| 5 | Chispa: «¡En la presa! ¡Más de mil!» | Travelling hacia la presa; bandada que avanza en 3 profundidades | contador 1.000+ |
| 6 | Topo: «Esperad… esperad… ¡FUEGO!» | **Cámara lenta** + bandas de cine, primerísimo plano de los ojos de Topo; corte seco al «¡FUEGO!» | «¡RATATÁ!», temblor |
| 7 | Bit: «Doce emús… y se encasquilló» | La ametralladora hace «¡CLIC!» y suelta humo; los emús se dispersan en todas direcciones | contador 12; plumas; «clic» |
| 8 | Chispa: «¡Al camión!» | Los tres saltan al camión | «¡BRRUM!» |
| 9 | Topo: «¡Corren más que el camión!» | **Persecución**: travelling lateral, fondo en parallax rápido, los emús adelantan al camión | polvo, motor |
| 10 | Bit: «Con tantos baches, ni un disparo» | El camión bota; Bit da botes (gag `golpeado`) | sello «0 DISPAROS» |
| 11 | Topo: «Cada grupo tiene un jefe… ¡me mira a mí!» | El **emú jefe** en lo alto de una roca, a contraluz; whip pan a Topo con `gota` | silencio + viento |
| 12 | Bit: «Seis días. 2.500 balas. Retirada» | Atardecer naranja; retirada con la cabeza baja (`triste`) | contador 2.500; música baja |
| 13 | Chispa: «¡Pero volvieron!» | Corte a amanecer; vuelven con decisión | redoble |
| 14 | Bit: «Según el mayor: 986 emús con 9.860 balas» | Tarjeta con las cifras, el «según el mayor» destacado | contadores |
| 15 | Topo: «¡Diez balas por emú! ¡Victoria!» | Topo celebra (`rie`) con confeti | fanfarria cortada |
| 16 | Bit: «Error. Pidieron el ejército en el 34, 43 y 48. Se lo negaron» | Sello «DENEGADO» ×3; Topo `golpeado` | 3 golpes de sello |
| 17 | Chispa: «¿Quién ganó la guerra?» | Vuelven por el portal al estudio… y **el emú jefe asoma la cabeza por el portal** y mira a cámara; cierre en bucle con la frase 1 | graznido final |

## Cámara y ritmo

- Cambio fuerte cada 2-4 s; el auditor debe dar ningún hueco > 5 s.
- Acción sin diálogo: el portal (1-1,5 s), la persecución y el remate del emú van con música y efectos.
- Bandas de cine solo en 6, 9 y 11, para que se note el cambio.

## Coste estimado

- Voces ElevenLabs (17 frases, ~970 caracteres): ~1.000 créditos.
- Efectos (graznido de emú, portal, motor de camión, corneta) y música épica de 60 s: ~500-700 créditos.
- Total: ~1.500-1.700 de los ~38.000 que quedan este mes (≈ 4 %).
- Motor nuevo (decorados, emús, portal, camión, cámara de cine): sin coste, horas de trabajo y render.
