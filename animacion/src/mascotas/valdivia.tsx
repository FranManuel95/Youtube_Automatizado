// Piezas del Short 15 (terremoto de Valdivia, 1960), reutilizables para episodios de terremotos y tsunamis:
//   Valdivia      · mundo «valdivia»: ciudad de casas de madera de colores junto a un río, con los Andes nevados al fondo
//   grieta        · grieta en zigzag que parte el suelo y se abre de golpe (abre) y vuelve a cerrarse (cierra)
//   farola        · farola de hierro; balancea = se mece como un metrónomo
//   sismografo    · tarjeta con la aguja del sismógrafo: tranquila y, desde «fuerte», se sale del papel
//   planeta       · la Tierra vibrando como una campana, con ondas concéntricas («dooong»)
//   mapa_pacifico · mapa del Pacífico: un topo con maleta corre hacia Japón y el frente del tsunami lo adelanta,
//                   con las horas de llegada a Hawái y Japón
//   derrumbe      · ladera que se desploma y tapa el río; el lago sube y unas siluetas con pala abren un canal
// Todo vectorial y determinista.
import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const muelle = (f: number, t0: number, d = 14, s = 120) => (f < t0 ? 0 : spring({frame: f - t0, fps: FPS, config: {damping: d, stiffness: s}}));
const fuente = 'Inter';

export type ElementoValdivia =
  | {tipo: 'grieta'; x: number; y?: number; ancho?: number; abre: Marca; cierra?: Marca}
  | {tipo: 'farola'; x: number; y?: number; esc?: number; balancea?: Marca; para?: Marca}
  | {tipo: 'sismografo'; y?: number; fuerte?: Marca}
  | {tipo: 'planeta'; y?: number; r?: number}
  | {tipo: 'mapa_pacifico'; y?: number; ola: Marca; dur?: number; hawai?: Marca; japon?: Marca}
  | {tipo: 'derrumbe'; y?: number; cae: Marca; cava: Marca; vacia: Marca};

export const TIPOS_VALDIVIA = new Set(['grieta', 'farola', 'sismografo', 'planeta', 'mapa_pacifico', 'derrumbe']);
export const MUNDO_VALDIVIA = new Set(['grieta', 'farola']);

export type CtxValdivia = {R: (m: string) => number; suelo: number};

const cielo = (luz: string) =>
  luz === 'noche' ? ['#1D2350', '#3B3F7A'] : luz === 'atardecer' ? ['#F08A5D', '#FFD39A'] : ['#7CCBF2', '#DDF4FF'];

const COLORES_CASA = ['#E5484D', '#F2C14E', '#5B8DEF', '#3BB273', '#F28C38', '#B07CD8', '#4FC1C9'];

// casa de madera de dos aguas con tablas horizontales (pies en el origen)
const CasaMadera: React.FC<{w: number; h: number; color: string; k: number}> = ({w, h, color, k}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={TINTA} strokeWidth={5} />
    {Array.from({length: Math.floor(h / 26)}, (_, j) => (
      <path key={j} d={`M ${-w / 2} ${-h + 26 * (j + 1)} L ${w / 2} ${-h + 26 * (j + 1)}`} stroke="rgba(0,0,0,0.18)" strokeWidth={3} />
    ))}
    <path d={`M ${-w / 2 - 20} ${-h} L 0 ${-h - w * 0.42} L ${w / 2 + 20} ${-h} Z`} fill="#6B4A3A" stroke={TINTA} strokeWidth={5} />
    <rect x={-w * 0.3} y={-h * 0.72} width={w * 0.22} height={w * 0.22} fill="#FFF3C4" stroke={TINTA} strokeWidth={4} />
    <rect x={w * 0.08} y={-h * 0.72} width={w * 0.22} height={w * 0.22} fill="#FFF3C4" stroke={TINTA} strokeWidth={4} />
    <rect x={-w * 0.11} y={-h * 0.34} width={w * 0.22} height={h * 0.34} fill="#7A4A2A" stroke={TINTA} strokeWidth={4} />
    {azar(k + 70) > 0.5 && <rect x={w * 0.18} y={-h - w * 0.36} width={22} height={50} fill="#9C6B4E" stroke={TINTA} strokeWidth={4} />}
  </g>
);

export const Valdivia: React.FC<{luz: string; scroll: number; cx: number; f: number; suelo: number}> = ({luz, scroll, cx, f, suelo}) => {
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  const [c0, c1] = cielo(luz);
  const acera = suelo - 170;
  const rio = acera - 300;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 60%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        <circle cx={200} cy={250} r={80} fill="#FFF3A8" stroke={TINTA} strokeWidth={5} />
        {/* los Andes nevados */}
        <g transform={`translate(${-capa(0.1)} 0)`}>
          {[[-250, 360], [120, 470], [480, 380], [860, 520], [1240, 400]].map(([x, h], k) => (
            <g key={k}>
              <path d={`M ${x - 330} ${rio} L ${x} ${rio - h} L ${x + 330} ${rio} Z`} fill="#8C9BB5" stroke={TINTA} strokeWidth={5} />
              <path d={`M ${x - 92} ${rio - h + 112} L ${x} ${rio - h} L ${x + 92} ${rio - h + 112} L ${x + 40} ${rio - h + 92} L ${x} ${rio - h + 122} L ${x - 44} ${rio - h + 90} Z`}
                fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />
            </g>
          ))}
        </g>
        {/* colinas verdes y el río */}
        <path d={`M -400 ${rio + 20} Q 0 ${rio - 90} 400 ${rio} T 1500 ${rio - 10} L 1500 ${rio + 60} L -400 ${rio + 60} Z`}
          fill="#5FA34E" stroke={TINTA} strokeWidth={5} transform={`translate(${-capa(0.25)} 0)`} />
        <rect x={-300} y={rio + 40} width={1700} height={80} fill="#4F9CC4" stroke={TINTA} strokeWidth={5} />
        {Array.from({length: 7}, (_, k) => (
          <path key={k} d={`M ${((k * 190 - capa(0.4) + f * 0.6) % 1500 + 1500) % 1500 - 200} ${rio + 70 + (k % 2) * 20} l 70 0`}
            stroke="#BFE8FF" strokeWidth={6} strokeLinecap="round" />
        ))}
        {/* casas de madera de colores */}
        {Array.from({length: 9}, (_, k) => {
          const x = ((k * 250 - capa(0.6)) % 2250 + 2250) % 2250 - 300;
          return <g key={k} transform={`translate(${x} ${acera})`}><CasaMadera w={180} h={200 + azar(k + 5) * 70} color={COLORES_CASA[k % 7]} k={k} /></g>;
        })}
        {/* acera y calle empedrada */}
        <rect x={-300} y={acera} width={1700} height={40} fill="#C9C0AE" stroke={TINTA} strokeWidth={5} />
        <rect x={-300} y={acera + 40} width={1700} height={900} fill="#B7A98F" />
        <path d={`M -300 ${acera + 40} L 1400 ${acera + 40}`} stroke={TINTA} strokeWidth={5} />
        {Array.from({length: 40}, (_, k) => {
          const x = ((k * 97 - capa(1)) % 1500 + 1500) % 1500 - 200, y = acera + 80 + (k % 5) * 70;
          return <ellipse key={k} cx={x} cy={y} rx={30} ry={12} fill="none" stroke="#9C8E74" strokeWidth={3} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ---- grieta ----
const puntosGrieta = (x: number, ancho: number) =>
  Array.from({length: 11}, (_, k) => [x - ancho / 2 + (ancho * k) / 10, (k % 2 ? 1 : -1) * (14 + azar(k + 90) * 18)] as const);

const Grieta: React.FC<{x: number; y: number; ancho: number; a: number; f: number}> = ({x, y, ancho, a, f}) => {
  const p = puntosGrieta(x, ancho);
  const abre = 8 + a * 70;
  const arriba = p.map(([px, py]) => `${px} ${y + py - abre / 2}`).join(' L ');
  const abajo = [...p].reverse().map(([px, py]) => `${px} ${y + py + abre / 2}`).join(' L ');
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <path d={`M ${arriba} L ${abajo} Z`} fill="#1B1530" stroke={TINTA} strokeWidth={5} />
      <path d={`M ${arriba}`} fill="none" stroke="#5A4A3A" strokeWidth={6} opacity={0.6} />
      {a > 0.2 && Array.from({length: 8}, (_, k) => {
        const t = (f * 2 + k * 17) % 40;
        return <circle key={k} cx={x - ancho / 2 + azar(k + 40) * ancho} cy={y - t * 3} r={12 + t * 0.6} fill="#C9B79A"
          opacity={interpolate(t, [0, 40], [0.7, 0], cl) * a} />;
      })}
    </svg>
  );
};

// ---- farola ----
const Farola: React.FC<{x: number; y: number; esc: number; ang: number}> = ({x, y, esc, ang}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
    <g transform={`translate(${x} ${y}) scale(${esc}) rotate(${ang})`}>
      <rect x={-34} y={-30} width={68} height={30} fill="#2E3440" stroke={TINTA} strokeWidth={5} />
      <rect x={-12} y={-560} width={24} height={540} fill="#3B4252" stroke={TINTA} strokeWidth={5} />
      <path d="M 0 -560 Q 0 -620 70 -620" fill="none" stroke="#3B4252" strokeWidth={14} />
      <path d="M 40 -620 L 100 -620 L 115 -570 L 25 -570 Z" fill="#FFE07A" stroke={TINTA} strokeWidth={5} />
    </g>
  </svg>
);

// ---- tarjeta común para las viñetas a pantalla ----
const Tarjeta: React.FC<{y: number; alto: number; s: number; titulo: string; color?: string; children: React.ReactNode}> = (
  {y, alto, s, titulo, color = '#FFF8E7', children}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
    <g transform={`translate(540 ${y}) scale(${s}) translate(-540 ${-y})`}>
      <rect x={70} y={y - alto / 2 + 10} width={940} height={alto} rx={30} fill="rgba(0,0,0,0.25)" />
      <rect x={60} y={y - alto / 2} width={940} height={alto} rx={30} fill={color} stroke={TINTA} strokeWidth={7} />
      <text x={540} y={y - alto / 2 + 72} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={64} fill={TINTA}>{titulo}</text>
      {children}
    </g>
  </svg>
);

const Sismografo: React.FC<{y: number; f: number; en: number; fuerte?: number}> = ({y, f, en, fuerte}) => {
  const s = muelle(f, en, 12, 140);
  const fu = fuerte === undefined ? 0 : interpolate(f - fuerte, [0, 10], [0, 1], cl);
  const y0 = y + 40, x0 = 110, x1 = 950;
  const pts = Array.from({length: 120}, (_, k) => {
    const x = x0 + ((x1 - x0) * k) / 119;
    const edad = (119 - k) / 2; // fotogramas hacia atrás
    const fr = f - edad;
    const amp = fuerte === undefined ? 10 : 10 + interpolate(fr - fuerte, [0, 10], [0, 1], cl) * 360;
    return `${x} ${y0 + Math.sin(fr * 2.3 + k * 1.7) * amp * (0.6 + azar(k + Math.floor(fr)) * 0.4)}`;
  }).join(' L ');
  return (
    <Tarjeta y={y} alto={420} s={s} titulo="SISMÓGRAFO">
      {Array.from({length: 6}, (_, k) => <path key={k} d={`M ${x0} ${y - 110 + k * 50} L ${x1} ${y - 110 + k * 50}`} stroke="#E3D7BC" strokeWidth={3} />)}
      <path d={`M ${pts}`} fill="none" stroke="#E8213A" strokeWidth={6} strokeLinejoin="round" />
      <circle cx={x1} cy={y0} r={14} fill={TINTA} />
      {fu > 0 && <text x={540} y={y + 230} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={70} fill="#E8213A"
        transform={`rotate(-4 540 ${y + 230})`} opacity={fu}>¡SE SALE DEL PAPEL!</text>}
    </Tarjeta>
  );
};

const Planeta: React.FC<{y: number; r: number; f: number; en: number}> = ({y, r, f, en}) => {
  const s = muelle(f, en, 12, 140);
  const t = f - en;
  const vib = Math.sin(t * 1.6) * 6 * interpolate(t, [0, 80], [1, 0.4], cl);
  return (
    <Tarjeta y={y} alto={760} s={s} titulo="LA TIERRA" color="#16204A">
      {[0, 1, 2].map((k) => {
        const p = ((t + k * 20) % 60) / 60;
        return <circle key={k} cx={540} cy={y + 30} r={r + p * 260} fill="none" stroke="#9AD7FF" strokeWidth={8 * (1 - p)} opacity={1 - p} />;
      })}
      <g transform={`translate(${540 + vib} ${y + 30}) scale(${1 + Math.abs(vib) / 120})`}>
        <circle r={r} fill="#3E8ED0" stroke={TINTA} strokeWidth={7} />
        <path d={`M ${-r * 0.2} ${-r * 0.75} q 60 20 40 90 q -20 70 30 150 q 10 60 -40 90 q -40 -60 -60 -150 q -30 -110 30 -180 Z`}
          fill="#5FBF5A" stroke={TINTA} strokeWidth={5} />
        <path d={`M ${r * 0.25} ${-r * 0.55} q 80 -10 110 50 q -30 60 -100 40 Z`} fill="#5FBF5A" stroke={TINTA} strokeWidth={5} />
        <ellipse cx={-r * 0.35} cy={-r * 0.35} rx={r * 0.22} ry={r * 0.12} fill="#FFFFFF" opacity={0.35} />
      </g>
      <text x={540} y={y + 340} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={92} fill="#FFE75A"
        transform={`rotate(${-4 + vib * 0.4} 540 ${y + 340})`}>¡DOOONG!</text>
    </Tarjeta>
  );
};

// mapa del Pacífico (simplificado): Chile abajo a la derecha, Hawái en el centro, Japón arriba a la izquierda
const MapaPacifico: React.FC<{y: number; f: number; en: number; ola: number; dur: number; hawai?: number; japon?: number}> = (
  {y, f, en, ola, dur, hawai, japon}) => {
  const s = muelle(f, en, 12, 140);
  const top = y - 330;
  const chile = {x: 880, y: top + 560}, hw = {x: 560, y: top + 300}, jp = {x: 190, y: top + 170};
  const r = interpolate(f - ola, [0, dur], [0, 900], cl);
  // el topo con maleta: sale de Chile hacia Japón, despacito
  const pt = interpolate(f - en, [0, 120], [0, 0.55], cl);
  const tx = chile.x + (jp.x - chile.x) * pt, ty = chile.y + (jp.y - chile.y) * pt;
  const salto = -Math.abs(Math.sin((f - en) * 0.5)) * 10;
  const etiqueta = (x: number, yy: number, t?: number, texto?: string) =>
    t !== undefined && f >= t ? (
      <g transform={`translate(${x} ${yy}) scale(${interpolate(f - t, [0, 5, 9], [0, 1.2, 1], cl)})`}>
        <rect x={-175} y={-46} width={350} height={70} rx={14} fill="#FFE75A" stroke={TINTA} strokeWidth={5} />
        <text y={8} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={42} fill={TINTA}>{texto}</text>
      </g>
    ) : null;
  return (
    <Tarjeta y={y} alto={760} s={s} titulo="OCÉANO PACÍFICO" color="#BFE6FA">
      <defs><clipPath id="mapaPac"><rect x={66} y={top + 100} width={928} height={548} rx={20} /></clipPath></defs>
      <g clipPath="url(#mapaPac)">
        {/* Sudamérica */}
        <path d={`M 1000 ${top + 90} L 930 ${top + 200} Q 900 ${top + 340} 880 ${top + 480} Q 860 ${top + 600} 900 ${top + 700} L 1010 ${top + 700} Z`}
          fill="#7CC36A" stroke={TINTA} strokeWidth={5} />
        {/* Japón */}
        <path d={`M 150 ${top + 110} q 50 30 60 80 q 0 40 -50 60 q -10 -50 -40 -70 Z`} fill="#7CC36A" stroke={TINTA} strokeWidth={5} />
        {/* Asia */}
        <path d={`M 60 ${top + 100} L 120 ${top + 100} Q 110 ${top + 200} 70 ${top + 280} L 60 ${top + 280} Z`} fill="#7CC36A" stroke={TINTA} strokeWidth={5} />
        {/* Hawái */}
        {[0, 1, 2].map((k) => <circle key={k} cx={hw.x - 20 + k * 22} cy={hw.y + k * 10} r={9 - k * 2} fill="#7CC36A" stroke={TINTA} strokeWidth={3} />)}
        {/* frente del tsunami */}
        {r > 0 && [0, 1, 2].map((k) => (
          <circle key={k} cx={chile.x} cy={chile.y} r={Math.max(1, r - k * 40)} fill="none" stroke={k ? '#2F7FB5' : '#FFFFFF'}
            strokeWidth={k ? 10 : 16} opacity={1 - k * 0.3} strokeDasharray={k ? '30 18' : undefined} />
        ))}
        <circle cx={chile.x} cy={chile.y} r={14} fill="#E8213A" stroke={TINTA} strokeWidth={4} />
        <text x={chile.x - 30} y={chile.y + 50} textAnchor="end" fontFamily={fuente} fontWeight={900} fontSize={40} fill={TINTA}>CHILE</text>
        {/* el topo con maleta */}
        <g transform={`translate(${tx} ${ty + salto})`}>
          <ellipse rx={30} ry={24} fill="#8A6A55" stroke={TINTA} strokeWidth={4} />
          <circle cx={-12} cy={-6} r={4} fill={TINTA} /><circle cx={-24} cy={2} r={7} fill="#F2A7B8" stroke={TINTA} strokeWidth={3} />
          <rect x={14} y={4} width={30} height={22} rx={4} fill="#C0583A" stroke={TINTA} strokeWidth={3} />
        </g>
      </g>
      {etiqueta(hw.x, hw.y - 60, hawai, 'HAWÁI · 15 H')}
      {etiqueta(jp.x + 150, jp.y + 130, japon, 'JAPÓN · 22 H')}
    </Tarjeta>
  );
};

// ladera que se desploma, lago que sube y obreros con pala abriendo un canal
const Derrumbe: React.FC<{y: number; f: number; en: number; cae: number; cava: number; vacia: number}> = ({y, f, en, cae, cava, vacia}) => {
  const s = muelle(f, en, 12, 140);
  const top = y - 330, base = top + 640;
  const caida = interpolate(f - cae, [0, 18], [0, 1], cl);
  const sube = interpolate(f, [cae + 10, cava], [0, 1], cl);
  const baja = interpolate(f, [vacia, vacia + 50], [0, 1], cl);
  const nivel = base - 60 - sube * 220 + baja * 180;
  const canal = interpolate(f, [cava, vacia], [0, 1], cl);
  return (
    <Tarjeta y={y} alto={760} s={s} titulo="EL LAGO TAPONADO" color="#DDF4FF">
      <defs><clipPath id="derrumbe"><rect x={66} y={top + 100} width={928} height={548} rx={20} /></clipPath></defs>
      <g clipPath="url(#derrumbe)">
        {/* montes */}
        <path d={`M 60 ${base} L 60 ${top + 200} L 300 ${top + 140} L 520 ${top + 300} L 520 ${base} Z`} fill="#8C9BB5" stroke={TINTA} strokeWidth={5} />
        <path d={`M 1000 ${base} L 1000 ${top + 220} L 760 ${top + 160} L 600 ${top + 320} L 600 ${base} Z`} fill="#8C9BB5" stroke={TINTA} strokeWidth={5} />
        {/* lago (detrás del tapón) */}
        <rect x={60} y={nivel} width={500} height={base - nivel + 10} fill="#4F9CC4" stroke={TINTA} strokeWidth={5} />
        {/* tapón de tierra que cae entre los montes */}
        <path d={`M 500 ${base} L ${520 + (1 - caida) * 140} ${base - 40 - caida * 260 - (1 - caida) * 300} L ${640 + (1 - caida) * 120} ${base - 20 - caida * 240 - (1 - caida) * 340} L 660 ${base} Z`}
          fill="#9B7A52" stroke={TINTA} strokeWidth={5} />
        {/* canal que van abriendo */}
        {canal > 0 && <path d={`M 560 ${base - 250 + (1 - canal) * 0} L 600 ${base - 250 + canal * 160} L 640 ${base - 250} Z`} fill="#4F9CC4" stroke={TINTA} strokeWidth={4} />}
        {baja > 0 && <path d={`M 620 ${base - 120} Q 800 ${base - 80} 1000 ${base - 60} L 1000 ${base} L 620 ${base} Z`} fill="#4F9CC4" opacity={0.9 * baja} />}
        {/* obreros con pala (siluetas) */}
        {f >= cava && [0, 1, 2, 3].map((k) => {
          const px = 540 + k * 36, py = base - 250 - k * 6;
          const pala = Math.sin((f + k * 7) * 0.5) * 30;
          return (
            <g key={k} transform={`translate(${px} ${py})`}>
              <circle cy={-58} r={11} fill={TINTA} />
              <rect x={-8} y={-48} width={16} height={34} rx={6} fill={TINTA} />
              <path d={`M -6 -14 L -10 0 M 6 -14 L 10 0`} stroke={TINTA} strokeWidth={6} />
              <g transform={`rotate(${pala} 0 -40)`}><path d="M 0 -40 L 26 -6" stroke="#6B4A3A" strokeWidth={5} /><rect x={20} y={-10} width={14} height={12} fill="#9AA" stroke={TINTA} strokeWidth={2} /></g>
            </g>
          );
        })}
        {/* la ciudad, aguas abajo */}
        {[0, 1, 2, 3].map((k) => (
          <g key={k} transform={`translate(${760 + k * 60} ${base - 10}) scale(0.25)`}><CasaMadera w={180} h={220} color={COLORES_CASA[k]} k={k} /></g>
        ))}
      </g>
      {f >= cava && <text x={540} y={top + 700} textAnchor="middle" fontFamily={fuente} fontWeight={900} fontSize={56} fill={TINTA}>¡A PALA!</text>}
    </Tarjeta>
  );
};

export const PiezaValdivia: React.FC<{e: ElementoValdivia; f: number; en: number; fin: number; c: CtxValdivia}> = ({e, f, en, c}) => {
  switch (e.tipo) {
    case 'grieta': {
      const ab = c.R(e.abre);
      let a = muelle(f, ab, 9, 160);
      if (e.cierra) a *= 1 - interpolate(f, [c.R(e.cierra), c.R(e.cierra) + 10], [0, 1], cl);
      return <Grieta x={e.x} y={e.y ?? c.suelo + 60} ancho={e.ancho ?? 760} a={a} f={f} />;
    }
    case 'farola': {
      const b = e.balancea ? c.R(e.balancea) : undefined;
      const p = e.para ? c.R(e.para) : Infinity;
      const amp = b === undefined || f < b ? 0 : 22 * interpolate(f, [b, b + 8], [0, 1], cl) * (f > p ? interpolate(f, [p, p + 20], [1, 0], cl) : 1);
      return <Farola x={e.x} y={e.y ?? c.suelo} esc={e.esc ?? 1} ang={Math.sin((f - (b ?? 0)) * 0.32) * amp} />;
    }
    case 'sismografo': return <Sismografo y={e.y ?? 640} f={f} en={en} fuerte={e.fuerte ? c.R(e.fuerte) : undefined} />;
    case 'planeta': return <Planeta y={e.y ?? 640} r={e.r ?? 190} f={f} en={en} />;
    case 'mapa_pacifico':
      return <MapaPacifico y={e.y ?? 640} f={f} en={en} ola={c.R(e.ola)} dur={e.dur ?? 70}
        hawai={e.hawai ? c.R(e.hawai) : undefined} japon={e.japon ? c.R(e.japon) : undefined} />;
    case 'derrumbe': return <Derrumbe y={e.y ?? 640} f={f} en={en} cae={c.R(e.cae)} cava={c.R(e.cava)} vacia={c.R(e.vacia)} />;
  }
};
