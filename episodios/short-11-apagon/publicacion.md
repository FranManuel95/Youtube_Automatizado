# Paquete de publicación · Short 11 «¿Y si se va la luz en todo el país a la vez? Ya pasó»

> **v2 (17-dic-2026, plantilla de retención): `short11_final.mp4`, 42,5 s** (la anterior queda como `short11_v1.mp4`). Gancho en el fotograma 0: ¡CLIC!, estudio a oscuras, la linterna de Chispa barre el plató, Topo se tapa los ojos y «12:33 · ¿TODO EL PAÍS A OSCURAS?». Línea 2 recortada a «Bip. Ya pasó.» y portal al momento. Bucle abierto: «ESPERA… ¿CIBERATAQUE?». Frases quitadas (sin regenerar voces): «¿Sin semáforos…?», «¿Y la gente qué hizo?» (con la radio y la calle) y «¿Toda la noche a oscuras?». Piezas nuevas: `linterna`, `enchufe`, `atasco`. Biblioteca: Chispa corre entre coches, Topo anda hasta el enchufe, Bit salta, abrazo, mapa de la península y tarjeta «7:00». Gags: carbonizado* (el enchufe), antena con chispas* (las subidas de tensión), ojos tapados, bombilla, flan. Portada nueva: `output/portadas/portada_11_*.png` (sin subtítulos). **Hay que volver a subirlo: lo que haya en YouTube es la v1.**

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short11_final.mp4` (raíz del repo, fuera de git; 54,4 s; auditoría OK: −14,2 LUFS, pico −3,4 dBTP,
64 cortes). **Sin subir.**
Estructura (regla 10): estudio a oscuras con «¡CLIC!» en el fotograma 0 → portal → ciudad apagada → portal →
estudio (radio, «¡CLIC!», bucle con el inicio).

## 1. Títulos para el A/B

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si se va la luz en todo el país a la vez? Ya pasó | 51 | bajo |
| 2 | Revelación | 12:33: el día que España y Portugal se quedaron sin luz | 54 | bajo |
| 3 | Utilidad | Lo que nos enseñó el gran apagón (en 50 segundos) | 49 | bajo |

**A/B recomendado**: 1 · 2.

## 2. Portada

Propuesta: fotograma **5** (estudio a oscuras con «¡CLIC!») o **420** («12:33 · SE VA LA LUZ»).

```bash
cd animacion && npx remotion still Mascotas ../portada_11.jpg --frame=420 --props='{"episodio":"short-11"}'
```

## 3. Descripción

```
¿Y si se va la luz… en todo el país a la vez? El 28 de abril de 2025 pasó. 🔌

A las 12:33, la España peninsular se quedó a cero, y Portugal también: trenes parados, semáforos apagados y el
móvil casi sin cobertura. El ciberataque se descartó; los informes describen una cascada de subidas de tensión que
fue desconectando centrales. La red se volvió a encender poco a poco y a las 7:00 del día siguiente ya había luz
en más del 99 % del país, según Red Eléctrica.

📚 Fuentes
- Red Eléctrica, informe del incidente del 28 de abril (18-6-2025) y nota del 29-4-2025.
- Informe del Comité de análisis del Gobierno (MITECO, 17-6-2025).
- ENTSO-E, informe final del panel de expertos (20-3-2026).
- La Moncloa, comparecencia del 29-4-2025.

🔦 Consejo: ten en casa una radio de pilas y una linterna.
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #apagon #españa #curiosidades
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes ★ del guion (ree.es bloquea al agente).
- [ ] Escuchar con auriculares «peninsular», «ciberataque» y «desconectando centrales».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-11-apagon --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-11-apagon --stage audio --minutes <N> --notes "Escuché las 14 frases"
yt-auto publish review short-11-apagon --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-11-apagon --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
