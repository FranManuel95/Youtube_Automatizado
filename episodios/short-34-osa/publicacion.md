# Paquete de publicación · Short 34 «La MISMA osa lo atacó dos veces… ¡y no podía hacer ruido! 🐻😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

**Público desde el 29-dic-2026, 21:35 UTC (lo publicó el usuario; portada reaplicada y comentario suyo puesto): `rcHuqVw9lP0`** (https://studio.youtube.com/video/rcHuqVw9lP0/edit).

Archivo: `short34_final.mp4` (raíz del repo), 56,8 s.
- **Formato:** «historia primero», 40 planos dibujados por código en **corte limpio**, sin IA (`animacion/src/mascotas/osa_set.tsx` y `osa_planos*.tsx`).
- **Gancho:** en el fotograma 0 la osa está encima de él con la boca abierta; se oye «¡No hagas ruido!». En la frase 2, que pasó de verdad y quién es él, con el rótulo «HISTORIA REAL». El último plano son los segundos de antes (bucle).
- **Lo que prueba este vídeo:** el peligro inmóvil (él quieto, ella encima), como en el 25, el 26 y el 30, contado en orden y con una sola duda: ¿se irá?
- **Giros:** el espray no la frena (s 6) · la osa se va (s 13) · es la misma osa (s 23) · se le escapa un gemido (s 30) · para, pero no se va (s 39) · se va (s 46).
- **Mascotas:** un solo plano (1,6 s); sus tres frases van en off sobre él.
- **Voces:** 20 frases, unos 506 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Lo increíble | La MISMA osa lo atacó dos veces… ¡y no podía hacer ruido! 🐻😱 | 60 | Dice lo raro (la misma, dos veces) y deja la regla que da tensión |
| 2 | Giro | Se fue la osa… ¡y volvió a por él! No podía ni respirar 🐻🤫 | 58 | Cuenta la vuelta, no cómo acaba |
| 3 | Lo que está en juego | 30 segundos con una osa encima y sin poder hacer ruido 🤫🐻 | 57 | La escena más tensa, con su cifra |

**A/B recomendado:** 1 · 3.

## 2. Portada

`output/portadas/portada_34_osa_v1.jpg` (generador `portada.py`, plano `osa_portada`). Subir con
`--portada output/portadas/portada_34_osa_v1.jpg` y **reaplicarla al hacerlo público**.

- Texto: «¡VOLVIÓ!» y sello rojo «¡NO HAGAS RUIDO!». Debajo, la osa con la boca abierta encima de él.
- Zona segura (regla 11): texto grande en y 436 y sello centrado en 648.

## 3. Descripción

```
Historia real: una osa lo ataca, se va… y a los pocos minutos vuelve. La misma. Y esta vez, cada ruido lo empeora. 🐻🤫

Montana, Estados Unidos, 1 de octubre de 2016. Un hombre va solo por el monte y se cruza con una osa grizzly con dos crías. Le echa el espray para osos, pero ella atraviesa la nube. Él se tumba boca abajo, se tapa la nuca y aguanta los mordiscos hasta que la osa se marcha.

El coche está a casi cinco kilómetros. Baja deprisa… y la osa aparece otra vez, justo detrás. En el segundo ataque se le escapa un gemido, y ella muerde más. Así que se queda quieto y en silencio, con la osa de pie encima de él, unos treinta segundos.

Entonces se va. Él llega andando al coche y conduce solo hasta el hospital. El sheriff cree que la osa perdió el interés porque se hizo el muerto.

⚠️ Es lo que le pasó a él, no un consejo: no todos los osos ni todos los ataques son iguales. Si vas a tierra de osos, sigue las indicaciones oficiales de la zona.

¿Tú habrías aguantado sin hacer ni un ruido? 👇

📚 Fuentes principales
- Associated Press (2-oct-2016), con las palabras del sheriff
- CBS News, Good Morning America y Time: el relato de él
- The Spokesman-Review, Flathead Beacon y Mountain Journal
- Outdoor Life y GearJunkie

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #historia #osos #supervivencia #montana #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 2 («una osa con crías se le echa encima», segundo 4): el comprobador junta «crías» y «echa». Repetirla cuesta unos 45 créditos.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Antes de irse al hospital se grabó contándolo: «la vida es dura en tierra de osos» 🐻 Y luego condujo él solo 27 kilómetros. ¿Tú habrías aguantado sin hacer ni un ruido? 👇
  - Alternativa: Treinta segundos con una osa encima 🤫 ¿Cuánto aguantas tú sin moverte? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-34-osa --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-34-osa --stage audio --minutes <N> --notes "Escuché las 20 frases"
yt-auto publish review short-34-osa --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-34-osa --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
