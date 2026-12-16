// Plantilla de episodio con mascotas: todo sale de public/<episodio>/{episodio.json, linea_tiempo.json, envolventes.json}.
// Render: npx remotion render <bundle> Mascotas out.mp4 --props='{"episodio":"short-04"}'
import React from 'react';
import {AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {DISENOS, MarcaAccion, Muneco} from '../short/Muneco';
import {LottieArchivo} from '../short/LottieArchivo';
import {Bocadillo, Cartel, Contador, Fondo, HojaTaco, Mes, Reloj, Rotulo, Sello, Subtitulo, Taco, Tarjeta, Zzz, cl, golpe} from './piezas';
import {DatosEpisodio, Elemento, FPS, Linea, PropsMascotas, Quien, finPorDefecto, resolver} from './tipos';

const COLOR_FONDO: Record<Quien, string> = {chispa: '#FFD23F', topo: '#FF9F43', bit: '#1FD1A5'};
const COLOR_NOMBRE: Record<Quien, string> = {chispa: '#2EC4F1', topo: '#7D7AA6', bit: '#FF8A1F'};

export const duracionMascotas = (d: DatosEpisodio, l: Linea[]) => Math.ceil(l[l.length - 1].fin * FPS) + (d.cola ?? 15);

export const metadatosMascotas: CalculateMetadataFunction<PropsMascotas> = async ({props}) => {
  const leer = (n: string) => fetch(staticFile(`${props.episodio}/${n}`)).then((r) => {
    if (!r.ok) throw new Error(`Falta public/${props.episodio}/${n}`);
    return r.json();
  });
  const [datos, lineas, envolventes] = await Promise.all([leer('episodio.json'), leer('linea_tiempo.json'), leer('envolventes.json')]);
  return {durationInFrames: duracionMascotas(datos, lineas), props: {...props, datos, lineas, envolventes}};
};

const Pieza: React.FC<{e: Elemento; f: number; en: number; R: (m: string) => number; datos: DatosEpisodio}> = ({e, f, en, R, datos}) => {
  switch (e.tipo) {
    case 'rotulo': return <Rotulo t={e.texto} f={f} en={en} y={e.y} size={e.size} rot={e.rot} fondo={e.fondo} color={e.color} />;
    case 'sello': return <Sello t={e.texto} f={f} en={en} x={e.x} y={e.y} size={e.size} rot={e.rot} color={e.color} />;
    case 'contador': return <Contador f={f} en={en} dur={e.dur ?? 40} hasta={e.hasta_valor} etiqueta={e.etiqueta} y={e.y} color={e.color} />;
    case 'reloj': return <Reloj f={f} en={en} texto={e.texto} minutos={e.minutos} y={e.y} />;
    case 'mes': return <Mes f={f} en={en} titulo={e.titulo} dias={e.dias} tachar={e.tachar} resaltar={e.resaltar} y={e.y}
      tachaDesde={e.tacha_desde ? R(e.tacha_desde) : en + 40} />;
    case 'tarjeta': return <Tarjeta f={f} en={en} titulo={e.titulo} y={e.y} filas={e.filas.map((r) => ({t: r.texto, en: R(r.t), color: r.color}))} />;
    case 'cartel': return <Cartel t={e.texto} x={e.x} y={e.y} f={f} en={en} rot={e.rot} cae={e.cae ? R(e.cae) : undefined} />;
    case 'bocadillo': return <Bocadillo t={e.texto} x={datos.reparto[e.quien]?.x ?? 540} y={e.y ?? 870} f={f} en={en} color={e.color} />;
    case 'zzz': return <Zzz f={f} en={en} x={e.x} y={e.y} color={e.color} />;
    case 'lottie': return (
      <Sequence from={en} layout="none">
        <div style={{position: 'absolute', left: e.x - e.ancho / 2, top: e.y - e.ancho / 2, width: e.ancho, height: e.ancho}}>
          <LottieArchivo src={e.src} loop={e.loop ?? true} style={{width: '100%', height: '100%'}} />
        </div>
      </Sequence>);
    case 'taco': {
      const hojas: HojaTaco[] = e.hojas.map((h) => ({f: R(h.t), dia: h.dia, nombre: h.nombre}));
      if (e.rafaga) {
        const r = e.rafaga, t0 = R(r.t), cada = r.cada ?? 4;
        for (let d = r.de; d <= r.a; d++) hojas.push({f: t0 + (d - r.de) * cada, dia: d, nombre: r.nombre});
        if (r.final) hojas.push({f: t0 + (r.a - r.de + 1) * cada, dia: r.final.dia, nombre: r.final.nombre});
      }
      hojas.sort((a, b) => a.f - b.f);
      const esc = e.escala ? interpolate(f - en, [0, 12], e.escala, cl) : 1;
      return <Taco f={f} cabecera={e.cabecera} hojas={hojas} y={e.y} escala={esc} />;
    }
  }
};

export const EpisodioMascotas: React.FC<PropsMascotas> = ({datos, lineas, envolventes}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  if (!datos || !lineas || !envolventes) return null;
  const R = (m: string) => resolver(m, lineas);
  const L = lineas.map((l) => ({...l, f0: Math.round(l.ini * FPS), f1: Math.round(l.fin * FPS)}));
  let k = 0;
  L.forEach((l, j) => { if (l.f0 - 3 <= f) k = j; });
  const l = L[k];
  const reparto = Object.entries(datos.reparto) as [Quien, NonNullable<DatosEpisodio['reparto'][Quien]>][];
  const colorDe = (q: Quien) => datos.reparto[q]?.color ?? COLOR_FONDO[q];
  const suelo = datos.suelo ?? 1555;
  const esc = datos.escala ?? {base: 0.62, crece: 0.08};

  // noche
  let noche = 0;
  for (const [a, b] of datos.noche ?? []) {
    const fa = R(a), fb = R(b);
    noche = Math.max(noche, interpolate(f, [fa - 3, fa + 11, fb - 8, fb], [0, 1, 1, 0], cl));
  }
  // cámara: golpes declarados + golpe suave en cada cambio de turno
  const golpes = (datos.golpes ?? []).map((g) => ({f: R(g.t), fuerza: g.fuerza ?? 1}));
  if (datos.golpe_cada_turno) L.slice(1).forEach((x) => {
    if (!golpes.some((g) => Math.abs(g.f - x.f0) < 8)) golpes.push({f: x.f0, fuerza: datos.golpe_cada_turno!});
  });
  let cam = {s: 1, x: 0, y: 0};
  for (const g of golpes) { const c = golpe(f, g.f, g.fuerza); cam = {s: cam.s * c.s, x: cam.x + c.x, y: cam.y + c.y}; }

  const color = f < L[0].f0 ? colorDe(L[0].quien) : colorDe(l.quien);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Fondo color={color} noche={noche} suelo={suelo} />
      <AbsoluteFill style={{transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`}}>
        {datos.elementos.map((e, j) => {
          const en = R(e.desde);
          const fin = e.hasta ? R(e.hasta) : finPorDefecto(e.desde, lineas, durationInFrames);
          if (f < en || f >= fin) return null;
          return <Pieza key={j} e={e} f={f} en={en} R={R} datos={datos} />;
        })}
        {reparto.map(([q, p]) => {
          const primera = L.find((x) => x.quien === q);
          const aparece = p.aparece ? R(p.aparece) : (primera ? primera.f0 - 8 : 0);
          if (f < aparece) return null;
          const acciones: MarcaAccion[] = [{f: aparece, accion: 'entra'},
            ...(datos.acciones[q] ?? []).map((a) => ({f: R(a.t), accion: a.accion, mira: a.mira}))];
          const habla = l.quien === q && f <= l.f1 + 6;
          const antes = k > 0 && L[k - 1].quien === q ? 1 : 0, ahora = l.quien === q ? 1 : 0;
          const t = spring({frame: f - l.f0 + 3, fps, config: {damping: 12, stiffness: 160}});
          return (
            <Muneco key={q} diseno={DISENOS[q]} id={`ep${q}`} acciones={acciones} envolvente={envolventes[q] ?? []}
              x={p.x} y={suelo + (habla ? 20 : 0)} escala={esc.base + esc.crece * (antes + (ahora - antes) * t)} espejo={p.espejo} />
          );
        })}
        {f <= l.f1 + 8 && f >= l.f0 - 3 && (
          <Subtitulo f={f} texto={l.texto} quien={l.quien} color={COLOR_NOMBRE[l.quien]} f0={l.f0} f1={l.f1} y={datos.subtitulos_y ?? 880} />
        )}
      </AbsoluteFill>
      <Audio src={staticFile(datos.voz)} />
    </AbsoluteFill>
  );
};
