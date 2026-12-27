# Paquete de publicación · Short 32 «Cosieron un globo en casa… y se quedó sin gas en el aire 🎈😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short32_final.mp4` (raíz del repo), 75,7 s. **Público desde el 27-dic, 21:16 UTC: `pp1fJ7CA_ns`** (lo publicó el usuario; portada reaplicada, comentario suyo puesto; subido marcado como sintético).
- **Formato:** «historia primero», 52 planos dibujados por código en **corte limpio**, sin IA (`animacion/src/mascotas/globo_set.tsx`, `globo_planos.tsx`, `globo_planos2.tsx` y `globo_planos3.tsx`).
- **Encargo:** «un vídeo que te cuente más la historia, con giros y suspense». Va así: la caída → cómo han llegado ahí → otra vez la caída → final. Es la primera prueba de historia más larga.
- **Gancho:** en el fotograma 0 ocho personas caen de noche en un globo sin llama y se oye «¡Nos caemos!». El final vuelve ahí (bucle).
- **La pregunta que aguanta todo el vídeo:** ¿de qué lado de la frontera caen? Se plantea en el segundo 5 y no se contesta hasta el 70.
- **Mascotas:** un solo plano (1,5 s); el resto de sus frases van en off.
- **Voces:** 27 frases, 658 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | Cosieron un globo en casa… y se quedó sin gas en el aire 🎈😱 | 60 | La portada y el primer segundo dicen lo mismo |
| 2 | Pregunta abierta | Ocho personas, un globo y sin gas: ¿de qué lado caen? 🎈 | 56 | Es la pregunta que aguanta todo el vídeo |
| 3 | Paradoja | Si caen a este lado, van a la cárcel. Y no ven nada 😳 | 54 | Lo que está en juego, sin contar el final |

**A/B recomendado:** 1 · 2.

## 2. Portada

`output/portadas/portada_32_globo_v1.jpg` (generador `portada.py`, plano `glo_portada`). Subir con
`--portada output/portadas/portada_32_globo_v1.jpg` y **reaplicarla al hacerlo público**.

- Texto: «SIN GAS» y sello rojo «¿DE QUÉ LADO CAEN?»; abajo, el suelo partido en dos, ESTE en rojo y OESTE en verde. Zona segura (regla 11): cifra en y 424 y sello
  centrado en 628; «ESTE» y «OESTE» acaban en 1.610 (la cuadrícula corta en 1.680). Mirada a tamaño de cuadrícula: se lee entera y se ven las ocho caras.

## 3. Descripción

```
Caen de noche, en un globo cosido en casa y sin gas. Y no saben de qué lado de la frontera van a caer. 🎈😱

Alemania Oriental, 1979. Huir era delito. Una familia ya lo había intentado en globo y se quedó a 200 metros. Volvieron a casa sin que los vieran, pero el globo se quedó allí… y sus cosas salieron en el periódico.

Compraron tela poco a poco, lejos de casa, y cosieron otro mucho más grande. La madrugada del 16 de septiembre subieron ocho personas, con niños de 2, 5, 11 y 15 años. Una cuerda no se soltó, la tela se prendió, lo apagaron y llegaron a unos 2.000 metros. Hasta que se acabó el gas.

Cayeron en un bosque, a oscuras. Los dos padres echaron a andar y se encontraron con dos policías. Solo preguntaron una cosa: «¿Estamos en el Oeste?».

¿Tú te habrías subido? 👇

📚 Fuentes principales
- Haus der Bayerischen Geschichte: entrevistas a Peter Strelzyk, Doris Strelzyk y Günter Wetzel
- ballonflucht.de, la web del propio Günter Wetzel
- Museum Bayern
- Bundesarchiv
- chronik-der-mauer.de (la ley sobre las huidas)

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #historia #globo #alemania #murodeberlin #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 20 («Vivos. Los ocho.», segundo 54) y la 9 («O huye ya…», segundo 21), muy susurradas. En la mezcla final el comprobador entiende la 20 y duda con la 9. Repetir una cuesta unos 15 créditos.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [x] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Ocho personas en una plataforma de 1,40 × 1,40 metros, sin paredes 😳 ¿Tú te habrías subido? 👇
  - Alternativa: «¿Estamos en el Oeste?» 🎈 La mejor pregunta de sus vidas. ¿Qué habrías hecho al ver los faros? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-32-globo --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-32-globo --stage audio --minutes <N> --notes "Escuché las 27 frases"
yt-auto publish review short-32-globo --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-32-globo --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
