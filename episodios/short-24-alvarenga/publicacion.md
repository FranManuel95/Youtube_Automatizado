# Paquete de publicación · Short 24 «Salió a pescar y no volvió a pisar tierra en más de un año 🌊»

**Subido en PRIVADO el 21-dic:** `BfHBmQVUi8A` (https://studio.youtube.com/video/BfHBmQVUi8A/edit), título 1, portada v1 y cierre «síguenos».

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short24_final.mp4` (raíz del repo).
- **Formato:** «historia primero», como el 19 v2, el 22 y el 23. Sin estudio, sin portales y sin gags.
  Bit narra; Chispa y Topo, con chubasquero de pescador, preguntan desde la playa del atolón. Alvarenga, Ezequiel, los
  vecinos de Ebon y la familia son siluetas sin rasgos. Todo el dibujo es SVG por código
  (`animacion/src/mascotas/alvarenga.tsx`), sin IA. La ruta del mapa está rotulada «ruta aproximada».
- **Gancho reforzado:**
  - en el fotograma 0, en la playa de un atolón, un hombre con el pelo y la barba larguísimos baja tambaleándose de una
    barca llena de lapas;
  - la frase 1 dura 2,4 s;
  - hay un cambio de plano en el segundo 1,4 (detalle de las lapas) y otro en el 2,8 (Chispa);
  - la cartela COSTA DE MÉXICO llega en el 5,4 s.
  - El final vuelve a esa playa (bucle).
- **Voces:** 18 frases, 462 créditos.
- **Auditoría:** ver ESTADO.md.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | Salió a pescar y no volvió a pisar tierra en más de un año 🌊 | 59 | Es la primera frase del vídeo y la portada dice lo mismo |
| 2 | Paradoja | Nadie creyó a este náufrago… hasta que el MAR le dio la razón 🌊 | 62 | El giro del segundo 45: la simulación de Hawái |
| 3 | Cifra | Cruzó el Pacífico A LA DERIVA en una barca: más de 10.000 km 🌊 | 61 | La cifra del mapa (segundo 35) |

**A/B recomendado:** 1 · 2.

No usar «438 días» (ni en el título ni en la descripción): es su propia cuenta y la fecha de salida tiene dos versiones.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_24_alvarenga_v1.jpg` (generador `portada.py`; recorte de Chispa con
`portada_personaje.json`). Subir con `--portada output/portadas/portada_24_alvarenga_v1.jpg` y **reaplicarla al hacerlo
público**.

**Composición:**
- El fondo es la playa del atolón con el náufrago de pelo larguísimo junto a la barca llena de lapas: es el misterio
  del fotograma 0.
- Texto: «+1 AÑO / A LA DERIVA» y sello rojo «SIN PISAR TIERRA».
- Chispa con chubasquero, asombrada, abajo a la derecha.

Zona segura (regla 11): cifra centrada en y 340, segunda línea en 510, sello centrado en 700. Sin avisos de
`portada_kit`; dentro del recorte de la cuadrícula del canal (x 54-1026, y 150-1767).

## 3. Descripción

```
Salió a pescar y no volvió a pisar tierra en más de un año. 🌊

Costa de México, finales de 2012. José Salvador Alvarenga sale a pescar tiburones con un compañero más joven,
Ezequiel. Una tormenta los sorprende en alta mar, el motor se para y el viento y la corriente se los llevan mar adentro.
Según su relato, comían peces, aves y tortugas crudos y bebían agua de lluvia. Ezequiel no soportaba esa comida y murió
en la barca. Alvarenga siguió solo, a la deriva, cruzando el Pacífico.

El 30 de enero de 2014 la barca llegó al atolón de Ebon, en las Islas Marshall, a más de 10.000 km de donde salió. Unos
vecinos lo encontraron; casi no podía andar. Al principio muchos no le creyeron, pero oceanógrafos de la Universidad
de Hawái simularon las corrientes y los vientos de esos meses, y su deriva encajaba. Volvió a El Salvador, donde su
familia lo daba por muerto. Su madre dijo que era como si su hijo hubiera vuelto a nacer.

(La ruta del mapa es aproximada. Los 10.000 km son la línea recta entre Chiapas y Ebon; la deriva real fue más larga.)

📚 Fuentes
- Universidad de Hawái, «Castaway fisherman's drift matches currents and winds» (2014).
- IPRC (Universidad de Hawái), nota de prensa de Maximenko y Hafner (2014).
- AP, «Man says he ate birds, turtles in 13 months adrift; officials skeptical» (2014).
- CBS News / AP, «Castaway returns home to El Salvador to family who thought he was dead» (2014).
- CBS News, «José Salvador Alvarenga's survival story gets backing from Mexico rescue official» (2014).
- NBC News, «'Such sadness': Family of castaway's fishing mate mourns» (2014).

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #naufrago #oceanopacifico #supervivencia #curiosidades #historiasreales
```

Las URL de las fuentes están en `guion.md` § «Fuentes para la descripción» (pegarlas si quieres enlaces).

## 4. Lista antes de hacerlo público

- [x] Escuchar con auriculares estas frases (20-dic: el usuario las dio por buenas, no se rehace ninguna).

  | Frase | Segundo | Palabras dudosas | Qué oye Whisper |
  |---|---|---|---|
  | 16 | ≈ 47 | «en Hawái» | «el jaguay» o «cagáis» |
  | 11 | ≈ 30,4 | «Solo.» (la primera palabra, muy corta) | «sola» |
  | 4 | ≈ 11,5 | «Ezequiel» | «Efequiel» (z castellana; seguramente bien) |
- [ ] Revisar que la apertura se entiende sin sonido (fotogramas 0-90).
- [ ] Abrir a mano las tres primeras fuentes del guion (`guion.md`): la red de este entorno no las deja abrir.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: comentario del canal (se puede poner por API) y fijarlo en Studio.
  - **Comentario propuesto:** Más de un año solo en el mar… ¿Qué es lo que más echarías de menos tú? 🌊👇
  - Alternativa: Nadie le creía hasta que lo comprobaron con las corrientes. ¿Qué otro náufrago quieres ver? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-24-alvarenga --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-24-alvarenga --stage audio --minutes <N> --notes "Escuché las 18 frases"
yt-auto publish review short-24-alvarenga --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-24-alvarenga --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
