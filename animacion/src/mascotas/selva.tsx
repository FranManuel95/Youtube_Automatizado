// Piezas de cine reutilizables (piloto: Short 18, Juliane Koepcke). Todo genérico: sin logotipos ni marcas reales.
//   Mundos con paralaje real (capas lejos → cerca, usan la cámara):  selva_amazonica (agua: arroyo · riachuelo · rio;
//     campamento: cabaña sobre pilotes + canoa) · cielo_tormenta (nubes por capas; «viaje» = caída: las nubes suben)
//   Elementos:  asiento_avion (fila de asientos con cinturón; sigue a una mascota con «quien», o cae del techo con «cae»)
//     avion_lansa (avión de hélices genérico: «rayo» cae en el ala, «parte» lo parte en dos) · semilla_arce (sámara que gira)
//     asiento_giro (fila de asientos vista desde arriba, girando como una sámara y alejándose) · copas_brocoli (selva desde
//     arriba que se convierte en brócoli) · inventario (casillas de videojuego con tachado) · caramelos · sandalia ·
//     gusanos (salen de la manga y huyen; nada gore) · bidon (lata de gasolina que vierte) · agua_frente (agua a la cintura,
//     delante de las mascotas) · cartel_ruta (infografía en pasos encadenados con iconos)
import React from 'react';
import {interpolate, spring} from 'remotion';
import {paralaje} from './camara_cine';
import type {Cam} from './camara_cine';
import {TINTA, cl} from './piezas';
import type {Marca, Quien} from './tipos';

export type MundoCine = 'selva_amazonica' | 'cielo_tormenta';
export const MUNDOS_CINE = new Set<string>(['selva_amazonica', 'cielo_tormenta']);
type Icono = 'gafas' | 'sandalia' | 'caramelos' | 'lluvia' | 'gota' | 'rio' | 'gente' | 'casa' | 'brujula' | 'reloj';
export type ElementoSelva =
  | {tipo: 'asiento_avion'; quien?: Quien; x?: number; y?: number; plazas?: number; esc?: number; cae?: Marca; rot?: number;
      parte?: 'todo' | 'cinturon'; delante?: boolean; gira?: number}
  | {tipo: 'avion_lansa'; x: number; y: number; a_x?: number; a_y?: number; dur?: number; esc?: number; espejo?: boolean;
      rayo?: Marca; parte?: Marca; rot?: number}
  | {tipo: 'semilla_arce'; x: number; y: number; esc?: number; a_y?: number; dur?: number; giro?: number}
  | {tipo: 'asiento_giro'; x?: number; y?: number; esc?: number; a_esc?: number; dur?: number; giro?: number}
  | {tipo: 'copas_brocoli'; morph?: Marca; vuelve?: Marca; zoom?: number}
  | {tipo: 'inventario'; items: {t: Marca; icono: Icono; tacha?: boolean; texto?: string}[]; y?: number; titulo?: string}
  | {tipo: 'caramelos' | 'sandalia'; x: number; y?: number; esc?: number; rot?: number; delante?: boolean}
  | {tipo: 'gusanos'; quien: Quien; huyen?: Marca; n?: number}
  | {tipo: 'bidon'; x: number; y?: number; esc?: number; vierte?: Marca; espejo?: boolean}
  | {tipo: 'agua_frente'; y?: number; alto?: number; color?: string; delante?: boolean}
  | {tipo: 'cartel_ruta'; pasos: {icono: Icono; texto: string; t?: Marca}[]; y?: number; titulo?: string};
export const TIPOS_SELVA = new Set(['asiento_avion', 'avion_lansa', 'semilla_arce', 'asiento_giro', 'copas_brocoli', 'inventario',
  'caramelos', 'sandalia', 'gusanos', 'bidon', 'agua_frente', 'cartel_ruta']);
export const MUNDO_SELVA = new Set(['asiento_avion', 'avion_lansa', 'semilla_arce', 'asiento_giro', 'copas_brocoli', 'caramelos',
  'sandalia', 'gusanos', 'bidon', 'agua_frente']);
type Pos = {x: number; cab: number; esc: number};
export type CtxSelva = {R: (m: string) => number; pos: (q: Quien) => Pos; tm: (fr: number) => number; suelo: number};

const L = 7;
const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const Lienzo: React.FC<{children: React.ReactNode; op?: number}> = ({children, op}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: op}}>{children}</svg>);

// ---------------- mundos ----------------
const Capa: React.FC<{cam: Cam; k: number; children: React.ReactNode; dx?: number}> = ({cam, k, children, dx = 0}) => (
  <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `${paralaje(cam, k)} translateX(${dx}px)`}}>
    <Lienzo>{children}</Lienzo>
  </div>);

const Arbol: React.FC<{x: number; base: number; alto: number; ancho: number; tronco: string; copa: string; s: number}> = ({x, base, alto, ancho, tronco, copa, s}) => (
  <g>
    <path d={`M ${x - ancho / 2} ${base} Q ${x - ancho * 0.25} ${base - alto * 0.5} ${x - ancho * 0.18} ${base - alto} L ${x + ancho * 0.18} ${base - alto}
      Q ${x + ancho * 0.25} ${base - alto * 0.5} ${x + ancho / 2} ${base} Z`} fill={tronco} />
    {/* raíces tabulares */}
    <path d={`M ${x - ancho * 1.6} ${base} Q ${x - ancho * 0.6} ${base - 40} ${x - ancho * 0.3} ${base - 160} L ${x} ${base} Z`} fill={tronco} />
    <path d={`M ${x + ancho * 1.5} ${base} Q ${x + ancho * 0.6} ${base - 50} ${x + ancho * 0.3} ${base - 150} L ${x} ${base} Z`} fill={tronco} />
    {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={x + (rnd(s + k) - 0.5) * ancho * 6} cy={base - alto - 40 + (rnd(s * 3 + k) - 0.5) * 160}
      rx={ancho * (1.6 + rnd(s + k * 7))} ry={ancho * (0.9 + rnd(s + k * 5) * 0.6)} fill={copa} />)}
  </g>);

const Liana: React.FC<{x: number; y0: number; largo: number; tm: number; s: number; color: string}> = ({x, y0, largo, tm, s, color}) => {
  const b = 30 * Math.sin(tm / 50 + s);
  return <path d={`M ${x} ${y0} C ${x + 60 + b} ${y0 + largo * 0.35} ${x - 70 + b} ${y0 + largo * 0.7} ${x + b * 1.4} ${y0 + largo}`}
    fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" />;
};

export const SelvaAmazonica: React.FC<{cam: Cam; f: number; tm: number; suelo: number; scroll: number; agua?: string; campamento?: boolean; luz?: string}> = (
  {cam, f, tm, suelo, scroll, agua = 'ninguna', campamento}) => {
  const ancho = agua === 'rio' ? 420 : agua === 'riachuelo' ? 190 : agua === 'arroyo' ? 70 : 0;
  const sc = (k: number) => -(scroll * k) % 1400;
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      {/* cielo velado entre copas */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #A9C2A6 0%, #6E9474 32%, #3D6447 60%, #26442F 100%)'}} />
      <Capa cam={cam} k={0.2} dx={sc(0.2)}>
        {Array.from({length: 9}, (_, k) => <Arbol key={k} x={-200 + k * 190} base={suelo - 260} alto={760 + rnd(k) * 260} ancho={34}
          tronco="#7E9C83" copa="#8FAE90" s={k + 1} />)}
      </Capa>
      <Capa cam={cam} k={0.45} dx={sc(0.45)}>
        {Array.from({length: 7}, (_, k) => <Arbol key={k} x={-150 + k * 230 + rnd(k + 9) * 60} base={suelo - 150} alto={820 + rnd(k + 3) * 300} ancho={52}
          tronco="#4E6B52" copa="#557C58" s={k + 20} />)}
        {Array.from({length: 6}, (_, k) => <Liana key={k} x={-40 + k * 220} y0={-20} largo={700 + rnd(k) * 400} tm={tm} s={k} color="#46664A" />)}
      </Capa>
      <Capa cam={cam} k={0.75} dx={sc(0.75)}>
        {[[-60, 80, 1200], [880, 96, 1350], [1220, 70, 1100]].map(([x, an, al], k) => (
          <Arbol key={k} x={x} base={suelo - 40} alto={al} ancho={an} tronco="#3A2E24" copa="#2F5A34" s={k + 40} />))}
        {Array.from({length: 4}, (_, k) => <Liana key={k} x={120 + k * 280} y0={-40} largo={900 + rnd(k + 4) * 400} tm={tm} s={k + 5} color="#2E4A2C" />)}
      </Capa>
      {/* suelo y agua (k=1: se mueve con la cámara) */}
      <div style={{position: 'absolute', inset: 0}}>
        <Lienzo>
          <rect x={-600} y={suelo - 70} width={2280} height={1920 - suelo + 400} fill="#3B3222" />
          <path d={`M -600 ${suelo - 70} Q 300 ${suelo - 110} 1080 ${suelo - 70} L 1680 ${suelo - 70} L 1680 ${suelo - 30} L -600 ${suelo - 30} Z`} fill="#4A5B2E" />
          {ancho > 0 && <>
            <path d={`M -600 ${suelo - 60 - ancho * 0.25} Q 540 ${suelo - 80 - ancho * 0.35} 1680 ${suelo - 60 - ancho * 0.2} L 1680 ${suelo - 60 + ancho * 0.6}
              Q 540 ${suelo - 40 + ancho * 0.55} -600 ${suelo - 60 + ancho * 0.6} Z`} fill={agua === 'rio' ? '#6F7F5E' : '#4E93AE'} />
            {Array.from({length: 10}, (_, k) => {
              const x = ((k * 230 + tm * (agua === 'rio' ? 2.2 : 3.5)) % 2200) - 600, y = suelo - 60 + (rnd(k) - 0.2) * ancho * 0.6;
              return <path key={k} d={`M ${x} ${y} q 30 -8 60 0`} stroke={agua === 'rio' ? '#C9D8C4' : '#E4F6FF'} strokeWidth={agua === 'rio' ? 4 : 5} fill="none" opacity={agua === 'rio' ? 0.6 : 0.85} strokeLinecap="round" />;
            })}
          </>}
          {campamento && <g>
            {/* cabaña sobre pilotes con techo de hojas */}
            {[760, 840, 930, 1010].map((x) => <rect key={x} x={x} y={suelo - 320} width={16} height={260} fill="#5A4330" />)}
            <rect x={740} y={suelo - 360} width={300} height={60} fill="#7A5B3A" stroke={TINTA} strokeWidth={5} />
            <rect x={770} y={suelo - 520} width={240} height={165} fill="#8A6A44" stroke={TINTA} strokeWidth={5} />
            <rect x={860} y={suelo - 480} width={60} height={125} fill="#3A2A1C" />
            <path d={`M 700 ${suelo - 500} L 890 ${suelo - 650} L 1080 ${suelo - 500} Z`} fill="#B49A52" stroke={TINTA} strokeWidth={5} />
            {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M ${720 + k * 60} ${suelo - 505} l 12 30`} stroke="#8C7538" strokeWidth={5} />)}
            {/* canoa en la orilla */}
            <path d={`M 80 ${suelo - 70} Q 300 ${suelo - 10} 560 ${suelo - 80} L 540 ${suelo - 110} Q 300 ${suelo - 70} 90 ${suelo - 105} Z`} fill="#6B4426" stroke={TINTA} strokeWidth={5} />
            <line x1={420} y1={suelo - 140} x2={600} y2={suelo - 40} stroke="#4A2F1C" strokeWidth={9} strokeLinecap="round" />
          </g>}
          {/* helechos y raíces del suelo */}
          {Array.from({length: 9}, (_, k) => {
            const x = -80 + k * 150 + rnd(k + 70) * 60, y = suelo - 40 + rnd(k) * 30, s = 0.8 + rnd(k + 2) * 0.6;
            return <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
              {[-50, -25, 0, 25, 50].map((a) => <path key={a} d={`M 0 0 Q ${a * 1.4} -60 ${a * 2.4} -40`} stroke="#355C2E" strokeWidth={11} fill="none" strokeLinecap="round"
                transform={`rotate(${3 * Math.sin(tm / 40 + k + a)})`} />)}
            </g>;
          })}
        </Lienzo>
      </div>
    </div>
  );
};

export const CieloTormenta: React.FC<{cam: Cam; f: number; tm: number; scroll: number}> = ({cam, tm, scroll}) => {
  const nube = (k: number, cap: number, col: string) => {
    const x = (rnd(k + cap * 17) * 1500 - 200), y0 = rnd(k * 3 + cap) * 2400 - 200;
    const y = ((y0 - scroll * (0.3 + cap * 0.5)) % 2400 + 2400) % 2400 - 300; // caída: las nubes suben
    const r = 160 + rnd(k + 5) * 160 + cap * 60;
    return <g key={`${cap}-${k}`} opacity={0.9}>
      <ellipse cx={x + Math.sin(tm / 90 + k) * 20} cy={y} rx={r * 1.6} ry={r * 0.6} fill={col} />
      <ellipse cx={x - r * 0.6} cy={y - r * 0.25} rx={r * 0.8} ry={r * 0.5} fill={col} />
      <ellipse cx={x + r * 0.7} cy={y - r * 0.2} rx={r * 0.9} ry={r * 0.55} fill={col} />
    </g>;
  };
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1F2638 0%, #39445E 45%, #5B6680 100%)'}} />
      <Capa cam={cam} k={0.25}>{Array.from({length: 7}, (_, k) => nube(k, 0, '#4A5570'))}</Capa>
      <Capa cam={cam} k={0.6}>{Array.from({length: 6}, (_, k) => nube(k, 1, '#323B52'))}</Capa>
      <Capa cam={cam} k={1.0}>{Array.from({length: 4}, (_, k) => nube(k, 2, '#262D40'))}</Capa>
    </div>
  );
};

// ---------------- iconos para infografías ----------------
const IconoDib: React.FC<{i: Icono; s?: number}> = ({i, s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {i === 'gafas' && <g fill="none" stroke={TINTA} strokeWidth={9}>
      <circle cx={-40} cy={0} r={30} fill="#CDEBFF" /><circle cx={40} cy={0} r={30} fill="#CDEBFF" /><path d="M -10 -4 Q 0 -14 10 -4" /></g>}
    {i === 'sandalia' && <g stroke={TINTA} strokeWidth={6}>
      <path d="M -25 -60 Q 20 -70 26 -20 Q 30 40 10 62 Q -20 70 -28 30 Q -40 -20 -25 -60 Z" fill="#C77B3A" />
      <path d="M -26 -18 L 24 -26 M -28 10 L 26 4" stroke="#7A3E14" strokeWidth={9} /></g>}
    {i === 'caramelos' && <g stroke={TINTA} strokeWidth={6}>
      <path d="M -40 -50 L 40 -50 L 48 55 L -48 55 Z" fill="#F4F0FF" opacity={0.95} />
      <path d="M -40 -50 L -30 -66 L 30 -66 L 40 -50" fill="#FF6FA8" />
      {[[-18, 0, '#FF5A5A'], [16, -14, '#FFD23F'], [10, 28, '#2EC4F1'], [-20, 32, '#7BD389']].map(([x, y, c], k) => (
        <g key={k}><ellipse cx={x as number} cy={y as number} rx={14} ry={10} fill={c as string} strokeWidth={4} /></g>))}</g>}
    {(i === 'lluvia' || i === 'gota') && <g stroke={TINTA} strokeWidth={6}>
      {i === 'lluvia' && <ellipse cx={0} cy={-30} rx={56} ry={30} fill="#9AA8BC" />}
      <path d={i === 'lluvia' ? 'M -20 10 q -10 18 0 26 q 10 -8 0 -26 M 20 20 q -10 18 0 26 q 10 -8 0 -26' : 'M 0 -55 Q -45 10 0 50 Q 45 10 0 -55 Z'} fill="#4FB3FF" /></g>}
    {i === 'rio' && <g fill="none" strokeWidth={14}>
      <path d="M -50 -50 Q 0 -30 -10 0 Q -20 30 40 50" stroke="#4FB3FF" /><path d="M 20 30 L 42 52 L 14 58" stroke={TINTA} strokeWidth={8} /></g>}
    {i === 'gente' && <g stroke={TINTA} strokeWidth={6}>
      <circle cx={-24} cy={-30} r={16} fill="#FFD9B0" /><path d="M -46 40 Q -24 -14 -2 40 Z" fill="#FF9F43" />
      <circle cx={26} cy={-24} r={14} fill="#FFD9B0" /><path d="M 6 42 Q 26 -4 46 42 Z" fill="#2EC4F1" /></g>}
    {i === 'casa' && <g stroke={TINTA} strokeWidth={6}><path d="M -50 0 L 0 -48 L 50 0 Z" fill="#B49A52" /><rect x={-38} y={0} width={76} height={46} fill="#8A6A44" /></g>}
    {i === 'brujula' && <g stroke={TINTA} strokeWidth={6}><circle r={46} fill="#fff" /><path d="M 0 -36 L 10 0 L 0 36 L -10 0 Z" fill="#FF5A5A" /></g>}
    {i === 'reloj' && <g stroke={TINTA} strokeWidth={6}><circle r={46} fill="#fff" /><path d="M 0 0 L 0 -30 M 0 0 L 22 10" strokeWidth={8} /></g>}
  </g>);

const FUENTE = "'Arial Black', 'Arial', sans-serif";
const Tacha: React.FC<{a: number}> = ({a}) => (
  <g stroke="#FF3B3B" strokeWidth={14} strokeLinecap="round">
    <line x1={-70} y1={-70} x2={-70 + 140 * Math.min(1, a * 2)} y2={-70 + 140 * Math.min(1, a * 2)} />
    {a > 0.5 && <line x1={70} y1={-70} x2={70 - 140 * Math.min(1, (a - 0.5) * 2)} y2={-70 + 140 * Math.min(1, (a - 0.5) * 2)} />}
  </g>);

// ---------------- piezas ----------------
export const PiezaSelva: React.FC<{e: ElementoSelva; f: number; en: number; fin: number; c: CtxSelva}> = ({e, f, en, fin, c}) => {
  const {R, pos, tm, suelo} = c;
  const a = f - en;
  switch (e.tipo) {
    case 'asiento_avion': {
      let x = e.x ?? 540, base = e.y ?? suelo, k = (e.esc ?? 1);
      if (e.quien) { const p = pos(e.quien); x = p.x; base = p.cab + 380 * p.esc; k = (e.esc ?? 1) * p.esc / 0.62; }
      let rot = e.rot ?? 0;
      if (e.cae) { // cae del techo con rebote
        const t0 = R(e.cae), s = spring({frame: f - t0, fps: 30, config: {damping: 7, stiffness: 120}});
        base = -500 + (base + 500) * Math.min(1.08, s); rot += (1 - Math.min(1, s)) * -25;
      }
      const giro = e.gira ? Math.cos((f - en) * e.gira) : 1;
      const n = e.plazas ?? 3, w = 230;
      const asiento = (j: number) => {
        const sx = (j - (n - 1) / 2) * w;
        return <g key={j} transform={`translate(${sx} 0)`}>
          <rect x={-100} y={-470} width={200} height={380} rx={40} fill="#3C5A8A" stroke={TINTA} strokeWidth={L} />
          <rect x={-80} y={-455} width={160} height={70} rx={20} fill="#EDEFF5" stroke={TINTA} strokeWidth={5} />
          <rect x={-110} y={-120} width={220} height={90} rx={30} fill="#33507D" stroke={TINTA} strokeWidth={L} />
          <rect x={-118} y={-210} width={26} height={120} rx={12} fill="#9AA3B5" stroke={TINTA} strokeWidth={5} />
        </g>;
      };
      const cinturon = (j: number) => {
        const sx = (j - (n - 1) / 2) * w;
        return <g key={`c${j}`} transform={`translate(${sx} 0)`}>
          <path d="M -95 -100 L 95 -100" stroke="#5B5F6B" strokeWidth={22} strokeLinecap="round" />
          <rect x={-26} y={-116} width={52} height={32} rx={6} fill="#D6DAE2" stroke={TINTA} strokeWidth={5} />
        </g>;
      };
      return (
        <Lienzo>
          <g transform={`translate(${x} ${base}) rotate(${rot}) scale(${k * giro} ${k})`}>
            {e.parte !== 'cinturon' && <>
              {Array.from({length: n}, (_, j) => asiento(j))}
              <path d={`M ${-n * w / 2} -30 L ${n * w / 2} -30 M ${-n * w / 2 + 40} -30 L ${-n * w / 2 + 20} 0 M ${n * w / 2 - 40} -30 L ${n * w / 2 - 20} 0`}
                stroke="#6B7280" strokeWidth={14} strokeLinecap="round" />
            </>}
            {e.parte !== 'todo' && (e.quien ? cinturon((n - 1) / 2) : Array.from({length: n}, (_, j) => cinturon(j)))}
          </g>
        </Lienzo>);
    }
    case 'avion_lansa': {
      const dur = e.dur ?? Math.max(1, fin - en), u = interpolate(a, [0, dur], [0, 1], cl);
      const x = e.x + ((e.a_x ?? e.x) - e.x) * u, y = e.y + ((e.a_y ?? e.y) - e.y) * u;
      const fr = e.rayo ? f - R(e.rayo) : -1, fp = e.parte ? f - R(e.parte) : -1;
      const sep = fp > 0 ? Math.min(1, fp / 40) : 0;
      const helice = (hx: number, hy: number) => <ellipse cx={hx} cy={hy} rx={10} ry={70 * Math.abs(Math.sin(f * 1.7))} fill="#C9CED8" opacity={0.7} />;
      const fuego = fr > 0;
      const delantera = (
        <g transform={`translate(${-sep * 90} ${sep * 120}) rotate(${-sep * 22})`}>
          <path d="M 0 -60 L 260 -60 Q 400 -55 420 0 Q 400 50 260 55 L 0 55 Z" fill="#F2F4F8" stroke={TINTA} strokeWidth={L} />
          <path d="M 0 -8 L 400 -8 L 412 10 L 0 10 Z" fill="#2E5B9A" />
          {Array.from({length: 6}, (_, k) => <circle key={k} cx={40 + k * 40} cy={-28} r={9} fill="#7FB2E0" stroke={TINTA} strokeWidth={3} />)}
          <path d="M 330 -50 Q 380 -48 398 -20 L 340 -20 Z" fill="#7FB2E0" stroke={TINTA} strokeWidth={4} />
          <path d="M 40 20 L 180 20 L 120 150 L 80 150 Z" fill="#D9DDE5" stroke={TINTA} strokeWidth={L} />
          <rect x={110} y={58} width={70} height={30} rx={12} fill="#9AA3B5" stroke={TINTA} strokeWidth={5} />{helice(184, 73)}
        </g>);
      const trasera = (
        <g transform={`translate(${sep * 70} ${sep * 160}) rotate(${sep * 30})`}>
          <path d="M 0 -60 L -260 -60 Q -330 -60 -370 -150 L -320 -150 L -260 -60 M -370 -20 L -260 -50 L 0 -60 L 0 55 L -280 40 Q -350 30 -380 -10 Z"
            fill="#F2F4F8" stroke={TINTA} strokeWidth={L} />
          <path d="M -370 -150 L -320 -150 L -280 -60 L -340 -60 Z" fill="#2E5B9A" stroke={TINTA} strokeWidth={5} />
          <path d="M 0 -8 L -370 -8 L -375 8 L 0 10 Z" fill="#2E5B9A" />
          {Array.from({length: 5}, (_, k) => <circle key={k} cx={-40 - k * 40} cy={-28} r={9} fill="#7FB2E0" stroke={TINTA} strokeWidth={3} />)}
          <path d="M -20 20 L -180 20 L -140 160 L -90 160 Z" fill="#D9DDE5" stroke={TINTA} strokeWidth={L} />
          <rect x={-170} y={60} width={70} height={30} rx={12} fill="#9AA3B5" stroke={TINTA} strokeWidth={5} />{helice(-98, 75)}
          {fuego && <g>
            {[0, 1, 2].map((k) => <ellipse key={k} cx={-120 + 8 * Math.sin(f + k)} cy={110 + k * 6} rx={34 - k * 8} ry={22 - k * 4}
              fill={['#FF6A00', '#FFB020', '#FFF1A0'][k]} opacity={0.9} />)}
            {[0, 1, 2, 3].map((k) => { const h = ((fr + k * 9) % 36) / 36; return <circle key={`h${k}`} cx={-140 - h * 220} cy={100 - h * 40} r={18 + h * 40} fill="#3A3A44" opacity={0.6 * (1 - h)} />; })}
          </g>}
        </g>);
      return (
        <Lienzo>
          <g transform={`translate(${x} ${y}) rotate(${e.rot ?? 0}) scale(${(e.esc ?? 1) * (e.espejo ? -1 : 1)} ${e.esc ?? 1})`}>
            {trasera}{delantera}
            {fp > 0 && fp < 30 && Array.from({length: 8}, (_, k) => {
              const ang = rnd(k) * 6.28, d = fp * (5 + rnd(k + 3) * 5);
              return <rect key={k} x={Math.cos(ang) * d} y={Math.sin(ang) * d + fp * fp * 0.12} width={18} height={10} fill="#C9CED8" stroke={TINTA} strokeWidth={3}
                transform={`rotate(${fp * 20 * rnd(k + 1)} ${Math.cos(ang) * d} ${Math.sin(ang) * d})`} />;
            })}
          </g>
          {fr >= 0 && fr < 10 && <g>
            <path d={`M ${x - 40} -40 L ${x - 120} ${y * 0.35} L ${x - 60} ${y * 0.4} L ${x - 150} ${y * 0.7} L ${x - 90} ${y * 0.72} L ${x - 140} ${y + 100}`}
              stroke="#E8F0FF" strokeWidth={14} fill="none" strokeLinejoin="bevel" opacity={fr % 3 === 2 ? 0.3 : 1} />
            <path d={`M ${x - 40} -40 L ${x - 120} ${y * 0.35} L ${x - 60} ${y * 0.4} L ${x - 150} ${y * 0.7} L ${x - 90} ${y * 0.72} L ${x - 140} ${y + 100}`}
              stroke="#8FB4FF" strokeWidth={36} fill="none" opacity={0.35} />
          </g>}
        </Lienzo>);
    }
    case 'semilla_arce': {
      const dur = e.dur ?? Math.max(1, fin - en), y = e.y + ((e.a_y ?? e.y + 600) - e.y) * interpolate(a, [0, dur], [0, 1], cl);
      const g = a * (e.giro ?? 24);
      return (
        <Lienzo>
          <g transform={`translate(${e.x + 30 * Math.sin(a / 9)} ${y}) rotate(${g}) scale(${e.esc ?? 1})`}>
            <path d="M 0 0 Q 60 -40 190 -30 Q 220 -10 190 18 Q 90 30 0 0 Z" fill="#C98B3A" stroke={TINTA} strokeWidth={6} opacity={0.95} />
            {[0.3, 0.55, 0.8].map((t) => <path key={t} d={`M ${t * 30} -2 Q ${t * 120} -18 ${t * 220} -10`} stroke="#8A5A1E" strokeWidth={3} fill="none" />)}
            <ellipse cx={0} cy={0} rx={30} ry={22} fill="#8A5A1E" stroke={TINTA} strokeWidth={6} />
          </g>
        </Lienzo>);
    }
    case 'asiento_giro': {
      const dur = e.dur ?? Math.max(1, fin - en), u = interpolate(a, [0, dur], [0, 1], cl);
      const s = (e.esc ?? 1) + ((e.a_esc ?? 0.25) - (e.esc ?? 1)) * u, g = a * (e.giro ?? 18);
      return (
        <Lienzo>
          <g transform={`translate(${(e.x ?? 540) + 40 * Math.sin(a / 11)} ${e.y ?? 980}) rotate(${g}) scale(${s})`}>
            {[-1, 0, 1].map((j) => <g key={j} transform={`translate(${j * 170} 0)`}>
              <rect x={-75} y={-60} width={150} height={150} rx={26} fill="#33507D" stroke={TINTA} strokeWidth={L} />
              <rect x={-80} y={-100} width={160} height={50} rx={18} fill="#3C5A8A" stroke={TINTA} strokeWidth={L} />
            </g>)}
            {/* Topo visto desde arriba: cabeza, orejas, hombros y el cinturón */}
            <ellipse cx={0} cy={30} rx={92} ry={70} fill="#7D7AA6" stroke={TINTA} strokeWidth={L} />
            <circle cx={0} cy={10} r={58} fill="#8E8BB8" stroke={TINTA} strokeWidth={L} />
            <ellipse cx={-56} cy={-12} rx={20} ry={14} fill="#7D7AA6" stroke={TINTA} strokeWidth={5} />
            <ellipse cx={56} cy={-12} rx={20} ry={14} fill="#7D7AA6" stroke={TINTA} strokeWidth={5} />
            <rect x={-95} y={58} width={190} height={18} fill="#5B5F6B" />
            {/* salacot (continuidad con el vestuario de explorador) */}
            <ellipse cx={0} cy={8} rx={74} ry={66} fill="#D9C38E" stroke={TINTA} strokeWidth={5} />
            <circle cx={0} cy={8} r={42} fill="#E8D9A8" stroke={TINTA} strokeWidth={4} />
            {/* brazos agitándose */}
            {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 80} 40 Q ${sd * 150} ${-20 + 30 * Math.sin(a / 2 + sd)} ${sd * 190} ${-60 + 40 * Math.sin(a / 2 + sd)}`}
              stroke="#7D7AA6" strokeWidth={26} strokeLinecap="round" fill="none" />)}
          </g>
        </Lienzo>);
    }
    case 'copas_brocoli': {
      const m = e.morph ? interpolate(f, [R(e.morph), R(e.morph) + 2], [0, 1], cl) * (e.vuelve ? interpolate(f, [R(e.vuelve), R(e.vuelve) + 2], [1, 0], cl) : 1) : 0;
      const z = 1 + (e.zoom ?? 0.25) * interpolate(a, [0, Math.max(1, fin - en)], [0, 1], cl);
      return (
        <div style={{position: 'absolute', inset: 0, background: '#1E3A22', overflow: 'hidden'}}>
          <Lienzo>
            <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
              {/* río serpenteante visto desde arriba */}
              <path d="M -100 300 Q 300 500 420 900 Q 520 1250 900 1400 Q 1100 1480 1200 1800" stroke="#6F8A7A" strokeWidth={70} fill="none" />
              {Array.from({length: 46}, (_, k) => {
                const x = (k % 7) * 175 + (Math.floor(k / 7) % 2) * 85 - 40 + rnd(k) * 40, y = Math.floor(k / 7) * 300 - 40 + rnd(k + 3) * 60;
                const r = 95 + rnd(k + 9) * 45, verde = ['#2F6B35', '#3D7F3A', '#2A5C30', '#4A8C3E'][k % 4];
                const br = ['#6FD05A', '#86DE68', '#5CC24D', '#9BE87A'][k % 4]; // brócoli de dibujo: verde vivo, salta a la vista
                return <g key={k} transform={`translate(${x} ${y})`}>
                  <circle r={r} fill={verde} opacity={1 - m} />
                  {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.26 + k) * r * 0.5} cy={Math.sin(j * 1.26 + k) * r * 0.5} r={r * 0.42}
                    fill={verde} opacity={1 - m} stroke="#1E3A22" strokeOpacity={0.4} strokeWidth={4} />)}
                  {m > 0 && <g opacity={m} transform={`scale(${0.7 + 0.3 * m})`}>
                    {Array.from({length: 9}, (_, j) => <circle key={j} cx={Math.cos(j * 0.7 + k) * r * (0.25 + (j % 3) * 0.2)} cy={Math.sin(j * 0.7 + k) * r * (0.25 + (j % 3) * 0.2)}
                      r={r * 0.3} fill={br} stroke="#1F6B2A" strokeWidth={6} />)}
                    {Array.from({length: 12}, (_, j) => <circle key={`p${j}`} cx={(rnd(k * 9 + j) - 0.5) * r * 1.4} cy={(rnd(k * 7 + j) - 0.5) * r * 1.4} r={7} fill="#1F6B2A" opacity={0.6} />)}
                  </g>}
                </g>;
              })}
            </g>
          </Lienzo>
        </div>);
    }
    case 'inventario': {
      const y = e.y ?? 560, n = e.items.length, w = 220, x0 = 540 - ((n - 1) * w) / 2;
      const ent = spring({frame: a, fps: 30, config: {damping: 12, stiffness: 150}});
      return (
        <Lienzo>
          <g transform={`translate(0 ${(1 - ent) * -400})`}>
            <rect x={x0 - 140} y={y - 170} width={(n - 1) * w + 280} height={320} rx={30} fill="#141A2E" opacity={0.88} stroke="#fff" strokeWidth={6} />
            <text x={540} y={y - 118} textAnchor="middle" fontFamily={FUENTE} fontSize={42} fill="#FFD23F">{e.titulo ?? 'INVENTARIO'}</text>
            {e.items.map((it, j) => {
              const t0 = R(it.t), s = spring({frame: f - t0, fps: 30, config: {damping: 10, stiffness: 180}});
              const x = x0 + j * w;
              return <g key={j} transform={`translate(${x} ${y + 20})`}>
                <rect x={-90} y={-90} width={180} height={180} rx={22} fill="#26304A" stroke="#7C8BB0" strokeWidth={5} />
                {f >= t0 && <g transform={`scale(${s})`}><IconoDib i={it.icono} s={1.2} />{it.tacha && <Tacha a={interpolate(f - t0 - 8, [0, 10], [0, 1], cl)} />}</g>}
                {it.texto && f >= t0 && <text y={125} textAnchor="middle" fontFamily={FUENTE} fontSize={30} fill="#fff" opacity={s}>{it.texto}</text>}
              </g>;
            })}
          </g>
        </Lienzo>);
    }
    case 'caramelos': case 'sandalia': return (
      <Lienzo>
        <g transform={`translate(${e.x} ${e.y ?? suelo - 20}) rotate(${e.rot ?? 0}) scale(${e.esc ?? 1})`}>
          <IconoDib i={e.tipo} s={1.6} />
        </g>
      </Lienzo>);
    case 'gusanos': {
      const p = pos(e.quien), h = e.huyen ? f - R(e.huyen) : -1, n = e.n ?? 6;
      return (
        <Lienzo>
          {Array.from({length: n}, (_, k) => {
            const sale = Math.min(1, a / 14);
            const ang = (k / n) * Math.PI * 1.2 + Math.PI * 0.9, d = h > 0 ? h * (12 + rnd(k) * 8) : 0;
            const x = p.x + 120 * p.esc + Math.cos(ang) * d, y = p.cab + 300 * p.esc + Math.sin(ang) * d * 0.4 + (h > 0 ? 0 : -30 * sale * rnd(k));
            const ond = Math.sin(f * 0.8 + k) * 6;
            return <g key={k} transform={`translate(${x} ${y}) scale(${sale * p.esc / 0.62 * 1.5}) scale(${Math.cos(ang) < 0 ? -1 : 1} 1)`}>
              <path d={`M -30 0 Q -15 ${-14 + ond} 0 0 Q 15 ${14 - ond} 30 0`} stroke="#F4A6B8" strokeWidth={20} strokeLinecap="round" fill="none" />
              <circle cx={30} cy={-4} r={4} fill={TINTA} />
              {h > 0 && h % 10 < 6 && <path d="M 10 -30 q 4 -10 8 0 q -4 6 -8 0" fill="#7FD3FF" />}
            </g>;
          })}
        </Lienzo>);
    }
    case 'bidon': {
      const v = e.vierte ? f - R(e.vierte) : -1, inc = v > 0 ? Math.min(1, v / 10) * 70 : 0;
      return (
        <Lienzo>
          <g transform={`translate(${e.x} ${e.y ?? suelo - 160}) scale(${(e.esc ?? 1) * (e.espejo ? -1 : 1)} ${e.esc ?? 1}) rotate(${inc})`}>
            <rect x={-70} y={-90} width={140} height={180} rx={18} fill="#D8382F" stroke={TINTA} strokeWidth={L} />
            <path d="M -40 -60 L 40 60 M 40 -60 L -40 60" stroke="#A82820" strokeWidth={8} />
            <rect x={30} y={-125} width={36} height={40} rx={6} fill="#B0B6C2" stroke={TINTA} strokeWidth={5} />
            <rect x={-60} y={-120} width={60} height={22} rx={10} fill="none" stroke={TINTA} strokeWidth={7} />
            {v > 8 && <path d={`M 50 -125 Q 120 -170 ${150 + 10 * Math.sin(f)} -60`} stroke="#FFE27A" strokeWidth={14} fill="none" opacity={0.8} strokeLinecap="round" />}
          </g>
        </Lienzo>);
    }
    case 'agua_frente': {
      const y = e.y ?? suelo - 260, alto = e.alto ?? 600;
      return (
        <Lienzo>
          <path d={`M -100 ${y} ${Array.from({length: 13}, (_, k) => `Q ${-60 + k * 100} ${y + 14 * Math.sin(tm(f) / 9 + k)} ${k * 100} ${y}`).join(' ')} L 1200 ${y + alto} L -100 ${y + alto} Z`}
            fill={e.color ?? '#4F86A0'} opacity={0.86} />
          <path d={`M -100 ${y} ${Array.from({length: 13}, (_, k) => `Q ${-60 + k * 100} ${y + 14 * Math.sin(tm(f) / 9 + k)} ${k * 100} ${y}`).join(' ')}`}
            fill="none" stroke="#DDF2FF" strokeWidth={10} opacity={0.8} />
          {Array.from({length: 6}, (_, k) => <path key={k} d={`M ${((k * 210 + tm(f) * 3) % 1300) - 100} ${y + 30 + (k % 3) * 40} q 40 -10 80 0`} stroke="#D9E8DF" strokeWidth={6} fill="none" opacity={0.6} />)}
        </Lienzo>);
    }
    case 'cartel_ruta': {
      const y = e.y ?? 560, n = e.pasos.length, w = 300, x0 = 540 - ((n - 1) * w) / 2;
      const ent = spring({frame: a, fps: 30, config: {damping: 12, stiffness: 140}});
      return (
        <Lienzo>
          <g transform={`translate(540 ${y}) scale(${ent}) translate(-540 ${-y})`}>
            <rect x={60} y={y - (e.titulo ? 230 : 160)} width={960} height={e.titulo ? 420 : 350} rx={36} fill="#FFF8E7" stroke={TINTA} strokeWidth={10} />
            {e.titulo && <text x={540} y={y - 160} textAnchor="middle" fontFamily={FUENTE} fontSize={44} fill={TINTA}>{e.titulo}</text>}
            {e.pasos.map((p, j) => {
              const t0 = p.t ? R(p.t) : en + j * 12, s = spring({frame: f - t0, fps: 30, config: {damping: 10, stiffness: 170}});
              const x = x0 + j * w;
              return <g key={j} opacity={f >= t0 ? 1 : 0}>
                <g transform={`translate(${x} ${y - 30}) scale(${s})`}><IconoDib i={p.icono} s={1.15} /></g>
                <text x={x} y={y + 105} textAnchor="middle" fontFamily={FUENTE} fontSize={34} fill={TINTA}>{p.texto}</text>
                {j < n - 1 && <path d={`M ${x + 85} ${y - 30} L ${x + w - 85} ${y - 30} M ${x + w - 108} ${y - 52} L ${x + w - 85} ${y - 30} L ${x + w - 108} ${y - 8}`}
                  stroke="#2EC4F1" strokeWidth={14} strokeLinecap="round" fill="none" opacity={interpolate(f - t0 - 6, [0, 6], [0, 1], cl)} />}
              </g>;
            })}
          </g>
        </Lienzo>);
    }
  }
};
