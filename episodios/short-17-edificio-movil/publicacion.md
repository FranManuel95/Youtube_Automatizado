# Paquete de publicación · Short 17 «Movieron un edificio de 11.000 toneladas… con 600 personas DENTRO 🏢»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short17_final.mp4` (raíz del repo). **v4 · PRUEBA «sin portal al principio» (19-dic, decisión del usuario):**
mismas voces y tiempos (38,6 s, 0 créditos). El fotograma 0 ya es la historia: la calle de Indianápolis en 1930 y el
edificio en sección, con la gente trabajando, rodando a sacudidas sobre rodillos, con la tarjeta «11.000 t · ¿CON GENTE
DENTRO?». «Bip. Ya pasó.» queda como sello sobre el suceso, sin viaje. Topo presume de su «oficina de cartón» sin ver el
edificio que tiene detrás → plano general: ¡MI OFICINA! + «ESPERA… CON 600 PERSONAS DENTRO» → el resto igual que antes →
portal de vuelta a «tu oficina»: por la ventana la calle ha cambiado y corren. Capa de cine completa (29 tomas, grado de
época, ambientes de calle y oficina). Auditoría sin avisos: −14,3 LUFS, pico −3,3 dBTP, 34 cortes, mayor hueco 2,6 s;
gags APTO; cine APTA. **Sin subir.**

**Qué medir tras publicarlo:** la retención entre los segundos 4 y 9. En emús, melaza y volcán (con portal) se pierden
ahí 33-46 puntos, casi tanto como en todo el resto del vídeo.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Títulos de afirmación con giro y cifra (19-dic, sin «¿Y si…? Ya pasó»: el nombre
de la serie sigue dentro del vídeo con «Bip. Ya pasó.»). Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | CTR estimado | Riesgo clickbait | Por qué |
|---|---|---|---|---|---|---|
| 1 | Cifra + paradoja | Movieron un edificio de 11.000 toneladas… con 600 personas DENTRO 🏢 | 67 | alto | bajo | dos cifras del vídeo; «unas 600» en el guion (ArchDaily y otras) |
| 2 | Paradoja (acción) | Giraron un edificio 90°… y la gente siguió TRABAJANDO dentro 🏢 | 62 | alto | bajo | la imagen más rara del vídeo (Indiana Historical Society) |
| 3 | Paradoja (tiempo) | Movieron un edificio durante un MES… y nunca cerró 🏢 | 52 | medio | bajo | «sin suspender operaciones» (ArchDaily); «un mes» redondea 29-34 días |

**A/B recomendado**: 1 · 2.

## 2. Portada

Hecha **desde cero** (como la del 18 y la del 21; `portada.py` + recorte `output/portadas/recortes/topo_17.png`):
el edificio de 8 pisos con la gente en las ventanas, rodando sobre rodillos con estela y polvo; Topo con casco de
obrero mirándolo; cifra gigante arriba y sello «¿Y LO MOVIERON?». Dos variantes para elegir:

- **v1** `output/portadas/portada_17_edificio_v1.png`: «600 · PERSONAS DENTRO» (recomendada: es lo increíble y
  encaja con el título 1).
- **v2** `output/portadas/portada_17_edificio_v2.png`: «11.000 · TONELADAS» (encaja con el título 2 si se prueba
  el del giro).

La portada antigua (`portada_17_edificio.png`, un fotograma con subtítulos quemados) queda descartada.

## 3. Descripción

```
¿Y si tu oficina… se mueve contigo dentro? En 1930 pasó. 🏢

En Indianápolis, la compañía telefónica necesitaba sitio para un edificio nuevo, pero no podía cerrar su central:
de ella dependían los teléfonos de la ciudad. Así que movieron el edificio de 8 pisos y unas 11.000 toneladas:
lo apartaron, lo giraron 90° y lo volvieron a desplazar, sobre rodillos y empujado con gatos, poco a poco durante
cerca de un mes. Unas 600 personas siguieron trabajando dentro, entraban por una pasarela móvil y la central no
dejó de dar servicio.

📚 Fuentes
- Indiana Historical Society, «Instead of moving mountains, they moved a building».
- Indiana State Library, colección fotográfica Bass Photo Co.
- Telephone Museum, «On This Day… October 14th 1930».
- ArchDaily, «The Building That Moved».

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #historia #ingenieria #curiosidades
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes del guion (`guion.md`, tabla de verificación).
- [ ] Escuchar con auriculares «Indianápolis», «seiscientas» y «pasarela».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-17-edificio-movil --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-17-edificio-movil --stage audio --minutes <N> --notes "Escuché las 12 frases"
yt-auto publish review short-17-edificio-movil --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-17-edificio-movil --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
