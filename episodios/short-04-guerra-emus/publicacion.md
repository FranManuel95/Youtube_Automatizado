# Paquete de publicación · Short 04 «La Guerra de los Emús»

> Borrador preparado por el agente. **Nada se publica sin tu revisión**: tú subes el vídeo, eliges título y portada,
> marcas la casilla de contenido sintético y registras tu revisión (sección 5).

Archivo: `short04_guerra_emus.mp4` (carpeta raíz del repo, fuera de git).

## 1. Títulos para el A/B (skill `title-ab-generator`)

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si un ejército perdiera contra pájaros? Ya pasó | 50 | bajo |
| 2 | Revelación disruptiva | Australia declaró la guerra a los emús (y no salió bien) | 56 | bajo |
| 3 | Paradoja | Ametralladoras contra emús: diez balas por pájaro | 48 | bajo |
| 4 | Open loop | La guerra de 1932 que nadie sabe quién ganó | 43 | bajo |
| 5 | 3-Points | 2 ametralladoras, 20.000 emús y 1 camión que no servía | 54 | bajo |
| 6 | Revelación | «Ganaron los emús»: lo que de verdad pasó | — | **descartado**: afirma como hecho lo que el guion deja abierto |

**A/B recomendado**: 1 · 2 · 3 (prometen lo que el gancho enseña en los 3 primeros segundos).

## 2. Portada (skill `thumbnail-checklist`)

Propuesta: fotograma **672** (¡RATATÁ!, bandas de cine, Topo con la ametralladora y la bandada) o **1030**
(el emú jefe gigante junto a Bit). Exportar sin render completo:

```bash
cd animacion && npx remotion still Mascotas ../portada_04.jpg --frame=672 --props='{"episodio":"short-04"}'
```

⚠ Ambos fotogramas llevan subtítulo: si subes imagen desde el móvil, recórtalo.

## 3. Descripción

```
¿Y si un ejército con ametralladoras perdiera una guerra contra pájaros? En Australia, en 1932, pasó. 🪶

Chispa, Topo y Bit viajan a la «Guerra de los Emús»: el mayor Meredith, dos soldados, dos ametralladoras… y
miles de emús que se dispersaban en grupos con su propio vigía. ¿Quién ganó? Os leemos en los comentarios.

📚 Fuentes
- Johnson, M. (2006). «'Feathered foes': soldier settlers and Western Australia's 'Emu War' of 1932».
  Journal of Australian Studies 30(88):147-157. doi:10.1080/14443050609388083
- Burton, A. (2013). Frontiers in Ecology and the Environment 11(6):336.
- Robin, Joseph & Heinsohn (2009). Boom and Bust. CSIRO, p. 256.
- The Argus, 3-nov-1932 y 19-nov-1932; Sunday Herald (Sídney), 5-jul-1953 (Trove, Biblioteca Nacional de Australia).
Las cifras de la segunda operación (986 emús, 9.860 balas) son las del informe del propio mayor y están discutidas.

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · efectos con ElevenLabs y música sintetizada por código.
Sin violencia gráfica: ningún emú resulta herido en este dibujo.
```

## 4. Lista antes de subir

- [ ] Abrir a mano en el navegador los artículos de Trove 2315329 y 18516559 y confirmar que dicen lo citado
      (el agente no pudo: Trove bloquea descargas automáticas).
- [ ] Escuchar con auriculares, sobre todo la frase 7 («doce emús»), la 12 («retirada») y la 14 («…seis emús»):
      Whisper las transcribió con dudas.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (voces IA). Obligatorio.
- [ ] Elegir títulos y portada; hacer al menos un cambio propio (tu «30 % manual»).
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-04-guerra-emus --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-04-guerra-emus --stage audio --minutes <N> --notes "Escuché las 17 frases"
yt-auto publish review short-04-guerra-emus --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-04-guerra-emus --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```

## 6. Después de publicar

```bash
python animacion/herramientas/retencion_episodio.py short-04 curva.csv
```
Comparar con el Short 03: ¿el modo cine retiene mejor en la parte central (presa y persecución, 18-34 s)?
