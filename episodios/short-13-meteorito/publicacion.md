# Paquete de publicación · Short 13 «Metió a 44 niños bajo las mesas… y 2 minutos después, ¡BUM! ☄️»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público. La ficha del vídeo antiguo (v2) está en `publicacion_v2.md`.

Archivo: `short13_final.mp4` (raíz del repo). **Pendiente de voces:** el que haya hoy con ese nombre es el v2 antiguo.
- **Formato:** «historia primero». Sin estudio, sin portales y sin gags. Bit narra; Chispa y Topo están dentro de la
  escena (escondidos con los niños, en la calle, en la nieve).
- **Imagen:** 3D de verdad por código (Blender/Cycles, `animacion/blender/`), con aspecto de plastilina en stop-motion a
  15 poses por segundo. Sin IA generativa. La cara de la profesora es genérica: no imita a la real.
- **Gancho:** en el fotograma 0, un aula en silencio con todos los niños bajo las mesas y la profesora de pie; hay un
  cambio de plano en el segundo 1,7 y otro en el 3,1. El final vuelve a esa aula (bucle).

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | Metió a 44 niños bajo las mesas… y 2 minutos después, ¡BUM! ☄️ | 62 | Es la primera frase y la portada dice lo mismo |
| 2 | Paradoja | Si ves un FOGONAZO en el cielo, no te acerques a la ventana ☄️ | 62 | El consejo del cierre: útil y contraintuitivo |
| 3 | Cifra | 1.500 heridos, casi todos por los CRISTALES: el meteorito ruso ☄️ | 65 | La cifra del segundo 40, tal como está verificada |

**A/B recomendado:** 1 · 2.

No usar «44 niños salvados» ni «los salvó de morir»: lo que consta es que ninguno resultó herido.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_13_meteorito_v1` (generador `portada.py`; fondo en 3D con la toma `portada` de
`animacion/blender/short13.py`). **Reaplicarla al hacerlo público.**

- La imagen es el momento en que estallan los ventanales, con los niños y Chispa a cubierto.
- Texto: «44 NIÑOS / BAJO LAS MESAS» y sello rojo «¿QUÉ PASÓ?».
- Zona segura (regla 11): primera línea en y 340, segunda en 510, sello centrado en 690, sin avisos de `portada_kit`.

## 3. Descripción

```
Metió a 44 niños bajo las mesas… y a los dos minutos reventaron las ventanas. ☄️

Cheliábinsk, Rusia, 15 de febrero de 2013, recién amanecido. Una roca de casi veinte metros entra en la atmósfera a más
de 60.000 km/h y estalla a más de veinte kilómetros de altura. Durante unos segundos brilla más que el sol. Después,
silencio… y todo el mundo se asoma a las ventanas.

Pero la luz llega al instante y el estruendo no. Yulia Karbysheva, profesora, sabía que faltaba el golpe y mandó a sus 44
alumnos debajo de los pupitres. Unos dos minutos más tarde, la onda reventó los cristales de miles de edificios. Hubo unas
1.500 personas heridas, casi todas por los cristales. De los 44 niños, ninguno. Ella sí: se cortó al correr a abrir unas
puertas de cristal. Aun así, los sacó a todos a la calle.

Si ves un fogonazo en el cielo, aléjate de las ventanas.

(Los personajes y los decorados son una recreación; no representan el aspecto real de las personas.)

📚 Fuentes
- NASA, «Five Years after the Chelyabinsk Meteor» (2018).
- Popova et al., «Chelyabinsk Airburst, Damage Assessment, Meteorite Recovery, and Characterization», Science (2013).
- Brown et al., Nature (2013).
- The Moscow Times, 21 de febrero de 2013.
- Interfax-Ural (vía NEWSru), 16 de febrero de 2013.
- Lenta.ru, 15 de febrero de 2023.

🎙️ Voces sintéticas (ElevenLabs) · animación 3D por código (Blender) · música y efectos sintetizados por código.

#yapaso #meteorito #cheliabinsk #ciencia #curiosidades #historiasreales
```

Las URL de las fuentes están en `guion.md` § «Fuentes para la descripción».

## 4. Lista antes de hacerlo público

- [ ] Escuchar las 18 frases con auriculares (pendiente de generar).
- [ ] Revisar que la apertura se entiende sin sonido (fotogramas 0-90).
- [ ] Abrir a mano las tres primeras fuentes del guion: la red de este entorno no las deja abrir.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Sé sincero: ¿tú habrías corrido a la ventana a mirar? ☄️👇
  - Alternativa: ¿Sabías lo de los dos minutos entre la luz y el golpe? ¿Qué otra historia del espacio quieres? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-13-meteorito --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-13-meteorito --stage audio --minutes <N> --notes "Escuché las 18 frases"
yt-auto publish review short-13-meteorito --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-13-meteorito --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
