# Paquete de publicación · Short 14 «¿Y si se seca el pantano y sale una iglesia del agua? Ya pasó»

> **v2 (17-dic-2026, plantilla de retención): `short14_final.mp4`, 42,7 s** (la anterior queda como `short14_v1.mp4`). Gancho en el fotograma 0: un campanario brota del suelo del estudio bajo Topo, que queda mareado, y «< 7 % · ¿Y SALE UNA IGLESIA?». Línea 2 recortada a «Bip. Ya pasó.» y portal al momento. Bucle abierto: «ESPERA… ¡Y DESAPARECE!». Frases quitadas (sin regenerar voces): «¿Y cómo acaba una iglesia dentro de un pantano?», «¿Y la gente qué hizo?» y el atasco de las carreteras. Biblioteca: Chispa se va con su caja como los vecinos (anda + `carga`), Topo anda por el barro y se hunde, `hombros` al subir el agua, mapa de Sant Romà, tarjeta «2025», transición iris y salpicadura. Gags: hundido* (el barro), escondido* («se me moja el casco»), mareo, erizada. **Dudas: «menos del 7 %» en abril de 2023 y «en 2025 el agua la tapó otra vez» (confírmalo en la ACA).** Portada nueva: `output/portadas/portada_14_*.png` (sin subtítulos). **Hay que volver a subirlo: lo que haya en YouTube es la v1.**

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short14_final.mp4` (raíz del repo, fuera de git; v2, 53,7 s; auditoría OK sin avisos: −14,3 LUFS, pico −3,3 dBTP, 30 cortes). **Sin subir.**
Estructura (regla 10): un campanario brota del suelo del estudio con «¡BRRRUM!» en el fotograma 0 → portal →
pantano de Sau casi vacío → portal → estudio (el campanario vuelve a asomar: bucle con el inicio).

## 1. Títulos para el A/B

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si se seca el pantano y sale una iglesia del agua? Ya pasó | 60 | bajo |
| 2 | Revelación | La iglesia de mil años que sale del pantano cuando no llueve | 59 | bajo |
| 3 | Utilidad | Lo que dice un campanario en mitad de un pantano (sobre tu grifo) | 64 | bajo |

**A/B recomendado**: 1 · 2.

## 2. Portada

Propuesta: fotograma **10** (campanario brotando en el estudio) o **900** («< 7 %» con la iglesia).

```bash
cd animacion && npx remotion still Mascotas ../portada_14.jpg --frame=900 --props='{"episodio":"short-14"}'
```

## 3. Descripción

```
¿Y si se seca el pantano… y sale una iglesia del agua? En 2023 pasó en Sau (Cataluña). ⛪

La iglesia románica de Sant Romà, del siglo XI, quedó bajo el agua en 1962, cuando la presa inundó el pueblo y sus
vecinos tuvieron que irse. Con la sequía, en abril de 2023 el embalse estaba a menos del 7 % y el campanario quedó
a la vista: fue tanta gente a verla que las carreteras de acceso se colapsaron. En 2025 volvió a llover y el agua
la cubrió otra vez.

📚 Fuentes
- Diputació de Barcelona, patrimoni cultural (Sant Romà de Sau).
- El Independiente, «Sau, sobrevivir junto a un embalse vacío» (2-4-2023).
- Ara, «Patrimonio de agua dulce» (2025).
- Xataka, sobre la iglesia de Sau y la sequía.

🚰 Consejo: cuando el pantano baja, cada gota cuenta. Cierra bien el grifo.
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #sequia #cataluña #curiosidades
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes ★ del guion.
- [ ] Escuchar con auriculares «Sant Romà», «siglo once» y «menos del siete por ciento».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-14-iglesia-sau --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-14-iglesia-sau --stage audio --minutes <N> --notes "Escuché las 14 frases"
yt-auto publish review short-14-iglesia-sau --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-14-iglesia-sau --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
