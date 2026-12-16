import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from './estilo';
import {ESCENAS, PropsEscena} from './escenas';
import {Papel} from './piezas';
import {Tinto} from './Tinto';

export type Palabra = {w: string; s: number; e: number};
export type LineaTiempo = {
  fps: number;
  duracion: number;
  escenas: {id: number; nombre: string; inicio: number; fin: number; frases: {texto: string; s: number; e: number; palabras: Palabra[]}[]}[];
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ñ]/g, '');

const COLA = 3; // segundos tras la última escena

export const duracionEpisodio = (lt: LineaTiempo) => Math.ceil((lt.duracion + COLA) * lt.fps);

const Mancha: React.FC<{r: number; f: number}> = ({r, f}) => {
  if (r <= 0) return null;
  const pts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const rr = r * (1 + 0.06 * Math.sin(a * 7 + f * 0.3) + 0.04 * Math.sin(a * 13));
    pts.push(`${960 + Math.cos(a) * rr},${540 + Math.sin(a) * rr}`);
  }
  return <polygon points={pts.join(' ')} fill={C.tinta} />;
};

export const Episodio: React.FC<{lt: LineaTiempo; envolvente: number[]; voz: string}> = ({lt, envolvente, voz}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const inicios = lt.escenas.map((e, i) => (i === 0 ? 0 : Math.round(e.inicio * fps)));

  // transición de mancha de tinta en cada cambio de escena
  let r = 0;
  for (const b of inicios.slice(1)) {
    const d = frame - b;
    if (d > -12 && d < 12) r = Math.max(r, interpolate(Math.abs(d), [0, 12], [1250, 0]));
  }

  return (
    <AbsoluteFill style={{backgroundColor: C.papel}}>
      <Audio src={staticFile(voz)} />
      {lt.escenas.map((e, i) => {
        const desde = inicios[i];
        const hasta = i + 1 < inicios.length ? inicios[i + 1] : durationInFrames;
        const def = ESCENAS[e.id];
        if (!def) return null;
        const palabras = e.frases.flatMap((fr) => fr.palabras);
        const m = (palabra: string, n = 0) => {
          const objetivo = norm(palabra);
          const hits = palabras.filter((p) => norm(p.w) === objetivo);
          const hit = hits[n] ?? hits[hits.length - 1] ?? palabras.find((p) => norm(p.w).startsWith(objetivo));
          return hit ? Math.round(hit.s * fps) - desde : Math.round((hasta - desde) * 0.4);
        };
        return (
          <Sequence key={e.id} from={desde} durationInFrames={hasta - desde} name={`${e.id} · ${e.nombre}`}>
            <EscenaConCamara id={e.id} dur={hasta - desde} m={m} desde={desde} envolvente={envolvente} />
          </Sequence>
        );
      })}
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width="100%" height="100%">
          <Mancha r={r} f={frame} />
          <Papel />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const POS = {
  centro: {left: 330, top: 300, width: 520},
  esquina: {left: 1650, top: 770, width: 230},
  izquierda: {left: 70, top: 640, width: 320},
} as const;

const EscenaConCamara: React.FC<{id: number; dur: number; m: PropsEscena['m']; desde: number; envolvente: number[]}> = ({id, dur, m, desde, envolvente}) => {
  const f = useCurrentFrame();
  const def = ESCENAS[id];
  const p = Math.min(1, f / Math.max(1, dur));
  const cam = def.camara ?? {zoom: [1, 1]};
  const z = cam.zoom[0] + (cam.zoom[1] - cam.zoom[0]) * p;
  const x = cam.x ? cam.x[0] + (cam.x[1] - cam.x[0]) * p : 0;
  const y = cam.y ? cam.y[0] + (cam.y[1] - cam.y[0]) * p : 0;
  const tm = cam.temblor ? cam.temblor({f, dur, m}) : 0;
  const tx = tm ? Math.sin(f * 2.3) * tm : 0;
  const ty = tm ? Math.cos(f * 3.1) * tm : 0;
  const g = desde + f;
  const boca = envolvente[g] ?? 0;
  const modo = def.tinto.modo;
  const t0 = def.tintoDesde ? def.tintoDesde({f, dur, m}) : 0;
  const entra = interpolate(f, [t0, t0 + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const Dibujo = def.Dibujo;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>
        <g transform={`translate(${960 + x + tx} ${540 + y + ty}) scale(${z}) translate(-960 -540)`}>
          <Dibujo f={f} dur={dur} m={m} />
        </g>
      </svg>
      {modo !== 'oculto' && entra > 0 && (
        <div
          style={{
            position: 'absolute',
            ...POS[modo],
            height: POS[modo].width * 1.375,
            transform: `translateY(${(1 - entra) * 260}px)`,
          }}
        >
          <Tinto frame={g} boca={boca} pose={def.tinto.pose} mirada={modo === 'esquina' ? -1 : modo === 'izquierda' ? 1 : 0.3} />
        </div>
      )}
    </AbsoluteFill>
  );
};
