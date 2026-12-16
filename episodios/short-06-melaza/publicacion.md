# Paquete de publicación · Short 06 «¿Y si una ola de melaza arrasara tu calle? Ya pasó»

> Borrador preparado por el agente. **Nada se publica sin tu revisión**: se sube en PRIVADO; tú revisas, eliges
> título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short06_melaza.mp4` (carpeta raíz del repo, fuera de git). Canal: «Bip, Ya Pasó».

## 1. Títulos para el A/B (skill `title-ab-generator`)

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si una ola de melaza arrasara tu calle? Ya pasó | 50 | bajo |
| 2 | Revelación disruptiva | Una ola de melaza arrasó Boston en 1919 | 39 | bajo |
| 3 | Paradoja | La melaza «lenta» que corría más que una persona | 48 | bajo |
| 4 | 3-Points | 1 tanque, 8,7 millones de litros y una calle arrasada | 52 | bajo |
| 5 | Open loop | Lo pintaron de marrón para que no se vieran las fugas | 53 | bajo |

**A/B recomendado**: 1 · 2 · 3.

## 2. Portada (skill `thumbnail-checklist`)

Propuesta: fotograma **500** (¡CRAAAC! y el tanque reventando) o **545** (ola marrón y «8.700.000 LITROS»):

```bash
cd animacion && npx remotion still Mascotas ../portada_06.jpg --frame=500 --props='{"episodio":"short-06"}'
```

⚠ Ambos fotogramas llevan subtítulo: si subes imagen desde el móvil, recórtalo.

## 3. Descripción

```
¿Y si una ola de melaza pegajosa arrasara tu calle? En Boston, en 1919, pasó. 🍯

El 15 de enero de 1919 reventó en el North End un tanque con unos 8,7 millones de litros de melaza. Goteaba tanto que lo
habían pintado de marrón para disimularlo. La ola arrasó calles y el tren elevado; al enfriarse, la melaza se espesó y
atrapó a víctimas y rescatadores. Murieron 21 personas y unas 150 resultaron heridas. La empresa habló de una bomba;
tras más de cinco años de juicio, la conclusión fue que el tanque estaba mal construido.

📚 Fuentes
- City of Boston (boston.gov): «100 years ago today, molasses crashes through Boston's North End».
- Massachusetts Secretary of the Commonwealth (sec.state.ma.us): «Molasses Flood».
- History.com y NPR (2019) sobre el centenario de la inundación.
- APS News (enero de 2017): estudio de Nicole Sharp (Harvard) sobre por qué la melaza fría atrapaba a la gente.

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
En memoria de las 21 víctimas: el humor es de las mascotas, nunca sobre ellas.

#yapaso #quepasariasi #melaza #boston #historia
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares lo que Whisper oyó dudoso: «Bip» (frase 2, oyó «VIP»), «tanto… disimularlo» (frase 4,
      oyó «tantos… desimularnos»), «melaza» (frase 7, oyó «medaza»), «al enfriarse» (frase 8, oyó «el»), «Tras»
      (frase 11, oyó «Pras»).
- [ ] El dato de la frase 4 (pintado de marrón por las fugas) tiene confianza media-alta: abrir boston.gov y confirmarlo.
- [ ] YouTube Studio → «Contenido alterado o sintético»: ya marcado por la subida por API; comprobar que sigue en **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio (tu «30 % manual»).
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-06-melaza --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-06-melaza --stage audio --minutes <N> --notes "Escuché las 12 frases"
yt-auto publish review short-06-melaza --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-06-melaza --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
