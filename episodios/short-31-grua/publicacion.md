# Paquete de publicación · Short 31 «¿Por qué no baja de la grúa? 67 metros… y todo arde 🔥😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short31_final.mp4` (raíz del repo). **Público desde el 26-dic, 22:23 UTC (lo publicó el usuario), con portada reaplicada y comentario del usuario:** `ZLRkKbn8I_U` (https://studio.youtube.com/video/ZLRkKbn8I_U/edit).
- **Formato:** «historia primero», 43 planos dibujados por código en **corte limpio**, sin IA: siempre la misma grúa sobre la fábrica en llamas
  (`animacion/src/mascotas/grua_set.tsx`, `grua_planos.tsx` y `grua_planos2.tsx`).
- **Gancho:** en el fotograma 0 él está asomado a la cabina, con todo ardiendo debajo, y se oye «¡¿Por qué no baja?!». El final vuelve ahí (bucle).
- **Contado con tensión** (`FLUJO.md` §2): la bomba («el fuego ya toca la base… si el acero cede, se cae con él») está dicha en el segundo 7, y no se para a explicar nada.
- **Giro final:** la pregunta del principio se contesta en la última frase: no bajó porque se quedó, por si la grúa hacía falta para apagar el fuego.
- **Mascotas:** un solo plano (1,8 s); el resto de sus frases van en off.
- **Voces:** 23 frases, 459 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | ¿Por qué no baja de la grúa? 67 metros… y todo arde 🔥😱 | 55 | La portada y el primer segundo dicen lo mismo |
| 2 | Paradoja | Llega el helicóptero… y se va. Él sigue en la grúa 🚁🔥 | 54 | El peor momento, en el segundo 19 |
| 3 | Revelación | Atrapado sobre el fuego… y pudo haberse ido antes 😱 | 51 | El giro del final, sin contarlo entero |

**A/B recomendado:** 1 · 2.

## 2. Portada

`output/portadas/portada_31_grua_v1.jpg` (generador `portada.py`, plano `gru_portada`). Subir con
`--portada output/portadas/portada_31_grua_v1.jpg` y **reaplicarla al hacerlo público**.

- Texto: «67 METROS / Y TODO ARDE» y sello rojo «¿POR QUÉ NO BAJA?». Zona segura (regla 11): cifra en y 392, segunda línea en 560 y sello
  centrado en 722; sin avisos de `portada_kit`. Mirada a tamaño de cuadrícula: se ven el texto entero, él y el fuego a los lados.

## 3. Descripción

```
Está a 67 metros de altura, en la cabina de una grúa. Debajo arde todo… y no baja. 🔥😱

Atlanta, 12 de abril de 1999. Una antigua fábrica en obras se incendia y las llamas le cortan la escalera al operador de la grúa. La cabina quema, sale, y empieza a arder. Corre a la otra punta y se tumba sobre los bloques de hormigón, mientras el fuego toca la base.

El primer helicóptero se tiene que ir: el calor quema a la piloto. Más de una hora después llega otro con un bombero colgado de un cable. Nunca había hecho un rescate así. Gira en el aire, choca con la grúa, se agarra y le pone el arnés. Salen volando los dos y los bajan en el cementerio de al lado. Vivos.

¿Y por qué no bajó antes? Tuvo tiempo. Se quedó por si hacía falta la grúa para apagar el fuego.

¿Tú habrías bajado? 👇

📚 Fuentes principales
- Fire Engineering (el jefe de bomberos y el propio rescatador)
- Firehouse Magazine
- Cranes Today, julio de 1999 (entrevista al operador)
- CNN, 13 de abril de 1999
- 11Alive (WXIA), 2019: el bombero lo cuenta 20 años después
- Congressional Record, 19 de abril de 1999

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #rescate #bomberos #historia #curiosidades #historiasreales #atlanta
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares las frases 3 («la base de la grúa»), 5 («Aguanta…», susurrada) y 18 («Pulgar arriba»), que son las que peor entendió el comprobador automático.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Le preguntaron si volvería a subirse a una grúa. Dijo que sí 😳 ¿Y tú, habrías bajado? 👇
  - Alternativa: Pudo irse a tiempo… y se quedó por si hacía falta 🔥 ¿Valiente o loco? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-31-grua --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-31-grua --stage audio --minutes <N> --notes "Escuché las 23 frases"
yt-auto publish review short-31-grua --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-31-grua --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
