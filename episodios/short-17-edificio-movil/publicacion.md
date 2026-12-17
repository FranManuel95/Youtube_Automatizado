# Paquete de publicación · Short 17 «¿Y si tu oficina se mueve contigo dentro? Ya pasó»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short17_final.mp4` (raíz del repo, fuera de git; 43,1 s; auditoría OK: −14,3 LUFS, pico −3,4 dBTP,
47 cortes, mayor hueco sin corte 2,9 s). **Sin subir.**
Estructura (regla 10): la oficina del estudio se desliza y se inclina con las mascotas dentro desde el fotograma 0
(«¡CRRRK!», el teléfono suena) → portal → Indianápolis, 1930 (el edificio sobre rodillos chafa la oficina de
cartón de Topo, vista desde arriba con el giro de 90°, rodillos y gatos, edificio en sección con la gente
trabajando, centralita, persecución de la puerta, pasarela) → portal → estudio: por la ventana la calle ha
cambiado, todo vuelve a deslizarse y corren (bucle con el inicio) + «¿La próxima? Síguenos».

## 1. Títulos para el A/B

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si tu oficina se mueve contigo dentro? Ya pasó | 48 | bajo |
| 2 | Revelación | Movieron un edificio de 11.000 toneladas… con 600 personas dentro | 63 | bajo |
| 3 | Paradoja | Giraron un edificio 90° y nadie dejó de trabajar | 47 | bajo |

**A/B recomendado**: 1 · 3.

## 2. Portada

Propuesta: segundo **0,5** (estudio inclinado con «¡CRRRK!») → `output/portadas/portada_17_edificio.png`, o
segundo **14** («11.000 TONELADAS» y el edificio chafando la caja).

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
