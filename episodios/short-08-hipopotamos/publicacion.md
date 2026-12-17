# Paquete de publicación · Short 08 «¿Y si asoma un hipopótamo en tu río? Ya pasó»

> **v3 SUBIDO en PRIVADO el 17-dic: `8M41AttxoLU`.** Borrar las versiones viejas `L2Kq_usCPh0` y `OKF-PNU3J38`.

> **v3 (17-dic-2026, a petición del usuario): `short08_final.mp4`, 46,2 s, auditoría OK (−14,3 LUFS, −3,3 dBTP, 40 cortes, hueco máx. 2,8 s).** Recuperada la pregunta de Chispa «¿Y qué hace Colombia con tantos?» (frase 11, audio original, sin créditos) antes de «Esterilizarlos…». Hipopótamo redibujado y animado (barril con volumen y sombra, trote a 4 patas, respiración, ceño, fosas nasales, orejas y cola vivas, bocaza con colmillos, lengua y babas, polvo al correr). Gancho nuevo: persecución en el estudio (ida y vuelta, con látigo de cámara); Bit abre el portal delante y se traga a las mascotas y después al hipopótamo, que cae al río de la historia. **Sin subir.**

> **v2 (17-dic-2026, plantilla de retención): `short08_final.mp4`, 44,6 s** (la anterior queda como `short08_v1.mp4`). Gancho en el fotograma 0: el hipopótamo muerde en el estudio, «3 TONELADAS · ¿EN TU RÍO?» y Topo escondido en el casco. Línea 2 recortada a «Bip. Ya pasó.» y portal al momento. Bucle abierto: «ESPERA… HOY SON 260». Frases quitadas (sin regenerar voces): «hierba/manatí» y «¿Y qué hace Colombia con tantos?». Gags: escondido* ×2, tortita* (el hipopótamo se le sienta encima), disparado, mandíbula, error404, erizada, ojos tapados; el salacot se lo traga el hipopótamo (pieza nueva `vuela`). Portada nueva: `output/portadas/portada_08_*.png` (sin subtítulos). **Hay que volver a subirlo: lo que haya en YouTube es la v1.**

> Borrador preparado por el agente. **Nada se publica sin tu revisión**: se sube en PRIVADO; tú revisas, eliges
> título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short08_final.mp4` (carpeta raíz del repo, fuera de git; 53,5 s; auditoría OK: −14,3 LUFS, pico −3,5 dBTP). Canal: «Bip, Ya Pasó». Subido en PRIVADO: `L2Kq_usCPh0` (versión con estructura estudio → portal → río → portal → estudio y mordisco nuevo). La versión anterior `OKF-PNU3J38` (empezaba en el río) sobra: bórrala en Studio.
Apertura en frío: el fotograma 0 muestra a Chispa pescando y dos ojitos de hipopótamo junto al corcho; el final
vuelve al mismo plano (bucle).

## 1. Títulos para el A/B (skill `title-ab-generator`)

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si asoma un hipopótamo en tu río? Ya pasó | 44 | bajo |
| 2 | Revelación disruptiva | Colombia tiene unos 260 hipopótamos salvajes (y empezó con 4) | 60 | bajo |
| 3 | Paradoja | Hipopótamos salvajes… en América | 32 | bajo |
| 4 | 3-Points | 4 hipopótamos, 40 años, 260 hoy | 31 | bajo |
| 5 | Open loop | Se escaparon 4 hipopótamos. Hoy son unos 260 | 44 | bajo |

**A/B recomendado**: 1 · 2 · 5.

## 2. Portada (skill `thumbnail-checklist`)

Propuesta: fotograma **95** (hipopótamo con la boca abierta y «¡ÑAAAM!») o **1000** («3 TONELADAS» con el
hipopótamo entero). Ambos llevan subtítulo: recórtalo si subes la imagen desde el móvil.

```bash
cd animacion && npx remotion still Mascotas ../portada_08.jpg --frame=95 --props='{"episodio":"short-08"}'
```

## 3. Descripción

```
¿Y si vas a pescar… y asoma un hipopótamo? En Colombia pasa. 🦛

En los años 80, una colección privada llevó cuatro hipopótamos a la hacienda Nápoles (Puerto Triunfo, Antioquia).
Se escaparon al río Magdalena, se reprodujeron y hoy son cerca de 260, según el Ministerio de Ambiente.
Son el tercer mamífero terrestre más grande del mundo (hasta unas 3 toneladas), comen unos 50 kg de hierba al día
y desplazan a especies nativas como el manatí y la nutria. Colombia los declaró especie invasora y su plan de
manejo combina esterilización y traslado a zoológicos: sin control, en menos de 10 años podrían superar los 1.200.

📚 Fuentes
- Ministerio de Ambiente de Colombia, «Hipopótamos»: minambiente.gov.co/hipopotamos/
- MinAmbiente, 24-11-2026 (cerca de 260; más de 1.200 en menos de 10 años).
- MinAmbiente, 25-03-2022 (declaración de especie invasora; hacienda Nápoles).
- MinAmbiente, Resolución 0774 de 2024 (plan de manejo).

⚠️ Son animales peligrosos: si ves uno, no te acerques.
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #hipopotamos #colombia #animales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares lo que Whisper oyó dudoso: «hacienda Nápoles» (frase 4, oyó «la fienda nápolis»),
      «crías» (frase 7, oyó «trías») y «zoológico» (frase 13, oyó «toalógico»).
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: comprobar que sigue en **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio (tu «30 % manual»).
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-08-hipopotamos --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-08-hipopotamos --stage audio --minutes <N> --notes "Escuché las 14 frases"
yt-auto publish review short-08-hipopotamos --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-08-hipopotamos --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
