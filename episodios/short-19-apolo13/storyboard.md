# Storyboard · Short 19 «Tenían que meter un CUADRADO en un círculo… o se quedaban sin aire»

Estructura fija (regla 10): **estudio vestido de cápsula → portal → historia (Apolo 13, abril de 1970: módulo lunar
Aquarius) → portal → estudio**. El gancho ocurre EN el estudio desde el fotograma 0 y se entiende sin sonido.
Duración objetivo 43-45 s. En cada frase se VE algo; nada de cabezas hablando.

## Vestuario y dirección de arte

### Paleta y luz del episodio
- **Estudio (fotograma 0):** el fondo de color de siempre, «vestido» de nave: paneles con remaches en las paredes, un
  ojo de buey con estrellas y una **baliza roja de alarma** que gira en una esquina. El estudio conserva su color,
  pero la luz roja intermitente lo barre cada segundo.
- **Módulo lunar (historia):** **oscuro y frío**. Azul acero `#1b2738` con paneles gris verdoso; la única luz viene de
  las lucecitas del panel, de la Tierra por la ventana y de una **alarma roja intermitente** (`#d8323c`, pulso ~1 Hz)
  que se vuelve más rápida cuando sube la barra de CO₂. Las mascotas echan **vaho** al hablar (frío).
- **Espacio exterior (frase 6):** negro con estrellas; destello naranja de la explosión, sin fuego tras ella (vacío).
- **Vuelta al estudio:** la alarma se apaga y entra luz cálida; las mascotas aún flotan un segundo antes de caer.

### Vestuario de cada mascota (nombres propuestos para el sistema de vestuario)
| Mascota | Vestuario | Cambios de estado |
|---|---|---|
| **Topo** | `cuerpo: traje_espacial` blanco + `cabeza: casco_espacial` con visera | f7 se quita el casco, aliviado → f8 se lo vuelve a poner a toda prisa; desde f9 `estado.vaho` (respira y empaña la visera); f11 sostiene una **lima** gigante |
| **Chispa** | `cuerpo: traje_espacial` + `casco_espacial` (visera levantada) | En las manos, desde f12: **rollo de cinta gris** y un **calcetín** (f13); `estado.vaho` con el frío |
| **Bit** | Hace de **ordenador de a bordo**: `pantalla: ordenador_abordo` (texto verde de terminal, estilo 1970) con la barra «CO₂» | La barra CO₂ sube de verde a rojo durante f1-f10 y baja a verde en f14; en f4 muestra la transcripción «WE'VE HAD A PROBLEM»; en f8 un `cronometro` de horas |

Estados que debe permitir el sistema: `vaho` (nubecitas al hablar), `visera_empañada`, `ingravidez` (flotar: todos
flotan dentro del módulo; usar `accion: vuela` lenta o un modo `flotar` si el otro agente lo crea).

## Plano a plano

| # | Frase (resumen) | Plano / acción | Piezas |
|---|---|---|---|
| 1 | Chispa: ¡Bit, si esa pieza cuadrada no entra…, nos quedamos sin aire! | **Fotograma 0:** en el estudio-nave, Bit empuja con todas sus fuerzas una **pieza cuadrada** contra un **agujero redondo** de la pared (no entra); la baliza roja gira; en la pantalla de Bit una barra **«CO₂»** sube. Chispa, con casco, le hace aire con las manos. Tarjeta grande **«¿UN CUADRADO EN UN CÍRCULO?»** visible en el fotograma 0 | estudio vestido (paneles, ojo de buey, baliza), **`filtro_cuadrado` + `toma_redonda` (nuevos)**, barra CO₂ (`barras` animada), `dato` |
| 2 | Bit: Bip. Ya pasó. | Bit deja de empujar, gira la cabeza a cámara; sello «¡YA PASÓ!»; el portal se abre en el ojo de buey y los aspira hacia el espacio | `sello`, `portal` |
| 3 | Topo: Me lo sé: Houston, tenemos un problema | Llegan flotando al módulo lunar oscuro (`transicion: zoom`). Cartela **«APOLO 13 · ABRIL 1970»**. Topo flota boca abajo, con pose de actor de cine, y suelta la frase con un foco teatral | **mundo `modulo_lunar` (nuevo, interior)**, cartela, pose `explica` |
| 4 | Bit: Error. Dijeron: hemos tenido un problema | La pantalla de Bit muestra la transcripción **«WE'VE HAD A PROBLEM»**; una claqueta de cine pasa por delante con «WE HAVE» tachado | **GAG PROPIO «claqueta corregida»** (pieza `claqueta`, nueva), `pantalla: ordenador_abordo` |
| 5 | Chispa: ¿Qué problema? | **Tarjeta «ESPERA… NO TENÍAN PIEZA DE RECAMBIO» (s ~8)**. Chispa pega la visera al ojo de buey | `rotulo` ESPERA, plano por encima del hombro |
| 6 | Bit: Explotó un tanque de oxígeno. Se refugiaron en el módulo lunar | **Corte exterior:** la nave Apolo (módulo de mando + servicio con el LM acoplado) en el espacio; un panel salta con un destello y escapa una nube de gas; flecha animada «→ MÓDULO LUNAR = BOTE SALVAVIDAS» con un salvavidas dibujado alrededor del LM | **`nave_apolo` (nueva: CSM + LM acoplados)**, `fx: explosion` breve, `flecha`, **GAG PROPIO «salvavidas espacial»** |
| 7 | Topo: Uf. Pues a salvo | Topo se quita el casco y respira hondo con los ojos cerrados (pose `duerme` relajada)… | `gag` de alivio, casco en la mano |
| 8 | Bit: Error. Filtros para 2 personas, 30 h. Eran 3. Necesitaban 4 días | …y la alarma roja se acelera. **Infografía `comparativa`**: a la izquierda «2 👤 · 30 H» (filtro), a la derecha «3 👤 · 4 DÍAS» (necesidad); la barra de la derecha no cabe en el panel y lo rompe. Topo se pone el casco de golpe (al revés) | `comparativa`, `cronometro`, alarma acelerada |
| 9 | Chispa: ¿Y los filtros de la nave grande? | Chispa flota hacia una escotilla y vuelve con un **filtro cuadrado** en brazos, como un trofeo | `carga(objeto)`, `accion: vuela` lenta (flotar) |
| 10 | Bit: Cuadrados. Y el hueco del módulo, redondo | **Primerísimo plano**: el filtro cuadrado frente a la toma redonda; animación esquemática con contorno blanco: cuadrado ≠ círculo, con un «✗» rojo | `filtro_cuadrado`, `toma_redonda`, infografía de formas |
| 11 | Topo: Se lima la esquina y listo | Topo saca una lima gigante y lima la esquina con chispas (`fx: chispas`); la lima se dobla como un fideo | **GAG PROPIO «la lima de goma»**, `fx: chispas` |
| 12 | Bit: Error. Desde Houston inventaron un adaptador con cinta, bolsas, cartón y manguera | **Montaje tipo receta** (plano cenital sobre una mesa flotante): aparecen uno a uno los ingredientes con su icono y etiqueta (CINTA · BOLSAS · CARTÓN · MANGUERA) y se ensamblan solos en el adaptador («buzón») | **`adaptador_co2` (nuevo, por fases de montaje)**, infografía tipo receta |
| 13 | Chispa: ¡Y para tapar un agujero propusieron un trozo de calcetín! | Chispa saca un calcetín de su bota y lo agita; Topo se tapa la nariz (`gag: vapor` verde del calcetín) | `prop: calcetin` (nuevo, pequeño), `gag: vapor` |
| 14 | Bit: Usaron una toalla. Funcionó. Volvieron los tres | La barra CO₂ baja de rojo a verde; la alarma se apaga; plano de la cápsula bajo **tres paracaídas** cayendo al mar con un chapoteo (`fx: salpicadura`) | barra CO₂ a verde, **`capsula_paracaidas` (nueva)**, `fx: salpicadura` |
| 15 | Topo: Apuntado: cinta siempre en el bolsillo | **Portal de vuelta al estudio.** La baliza se apaga. Topo se mete en el bolsillo un rollo de cinta… y la pieza cuadrada del fotograma 0 se le cae en la cabeza (bucle); Bit la encaja en el agujero redondo con el adaptador de cinta. Rótulo **«¿La próxima? Síguenos»** | `portal`, `filtro_cuadrado`, `adaptador_co2`, rótulo CTA |

**Reacciones usadas (máx. 2 de cada una):** `vapor` ×1, alivio ×1; sin `mareo`, `tortita` ni `carbonizado`.
**Gags propios: 4** (claqueta corregida, salvavidas espacial, lima de goma, calcetín). Locomoción: flotar en ingravidez
(nueva respecto a 15-17).

**Piezas nuevas:** `filtro_cuadrado`, `toma_redonda`, mundo `modulo_lunar`, `nave_apolo`, `claqueta`, `adaptador_co2`,
`calcetin`, `capsula_paracaidas`, decoración temática del estudio (paneles, baliza). **Vestuario nuevo:**
`traje_espacial`, `casco_espacial`, `pantalla: ordenador_abordo`; estados `vaho`, `visera_empañada`, `ingravidez`.
**Reutilizadas:** estudio, portal, sello, `comparativa`, `cronometro`, `barras`, `flecha`, `fx` chispas/explosion/
salpicadura, el `espacio` genérico para el exterior. **Sonido:** zumbido de ventiladores, pitido de alarma que acelera,
«clonc» metálico, cinta adhesiva que se despega, chapoteo final; sin coste.
