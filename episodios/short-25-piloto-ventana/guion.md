# Short 25 · El piloto que quedó colgando fuera del avión

Vuelo Birmingham → Málaga, 10 de junio de 1990. Formato «historia primero». **Estado:** guion propuesto (22-dic); voces sin generar, esperan el OK del usuario.

## Por qué esta historia

Se eligió por el gancho, no por el tema. Con los datos del canal, entre el 40 y el 60 % desliza en el acto, y los que mejor aguantan (hipopótamo, rayo, volcán) enseñan un
peligro que se entiende **sin sonido**. Aquí basta una imagen: un hombre fuera de un avión y otro que tira de sus piernas. Además hay reloj, un dilema para comentar
(«¿lo sueltan?») y todos sobreviven.

## El arranque, segundo a segundo

| s | Se ve | Se oye | Qué hace |
|---|---|---|---|
| 0 | El piloto, medio cuerpo fuera; el parabrisas sale volando; un auxiliar tira de sus piernas | «¡No lo sueltes!» | peligro y orden, sin contexto |
| 1,3 | Primer plano de su cara y sus galones | «Es el piloto.» | sube la apuesta |
| 2,3 | La cámara se aleja: el avión lleno detrás. **20 MINUTOS COLGANDO ASÍ** | «Y el avión sigue volando.» | promesa para quien no tiene sonido |
| 4 | El morro cerrado… se abre | «¿Y quién conduce?» | pregunta nueva justo donde el canal pierde gente (s 5-10) |
| 5 | El copiloto, solo y sudando; barrido por el pasaje | «El copiloto. Solo… y con ochenta y un pasajeros detrás.» | respuesta que empeora las cosas |

Sin cartela de lugar y año en ese tramo: ahí es donde se nos va la gente.

## Dibujo (regla nueva del usuario: «no se entiende nada»)

**Una idea por imagen.** Colores planos y contorno limpio, como las mascotas. El avión, siempre el mismo, de perfil, mirando a la izquierda y **abierto en corte**: se sabe en todo
momento quién está fuera, quién lo agarra y quién conduce. Nada de papeles, tornillos sueltos ni texturas que compitan. Planos en `animacion/src/mascotas/piloto_planos.tsx`.

## Guion (`frases.json`)

17 frases · 111 palabras · ≈ 46 s · 670 caracteres → **≈ 335 créditos** de ElevenLabs (1 toma).

| # | Quién | Texto | Qué se ve |
|---|---|---|---|
| 1 | Chispa | ¡No lo sueltes! | F0: medio cuerpo fuera; sale volando el cristal |
| 2 | Bit | Es el piloto. Y el avión sigue volando. | Cara y galones → la cámara se aleja, 20 MINUTOS |
| 3 | Chispa | ¿Y quién conduce? | El morro se abre |
| 4 | Bit | El copiloto. Solo… y con ochenta y un pasajeros detrás. | Copiloto sudando → pasaje aterrado |
| 5 | Bit | A más de cinco mil metros, el parabrisas ha salido volando. | Un segundo antes: el cristal tiembla y salta |
| 6 | Bit | Un auxiliar lo agarra por las piernas… y se le congelan los brazos. | Detalle de las manos: la escarcha sube por las mangas |
| 7 | Topo | ¿Está vivo? | Topo asoma por la puerta de la cabina |
| 8 | Bit | No responde. | La cara del piloto, ojos cerrados. Se corta la música |
| 9 | Topo | Entonces… ¿lo sueltan? | Una mano resbala. Debajo, el vacío |
| 10 | Bit | No. Se turnan para sujetarlo. | Llega otro, y otro: una cadena tirando |
| 11 | Bit | Veintidós minutos después, el copiloto aterriza. Los pasajeros, ilesos. | Ruedas en la pista, con el piloto aún fuera |
| 12 | Chispa | ¡Se mueve! ¡Está vivo! | Un dedo… y abre un ojo |
| 13 | Topo | ¿Y por qué saltó el cristal? | Topo con un tornillo en la mano |
| 14 | Bit | Lo acababan de cambiar. Y ochenta y cuatro de los noventa tornillos eran demasiado finos. | El marco con 90 tornillos: 84 se ponen rojos |
| 15 | Bit | Por menos de un milímetro. | Dos tornillos juntos: casi iguales |
| 16 | Bit | Cinco meses después, el piloto volvió a volar. | De nuevo a los mandos, con el cristal puesto |
| 17 | Chispa | Porque nadie lo soltó. | Las manos agarrando → F0 (bucle con «¡No lo sueltes!») · rótulo «síguenos» |

**Cierre sin voz (historia):** `¿Más historias que *YA PASARON*?`
**Pregunta para el comentario:** si creyeras que ya no vive, ¿lo soltarías?

## Verificación (skill `fact-check-datos`)

| Dato | Fuente | Estado |
|---|---|---|
| Birmingham → Málaga, 10-6-1990; parabrisas izquierdo perdido a 17.300 ft (≈ 5.270 m) | AAIB 1/1992 (GOV.UK), SKYbrary | VERIFICADO |
| Comandante con medio cuerpo fuera, sujetado por la tripulación mientras el copiloto aterriza en Southampton | AAIB 1/1992 | VERIFICADO |
| 81 pasajeros, 4 auxiliares y 2 pilotos | AAIB, historia del vuelo (extracto en ASN) | VERIFICADO |
| Un auxiliar, con congelación y golpes en los brazos | AAIB 1/1992 | VERIFICADO |
| Cristal cambiado antes del vuelo; 84 de 90 tornillos, más finos de lo debido (≈ 0,026 in = 0,66 mm) | AAIB 1/1992 | VERIFICADO |
| 22 minutos (07:33 → 07:55 UTC); unos 20 colgando | AAIB (07:33); Snopes y Wikipedia (07:55) | VERIFICADO en secundarias |
| Se turnaron para sujetarlo | NZ Herald, Wikipedia | SECUNDARIA → confirmar en el informe |
| Dio señales de vida al sacarlo; volvió a volar en menos de cinco meses | Wikipedia, Infobae | SECUNDARIA → confirmar |

**No decir:** quién propuso soltarlo (las fuentes se contradicen), «quiero comer», «lo daban por muerto» como hecho, ni nombres de la tripulación.
Personas genéricas y avión sin marca de aerolínea.

## Fuentes

- AAIB 1/1992: https://www.gov.uk/aaib-reports/1-1992-bac-one-eleven-g-bjrt-10-june-1990
- SKYbrary: https://skybrary.aero/accidents-and-incidents/ba11-en-route-didcot-uk-1990
- ASN: https://aviation-safety.net/wikibase/326018
- Snopes: https://www.snopes.com/fact-check/pilot-sucked-airplane/
- NZ Herald: https://www.nzherald.co.nz/travel/image-of-pilot-hanging-out-window-captures-heroic-story-30-years-on/GR2HBBCBUGMOTA7MEYPI7UR54A/
- Wikipedia: https://en.wikipedia.org/wiki/British_Airways_Flight_5390
