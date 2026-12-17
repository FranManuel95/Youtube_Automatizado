# Storyboard · Short 20 «Nadie sabía si estaban VIVOS… y 17 días después subió una nota»

Estructura fija (regla 10): **estudio vestido de mina → portal → historia (mina San José, Copiapó, Chile, 2010) →
portal → estudio**. El gancho ocurre EN el estudio desde el fotograma 0 y se entiende sin sonido. Duración objetivo
42-44 s. En cada frase se VE algo; nada de cabezas hablando.

## Vestuario y dirección de arte

### Paleta y luz del episodio
- **Estudio (fotograma 0):** el fondo de color de siempre, «vestido» de mina: vigas de madera en las esquinas, raíles
  en el suelo, una vagoneta a un lado y polvo en suspensión. El suelo se hunde en el centro.
- **Mina (historia):** **negro**. La escena solo se ilumina con los **haces de los cascos** (conos de luz cálida
  `#ffd27a` con polvo flotando dentro) y, puntualmente, con la linterna de Bit. Fuera de los haces, roca casi negra
  `#0d0b0a` con vetas ocres que solo aparecen al pasar la luz. El efecto se basa en una **máscara de oscuridad** con
  «agujeros» de luz que siguen la cabeza de cada mascota.
- **Superficie (frases 7-8 y 14):** desierto de Atacama, ocre y polvoriento, luz dura de día; contraste brutal con el
  negro de abajo. Si hay que elegir, la máquina perforadora arriba y la mina abajo en **plano partido** (pantalla dividida).
- **Vuelta al estudio:** la luz vuelve de golpe; las mascotas parpadean y se tapan los ojos.

### Vestuario de cada mascota (nombres propuestos para el sistema de vestuario)
| Mascota | Vestuario | Cambios de estado |
|---|---|---|
| **Topo** | `cabeza: casco_minero` con `luz_casco: true` (haz real), `cuerpo: mono_trabajo` naranja con bandas reflectantes | `estado.hollin` sube con los días: 0,2 (f3) → 0,5 (f6) → 0,8 (f9-13); `estado.barba` (barba de días) desde f8; `estado.cansado` en f6-9; f13 intenta meterse en la cápsula y se queda atascado |
| **Chispa** | `casco_minero` con `luz_casco`, `mono_trabajo`, pañuelo al cuello | `estado.hollin` 0,2 → 0,6; en f11 sostiene la nota en alto bajo su haz de luz |
| **Bit** | Linterna en la mano desde el fotograma 0; luego **modo «Fénix»**: `pantalla: fenix` (silueta de la cápsula con franjas de la bandera de Chile) y su cuerpo se estira como un cilindro | `estado.hollin` 0,3 (polvo en la carcasa) que limpia con un limpiaparabrisas en la pantalla (f10); en f12 se transforma en cápsula |

Estados progresivos que debe permitir el sistema: `hollin` (0-1, manchas negras que crecen), `barba` (puntitos de
barba de días), `cansado`, y la **luz de casco** como haz que recorta la oscuridad (`luz_casco: true` + `oscuridad: 0-1`
en el decorado).

## Plano a plano

| # | Frase (resumen) | Plano / acción | Piezas |
|---|---|---|---|
| 1 | Topo: ¡El suelo se hunde! ¡Bit, agárrate! | **Fotograma 0:** en el estudio-mina el suelo se hunde como un ascensor con Bit encima; Bit queda abajo, en un pozo oscuro, iluminando hacia arriba con su linterna (su cara se ve desde abajo). Topo y Chispa, con cascos, se asoman al borde; cae polvo (`fx: polvo`). Tarjeta grande **«700 M BAJO TIERRA · ¿CUÁNTO AGUANTAS?»** visible en el fotograma 0 | estudio vestido (vigas, raíles, vagoneta), **`suelo_hundido` (nuevo)**, `prop: linterna`, `fx: polvo`, `dato` |
| 2 | Bit: Bip. Ya pasó. | Desde el fondo del pozo, Bit dice «Bip»; sello «¡YA PASÓ!»; el portal se abre en las paredes del pozo y Topo y Chispa caen dentro (`accion: cae`) | `sello`, `portal` |
| 3 | Chispa: ¿Quién se quedó abajo? | **Negro total**; se encienden los cascos uno a uno («clic, clic») y los haces descubren la galería. Cartela **«MINA SAN JOSÉ · CHILE · 2010»** + `mapa_pin` en Copiapó (Atacama) | **mundo `mina` (nuevo, con máscara de oscuridad)**, `luz_casco`, `mapa_pin` |
| 4 | Bit: 33 mineros. A unos 700 m | **Corte transversal animado** de la montaña (infografía): la superficie arriba, una rampa en zigzag hacia abajo y un pin «REFUGIO · ~700 M» al fondo; la cámara baja por el corte (`a: {}` dolly vertical). Contador «33» con cascos dibujados | **`corte_mina` (infografía nueva, reutilizable)**, `dato` «33» |
| 5 | Topo: Fácil: piden una pizza | Topo marca en un teléfono; la pantalla dice «SIN COBERTURA»; una pizza baja colgada de una cuerda… y se para a mitad de camino, muy arriba | **GAG PROPIO «pizza a 700 m»**, `prop: telefono`, `prop: pizza` |
| 6 | Bit: Error. Dos cucharadas de atún… cada dos días | **Tarjeta «ESPERA… LA NOTA LLEGÓ EL DÍA 17» (s ~8)**. Primer plano de una lata de atún bajo el haz del casco; una cuchara saca dos cucharadas (contador «×2») y un calendario pasa dos hojas | `rotulo` ESPERA, **`lata_atun` (nueva)**, `prop: cuchara`, calendario |
| 7 | Chispa: ¿Y arriba qué sabían? | **Pantalla partida:** arriba, desierto de día con familias y banderas esperando; abajo, la mina negra con las tres luces de los cascos | plano partido, mundo `desierto` (genérico) + `mina` |
| 8 | Bit: Nada. Perforaban buscándolos. 17 días sin noticias | Arriba, una **perforadora** gira; su broca baja por el corte transversal y pasa de largo varias veces (líneas punteadas que fallan). `cronometro` «DÍA 1 → 17». Abajo, Topo con barba de días mira hacia arriba | **`perforadora` + `sonda` (nuevas)**, `cronometro`, `corte_mina` |
| 9 | Topo: Esos ya no salen | Topo, sucio y cansado, se tumba en el suelo con los brazos cruzados (`pose: sienta`/`duerme`) | estados `hollin` 0,8 + `barba` |
| 10 | Bit: Error. La sonda número 8 subió con una nota en rojo | **¡CLONC!** La broca atraviesa el techo junto a Topo (`fx: impacto`, `polvo`) y le da un susto (`gag: erizada`). En el corte transversal, la línea punteada n.º 8 sí llega. Chispa ata un papel a la broca y la broca sube | `sonda`, `fx: impacto`, contador «8», `gag: erizada` |
| 11 | Chispa: «Estamos bien en el refugio, los 33» | Arriba, la broca sale con el papel; la cámara se acerca y se lee la nota **en letras rojas y mayúsculas** «ESTAMOS BIEN EN EL REFUGIO LOS 33», mientras brota confeti y un cuchicheo de multitud | **`nota_roja` (nueva)**, `fx: confeti` |
| 12 | Bit: Una cápsula de 53 cm de ancho: la Fénix | Bit entra en **modo Fénix**: se estira hasta ser una cápsula cilíndrica con franjas tricolor; al lado aparece una **regla** «53 CM» y una silueta de persona que encaja justo | **GAG PROPIO «Bit-Fénix»** (transformación), `pantalla: fenix`, infografía de escala |
| 13 | Topo: Yo ahí no quepo | Topo intenta meterse en la cápsula y se queda atascado por la barriga, con las piernas pataleando | **GAG PROPIO «Topo atascado»** (variante de `incrustado`, sin repetir 15-17), `interaccion: empujon` (Chispa le empuja) |
| 14 | Bit: Cabían justo. De uno en uno, 10-15 minutos | Corte transversal: la cápsula sube por el pozo (`accion: trepa` del cilindro); un `cronometro` marca «10-15 MIN» por viaje | `corte_mina`, `cronometro` |
| 15 | Bit: 69 días después, salieron los 33 | Arriba, de noche, con focos: los 33 cascos salen en fila (contador 1→33 rapidísimo) y se encienden 33 luces; `linea_tiempo` «5 AGO → 22 AGO → 13 OCT» | `linea_tiempo`, contador, `fx: brillos` |
| 16 | Chispa: ¿Y tú qué habrías escrito en esa nota? | **Portal de vuelta al estudio.** La luz vuelve de golpe y los tres se tapan los ojos, tiznados; el suelo se hunde otra vez bajo Topo (bucle con el fotograma 0) y Bit le tiende la mano (`interaccion: tira_mano`). Chispa sostiene una hoja en blanco y un lápiz rojo hacia la cámara. Cartel **«¿QUÉ HABRÍAS ESCRITO TÚ? ¡CUÉNTANOS ABAJO!»** | `portal`, `suelo_hundido`, `prop: lapiz`, rótulo CTA |

**Reacciones usadas (máx. 2 de cada una):** `erizada` ×1, atascado ×1, ojos tapados por la luz ×1. **Gags propios: 3**
(pizza a 700 m, Bit-Fénix, Topo atascado). Variedad: la oscuridad con haces de luz es un recurso nuevo en la serie.

**Piezas nuevas:** `suelo_hundido`, mundo `mina` (máscara de oscuridad + haces), `corte_mina` (infografía reutilizable
para pozos, cuevas y metros), `perforadora`, `sonda`, `lata_atun`, `nota_roja`, `pantalla: fenix`, decoración temática
del estudio (vigas, raíles, vagoneta). **Vestuario nuevo:** `casco_minero` + `luz_casco`, `mono_trabajo`, pañuelo;
estados `hollin`, `barba`, `cansado`. **Reutilizadas:** estudio, portal, sello, `mapa_pin`, `dato`, `cronometro`,
`linea_tiempo`, mundo `desierto`, `fx` polvo/impacto/confeti/brillos. **Sonido:** goteo y eco de cueva, «clic» de los
cascos, zumbido de perforadora, «clonc» de la broca, multitud que celebra (sintetizada); sin coste.
