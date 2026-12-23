# Paquete de publicación · Short 26 «80 minutos BAJO EL HIELO… ¿sigue viva? 🧊😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short26_final.mp4` (raíz del repo), 51,6 s. **Público desde el 23-dic: `NWTf-3AiQMg`**, portada reaplicada (https://studio.youtube.com/video/NWTf-3AiQMg/edit).
- **Formato:** «historia primero», 30 planos dibujados por código en **corte limpio**, sin IA: el arroyo siempre en corte
  (`animacion/src/mascotas/hielo_set.tsx` y `hielo_planos.tsx`) y el hospital (`hielo_hospital.tsx`).
- **Gancho:** en el fotograma 0 ella está viva bajo la losa y dos amigos tiran de sus esquís; la frase 1 dura 1,5 s; cambio de
  plano en el segundo 1,5 (su cara) y en el 2,5 («80 MINUTOS BAJO EL HIELO»). El final vuelve al fotograma 0 (bucle).
- **Voces:** 19 frases, 391 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | 80 minutos BAJO EL HIELO… ¿sigue viva? 🧊😱 | 43 | La portada y el primer segundo dicen lo mismo |
| 2 | Paradoja | El frío que la mataba le salvó la vida 🧊 | 40 | El giro del segundo 38 |
| 3 | Humano | La sujetó por los esquís… y acabó de médico en su hospital 🏥 | 60 | El segundo giro, el del final |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_26_hielo_v1.jpg` (generador `portada.py`, plano `hielo_portada`). Subir con
`--portada output/portadas/portada_26_hielo_v1.jpg` y **reaplicarla al hacerlo público**.

- La imagen del gancho: arriba los dos que tiran, abajo ella con la cara en la bolsa de aire.
- Texto: «80 MINUTOS / BAJO EL HIELO» y sello rojo «¿SIGUE VIVA?». Zona segura (regla 11): cifra en y 336, segunda línea en
  494 y sello centrado en 676; sin avisos de `portada_kit`, comprobada a 108 px de ancho y con el recorte de la cuadrícula.

## 3. Descripción

```
Cayó de cabeza en un arroyo helado y quedó atrapada bajo 20 centímetros de hielo. Sus amigos la agarraban por los esquís. 🧊😱

Narvik (Noruega), 20 de mayo de 1999. Encontró una bolsa de aire y aguantó unos 40 minutos despierta. Después se le paró el corazón. A los 80 minutos por fin abrieron otro hueco en el hielo y la sacaron: sin pulso y a 13,7 °C.

En el hospital de Tromsø no la dieron por muerta. Le sacaron la sangre, la calentaron en una máquina y se la devolvieron… y el corazón volvió a latir. El frío había protegido su cerebro.

La recuperación fue larga (pasó meses sin poder moverse), pero volvió a trabajar. Hoy es médica en ese mismo hospital. Y uno de los amigos que la sujetaban, también.

Antes de ella, allí nadie había sobrevivido a algo así. Hasta 2013 lo consiguieron ocho personas más.

¿Cuánto habrías aguantado tú tirando de esos esquís?

📚 Fuentes principales
- The Lancet (2000), el caso: https://pubmed.ncbi.nlm.nih.gov/10665559/
- Resuscitation (2014), los pacientes del hospital: https://pubmed.ncbi.nlm.nih.gov/24882104/
- Universidad de Tromsø: https://en.uit.no/nyheter/artikkel?p_document_id=407861

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales. Esto no es consejo médico.

#yapaso #supervivencia #hielo #noruega #medicina #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 13 (segundo 29, «nadie está muerto… hasta que está caliente y muerto»): es la más larga.
- [ ] Revisar que la apertura se entiende sin sonido (fotogramas 0-120).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** 80 minutos tirando de unos esquís sin poder sacarla… ¿Cuánto habrías aguantado tú? 🎿👇
  - Alternativa: Sin pulso y a 13,7 grados… ¿Tú la habrías dado por muerta? 🧊👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-26-bajo-el-hielo --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-26-bajo-el-hielo --stage audio --minutes <N> --notes "Escuché las 19 frases"
yt-auto publish review short-26-bajo-el-hielo --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-26-bajo-el-hielo --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
