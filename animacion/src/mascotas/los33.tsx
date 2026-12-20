// Piezas del Short 20 v2 (los 33 de la mina San José, Chile 2010), reutilizables para historias de minas, cuevas,
// derrumbes y rescates bajo tierra:
//   sonda_nota · la punta de la sonda sale del agujero de noche, con un papel atado (mundo); sube = empieza a subir
//   mina_corte · corte vertical de la mina (mundo): desierto arriba, rampa en zigzag y el refugio abajo con 33 luces;
//                derrumbe = cae la roca y tapa la rampa; sondas = varias perforaciones bajan y fallan; acierta = la
//                sonda 8 llega al refugio; capsula = la Fénix sube y baja por el pozo; cota = 700 m
//   galeria    · galería de la mina por dentro, a oscuras con lámparas (mundo): fondo para las mascotas
//   nota       · inserto (pantalla, a sangre): el papel con letras rojas; escribe = se escribe; vacia = en blanco
//   atun       · inserto (pantalla): la lata abierta y la cuchara con dos cucharadas
//   fenix      · inserto (pantalla): la cápsula Fénix con la cota de 53 cm
//   rescate    · la boca del pozo de noche con focos y la grúa (mundo); sale = la cápsula sale del pozo
// Todo vectorial y determinista. Los mineros son siluetas sin rasgos (personas reales).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {cl} from './piezas';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const TINTA = '#1B1531';
const ROJO = '#D23A2E';
const suave = Easing.inOut(Easing.cubic);

export type ElementoLos33 =
  | {tipo: 'sonda_nota'; sube?: Marca}
  | {tipo: 'mina_corte'; derrumbe?: Marca; sondas?: Marca; acierta?: Marca; capsula?: Marca; cota?: Marca}
  | {tipo: 'galeria'}
  | {tipo: 'nota'; escribe?: Marca; vacia?: boolean}
  | {tipo: 'atun'}
  | {tipo: 'fenix'; cota?: Marca}
  | {tipo: 'rescate'; sale?: Marca};

export const TIPOS_LOS33 = new Set(['sonda_nota', 'mina_corte', 'galeria', 'nota', 'atun', 'fenix', 'rescate']);
export const MUNDO_LOS33 = new Set(['sonda_nota', 'mina_corte', 'galeria', 'rescate']);

export type CtxLos33 = {R: (m: string) => number};

// pseudoazar determinista
const az = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// polvo en suspensión
const Polvo: React.FC<{f: number; n: number; color: string; op: number; semilla?: number; y0?: number; y1?: number}> = ({f, n, color, op, semilla = 0, y0 = 0, y1 = 1920}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const k = i + semilla * 100;
      const x = (az(k) * 1080 + Math.sin(f / 50 + k) * 40 + f * (0.3 + az(k + 1) * 0.5)) % 1080;
      const y = y0 + ((az(k + 2) * (y1 - y0) + Math.cos(f / 60 + k) * 20) % (y1 - y0));
      return <circle key={i} cx={x} cy={y} r={1.5 + az(k + 3) * 3} fill={color} opacity={op * (0.3 + az(k + 4) * 0.7)} />;
    })}
  </g>
);

// el papel doblado atado a la sonda (coordenadas locales, centro en el origen)
const PapelAtado: React.FC<{f: number}> = ({f}) => {
  const ondea = Math.sin(f / 7) * 4;
  return (
    <g transform={`rotate(${-6 + ondea * 0.5})`}>
      <path d={`M-70,-95 L72,-90 L${78 + ondea},92 L-66,98 Z`} fill="#F3EEDC" stroke={TINTA} strokeWidth={6} />
      <path d="M-62,-30 L70,-26 M-60,40 L74,44" stroke="#D8D0B6" strokeWidth={4} />
      {/* letras rojas que asoman por el doblez */}
      <text x={-56} y={-48} style={{...fuente, fontSize: 30}} fill={ROJO} transform="rotate(2)">ESTAM</text>
      <text x={-56} y={14} style={{...fuente, fontSize: 30}} fill={ROJO} opacity={0.85} transform="rotate(2)">EN EL R</text>
      <text x={-50} y={76} style={{...fuente, fontSize: 30}} fill={ROJO} opacity={0.7} transform="rotate(2)">LOS 3</text>
      {/* cinta que lo sujeta */}
      <rect x={-86} y={-112} width={176} height={30} fill="#7B8A99" opacity={0.85} stroke={TINTA} strokeWidth={4} />
    </g>
  );
};

// ---------- la sonda sale con la nota (mundo) ----------
const SondaNota: React.FC<{f: number; en: number; sube?: number}> = ({f, en, sube}) => {
  const t0 = sube ?? en;
  const k = interpolate(f - t0, [0, 75], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const y = lerp(1040, 780, k) + (k < 1 ? Math.sin(f * 2.3) * 2 : 0);
  const brillo = 0.75 + 0.25 * Math.sin(f / 9);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="l33cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B1030" /><stop offset="1" stopColor="#2A2350" />
        </linearGradient>
        <radialGradient id="l33foco" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#FFF4C8" stopOpacity={0.55 * brillo} /><stop offset="1" stopColor="#FFF4C8" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="l33acero" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5E6B78" /><stop offset="0.35" stopColor="#D5DCE3" /><stop offset="1" stopColor="#47525D" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#l33cielo)" />
      {Array.from({length: 40}, (_, i) => (
        <circle key={i} cx={az(i) * 1080} cy={az(i + 50) * 700} r={1 + az(i + 9) * 2} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(f / 20 + i)} />
      ))}
      {/* cerros del desierto */}
      <path d="M0,1230 L180,1100 L330,1180 L520,1040 L700,1150 L880,1070 L1080,1180 L1080,1920 L0,1920 Z" fill="#3B2A3E" />
      {/* suelo en corte: capas de roca */}
      <rect x={0} y={1380} width={1080} height={540} fill="#8A5A36" />
      {[1470, 1590, 1720, 1840].map((yy, i) => (
        <path key={yy} d={`M0,${yy} ${Array.from({length: 7}, (_, j) => `L${j * 180},${yy + (az(i * 9 + j) - 0.5) * 40}`).join(' ')} L1080,${yy}`} stroke="#6E4428" strokeWidth={10} fill="none" />
      ))}
      {Array.from({length: 26}, (_, i) => (
        <ellipse key={i} cx={az(i + 70) * 1080} cy={1420 + az(i + 80) * 480} rx={12 + az(i + 90) * 26} ry={8 + az(i + 95) * 14} fill="#5C3A24" opacity={0.6} />
      ))}
      <path d="M0,1380 L1080,1380" stroke={TINTA} strokeWidth={8} />
      {/* el agujero */}
      <rect x={490} y={1380} width={100} height={540} fill="#1A0F12" />
      <ellipse cx={540} cy={1380} rx={92} ry={22} fill="#120A0C" stroke={TINTA} strokeWidth={6} />
      {/* foco de obra */}
      <rect width={1080} height={1920} fill="url(#l33foco)" />
      {/* la sonda */}
      <g transform={`translate(540 ${y})`}>
        <rect x={-34} y={-760} width={68} height={760} fill="url(#l33acero)" stroke={TINTA} strokeWidth={6} />
        {[-620, -380, -140].map((yy) => <rect key={yy} x={-42} y={yy} width={84} height={26} rx={6} fill="#6B7783" stroke={TINTA} strokeWidth={5} />)}
        {/* martillo de la punta */}
        <path d="M-56,0 L56,0 L46,110 L-46,110 Z" fill="#4A535C" stroke={TINTA} strokeWidth={7} />
        {[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={118} r={10} fill="#B8C2CC" stroke={TINTA} strokeWidth={4} />)}
        <g transform="translate(0 -240) scale(1.9)"><PapelAtado f={f} /></g>
      </g>
      <Polvo f={f} n={40} color="#FBE3B8" op={0.5} y0={500} y1={1400} />
      {/* tierra que cae al salir */}
      {Array.from({length: 10}, (_, i) => {
        const tt = ((f - t0) * 1.2 + i * 9) % 40;
        return k > 0.05 && k < 0.98 ? <circle key={i} cx={540 + (az(i) - 0.5) * 60} cy={y + 120 + tt * 3} r={4 + az(i + 3) * 4} fill="#6E4428" opacity={1 - tt / 40} /> : null;
      })}
    </svg>
  );
};

// ---------- corte de la mina (mundo) ----------
const SUP = 330; // línea del suelo
const REF = {x: 560, y: 1600, w: 300, h: 130}; // el refugio
// rampa en zigzag: puntos de la galería desde la boca hasta el refugio
const RAMPA = [[170, SUP], [880, 520], [220, 720], [860, 920], [240, 1120], [840, 1320], [300, 1480], [REF.x, REF.y]] as const;
const SONDAS = [{x: 380, fin: 1250, desv: -60}, {x: 470, fin: 1380, desv: 50}, {x: 700, fin: 1430, desv: 70}, {x: 760, fin: 1300, desv: -40}, {x: 640, fin: 1500, desv: 40}];

const MinaCorte: React.FC<{e: Extract<ElementoLos33, {tipo: 'mina_corte'}>; f: number; c: CtxLos33}> = ({e, f, c}) => {
  const m = (x?: Marca) => (x === undefined ? undefined : c.R(x));
  const d0 = m(e.derrumbe);
  const der = d0 === undefined ? 0 : interpolate(f - d0, [0, 24], [0, 1], cl);
  const tapado = d0 !== undefined && f >= d0;
  const temblor = d0 === undefined ? 0 : interpolate(f - d0, [0, 6, 40], [0, 14, 0], cl) * Math.sin(f * 2.7);
  const s0 = m(e.sondas);
  const a0 = m(e.acierta);
  const c0 = m(e.capsula);
  const ct = m(e.cota);
  const kc = ct === undefined ? 0 : interpolate(f - ct, [0, 30], [0, 1], cl);
  const luces = 0.7 + 0.3 * Math.sin(f / 11);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="l33roca" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A86E42" /><stop offset="0.5" stopColor="#7A4A2E" /><stop offset="1" stopColor="#4A2C1E" />
        </linearGradient>
        <linearGradient id="l33dia" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5FA8D8" /><stop offset="1" stopColor="#F2D3A0" />
        </linearGradient>
        <radialGradient id="l33ref" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE7A0" stopOpacity={0.55 * luces} /><stop offset="1" stopColor="#FFE7A0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <g transform={`translate(${temblor} ${temblor * 0.4})`}>
        {/* cielo del desierto y cerros */}
        <rect x={-40} y={-40} width={1160} height={SUP + 40} fill="url(#l33dia)" />
        <path d={`M-40,${SUP} L120,250 L260,290 L420,200 L600,280 L780,210 L960,270 L1120,230 L1120,${SUP} Z`} fill="#C98B55" stroke={TINTA} strokeWidth={6} />
        {/* campamento arriba: grúa y casetas */}
        <g transform={`translate(780 ${SUP})`}>
          <path d="M-40,0 L0,-120 L40,0 M-20,-60 L20,-60" stroke={TINTA} strokeWidth={8} fill="none" />
          <rect x={60} y={-46} width={90} height={46} fill="#F4F1EA" stroke={TINTA} strokeWidth={5} />
          <rect x={-170} y={-40} width={80} height={40} fill="#E5A23B" stroke={TINTA} strokeWidth={5} />
        </g>
        {/* roca */}
        <rect x={-40} y={SUP} width={1160} height={1960 - SUP} fill="url(#l33roca)" />
        {Array.from({length: 9}, (_, i) => {
          const yy = SUP + 120 + i * 175;
          return <path key={i} d={`M-40,${yy} ${Array.from({length: 8}, (_, j) => `L${j * 160},${yy + (az(i * 13 + j) - 0.5) * 50}`).join(' ')} L1120,${yy}`} stroke="#5E3A24" strokeWidth={8} fill="none" opacity={0.6} />;
        })}
        <path d={`M-40,${SUP} L1120,${SUP}`} stroke={TINTA} strokeWidth={8} />
        {/* la rampa (galería) */}
        <path d={RAMPA.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')} stroke="#2A1810" strokeWidth={46} fill="none" strokeLinejoin="round" />
        <path d={RAMPA.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')} stroke="#3C2418" strokeWidth={30} fill="none" strokeLinejoin="round" />
        {/* el derrumbe tapa la rampa a media altura */}
        {tapado ? (
          <g>
            {Array.from({length: 14}, (_, i) => {
              const cx = lerp(860, 220, 0.25 + az(i) * 0.5);
              const cy0 = lerp(920, 720, 0.25 + az(i) * 0.5) - 260;
              const cy = lerp(cy0, lerp(920, 720, 0.25 + az(i) * 0.5) + (az(i + 4) - 0.5) * 30, Easing.in(Easing.quad)(der));
              return <path key={i} d={`M${cx - 26},${cy} L${cx - 10},${cy - 24} L${cx + 24},${cy - 18} L${cx + 30},${cy + 12} L${cx},${cy + 26} Z`} fill={i % 2 ? '#6B4630' : '#8E6040'} stroke={TINTA} strokeWidth={4} />;
            })}
            {Array.from({length: 9}, (_, i) => {
              const a = az(i + 30) * Math.PI * 2;
              const d = lerp(10, 130 + az(i + 31) * 90, Easing.out(Easing.quad)(der));
              return <circle key={`p${i}`} cx={540 + Math.cos(a) * d} cy={820 + Math.sin(a) * d * 0.6} r={lerp(14, 50 + az(i + 32) * 30, der)} fill="#D8B48A" opacity={0.55 * (1 - der * 0.75)} />;
            })}
          </g>) : null}
        {/* pozo de rescate (cuando sube la cápsula) */}
        {c0 !== undefined ? (
          <g>
            <rect x={REF.x - 22} y={SUP} width={44} height={REF.y - SUP} fill="#1A0F12" stroke={TINTA} strokeWidth={4} />
            {(() => {
              const ciclo = 70;
              const p = ((f - c0) % ciclo + ciclo) % ciclo / ciclo;
              const sube = p < 0.5 ? p * 2 : 2 - p * 2;
              const yc = lerp(REF.y - 60, SUP + 40, suave(sube));
              return (
                <g transform={`translate(${REF.x} ${yc})`}>
                  <rect x={-20} y={-48} width={40} height={96} rx={18} fill="#F4F1EA" stroke={TINTA} strokeWidth={5} />
                  <rect x={-20} y={-10} width={40} height={16} fill={ROJO} />
                  <circle cx={0} cy={-56} r={6} fill="#FFE75A" />
                </g>);
            })()}
          </g>) : null}
        {/* las sondas que bajan y fallan */}
        {s0 !== undefined ? SONDAS.map((s, i) => {
          const k = interpolate(f - s0 - i * 14, [0, 40], [0, 1], cl);
          if (k <= 0) return null;
          const fy = lerp(SUP, s.fin, k);
          const fx = s.x + s.desv * k * k;
          return (
            <g key={i}>
              <path d={`M${s.x},${SUP} Q${s.x},${(SUP + fy) / 2} ${fx},${fy}`} stroke="#D5DCE3" strokeWidth={8} fill="none" strokeDasharray="22 10" />
              {k >= 1 ? <g transform={`translate(${fx} ${fy})`}><path d="M-16,-16 L16,16 M16,-16 L-16,16" stroke={ROJO} strokeWidth={9} strokeLinecap="round" /></g> : <circle cx={fx} cy={fy} r={9} fill="#D5DCE3" />}
            </g>);
        }) : null}
        {/* la sonda 8 acierta */}
        {a0 !== undefined ? (() => {
          const k = interpolate(f - a0, [0, 36], [0, 1], {...cl, easing: Easing.in(Easing.quad)});
          const fy = lerp(SUP, REF.y - REF.h / 2, k);
          const flash = interpolate(f - a0, [36, 40, 70], [0, 1, 0], cl);
          return (
            <g>
              <line x1={REF.x + 60} y1={SUP} x2={REF.x + 60} y2={fy} stroke="#FFE75A" strokeWidth={10} />
              <circle cx={REF.x + 60} cy={fy} r={11} fill="#FFE75A" stroke={TINTA} strokeWidth={4} />
              <g transform={`translate(${REF.x + 60} ${SUP - 50})`}>
                <rect x={-34} y={-34} width={68} height={60} rx={12} fill="#FFE75A" stroke={TINTA} strokeWidth={5} />
                <text x={0} y={14} textAnchor="middle" style={{...fuente, fontSize: 40}} fill={TINTA}>8</text>
              </g>
              <circle cx={REF.x + 60} cy={REF.y - REF.h / 2} r={lerp(10, 160, flash)} fill="#FFF7D6" opacity={flash * 0.8} />
            </g>);
        })() : null}
        {/* el refugio con las 33 luces */}
        <ellipse cx={REF.x} cy={REF.y} rx={REF.w} ry={REF.h * 1.4} fill="url(#l33ref)" />
        <rect x={REF.x - REF.w / 2} y={REF.y - REF.h / 2} width={REF.w} height={REF.h} rx={40} fill="#2E1C14" stroke={TINTA} strokeWidth={7} />
        {Array.from({length: 33}, (_, i) => {
          const col = i % 11;
          const fil = Math.floor(i / 11);
          const x = REF.x - 120 + col * 24;
          const y = REF.y - 30 + fil * 28;
          return <circle key={i} cx={x} cy={y} r={6} fill="#FFE27A" opacity={0.6 + 0.4 * Math.sin(f / 8 + i * 1.7)} />;
        })}
        {/* cota de 700 m */}
        {kc > 0 ? (
          <g opacity={kc}>
            <line x1={200} y1={SUP} x2={200} y2={lerp(SUP, REF.y, kc)} stroke="#FFFFFF" strokeWidth={8} strokeDasharray="26 14" />
            <path d={`M170,${SUP} L230,${SUP} M170,${REF.y} L230,${REF.y}`} stroke="#FFFFFF" strokeWidth={8} />
            <g transform={`translate(300 ${(SUP + REF.y) / 2 + 200})`}>
              <rect x={-80} y={-58} width={200} height={100} rx={22} fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
              <text x={20} y={16} textAnchor="middle" style={{...fuente, fontSize: 54}} fill={TINTA}>700 m</text>
            </g>
          </g>) : null}
        <Polvo f={f} n={30} color="#F2D3A0" op={0.35 + der * 0.4} y0={SUP} y1={1920} semilla={2} />
      </g>
    </svg>
  );
};

// ---------- galería por dentro (mundo): fondo de las mascotas ----------
const Galeria: React.FC<{f: number}> = ({f}) => {
  const vaiven = Math.sin(f / 30) * 3;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <radialGradient id="l33gal" cx="0.5" cy="0.45" r="0.7">
          <stop offset="0" stopColor="#6A4630" /><stop offset="0.6" stopColor="#2E1C14" /><stop offset="1" stopColor="#120A08" />
        </radialGradient>
        <radialGradient id="l33lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE7A0" stopOpacity={0.5} /><stop offset="1" stopColor="#FFE7A0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#l33gal)" />
      {/* bóveda de roca */}
      <path d="M0,0 L1080,0 L1080,520 Q820,300 540,320 Q260,300 0,520 Z" fill="#24150F" />
      {Array.from({length: 20}, (_, i) => (
        <path key={i} d={`M${az(i) * 1080},${1100 + az(i + 3) * 700} l${20 + az(i + 5) * 40},-${10 + az(i + 6) * 20} l${20 + az(i + 7) * 30},${16} z`} fill="#3A2418" opacity={0.8} />
      ))}
      {/* entibado de madera, en perspectiva */}
      {[{x: 120, s: 1}, {x: 300, s: 0.6}, {x: 410, s: 0.38}].map(({x, s}, i) => (
        <g key={i}>
          <rect x={x - 30 * s} y={560 - 200 * s} width={60 * s} height={1500 * s} fill="#7A5232" stroke={TINTA} strokeWidth={6 * s + 2} />
          <rect x={1080 - x - 30 * s} y={560 - 200 * s} width={60 * s} height={1500 * s} fill="#7A5232" stroke={TINTA} strokeWidth={6 * s + 2} />
          <rect x={x - 40 * s} y={560 - 230 * s} width={1080 - 2 * x + 80 * s} height={56 * s} fill="#8A6038" stroke={TINTA} strokeWidth={6 * s + 2} />
        </g>
      ))}
      {/* lámparas colgando */}
      {[300, 540, 780].map((x, i) => (
        <g key={x} transform={`translate(${x} ${360 + i * 20}) rotate(${vaiven * (i % 2 ? 1 : -1)})`}>
          <ellipse cx={0} cy={60} rx={170} ry={170} fill="url(#l33lamp)" />
          <line x1={0} y1={0} x2={0} y2={50} stroke={TINTA} strokeWidth={4} />
          <circle cx={0} cy={60} r={14} fill="#FFE27A" />
        </g>
      ))}
      {/* raíles en el suelo */}
      <path d="M380,1920 L500,1180 M700,1920 L580,1180" stroke="#5A5F66" strokeWidth={10} />
      {Array.from({length: 7}, (_, i) => {
        const y = 1200 + i * i * 16;
        const w = 60 + i * 30;
        return <line key={i} x1={540 - w} y1={y} x2={540 + w} y2={y} stroke="#4A3020" strokeWidth={8 + i} />;
      })}
      <Polvo f={f} n={34} color="#F2D3A0" op={0.35} semilla={5} />
    </svg>
  );
};

// ---------- la nota (pantalla, a sangre) ----------
const LINEAS = ['ESTAMOS BIEN', 'EN EL REFUGIO', 'LOS 33'];
const Nota: React.FC<{f: number; en: number; escribe?: number; vacia?: boolean}> = ({f, en, escribe, vacia}) => {
  const op = interpolate(f - en, [0, 6], [0, 1], cl);
  const t = escribe === undefined ? 999 : f - escribe;
  const total = LINEAS.join('').length;
  const n = Math.floor(interpolate(t, [0, 55], [0, total], cl));
  let resto = n;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <g transform={`translate(540 960) scale(${1 + (f - en) * 0.0008}) translate(-540 -960)`}>
        <rect width={1080} height={1920} fill="#2A1C16" />
        <g transform="translate(540 700) rotate(-3)">
          <rect x={-430} y={-470} width={860} height={940} fill="#F3EEDC" stroke={TINTA} strokeWidth={10} />
          {/* pliegues del papel */}
          <path d="M-430,-150 L430,-140 M-430,170 L430,180 M0,-470 L6,470" stroke="#D9D0B4" strokeWidth={6} />
          {Array.from({length: 11}, (_, i) => <line key={i} x1={-400} y1={-400 + i * 80} x2={400} y2={-400 + i * 80} stroke="#BFD3E3" strokeWidth={3} />)}
          {!vacia ? LINEAS.map((l, i) => {
            const vis = l.slice(0, Math.max(0, resto));
            resto -= l.length;
            return (
              <text key={i} x={-370} y={-250 + i * 190} style={{fontFamily: 'Inter', fontWeight: 800, fontSize: i === 2 ? 150 : 90, letterSpacing: 1}}
                fill={ROJO} transform={`rotate(${(i - 1) * 1.5})`}>{vis}</text>);
          }) : (
            <g>
              <text x={0} y={-60} textAnchor="middle" style={{...fuente, fontSize: 150}} fill="#C9BFA2">¿ … ?</text>
              <g transform={`translate(240 ${60 + Math.sin(f / 6) * 8}) rotate(35)`}>
                <rect x={-14} y={-150} width={28} height={190} rx={8} fill={ROJO} stroke={TINTA} strokeWidth={5} />
                <path d="M-14,40 L0,74 L14,40 Z" fill="#F3EEDC" stroke={TINTA} strokeWidth={5} />
              </g>
            </g>)}
          <rect x={-120} y={-500} width={240} height={60} fill="#7B8A99" opacity={0.7} stroke={TINTA} strokeWidth={4} />
        </g>
      </g>
    </svg>
  );
};

// ---------- la lata de atún (pantalla) ----------
const Atun: React.FC<{f: number; en: number}> = ({f, en}) => {
  const op = interpolate(f - en, [0, 6], [0, 1], cl);
  const t = f - en;
  const cuch = interpolate(t, [10, 30, 45, 65], [0, 1, 1, 0], cl);
  const n = t > 35 ? 2 : t > 15 ? 1 : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <g transform={`translate(540 960) scale(${1 + t * 0.0012}) translate(-540 -960)`}>
        <rect width={1080} height={1920} fill="#1E140F" />
        <ellipse cx={540} cy={1100} rx={600} ry={360} fill="#FFE7A0" opacity={0.18} />
        <rect x={0} y={1180} width={1080} height={740} fill="#5C3A24" />
        {/* la lata abierta */}
        <g transform="translate(540 1140)">
          <path d="M-220,0 L-220,170 Q0,230 220,170 L220,0" fill="#B9C3CC" stroke={TINTA} strokeWidth={8} />
          {[40, 90, 140].map((y) => <path key={y} d={`M-220,${y} Q0,${y + 55} 220,${y}`} stroke="#8D98A3" strokeWidth={5} fill="none" />)}
          <ellipse cx={0} cy={0} rx={220} ry={64} fill="#D9DEE3" stroke={TINTA} strokeWidth={8} />
          <ellipse cx={0} cy={6} rx={190} ry={50} fill="#C98A5A" />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-150 + i * 36},${-4 + (i % 3) * 10} q14,-10 28,0`} stroke="#A86A40" strokeWidth={5} fill="none" />)}
          {/* tapa levantada */}
          <g transform="translate(-200 -20) rotate(-58)">
            <ellipse cx={200} cy={0} rx={210} ry={60} fill="#D9DEE3" stroke={TINTA} strokeWidth={7} />
          </g>
        </g>
        {/* la cuchara */}
        <g transform={`translate(${lerp(820, 600, cuch)} ${lerp(820, 1080, cuch)}) rotate(${lerp(-30, -60, cuch)})`}>
          <rect x={-14} y={-260} width={28} height={250} rx={12} fill="#D5DCE3" stroke={TINTA} strokeWidth={6} />
          <ellipse cx={0} cy={30} rx={48} ry={64} fill="#D5DCE3" stroke={TINTA} strokeWidth={7} />
          {cuch > 0.6 ? <ellipse cx={0} cy={34} rx={34} ry={40} fill="#C98A5A" /> : null}
        </g>
        {/* las dos cucharadas */}
        <g transform="translate(540 1560)">
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${(i - 0.5) * 220} 0)`} opacity={n > i ? 1 : 0.2}>
              <ellipse cx={0} cy={0} rx={70} ry={90} fill="#D5DCE3" stroke={TINTA} strokeWidth={7} />
              <ellipse cx={0} cy={6} rx={50} ry={60} fill="#C98A5A" />
            </g>))}
        </g>
      </g>
    </svg>
  );
};

// ---------- la cápsula Fénix (pantalla) ----------
const Fenix: React.FC<{f: number; en: number; cota?: number}> = ({f, en, cota}) => {
  const op = interpolate(f - en, [0, 6], [0, 1], cl);
  const kc = interpolate(f - (cota ?? en + 20), [0, 24], [0, 1], cl);
  const gira = Math.sin(f / 25) * 3;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, opacity: op}}>
      <g transform={`translate(540 960) scale(${1 + (f - en) * 0.0008}) translate(-540 -960)`}>
        <rect width={1080} height={1920} fill="#141B3A" />
        <ellipse cx={540} cy={980} rx={480} ry={820} fill="#FFF4C8" opacity={0.1} />
        <g transform={`translate(540 980) rotate(${gira})`}>
          {/* cuerpo */}
          <rect x={-150} y={-560} width={300} height={1120} rx={140} fill="#F4F1EA" stroke={TINTA} strokeWidth={10} />
          {/* franjas de la bandera de Chile */}
          <rect x={-150} y={-120} width={300} height={90} fill="#D52B1E" />
          <rect x={-150} y={-210} width={110} height={90} fill="#0039A6" />
          <path d="M-95,-185 l8,22 l23,0 l-18,14 l7,22 l-20,-13 l-20,13 l7,-22 l-18,-14 l23,0 z" fill="#FFFFFF" />
          {/* rejilla con la silueta dentro */}
          <rect x={-110} y={0} width={220} height={420} rx={30} fill="#2A3248" stroke={TINTA} strokeWidth={7} />
          {Array.from({length: 7}, (_, i) => <line key={i} x1={-110} y1={30 + i * 56} x2={110} y2={30 + i * 56} stroke="#8D98A3" strokeWidth={4} />)}
          <g opacity={0.9}>
            <circle cx={0} cy={110} r={44} fill="#0E1220" />
            <path d="M-46,84 Q0,40 46,84 L46,96 L-46,96 Z" fill="#E5A23B" />
            <circle cx={0} cy={82} r={8} fill="#FFE27A" />
            <path d="M-60,160 L60,160 L70,400 L-70,400 Z" fill="#0E1220" />
          </g>
          {/* ruedas guía y gancho */}
          {[-460, 470].map((y) => [-160, 160].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={26} fill="#4A535C" stroke={TINTA} strokeWidth={6} />))}
          <path d="M0,-560 L0,-700" stroke="#8D98A3" strokeWidth={14} />
          <circle cx={0} cy={-560} r={30} fill="#8D98A3" stroke={TINTA} strokeWidth={6} />
        </g>
        {/* cota 53 cm */}
        <g opacity={kc}>
          <line x1={390} y1={1620} x2={lerp(540, 690, kc)} y2={1620} stroke="#FFE75A" strokeWidth={10} />
          <line x1={lerp(540, 390, kc)} y1={1620} x2={540} y2={1620} stroke="#FFE75A" strokeWidth={10} />
          <path d="M390,1590 L390,1650 M690,1590 L690,1650" stroke="#FFE75A" strokeWidth={10} />
          <g transform="translate(540 1730)">
            <rect x={-130} y={-60} width={260} height={104} rx={24} fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
            <text x={0} y={20} textAnchor="middle" style={{...fuente, fontSize: 62}} fill={TINTA}>53 cm</text>
          </g>
        </g>
      </g>
    </svg>
  );
};

// ---------- el rescate de noche (mundo) ----------
const Rescate: React.FC<{f: number; en: number; sale?: number}> = ({f, en, sale}) => {
  const t0 = sale ?? en + 10;
  const k = interpolate(f - t0, [0, 50], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const rueda = (f - t0) * (k < 1 ? 6 : 0);
  const flash = (i: number) => (Math.sin(f * 1.7 + i * 5.1) > 0.93 && k > 0.5 ? 1 : 0);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs>
        <linearGradient id="l33noche" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070B22" /><stop offset="1" stopColor="#2A2350" />
        </linearGradient>
        <radialGradient id="l33focos" cx="0.5" cy="0.6" r="0.55">
          <stop offset="0" stopColor="#FFF4C8" stopOpacity={0.6} /><stop offset="1" stopColor="#FFF4C8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#l33noche)" />
      {Array.from({length: 50}, (_, i) => <circle key={i} cx={az(i + 200) * 1080} cy={az(i + 300) * 800} r={1 + az(i + 9) * 2} fill="#FFFFFF" opacity={0.5} />)}
      <path d="M0,1080 L200,960 L420,1040 L640,930 L860,1010 L1080,950 L1080,1920 L0,1920 Z" fill="#33243A" />
      <rect x={0} y={1320} width={1080} height={600} fill="#6E4A32" />
      <rect width={1080} height={1920} fill="url(#l33focos)" />
      {/* torre de la grúa con la rueda */}
      <g transform="translate(540 1320)">
        <path d="M-150,0 L-40,-640 L40,-640 L150,0" fill="none" stroke="#C9CED4" strokeWidth={16} />
        {[-120, -260, -400, -520].map((y, i) => <line key={y} x1={-150 + (i + 1) * 26} y1={y} x2={150 - (i + 1) * 26} y2={y} stroke="#C9CED4" strokeWidth={10} />)}
        <g transform={`translate(0 -660) rotate(${rueda})`}>
          <circle r={90} fill="none" stroke="#E5A23B" strokeWidth={16} />
          {[0, 60, 120].map((a) => <line key={a} x1={-90 * Math.cos(a * Math.PI / 180)} y1={-90 * Math.sin(a * Math.PI / 180)} x2={90 * Math.cos(a * Math.PI / 180)} y2={90 * Math.sin(a * Math.PI / 180)} stroke="#E5A23B" strokeWidth={10} />)}
        </g>
        <line x1={0} y1={-660} x2={0} y2={lerp(0, -330, k) - 90} stroke="#8D98A3" strokeWidth={6} />
        {/* boca del pozo */}
        <ellipse cx={0} cy={0} rx={110} ry={26} fill="#120A0C" stroke={TINTA} strokeWidth={6} />
        {/* la cápsula sale */}
        <g transform={`translate(0 ${lerp(120, -330, k)})`}>
          <rect x={-50} y={-90} width={100} height={180} rx={46} fill="#F4F1EA" stroke={TINTA} strokeWidth={7} />
          <rect x={-50} y={-14} width={100} height={30} fill="#D52B1E" />
          <rect x={-50} y={-44} width={36} height={30} fill="#0039A6" />
        </g>
        {/* tapa el tramo bajo tierra */}
        <rect x={-130} y={6} width={260} height={600} fill="#6E4A32" />
      </g>
      {/* gente esperando, en silueta, con flashes */}
      {Array.from({length: 22}, (_, i) => {
        const x = 30 + i * 48 + (az(i) - 0.5) * 20;
        const h = 150 + az(i + 40) * 50;
        const salta = k >= 1 ? Math.abs(Math.sin(f / 5 + i)) * 14 : 0;
        return (
          <g key={i} transform={`translate(${x} ${1880 - salta})`}>
            <path d={`M-24,0 L-20,${-h + 40} Q0,${-h + 20} 20,${-h + 40} L24,0 Z`} fill="#0D0A18" />
            <circle cx={0} cy={-h + 14} r={22} fill="#0D0A18" />
            {flash(i) ? <circle cx={14} cy={-h + 30} r={34} fill="#FFFFFF" opacity={0.9} /> : null}
          </g>);
      })}
      {/* banderas */}
      {[180, 900].map((x, i) => (
        <g key={x} transform={`translate(${x} 1560)`}>
          <line x1={0} y1={0} x2={0} y2={-260} stroke="#C9CED4" strokeWidth={8} />
          <g transform={`translate(0 -260) skewY(${Math.sin(f / 9 + i) * 6})`}>
            <rect x={0} y={0} width={150} height={50} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />
            <rect x={0} y={50} width={150} height={50} fill="#D52B1E" stroke={TINTA} strokeWidth={4} />
            <rect x={0} y={0} width={50} height={50} fill="#0039A6" stroke={TINTA} strokeWidth={4} />
          </g>
        </g>
      ))}
    </svg>
  );
};

export const PiezaLos33: React.FC<{e: ElementoLos33; f: number; en: number; fin: number; c: CtxLos33}> = ({e, f, en, c}) => {
  const m = (x?: Marca) => (x === undefined ? undefined : c.R(x));
  switch (e.tipo) {
    case 'sonda_nota': return <SondaNota f={f} en={en} sube={m(e.sube)} />;
    case 'mina_corte': return <MinaCorte e={e} f={f} c={c} />;
    case 'galeria': return <Galeria f={f} />;
    case 'nota': return <Nota f={f} en={en} escribe={m(e.escribe)} vacia={e.vacia} />;
    case 'atun': return <Atun f={f} en={en} />;
    case 'fenix': return <Fenix f={f} en={en} cota={m(e.cota)} />;
    case 'rescate': return <Rescate f={f} en={en} sale={m(e.sale)} />;
    default: return null;
  }
};
