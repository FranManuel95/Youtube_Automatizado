# Short 19 v2 — El buzón del Apolo 13 (espacio, 1970)

Formato «historia primero», como el 20 v2: sin estudio, sin portal y sin gags. Bit narra, Chispa pregunta y Topo hace
dos preguntas serias. Sustituye al guion v1 (estudio + «Bip. Ya pasó.»), que se guarda en `guion_v1_estudio.md`.

**Gancho reforzado (regla del 20-dic en `MEMORIA.md` §6):**
- **El misterio está en el fotograma 0:** en la cabina a oscuras, con la alarma roja latiendo, flota una caja hecha con
  cinta gris, bolsas y cartón, de la que sale una manguera. No se explica qué es.
- **La frase 1 tiene 8 palabras** (≈ 2,5 s), sin presentación ni cartela antes.
- **Hay un corte de plano antes del segundo 3** (primer plano de Chispa) y otro antes del 6 (el Apolo en el espacio).
- **El giro llega hacia el segundo 25:** había filtros de sobra, pero cuadrados.
- **El final vuelve a la caja flotando en la cabina vacía**, igual que el fotograma 0, para que el bucle enlace.

## Guion (frases.json)

18 frases · 162 palabras · ≈ 55-57 s · 880 caracteres (919 con etiquetas) ≈ **450-460 créditos**.

| # | Quién | Texto | Qué se ve |
|---|---|---|---|
| 1 | Bit | Este invento de cinta salvó a tres astronautas. | F0: la caja de cinta flota en la cabina oscura; alarma roja; empuje lento de cámara |
| 2 | Chispa | ¿Con cinta… en el espacio? | Primer plano de Chispa con casco (corte hacia el 2,6 s) |
| 3 | Bit | Abril de 1970. El Apolo 13 viaja hacia la Luna. | La nave cruza las estrellas, con la Tierra y la Luna. Cartela ESPACIO · ABRIL 1970 |
| 4 | Bit | Y de repente… explota un tanque de oxígeno. | Detalle: salta un panel del módulo de servicio; nube de gas sin fuego, con temblor |
| 5 | Bit | Se refugian en el módulo lunar, como en un bote salvavidas. | Se apaga la nave grande; se encienden las luces del módulo lunar; tres figuras pasan por el túnel |
| 6 | Topo | ¿Y ahí estaban a salvo? | Primer plano de Topo |
| 7 | Bit | No. Sus filtros de aire eran para dos personas, unas treinta horas. | Detalle: filtro redondo + 2 iconos de persona + reloj de 30 h |
| 8 | Bit | Eran tres. Y necesitaban cuatro días. | Aparece un 3.er icono en rojo; calendario de 4 días |
| 9 | Bit | Día y medio después, saltó la alarma: el dióxido de carbono subía. | Cabina: la barra CO₂ sube de verde a rojo y la alarma late más rápido |
| 10 | Chispa | ¿Y los filtros de la nave grande? | Primer plano de Chispa (susurro) |
| 11 | Bit | Había de sobra. Pero eran cuadrados… y el hueco, redondo. | Montón de filtros cúbicos; un cubo choca contra el hueco redondo y no entra («¡clonc!») |
| 12 | Topo | ¿Cómo metes un cuadrado en un círculo? | Primer plano de Topo, con el cubo y el círculo a su lado |
| 13 | Bit | En Houston idearon un arreglo con lo que había a bordo: cinta, bolsas, cartón y una manguera. | Control de misión: mesa a la que van cayendo los objetos, cada uno al nombrarlo |
| 14 | Bit | Se lo dictaron por radio, paso a paso. | Onda de radio de Houston a la nave; montaje en pasos 1-2-3-4 |
| 15 | Bit | Lo llamaron «el buzón»… y funcionó. | El buzón terminado y conectado; la barra CO₂ baja a verde y la alarma se apaga. Rótulo EL BUZÓN |
| 16 | Bit | El 17 de abril amerizaron. Volvieron los tres. | La cápsula con tres paracaídas cae al mar. Cartela PACÍFICO SUR · 17 ABR; 3 iconos en verde |
| 17 | Chispa | ¿Y qué pasó con el buzón? | Primer plano de Chispa |
| 18 | Bit | Se quedó en el módulo lunar… que soltaron antes de volver a la Tierra. | El módulo lunar se separa y se aleja; dentro, la caja flota en la cabina vacía (bucle con F0) |

Los números se escriben en letra en `frases.json` para que la voz los lea bien.

**No decir:**
- «Ed Smylie lo inventó»: viene del libro *Lost Moon*, no de la fuente primaria.
- La lectura exacta de CO₂ (mmHg): en pantalla va solo una barra, sin números.
- «Houston, tenemos un problema»: la frase real fue «hemos tenido un problema» y no cabe explicarlo.
- El trozo de calcetín: verificado (lo propuso Kerwin y al final usaron una toalla), pero no cabe por tiempo. Va a la
  descripción.

## Verificación (skill fact-check-datos)

| Dato | Fuente | Confianza |
|---|---|---|
| Lanzamiento el 11-abr-1970, camino de la Luna | NASA, «Apollo 13: Mission Details» | alta |
| Explotó un tanque de oxígeno; el módulo lunar hizo de bote salvavidas | NASA AFJ, día 3 «Aquarius Becomes a Lifeboat»; NASA History | alta |
| Los dos filtros de LiOH del módulo lunar estaban pensados para 2 personas unas 30 horas; hacían falta 3 personas al menos 4 días | NASA ALSJ, «A13 LiOH Adapter» | alta |
| Tras día y medio en el módulo lunar, una luz de alarma avisó de que el CO₂ había subido a un nivel peligroso | NASA SP-350, cap. 13.4 (relato de Lovell) | alta |
| En la nave de mando había filtros de sobra, pero cuadrados, y los huecos del módulo lunar eran redondos | NASA ALSJ, «A13 LiOH Adapter»; NASA, «Putting a Square Peg in a Round Hole» | alta |
| Control de misión ideó el adaptador con material de a bordo: bolsas de plástico, cartón, cinta y la manguera del traje | NASA ALSJ; NASA AFJ, día 4 «Building the CO2 Adapter» | alta |
| El CapCom Joe Kerwin guió a Swigert por radio, paso a paso, durante una hora | NASA AFJ, día 4 «Building the CO2 Adapter» | alta |
| Lo llamaron «mail box» (buzón) | NASA, «Apollo 13 Lunar Module 'Mail Box'» | alta |
| Funcionó: mantuvo bajo el CO₂ el resto del viaje | Smithsonian NASM, «Conserving the Creativity that Saved the Apollo 13 Astronauts» | alta |
| Amerizaron el 17-abr-1970 en el Pacífico Sur; volvieron los tres | NASA Science, «Apollo XIII Spacecraft — Splashdown — South Pacific Ocean»; NASA, «Mission Details» | alta |
| El buzón original se quedó en el módulo lunar, que se soltó antes de la reentrada | Smithsonian NASM (mismo artículo) | alta |
| «Salvó a tres astronautas» | Smithsonian NASM: «the creativity that saved the Apollo 13 astronauts» | alta |

**Veredicto: APROBADO PARA PRODUCIR.**

## Fuentes para la descripción

- NASA, «Apollo 13: Mission Details»: https://www.nasa.gov/missions/apollo/apollo-13-mission-details/
- NASA, Apollo Lunar Surface Journal, «A13 LiOH Adapter»: https://www.nasa.gov/history/alsj/a13/a13_LIOH_Adapter.html
- NASA, Apollo Flight Journal, día 4 «Building The CO2 Adapter»: https://www.nasa.gov/history/afj/ap13fj/15day4-mailbox.html
- NASA SP-350, «Apollo Expeditions to the Moon», cap. 13.4: https://www.hq.nasa.gov/office/pao/History/SP-350/ch-13-4.html
- NASA, «Apollo 13 Lunar Module 'Mail Box'»: https://www.nasa.gov/image-article/apollo-13-lunar-module-mail-box/
- Smithsonian NASM, «Conserving the Creativity that Saved the Apollo 13 Astronauts»: https://airandspace.si.edu/stories/editorial/conserving-creativity-saved-apollo-13-astronauts
- NASA Science, «Apollo XIII Spacecraft — Splashdown — South Pacific Ocean»: https://science.nasa.gov/resource/apollo-xiii-spacecraft-splashdown-south-pacific-ocean/
