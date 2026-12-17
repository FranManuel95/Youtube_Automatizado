> **SUBIDO en PRIVADO el 17-dic: `2MOjiR_OYOc`** (versión de prueba, 44,6 s), con descripción, etiquetas y portada nueva `portada_10_pueblo_dormido_v2.png` puestas por API. Falta: fijar el comentario y hacerlo público (lo hace el usuario).

> **PRUEBA de mejoras de la competencia (17-dic, solo en este Short):** título con «tú» y MAYÚSCULAS en la palabra
> clave, pregunta final para comentar (cartel «¿Y TÚ, QUÉ HABRÍAS HECHO? ¡CUÉNTANOS ABAJO!» en vez de «Síguenos»;
> vídeo 44,6 s), hashtags del nicho y comentario fijado. Comparar con 11-14 (sin cambios) a los 7 días.
> - **Título de la prueba:** ¿Y si todo tu PUEBLO se queda DORMIDO de golpe? Ya pasó
> - **Comentario fijado:** ¿Tú qué habrías hecho: te mudas o te quedas en Kalachi? 👇
> - **Hashtags (final de la descripción):** #yapaso #quepasariasi #curiosidades #datoscuriosos #historiasreales #kazajistan #misterio

# Paquete de publicación · Short 10 «¿Y si todo tu pueblo se queda dormido de golpe? Ya pasó»

> **v2 (17-dic-2026, plantilla de retención): `short10_final.mp4`, 42,8 s** (la anterior queda como `short10_v1.mp4`). Gancho en el fotograma 0: Topo y Bit roncan mientras saltan ovejas numeradas, «+100 · ¿DORMIDOS DE GOLPE?». Línea 2 recortada a «Bip. Ya pasó.» y portal al momento. Bucle abierto: «ESPERA… ¡ERA LA MINA!». Frases quitadas (sin regenerar voces): el hechizo, las alucinaciones y las mudanzas. Piezas nuevas: `ovejas`. Biblioteca: carreras con ciclo de pasos, salto, `tira_mano` (Chispa arrastra a Topo), gráfico de barras ≈600 / +100 y polvo. Gags: alma*, chicle*, flan, globo, antena con chispas. Portada nueva: `output/portadas/portada_10_*.png` (sin subtítulos). **Hay que volver a subirlo: lo que haya en YouTube es la v1.**

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short10_final.mp4` (raíz del repo, fuera de git; 58,6 s; auditoría OK: −14,2 LUFS, pico −3,3 dBTP, 36 cortes). **Sin subir:** YouTube rechazó la subida por límite diario de subidas del canal (`uploadLimitExceeded`); reintentar mañana o subirlo a mano.
Estructura (regla 10): estudio con Topo y Bit dormidos de golpe («¡RONC!», zzz) y Chispa zarandeándolos en el
fotograma 0 → portal → Kalachi (estepa con la mina al fondo) → portal → estudio (bostezos, ventana, «¡CORRE!»,
bucle con el inicio).

## 1. Títulos para el A/B

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si todo tu pueblo se queda dormido de golpe? Ya pasó | 54 | bajo |
| 2 | Revelación | El pueblo de Kazajistán donde la gente se dormía de repente | 58 | bajo |
| 3 | Paradoja | Más de 100 vecinos dormidos… y una mina al lado | 46 | bajo |
| 4 | Open loop | Se dormían durante días y nadie sabía por qué | 45 | bajo |

**A/B recomendado**: 1 · 2 · 4.

## 2. Portada

Propuesta: fotograma **5** («¡RONC!» con Topo y Bit dormidos) o **600** (contador «100 VECINOS DORMIDOS»).

```bash
cd animacion && npx remotion still Mascotas ../portada_10.jpg --frame=5 --props='{"episodio":"short-10"}'
```

## 3. Descripción

```
¿Y si sales a la calle… y medio pueblo se ha quedado dormido? En Kalachi (Kazajistán) pasó. 😴

Desde 2013, más de cien vecinos de un pueblo de unos 600 habitantes empezaron a dormirse de repente, a veces
durante días; al despertar algunos no recordaban nada o veían cosas. Al lado hay una vieja mina de uranio cerrada.
El radón se descartó y, según el Gobierno de Kazajistán (2015), la mina soltaba monóxido de carbono y bajaba el
oxígeno del aire. La causa no está cerrada del todo: hay otras hipótesis. El Gobierno ayudó a mudarse a decenas de
familias y, con el tiempo, los casos pararon.

📚 Fuentes
- Interfax, 10-07-2015 (brifing del viceprimer ministro): interfax.ru/world/452901
- Caravan.kz, «Стала известна причина "сонной болезни"…»
- Informburo.kz, 12-08-2015 (unos 600 habitantes; 80 familias reubicadas).
- Smithsonian Magazine, 2015 (radón descartado).
- The Moscow Times, 14-01-2015 (inicio de la reubicación).

⚠️ El monóxido de carbono no huele: ante mareo o mucho sueño repentino en casa, ventila, sal y llama a emergencias.
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

¿Tú qué habrías hecho? Te leo en los comentarios 👇

#yapaso #quepasariasi #curiosidades #datoscuriosos #historiasreales #kazajistan #misterio
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes ★ del guion (Interfax y Kazinform; la segunda bloquea al agente).
- [ ] Escuchar con auriculares «Kalachi», «Kazajistán», «radón» y «monóxido».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-10-pueblo-dormido --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-10-pueblo-dormido --stage audio --minutes <N> --notes "Escuché las 14 frases"
yt-auto publish review short-10-pueblo-dormido --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-10-pueblo-dormido --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
