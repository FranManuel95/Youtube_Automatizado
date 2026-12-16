# Storyboard · Short 05 Paricutín (≈ 42 s, modo cine corto)

| Frases | Plano | Mundo / elementos | Sonido |
|---|---|---|---|
| 1 Chispa «¿Y si te sale un volcán… en tu huerto?» | Estudio, zoom rápido a Chispa | Rótulo «¿UN VOLCÁN… EN TU HUERTO?» | golpe al «volcán» |
| 2 Bit «Ya pasó… Abriendo portal» | Bit al centro; portal absorbe a los tres | `portal` (absorbe al final de la frase 2) · `cartela` «MICHOACÁN, MÉXICO · 1943» | bip + portal |
| 3 Topo «Una milpa tranquila…» | General: milpa de día, pinos, cerro al fondo | mundo **milpa** (nuevo) · Topo con sombrero (traje nuevo opcional) | ambiente campo |
| 4 Bit «Llevaba más de un mes temblando» | Plano temblando (golpe de cámara suave cada ~0,5 s) | `contador` «+30 DÍAS DE TEMBLORES» | retumbo grave |
| 5 Chispa «¡El suelo se hincha! ¡Humo!…» | Plano medio; el suelo se abulta | **volcán** fase 0→1 (montículo + grieta + humo gris) · `particulas` humo · onomatopeya «¡FSSSS!» | siseo |
| 6 Topo «Bah. Mañana será un agujerito» | Topo de espaldas al volcán (gag: crece detrás) | volcán fase 1 | — |
| 7 Bit «Al día siguiente: un cerro… diez pisos» | Corte duro de luz: amanecer; zoom out | volcán fase 2 · edificio de 10 pisos en silueta a escala al lado | golpe |
| 8 Chispa «¡Y siguió creciendo nueve años!» | Travelling lento; calendario | `contador` 1943→1952 · volcán crece en continuo | música épica corta |
| 9 Bit «Más de 400 m… torre de la iglesia» | Zoom out grande, atardecer | volcán fase 3 + colada de lava · **torre de iglesia** asomando del campo de lava (nuevo) | campanada lejana (sin «bailar») |
| 10 Topo «¿Y el dueño de la milpa?» | Plano corto Topo, preocupado | — | — |
| 11 Bit «Dionisio Pulido huyó a caballo…» | Silueta de jinete al galope en el horizonte + yunta de bueyes | silueta caballo y bueyes (nuevo, simple) | galope |
| 12 Chispa «Así que si tu huerto empieza a temblar… ¡corre!» | Portal escupe a los tres al estudio; tiembla el suelo y asoma un volcancito entre ellos (el mismo de la frase 1); salen corriendo | `portal` escupe · `volcan` pequeño fase 0→1 · golpes · sello «¡CORRE!» | retumbo + cierre en bucle con la frase 1 |

## Piezas construidas (dic-2026, ya en el motor)

| Pieza | Qué es | Coste estimado |
|---|---|---|
| Mundo `milpa` | Decorado parallax: surcos de maíz, pinos, cerro Tancítaro al fondo, luces día/amanecer/atardecer | ~1 h de agente |
| Elemento `volcan` | Cono SVG que crece por fases (montículo → cerro → volcán), columna de humo, bombas incandescentes, colada de lava | ~1,5-2 h de agente (lo más caro) |
| `torre` / lava | Torre de iglesia que asoma de un campo de lava negra | ~30 min |
| Partícula `ceniza` | Variante de `polvo` gris que cae | ~15 min |
| Silueta jinete + bueyes | Silueta animada simple | ~30 min |
| Traje `paja` | Sombrero de paja para Topo | ~15 min |
| Elemento `edificio` | Edificio de N pisos como referencia de escala | ~10 min |

Todo reutilizable en la serie (volcán, campo y siluetas sirven para otros episodios). El montaje final está en
`animacion/public/short-05/episodio.json`.
El resto (portal, cartela, contador, rótulos, cámara, música sintetizada) ya existe.
