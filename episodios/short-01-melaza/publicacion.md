# Short 01 · La ola de melaza: preparación de la publicación

Vídeo final: `short01_mapa_v8.mp4`
- 58,5 s, 1080×1920
- -15,0 LUFS, pico real -3,3 dBTP
- 24 cortes, voz 13/13 en Whisper

La sube el usuario. Claude no sube nada (regla 3 del CLAUDE.md).

## 1. Títulos (skill `title-ab-generator`)

Mercado: español (España + LATAM), historia/curiosidad. Longitud ideal: 50-65 caracteres.

| # | Estilo | Título | Car. | CTR est. | Riesgo clickbait |
|---|---|---|---|---|---|
| 1 | Open loop | Boston, 1919: la ola que mató a 21 personas no era de agua | 58 | alto | bajo (el vídeo lo resuelve en 3 s) |
| 2 | 3-Points | 21 muertos, casi 9 millones de litros y un tanque sin probar | 60 | medio-alto | bajo |
| 3 | Psicología de… | La psicología del atajo: el tanque que nadie quiso probar | 57 | medio | bajo-medio ("nadie quiso" dramatiza) |
| 4 | Psicología de… | La psicología de la excusa: culparon a una bomba y era el tanque | 64 | medio | bajo |
| 5 | Paradoja | Ahorrarse una prueba costó 21 vidas en Boston | 45 | alto | bajo |
| 6 | Paradoja | Lo pintaron de marrón para que no se viera la fuga | 50 | medio | medio (no dice de qué trata) |
| 7 | Revelación | En 1919 una ola de melaza arrasó Boston (y es real) | 51 | alto | bajo |
| 8 | Revelación | La ola más absurda de la historia mató a 21 personas | 52 | medio-alto | medio ("más absurda" es opinión) |
| 9 | Revelación | Una ola de melaza de varios metros arrasó Boston en 1919 | 56 | medio | nulo (título de búsqueda) |

**Ranking para la prueba A/B (Test & Compare en Studio):**
1. **#1**: repite el gancho del vídeo, así la promesa y los primeros 3 s coinciden.
2. **#7**: dice "melaza" en el título. Es más buscable y la rareza ya es el anzuelo.
3. **#5**: paradoja que coincide con la moraleja del final.

Si Studio no ofrece la prueba A/B para Shorts, publica con el **#1**.

Avisos:
- Ninguno roza las políticas de YPP.
- Cifras:
  - "casi 9 millones de litros": son 8,7 M; nunca poner "9 millones" a secas.
  - "21": muertos verificados.
  - "varios metros": las fuentes dan un rango de 4,5 a 12 m.

## 2. Portada (skill `thumbnail-checklist`, adaptada a Shorts)

En un Short la portada es un **fotograma del vídeo**. En la app de YouTube: *Portada → elegir fotograma*.

| Uso | Fotograma | Tiempo |
|---|---|---|
| **Portada elegida** | 120 | ≈ 4,0 s |
| Respaldo | 105 | ≈ 3,5 s |

- **Contenido de la portada elegida**: sello "BOSTON · 1919", "21 / MUERTOS" y ola de melaza sobre los tejados.
- **Archivo**: `short01_portada.jpg` (1080×1920, 0,38 MB), en el scratchpad de la sesión. Úsalo si la app te deja subir imagen.
- **Descartado**: el fotograma de "MELAZA". El subtítulo en ese instante dice "AGUA." y contradice la imagen.

| Criterio | Resultado | Nota |
|---|---|---|
| 4K | No aplica | Shorts usa el fotograma, 1080×1920 |
| Peso < 2 MB · JPG | ✔ | |
| Legible a 200×150 | ✔ | "21" a 330 px de cuerpo, con contorno |
| Cara | No aplica | Canal sin cara |
| Objeto único | ✔ | La ola |
| Texto ≤ 3 palabras | ✔ | "21 MUERTOS" + sello. No repite el título #1, lo complementa |
| Pattern interrupt | ✔ | Grabado sepia en un feed de Shorts saturados y fotográficos |
| Color disruptivo | ✔ | Ámbar oscuro sobre papel crema |
| Sin artefactos de IA | ✔ | Es SVG vectorial; no hay imagen generada por IA |

**Veredicto: APROBADA.**

## 3. Descripción (copiar y pegar)

```
En 1919, una ola de casi 9 millones de litros de melaza arrasó el North End de Boston y mató a 21 personas. El tanque se había construido deprisa y sin probarlo bien.

📚 Fuentes
• City of Boston: https://www.boston.gov/news/100-years-ago-today-molasses-crashes-through-bostons-north-end
• Massachusetts Secretary of State: https://www.sec.state.ma.us/divisions/state-house-tours/did-you-know/Molasses-Flood.htm
• History.com: https://www.history.com/news/the-great-molasses-flood-of-1919
• NPR (2019): https://www.npr.org/2019/01/15/685154620/a-deadly-tsunami-of-molasses-in-bostons-north-end
• Live Science (estudio de Harvard, 2016): https://www.livescience.com/56947-why-molasses-flood-1919-was-deadly.html

🎞 Créditos
• Fotos de 1919: Boston Public Library y archivo de 1919, dominio público (Wikimedia Commons).
• Mapa: © OpenStreetMap contributors (ODbL). Mapa de EE. UU.: U.S. Census Bureau (dominio público).
• Voz sintética: Chatterbox Multilingual (MIT), con una voz de referencia de Multilingual LibriSpeech (CC BY 4.0; grabación LibriVox de dominio público).
• Animación, música y efectos: originales del canal.

ℹ Transparencia: la narración es una voz generada por IA. El guion, la verificación de datos y el montaje tienen revisión humana. Las animaciones son ilustrativas: la mancha de melaza del mapa no reproduce el área exacta inundada.

#shorts #historia #boston #curiosidades #desastres
```

Comprobar antes de pegar:
- [ ] **Norma de Massachusetts**: abre en tu navegador la página de sec.state.ma.us y confirma que dice que, tras el desastre, se exigió que arquitectos e ingenieros firmaran o certificaran los cálculos.
  - Desde el contenedor no se puede leer, porque la web tiene un antibots.
  - Si no lo dice así, cambio la frase 11 a algo más prudente.
- [ ] Fotos 2 y 3: abre sus páginas de Commons y confirma "public domain".
  - File:Boston 1919 molasses disaster - el train structure.jpg
  - File:1919 MolassesFlood Boston.png

## 4. Contenido alterado o sintético (YouTube Studio)

Marcar **"Sí"** en *Contenido alterado o sintético*.

- La voz es sintética y está generada a partir de la voz de una persona real (un lector de LibriVox).
- La ayuda de YouTube pone como ejemplo de caso que requiere aviso "generar sintéticamente la voz de una persona para narrar un vídeo".
- Marcarlo no penaliza el alcance. No marcarlo sí puede traer sanciones.

## 5. Auditoría anti-AI-slop (skill `anti-ai-slop`)

| Pilar | Resultado |
|---|---|
| 1 · Localización y voz | ✔ Español natural, sin muletillas; 13 frases con tomas elegidas y variación de intensidad. ⏳ **Falta tu escucha final** (cadencia y acento). |
| 2 · Autoridad real | ✔ Todos los datos tienen fuente ("fact-check" en `guion.md`); 3 fotos reales de 1919; mapa real (OSM). Ángulo propio: causa → consecuencia → moraleja. ⏳ Norma de MA pendiente de confirmar (punto 3). |
| 3 · Refinamiento humano | ✔ El guion se ha reescrito 6 veces con tus correcciones: orden causal (v2), desenlace (v4), moraleja (v7). Sin frases de relleno típicas de LLM. Ritmo variado. Cambio visual fuerte cada ≤ 6 s (24 cortes en 58 s). |
| Seguridad | ✔ No hay personas reconocibles sintéticas ni deepfakes. Subtítulos propios, no automáticos. |

**Veredicto: APROBADO CON CONDICIONES. Riesgo de AI-slop bajo.** Las condiciones son:
1. tu escucha y revisión del MP4 final;
2. la verificación del punto 3;
3. el registro de revisión humana (punto 6).

## 6. Registro de revisión humana (regla 1 del CLAUDE.md)

Solo cuenta lo que haces tú; Claude no lo rellena. Comando:

```bash
yt-auto publish review short-01-melaza --stage editing --minutes <min> \
  --notes "Vi el MP4 v8 completo; aprobé el final con moraleja; ..."
yt-auto publish review short-01-melaza --stage script --minutes <min> \
  --notes "Pedí orden causal (v2), desenlace (v4) y cambio de final (v7)"
yt-auto publish review short-01-melaza --stage publishing --minutes <min> \
  --notes "Elegí título #.., portada fotograma 120, verifiqué fuentes MA y Commons"
```

El log se guarda en `output/_compliance/human_review.jsonl`, que es solo de añadir: nada se borra ni se reescribe.

## 7. Checklist final al subir

- [ ] Título elegido (o la prueba A/B con #1, #7 y #5)
- [ ] Portada: fotograma 120
- [ ] Descripción pegada, con las dos verificaciones del punto 3 hechas
- [ ] "Contenido alterado o sintético": Sí
- [ ] Público: "No es contenido para niños"
- [ ] Idioma del vídeo: español. Subtítulos: ya van integrados, no hace falta añadir pista
- [ ] Registro de revisión humana con los 3 comandos del punto 6
- [ ] A las 48-72 h: exportar la curva de retención (bloque H)
