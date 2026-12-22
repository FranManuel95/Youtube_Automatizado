# Short 25 · El piloto que quedó colgando fuera del avión

Vuelo Birmingham → Málaga, 10 de junio de 1990. Formato «historia primero». **Estado:** hecho (22-dic): voces, 26 planos, sonido, portada y ficha. Subido en privado el 22-dic (`F-oPRqWnU4o`).

## Por qué esta historia

Se eligió por el gancho, no por el tema. Con los datos del canal, entre el 40 y el 60 % desliza en el acto, y los que mejor aguantan (hipopótamo, rayo, volcán) enseñan un
peligro que se entiende **sin sonido**. Aquí basta una imagen: un hombre fuera de un avión y otro que tira de sus piernas. Además hay reloj, un dilema para comentar
(«¿lo sueltan?») y todos sobreviven.

## El arranque, segundo a segundo

| s | Se ve | Se oye | Qué hace |
|---|---|---|---|
| 0 | El piloto, medio cuerpo fuera; el parabrisas sale volando; un auxiliar tira de sus piernas | «¡No lo sueltes!» | peligro y orden, sin contexto |
| 1,3 | Primer plano de su cara y sus galones | «Es el piloto.» | sube la apuesta |
| 2,3 | La cámara se aleja: el avión lleno detrás. **22 MINUTOS COLGANDO ASÍ** | «Y el avión sigue volando.» | promesa para quien no tiene sonido |
| 4 | El morro cerrado… se abre | «¿Y quién conduce?» | pregunta nueva justo donde el canal pierde gente (s 5-10) |
| 5 | El copiloto, solo y sudando; barrido por el pasaje | «El copiloto. Solo… y con ochenta y un pasajeros detrás.» | respuesta que empeora las cosas |

Sin cartela de lugar y año en ese tramo: ahí es donde se nos va la gente.

## Dibujo (regla nueva del usuario: «no se entiende nada»)

**Una idea por imagen.** Colores planos y contorno limpio, como las mascotas. El avión, siempre el mismo, de perfil, mirando a la izquierda y **abierto en corte**: se sabe en todo
momento quién está fuera, quién lo agarra y quién conduce. Nada de papeles, tornillos sueltos ni texturas que compitan. Planos en `animacion/src/mascotas/piloto_planos.tsx`.

## Guion (`frases.json`, v2 tras leer el informe oficial)

18 frases · 131 palabras · 48 s de diálogo (49 s con el cierre) · 737 caracteres → 369 créditos de ElevenLabs (1 toma).

| # | Quién | Texto | Qué se ve |
|---|---|---|---|
| 1 | Chispa | ¡No lo sueltes! | F0: medio cuerpo fuera; sale volando el cristal |
| 2 | Bit | Es el piloto. Y el avión sigue volando. | Cara y galones → la cámara se aleja, 22 MINUTOS |
| 3 | Chispa | ¿Y quién conduce? | El morro se abre |
| 4 | Bit | El copiloto. Solo… y con ochenta y un pasajeros detrás. | Copiloto sudando → pasaje aterrado |
| 5 | Bit | A más de cinco mil metros, el parabrisas ha salido volando. | Un segundo antes: el cristal tiembla y salta |
| 6 | Bit | Pide ayuda por radio, pero el viento no le deja oír la respuesta. | El copiloto grita al micro; del auricular solo sale viento |
| 7 | Bit | Un auxiliar agarra al piloto… y se le congelan los brazos. | Lo coge por la cintura; el hielo sube por los brazos |
| 8 | Bit | Otro lo releva. Y el piloto se les escurre un palmo más. | Cambio de manos… y resbala: vuelve a quedar colgando |
| 9 | Topo | ¿Está vivo? | Topo, dentro de la cabina, junto al auxiliar |
| 10 | Bit | Creen que no. | La cara del piloto, ojos cerrados. Se corta la música |
| 11 | Topo | Entonces… ¿lo sueltan? | Las manos, solas en pantalla. Debajo, el vacío |
| 12 | Bit | No. Lo agarran por los tobillos. | Las manos se cierran en los tobillos |
| 13 | Chispa | ¡Ha movido las piernas! | Un pie da una patada. Otra |
| 14 | Bit | ¡Está vivo! Y a los veintidós minutos, el copiloto aterriza. | Ruedas en la pista, con el piloto aún fuera |
| 15 | Topo | ¿Y por qué saltó el cristal? | Topo ante el hueco vacío del parabrisas, con un «?» |
| 16 | Bit | Lo acababan de cambiar. Y ochenta y cuatro de los noventa tornillos eran demasiado finos. | El marco con 90 tornillos: 84 se ponen rojos |
| 17 | Bit | Por menos de un milímetro. | Dos tornillos juntos: casi iguales |
| 18 | Chispa | Menos mal que nadie lo soltó. | Las manos agarrando → F0 (bucle con «¡No lo sueltes!») · rótulo «síguenos» |

**Cierre sin voz (historia):** `¿Más historias que *YA PASARON*?`
**Pregunta para el comentario:** si creyeras que ya no vive, ¿lo soltarías?

## Verificación (skill `fact-check-datos`)

Fuente primaria leída el 22-dic: **AAIB, Aircraft Accident Report 1/92** (62 páginas escaneadas, GOV.UK). Se citan las páginas del informe.

| Dato | Página | Estado |
|---|---|---|
| Birmingham → Málaga; 81 pasajeros, 4 auxiliares, 2 pilotos | 3 | VERIFICADO |
| 07:33, a unos 17.300 pies (≈ 5.270 m), salta el parabrisas y el comandante sale a medias por el hueco | 3 | VERIFICADO |
| El copiloto lanza la llamada de socorro y no oye la respuesta por el ruido del aire | 3 | VERIFICADO |
| El auxiliar n.º 3 lo agarra por la cintura; pierde fuerza por congelación y golpes en los brazos | 3-4 | VERIFICADO → no decir «por las piernas» de este primero |
| El n.º 2 lo releva; el comandante se escurre otras 6-8 pulgadas (15-20 cm); lo sujeta por los tobillos hasta después de aterrizar | 4 | VERIFICADO → «un palmo más» |
| La tripulación creía muy improbable que siguiera vivo | 13 | VERIFICADO → «Creen que no» |
| A unos 3.000 pies, todavía en vuelo, empezó a mover las piernas a patadas | 13 | VERIFICADO (antes lo poníamos al aterrizar: corregido) |
| Aterriza y se detiene en Southampton a las 07:55 | 4 | VERIFICADO → 22 minutos |
| Ningún pasajero herido; el piloto: brazo, muñeca y pulgar rotos, congelación y shock | 4 | VERIFICADO |
| Cristal cambiado en el turno de noche del 8 al 9 de junio; era el primer vuelo desde entonces | 13 | VERIFICADO |
| 84 de 90 tornillos, unas 0,026 pulgadas (0,66 mm) más finos; los otros 6, cortos | 13 | VERIFICADO |
| Volvió a volar en menos de cinco meses | no sale en el informe | ELIMINADO del guion (solo fuentes secundarias) |

**No decir:** que alguien propuso soltarlo (el informe no lo cuenta: la pregunta la hace Topo), «quiero comer», ni nombres de la tripulación.
Personas genéricas y avión sin marca de aerolínea.

## Fuentes

- AAIB 1/1992 (informe completo en PDF): https://assets.publishing.service.gov.uk/media/5422faa7e5274a131400078d/1-1992_G-BJRT.pdf
- AAIB, ficha: https://www.gov.uk/aaib-reports/1-1992-bac-one-eleven-g-bjrt-10-june-1990
- SKYbrary: https://skybrary.aero/accidents-and-incidents/ba11-en-route-didcot-uk-1990
- ASN: https://aviation-safety.net/wikibase/326018
- Snopes: https://www.snopes.com/fact-check/pilot-sucked-airplane/
- NZ Herald: https://www.nzherald.co.nz/travel/image-of-pilot-hanging-out-window-captures-heroic-story-30-years-on/GR2HBBCBUGMOTA7MEYPI7UR54A/
- Wikipedia: https://en.wikipedia.org/wiki/British_Airways_Flight_5390
