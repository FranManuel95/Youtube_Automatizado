# Short 13 · La profesora que metió a 44 niños bajo las mesas (Cheliábinsk, 2013)

Formato «historia primero» con gancho reforzado (v3, 21-dic). El guion anterior está en `guion_v2.md`; su vídeo no llegó a subirse.
**Primer Short del canal en 3D de verdad** (Blender por código, sin IA generativa: `animacion/blender/short13.py`).

**Estado:** escrito y verificado; **pendiente del OK del usuario para las voces**.

## La idea

Antes el protagonista era el meteorito y la profesora ocupaba una frase. Ahora el vídeo es **su historia**: el misterio (¿por qué los
esconde si fuera no pasa nada?) se abre en el fotograma 0 y se cierra en el segundo 40, cuando revientan los cristales. De paso se
entiende algo útil: la luz llega al instante; el golpe, no.

- **Fotograma 0:** aula en silencio con el sol entrando; todos los niños bajo las mesas y la profesora, sola y de pie, con los brazos abiertos.
- **Frase 1:** 9 palabras, sin presentación. Corte de plano al 1,5 s (dos niños escondidos, muy de cerca).
- **Bucle:** el último segundo y medio vuelve al aula del fotograma 0 (la toma inicial al revés: enlaza sin salto).
- **Cierre sin voz (historia real):** `¿Más historias que *YA PASARON*?`

## Guion (`frases.json`)

19 frases · 59,2 s montado. Voces hechas (459 créditos). La 15 decía «sin un rasguño» y la voz lo pronunciaba mal: Bit se
queda en «Los cuarenta y cuatro…» y Chispa remata con una toma suya de la versión anterior, sin gastar más.

| # | Quién | Texto | Tomas 3D |
|---|---|---|---|
| 1 | Bit | Metió a cuarenta y cuatro niños bajo las mesas. | `misterio` → `cerca` |
| 2 | Chispa | [confused] ¿Por qué? ¡Si fuera no pasaba nada! | `chispa_mesa`: escondida con los niños |
| 3 | Bit | Cheliábinsk, Rusia. Febrero de dos mil trece, recién amanecido. | `ciudad`: avenida nevada en maqueta |
| 4 | Bit | Y de pronto… algo brilla más que el sol. | `bolido`: las sombras de toda la calle giran con la luz |
| 5 | Chispa | [gasps] ¿Qué era? | `chispa_calle` |
| 6 | Bit | Una roca de casi veinte metros, a más de sesenta mil kilómetros por hora. | `roca`: sobre la Tierra, envuelta en fuego |
| 7 | Bit | Estalla a más de veinte kilómetros de altura. Y después… silencio. | `estallido`: fogonazo y estela |
| 8 | Bit | La gente corrió a las ventanas a mirar. En aquel colegio, los niños también. | `fachada` → `ninos_ventana` |
| 9 | Bit | Pero Yulia, la profesora, sabía que faltaba algo: el golpe. | `yulia` |
| 10 | Topo | [curious] ¿Qué golpe? | `topo` |
| 11 | Bit | La luz llega al instante. El estruendo, no. | `grito`: manda a todos bajo las mesas |
| 12 | Bit | Unos dos minutos más tarde, la onda reventó los cristales de miles de edificios. | `onda` → `cristales` (cámara lenta) |
| 13 | Bit | Unas mil quinientas personas heridas. Casi todas, por los cristales. | `calle_rota` |
| 14 | Chispa | [worried] ¿Y los niños? | `ilesos` |
| 15 | Bit | Los cuarenta y cuatro… | `ilesos`: salen de debajo |
| 16 | Chispa | ¡Ni un rasguño! | `ilesos` |
| 17 | Bit | La herida fue ella: corrió a abrir unas puertas… de cristal. | `puertas` |
| 18 | Bit | Y aun así, los sacó a todos a la calle. | `patio` |
| 19 | Chispa | Si ves un fogonazo en el cielo… ¡lejos de las ventanas! | `patio` → vuelta a `misterio` |

## Verificación (skill `fact-check-datos`)

| Dato | Fuente | Estado |
|---|---|---|
| 15-2-2013, hacia las 9:20, poco después de amanecer; brilló más que el sol | Brown et al., *Nature* (nov-2013); NASA | VERIFICADO |
| Casi veinte metros | Popova et al., *Science* (2013): 19,8 m; NASA: 17-20 m | VERIFICADO |
| Más de 60.000 km/h | NASA, «Five Years after the Chelyabinsk Meteor»: más de 11 millas/s ≈ 17,7 km/s ≈ 63.700 km/h | VERIFICADO |
| Estalló a más de veinte kilómetros | NASA: 14 millas (≈ 22 km); Popova: brillo máximo a 29,7 km | VERIFICADO («más de veinte» cubre las dos) |
| La onda llegó unos dos minutos después | Actas de la UAI, «Chelyabinsk event»: entre 90 y 150 segundos | VERIFICADO |
| Miles de edificios | 7.200 en seis ciudades (autoridades regionales, prensa) | VERIFICADO |
| Unas 1.500 personas heridas, casi todas por cristales | 1.491 (Popova: 1.613 pidieron asistencia) | VERIFICADO («unas») |
| Los niños fueron a la ventana al ver la luz | Interfax, 16-2-2013 (vía Watchers): el destello atrajo a los niños a la ventana | VERIFICADO |
| Yulia Karbysheva, liceo 37, 44 alumnos de dos clases de cuarto bajo los pupitres, ninguno herido | Interfax-Ural (vía NEWSru, 16-2-2013); Lenta.ru, 15-2-2023; The Moscow Times, 21-2-2013 | VERIFICADO. Sustituía ese día: se dice «la profesora», no «su profesora» |
| Sabía que después del destello vendría el estruendo | The Moscow Times, 21-2-2013 | VERIFICADO |
| Se cortó al correr a abrir unas puertas interiores de cristal; herida, hizo que se vistieran y los sacó a la calle | Interfax-Ural citando al médico jefe del hospital n.º 9 (vía NEWSru, 16-2-2013) | VERIFICADO |

**No decir:** «del tamaño de un autobús» (se queda corto), que fue la única herida, el «simulacro de la Guerra Fría» (fuente débil) ni el detalle
de sus lesiones. La cara de la profesora es genérica: no imita a la real.

**Veredicto: APROBADO PARA PRODUCIR.** La red de este entorno no deja abrir la mayoría de las páginas: contrastado con extractos del buscador.

## Fuentes para la descripción

- NASA, «Five Years after the Chelyabinsk Meteor» (2018).
- Popova et al., «Chelyabinsk Airburst, Damage Assessment, Meteorite Recovery, and Characterization», *Science* (2013).
- The Moscow Times, 21-2-2013 · Interfax-Ural vía NEWSru, 16-2-2013: https://www.newsru.com/russia/16feb2013/karbysheva.html
- Lenta.ru, 15-2-2023: https://lenta.ru/articles/2023/02/15/greatche/
