# Paquete de publicación · Short 37 «Quisieron comprar TODA la lotería… y no les dio tiempo 🎟️😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

**Subido en PRIVADO el 2-ene-2027, 11:06 UTC, con el OK del usuario: `ns--ptO3vLw`** (https://studio.youtube.com/video/ns--ptO3vLw/edit), con el título 1 y la portada v1.

Archivo: `short37_final.mp4` (raíz del repo), 56,9 s.
- **Formato:** curiosidad en «historia primero», 34 planos dibujados por código en **corte limpio**, sin IA (`animacion/src/mascotas/loteria_set.tsx` y `loteria_planos*.tsx`).
- **Gancho:** en el fotograma 0, una ola de boletos se curva sobre la caja de un supermercado y alguien de morado, con una maleta de billetes, grita «¡Los quiero todos!». En la frase 2, que pasó de verdad, con el rótulo «HISTORIA REAL · Virginia, EE. UU., 1992». El último plano es el mismo encuadre: vuelve a entrar y se levanta la ola (bucle).
- **Lo que prueba este vídeo:** la primera curiosidad pura en corte limpio, con una pregunta que todo el mundo se ha hecho. No cuenta para la serie de seis «parecía una locura».
- **Giros:** si falta uno, lo pierden casi todo (s 15) · las máquinas no dan abasto (s 27) · se acaba el tiempo y falta más de un millón (s 31) · sale el número y lo tienen (s 35) · «todavía no» (s 38) · les pagan (s 46) · 400 dólares al año cada uno (s 50).
- **Mascotas:** un solo plano (1,7 s); sus otras cuatro frases van en off.
- **Voces:** 18 frases, 1.013 créditos (ElevenLabs cobra ahora 1 crédito por carácter, el doble que en diciembre).

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | El intento | Quisieron comprar TODA la lotería… y no les dio tiempo 🎟️😱 | 58 | Dice la locura y el problema, no el final |
| 2 | La pregunta | ¿Y si compras TODOS los números de la lotería? 🎟️🤯 | 50 | La duda que ya tiene quien mira |
| 3 | La bomba | Les faltaba UN MILLÓN de boletos… ¿y si sale uno? 🎟️😱 | 54 | El momento de más tensión |

**A/B recomendado:** 1 · 2.

## 2. Portada

`output/portadas/portada_37_loteria_v1.png` (generador `portada.py`, plano `lo_portada`). Subir con
`--portada output/portadas/portada_37_loteria_v1.png` y **reaplicarla al hacerlo público**.

- Texto: «7 MILLONES» y sello rojo «¿Y SI FALTA UNO?». Debajo, la caja, la maleta y la ola de boletos.
- Zona segura (regla 11): texto grande en y 436 y sello centrado en 640.

## 3. Descripción

```
Historia real: un grupo intentó comprar TODOS los números de la lotería. Más de siete millones, a dólar cada uno, en tres días. 🎟️😱

Virginia, Estados Unidos, febrero de 1992. El premio es de 27 millones, mucho más de lo que cuesta comprar todas las combinaciones. Parece que no pueden perder… si los tienen todos.

Reparten los números en decenas de supermercados, pero cada máquina saca unos 45.000 boletos al día. El sábado se acaba el tiempo y les falta más de un millón. Sale la combinación 8, 11, 13, 15, 19 y 20. Y la tienen.

La lotería tarda más de tres semanas en decidir si ese boleto vale, y al final paga. Eran unos 2.500 inversores: a cada uno le tocaron unos 400 dólares al año, durante veinte años. A raíz de aquello se puso un límite a lo que puede vender cada tienda.

¿Trampa o genialidad? 👇

📚 Fuentes principales
- The Roanoke Times, febrero y marzo de 1992
- The Virginian-Pilot (1997)
- NPR (2018)

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales. El número exacto de combinaciones (7.059.052) sale de elegir 6 números entre 44. Las tiendas del mapa son orientativas.
Esto es una curiosidad histórica, no un consejo: jugar a la lotería casi siempre es perder dinero.

#yapaso #historia #loteria #curiosidades #dinero #sabiasque #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 13 (segundo 36): **¿Topo dice «¡Son ricos!» o «¡Son ricas!»?** El comprobador oye «ricas». Repetirla cuesta unos 21 créditos.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Compraron millones de números para no poder perder… y casi pierden 🎟️ ¿Trampa o genialidad? 👇
  - Alternativa: Si tuvieras siete millones, ¿comprarías TODOS los números? 🎟️ Sí o no 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-37-loteria-entera --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-37-loteria-entera --stage audio --minutes <N> --notes "Escuché las 18 frases"
yt-auto publish review short-37-loteria-entera --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-37-loteria-entera --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
