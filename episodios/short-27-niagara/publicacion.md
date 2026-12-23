# Paquete de publicación · Short 27 «Cayó por el NIÁGARA con 7 años… ¿se salva? 🌊😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short27_final.mp4` (raíz del repo), 54,7 s. **En privado desde el 23-dic: `jOKih6tkgwQ`** (https://studio.youtube.com/video/jOKih6tkgwQ/edit).
- **Formato:** «historia primero», 33 planos dibujados por código en **corte limpio**, sin IA: el borde de la catarata siempre en
  corte (`animacion/src/mascotas/niagara_set.tsx`, `niagara_planos.tsx` y `niagara_abajo.tsx`).
- **Gancho:** en el fotograma 0 el río ya se lleva al niño con los pies por encima del vacío; la frase 1 dura 1,2 s; cambio de plano en
  el segundo 1,2 (su cara) y en el 2,2 (la catarata entera, «50 METROS»). El final vuelve al fotograma 0 (bucle).
- **Duda abierta:** si se salva no se sabe hasta el segundo 36; el segundo giro (quién llevaba el último chaleco) llega en el 47.
- **Voces:** 20 frases en el vídeo, ≈ 430 créditos (dos tomas no se usan).

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | Cayó por el NIÁGARA con 7 años… ¿se salva? 🌊😱 | 47 | La portada y el primer segundo dicen lo mismo |
| 2 | Paradoja | Tres en la barca y solo dos chalecos 🌊 | 39 | El dilema del segundo 14 |
| 3 | Humano | El último chaleco del Niágara… ¿para quién fue? 🦺 | 50 | El segundo giro, el del final |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_27_niagara_v1.jpg` (generador `portada.py`, plano `nia_portada`). Subir con
`--portada output/portadas/portada_27_niagara_v1.jpg` y **reaplicarla al hacerlo público**.

- La imagen del gancho: el niño del chaleco naranja, con los pies ya por encima del vacío.
- Texto: «50 METROS / Y SOLO 7 AÑOS» y sello rojo «¿SE SALVA?». Zona segura (regla 11): cifra en y 366, segunda línea en 522 y sello
  centrado en 702; sin avisos de `portada_kit`, comprobada a 108 px de ancho y con el recorte de la cuadrícula.

## 3. Descripción

```
Tenía 7 años, no sabía nadar y el río lo llevaba directo a las cataratas del Niágara. 🌊😱

9 de julio de 1960. Un amigo de la familia saca en barca al niño y a su hermana de 17 años. El motor choca con una roca y la corriente se los lleva. Son tres… y hay dos chalecos: uno lo lleva el niño y el último se lo pone la hermana.

La barca vuelca. A ella la agarran al borde de la catarata: se sujetó al pulgar de un desconocido. El niño cayó unos 50 metros. Un barco de turistas vio su chaleco naranja flotando y lo sacó con un flotador, a la tercera.

Es la primera persona que se sabe que sobrevivió a esa caída sin barril ni protección. Pasó tres días en el hospital con una conmoción leve. El hombre de la barca no sobrevivió.

¿Tú le habrías dado el último chaleco?

📚 Fuentes principales
- The Seattle Times (1998), entrevista: https://archive.seattletimes.com/archive/?date=19981126&slug=2785592
- AP (2010), 50 años después: https://www.deseret.com/2010/7/17/20128617/50-years-later-survivor-recalls-accidental-plunge-over-niagara-falls/
- al.com (2015), el protagonista lo cuenta: https://www.al.com/news/huntsville/2015/07/alabama_man_on_anniversary_of.html
- Niagara Parks, la altura: https://www.niagaraparks.com/visit-niagara-parks/nature-gardens/niagara-falls-geology/

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #niagara #supervivencia #cataratas #curiosidades #historiasreales #rescate
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 1 («¡Se va a caer!»): es un grito corto y es lo primero que se oye.
- [ ] Revisar que la apertura se entiende sin sonido (fotogramas 0-120).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Tres en la barca y dos chalecos… ¿Tú habrías dado el tuyo? 🦺👇
  - Alternativa: Cae por el Niágara, se bebe medio río… y pide agua 😂 ¿Qué habrías pedido tú? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-27-niagara --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-27-niagara --stage audio --minutes <N> --notes "Escuché las 20 frases"
yt-auto publish review short-27-niagara --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-27-niagara --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
