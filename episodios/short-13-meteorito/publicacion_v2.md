# Paquete de publicación · Short 13 «¿Y si una bola de fuego cruza el cielo de tu ciudad? Ya pasó»

> **v2 (17-dic-2026, plantilla de retención): `short13_final.mp4`, 44,4 s** (la anterior queda como `short13_v1.mp4`). Gancho en el fotograma 0: una bola de fuego cruza el estudio, Chispa se tapa los ojos y «1.500 HERIDOS · ¿POR UNA LUZ EN EL CIELO?». Línea 2 recortada a «Bip. Ya pasó.» y portal al momento. Bucle abierto: «ESPERA… ¡LOS CRISTALES!». Frases quitadas (sin regenerar voces): «¿Y la gente?» y «¿Y qué les pasó?». Biblioteca: Topo corre a la ventana, Chispa se lo lleva en brazos (`carga`), temblor con la onda, tarjetas «+20 km» y «44 ALUMNOS · ¡NI UN RASGUÑO!». Gags: disparado* (la onda expansiva), pegado* (la ventana), ojos tapados, ojos de estrella, globo. **Duda: «del tamaño de un autobús» (unos 18-20 m de diámetro: un autobús largo se queda corto; quizá «de un edificio de 6 plantas»).** Portada nueva: `output/portadas/portada_13_*.png` (sin subtítulos). **Hay que volver a subirlo: lo que haya en YouTube es la v1.**

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short13_final.mp4` (raíz del repo, fuera de git; v2, 50,6 s; auditoría OK sin avisos: −14,3 LUFS, pico −3,2 dBTP, 53 cortes). **Sin subir.**
Estructura (regla 10): bola de fuego cruzando el estudio con «¡FIUUU!» en el fotograma 0 → portal → ciudad nevada
(Cheliábinsk) → portal → estudio («¡NI UN RASGUÑO!», otra bola de fuego: bucle con el inicio).

## 1. Títulos para el A/B

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si una bola de fuego cruza el cielo de tu ciudad? Ya pasó | 59 | bajo |
| 2 | Revelación | El meteorito que rompió los cristales de una ciudad entera | 57 | bajo |
| 3 | Utilidad | Por qué alejarte de las ventanas si ves un destello en el cielo | 62 | bajo |

**A/B recomendado**: 1 · 2.

## 2. Portada

Propuesta: fotograma **5** (bola de fuego y «¡FIUUU!» en el estudio) o el de «¡BUUUM!» (≈ 8+65).

```bash
cd animacion && npx remotion still Mascotas ../portada_13.jpg --frame=5 --props='{"episodio":"short-13"}'
```

## 3. Descripción

```
¿Y si vas al cole… y una bola de fuego cruza el cielo? El 15 de febrero de 2013 pasó en Cheliábinsk (Rusia). ☄️

Un meteorito del tamaño de un autobús entró en la atmósfera y explotó en el aire, a más de 20 km de altura. Poco
después llegó la onda expansiva y reventó los cristales de miles de edificios: unas 1.500 personas resultaron
heridas, casi todas por cristales rotos, y nadie murió. En un colegio, una profesora mandó a sus 44 alumnos debajo
de las mesas: ni un rasguño.

📚 Fuentes
- NASA Earth Observatory (15-2-2013).
- The Planetary Society, «What was the Chelyabinsk meteor event?».
- PBS NewsHour / AP (15-2-2013).
- The Moscow Times (21-2-2013), con datos de Interfax.

🪟 Consejo: si ves un destello enorme en el cielo, aléjate de las ventanas.
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #meteorito #rusia #curiosidades
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes ★ del guion.
- [ ] Escuchar con auriculares «Cheliábinsk», «onda expansiva» y «cuarenta y cuatro alumnos».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-13-meteorito --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-13-meteorito --stage audio --minutes <N> --notes "Escuché las 14 frases"
yt-auto publish review short-13-meteorito --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-13-meteorito --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
