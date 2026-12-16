# Paquete de publicación · Short 05 «¿Y si te sale un volcán en el huerto? Ya pasó»

> Borrador preparado por el agente. **Nada se publica sin tu revisión**: tú subes el vídeo, eliges título y portada,
> marcas la casilla de contenido sintético y registras tu revisión (sección 5).

Archivo: `short05_paricutin.mp4` (carpeta raíz del repo, fuera de git). Canal: «Bip, Ya Pasó».

## 1. Títulos para el A/B (skill `title-ab-generator`)

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si te sale un volcán en el huerto? Ya pasó | 45 | bajo |
| 2 | Revelación disruptiva | Un granjero vio nacer un volcán en su campo de maíz | 51 | bajo |
| 3 | Paradoja | El volcán que empezó como un agujerito en una milpa | 50 | bajo |
| 4 | 3-Points | 1 milpa, 9 años y más de 400 metros de volcán | 45 | bajo |
| 5 | Open loop | Lo que quedó del pueblo que tapó la lava | 39 | bajo |
| 6 | Revelación | El volcán más joven del mundo | — | **descartado**: no verificado como «el más joven» |

**A/B recomendado**: 1 · 2 · 3.

## 2. Portada (skill `thumbnail-checklist`)

Propuesta: fotograma **780** (volcán con lava al atardecer y rótulo «+400 METROS») o **450** (¡FSSSS! y el
montículo humeando entre Topo y Bit). Exportar sin render completo:

```bash
cd animacion && npx remotion still Mascotas ../portada_05.jpg --frame=780 --props='{"episodio":"short-05"}'
```

⚠ Ambos fotogramas llevan subtítulo: si subes imagen desde el móvil, recórtalo.

## 3. Descripción

```
¿Y si un día te sale un volcán en el huerto? En México, en 1943, pasó. 🌋

El 20 de febrero de 1943 se abrió una grieta en la milpa de Dionisio Pulido, en Michoacán. Al día siguiente ya
había un cerro; el Paricutín siguió creciendo nueve años y la lava cubrió el pueblo de San Juan Parangaricutiro,
del que hoy solo asoma la torre de la iglesia.

📚 Fuentes
- USGS Open-File Report 93-197-A (Fries, Segerstrom, Tilling, White y Wilcox, 1993):
  https://pubs.usgs.gov/of/1993/0197a/report.pdf
- Foshag, W. F. y González, J. (1956). Birth and development of Parícutin volcano, Mexico. USGS Bulletin 965-D.
- Hunter, D. (2013). «Parícutin: "Save Me From the Dangers…"». Scientific American, blog Rosetta Stones.

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #paricutin #volcanes
```

## 4. Lista antes de subir

- [ ] Abrir a mano el **USGS Bulletin 965-D** (https://pubs.usgs.gov/publication/b965) y confirmar el testimonio
      citado vía Scientific American: Pulido huye a caballo y encuentra a su familia y sus bueyes a salvo.
- [ ] Escuchar con auriculares: el «Bip» de Bit (Whisper lo oyó como «Mi»), «bueyes» en la frase 11 («voyes») y
      «Bah» en la frase 6 («Va»).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (voces IA). Obligatorio.
- [ ] Elegir título y portada; hacer al menos un cambio propio (tu «30 % manual»).
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-05-paricutin --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-05-paricutin --stage audio --minutes <N> --notes "Escuché las 12 frases"
yt-auto publish review short-05-paricutin --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-05-paricutin --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
