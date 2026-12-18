// Piezas reutilizables del Short 21 (Alfredo Moser, la botella que alumbra). Genérico: sin marcas ni logotipos reales.
//   Mundos (paralaje real con la cámara):
//     barrio_brasil  casas bajas de teja, palmera, poste con cables y fábricas al fondo («apagon»: casas a oscuras y solo las
//                    fábricas encendidas; con luz «noche», luna y estrellas)
//     casa_brasil    interior humilde de un mecánico: pared encalada con zócalo pintado, vigas y teja vista, ventana y banco
//                    de trabajo con herramientas
//   Elementos:
//     botella_techo  botella de 2 L encajada en el techo que alumbra hacia abajo («enciende» / «apaga»); con luz «oscuro»
//                    abre un haz REAL en la oscuridad (FuenteLuz)
//     botella_pet    botella de 2 L grande (inserto): se llena («llena»), tapones que vierten gotas («tapones»), el agua se
//                    pone verde con un alga que saluda («verde») y tachón rojo («tacha»)
//     tejado         corte del tejado: taladro que hace el agujero («agujero»), la botella entra («mete») y el sol la
//                    enciende («sol»): abanico de luz hacia dentro (refracción). El cielo queda fuera de la oscuridad
//     vela           vela en la mano de una mascota (luz cálida en la oscuridad); «sopla» la apaga con hilo de humo
//     ojos_noche     a oscuras solo se ven los ojos de las mascotas, que parpadean (va en pantalla, sigue a la cámara)
//     mapa_luces     mapamundi estilizado: se enciende un punto en Brasil, luego N puntos y por último Filipinas (zoom)
//     tejados_luz    mar de tejados de chapa visto desde arriba; en cada uno se enciende un punto de luz
//     coche_viejo    coche pequeño de los 70, descolorido y con óxido; «petardea» con humo y ¡PUM!
import React from 'react';
import {interpolate, spring} from 'remotion';
import {paralaje} from './camara_cine';
import type {Cam} from './camara_cine';
import type {Luz} from './cine';
import {TINTA, cl} from './piezas';
import type {Marca, Quien} from './tipos';
import type {FuenteLuz} from './vestuario_episodio';

export type MundoBrasil = 'barrio_brasil' | 'casa_brasil';
export const MUNDOS_BRASIL = new Set<string>(['barrio_brasil', 'casa_brasil']);
export type ElementoBrasil =
  | {tipo: 'botella_techo'; x?: number; y?: number; esc?: number; enciende?: Marca; apaga?: Marca; largo?: number; abre?: number}
  | {tipo: 'botella_pet'; x?: number; y?: number; esc?: number; llena?: Marca; dur?: number; tapones?: Marca[]; verde?: Marca;
      tacha?: Marca; rot?: number; lleno?: number; etiqueta?: string}
  | {tipo: 'tejado'; y?: number; x?: number; agujero?: Marca; mete?: Marca; sol?: Marca}
  | {tipo: 'vela'; quien: Quien; sopla?: Marca; dx?: number; dy?: number}
  | {tipo: 'ojos_noche'; quienes?: Quien[]}
  | {tipo: 'mapa_luces'; y?: number; brasil?: Marca; paises?: Marca; filipinas?: Marca; zoom?: Marca; texto?: string}
  | {tipo: 'tejados_luz'; enciende?: Marca; dur?: number; semilla?: number}
  | {tipo: 'coche_viejo'; x: number; y?: number; esc?: number; espejo?: boolean; petardea?: Marca[]; color?: string}
  | {tipo: 'ventana_noche'; apaga?: Marca};
export const TIPOS_BRASIL = new Set(['botella_techo', 'botella_pet', 'tejado', 'vela', 'ojos_noche', 'mapa_luces', 'tejados_luz', 'coche_viejo',
  'ventana_noche']);
export const MUNDO_BRASIL = new Set(['botella_techo', 'tejado', 'vela', 'tejados_luz', 'coche_viejo']);
type Pos = {x: number; cab: number; esc: number};
export type CtxBrasil = {R: (m: string) => number; pos: (q: Quien) => Pos; tm: (fr: number) => number; suelo: number; cam?: Cam;
  quienes?: Quien[]};

const fuente = 'Inter';
const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const muelle = (f: number, t0: number, d = 12, s = 150) => (f < t0 ? 0 : spring({frame: f - t0, fps: 30, config: {damping: d, stiffness: s}}));
const Lienzo: React.FC<{children: React.ReactNode; op?: number}> = ({children, op}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: op}}>{children}</svg>);
const Capa: React.FC<{cam: Cam; k: number; children: React.ReactNode}> = ({cam, k, children}) => (
  <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: paralaje(cam, k)}}><Lienzo>{children}</Lienzo></div>);
const mezcla = (a: string, b: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};

// ---------------- mundos ----------------
const CIELO: Record<Luz, [string, string]> = {dia: ['#6FC0EE', '#D4F0FA'], atardecer: ['#F08A4B', '#FCD9A0'],
  amanecer: ['#F6B27A', '#FDE6BE'], noche: ['#070C24', '#243062']};
const PARED = ['#F0C987', '#9CCFC2', '#E58A6A', '#F4E6C8', '#B9D88E', '#F2B5A0'];

const CasaBaja: React.FC<{x: number; base: number; an: number; al: number; c: string; s: number; noche: boolean; luces: boolean}> = (
  {x, base, an, al, c, s, noche, luces}) => {
  const vent = [x - an * 0.28, x + an * 0.12];
  return (
    <g>
      <rect x={x - an / 2} y={base - al} width={an} height={al} fill={noche ? mezcla(c, '#0A1030', 0.72) : c} stroke={TINTA} strokeWidth={4} />
      <path d={`M ${x - an / 2 - 18} ${base - al + 4} L ${x} ${base - al - an * 0.28} L ${x + an / 2 + 18} ${base - al + 4} Z`}
        fill={noche ? '#3A1E1A' : '#B9552E'} stroke={TINTA} strokeWidth={4} />
      {!noche && [0, 1, 2, 3].map((k) => <path key={k} d={`M ${x - an / 2 + k * an / 3.5} ${base - al - 2} l ${an * 0.1} ${-an * 0.06}`}
        stroke="#8E3E20" strokeWidth={3} />)}
      {vent.map((vx, k) => {
        const lit = noche && luces && rnd(s * 7 + k) > 0.25;
        return <g key={k}>
          {lit && <rect x={vx - 26} y={base - al * 0.72 - 26} width={an * 0.16 + 52} height={al * 0.3 + 52} fill="#FFD86A" opacity={0.35} rx={20} />}
          <rect x={vx} y={base - al * 0.72} width={an * 0.16} height={al * 0.3} fill={lit ? '#FFE08A' : noche ? '#0B0F22' : '#5B7E9A'}
            stroke={TINTA} strokeWidth={3} />
        </g>;
      })}
      <rect x={x + an * 0.3 - an * 0.08} y={base - al * 0.55} width={an * 0.15} height={al * 0.55} fill={noche ? '#140C10' : '#6B4426'} stroke={TINTA} strokeWidth={3} />
    </g>
  );
};

const Fabrica: React.FC<{x: number; base: number; tm: number; noche: boolean; s: number}> = ({x, base, tm, noche, s}) => {
  const humo = (cx: number, top: number, k: number) => [0, 1, 2, 3].map((j) => {
    const p = ((tm * 0.6 + j * 40 + k * 23) % 160) / 160;
    return <circle key={j} cx={cx + p * 90 + Math.sin(p * 6 + k) * 10} cy={top - p * 220} r={18 + p * 46}
      fill={noche ? '#4A4F6A' : '#C9CDD3'} opacity={0.55 * (1 - p)} />;
  });
  return (
    <g>
      {noche && <ellipse cx={x + 60} cy={base - 90} rx={260} ry={150} fill="#FFC85A" opacity={0.18} />}
      {[0, 1].map((k) => <rect key={k} x={x - 60 + k * 170} y={base - 330 - k * 20} width={30} height={240} fill={noche ? '#2A2A3E' : '#9A8F86'} stroke={TINTA} strokeWidth={3} />)}
      {[0, 1].map((k) => <g key={`h${k}`}>{humo(x - 45 + k * 170, base - 340 - k * 20, k + s)}</g>)}
      <rect x={x - 140} y={base - 170} width={320} height={170} fill={noche ? '#23263A' : '#B7AFA5'} stroke={TINTA} strokeWidth={4} />
      <path d={`M ${x - 140} ${base - 170} ${[0, 1, 2, 3].map((k) => `l 40 -40 l 40 40`).join(' ')} Z`} fill={noche ? '#1B1D2E' : '#8F857B'} stroke={TINTA} strokeWidth={4} />
      {Array.from({length: 12}, (_, k) => (
        <rect key={k} x={x - 122 + (k % 6) * 50} y={base - 140 + Math.floor(k / 6) * 60} width={30} height={34}
          fill={noche ? '#FFD45E' : '#6F8294'} opacity={noche ? 0.75 + 0.25 * Math.sin(tm * 0.2 + k) : 1} />))}
    </g>
  );
};

const Palmera: React.FC<{x: number; base: number; al: number; tm: number; noche: boolean}> = ({x, base, al, tm, noche}) => {
  const top = {x: x + 40, y: base - al};
  const col = noche ? '#0F2418' : '#2F7A3A';
  return (
    <g>
      <path d={`M ${x - 14} ${base} Q ${x + 30} ${base - al * 0.5} ${top.x - 8} ${top.y} L ${top.x + 8} ${top.y} Q ${x + 46} ${base - al * 0.5} ${x + 14} ${base} Z`}
        fill={noche ? '#1E1712' : '#8A6440'} stroke={TINTA} strokeWidth={3} />
      {[-150, -110, -60, -20, 20, 70].map((a, k) => {
        const b = a + 4 * Math.sin(tm / 30 + k);
        const r = (b * Math.PI) / 180, L = 150 + (k % 2) * 30;
        const ex = top.x + Math.cos(r) * L, ey = top.y + Math.sin(r) * L * 0.6 + 40;
        return <path key={k} d={`M ${top.x} ${top.y} Q ${(top.x + ex) / 2} ${top.y - 40} ${ex} ${ey}`} stroke={col} strokeWidth={22} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

export const BarrioBrasil: React.FC<{cam: Cam; f: number; tm: number; suelo: number; luz: Luz; apagon?: boolean}> = (
  {cam, tm, suelo, luz, apagon}) => {
  const noche = luz === 'noche';
  const [c0, c1] = CIELO[luz];
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${c0} 0%, ${c1} 62%)`}} />
      <Capa cam={cam} k={0.05}>
        {noche ? <>
          {Array.from({length: 60}, (_, k) => <circle key={k} cx={rnd(k) * 1080} cy={rnd(k + 99) * 900} r={1.5 + rnd(k + 5) * 2.5} fill="#FFFFFF"
            opacity={0.4 + 0.6 * Math.abs(Math.sin(tm / 25 + k))} />)}
          <circle cx={820} cy={260} r={70} fill="#FFF6D8" />
          <circle cx={845} cy={245} r={62} fill={c0} opacity={0.9} />
        </> : <>
          <circle cx={830} cy={300} r={95} fill="#FFE780" opacity={0.5} />
          <circle cx={830} cy={300} r={68} fill="#FFF3B0" />
        </>}
      </Capa>
      <Capa cam={cam} k={0.2}>
        <path d={`M -400 ${suelo - 380} Q 200 ${suelo - 470} 700 ${suelo - 400} T 1500 ${suelo - 420} L 1500 ${suelo} L -400 ${suelo} Z`}
          fill={noche ? '#141A38' : '#9CC79A'} />
        <Fabrica x={760} base={suelo - 400} tm={tm} noche={noche} s={1} />
        <Fabrica x={180} base={suelo - 420} tm={tm} noche={noche} s={4} />
      </Capa>
      <Capa cam={cam} k={0.45}>
        <path d={`M -500 ${suelo - 250} Q 300 ${suelo - 330} 1000 ${suelo - 260} T 1600 ${suelo - 280} L 1600 ${suelo} L -500 ${suelo} Z`}
          fill={noche ? '#10142C' : '#7DB07A'} />
        {Array.from({length: 9}, (_, k) => <CasaBaja key={k} x={-330 + k * 210 + rnd(k) * 40} base={suelo - 240 - rnd(k + 3) * 40}
          an={150 + rnd(k + 8) * 40} al={110 + rnd(k + 1) * 40} c={PARED[k % PARED.length]} s={k + 1} noche={noche} luces={!apagon} />)}
      </Capa>
      <Capa cam={cam} k={0.75}>
        <Palmera x={60} base={suelo - 90} al={560} tm={tm} noche={noche} />
        <CasaBaja x={330} base={suelo - 90} an={300} al={230} c={PARED[1]} s={21} noche={noche} luces={!apagon} />
        <CasaBaja x={820} base={suelo - 90} an={340} al={250} c={PARED[0]} s={22} noche={noche} luces={!apagon} />
        {/* poste con cables combados */}
        <rect x={575} y={suelo - 700} width={18} height={610} fill={noche ? '#1A1410' : '#6E5440'} stroke={TINTA} strokeWidth={3} />
        <rect x={535} y={suelo - 690} width={100} height={12} fill={noche ? '#1A1410' : '#6E5440'} />
        {[-1, 0, 1].map((k) => <path key={k} d={`M -300 ${suelo - 720 + k * 14} Q 280 ${suelo - 600 + k * 14} 584 ${suelo - 690 + k * 6} Q 900 ${suelo - 600 + k * 14} 1400 ${suelo - 700 + k * 14}`}
          stroke={noche ? '#05060F' : '#2A2A2A'} strokeWidth={3} fill="none" />)}
      </Capa>
      <div style={{position: 'absolute', inset: 0}}>
        <Lienzo>
          <rect x={-800} y={suelo - 90} width={2680} height={1200} fill={noche ? '#2A1E1A' : '#C98B57'} />
          <rect x={-800} y={suelo - 96} width={2680} height={16} fill={noche ? '#3B302A' : '#D9D2C2'} />
          {Array.from({length: 14}, (_, k) => <ellipse key={k} cx={-300 + k * 140 + rnd(k) * 60} cy={suelo + 20 + rnd(k + 4) * 280} rx={22 + rnd(k) * 20} ry={7}
            fill={noche ? '#1E1512' : '#A86E44'} />)}
        </Lienzo>
      </div>
    </div>
  );
};

export const CasaBrasil: React.FC<{cam: Cam; f: number; tm: number; suelo: number; luz: Luz}> = ({cam, tm, suelo, luz}) => {
  const noche = luz === 'noche';
  const [c0, c1] = CIELO[luz];
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#E9D3AE'}}>
      <Capa cam={cam} k={0.9}>
        {/* pared encalada con zócalo pintado y desconchones */}
        <rect x={-600} y={0} width={2280} height={suelo} fill="#EBD5AE" />
        <rect x={-600} y={suelo - 520} width={2280} height={520} fill="#5E9E96" />
        <rect x={-600} y={suelo - 530} width={2280} height={14} fill="#3F7770" />
        {[[180, 520, 70, 40], [760, 420, 90, 50], [960, 820, 60, 34], [-120, 700, 80, 46], [420, 1180, 70, 30]].map(([x, y, rx, ry], k) => (
          <ellipse key={k} cx={x} cy={y} rx={rx} ry={ry} fill="#D9BD8F" opacity={0.8} />))}
        {/* ventana con contraventanas abiertas */}
        <g transform="translate(110 420)">
          <rect x={0} y={0} width={230} height={290} fill={`url(#cb-cielo-${luz})`} stroke={TINTA} strokeWidth={6} />
          <defs><linearGradient id={`cb-cielo-${luz}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient></defs>
          {noche ? <circle cx={160} cy={80} r={30} fill="#FFF6D8" /> : <circle cx={170} cy={70} r={34} fill="#FFF3B0" />}
          {!noche && <path d="M 0 230 Q 60 190 120 220 T 230 210 L 230 290 L 0 290 Z" fill="#7DB07A" />}
          <line x1={115} y1={0} x2={115} y2={290} stroke={TINTA} strokeWidth={6} />
          <line x1={0} y1={145} x2={230} y2={145} stroke={TINTA} strokeWidth={6} />
          <rect x={-70} y={-4} width={64} height={298} fill="#3E7DA8" stroke={TINTA} strokeWidth={5} />
          <rect x={236} y={-4} width={64} height={298} fill="#3E7DA8" stroke={TINTA} strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={-64} y1={30 + k * 55} x2={-12} y2={30 + k * 55} stroke="#2C5E80" strokeWidth={5} />)}
          {[0, 1, 2, 3, 4].map((k) => <line key={`d${k}`} x1={242} y1={30 + k * 55} x2={294} y2={30 + k * 55} stroke="#2C5E80" strokeWidth={5} />)}
          <rect x={-20} y={290} width={270} height={22} fill="#C9A06A" stroke={TINTA} strokeWidth={4} />
        </g>
        {/* panel de herramientas del mecánico */}
        <g transform="translate(700 520)">
          <rect x={0} y={0} width={340} height={260} fill="#B78A55" stroke={TINTA} strokeWidth={5} />
          {Array.from({length: 24}, (_, k) => <circle key={k} cx={30 + (k % 8) * 40} cy={30 + Math.floor(k / 8) * 80} r={4} fill="#7A5A35" />)}
          <path d="M 40 50 l 0 150 M 30 50 a 14 14 0 1 0 22 0" stroke="#8C9AA6" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d="M 110 60 l 0 140" stroke="#5C3B20" strokeWidth={14} strokeLinecap="round" />
          <rect x={92} y={48} width={36} height={28} rx={5} fill="#8C9AA6" stroke={TINTA} strokeWidth={3} />
          <path d="M 180 50 l 0 110" stroke="#D8C232" strokeWidth={18} strokeLinecap="round" />
          <path d="M 180 160 l 0 50" stroke="#8C9AA6" strokeWidth={7} strokeLinecap="round" />
          <path d="M 250 50 l 0 150 M 236 52 a 16 16 0 1 0 28 0 M 236 198 a 16 16 0 1 1 28 0" stroke="#8C9AA6" strokeWidth={12} fill="none" strokeLinecap="round" />
          <circle cx={305} cy={120} r={22} fill="none" stroke="#8C9AA6" strokeWidth={9} />
        </g>
      </Capa>
      <Capa cam={cam} k={1}>
        {/* techo: vigas de madera y teja vista */}
        <rect x={-600} y={-400} width={2280} height={640} fill="#9C4E2C" />
        {Array.from({length: 26}, (_, k) => <path key={k} d={`M ${-600 + k * 90} 230 q 45 -46 90 0`} fill="#B8613A" stroke="#7A3A1E" strokeWidth={4} />)}
        {Array.from({length: 26}, (_, k) => <path key={`b${k}`} d={`M ${-600 + k * 90} 150 q 45 -46 90 0`} fill="#AD5A35" stroke="#7A3A1E" strokeWidth={4} />)}
        {Array.from({length: 8}, (_, k) => <rect key={`v${k}`} x={-560 + k * 320} y={-400} width={36} height={640} fill="#5A3A22" stroke={TINTA} strokeWidth={3} />)}
        <rect x={-600} y={226} width={2280} height={34} fill="#4E321D" stroke={TINTA} strokeWidth={4} />
        {/* suelo de cemento y banco de trabajo */}
        <rect x={-600} y={suelo - 70} width={2280} height={900} fill="#9C8E7E" />
        <rect x={-600} y={suelo - 76} width={2280} height={10} fill="#7C6F61" />
        {[[-200, 1640], [300, 1700], [900, 1620]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx={120} ry={22} fill="#5B5248" opacity={0.35} />)}
        <g transform={`translate(760 ${suelo - 300})`}>
          <rect x={0} y={0} width={380} height={34} fill="#7A5232" stroke={TINTA} strokeWidth={5} />
          <rect x={20} y={34} width={26} height={200} fill="#5A3A22" stroke={TINTA} strokeWidth={4} />
          <rect x={330} y={34} width={26} height={200} fill="#5A3A22" stroke={TINTA} strokeWidth={4} />
          <rect x={30} y={-46} width={70} height={46} fill="#5B6B78" stroke={TINTA} strokeWidth={4} />
          <rect x={150} y={-26} width={90} height={26} rx={6} fill="#C0392B" stroke={TINTA} strokeWidth={4} />
          <path d="M 280 -60 l 22 0 l 6 60 l -34 0 Z" fill="#3B6E3B" stroke={TINTA} strokeWidth={4} />
        </g>
        <g transform={`translate(-60 ${suelo - 170})`}>
          <circle cx={90} cy={90} r={90} fill="#2A2A2A" stroke={TINTA} strokeWidth={5} />
          <circle cx={90} cy={90} r={44} fill="#9A9A9A" stroke={TINTA} strokeWidth={4} />
        </g>
        {noche && <rect x={-600} y={-400} width={2280} height={2400} fill="#0A0E28" opacity={0.25} />}
      </Capa>
    </div>
  );
};

// ---------------- luz de las piezas (para la oscuridad del episodio) ----------------
const kLuz = (e: {enciende?: Marca; apaga?: Marca}, R: (m: string) => number, f: number) =>
  (e.enciende ? interpolate(f, [R(e.enciende), R(e.enciende) + 6], [0, 1], cl) : 1) *
  (e.apaga ? interpolate(f, [R(e.apaga), R(e.apaga) + 10], [1, 0], cl) : 1);
export const fuentesBrasil = (els: {e: {tipo: string}}[], R: (m: string) => number, f: number, pos: (q: Quien) => Pos): FuenteLuz[] => {
  const out: FuenteLuz[] = [];
  for (const {e: x} of els) {
    if (x.tipo === 'botella_techo') {
      const e = x as Extract<ElementoBrasil, {tipo: 'botella_techo'}>;
      const k = kLuz(e, R, f), es = e.esc ?? 1;
      if (k > 0.03) out.push({x: e.x ?? 540, y: (e.y ?? 236) + 120 * es, ang: 90, largo: (e.largo ?? 1450) * k, abre: e.abre ?? 21, tipo: 'lampara'});
    } else if (x.tipo === 'tejado') {
      const e = x as Extract<ElementoBrasil, {tipo: 'tejado'}>;
      const y = e.y ?? 700, cx = e.x ?? 540;
      out.push({x: -1000, y: -2000, ang: 0, largo: 3080, abre: 0, tipo: 'zona', h: y + 2000 - 10});
      if (e.mete && f >= R(e.mete) + 12) out.push({x: cx, y: y + 40, ang: 90, largo: 460, abre: 24, tipo: 'lampara'}); // la botella ya se ve antes del sol
      if (e.sol) {
        const k = interpolate(f, [R(e.sol), R(e.sol) + 8], [0, 1], cl);
        if (k > 0.03) out.push({x: cx, y: y + 150, ang: 90, largo: 1400 * k, abre: 36, tipo: 'lampara'});
      }
    } else if (x.tipo === 'vela') {
      const e = x as Extract<ElementoBrasil, {tipo: 'vela'}>;
      if (e.sopla && f >= R(e.sopla) + 4) continue;
      const p = pos(e.quien), es = p.esc;
      out.push({x: p.x + (e.dx ?? 150) * es, y: p.cab + (e.dy ?? 150) * es - 120 * es, ang: -90, largo: 10, abre: 1, tipo: 'antorcha'});
    }
  }
  return out;
};

// ---------------- dibujo de piezas ----------------
const BotellaForma: React.FC<{alto: number; lleno: number; agua: string; brillo?: number; children?: React.ReactNode}> = ({alto, lleno, agua, brillo = 0, children}) => {
  // botella de 2 L, origen en el centro de la base; el cuerpo mide «alto»
  const an = alto * 0.36, h = alto;
  const cuerpo = `M ${-an * 0.16} ${-h} L ${-an * 0.16} ${-h * 0.9} Q ${-an * 0.5} ${-h * 0.78} ${-an * 0.5} ${-h * 0.62} L ${-an * 0.5} ${-h * 0.08}
    Q ${-an * 0.5} 0 ${-an * 0.3} 0 L ${an * 0.3} 0 Q ${an * 0.5} 0 ${an * 0.5} ${-h * 0.08} L ${an * 0.5} ${-h * 0.62} Q ${an * 0.5} ${-h * 0.78} ${an * 0.16} ${-h * 0.9}
    L ${an * 0.16} ${-h} Z`;
  const nivel = -h * 0.04 - (h * 0.9) * lleno;
  const id = `bp${Math.round(alto)}${agua.slice(1)}`;
  return (
    <g>
      <defs><clipPath id={id}><path d={cuerpo} /></clipPath></defs>
      {brillo > 0 && <circle cx={0} cy={-h * 0.45} r={alto * 0.9} fill="#FFF6C8" opacity={0.25 * brillo} />}
      <path d={cuerpo} fill="#EAF6FB" opacity={0.55} />
      <g clipPath={`url(#${id})`}>
        <rect x={-an} y={nivel} width={an * 2} height={h} fill={agua} opacity={0.85} />
        <path d={`M ${-an} ${nivel} q ${an * 0.5} -10 ${an} 0 t ${an} 0`} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.7} />
        {brillo > 0 && <rect x={-an} y={-h} width={an * 2} height={h} fill="#FFFBE0" opacity={0.75 * brillo} />}
        {children}
        {[0.25, 0.42, 0.6].map((k) => <line key={k} x1={-an} y1={-h * k} x2={an} y2={-h * k} stroke="#FFFFFF" strokeWidth={4} opacity={0.35} />)}
      </g>
      <path d={cuerpo} fill="none" stroke={TINTA} strokeWidth={Math.max(4, alto * 0.012)} />
      <path d={`M ${-an * 0.32} ${-h * 0.7} Q ${-an * 0.38} ${-h * 0.4} ${-an * 0.32} ${-h * 0.12}`} stroke="#FFFFFF" strokeWidth={alto * 0.03} opacity={0.7} fill="none" strokeLinecap="round" />
      <rect x={-an * 0.21} y={-h - alto * 0.07} width={an * 0.42} height={alto * 0.08} rx={alto * 0.012} fill="#2E86DE" stroke={TINTA} strokeWidth={Math.max(3, alto * 0.01)} />
    </g>
  );
};

const Onomatopeya: React.FC<{t: string; x: number; y: number; f: number; en: number; size?: number; color?: string; rot?: number}> = (
  {t, x, y, f, en, size = 110, color = '#FFE75A', rot = -6}) => {
  if (f < en || f > en + 26) return null;
  const s = interpolate(f - en, [0, 4, 8, 22, 26], [0, 1.25, 1, 1, 0], cl);
  return <text x={x} y={y} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={size} fill={color} stroke={TINTA} strokeWidth={size * 0.1}
    paintOrder="stroke" transform={`rotate(${rot} ${x} ${y}) translate(${x * (1 - s)} ${y * (1 - s)}) scale(${s})`}>{t}</text>;
};

// continentes en coordenadas (lon, lat); proyección simple equirrectangular
const CONT: [number, number][][] = [
  [[-165, 65], [-140, 70], [-100, 72], [-80, 68], [-62, 58], [-55, 50], [-70, 43], [-80, 32], [-81, 25], [-90, 29], [-97, 26], [-105, 20], [-92, 15],
    [-83, 9], [-78, 8], [-88, 14], [-100, 17], [-110, 23], [-117, 32], [-124, 40], [-125, 48], [-135, 57], [-150, 60], [-165, 62]],
  [[-55, 75], [-30, 75], [-20, 72], [-40, 62], [-50, 65]],
  [[-78, 8], [-72, 12], [-60, 10], [-50, 0], [-35, -6], [-38, -15], [-41, -22], [-48, -27], [-53, -34], [-58, -38], [-65, -41], [-68, -50],
    [-70, -55], [-74, -52], [-72, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0]],
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [5, 52], [8, 57], [5, 62], [15, 69], [30, 71], [45, 68], [60, 70], [80, 73], [100, 75], [130, 72], [150, 70],
    [170, 68], [180, 66], [178, 62], [160, 58], [150, 60], [140, 52], [135, 43], [127, 38], [122, 30], [120, 23], [110, 20], [108, 12], [104, 9], [100, 14],
    [98, 8], [92, 20], [88, 22], [80, 15], [77, 8], [72, 20], [66, 25], [58, 25], [52, 28], [48, 30], [56, 24], [55, 17], [44, 12], [40, 15], [35, 28],
    [35, 33], [28, 36], [26, 40], [20, 38], [16, 38], [12, 44], [8, 44], [3, 42]],
  [[-17, 21], [-16, 12], [-12, 6], [-4, 5], [8, 4], [9, -1], [12, -6], [13, -12], [12, -17], [15, -27], [18, -34], [25, -34], [33, -28], [36, -20], [40, -15],
    [41, -3], [51, 11], [43, 12], [38, 18], [33, 28], [30, 31], [20, 32], [10, 37], [-1, 36], [-6, 36], [-10, 30]],
  [[113, -22], [122, -17], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38], [135, -34], [129, -32], [115, -34], [114, -28]],
  [[-6, 50], [2, 51], [0, 55], [-3, 59], [-6, 57]],
  [[130, 31], [135, 34], [140, 36], [142, 40], [141, 45], [139, 42], [136, 36], [131, 34]],
  [[95, 5], [106, -6], [104, -5], [96, 3]], [[109, 1], [117, 7], [119, 1], [116, -4], [110, -3]], [[131, -1], [141, -3], [150, -10], [141, -9], [135, -4]],
  [[121, 18], [124, 13], [126, 8], [124, 6], [122, 10], [120, 15]], [[44, -12], [50, -15], [47, -25], [44, -22]],
];
const PAISES: [number, number][] = [[-99, 19], [-74, 4.6], [-77, -12], [-66, -17], [-64, -31], [-72, 19], [37, -1], [35, -6], [32, 1],
  [78, 22], [90, 23.7], [70, 30], [110, -7], [178, -18], [147, -6]];
const BRASIL: [number, number] = [-48, -19.7];
const FILIPINAS: [number, number] = [122, 12];

const MapaLuces: React.FC<{y: number; f: number; en: number; R: (m: string) => number; e: Extract<ElementoBrasil, {tipo: 'mapa_luces'}>}> = ({y, f, en, R, e}) => {
  const s = muelle(f, en, 13, 160);
  const W = 1000, H = 560, x0 = 540 - W / 2, y0 = y - H / 2;
  const P = ([lon, lat]: [number, number]) => [x0 + 30 + (lon + 170) * 2.6, y0 + 40 + (78 - lat) * 2.6] as const;
  const tb = e.brasil ? R(e.brasil) : en + 6, tp = e.paises ? R(e.paises) : en + 30, tf = e.filipinas ? R(e.filipinas) : Infinity;
  const fil = P(FILIPINAS);
  const z = e.zoom ? interpolate(f, [R(e.zoom), R(e.zoom) + 14], [1, 2.3], {...cl, easing: (v) => v * v * (3 - 2 * v)}) : 1;
  const punto = (p: readonly [number, number], t0: number, k: number, grande = false) => {
    if (f < t0) return null;
    const a = f - t0, sc = interpolate(a, [0, 4, 9], [0, 1.6, 1], cl), pul = (a % 30) / 30;
    return <g key={k}>
      <circle cx={p[0]} cy={p[1]} r={(grande ? 26 : 14) + pul * (grande ? 46 : 24)} fill="#FFE57A" opacity={0.5 * (1 - pul)} />
      <circle cx={p[0]} cy={p[1]} r={(grande ? 14 : 8) * sc} fill="#FFF4B8" stroke="#FFB800" strokeWidth={3} />
    </g>;
  };
  const vivos = PAISES.filter((_, k) => f >= tp + k * 3).length;
  return (
    <g transform={`translate(540 ${y}) scale(${s}) translate(-540 ${-y})`}>
      <rect x={x0 - 8} y={y0 - 8} width={W + 16} height={H + 16} rx={36} fill={TINTA} />
      <clipPath id="ml-clip"><rect x={x0} y={y0} width={W} height={H} rx={30} /></clipPath>
      <g clipPath="url(#ml-clip)">
        <rect x={x0} y={y0} width={W} height={H} fill="#10204A" />
        <g transform={`translate(${fil[0]} ${fil[1]}) scale(${z}) translate(${-fil[0]} ${-fil[1]})`}>
          {CONT.map((c, k) => <path key={k} d={`M ${c.map((p) => P(p).join(' ')).join(' L ')} Z`} fill="#2F5C7A" stroke="#4E86A8" strokeWidth={3} strokeLinejoin="round" />)}
          {punto(P(BRASIL), tb, -1, true)}
          {PAISES.map((p, k) => punto(P(p), tp + k * 3, k))}
          {punto(fil, tf, 99, true)}
        </g>
      </g>
      <text x={540} y={y0 + H - 28} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={58} fill="#FFE75A" stroke={TINTA} strokeWidth={8} paintOrder="stroke">
        {f >= tf ? 'FILIPINAS' : f >= tp ? `+${vivos} PAÍSES` : (e.texto ?? 'BRASIL · 2002')}
      </text>
    </g>
  );
};

const TejadosLuz: React.FC<{f: number; en: number; t0: number; dur: number; semilla: number; tm: number}> = ({f, t0, dur, semilla, tm}) => {
  const filas: React.ReactNode[] = [];
  let id = 0;
  for (let r = 0; r < 11; r++) {
    const esc = 0.45 + r * 0.12, y = 260 + r * r * 9.5 + r * 60, an = 170 * esc, al = 90 * esc;
    for (let c = -1; c < 1080 / an + 1; c++) {
      const k = id++, x = c * an * 1.05 + (r % 2) * an * 0.5 + (rnd(k + semilla) - 0.5) * 20;
      const col = ['#9AA3AB', '#B5653A', '#8C969E', '#C2794A', '#7E8A93'][Math.floor(rnd(k * 3 + semilla) * 5)];
      const ta = t0 + Math.floor(rnd(k * 7 + semilla) * dur);
      const on = f >= ta, a = f - ta;
      filas.push(<g key={k}>
        <path d={`M ${x} ${y} l ${an * 0.92} 0 l ${-an * 0.12} ${-al} l ${-an * 0.7} 0 Z`} fill={col} stroke={TINTA} strokeWidth={2.5} />
        {[0.2, 0.4, 0.6, 0.8].map((q) => <line key={q} x1={x + an * 0.92 * q} y1={y} x2={x + an * 0.12 + an * 0.7 * q} y2={y - al} stroke="#00000033" strokeWidth={2} />)}
        <rect x={x} y={y} width={an * 0.92} height={al * 0.7} fill={['#E9C38A', '#9CCFC2', '#E58A6A', '#F4E6C8'][k % 4]} stroke={TINTA} strokeWidth={2} />
        {on && <>
          <circle cx={x + an * 0.46} cy={y - al * 0.5} r={al * (0.5 + 0.3 * Math.sin(tm / 6 + k))} fill="#FFF3A0" opacity={0.35 * Math.min(1, a / 4)} />
          <circle cx={x + an * 0.46} cy={y - al * 0.5} r={al * 0.16 * interpolate(a, [0, 3, 6], [0, 1.8, 1], cl)} fill="#FFFDE8" stroke="#FFC400" strokeWidth={2} />
        </>}
      </g>);
    }
  }
  return (
    <Lienzo>
      <rect x={-600} y={-600} width={2280} height={3200} fill="#8FA78C" />
      <rect x={-600} y={-600} width={2280} height={860} fill="#BFDDE8" />
      <circle cx={880} cy={140} r={80} fill="#FFF3B0" />
      {filas}
    </Lienzo>
  );
};

const CocheViejo: React.FC<{x: number; y: number; esc: number; espejo?: boolean; f: number; tm: number; pets: number[]; color: string}> = (
  {x, y, esc, espejo, f, tm, pets, color}) => {
  const ult = [...pets].reverse().find((t) => f >= t);
  const a = ult !== undefined ? f - ult : 99;
  const sal = a < 10 ? -Math.sin((a / 10) * Math.PI) * 26 : Math.sin(tm * 1.3) * 1.5;
  const ox = espejo ? 1 : -1; // escape en la parte de atrás
  return (
    <g transform={`translate(${x} ${y}) scale(${esc * (espejo ? -1 : 1)} ${esc})`}>
      <ellipse cx={0} cy={6} rx={300} ry={22} fill="#000" opacity={0.22} />
      <g transform={`translate(0 ${sal}) rotate(${a < 10 ? -2 * Math.sin((a / 10) * Math.PI) : 0})`}>
        <path d="M -280 -60 Q -290 -140 -200 -150 L -150 -150 Q -110 -250 10 -252 Q 130 -250 170 -160 L 240 -150 Q 300 -140 295 -70 L 290 -40 L -280 -40 Z"
          fill={color} stroke={TINTA} strokeWidth={7} />
        <path d="M -128 -158 Q -96 -230 0 -232 L 0 -158 Z" fill="#BFE0EE" stroke={TINTA} strokeWidth={5} />
        <path d="M 18 -232 Q 110 -228 146 -158 L 18 -158 Z" fill="#BFE0EE" stroke={TINTA} strokeWidth={5} />
        <line x1={8} y1={-230} x2={8} y2={-48} stroke={TINTA} strokeWidth={4} />
        <rect x={60} y={-128} width={36} height={8} rx={4} fill="#C9C9C9" stroke={TINTA} strokeWidth={2} />
        {/* óxido, abolladura y parachoques */}
        <ellipse cx={-210} cy={-80} rx={34} ry={18} fill="#8A4B2A" opacity={0.85} />
        <ellipse cx={180} cy={-70} rx={24} ry={14} fill="#8A4B2A" opacity={0.85} />
        <path d="M 40 -110 q 20 10 40 0" stroke="#00000055" strokeWidth={5} fill="none" />
        <rect x={-300} y={-58} width={40} height={20} rx={6} fill="#B9B9B9" stroke={TINTA} strokeWidth={4} />
        <rect x={276} y={-58} width={34} height={20} rx={6} fill="#B9B9B9" stroke={TINTA} strokeWidth={4} />
        <circle cx={280} cy={-110} r={18} fill="#FFF1B5" stroke={TINTA} strokeWidth={4} />
      </g>
      {[-170, 170].map((wx, k) => (
        <g key={k} transform={`translate(${wx} -20)`}>
          <circle r={56} fill="#222" stroke={TINTA} strokeWidth={6} />
          {k === 0 ? <circle r={24} fill="#C9C9C9" stroke={TINTA} strokeWidth={3} /> : <circle r={14} fill="#555" />}
        </g>))}
      {ult !== undefined && a < 40 && [0, 1, 2].map((j) => {
        const p = Math.min(1, (a - j * 3) / 30);
        if (p <= 0) return null;
        return <circle key={j} cx={ox * (310 + p * 140 + j * 30)} cy={-50 - p * 60 - j * 20} r={30 + p * 70} fill="#6E6E6E" opacity={0.75 * (1 - p)} />;
      })}
    </g>
  );
};

export const PiezaBrasil: React.FC<{e: ElementoBrasil; f: number; en: number; fin: number; c: CtxBrasil}> = ({e, f, en, fin, c}) => {
  const {R, pos, tm} = c;
  const t = f - en;
  switch (e.tipo) {
    case 'botella_techo': {
      const k = kLuz(e, R, f), es = e.esc ?? 1, x = e.x ?? 540, y = e.y ?? 236;
      return (
        <Lienzo>
          <g transform={`translate(${x} ${y + 150 * es}) scale(${es})`}>
            <circle cx={0} cy={-40} r={130} fill="#FFF2B0" opacity={0.35 * k} />
            <BotellaForma alto={190} lleno={0.93} agua="#BFE7F7" brillo={k} />
          </g>
          <ellipse cx={x} cy={y} rx={60 * es} ry={14 * es} fill="#8E8E8E" stroke={TINTA} strokeWidth={4} />
        </Lienzo>
      );
    }
    case 'botella_pet': {
      const es = e.esc ?? 1, x = e.x ?? 540, y = e.y ?? 820, alto = 560 * es;
      const s = muelle(f, en, 12, 170);
      const lleno = e.llena ? interpolate(f, [R(e.llena), R(e.llena) + (e.dur ?? 40)], [0, e.lleno ?? 0.93], cl) : (e.lleno ?? 0.93);
      const vd = e.verde ? interpolate(f, [R(e.verde), R(e.verde) + 24], [0, 1], cl) : 0;
      const agua = mezcla('#8FD3F4', '#4A9A3A', vd);
      const chorro = e.llena && f >= R(e.llena) && f < R(e.llena) + (e.dur ?? 40);
      const deriva = 1 + 0.03 * interpolate(t, [0, 90], [0, 1], cl);
      const nivelY = y - alto * 0.04 - alto * 0.9 * lleno;
      return (
        <Lienzo>
          <g transform={`translate(${x} ${y}) scale(${s * deriva}) rotate(${e.rot ?? 0}) translate(${-x} ${-y})`}>
            <ellipse cx={x} cy={y + 10} rx={alto * 0.28} ry={alto * 0.04} fill="#000" opacity={0.25} />
            {chorro && <path d={`M ${x - 8} ${y - alto * 1.6} Q ${x + 6 * Math.sin(f)} ${(y - alto * 1.6 + nivelY) / 2} ${x} ${nivelY}`}
              stroke="#8FD3F4" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.9} />}
            <g transform={`translate(${x} ${y})`}>
              <BotellaForma alto={alto} lleno={lleno} agua={agua}>
                {chorro && [0, 1, 2, 3, 4].map((j) => <circle key={j} cx={(rnd(j + f) - 0.5) * alto * 0.25} cy={-alto * 0.04 - alto * 0.9 * lleno + 20 + ((f * 9 + j * 30) % 140)}
                  r={8 + j * 2} fill="#FFFFFF" opacity={0.6} />)}
                {vd > 0.3 && (() => { // alguita que saluda
                  const ay = -alto * 0.32, ola = 18 * Math.sin(tm(f) * 0.45), ka = alto / 380;
                  return <g opacity={interpolate(vd, [0.3, 0.7], [0, 1], cl)} transform={`translate(0 ${ay}) scale(${ka})`}>
                    <path d={`M -40 ${alto * 0.3 / ka} Q -60 60 -20 0 Q 10 -40 0 -70 Q 40 -30 30 20 Q 20 70 40 ${alto * 0.3 / ka} Z`} fill="#2E7D32" stroke={TINTA} strokeWidth={5} />
                    <circle cx={-6} cy={-20} r={14} fill="#FFF" stroke={TINTA} strokeWidth={3} /><circle cx={22} cy={-18} r={14} fill="#FFF" stroke={TINTA} strokeWidth={3} />
                    <circle cx={-3} cy={-17} r={6} fill={TINTA} /><circle cx={25} cy={-15} r={6} fill={TINTA} />
                    <path d="M -4 12 q 14 12 28 0" stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />
                    <path d={`M 30 20 Q 70 ${-10 + ola} 80 ${-40 + ola}`} stroke="#2E7D32" strokeWidth={14} fill="none" strokeLinecap="round" />
                  </g>;
                })()}
              </BotellaForma>
            </g>
            {(e.tapones ?? []).map((m, j) => {
              const t0 = R(m), a = f - t0;
              if (a < 0 || a > 34) return null;
              const cx = x + (j === 0 ? -90 : 90), cy = y - alto * 1.08;
              return <g key={j} opacity={interpolate(a, [0, 4, 28, 34], [0, 1, 1, 0], cl)}>
                <g transform={`translate(${cx} ${cy}) rotate(${j === 0 ? 120 : -120})`}>
                  <rect x={-36} y={-26} width={72} height={52} rx={10} fill="#FFFFFF" stroke={TINTA} strokeWidth={5} />
                  {[-18, 0, 18].map((d) => <line key={d} x1={d} y1={-26} x2={d} y2={26} stroke="#C9D3DA" strokeWidth={4} />)}
                </g>
                {[0, 1, 2].map((d) => { const p = ((a - d * 5) % 20) / 20; return a - d * 5 > 0 ? <ellipse key={d} cx={cx + (j === 0 ? 30 : -30)} cy={cy + 40 + p * (alto * 0.5)} rx={8} ry={13} fill="#F5FBFF" stroke="#9BB8C9" strokeWidth={3} /> : null; })}
                <text x={x + (j === 0 ? -250 : 250)} y={cy + 30} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={78} fill="#FFE75A" stroke={TINTA} strokeWidth={9} paintOrder="stroke">+{j + 1}</text>
              </g>;
            })}
            {e.etiqueta && <g>
              <rect x={x - 230} y={y - alto - 170} width={460} height={100} rx={22} fill="#FFE75A" stroke={TINTA} strokeWidth={6} />
              <text x={x} y={y - alto - 100} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={62} fill={TINTA}>{e.etiqueta}</text>
            </g>}
            {e.tacha && f >= R(e.tacha) && (() => {
              const p = interpolate(f - R(e.tacha!), [0, 6], [0, 1], cl);
              return <g stroke="#E8213A" strokeWidth={34} strokeLinecap="round">
                <line x1={x - 220} y1={y - alto * 0.95} x2={x - 220 + 440 * p} y2={y - alto * 0.95 + alto * 0.9 * p} />
                {p >= 1 && <line x1={x + 220} y1={y - alto * 0.95} x2={x - 220} y2={y - alto * 0.05} />}
              </g>;
            })()}
          </g>
        </Lienzo>
      );
    }
    case 'tejado': {
      const y = e.y ?? 700, cx = e.x ?? 540;
      const ag = e.agujero ? f - R(e.agujero) : -1, me = e.mete ? f - R(e.mete) : -1, so = e.sol ? f - R(e.sol) : -1;
      const hueco = ag >= 18;
      const by = me < 0 ? -400 : interpolate(me, [0, 10, 14, 18], [-380, 8, -6, 0], cl);
      const ks = so < 0 ? 0 : interpolate(so, [0, 10], [0, 1], cl);
      return (
        <Lienzo>
          {/* cielo y sol */}
          <rect x={-1000} y={-2000} width={3080} height={2000 + y} fill="#7CC7EE" />
          <circle cx={900} cy={y - 520} r={110 + 20 * ks} fill="#FFE780" opacity={0.45 + 0.3 * ks} />
          <circle cx={900} cy={y - 520} r={80} fill="#FFF3B0" />
          {ks > 0 && <path d={`M ${900 - 30} ${y - 500} L ${cx - 40} ${y - 70} L ${cx + 40} ${y - 70} L ${900 + 30} ${y - 540} Z`} fill="#FFF6C0" opacity={0.6 * ks} />}
          {/* interior bajo el tejado */}
          <rect x={-1000} y={y} width={3080} height={2400} fill="#D9C19A" />
          <rect x={-1000} y={y + 860} width={3080} height={2000} fill="#6FA8A0" />
          {/* tejado de teja en sección */}
          <rect x={-1000} y={y - 20} width={3080} height={56} fill="#7A3A1E" />
          {Array.from({length: 34}, (_, k) => {
            const x = -1000 + k * 92;
            if (hueco && Math.abs(x + 46 - cx) < 60) return null;
            return <path key={k} d={`M ${x} ${y - 16} q 46 -54 92 0 Z`} fill="#B9552E" stroke={TINTA} strokeWidth={4} />;
          })}
          {hueco && me < 0 && <rect x={cx - 46} y={y - 30} width={92} height={70} fill="#1A1008" />}
          {/* taladro */}
          {ag >= 0 && ag < 26 && <g transform={`translate(${cx + 30 + Math.sin(f * 2.5) * 4} ${y - 120 - Math.min(ag, 16) * 3})`}>
            <rect x={-10} y={40} width={20} height={70} fill="#9AA6B0" stroke={TINTA} strokeWidth={4} />
            <path d="M -70 -40 L 90 -40 L 90 40 L -10 40 L -40 120 L -90 120 L -60 40 L -70 40 Z" fill="#F2B233" stroke={TINTA} strokeWidth={6} />
            <rect x={70} y={-30} width={50} height={60} rx={10} fill="#2D2D2D" />
          </g>}
          {ag >= 0 && ag < 22 && Array.from({length: 7}, (_, j) => {
            const p = ((ag * 1.3 + j * 7) % 14) / 14;
            return <circle key={j} cx={cx + (rnd(j) - 0.5) * 120 * p * 2} cy={y - 30 - p * 120} r={7 * (1 - p) + 3} fill="#C9774A" opacity={1 - p} />;
          })}
          {/* botella que entra y se enciende */}
          {me >= 0 && <g transform={`translate(${cx} ${y + 150 + by})`}>
            <BotellaForma alto={250} lleno={0.93} agua="#BFE7F7" brillo={ks} />
          </g>}
          {me >= 14 && <ellipse cx={cx} cy={y - 6} rx={70} ry={16} fill="#9A9A9A" stroke={TINTA} strokeWidth={4} />}
          {ag >= 0 && <Onomatopeya t="¡RRRRR!" x={cx - 250} y={y - 200} f={f} en={R(e.agujero!)} size={96} rot={-8} />}
          {me >= 0 && <Onomatopeya t="¡PLOP!" x={cx + 55} y={y - 200} f={f} en={R(e.mete!) + 10} size={40} rot={8} />}
        </Lienzo>
      );
    }
    case 'vela': {
      const p = pos(e.quien), es = p.esc;
      const x = p.x + (e.dx ?? 150) * es, yb = p.cab + (e.dy ?? 150) * es;
      const so = e.sopla ? f - R(e.sopla) : -1;
      const llama = so < 0 ? 1 : interpolate(so, [0, 5], [1, 0], cl), incl = so < 0 ? 0 : interpolate(so, [0, 4], [0, 50], cl);
      return (
        <Lienzo>
          <g transform={`translate(${x} ${yb}) scale(${es / 0.62})`}>
            <ellipse cx={0} cy={4} rx={56} ry={14} fill="#C9A06A" stroke={TINTA} strokeWidth={4} />
            <rect x={-18} y={-120} width={36} height={122} rx={6} fill="#FFF8EC" stroke={TINTA} strokeWidth={4} />
            <path d="M -18 -112 q 6 26 0 34 M 18 -110 q -5 18 0 26" stroke="#EDE3D2" strokeWidth={6} fill="none" />
            <line x1={0} y1={-120} x2={0} y2={-136} stroke={TINTA} strokeWidth={4} />
            {llama > 0 && <g transform={`translate(0 -136) rotate(${incl}) scale(${llama} ${llama * (1 + 0.08 * Math.sin(f * 1.7))})`}>
              <circle cx={0} cy={-26} r={46} fill="#FFD36A" opacity={0.35} />
              <path d="M 0 -64 Q 22 -30 14 -8 Q 0 6 -14 -8 Q -22 -30 0 -64 Z" fill="#FFB52E" stroke="#E27A0E" strokeWidth={3} />
              <path d="M 0 -40 Q 9 -22 6 -10 Q 0 -2 -6 -10 Q -9 -22 0 -40 Z" fill="#FFF3C0" />
            </g>}
            {so >= 0 && so < 60 && [0, 1, 2, 3].map((j) => {
              const q = Math.min(1, Math.max(0, (so - j * 4) / 40));
              return q > 0 ? <path key={j} d={`M 0 ${-140 - q * 120} q ${18 * Math.sin(q * 8 + j)} -20 0 -40`} stroke="#9A9A9A" strokeWidth={8}
                fill="none" strokeLinecap="round" opacity={0.7 * (1 - q)} /> : null;
            })}
          </g>
          {so >= 0 && <Onomatopeya t="¡FFFF!" x={x + 130} y={yb - 260} f={f} en={R(e.sopla!)} size={88} rot={10} color="#DDEBFF" />}
        </Lienzo>
      );
    }
    case 'ventana_noche': { // inserto a pantalla completa: una ventana encendida de noche que se apaga con el apagón
      const ap = e.apaga ? f - R(e.apaga) : -1;
      const on = ap < 0 ? 1 : ap < 4 ? [1, 0, 1, 0][ap] : 0;
      const wx = 540, wy = 860, an = 600, al = 720;
      return (
        <Lienzo>
          <rect x={-200} y={-200} width={1480} height={2320} fill="#1E2748" />
          {Array.from({length: 14}, (_, k) => <rect key={k} x={-40} y={60 + k * 140} width={1160} height={6} fill="#141B36" />)}
          <rect x={wx - an / 2 - 40} y={wy - al / 2 - 40} width={an + 80} height={al + 80} fill="#5A3A22" stroke={TINTA} strokeWidth={10} />
          <rect x={wx - an / 2} y={wy - al / 2} width={an} height={al} fill={on > 0 ? '#FFE08A' : '#0B0F22'} stroke={TINTA} strokeWidth={8} />
          {on > 0 && <circle cx={wx} cy={wy - 120} r={230} fill="#FFF6C8" opacity={0.7} />}
          <line x1={wx} y1={wy - al / 2} x2={wx} y2={wy - 170} stroke={TINTA} strokeWidth={6} />
          <ellipse cx={wx} cy={wy - 130} rx={44} ry={54} fill={on > 0 ? '#FFFDE8' : '#2A2F45'} stroke={TINTA} strokeWidth={6} />
          <rect x={wx - 20} y={wy - 186} width={40} height={20} fill="#8E8E8E" stroke={TINTA} strokeWidth={4} />
          {/* cortinas y cruz del marco */}
          <path d={`M ${wx - an / 2} ${wy - al / 2} q 120 ${al * 0.5} 30 ${al} l -30 0 Z`} fill={on > 0 ? '#E8735A' : '#3A1E2A'} stroke={TINTA} strokeWidth={5} />
          <path d={`M ${wx + an / 2} ${wy - al / 2} q -120 ${al * 0.5} -30 ${al} l 30 0 Z`} fill={on > 0 ? '#E8735A' : '#3A1E2A'} stroke={TINTA} strokeWidth={5} />
          <rect x={wx - an / 2 - 60} y={wy + al / 2 + 30} width={an + 120} height={40} fill="#7A5236" stroke={TINTA} strokeWidth={8} />
        </Lienzo>
      );
    }
    case 'ojos_noche': {
      const cam = c.cam ?? {z: 1, cx: 540, cy: 960};
      const qs = e.quienes ?? c.quienes ?? [];
      return (
        <Lienzo>
          {qs.map((q, k) => {
            const p = pos(q);
            const sx = 540 + (p.x - cam.cx) * cam.z, sy = 960 + (p.cab + 150 * p.esc - cam.cy) * cam.z, r = 26 * p.esc * cam.z;
            const pest = (t + k * 13) % 70 < 4 ? 0.12 : 1; // parpadeo
            const mira = Math.sin((t + k * 20) / 18) * r * 0.35;
            return <g key={q} opacity={interpolate(t, [0, 6], [0, 1], cl)}>
              {[-1, 1].map((d) => <g key={d}>
                <ellipse cx={sx + d * r * 1.25} cy={sy} rx={r} ry={r * 1.25 * pest} fill="#FFFFFF" />
                {pest > 0.5 && <circle cx={sx + d * r * 1.25 + mira} cy={sy + r * 0.2} r={r * 0.45} fill="#0A0A14" />}
              </g>)}
            </g>;
          })}
        </Lienzo>
      );
    }
    case 'mapa_luces': return <Lienzo><MapaLuces y={e.y ?? 520} f={f} en={en} R={R} e={e} /></Lienzo>;
    case 'tejados_luz': return <TejadosLuz f={f} en={en} t0={e.enciende ? R(e.enciende) : en + 4} dur={e.dur ?? 60} semilla={e.semilla ?? 3} tm={tm(f)} />;
    case 'coche_viejo': return (
      <Lienzo>
        <CocheViejo x={e.x} y={e.y ?? c.suelo} esc={e.esc ?? 1} espejo={e.espejo} f={f} tm={tm(f)} pets={(e.petardea ?? []).map((m) => R(m))}
          color={e.color ?? '#D6A84A'} />
        {(e.petardea ?? []).map((m, j) => <Onomatopeya key={j} t="¡PUM!" x={e.x + (e.espejo ? 1 : -1) * 420 * (e.esc ?? 1)} y={(e.y ?? c.suelo) - 330 * (e.esc ?? 1)}
          f={f} en={R(m)} size={110} rot={j % 2 ? 8 : -8} />)}
      </Lienzo>
    );
  }
  return null;
};
