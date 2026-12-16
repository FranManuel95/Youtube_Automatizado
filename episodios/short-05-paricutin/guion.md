# Short 05 · «¿Y si te sale un volcán en el huerto? Ya pasó» (Paricutín, México, 1943)

Serie del canal: **«¿Qué pasaría si…? Ya pasó»**, primer episodio con la plantilla fija (`episodios/serie-que-pasaria-si.md`).
Formato: modo cine corto. Bit abre un portal, los tres caen en una milpa de Michoacán y ven nacer el volcán.
Duración objetivo: **38-44 s** (115 palabras; Short 04 tenía 158 para 59 s). Guion en `frases.json`;
storyboard en `storyboard.md`.

## Estructura

| # | Fase | Frases |
|---|---|---|
| 1 | Gancho «¿Y si…? en tu…» (≤ 4 s) | 1 Chispa |
| 2 | «Ya pasó» + lugar/año + portal | 2 Bit |
| 3 | Topo mete la pata / Bit corrige | 3-4 |
| 4 | Clímax: nace el volcán | 5-7 |
| 5 | Consecuencia (9 años, pueblo sepultado) | 8-9 |
| 6 | Cierre humano + cierre en bucle con la frase 1 | 10-12 |

## Personajes (se respetan)

- **Chispa**: gancho, reacciones («¡El suelo se hincha!») y cierre en bucle («Así que si tu huerto empieza a temblar… ¡corre!»).
- **Topo**: mete la pata dos veces («aquí nunca pasa nada», «mañana será un agujerito»).
- **Bit**: corrige cada error con el dato en la frase siguiente.

## Tabla de verificación (fact-check-datos)

| Dato en el guion | Estado | Fuente |
|---|---|---|
| México (Michoacán), 1943; un volcán nace en un campo de cultivo (milpa) | ✅ | USGS Open-File Report 93-197-A (Fries, Segerstrom, Tilling, White y Wilcox, 1993), prefacio: «a fissure opened in a cornfield of Llano de Cuiyusuru… in the late afternoon of 20 February 1943 (Foshag and Gonzalez, 1956)» — https://pubs.usgs.gov/of/1993/0197a/report.pdf |
| «Llevaba más de un mes temblando» | ✅ | USGS OFR 93-197-A: «Following more than a month of precursory earthquakes» |
| El suelo se hincha, humo gris y olor a azufre («huevo podrido») | ✅ (testimonio de Pulido y su esposa) | Foshag y González (1956), *USGS Bulletin 965-D*, pp. 355-489, citado y traducido en Hunter, D. (2013) «Parícutin: "Save Me From the Dangers…"», *Scientific American* (blog Rosetta Stones): suelo «swollen two meters or more», «fine gray smoke», «stink of sulfur». «Huevo podrido» es la descripción coloquial del olor a azufre (ácido sulfhídrico) |
| «Al día siguiente: un cerro más alto que un edificio de diez pisos» | ✅ con margen | USGS OFR 93-197-A: «By the next day, the accumulated ejecta formed a mound about 35 m high» (Mooser 1958). Otras fuentes dicen ~50 m. Diez pisos ≈ 30 m: queda **por debajo** de ambas cifras, así que la comparación se sostiene sin dar cifra exacta |
| «Siguió creciendo nueve años» | ✅ | USGS OFR 93-197-A: «continued for more than 9 years… ceasing all eruptive activity on 4 March 1952» |
| «Más de cuatrocientos metros» | ✅ | USGS OFR 93-197-A: «nearly 460 m in height (above original ground level)»; otras fuentes dan 424 m. «Más de cuatrocientos» vale para ambas |
| La lava tapó el pueblo de San Juan (Parangaricutiro); hoy solo asoma la torre de la iglesia | ✅ | USGS OFR 93-197-A (registro del vídeo): «San Juan Parangaricutiro (eventually covered by lava during eruption)»; «white tower of San Juan cathedral in distance» sobre el campo de lava. La iglesia medio sepultada sigue en pie hoy (Atlas Obscura, México Desconocido) |
| Dionisio Pulido, dueño del campo, huyó a caballo; su familia y sus bueyes estaban a salvo | ✅ (testimonios) | Foshag y González 1956 vía Hunter 2013: Aurora Cuara «saw Sr. Pulido… mount his horse and flee»; «Sr. Pulido found family, companions and oxen all safe and well in the village of Parícutin» |

**No se dice**: el mito de que las campanas de la iglesia «bailaban» (folclore); que no hubo ningún muerto (no
encontrado en fuente primaria); fechas exactas de la llegada de la lava a San Juan (las fuentes secundarias
discrepan entre junio de 1944 y agosto de 1944); la altura del primer día como cifra (35 m frente a 50 m).

Limitación: la red de esta sesión bloquea `pubs.usgs.gov` y `volcano.si.edu`; el informe USGS 93-197-A se leyó
completo a través de un lector web externo. El Boletín 965-D (Foshag y González) no se pudo descargar: sus
testimonios se citan a través de Scientific American (2013), que lo usa como referencia. Antes de publicar,
abrir a mano https://pubs.usgs.gov/publication/b965 (Boletín 965-D, p. 375 y ss., testimonio de Pulido) y
confirmar «caballo» y «bueyes».

Tono: dibujo animado, sin heridos. La lava avanza despacio; nadie se quema. El humor está en Topo.

Licencia de humor: el portal y la reacción de Topo son ficción evidente de personaje.

## Veredicto

**APROBADO PARA PRODUCIR**, a falta de tu aprobación del guion.

## Créditos de ElevenLabs (estimación, sin llamar a la API)

660 caracteres en `frases.json` (incluidas 5 etiquetas de actuación) → **~660 créditos** con `eleven_v3`
(≈ 1 crédito/carácter). Con margen por alguna toma repetida a mano: 700-800. Música y sonido: sintetizados, 0 créditos.
Efectos nuevos opcionales (retumbo de volcán, siseo): ~2 efectos ElevenLabs, o sintetizados gratis.
