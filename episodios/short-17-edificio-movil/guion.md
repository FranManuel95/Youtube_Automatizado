# Short 17 · El edificio que se movió con 600 personas dentro (Indianápolis, 1930)

**Versión 5 · «historia primero»** (19-dic). Sustituye al guion de mascotas con portal (v1-v4, en el historial de
git: commit `95775db`). Motivo: las curvas de retención muestran que el público se va en el ritual de mascotas y
el portal (segundos 4-9). Ahora el vídeo cuenta el **proceso** de principio a fin:
- sin estudio, sin portales, sin gags;
- Bit narra, Chispa hace las preguntas del espectador y Topo hace una sola pregunta, en serio;
- la última frase enlaza con la primera, para que el bucle funcione.

**Estado:** aprobado por el usuario y producido.
- 15 frases, diálogo de 47,1 s.
- Voces: 421 créditos de ElevenLabs (v3) en la primera tanda, más 83 al rehacer la frase 1 y las 13-15.

**Cambio del 19-dic, tras ver el primer render:**
- **Principio.** La frase 1 dice la hazaña entera de golpe: un edificio de 11.000 t movido con 600 personas dentro.
- **Final.** Se quitan el derribo y el CTA. Ahora termina con el éxito: la sede nueva se levanta en el hueco y la
  última frase («…para no cortar ni una llamada») enlaza con la primera («Movieron un edificio…»).
- **El derribo** se cuenta solo en la descripción.

## Frases (pausa tras la frase · quién · texto)

| # | Quién | Texto | Qué se ve |
|---|---|---|---|
| 1 | Bit | Movieron un edificio de once mil toneladas… con unas seiscientas personas dentro. | Fotograma 0: el edificio, en sección con gente en las mesas, rodando por la calle · «11.000 t» y luego el contador hasta 600 |
| 2 | Chispa | [curious] ¿Pero por qué? | Chispa en la acera, mirándolo pasar |
| 3 | Bit | Indianápolis, mil novecientos treinta. La telefónica quería una sede más grande… justo en este solar. | Rótulo de fecha; el solar con el plano de la sede nueva superpuesto |
| 4 | Bit | Pero dentro estaba la central de teléfonos, y la ciudad no podía quedarse sin línea. | Centralita con operadoras; cables que salen hacia toda la ciudad |
| 5 | Bit | Así que los arquitectos propusieron algo más loco: moverlo. | Plano dibujado con la flecha de recorrido |
| 6 | Bit | Lo subieron a rodillos y lo empujaron con gatos… poquito a poco. | Rodillos y gatos en detalle; hombres accionándolos |
| 7 | Bit | Dieciséis metros al sur. Un giro de noventa grados. Y treinta metros al oeste. | Vista cenital: tramo 1, giro, tramo 2 (con contador de metros) |
| 8 | Chispa | ¿Y la gente de dentro? | Ventana: oficinistas trabajando como si nada |
| 9 | Bit | Seguía trabajando. Agua, luz, gas y teléfono les llegaban por tubos y cables flexibles. | Corte en sección: conductos que se estiran como acordeones |
| 10 | Topo | ¿Y cómo entraban, si la puerta se iba moviendo? | Topo en la entrada, mirando la puerta alejarse |
| 11 | Bit | Por una pasarela que avanzaba con el edificio. | Pasarela móvil con gente entrando |
| 12 | Bit | Tardó un mes. Y la central no se cortó ni un momento. | Calendario oct→nov; centralita encendida todo el rato |
| 13 | Chispa | ¿Y funcionó? | Chispa en primer plano |
| 14 | Bit | En el hueco levantaron la sede nueva. | El edificio viejo a un lado; la sede nueva crece en el solar que dejó libre |
| 15 | Bit | Todo… para no cortar ni una llamada. | Vuelta al plano del fotograma 0 (bucle con «Movieron un edificio…») |

Sin CTA en pantalla, para que el bucle enlace limpio.

## Verificación (skill `fact-check-datos`)

**Red de esta sesión.** No hay acceso a la página del Indiana Historical Society (IHS) ni a Wikipedia: el proxy
del entorno las bloquea. Por eso:
- lo que viene del guion anterior ya estaba comprobado contra esas fuentes;
- los datos nuevos se han contrastado con búsquedas que citan esas páginas y con fuentes secundarias que coinciden;
- todo lo que no tiene al menos dos fuentes coincidentes se ha quitado o se ha dejado sin cifra.

| Dato del guion | Estado | Fuente | Redacción segura |
|---|---|---|---|
| Indianápolis, 1930; edificio de Indiana Bell de 11.000 t | VERIFICADO | IHS: https://indianahistory.org/blog/instead-of-moving-mountains-they-moved-a-building/ · Indiana State Library, fotos Bass: https://digital.library.in.gov/Record/ISL_p16066coll13-2633 | «Once mil toneladas» |
| La compañía quería una sede mayor en ese mismo solar; la nueva se levantó en el sitio que dejó libre y se terminó en 1932 | VERIFICADO | IHS; Wikipedia, «AT&T Building (Indianapolis)»: https://en.wikipedia.org/wiki/AT%26T_Building_(Indianapolis) | «quería una sede más grande… justo en este solar» · «En el hueco levantaron la sede nueva» |
| No podían derribarlo porque allí estaba la central y el servicio no podía cortarse | CORREGIDO | Telephone Museum, «On This Day… October 14th 1930»: https://telephone-museum.org/telephone-history-347 · IHS | Cualitativo, sin cifra de abonados: «la ciudad no podía quedarse sin línea» |
| Los arquitectos (Vonnegut, Bohn & Mueller) propusieron moverlo en vez de derribarlo | VERIFICADO | IHS · Wikipedia (AT&T Building) | «los arquitectos propusieron… moverlo». Sin nombres: Kurt Vonnegut padre no aporta al Short |
| Sobre rodillos y empujado con gatos (de 75 t) | VERIFICADO | IHS | «Lo subieron a rodillos y lo empujaron con gatos». Se quita «hidráulicos»: unas fuentes hablan de gatos manuales y otras de hidráulicos |
| ~16 m al sur, giro de 90° y ~30 m al oeste | VERIFICADO | IHS · Wikipedia · Telephone Museum (52 ft, 90°, 100 ft) | «Dieciséis metros… noventa grados… treinta metros» |
| Unas 600 personas siguieron trabajando dentro | VERIFICADO | ArchDaily: https://www.archdaily.com/973183/the-building-that-moved-how-did-they-move-an-11000-ton-telephone-exchange-without-suspending-its-operations · Open Culture · Logically Facts (lo califica de cierto) | «Unas seiscientas personas», con «unas» |
| Agua, electricidad, gas y teléfono (también vapor y alcantarillado) siguieron conectados con tramos flexibles | VERIFICADO (confianza media) | ArchDaily · Amusing Planet: https://www.amusingplanet.com/2019/10/an-incredible-move-indiana-bell.html | «les llegaban por tubos y cables flexibles» |
| Se entraba por una pasarela que se movía con el edificio | VERIFICADO | ArchDaily · Amusing Planet | «una pasarela que avanzaba con el edificio» |
| Duró en torno a un mes (14 oct – 12/15 nov 1930) | VERIFICADO | Telephone Museum (14 oct – 12 nov) · IHS (14 oct – 15 nov) | «Tardó un mes» |
| La central no se interrumpió | VERIFICADO | Telephone Museum · IHS | «no se cortó ni un momento» |
| Más tarde lo derribaron (1963 según Wikipedia; otras fuentes dicen «hacia 1968») | CORREGIDO | Wikipedia (AT&T Building) · IBJ, «Memory Bank: An incredible move»: https://www.ibj.com/articles/an-incredible-move | Ya no sale en el vídeo. Solo en la descripción, sin año: «Décadas después, el edificio se derribó igualmente» |

**Descartado a propósito:**

| Dato | Por qué |
|---|---|
| «15 pulgadas (38 cm) por hora» | El buscador lo atribuye al IHS, pero no he podido ver la página |
| «18 hombres en los gatos» | Mismo motivo |
| «3/8 de pulgada cada 6 golpes de gato» | Solo aparece en blogs agregadores |
| «Nadie notó que se movía» | Fuente de baja fiabilidad |
| El año exacto de la demolición | Las fuentes discrepan |
| Las dimensiones del edificio | Las fuentes discrepan |

**Veredicto:** APROBADO PARA PRODUCIR. No queda ninguna cifra sin fuente. Los datos en confianza media van
formulados sin número.

## Fuentes para la descripción
- Indiana Historical Society, blog y colección fotográfica Bass Photo Co.
- Indiana State Library, Digital Collections.
- Telephone Museum, «On This Day in Telephone History, October 14th 1930».
- ArchDaily, «The Building That Moved».
