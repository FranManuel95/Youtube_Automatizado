> **PÚBLICO desde el 19-dic (lo publicó el usuario); portada v3 reaplicada tras publicar.** Subido en privado el 19-dic: `LGYbzPk08ZQ` (47,3 s) con la portada `portada_17_edificio_v3.png` («600 PERSONAS
> DENTRO» + flecha de giro + «¿Y LO MOVIERON?») y el título 1. Contenido sintético marcado. Falta tu revisión en Studio
> antes de hacerlo público; el comentario lo pegas y lo fijas tú cuando esté público (la API solo comenta en vídeos públicos
> y el token actual no tiene `force-ssl`).

# Paquete de publicación · Short 17 «Movieron un edificio de 11.000 toneladas… con 600 personas DENTRO 🏢»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short17_final.mp4` (raíz del repo). **v5 · «historia primero» (19-dic, decisión del usuario):** guion
y voces nuevas (15 frases, 421 + 83 créditos). Sin estudio, sin portales, sin gags ni vestuario:
- la frase 1 dice la hazaña entera: «Movieron un edificio de once mil toneladas… con unas seiscientas personas dentro»;
- el vídeo cuenta el proceso entero: por qué no podían derribarlo, la idea de moverlo, rodillos y gatos, el recorrido
  (16 m al sur, giro de 90°, 30 m al oeste), cómo seguía funcionando por dentro, la pasarela y el mes que duró;
- final con el éxito: «¿Y funcionó?» → la sede nueva se levanta en el hueco → «Todo… para no cortar ni una llamada»;
- Bit narra; Chispa hace las preguntas del espectador y Topo una sola, en serio;
- el último plano repite el fotograma 0 y la última frase enlaza con la primera (bucle). Sin CTA. Etalonaje de época.
Auditoría: 47,3 s, −14,3 LUFS, pico −3,4 dBTP, 25 cortes, cine APTA; un AVISO: 4,3 s sin corte fuerte en la vista desde arriba (23-27 s), que es animación continua. **Sin subir.**

**Qué medir tras publicarlo:** la retención entre los segundos 4 y 9. En emús, melaza y volcán (con portal) se pierden
ahí 33-46 puntos, casi tanto como en todo el resto del vídeo.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Títulos de afirmación con giro y cifra (19-dic, sin «¿Y si…? Ya pasó»: el nombre
de la serie sigue dentro del vídeo con «Bip. Ya pasó.»). Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | CTR estimado | Riesgo clickbait | Por qué |
|---|---|---|---|---|---|---|
| 1 | Cifra + paradoja | Movieron un edificio de 11.000 toneladas… con 600 personas DENTRO 🏢 | 67 | alto | bajo | dos cifras del vídeo; «unas 600» en el guion (ArchDaily y otras) |
| 2 | Paradoja (acción) | Giraron un edificio 90°… y la gente siguió TRABAJANDO dentro 🏢 | 62 | alto | bajo | la imagen más rara del vídeo (Indiana Historical Society) |
| 3 | Paradoja (tiempo) | Movieron un edificio durante un MES… y nunca cerró 🏢 | 52 | medio | bajo | «sin suspender operaciones» (ArchDaily); «un mes» redondea 29-34 días |

**A/B recomendado**: 1 · 2.

## 2. Portada

Hecha **desde cero** (como la del 18 y la del 21; `portada.py` + recorte `output/portadas/recortes/topo_17.png`):
el edificio de 8 pisos con la gente en las ventanas, rodando sobre rodillos con estela y polvo; Topo con casco de
obrero mirándolo; cifra gigante arriba y sello «¿Y LO MOVIERON?». Dos variantes para elegir:

- **v1** `output/portadas/portada_17_edificio_v1.png`: «600 · PERSONAS DENTRO» (recomendada: es lo increíble y
  encaja con el título 1).
- **v2** `output/portadas/portada_17_edificio_v2.png`: «11.000 · TONELADAS» (encaja con el título 2 si se prueba
  el del giro).
- **v3 (la subida, 19-dic)** `output/portadas/portada_17_edificio_v3.png`: la v1 con una flecha de giro gigante que rodea
  el edificio, para que a tamaño móvil se lea que se mueve (`portada.py … --flecha`).

La portada antigua (`portada_17_edificio.png`, un fotograma con subtítulos quemados) queda descartada.

## 3. Descripción

```
Movieron un edificio de 11.000 toneladas… con unas 600 personas trabajando dentro. 🏢

Indianápolis, 1930. La compañía telefónica quería una sede más grande en el mismo solar, pero dentro estaba la
central de teléfonos y el servicio no podía cortarse. Los arquitectos propusieron moverlo: lo subieron a rodillos
y lo empujaron con gatos, poco a poco. Unos 16 metros al sur, un giro de 90° y unos 30 metros al oeste, en cerca de
un mes. Agua, luz, gas y teléfono siguieron conectados con tramos flexibles, la gente entraba por una pasarela que
avanzaba con el edificio y la central no se cortó. En el hueco levantaron la sede nueva, terminada en 1932.
Décadas después, el edificio viejo se derribó igualmente.

📚 Fuentes
- Indiana Historical Society, «Instead of moving mountains, they moved a building».
- Indiana State Library, colección fotográfica Bass Photo Co.
- Telephone Museum, «On This Day… October 14th 1930».
- ArchDaily, «The Building That Moved».
- Wikipedia, «AT&T Building (Indianapolis)» (sede nueva y demolición posterior).

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #historia #ingenieria #curiosidades
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes del guion (`guion.md`, tabla de verificación).
- [ ] Escuchar con auriculares «Indianápolis», «seiscientas» y «pasarela».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: pegar el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** ¿Tú habrías seguido trabajando dentro mientras movían el edificio… o te habrías ido a casa? 👇
  - Alternativa: ¿Qué edificio de tu ciudad te gustaría ver moverse así? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-17-edificio-movil --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-17-edificio-movil --stage audio --minutes <N> --notes "Escuché las 12 frases"
yt-auto publish review short-17-edificio-movil --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-17-edificio-movil --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
