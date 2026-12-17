// Piezas del Short 16 (el Skylab cae sobre Esperance), reutilizables para episodios «cosas que caen del cielo»:
//   chatarra  · placa de metal con remaches y un trozo de panel solar; cae desde arriba (con estela de fuego) y se
//               queda clavada echando humo. de_y = altura de salida; dur = fotogramas de caída
//   agujero   · boquete dentado en el techo del estudio con el cielo estrellado detrás
//   estacion  · silueta de una estación espacial (cilindro + panel solar + módulo) que cruza el cielo; arde = envuelta
//               en fuego de reentrada; rompe = se parte en trozos que salen despedidos con estela
//   lluvia    · lluvia de trozos ardiendo que caen en diagonal y levantan polvo al tocar el suelo
//   multa     · papel de multa municipal (título, filas, importe); pagado = sello verde «PAGADO»; amarillea = se envejece
//   paraguas  · paraguas abierto en la mano de alguien; gira = el viento le da la vuelta
//   canguro   · silueta de canguro que cruza a saltos
// Todo vectorial y determinista.
import React from 'react';
import {interpolate, spring} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const muelle = (f: number, t0: number, d = 14, s = 120) => (f < t0 ? 0 : spring({frame: f - t0, fps: FPS, config: {damping: d, stiffness: s}}));

export type ElementoSkylab =
  | {tipo: 'chatarra'; x: number; y?: number; esc?: number; rot?: number; de_y?: number; de_x?: number; dur?: number; humo?: boolean; quieta?: boolean}
  | {tipo: 'agujero'; x: number; y?: number; r?: number}
  | {tipo: 'estacion'; de: [number, number]; a: [number, number]; dur?: number; esc?: number; arde?: boolean; rompe?: Marca}
  | {tipo: 'lluvia'; n?: number; dur?: number; suelo_y?: number; semilla?: number}
  | {tipo: 'multa'; x?: number; y?: number; esc?: number; titulo?: string; filas?: string[]; importe?: string; pagado?: Marca; amarillea?: Marca}
  | {tipo: 'paraguas'; x: number; y: number; esc?: number; gira?: Marca}
  | {tipo: 'canguro'; de_x: number; a_x: number; y?: number; esc?: number; dur?: number};

export const TIPOS_SKYLAB = new Set(['chatarra', 'agujero', 'estacion', 'lluvia', 'multa', 'paraguas', 'canguro']);
export const MUNDO_SKYLAB = new Set(['chatarra', 'paraguas', 'canguro']);

export type CtxSkylab = {R: (m: string) => number; suelo: number};

// placa de metal centrada en (0,0), unos 260 × 170
const Placa: React.FC = () => (
  <g>
    <path d="M -130 -60 L 40 -90 L 120 -40 L 135 50 L 20 85 L -110 70 L -140 10 Z" fill="#B9C0C7" stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -100 -40 L 30 -62 L 90 -25" fill="none" stroke="#E8ECEF" strokeWidth={8} strokeLinecap="round" />
    {[[-95, -30], [-40, -42], [20, -55], [100, 30], [10, 60], [-90, 50]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={7} fill="#7D858D" stroke={TINTA} strokeWidth={3} />)}
    {/* trozo de panel solar */}
    <g transform="translate(60 -10) rotate(-18)">
      <rect x={0} y={-30} width={110} height={60} fill="#2E5A9C" stroke={TINTA} strokeWidth={6} />
      {[27, 55, 82].map((x) => <line key={x} x1={x} y1={-30} x2={x} y2={30} stroke="#9CC3F0" strokeWidth={3} />)}
      <line x1={0} y1={0} x2={110} y2={0} stroke="#9CC3F0" strokeWidth={3} />
      <path d="M 110 -30 L 125 -10 L 108 5 L 124 30" fill="none" stroke={TINTA} strokeWidth={5} />
    </g>
    <path d="M -60 10 L -20 30 M -30 -10 L 10 15" stroke="#5B636B" strokeWidth={5} strokeLinecap="round" />
  </g>
);

const Fuego: React.FC<{f: number; largo: number; ancho?: number}> = ({f, largo, ancho = 1}) => (
  <g>
    <path d={`M 0 ${-60 * ancho} Q ${-largo * 0.5} ${-70 * ancho} ${-largo} 0 Q ${-largo * 0.5} ${70 * ancho} 0 ${60 * ancho} Z`} fill="#FFB23E" opacity={0.75} />
    <path d={`M 0 ${-36 * ancho} Q ${-largo * 0.35} ${-40 * ancho} ${-largo * 0.6} 0 Q ${-largo * 0.35} ${40 * ancho} 0 ${36 * ancho} Z`} fill="#FFF1A8" />
    <circle r={(90 + Math.sin(f * 1.3) * 8) * ancho} fill="#FF8A2A" opacity={0.45} />
  </g>
);

const Humo: React.FC<{f: number; x: number; y: number; esc: number}> = ({f, x, y, esc}) => (
  <g>
    {[0, 1, 2, 3].map((k) => {
      const t = ((f + k * 11) % 44) / 44;
      return <circle key={k} cx={x + Math.sin(t * 6 + k) * 18 * esc} cy={y - t * 220 * esc} r={(18 + t * 40) * esc} fill="#8E8A86" opacity={0.55 * (1 - t)} />;
    })}
  </g>
);

const Estacion: React.FC = () => (
  // cuerpo cilíndrico, módulo con escudo y un panel solar en ala; ~520 de largo
  <g>
    <rect x={-200} y={-55} width={300} height={110} rx={18} fill="#D8DCE0" stroke={TINTA} strokeWidth={7} />
    {[-140, -80, -20, 40].map((x) => <line key={x} x1={x} y1={-55} x2={x} y2={55} stroke="#9AA2AA" strokeWidth={4} />)}
    <rect x={100} y={-35} width={110} height={70} rx={10} fill="#C4A86A" stroke={TINTA} strokeWidth={6} />
    <circle cx={230} cy={0} r={22} fill="#9AA2AA" stroke={TINTA} strokeWidth={5} />
    {/* panel solar en ala */}
    <rect x={-170} y={-200} width={200} height={140} fill="#2E5A9C" stroke={TINTA} strokeWidth={6} />
    {[-120, -70, -20].map((x) => <line key={x} x1={x} y1={-200} x2={x} y2={-60} stroke="#9CC3F0" strokeWidth={3} />)}
    <line x1={-170} y1={-130} x2={30} y2={-130} stroke="#9CC3F0" strokeWidth={3} />
    {/* molino de paneles del telescopio */}
    <g transform="translate(155 -70)">
      {[0, 90, 180, 270].map((a) => <rect key={a} x={-12} y={-110} width={24} height={90} fill="#2E5A9C" stroke={TINTA} strokeWidth={4} transform={`rotate(${a + 45})`} />)}
    </g>
  </g>
);

const Canguro: React.FC<{fase: number}> = ({fase}) => (
  <g fill="#5A3E2B" stroke={TINTA} strokeWidth={4} strokeLinejoin="round">
    <path d={`M -90 -20 Q -160 -10 -200 ${10 + fase * 20}`} fill="none" strokeWidth={22} strokeLinecap="round" stroke="#5A3E2B" />
    <ellipse cx={-20} cy={-60} rx={80} ry={56} transform="rotate(-25 -20 -60)" />
    <ellipse cx={50} cy={-150} rx={30} ry={42} />
    <ellipse cx={70} cy={-185} rx={34} ry={20} />
    <path d="M 38 -190 L 30 -240 L 52 -200 Z M 58 -192 L 60 -240 L 72 -198 Z" />
    <path d={`M -10 -10 L ${-30 + fase * 40} 40 L ${20 + fase * 40} 46`} fill="none" strokeWidth={14} strokeLinecap="round" stroke="#5A3E2B" />
    <path d="M 40 -100 L 70 -70" fill="none" strokeWidth={8} strokeLinecap="round" stroke="#5A3E2B" />
    <circle cx={82} cy={-190} r={4} fill={TINTA} />
  </g>
);

export const PiezaSkylab: React.FC<{e: ElementoSkylab; f: number; en: number; fin: number; c: CtxSkylab}> = ({e, f, en, c}) => {
  switch (e.tipo) {
    case 'chatarra': {
      const dur = e.dur ?? 14, esc = e.esc ?? 1;
      const y1 = e.y ?? c.suelo - 40, y0 = e.de_y ?? -300, x0 = e.de_x ?? e.x - 260;
      const a = e.quieta ? 1 : interpolate(f - en, [0, dur], [0, 1], cl);
      const x = x0 + (e.x - x0) * a, y = y0 + (y1 - y0) * a * a;
      const tras = e.quieta ? 99 : f - en - dur;
      const bote = tras >= 0 ? Math.sin(Math.min(tras, 12) / 12 * Math.PI) * 18 * Math.max(0, 1 - tras / 12) : 0;
      const ang = Math.atan2(y1 - y0, e.x - x0) * 180 / Math.PI;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {tras < 0 && <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${esc})`}><Fuego f={f} largo={420} /></g>}
          {tras >= 0 && tras < 20 && Array.from({length: 10}, (_, k) => {
            const an = -Math.PI / 2 + (azar(k + 70) - 0.5) * 2.6, v = 10 + azar(k + 71) * 16;
            return <circle key={k} cx={e.x + Math.cos(an) * v * tras} cy={y1 + 40 * esc + Math.sin(an) * v * tras + 0.8 * tras * tras}
              r={(10 + azar(k + 72) * 12) * esc} fill="#B59A74" stroke={TINTA} strokeWidth={3} opacity={interpolate(tras, [0, 20], [1, 0], cl)} />;
          })}
          {tras >= 0 && (e.humo ?? true) && <Humo f={f} x={e.x} y={y1 - 40 * esc} esc={esc} />}
          <g transform={`translate(${x} ${y - bote}) rotate(${(e.rot ?? -12) + (tras < 0 ? (1 - a) * 200 : 0)}) scale(${esc})`}><Placa /></g>
        </svg>
      );
    }
    case 'agujero': {
      const y = e.y ?? 0, r = e.r ?? 170;
      const s = muelle(f, en, 10, 220);
      const pts = Array.from({length: 14}, (_, k) => {
        const an = Math.PI * (k / 13);
        const rr = r * (0.75 + azar(k + 90) * 0.4) * s;
        return `${e.x + Math.cos(an) * rr * 1.3},${y + Math.sin(an) * rr}`;
      }).join(' ');
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <polygon points={`${e.x - r * 1.3 * s},${y} ${pts} ${e.x + r * 1.3 * s},${y}`} fill="#0E1838" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
          {Array.from({length: 9}, (_, k) => (
            <circle key={k} cx={e.x + (azar(k + 100) - 0.5) * r * 2 * s} cy={y + azar(k + 101) * r * 0.6 * s} r={3 + azar(k + 102) * 3} fill="#FFF6C8"
              opacity={0.5 + 0.5 * Math.sin(f / 5 + k)} />
          ))}
          {[[-1, 0.4], [1, 0.6], [-0.4, 1]].map(([dx, dy], k) => (
            <path key={k} d={`M ${e.x + dx * r * 0.9 * s} ${y + dy * r * 0.6 * s} l ${dx * 70 * s} ${40 * s} l ${dx * 10} ${40 * s}`} stroke={TINTA} strokeWidth={5} fill="none" />
          ))}
        </svg>
      );
    }
    case 'estacion': {
      const dur = e.dur ?? 120, esc = e.esc ?? 0.6;
      const [x0, y0] = e.de, [x1, y1] = e.a;
      const a = interpolate(f - en, [0, dur], [0, 1], cl);
      const x = x0 + (x1 - x0) * a, y = y0 + (y1 - y0) * a;
      const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      const tr = e.rompe ? f - c.R(e.rompe) : -1;
      if (tr < 0) {
        return (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
            {e.arde && <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${esc * 2.2})`}><Fuego f={f} largo={700} ancho={1.6} /></g>}
            <g transform={`translate(${x} ${y}) rotate(${ang * 0.4 + Math.sin(f / 9) * 4}) scale(${esc})`}><Estacion /></g>
          </svg>
        );
      }
      // se parte: 7 trozos que salen despedidos con estela
      const fl = interpolate(tr, [0, 2, 10], [0, 1, 0], cl);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {Array.from({length: 7}, (_, k) => {
            const an = (azar(k + 120) - 0.5) * 1.6 + Math.PI * 0.15, v = 9 + azar(k + 121) * 10;
            const px = x + Math.cos(an) * v * tr, py = y + Math.sin(an) * v * tr + 0.25 * tr * tr;
            const g = Math.atan2(Math.sin(an) * v + 0.5 * tr, Math.cos(an) * v) * 180 / Math.PI;
            return (
              <g key={k} transform={`translate(${px} ${py})`}>
                <g transform={`rotate(${g}) scale(${0.35 + azar(k + 122) * 0.3})`}><Fuego f={f + k} largo={360} /></g>
                <g transform={`rotate(${tr * (6 + k)}) scale(${0.25 + azar(k + 123) * 0.2})`}><Placa /></g>
              </g>
            );
          })}
          {fl > 0 && <circle cx={x} cy={y} r={260} fill="#FFF6C8" opacity={fl} />}
        </svg>
      );
    }
    case 'lluvia': {
      const n = e.n ?? 9, dur = e.dur ?? 90, sy = e.suelo_y ?? c.suelo - 20, sem = e.semilla ?? 1;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {Array.from({length: n}, (_, k) => {
            const t0 = (dur * k) / n + azar(k * 3 + sem) * 8, cae = 18;
            const t = f - en - t0;
            if (t < 0) return null;
            const xf = 80 + azar(k * 3 + sem + 1) * 920, x0 = xf - 220;
            const esc = 0.3 + azar(k * 3 + sem + 2) * 0.25;
            if (t < cae) {
              const a = t / cae, x = x0 + (xf - x0) * a, y = -120 + (sy + 120) * a;
              return <g key={k} transform={`translate(${x} ${y})`}><g transform={`rotate(76) scale(${esc})`}><Fuego f={f + k} largo={380} /></g>
                <g transform={`rotate(${t * 20}) scale(${esc})`}><Placa /></g></g>;
            }
            const tt = t - cae;
            return (
              <g key={k}>
                {tt < 16 && <circle cx={xf} cy={sy} r={(30 + tt * 8) * esc * 2} fill="#C9B08A" opacity={interpolate(tt, [0, 16], [0.8, 0], cl)} />}
                <Humo f={f + k * 7} x={xf} y={sy - 20} esc={esc} />
                <g transform={`translate(${xf} ${sy}) rotate(${-10 + k * 9}) scale(${esc})`}><Placa /></g>
              </g>
            );
          })}
        </svg>
      );
    }
    case 'multa': {
      const s = muelle(f, en, 11, 160), esc = (e.esc ?? 1) * s;
      const x = e.x ?? 540, y = e.y ?? 720;
      const vieja = e.amarillea ? interpolate(f - c.R(e.amarillea), [0, 45], [0, 1], cl) : 0;
      const papel = vieja > 0 ? `rgb(${255 - vieja * 20}, ${250 - vieja * 40}, ${235 - vieja * 110})` : '#FFFAEB';
      const tp = e.pagado ? f - c.R(e.pagado) : -1;
      const sp = tp >= 0 ? spring({frame: tp, fps: FPS, config: {damping: 9, stiffness: 200}}) : 0;
      const filas = e.filas ?? ['A: LA NASA', 'MOTIVO: TIRAR BASURA'];
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) rotate(${-4 + Math.sin(f / 20) * 1.5}) scale(${esc})`}>
            <rect x={-330} y={-250} width={660} height={500} rx={10} fill={papel} stroke={TINTA} strokeWidth={8} />
            <rect x={-330} y={-250} width={660} height={110} rx={10} fill="#D2463A" stroke={TINTA} strokeWidth={8} />
            <text x={0} y={-172} textAnchor="middle" style={fuente} fontSize={76} fill="#FFFFFF">{e.titulo ?? 'MULTA'}</text>
            {filas.map((t, k) => <text key={k} x={-290} y={-70 + k * 72} style={fuente} fontSize={44} fill={TINTA}>{t}</text>)}
            <line x1={-290} y1={100} x2={290} y2={100} stroke={TINTA} strokeWidth={4} strokeDasharray="14 10" />
            <text x={0} y={200} textAnchor="middle" style={fuente} fontSize={110} fill="#D2463A">{e.importe ?? '400 $'}</text>
            {vieja > 0 && <path d="M 260 -250 L 330 -250 L 330 -180 Z" fill="#E2CF9A" stroke={TINTA} strokeWidth={4} opacity={vieja} />}
            {sp > 0 && (
              <g transform={`rotate(-14) scale(${2.4 - 1.4 * sp})`} opacity={Math.min(1, sp * 1.5)}>
                <rect x={-250} y={-80} width={500} height={150} rx={18} fill="none" stroke="#2E9E5B" strokeWidth={14} />
                <text x={0} y={30} textAnchor="middle" style={fuente} fontSize={110} fill="#2E9E5B">PAGADO</text>
              </g>
            )}
          </g>
        </svg>
      );
    }
    case 'paraguas': {
      const esc = e.esc ?? 1;
      const g = e.gira ? interpolate(f - c.R(e.gira), [0, 6], [0, 1], cl) : 0;
      const curva = -70 + g * 150; // -70 abierto, +80 dado la vuelta
      const tiembla = g > 0 ? Math.sin(f * 1.7) * 6 * (1 - g * 0.5) : Math.sin(f / 12) * 2;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${e.y}) rotate(${tiembla}) scale(${esc})`}>
            <path d="M 0 0 L 0 230 Q 0 262 -28 262" fill="none" stroke={TINTA} strokeWidth={10} strokeLinecap="round" />
            <path d={`M -170 ${curva * 0.15} Q 0 ${curva * 2} 170 ${curva * 0.15} Q 128 ${curva * 0.15 + 22} 85 ${curva * 0.15} Q 42 ${curva * 0.15 + 22} 0 ${curva * 0.15}
              Q -42 ${curva * 0.15 + 22} -85 ${curva * 0.15} Q -128 ${curva * 0.15 + 22} -170 ${curva * 0.15} Z`}
              fill="#E5484D" stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
            <path d={`M 0 ${curva * 0.95} L -85 ${curva * 0.15} M 0 ${curva * 0.95} L 85 ${curva * 0.15}`} stroke="#B3262C" strokeWidth={5} />
          </g>
        </svg>
      );
    }
    case 'canguro': {
      const dur = e.dur ?? 70, esc = e.esc ?? 0.8;
      const a = interpolate(f - en, [0, dur], [0, 1], cl);
      const x = e.de_x + (e.a_x - e.de_x) * a;
      const salto = Math.abs(Math.sin((f - en) / 7));
      const y = (e.y ?? c.suelo) - salto * 130 * esc;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) scale(${(e.a_x < e.de_x ? -1 : 1) * esc} ${esc})`}><Canguro fase={salto} /></g>
        </svg>
      );
    }
  }
};
