// Piezas del Short 07 (Roy Sullivan, 7 rayos), reutilizables:
//   Bosque        · mundo «bosque»: montañas Blue Ridge, pinos en 3 capas, nubes de tormenta, lluvia y relámpagos lejanos
//   rayo          · relámpago que cae en (x, y) o sobre la cabeza de una mascota, con destello de pantalla y chispas
//   rascacielos   · torre escalonada con aguja (Empire State genérico) para la escala de «23 al año»
//   torre_vigia   · torre de vigilancia de incendios sobre patas; fuego = arde desde esa marca
//   silueta       · silueta de guardabosques (sombrero de campaña) que corre o pesca en una barca
//   vineta        · viñeta de cómic con una silueta a la que un rayo le da en una parte del cuerpo + título
//   chamusca      · gag pegado a la cabeza de una mascota: pelo de punta, hollín, humo y chispas
// Todo vectorial y determinista.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import type {Marca, Quien} from './tipos';

const fuente = {fontFamily: 'Inter'} as const;
const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;

export type ElementoRayo =
  // impactos: marcas en las que cae; quien = cae sobre su cabeza (si no, en x, y); delante = se pinta delante de las mascotas
  | {tipo: 'rayo'; impactos: Marca[]; x?: number; y?: number; quien?: Quien; delante?: boolean; flash?: number; semilla?: number}
  | {tipo: 'rascacielos'; x: number; y?: number; esc?: number}
  | {tipo: 'torre_vigia'; x: number; y?: number; esc?: number; fuego?: Marca}
  | {tipo: 'silueta'; pose: 'corre' | 'pesca'; de_x: number; a_x?: number; y?: number; esc?: number; dur?: number}
  | {tipo: 'vineta'; x: number; y: number; ancho: number; alto: number; rot?: number; titulo: string;
      parte: 'hombro' | 'tobillo' | 'pelo' | 'pecho' | 'pie'; impacto?: Marca}
  | {tipo: 'chamusca'; quien: Quien; hollin?: boolean}
  // nube de tormenta que irrumpe (p. ej. en el estudio): entra desde arriba, llueve y parpadea con los rayos
  | {tipo: 'nube'; x: number; y: number; esc?: number; lluvia?: boolean; destellos?: Marca[]};

export const TIPOS_RAYO = new Set(['rayo', 'rascacielos', 'torre_vigia', 'silueta', 'vineta', 'chamusca', 'nube']);

type Pos = {x: number; cab: number; esc: number};
export type CtxRayo = {R: (m: string) => number; pos: (q: Quien) => Pos; tm: (fr: number) => number; suelo: number};

// zigzag de un relámpago entre (x0, y0) y (x1, y1), con ramas
const zigzag = (x0: number, y0: number, x1: number, y1: number, s: number, n = 11) => {
  const pts: [number, number][] = [];
  for (let k = 0; k <= n; k++) {
    const u = k / n;
    const j = k === 0 || k === n ? 0 : (azar(s + k * 3.1) - 0.5) * 150 * (1 - Math.abs(u - 0.5));
    pts.push([x0 + (x1 - x0) * u + j, y0 + (y1 - y0) * u]);
  }
  return pts;
};
const camino = (p: [number, number][]) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

// --- relámpago con destello ---
export const Rayo: React.FC<{x: number; y: number; impactos: number[]; f: number; flash?: number; semilla?: number}> = (
  {x, y, impactos, f, flash = 0.85, semilla = 1}) => {
  const vivos = impactos.map((t, k) => ({a: f - t, k})).filter(({a}) => a >= -2 && a < 12);
  if (!vivos.length) return null;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      {vivos.map(({a, k}) => {
        const s = semilla * 17 + k * 7 + (a > 4 ? 1 : 0); // el trazo «parpadea» y cambia una vez
        const p = zigzag(x + (azar(s) - 0.5) * 260, -400, x, y, s);
        const rama = zigzag(p[4][0], p[4][1], p[4][0] + (azar(s + 2) > 0.5 ? 1 : -1) * 200, p[4][1] + 330, s + 5, 5);
        const op = a < 0 ? 0.5 : interpolate(a, [0, 2, 3, 4, 6, 12], [1, 1, 0.4, 1, 0.8, 0], cl);
        const flashOp = flash * interpolate(a, [-1, 0, 2, 3, 4, 8], [0, 1, 0.3, 0.8, 0.3, 0], cl);
        return (
          <g key={k}>
            <rect x={-3000} y={-3000} width={7080} height={7920} fill="#F4F7FF" opacity={flashOp * 0.75} />
            <g opacity={op}>
              <path d={camino(p)} stroke="#9FD8FF" strokeWidth={70} fill="none" strokeLinejoin="round" opacity={0.35} />
              <path d={camino(p)} stroke={TINTA} strokeWidth={30} fill="none" strokeLinejoin="round" />
              <path d={camino(p)} stroke="#FFE75A" strokeWidth={20} fill="none" strokeLinejoin="round" />
              <path d={camino(p)} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinejoin="round" />
              <path d={camino(rama)} stroke={TINTA} strokeWidth={16} fill="none" strokeLinejoin="round" />
              <path d={camino(rama)} stroke="#FFE75A" strokeWidth={9} fill="none" strokeLinejoin="round" />
              {/* estallido en el impacto */}
              {a >= 0 && (
                <g transform={`translate(${x} ${y})`}>
                  <circle r={60 + a * 26} fill="none" stroke="#FFE75A" strokeWidth={Math.max(0, 18 - a * 2)} opacity={1 - a / 12} />
                  {Array.from({length: 10}, (_, j) => {
                    const ang = (j / 10) * Math.PI * 2 + azar(s + j);
                    const r0 = 30 + a * 22, r1 = r0 + 50 + azar(s + j + 3) * 60;
                    return <line key={j} x1={Math.cos(ang) * r0} y1={Math.sin(ang) * r0 * 0.7} x2={Math.cos(ang) * r1} y2={Math.sin(ang) * r1 * 0.7}
                      stroke={j % 2 ? '#FFE75A' : '#FFFFFF'} strokeWidth={10} strokeLinecap="round" opacity={1 - a / 12} />;
                  })}
                </g>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
};

// --- mundo: bosque de montaña con tormenta ---
const pinos = (base: number, alto: number, P: number, off: number, s: number, color: string) => {
  const n = Math.ceil(1600 / P) + 3;
  const mod = (v: number) => ((v % P) + P) % P;
  return Array.from({length: n}, (_, k) => {
    const x = -300 + k * P + mod(off) - P + azar(s + k) * P * 0.4;
    const h = alto * (0.75 + 0.5 * azar(s + k + 7));
    const w = h * 0.36;
    return (
      <g key={k} transform={`translate(${x.toFixed(1)} ${base})`}>
        <rect x={-w * 0.06} y={-h * 0.15} width={w * 0.12} height={h * 0.18} fill="#3B2A22" />
        <path d={`M 0 ${-h} L ${w * 0.55} ${-h * 0.55} L ${w * 0.3} ${-h * 0.55} L ${w * 0.8} ${-h * 0.15} L ${-w * 0.8} ${-h * 0.15} ` +
          `L ${-w * 0.3} ${-h * 0.55} L ${-w * 0.55} ${-h * 0.55} Z`} fill={color} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      </g>);
  });
};
const cordillera = (base: number, amp: number, P: number, off: number, s: number) => {
  const pts: string[] = [];
  for (let k = 0; k <= 40; k++) {
    const x = -300 + k * 42;
    const u = (x + off) / P;
    const y = base - amp * (0.55 + 0.3 * Math.sin(u * 2 * Math.PI + s) + 0.15 * Math.sin(u * 5.3 * Math.PI + s * 2));
    pts.push(`${k ? 'L' : 'M'} ${x} ${y.toFixed(1)}`);
  }
  return `${pts.join(' ')} L 1400 2200 L -300 2200 Z`;
};

export const Bosque: React.FC<{luz: string; scroll: number; cx: number; f: number; suelo: number}> = ({luz, scroll, cx, f, suelo}) => {
  const noche = luz === 'noche';
  const hor = suelo - 430;
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  // relámpago lejano cada ~2,5 s (determinista): ilumina el cielo y dibuja un trazo fino
  const ciclo = 74, fase = f % ciclo, n = Math.floor(f / ciclo);
  const lejos = interpolate(fase, [0, 1, 3, 4, 8], [0, 1, 0.3, 0.8, 0], cl) * (azar(n + 3) > 0.25 ? 1 : 0);
  const [c0, c1] = noche ? ['#0E1430', '#2A3358'] : ['#3A4566', '#6F7C99'];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 55%, #8C97A8 75%)`}} />
      <AbsoluteFill style={{background: '#DDE6FF', opacity: lejos * 0.45}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        {lejos > 0.2 && (
          <path d={camino(zigzag(150 + azar(n) * 780, 80, 150 + azar(n + 1) * 780, hor - 120, n * 13, 8))} stroke="#EAF3FF" strokeWidth={6}
            fill="none" opacity={lejos} />
        )}
        {/* nubes de tormenta */}
        {[0, 1, 2, 3].map((k) => {
          const x = ((azar(k) * 1600 + f * (0.6 + k * 0.2) + capa(0.05)) % 1700 + 1700) % 1700 - 300;
          return (
            <g key={k} transform={`translate(${x} ${110 + k * 120})`} opacity={0.92}>
              {[[-110, 10, 130, 55], [0, -20, 160, 75], [120, 5, 130, 60], [40, 30, 220, 50]].map(([dx, dy, rx, ry], j) => (
                <ellipse key={j} cx={dx} cy={dy} rx={rx} ry={ry} fill={noche ? '#232B4A' : '#4A5574'} stroke={TINTA} strokeWidth={4} />
              ))}
            </g>);
        })}
        {/* montañas Blue Ridge (azuladas por capas) */}
        <path d={cordillera(hor - 40, 260, 900, -capa(0.1), 1.2)} fill={noche ? '#2B3A63' : '#5D6F99'} />
        <path d={cordillera(hor + 20, 170, 600, -capa(0.18), 3.4)} fill={noche ? '#25345A' : '#4C6088'} />
        {/* pinos lejanos, medios y cercanos */}
        {pinos(hor + 60, 170, 70, -capa(0.3), 11, noche ? '#1F3A3A' : '#2F5A4A')}
        <rect x={-300} y={hor + 55} width={1700} height={400} fill={noche ? '#1C3030' : '#2C4A3C'} />
        {pinos(hor + 210, 300, 140, -capa(0.55), 23, noche ? '#244A3E' : '#3C7055')}
        {/* suelo: camino embarrado con charcos */}
        <rect x={-300} y={suelo - 140} width={1700} height={900} fill={noche ? '#3A3428' : '#5A4E38'} />
        <path d={`M -300 ${suelo - 140} L 1400 ${suelo - 140}`} stroke={TINTA} strokeWidth={8} />
        {[0, 1, 2, 3].map((k) => {
          const P = 520, x = (((k * 260 - scroll) % P) + P) % P * 2.2 - 200;
          return <ellipse key={k} cx={x} cy={suelo + 60 + k * 40} rx={90 + k * 20} ry={16} fill="#8FA4C2" opacity={0.55} />;
        })}
        {pinos(suelo - 120, 520, 330, -capa(0.85), 41, noche ? '#1E4234' : '#2E6248').filter((_, k) => k % 2 === 0)}
        {/* lluvia */}
        {Array.from({length: 90}, (_, k) => {
          const x = (azar(k) * 1500 + f * 9 - 200) % 1500 - 200;
          const y = ((azar(k + 40) * 2100 + f * 62) % 2100) - 100;
          return <line key={k} x1={x} y1={y} x2={x - 14} y2={y + 52} stroke="#CFE0FF" strokeWidth={3} opacity={0.45} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// --- rascacielos escalonado con aguja (base en y) ---
export const Rascacielos: React.FC<{x: number; y: number; esc?: number; f: number}> = ({x, y, esc = 1, f}) => {
  const tramos: [number, number][] = [[300, 380], [240, 330], [180, 260], [120, 140], [70, 80]]; // [ancho, alto]
  let yy = 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(${x} ${y}) scale(${esc})`}>
        {tramos.map(([w, h], k) => {
          const y0 = yy - h; yy = y0;
          return (
            <g key={k}>
              <rect x={-w / 2} y={y0} width={w} height={h} fill={k % 2 ? '#5B6582' : '#66708F'} stroke={TINTA} strokeWidth={8} />
              {Array.from({length: Math.floor(h / 36)}, (_, r) => Array.from({length: Math.floor(w / 40)}, (__, c) => (
                <rect key={`${r}-${c}`} x={-w / 2 + 12 + c * 40} y={y0 + 10 + r * 36} width={18} height={20}
                  fill={azar(k * 99 + r * 7 + c + Math.floor(f / 40)) > 0.55 ? '#FFE58A' : '#38405A'} />
              )))}
            </g>);
        })}
        <path d={`M -14 ${yy} L 0 ${yy - 240} L 14 ${yy} Z`} fill="#9AA6B8" stroke={TINTA} strokeWidth={7} />
        <circle cx={0} cy={yy - 240} r={9} fill="#FF4D6D" opacity={0.5 + 0.5 * Math.sin(f / 4)} />
      </g>
    </svg>
  );
};
export const cimaRascacielos = (y: number, esc = 1) => y - (380 + 330 + 260 + 140 + 80 + 240) * esc;

// --- torre de vigilancia de incendios (base en y) ---
export const TorreVigia: React.FC<{x: number; y: number; esc?: number; f: number; fuego?: number}> = ({x, y, esc = 1, f, fuego}) => {
  const ardiendo = fuego !== undefined && f >= fuego;
  const a = ardiendo ? f - (fuego as number) : 0;
  const crece = interpolate(a, [0, 20], [0.2, 1], cl);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(${x} ${y}) scale(${esc})`}>
        {/* patas y riostras */}
        {[[-150, -70], [150, 70]].map(([b, t], k) => <line key={k} x1={b} y1={0} x2={t} y2={-640} stroke={TINTA} strokeWidth={26} />)}
        {[[-150, -70], [150, 70]].map(([b, t], k) => <line key={`i${k}`} x1={b} y1={0} x2={t} y2={-640} stroke="#8A6A48" strokeWidth={14} />)}
        {[-120, -280, -440].map((yy, k) => {
          const w = 150 - (80 * -yy) / 640;
          return (
            <g key={k}>
              <line x1={-w} y1={yy} x2={w} y2={yy - 150} stroke={TINTA} strokeWidth={12} />
              <line x1={w} y1={yy} x2={-w} y2={yy - 150} stroke={TINTA} strokeWidth={12} />
              <line x1={-w} y1={yy} x2={w} y2={yy} stroke="#6E5238" strokeWidth={10} />
            </g>);
        })}
        {/* caseta */}
        <rect x={-130} y={-820} width={260} height={180} fill="#B5835A" stroke={TINTA} strokeWidth={10} />
        <rect x={-105} y={-795} width={210} height={80} fill={ardiendo ? '#FFB347' : '#BFE6F5'} stroke={TINTA} strokeWidth={7} />
        <line x1={0} y1={-795} x2={0} y2={-715} stroke={TINTA} strokeWidth={6} />
        <path d="M -160 -820 L 0 -930 L 160 -820 Z" fill="#7A4E34" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
        <line x1={0} y1={-930} x2={0} y2={-990} stroke={TINTA} strokeWidth={8} />
        {/* fuego y humo */}
        {ardiendo && Array.from({length: 7}, (_, k) => {
          const fl = Math.sin(f * 0.9 + k * 1.7);
          const h = (110 + 50 * fl) * crece;
          const fx = -120 + k * 40;
          return (
            <g key={k}>
              <path d={`M ${fx - 34} -820 Q ${fx - 20} ${-820 - h * 0.6} ${fx + fl * 10} ${-820 - h} Q ${fx + 22} ${-820 - h * 0.5} ${fx + 34} -820 Z`}
                fill={k % 2 ? '#FF7A1F' : '#FFB13B'} stroke={TINTA} strokeWidth={5} />
              <path d={`M ${fx - 14} -820 Q ${fx} ${-820 - h * 0.5} ${fx + 14} -820 Z`} fill="#FFE75A" />
            </g>);
        })}
        {ardiendo && Array.from({length: 8}, (_, k) => {
          const vida = ((a + k * 8) % 60) / 60;
          return <circle key={`h${k}`} cx={-40 + Math.sin(k * 2.3) * 60 + vida * 80} cy={-950 - vida * 520} r={40 + vida * 90}
            fill={k % 2 ? '#4B4B55' : '#6A6A74'} opacity={0.7 * (1 - vida) * crece} />;
        })}
      </g>
    </svg>
  );
};

// --- silueta de guardabosques (sombrero de campaña); base en y ---
const Guardabosques: React.FC<{corre: number; color?: string}> = ({corre, color = TINTA}) => {
  const p = Math.sin(corre);
  return (
    <g fill={color} stroke={color} strokeLinecap="round">
      <line x1={0} y1={-150} x2={-50 * p} y2={0} strokeWidth={26} />
      <line x1={0} y1={-150} x2={50 * p} y2={0} strokeWidth={26} />
      <path d="M -40 -300 Q -48 -150 -26 -140 L 26 -140 Q 48 -150 40 -300 Z" />
      <line x1={-30} y1={-280} x2={-30 - 60 * p} y2={-180} strokeWidth={20} />
      <line x1={30} y1={-280} x2={30 + 60 * p} y2={-180} strokeWidth={20} />
      <circle cx={0} cy={-340} r={36} />
      <ellipse cx={0} cy={-370} rx={70} ry={12} />
      <path d="M -36 -372 L -24 -420 L 0 -404 L 24 -420 L 36 -372 Z" />
    </g>);
};
export const Silueta: React.FC<{pose: 'corre' | 'pesca'; deX: number; aX: number; y: number; esc?: number; dur: number; f: number; en: number}> = (
  {pose, deX, aX, y, esc = 1, dur, f, en}) => {
  const a = f - en;
  const x = deX + (aX - deX) * interpolate(a, [0, dur], [0, 1], cl);
  const dir = aX >= deX ? 1 : -1;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(${x} ${y + (pose === 'corre' ? -Math.abs(Math.sin(a * 0.5)) * 14 : 0)}) scale(${dir * esc} ${esc})`}>
        {pose === 'corre' ? <Guardabosques corre={a * 0.5} /> : (
          <g>
            <path d="M -230 -40 L 230 -40 L 180 30 L -180 30 Z" fill={TINTA} />
            <g transform="translate(-40 -40) scale(0.8)"><Guardabosques corre={0} /></g>
            <path d="M -20 -230 Q 160 -420 330 -300" stroke={TINTA} strokeWidth={8} fill="none" />
            <line x1={330} y1={-300} x2={330 + 6 * Math.sin(a / 6)} y2={0} stroke={TINTA} strokeWidth={3} />
          </g>
        )}
      </g>
    </svg>
  );
};

// --- viñeta de cómic: silueta alcanzada por un rayo en una parte del cuerpo ---
const PARTE: Record<string, [number, number]> = {hombro: [34, -285], tobillo: [-40, -12], pelo: [0, -395], pecho: [0, -230], pie: [44, -6]};
export const Vineta: React.FC<{x: number; y: number; ancho: number; alto: number; rot?: number; titulo: string; parte: string;
  f: number; en: number; fin: number; impacto?: number}> = ({x, y, ancho, alto, rot = 0, titulo, parte, f, en, fin, impacto}) => {
  const a = f - en;
  const s = interpolate(a, [0, 6, 10], [0.3, 1.08, 1], cl) * interpolate(f, [fin - 4, fin], [1, 0.85], cl);
  const op = interpolate(a, [0, 3], [0, 1], cl) * interpolate(f, [fin - 4, fin], [1, 0], cl);
  const ti = impacto ?? en + 6;
  const b = f - ti;
  const [px, py] = PARTE[parte] ?? PARTE.pecho;
  const k = Math.min(ancho, alto) / 620;
  const id = `vin${en}`;
  const pesca = parte === 'pecho';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: op}}>
      <svg width={ancho} height={alto} viewBox={`${-ancho / 2} ${-alto / 2} ${ancho} ${alto}`}
        style={{position: 'absolute', left: -ancho / 2, top: -alto / 2, overflow: 'visible', transform: `rotate(${rot}deg) scale(${s})`}}>
        <defs><clipPath id={id}><rect x={-ancho / 2} y={-alto / 2} width={ancho} height={alto} rx={14} /></clipPath></defs>
        <g clipPath={`url(#${id})`}>
          <rect x={-ancho / 2} y={-alto / 2} width={ancho} height={alto} fill={b >= 0 && b < 3 ? '#F4F7FF' : '#2E3A5E'} />
          {Array.from({length: 14}, (_, j) => (
            <line key={j} x1={0} y1={0} x2={Math.cos(j / 14 * 6.283) * 900} y2={Math.sin(j / 14 * 6.283) * 900} stroke="#3C4A74" strokeWidth={26} />
          ))}
          <g transform={`translate(0 ${alto * 0.32}) scale(${k * (pesca ? 1.05 : 1.25)})`}>
            {pesca ? (
              <g>
                <path d="M -260 -30 L 260 -30 L 200 50 L -200 50 Z" fill="#7A5A3A" stroke="#fff" strokeWidth={6} />
                <g transform="translate(-30 -30)"><Guardabosques corre={0} color="#111" /></g>
                <path d="M -10 -250 Q 160 -430 330 -320" stroke="#111" strokeWidth={8} fill="none" />
              </g>
            ) : <Guardabosques corre={0.5} color="#111" />}
            {b >= 0 && (
              <g transform={`translate(${px} ${py})`}>
                <circle r={60 + Math.max(0, 12 - b) * 4} fill="#FFE75A" opacity={0.35 + 0.3 * Math.sin(f / 2)} />
                {Array.from({length: 8}, (_, j) => (
                  <line key={j} x1={Math.cos(j * 0.785) * 40} y1={Math.sin(j * 0.785) * 40} x2={Math.cos(j * 0.785) * 95} y2={Math.sin(j * 0.785) * 95}
                    stroke="#FFE75A" strokeWidth={10} strokeLinecap="round" />
                ))}
              </g>
            )}
          </g>
          {b >= -1 && b < 10 && (() => {
            const ox = px * k * 1.25, oy = alto * 0.32 + py * k * 1.25;
            const p = zigzag(ox + 60, -alto / 2 - 20, ox, oy, en, 7);
            return (
              <g opacity={interpolate(b, [-1, 0, 7, 10], [0.4, 1, 1, 0], cl)}>
                <path d={camino(p)} stroke={TINTA} strokeWidth={22} fill="none" strokeLinejoin="round" />
                <path d={camino(p)} stroke="#FFE75A" strokeWidth={13} fill="none" strokeLinejoin="round" />
              </g>);
          })()}
        </g>
        <rect x={-ancho / 2} y={-alto / 2} width={ancho} height={alto} rx={14} fill="none" stroke="#fff" strokeWidth={16} />
        <rect x={-ancho / 2} y={-alto / 2} width={ancho} height={alto} rx={14} fill="none" stroke={TINTA} strokeWidth={6} />
      </svg>
      <div style={{position: 'absolute', left: 0, top: -alto / 2 + 18, transform: `translate(-50%, 0) rotate(${rot}deg) scale(${s})`,
        ...fuente, fontWeight: 900, fontSize: Math.round(ancho * 0.085), color: TINTA, background: '#FFD23F', padding: '6px 18px',
        border: `5px solid ${TINTA}`, borderRadius: 10, whiteSpace: 'nowrap'}}>{titulo}</div>
    </div>
  );
};

// --- gag: chamuscado (pelo de punta, hollín, humo, chispas) pegado a la cabeza ---
export const Chamusca: React.FC<{x: number; cab: number; esc: number; f: number; en: number; hollin?: boolean}> = (
  {x, cab, esc, f, en, hollin = true}) => {
  const a = f - en;
  const pie = cab + 380 * esc;
  const sale = interpolate(a, [0, 5], [0.2, 1], {...cl, easing: (t) => 1 - (1 - t) ** 3});
  const vib = Math.sin(a * 2.4) * 4;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(${x} ${pie}) scale(${esc})`}>
        {/* pelo de punta: mechones en zigzag desde la coronilla */}
        {Array.from({length: 9}, (_, k) => {
          const ang = -70 + k * 17.5;
          const r = (95 + 40 * azar(k + 3)) * sale;
          const ra = (ang * Math.PI) / 180;
          const bx = Math.sin(ra) * 120, by = -470 - Math.cos(ra) * 40;
          const tx = bx + Math.sin(ra) * r + vib, ty = by - Math.cos(ra) * r;
          const mx = (bx + tx) / 2 + 16 * (k % 2 ? 1 : -1), my = (by + ty) / 2;
          return <path key={k} d={`M ${bx - 14} ${by} L ${mx} ${my} L ${tx} ${ty} L ${mx + 10} ${my + 6} L ${bx + 14} ${by} Z`}
            fill="#2B2350" stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />;
        })}
        {hollin && (
          <g opacity={0.55}>
            <ellipse cx={-80} cy={-300} rx={46} ry={30} fill="#1B1530" />
            <ellipse cx={95} cy={-250} rx={38} ry={26} fill="#1B1530" />
            <ellipse cx={20} cy={-430} rx={60} ry={22} fill="#1B1530" />
          </g>
        )}
        {/* humo que sube */}
        {Array.from({length: 7}, (_, k) => {
          const vida = ((a + k * 9) % 54) / 54;
          return <circle key={k} cx={Math.sin(k * 1.9 + a / 14) * 50 + vida * 40} cy={-560 - vida * 300} r={(26 + vida * 50) * sale}
            fill={k % 2 ? '#5A5A64' : '#7C7C86'} opacity={0.65 * (1 - vida)} />;
        })}
        {/* chispas */}
        {Array.from({length: 6}, (_, k) => {
          const t = ((a + k * 5) % 16) / 16;
          const ang = azar(k + Math.floor((a + k * 5) / 16)) * Math.PI * 2;
          return <path key={`c${k}`} transform={`translate(${Math.cos(ang) * (150 + t * 80)} ${-380 + Math.sin(ang) * (130 + t * 70)}) rotate(${ang * 57})`}
            d="M -12 0 L -2 -4 L 0 -14 L 2 -4 L 12 0 L 2 4 L 0 14 L -2 4 Z" fill="#FFE75A" stroke={TINTA} strokeWidth={2} opacity={1 - t} />;
        })}
      </g>
    </svg>
  );
};


// --- nube de tormenta que irrumpe en cualquier escena ---
export const Nube: React.FC<{x: number; y: number; esc?: number; f: number; en: number; fin: number; lluvia?: boolean; destellos?: number[]}> = (
  {x, y, esc = 1, f, en, fin, lluvia = true, destellos = []}) => {
  const a = f - en;
  const entra = interpolate(a, [0, 7], [-700, 0], {...cl, easing: Easing.out(Easing.back(1.4))});
  const sale = interpolate(f, [fin - 8, fin], [0, -900], cl);
  const vaiven = Math.sin(f / 9) * 10;
  const luz = Math.max(0, ...destellos.map((d) => interpolate(f - d, [-1, 0, 3, 8], [0, 1, 0.4, 0], cl)));
  const bolas: [number, number, number][] = [[-250, 30, 120], [-120, -50, 160], [60, -80, 175], [230, -20, 140], [330, 50, 100], [-20, 60, 150], [160, 70, 130]];
  const gotas = lluvia ? Array.from({length: 36}, (_, j) => {
    const gx = -320 + (j * 97) % 660, per = 18 + (j % 5) * 3, k = ((f + j * 7) % per) / per;
    return <line key={j} x1={gx} y1={140 + k * 900} x2={gx - 14} y2={180 + k * 900} stroke="#7FB6FF" strokeWidth={7} strokeLinecap="round" opacity={0.75} />;
  }) : null;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(${x + vaiven} ${y + entra + sale}) scale(${esc})`}>
        {gotas}
        {bolas.map(([bx, by, r], j) => <circle key={`s${j}`} cx={bx} cy={by + 14} r={r + 14} fill={TINTA} />)}
        {bolas.map(([bx, by, r], j) => <circle key={j} cx={bx} cy={by} r={r} fill={luz > 0.3 ? '#8E96B8' : '#4A4F6B'} />)}
        {bolas.slice(1, 4).map(([bx, by, r], j) => <circle key={`b${j}`} cx={bx - r * 0.25} cy={by - r * 0.3} r={r * 0.45} fill="#FFFFFF" opacity={0.12 + luz * 0.4} />)}
        {/* ceño de la nube: cara enfadada */}
        <path d="M -60 10 L 10 40 M 150 10 L 80 40" stroke={TINTA} strokeWidth={16} strokeLinecap="round" />
        <circle cx={20} cy={70} r={16} fill={TINTA} /><circle cx={80} cy={70} r={16} fill={TINTA} />
      </g>
    </svg>
  );
};

// --- adaptador para EpisodioMascotas ---
export const PiezaRayo: React.FC<{e: ElementoRayo; f: number; en: number; fin: number; c: CtxRayo}> = ({e, f, en, fin, c}) => {
  switch (e.tipo) {
    case 'rayo': {
      let x = e.x ?? 540, y = e.y ?? c.suelo;
      if (e.quien) { const p = c.pos(e.quien); x = p.x; y = p.cab + 380 * p.esc - 520 * p.esc; }
      return <Rayo x={x} y={y} impactos={e.impactos.map(c.R)} f={f} flash={e.flash} semilla={e.semilla} />;
    }
    case 'rascacielos': return <Rascacielos x={e.x} y={e.y ?? c.suelo - 140} esc={e.esc} f={f} />;
    case 'torre_vigia': return <TorreVigia x={e.x} y={e.y ?? c.suelo - 140} esc={e.esc} f={f} fuego={e.fuego ? c.R(e.fuego) : undefined} />;
    case 'silueta': return <Silueta pose={e.pose} deX={e.de_x} aX={e.a_x ?? e.de_x} y={e.y ?? c.suelo - 140} esc={e.esc} dur={e.dur ?? 60} f={f} en={en} />;
    case 'vineta': return <Vineta x={e.x} y={e.y} ancho={e.ancho} alto={e.alto} rot={e.rot} titulo={e.titulo} parte={e.parte} f={f} en={en} fin={fin}
      impacto={e.impacto ? c.R(e.impacto) : undefined} />;
    case 'chamusca': { const p = c.pos(e.quien); return <Chamusca x={p.x} cab={p.cab} esc={p.esc} f={f} en={en} hollin={e.hollin} />; }
    case 'nube': return <Nube x={e.x} y={e.y} esc={e.esc} f={f} en={en} fin={fin} lluvia={e.lluvia} destellos={(e.destellos ?? []).map(c.R)} />;
  }
};
