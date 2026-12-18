> **SUBIDO en PRIVADO el 18-dic: `AFXAfZxQYTk`** (58,0 s, arranque «¿Caer de un avión a 3 km… y vivir?»), con portada `portada_18_koepcke_v2b.png` («3 KM ¿Y SOBREVIVIÓ?») puesta por API. Falta revisión del usuario en Studio antes de hacerlo público.

# Paquete de publicación · Short 18 «Cayó de un avión a 3 KM… y caminó 11 días por la selva 🌴»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short18_final.mp4` (18-dic: piloto de cine, 59,8 s, 1080×1920, −14,3 LUFS, auditorías aptas; sin cartel final de pregunta para no contaminar la prueba del Short 10).
Estructura (regla 10): estudio vestido con el tema y el suceso del gancho en el fotograma 0 → «Bip. Ya pasó.» y portal →
historia → portal → estudio (bucle con el inicio). Detalle en `storyboard.md`.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Títulos con paradoja de acción, sin «Ya pasó», todos ciertos.

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Paradoja (acción) | Cayó de un avión a 3 KM… y caminó 11 días por la selva 🌴 | 56 | bajo |
| 2 | Paradoja (detalle) | Sin gafas y con UNA sandalia… y salió sola de la selva 🌧️ | 57 | bajo |
| 3 | Cifra | Un rayo partió su avión… y ella fue la ÚNICA que sobrevivió ⚡ | 61 | bajo |
| 4 | Consejo | Su padre le dio UN consejo… y la sacó viva de la selva 🌴 | 56 | bajo |

**A/B recomendado**: 1 · 2.

## 2. Portada

Propuesta (la haces tú en Studio): Fila de tres asientos de avión clavada en el barro de la selva bajo la lluvia, con Topo aún atado y sin salacot; cifra enorme **«3 KM»** en amarillo arriba; Chispa (chubasquero) y Bit (pantalla brújula) boquiabiertos a los lados. Momento: frase 8 (selva de brócoli) o fotograma 0 del estudio con el asiento cayendo.

Hecha: `output/portadas/portada_18_koepcke.png` (fotograma 28, sin subtítulos: la fila de asientos cae con Topo bajo «3 KM · ¿Y SOBREVIVES?», Chispa y Bit con los brazos arriba).

## 3. Descripción

```
¿Caer de un avión a 3 km… y vivir? En 1971 le pasó a Juliane Koepcke, de 17 años, en la selva de Perú. 🌴

En la Nochebuena de 1971, un rayo cayó en el ala del vuelo de LANSA entre Lima y Pucallpa y el avión se partió en el
aire. Juliane cayó atada a su fila de asientos, que giraba «como la semilla de un arce». Fue la única superviviente.
Sin gafas, con una sola sandalia y una bolsita de caramelos, siguió el consejo de sus padres: buscar agua que corre y
seguirla hasta un río. Once días después llegó a un campamento de trabajadores del bosque.

📚 Fuentes
- The New York Times, Franz Lidz (24-6-2021), reimpreso en The Irish Times: «She fell 3km out of the sky and walked away».
- Wikipedia, «LANSA Flight 508» (contexto del vuelo).

🧭 Consejo: si te pierdes en la selva, busca agua que corra y síguela río abajo: ahí suele haber gente.
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #historiasreales #peru #selva #curiosidades #datoscuriosos
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes del guion (`guion.md`).
- [ ] Escuchar con auriculares «Juliane», «Pucallpa» (si se dijera), «vadeando» y «brócoli».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [x] Ya público: comentario del canal (lo puso el usuario a mano el 18-dic) (`yt-auto publish comentar AFXAfZxQYTk "…"`, necesita el permiso
  `force-ssl` → re-autorizar) y fijarlo en Studio.
  - **Comentario (elegido por el usuario el 18-dic):** ¿Tú qué habrías hecho: esperar a que te encuentren o ponerte a andar siguiendo el agua, como Juliane? 👇
  - Alternativa: ¿Cuántos días crees que aguantarías tú solo en la selva? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-18-koepcke --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-18-koepcke --stage audio --minutes <N> --notes "Escuché las 17 frases"
yt-auto publish review short-18-koepcke --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-18-koepcke --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
