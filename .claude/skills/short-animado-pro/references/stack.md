# Stack y comandos (Linux/macOS/WSL, CPU)

> Las órdenes del flujo vigente están en `FLUJO.md`. Aquí quedan las de las técnicas que no se usan en cada Short: voz local, mapas, 3D con Blender, parallax…

Rutas relativas a la raíz del repo. `$S` = carpeta de trabajo del episodio (binarios, nunca en git).
Instalación de todo: `bash scripts/setup.sh` (ver `AGENTS.md`). Variables:
- `$PY_VOZ` = Python con voz/audio: `.venv-voz/bin/python` (setup.sh) o `$PY_VOZ` (nube de Claude).
- `$CHROME` = navegador para Remotion: `node -e "import('./animacion/herramientas/navegador.mjs').then(m=>console.log(m.navegador()))"`;
  si sale `null`, quita `--browser-executable` (Remotion descarga el suyo).

## Voz (Chatterbox Multilingual, MIT · voz de referencia LibriVox/MLS, CC BY 4.0)

```bash
HF_HUB_DISABLE_XET=1 $PY_VOZ animacion/herramientas/voz_frases.py \
  episodios/<ep>/frases_mapa.json $S/librivox/ref_6156.wav $S/v<N> --cache $S/cache_frases
# normalizar y publicar en Remotion
ffmpeg -y -i $S/v<N>/voz.wav -af "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=120,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -ar 48000 animacion/public/<ep>/voz.wav
cp $S/v<N>/linea_tiempo.json animacion/public/<ep>/linea_tiempo.json
```
`frases_*.json`: lista de `[pausa_después_s, "texto"]` o `[pausa, "texto", {"toma": n, "exaggeration": 0.7}]`
(otra toma = otra semilla; más `exaggeration` = más intención). `--tempo 1.04` acelera sin cambiar el tono. Solo las frases con texto nuevo
se sintetizan (caché por hash de referencia + texto). ~1-2 min por frase en CPU.

## Subtítulos por palabra

```bash
HF_HUB_DISABLE_XET=1 $PY_VOZ animacion/herramientas/alinear_palabras.py \
  $S/v<N>/voz.wav $S/v<N>/linea_tiempo.json animacion/public/<ep>/palabras.json
```
El texto del guion manda; Whisper solo aporta el reloj. Revisar la zona segura con
`remotion still ... --props='{"guias":true}'`.

## Mapa (OSM, ODbL: atribución en pantalla)

```bash
curl -o $S/osm.xml "https://api.openstreetmap.org/api/0.6/map?bbox=OESTE,SUR,ESTE,NORTE"
python animacion/herramientas/mapa_grabado.py ... --semilla-agua LAT,LON --marcar "Nombre"
```

## Animación (Remotion 4)

```bash
cd animacion && npx tsc --noEmit
npx remotion bundle --out-dir=$S/bundle
# stills para la hoja de contactos (segundos, no minutos)
npx remotion still $S/bundle Short01Mapa $S/st_<t>.png --frame=<t*30> --scale=0.33 --browser-executable=$CHROME
ffmpeg -i st_a.png -i st_b.png ... -filter_complex "hstack=6" hoja.jpg
# render completo (~5 min por 50 s)
npx remotion render src/index.ts Short01Mapa $S/video_sin_mezcla.mp4 --browser-executable=$CHROME --concurrency=4 --crf=20
```

## 3D con Blender (sin GPU, sin IA)
```bash
# instalar (Python 3.13; ~1 GB; no está en git ni en el entorno: hay que hacerlo en cada contenedor nuevo)
uv venv --python 3.13 v && uv pip install --python v/bin/python bpy==5.2.6 numpy pillow
export BPY=$PWD/v/bin/python; cd animacion/blender
$BPY short13.py foto misterio 0.5 /ruta/x.png 40 8            # una foto de previa (~10 s)
BPY=$BPY ./render_tomas.sh CARPETA 67 8 misterio cerca …      # fotogramas finales; se puede cortar y relanzar
$BPY acabar.py CARPETA/misterio ../public/short-13/3d/misterio.mp4   # a 1080×1920, con etalonaje y grano
$BPY short13.py foto portada 0.20 ../../output/portadas/recortes/fondo_13.png 100 40   # fondo de la portada
```
- Coste medido con 4 núcleos: 6-14 s por fotograma (67 %, 8 muestras) → un Short de 60 s (≈ 900 fotogramas) son 2-3 h.
- `taller.py` (materiales, luces, cámara, cristales que estallan) y `figuras.py` (personas, Chispa, Topo, Bit) sirven para
  cualquier historia; `decorados13.py` y `short13.py` son del 13 (aula, ciudad nevada, bólido).
- `import bpy` siempre antes que `bmesh`/`mathutils`.
- Las tomas donde habla una mascota se renderizan **después** de tener las voces (`VISEMAS`).

## Sonido y mezcla

```bash
$PY_VOZ animacion/herramientas/sonido_short.py animacion/public/<ep>/linea_tiempo.json $S/sonido
bash animacion/herramientas/mezclar_short.sh animacion/public/<ep>/voz.wav $S/sonido/musica.wav $S/sonido/efectos.wav \
  $S/video_sin_mezcla.mp4 $S/mezcla.mp4
ffmpeg -i $S/mezcla.mp4 -c:v libx264 -crf 24 -preset medium -c:a copy $S/<ep>_v<N>.mp4   # ~60 MB
```
Los instantes de los SFX se calculan con la misma fórmula que los cortes de
`ShortMapa.tsx`; si cambias uno, cambia el otro.

## Auditoría

```bash
# ¿la voz dice lo que pone el guion? (finales cortados, palabras cambiadas) — faster-whisper local
HF_HUB_DISABLE_XET=1 $PY_VOZ .claude/skills/short-animado-pro/scripts/verificar_voz.py $S/v<N>/voz.wav $S/v<N>/linea_tiempo.json
python .claude/skills/short-animado-pro/scripts/auditar_short.py $S/<ep>_v<N>.mp4 --lt animacion/public/<ep>/linea_tiempo.json
```

## Trampas conocidas

Ver `lecciones.md` → "Entorno". Resumen: `HF_HUB_DISABLE_XET=1`; Overpass no
funciona (usar API OSM); torch CPU desde PyPI normal; sin GPU (nada de
generación de imagen/vídeo local).
