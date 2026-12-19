# Paquete de publicación · Short 22 «Un pueblo SIN SOL medio año… y lo arreglaron con ESPEJOS 🪞»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short22_final.mp4` (raíz del repo). **Sin subir.**
- **Formato:** «historia primero», como el 17 v5. Sin estudio, sin portales y sin gags. Bit narra, Chispa pregunta y Topo hace una sola pregunta. Chispa y Topo van con ropa de invierno.
- **Primera prueba de 60-75 s** (recomendada por los dos informes de canales nuevos y por Studio).
- **Voces:** 17 frases, 531 créditos.
- **Auditoría:** 62,1 s · −14,1 LUFS · pico −3,3 dBTP · 20 cortes · cine APTA. Dos avisos:
  - dura más de 60 s, que es justo la prueba;
  - hay 6,4 s sin corte fuerte (41,7-48 s) en el plano de los espejos girando con el sol, que es animación continua.

**Qué medir tras publicarlo:**
1. La retención media frente a los de 40-48 s.
2. Si la gente se queda pasado el segundo 20 (el giro del teleférico).
3. Si supera las ~1.400 vistas de la prueba inicial del feed.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Por qué |
|---|---|---|---|
| 1 | Paradoja (acción) | Un pueblo SIN SOL medio año… y lo arreglaron con ESPEJOS 🪞 | La fórmula «… y» con dos palabras en MAYÚSCULAS; «casi medio año» en la voz |
| 2 | Cifra + giro | Las montañas le robaban el SOL… así que pusieron 3 ESPEJOS gigantes ☀️ | Cifra concreta (3 espejos) |
| 3 | Giro histórico | Lo soñaron en 1913… y tardaron 100 AÑOS en traer el SOL 🪞 | El salto 1913 → 2013, verificado |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_22_rjukan_v1.png` (generador `portada.py`; recorte de Chispa con `portada_personaje.json`).
Subir con `--portada output/portadas/portada_22_rjukan_v1.png` y **reaplicarla al hacerlo público**.

**Composición:**
- fondo: la plaza azul y en sombra, con el óvalo dorado de sol;
- Chispa con gorro y bufanda, en pose extrema (brazos arriba), dentro del óvalo;
- cifra gigante «6 MESES SIN SOL»;
- sello rojo «¿Y CON ESPEJOS?».

## 3. Descripción

```
Un pueblo pasaba casi medio año sin un rayo de sol… y lo arreglaron con espejos. 🪞☀️

Rjukan (Noruega) está en el fondo de un valle tan hondo que las montañas le tapan el sol de septiembre a marzo.
Su fundador ya pensó en 1913 en poner un espejo en la montaña, pero la idea se quedó en el cajón; en 1928 la
empresa construyó un teleférico para que la gente pudiera subir a tomar el sol. Casi cien años después, un artista
del pueblo rescató la idea: en octubre de 2013 se encendieron tres espejos de 17 m² cada uno, a unos 450 metros de
altura, que un ordenador va girando para seguir al sol y que funcionan con energía solar. Desde entonces, en pleno
invierno, una mancha de sol de unos 600 m² ilumina la plaza.

📚 Fuentes
- NPR, «As Mirrors Beam Light To Town, Norwegians Share Patch Of Sun» (2013).
- National Geographic, «Giant Mirrors to Light Up Dark Town» (2013).
- Visit Norway / Visit Rjukan, «The Giant Sun Mirrors in Rjukan».
- Wikipedia y Store norske leksikon, «Krossobanen» (teleférico de 1928).

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #curiosidades #datoscuriosos #historiasreales #ingenieria #noruega
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares «Rjukan» (segundo 8; Whisper oye «Drohokan») y «¡Hay sol en la plaza!» (segundo 51;
      Whisper oye «¡Ay, solo…!»). Rehacer una frase cuesta unos 11-44 créditos, solo con tu OK.
- [ ] Abrir a mano las fuentes del guion (`guion.md`, tabla de verificación).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: comentario del canal (se puede poner por API) y fijarlo en Studio.
  - **Comentario propuesto:** Si tu pueblo pasara medio año sin sol… ¿pondrías espejos o te mudarías? 👇
  - Alternativa: ¿Conoces otro sitio que haya hecho algo tan loco para tener sol? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-22-rjukan --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-22-rjukan --stage audio --minutes <N> --notes "Escuché las 17 frases"
yt-auto publish review short-22-rjukan --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-22-rjukan --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
