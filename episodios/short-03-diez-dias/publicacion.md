# Paquete de publicación · Short 03 «diez días» (ES) y «ten days» (EN)

> Borrador preparado por el agente. **Nada se publica sin tu revisión**: tú subes el vídeo, eliges título y portada,
> marcas la casilla de contenido sintético y registras tu revisión (sección 5).

Archivos: `short03_diez_dias_v3.mp4` (ES) · `short03_ten_days_en.mp4` (EN) · portadas `portada_es.jpg` / `portada_en.jpg`
(fotograma del gancho, en la carpeta raíz del repo, fuera de git).

## 1. Títulos para el A/B de YouTube Studio (skill `title-ab-generator`)

En Shorts el título pesa menos que el gancho, pero aparece en búsqueda, en sugeridos y en el canal. Formato
de la serie: «¿Qué pasaría si…? Ya pasó».

### Español

| # | Estilo | Título | Car. | CTR est. | Riesgo clickbait |
|---|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si te saltaras 10 días? Ya pasó en 1582 | 43 | alto | bajo |
| 2 | Revelación disruptiva | El día que España borró 10 días del calendario | 46 | alto | bajo |
| 3 | Open loop | Te dormías el jueves 4 y despertabas el viernes 15 | 50 | alto | bajo |
| 4 | Revelación disruptiva | Santa Teresa murió el 4 y la enterraron… no: su fiesta es el 15 | — | — | **descartado**: el entierro el 15 no está verificado |
| 5 | Paradoja | Un error de 11 minutos que nos robó 10 días | 43 | medio-alto | bajo |
| 6 | 3-Points | 10 días borrados, 1 santa y 1 motín que nunca existió | 52 | medio | bajo |
| 7 | Psicología de | La psicología del calendario: por qué 1900 no fue bisiesto | 57 | medio | bajo |
| 8 | Revelación | «Devolvednos nuestros 11 días»: el motín que es un mito | 54 | medio | medio (el «casi seguro» va en la descripción) |

**A/B recomendado**: 1 · 2 · 3. Razón: los tres prometen exactamente lo que el gancho enseña en los primeros 3 s
(jueves 4 → viernes 15), así que no hay desajuste entre clic y retención.

### English

| # | Style | Title | Chars | CTR est. | Clickbait risk |
|---|---|---|---|---|---|
| 1 | Series | What if you skipped 10 days? It happened in 1582 | 48 | high | low |
| 2 | Disruptive | The day 10 days vanished from the calendar | 42 | high | low |
| 3 | Open loop | Fall asleep Thursday the 4th, wake up Friday the 15th | 53 | high | low |
| 4 | Paradox | An 11-minute error that stole 10 days | 37 | medium-high | low |
| 5 | Disruptive | "Give us our eleven days!" — the riot that (probably) never happened | 68 | medium | medium |
| 6 | Psychology | Why 1900 wasn't a leap year (but 2000 was) | 42 | medium | low |

**A/B**: 1 · 2 · 3. En inglés, el mito de 1752 es más conocido (Inglaterra): la 5 puede funcionar en un segundo test.

Advertencias: ninguna variante roza la política de YPP. No usar el título 4 (ES) ni afirmar el entierro el 15.

## 2. Portada (skill `thumbnail-checklist`)

En Shorts la portada se elige de un fotograma (o se sube imagen en la app móvil). Propuesta: **fotograma 60**
(taco «OCTUBRE 1582 · 4 · JUEVES» con Chispa en primer plano), exportado con
`npx remotion still Mascotas ../portada_es.jpg --frame=60 --props='{"episodio":"short-03"}'`.

| Criterio | Estado |
|---|---|
| ≤ 3 elementos (personaje + calendario + subtítulo) | ✅ |
| Pattern interrupt: mascota en primer plano con ojos cerrados + fecha gigante | ✅ |
| Legible a tamaño miniatura (número 4 a ~25 % de la altura) | ✅ |
| Contraste con el estilo dominante del nicho (historia = sepia/foto real) | ✅ colores planos saturados |
| Promesa coherente con el título | ✅ con los títulos 1-3 |
| Texto en la portada ≤ 3 palabras | ⚠ el subtítulo del fotograma lleva una frase: si subes imagen, usa un fotograma sin subtítulo o recórtalo |

Alternativa B para test: fotograma ~290 (sello «−10 DÍAS» sobre el taco con el 15).

## 3. Descripción (ES)

```
¿Te imaginas irte a dormir un jueves 4 y despertarte el viernes 15? En octubre de 1582 pasó de verdad. 🗓️

Chispa, Topo y Bit discuten cómo el papa Gregorio XIII borró diez días del calendario, por qué Santa Teresa de Jesús
murió la noche del 4 y su fiesta es el 15, y si de verdad hubo motines en Inglaterra pidiendo «nuestros 11 días».

📚 Fuentes
• Bula Inter gravissimas (24-feb-1582), texto en Wikisource
• MacTutor (Univ. de St Andrews): «Errors in the Julian Calendar»
• Encyclopedia Virginia: «The Gregorian Calendar»
• Catholic Culture / ACI Prensa: muerte de Santa Teresa (Alba de Tormes, 4-oct-1582)
• Calendar (New Style) Act 1750 (Gran Bretaña, cambio de septiembre de 1752)
• Robert Poole, «Give us our eleven days!», Past & Present (1995) y Time's Alteration (1998): los motines son
  casi con seguridad un mito.

🖼️ Imágenes de archivo (Wikimedia Commons)
• Scipione Pulzone, Retrato de Gregorio XIII — dominio público
• Fray Juan de la Miseria, Retrato de Santa Teresa (1576) — foto Jl FilpoC, CC BY-SA 4.0
• William Hogarth, An Election Entertainment (1755), National Gallery of Art — CC0

🤖 Transparencia: las voces de los personajes, la música y algunos efectos de sonido están generados con IA
(ElevenLabs). Guion, verificación de datos, animación y montaje revisados por una persona. Los personajes son
ficticios («yo estaba allí» es un chiste de Topo, no un dato).

#historia #calendario #curiosidades #shorts
```

## 3b. Description (EN)

```
Imagine falling asleep on Thursday the 4th and waking up on Friday the 15th. In October 1582, it really happened.

Chispa, Topo and Bit argue about how Pope Gregory XIII deleted ten days, why Saint Teresa of Ávila died on the night of
the 4th yet her feast day is the 15th, and whether England really rioted for "our eleven days".

📚 Sources
• Papal bull Inter gravissimas (24 Feb 1582), text on Wikisource
• MacTutor (University of St Andrews): "Errors in the Julian Calendar"
• Encyclopedia Virginia: "The Gregorian Calendar"
• Catholic Culture: Saint Teresa of Ávila (died Alba de Tormes, 4 Oct 1582)
• Calendar (New Style) Act 1750 (Great Britain, September 1752 change)
• Robert Poole, "Give us our eleven days!", Past & Present (1995); Time's Alteration (1998): the riots are almost
  certainly a myth.

🖼️ Archive images (Wikimedia Commons)
• Scipione Pulzone, Portrait of Pope Gregory XIII — public domain
• Fray Juan de la Miseria, Portrait of Saint Teresa (1576) — photo Jl FilpoC, CC BY-SA 4.0
• William Hogarth, An Election Entertainment (1755), National Gallery of Art — CC0

🤖 Disclosure: character voices, music and some sound effects are AI-generated (ElevenLabs). Script, fact-checking,
animation and edit reviewed by a human. The characters are fictional.

#history #calendar #funfacts #shorts
```

## 4. Lista antes de subir (anti-AI-slop + reglas del repo)

- [ ] Escuchar entero con auriculares (ES y EN): pronunciación de «Gregorio XIII», «Alba», «seventeen fifty-two»,
      risas y bostezos que no suenen raros.
- [ ] Leer todos los textos en pantalla de la versión EN (traducidos por el agente).
- [ ] Comprobar los créditos que se ven en los cuadros (pie de imagen).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (voces IA). Obligatorio.
- [ ] Pegar la descripción con fuentes y créditos CC BY-SA (la atribución es condición de la licencia).
- [ ] Elegir 3 títulos para el A/B (sección 1) y la portada.
- [ ] Hacer al menos un cambio propio (título, portada, un ajuste de montaje o de texto): es tu «30 % manual».
- [ ] Registrar tu revisión (sección 5).
- [ ] A las 48-72 h: exportar la curva de retención y pasar `retencion_episodio.py` (sección 6).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — BORRADOR, lo completas tú

El agente **no** registra revisiones en tu nombre. Cuando hayas revisado, ejecuta (ajustando minutos y notas a lo
que hayas hecho de verdad):

```bash
yt-auto publish review short-03-diez-dias --stage script --minutes <N> --notes "Aprobé guion y tabla de verificación"
yt-auto publish review short-03-diez-dias --stage audio --minutes <N> --notes "Escuché las 17 frases; elegí voces"
yt-auto publish review short-03-diez-dias --stage editing --minutes <N> --notes "Revisé v3: <qué cambié>"
yt-auto publish review short-03-diez-dias --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA marcada"
# versión inglesa: mismo registro con el id short-03-en-ten-days
```

## 6. Después de publicar

```bash
python animacion/herramientas/retencion_episodio.py short-03 curva_es.csv
python animacion/herramientas/retencion_episodio.py short-03-en curva_en.csv
```
Pasar las caídas a `.claude/skills/short-animado-pro/references/lecciones.md` como hipótesis para el Short 04.
