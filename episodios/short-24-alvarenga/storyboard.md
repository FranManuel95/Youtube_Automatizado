# Storyboard · Short 24 «El náufrago que cruzó el Pacífico» (historia primero)

El guion plano a plano está en `guion.md`, columna «Qué se ve». Aquí van la dirección de arte y las piezas que hay que
dibujar. Todo se hace en SVG y Remotion por código, **sin IA**.

## Dirección de arte
- **Tono serio.** Muere una persona. No hay chistes ni muecas cómicas; el estado de las mascotas es `cansado`/`mojado`, nunca
  `risa`. La música se calla en la frase 9.
- **Atolón de Ebon (F0, 13, 14 y 18):** luz de mediodía tropical, cielo turquesa claro, arena casi blanca y laguna verde
  agua. Hay palmeras inclinadas, y la barca rota y varada, con el casco descolorido, lapas y algas. Es el único sitio
  luminoso del vídeo: todo el viaje es gris y azul oscuro.
- **Costa de México (3):** amanecer naranja, muelle de madera y lanchas de fibra con motor fuera borda.
- **Mar abierto (4, 5, 9 y 11):** azul petróleo `#123047` y olas en tres capas (parallax). Hay tormenta con lluvia
  diagonal y un relámpago blanco, noche con estrellas y luna, y días de sol que blanquean.
- **Mapa del Pacífico (6, 12 y 13):** papel azul con las costas en crema, y la línea de deriva roja discontinua que va avanzando.
  Lleva un contador de km y las etiquetas MÉXICO · ISLAS MARSHALL · HAWÁI.
- **Personas reales = siluetas sin rasgos.** Alvarenga es más alto, con el pelo y la barba que crecen a lo largo del vídeo.
  Ezequiel es más bajo. Los vecinos y la familia son siluetas oscuras.
- **Mascotas:** chubasquero amarillo (`chubasquero`) y estado `mojado`, solo en primeros planos de pregunta (2, 7, 10 y 15).
  Bit narra con la voz en off. Sin gags.
- **Cifras con golpe:** «MÁS DE 1 AÑO» · 2 → 1 silueta · 10.000 km · «30 ENE 2014» · 16 líneas de corriente.

## Piezas nuevas (`animacion/src/mascotas/alvarenga.tsx`)
| Pieza | Uso | Notas |
|---|---|---|
| `atolon` | F0, 13, 14 y 18 | playa, palmeras, laguna y olas suaves; capas de profundidad |
| `barca` | todas las de mar y el F0 | lancha de fibra con motor fuera borda; `varada` (inclinada en la arena, con lapas), `humo` (motor parado), `figuras` 2 → 1, `deriva` (balanceo) |
| `naufrago` | F0, 14 y 17-18 | silueta con el pelo largo y la barba; `anda` (tambaleo), `sujetado` (dos vecinos lo sostienen) |
| `mar_abierto` | 4, 5, 9 y 11 | olas en 3 capas, `tormenta` (lluvia + relámpago), `noche` (estrellas, luna), `dias` (sol que pasa) |
| `mapa_pacifico` | 6, 12, 13 y 16 | costas simplificadas (México, Centroamérica, Hawái, Marshall), línea de deriva `t` 0-1, contador km, `zoom_marshall` |
| `comida` | 8 | pez, ave y tortuga que aparecen uno a uno; gotas de lluvia en un cubo |
| `calendario` | 11 | hojas que se arrancan y vuelan (meses de 2013) |
| `simulacion` | 16 | 16 líneas de corriente que nacen en México y convergen cerca de las Marshall, tic verde y sello «¿VERDAD?» |
| `regreso` | 17 y 18 | avión pequeño, familia en silueta y abrazo |

Reutilizables del motor: `Cartela` (COSTA DE MÉXICO · 2012, ISLAS MARSHALL · 30 ENE 2014), `MarcaLuz` (relámpago), las
tomas de `camara_cine` y la atmósfera (lluvia, sal).

## Ritmo y gancho
- **F0-3 s:** la barca varada en el atolón y el hombre que baja tambaleándose (gran general). Antes de 1,5 s corta a un detalle
  del casco con lapas, y hacia los 2,8 s, al primer plano de Chispa.
- **Un cambio fuerte cada ≤ 4 s:** se alternan mar, mapa e inserto de forma que cada frase de Bit tenga su propio decorado.
- **Tamaños de plano:** gran general (atolón, mar), general (barca), medio (siluetas), primer (mascotas), detalle (lapas,
  comida, contador). Así se cumplen los ≥ 4 tamaños y ≥ 1 detalle de `auditar_cine.py`.
- **Bucle:** la frase 18 termina en el mismo encuadre que el F0 (la barca varada al sol). Cuando el Short vuelve a empezar,
  el F0 enlaza sin costura.

## Sonido (sintetizado)
- Ambiente: olas y viento en el mar, tormenta con lluvia y trueno, noche con el mar en calma, playa con olas suaves y
  gaviotas.
- SFX: motor que tose y se para (5), relámpago (5), página de calendario (11), pitido del contador (12), «tic» de la
  simulación (16), avión (17).
- Música: pad grave y lento que se calla en la frase 9 y vuelve, más cálido, en la 17.
