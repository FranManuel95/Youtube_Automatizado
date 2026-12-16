// Piezas de pueblo (Shorts 09 y 10), reutilizables para episodios «de tu calle»:
//   Pueblo    · mundo «pueblo»: pueblo de colonización (Monegros): casitas blancas iguales, campanario, llanura seca
//   Estepa    · mundo «estepa»: aldea de la estepa con casitas bajas de colores, valla, postes y la mina cerrada al fondo
//   casa      · fachada en primer término: puerta que se abre, ventana que se enciende, «zzz», marca ✓/✗
//   decimo    · décimo de lotería gigante con el número
//   vecino    · silueta genérica (sin rasgos): de pie, baila, graba con cámara, duerme, se rasca la cabeza
//   casitas   · cuadrícula de N casitas que se van marcando con ✓ (y una que queda con ✗)
//   niebla    · nube de gas que se arrastra por la calle, con rótulo (p. ej. «CO»)
//   ventana   · ventana grande que se abre de golpe y deja entrar aire fresco
//   nevada    · copos cayendo
// Todo vectorial y determinista.
import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;

type Pose = 'pie' | 'baila' | 'camara' | 'duerme' | 'rasca';
export type ElementoPueblo =
  | {tipo: 'casa'; x: number; y?: number; esc?: number; estilo?: 'blanca' | 'estepa'; color?: string; apagada?: boolean;
      enciende?: Marca; abre?: Marca[]; zzz?: Marca; marca?: {t: Marca; tipo: 'si' | 'no'}}
  | {tipo: 'decimo'; x: number; y: number; esc?: number; numero: string; rot?: number; premio?: string}
  | {tipo: 'vecino'; x: number; y?: number; esc?: number; pose?: Pose; espejo?: boolean; movimientos?: {t: Marca; x: number}[]}
  | {tipo: 'casitas'; n: number; y?: number; dur?: number; falta?: number; etiqueta?: string}
  | {tipo: 'niebla'; de_x: number; a_x: number; y?: number; dur?: number; texto?: string; despeja?: Marca}
  | {tipo: 'ventana'; x: number; y: number; esc?: number; abre?: Marca}
  | {tipo: 'nevada'; n?: number};

export const TIPOS_PUEBLO = new Set(['casa', 'decimo', 'vecino', 'casitas', 'niebla', 'ventana', 'nevada']);
export const MUNDO_PUEBLO = new Set(['casa', 'decimo', 'vecino', 'niebla']);

export type CtxPueblo = {R: (m: string) => number; tm: (fr: number) => number; suelo: number};

const muelle = (f: number, t0: number, d = 14, s = 120) => (f < t0 ? 0 : spring({frame: f - t0, fps: FPS, config: {damping: d, stiffness: s}}));

// --- cielo y suelo comunes ---
const cielo = (luz: string) =>
  luz === 'noche' ? ['#1D2350', '#3B3F7A'] : luz === 'atardecer' ? ['#F08A5D', '#FFD39A'] : ['#6CC6F0', '#D3F1FF'];

const Nubes: React.FC<{f: number; off: number; noche: boolean}> = ({f, off, noche}) => (
  <>
    {[0, 1, 2].map((k) => {
      const x = ((azar(k + 21) * 1500 + f * (0.35 + k * 0.12) + off) % 1600 + 1600) % 1600 - 250;
      return (
        <g key={k} transform={`translate(${x} ${170 + k * 130})`} opacity={noche ? 0.35 : 1}>
          {[[-70, 8, 80, 34], [0, -14, 100, 46], [80, 6, 80, 36]].map(([dx, dy, rx, ry], j) => (
            <ellipse key={j} cx={dx} cy={dy} rx={rx} ry={ry} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />
          ))}
        </g>);
    })}
  </>
);

// casita de colonización: fachada blanca, tejado de teja a dos aguas, zócalo, puerta y ventana
const CasaBlanca: React.FC<{w: number; h: number; luz: boolean; color?: string}> = ({w, h, luz, color}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color ?? '#FBF7EE'} stroke={TINTA} strokeWidth={5} />
    <rect x={-w / 2} y={-h * 0.16} width={w} height={h * 0.16} fill="#D9CDB6" stroke={TINTA} strokeWidth={4} />
    <path d={`M ${-w / 2 - 14} ${-h} L 0 ${-h - w * 0.32} L ${w / 2 + 14} ${-h} Z`} fill="#C8643C" stroke={TINTA} strokeWidth={5} />
    <rect x={-w * 0.36} y={-h * 0.62} width={w * 0.24} height={w * 0.24} fill={luz ? '#FFE27A' : '#5A6B86'} stroke={TINTA} strokeWidth={4} />
    <rect x={w * 0.08} y={-h * 0.58} width={w * 0.24} height={h * 0.58} fill="#7A4E2E" stroke={TINTA} strokeWidth={4} />
  </g>
);

// casita de la estepa: baja, de madera pintada, tejado de chapa
const CasaEstepa: React.FC<{w: number; h: number; luz: boolean; color: string}> = ({w, h, luz, color}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={TINTA} strokeWidth={5} />
    <path d={`M ${-w / 2 - 18} ${-h} L 0 ${-h - w * 0.36} L ${w / 2 + 18} ${-h} Z`} fill="#8C98A6" stroke={TINTA} strokeWidth={5} />
    {[-0.3, 0.3].map((p, j) => (
      <g key={j}>
        <rect x={w * p - w * 0.12} y={-h * 0.7} width={w * 0.24} height={w * 0.24} fill={luz ? '#FFE27A' : '#5A6B86'} stroke={TINTA} strokeWidth={4} />
        <rect x={w * p - w * 0.16} y={-h * 0.72} width={w * 0.32} height={10} fill="#FFFFFF" stroke={TINTA} strokeWidth={3} />
      </g>
    ))}
  </g>
);

const COLORES_ESTEPA = ['#7FB3D5', '#A9D18E', '#F4D58D', '#E9A6A6', '#B7A6E0'];

const fila = (P: number, off: number, n: number, pinta: (k: number, x: number) => React.ReactNode) => {
  const mod = (v: number) => ((v % P) + P) % P;
  return Array.from({length: n}, (_, k) => pinta(k, -260 + k * P + mod(off) - P));
};

export const Pueblo: React.FC<{luz: string; scroll: number; cx: number; f: number; suelo: number}> = ({luz, scroll, cx, f, suelo}) => {
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  const noche = luz === 'noche';
  const [c0, c1] = cielo(luz);
  const acera = suelo - 170;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 62%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        {noche ? <circle cx={800} cy={250} r={70} fill="#FFF7D6" stroke={TINTA} strokeWidth={5} />
          : <circle cx={820} cy={240} r={86} fill="#FFF3A8" stroke={TINTA} strokeWidth={5} />}
        <Nubes f={f} off={capa(0.05)} noche={noche} />
        {/* llanura seca de Los Monegros */}
        <path d={`M -300 ${acera - 330} Q 300 ${acera - 360} 700 ${acera - 335} T 1400 ${acera - 340} L 1400 ${acera} L -300 ${acera} Z`}
          fill={noche ? '#5C5A78' : '#D9B77A'} stroke={TINTA} strokeWidth={5} />
        {/* campanario al fondo */}
        <g transform={`translate(${760 - capa(0.25)} ${acera - 300})`}>
          <rect x={-34} y={-230} width={68} height={230} fill="#EDE3CF" stroke={TINTA} strokeWidth={5} />
          <rect x={-18} y={-200} width={36} height={46} rx={18} fill="#3A3A4A" stroke={TINTA} strokeWidth={4} />
          <path d="M -44 -230 L 0 -300 L 44 -230 Z" fill="#B85A35" stroke={TINTA} strokeWidth={5} />
          <path d="M 0 -300 L 0 -335 M -12 -322 L 12 -322" stroke={TINTA} strokeWidth={5} />
        </g>
        {/* casitas blancas iguales, en fila (pueblo de colonización) */}
        {fila(230, -capa(0.55), 9, (k, x) => (
          <g key={k} transform={`translate(${x} ${acera})`}><CasaBlanca w={190} h={250} luz={noche || azar(k + 3) > 0.7} /></g>
        ))}
        {/* acera y calle */}
        <rect x={-300} y={acera} width={1700} height={40} fill="#CFC6B4" stroke={TINTA} strokeWidth={5} />
        <rect x={-300} y={acera + 40} width={1700} height={900} fill={noche ? '#7E7A8E' : '#E6D7B6'} />
        <path d={`M -300 ${acera + 40} L 1400 ${acera + 40}`} stroke={TINTA} strokeWidth={5} />
        {fila(260, -capa(1), 7, (k, x) => (
          <path key={k} d={`M ${x} ${suelo + 120} l 120 0`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const Estepa: React.FC<{luz: string; scroll: number; cx: number; f: number; suelo: number}> = ({luz, scroll, cx, f, suelo}) => {
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  const noche = luz === 'noche';
  const [c0, c1] = cielo(luz);
  const acera = suelo - 170;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 62%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        <circle cx={240} cy={250} r={80} fill={noche ? '#FFF7D6' : '#FFF3A8'} stroke={TINTA} strokeWidth={5} />
        <Nubes f={f} off={capa(0.05)} noche={noche} />
        {/* estepa: horizonte plano */}
        <rect x={-300} y={acera - 330} width={1700} height={330} fill={noche ? '#4E5A62' : '#C9C27A'} />
        <path d={`M -300 ${acera - 330} L 1400 ${acera - 330}`} stroke={TINTA} strokeWidth={5} />
        {/* la vieja mina: castillete y boca tapiada */}
        <g transform={`translate(${780 - capa(0.2)} ${acera - 330})`}>
          <path d="M -70 0 L -20 -230 L 20 -230 L 70 0 M -55 -60 L 55 -60 M -40 -130 L 40 -130 M -60 0 L 30 -200 M 60 0 L -30 -200"
            stroke="#5B4A3A" strokeWidth={9} fill="none" strokeLinecap="round" />
          <circle cx={0} cy={-238} r={22} fill="#8C98A6" stroke={TINTA} strokeWidth={5} />
          <path d="M 90 0 Q 90 -90 160 -90 Q 230 -90 230 0 Z" fill="#3A3230" stroke={TINTA} strokeWidth={5} />
          {[-60, -36, -12].map((y, j) => (
            <rect key={j} x={92} y={y} width={136} height={16} fill="#A57A4E" stroke={TINTA} strokeWidth={3} transform={`rotate(${j % 2 ? 4 : -4} 160 ${y})`} />
          ))}
        </g>
        {/* postes de luz */}
        {fila(420, -capa(0.4), 5, (k, x) => (
          <g key={k}>
            <path d={`M ${x} ${acera} L ${x} ${acera - 430} M ${x - 34} ${acera - 400} L ${x + 34} ${acera - 400}`} stroke="#5B4A3A" strokeWidth={8} />
            <path d={`M ${x + 34} ${acera - 400} Q ${x + 210} ${acera - 350} ${x + 386} ${acera - 400}`} stroke={TINTA} strokeWidth={3} fill="none" />
          </g>
        ))}
        {/* casitas bajas de colores */}
        {fila(250, -capa(0.55), 8, (k, x) => (
          <g key={k} transform={`translate(${x} ${acera})`}>
            <CasaEstepa w={200} h={170} luz={noche} color={COLORES_ESTEPA[k % COLORES_ESTEPA.length]} />
          </g>
        ))}
        {/* valla de madera */}
        {fila(60, -capa(0.75), 30, (k, x) => (
          <rect key={k} x={x} y={acera - 70} width={24} height={80} fill="#B9874F" stroke={TINTA} strokeWidth={3} />
        ))}
        <rect x={-300} y={acera - 50} width={1700} height={12} fill="#9C6E3E" />
        {/* tierra */}
        <rect x={-300} y={acera + 10} width={1700} height={900} fill={noche ? '#6B6458' : '#C8B48A'} />
        <path d={`M -300 ${acera + 10} L 1400 ${acera + 10}`} stroke={TINTA} strokeWidth={5} />
        {fila(300, -capa(1), 6, (k, x) => (
          <ellipse key={k} cx={x + azar(k) * 80} cy={suelo + 80 + azar(k + 4) * 120} rx={40} ry={8} fill="#A89068" />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// --- silueta de vecino (genérica, sin rasgos) ---
const Vecino: React.FC<{pose: Pose; f: number}> = ({pose, f}) => {
  const c = '#4A4F66';
  const baila = pose === 'baila' ? Math.sin(f / 4) : 0;
  const tumbado = pose === 'duerme';
  return (
    <g transform={tumbado ? 'rotate(-80) translate(-60 0)' : `rotate(${baila * 8})`}>
      <ellipse cx={0} cy={-280} rx={44} ry={48} fill={c} stroke={TINTA} strokeWidth={4} />
      <path d="M -50 -228 Q 0 -246 50 -228 L 44 -90 L -44 -90 Z" fill={c} stroke={TINTA} strokeWidth={4} />
      <path d="M -22 -92 L -28 0 M 22 -92 L 28 0" stroke={c} strokeWidth={26} strokeLinecap="round" />
      {pose === 'camara' ? (
        <>
          <path d="M 40 -210 L 86 -232" stroke={c} strokeWidth={22} strokeLinecap="round" />
          <rect x={70} y={-268} width={70} height={46} rx={6} fill="#22252E" stroke={TINTA} strokeWidth={4} />
          <circle cx={146} cy={-245} r={14} fill="#5A6B86" stroke={TINTA} strokeWidth={4} />
          {f % 30 < 18 && <circle cx={84} cy={-278} r={7} fill="#FF3B30" />}
        </>
      ) : pose === 'rasca' ? (
        <path d={`M 40 -210 Q 80 -280 ${40 + Math.sin(f / 3) * 6} -318`} stroke={c} strokeWidth={22} strokeLinecap="round" fill="none" />
      ) : (
        <path d={`M -44 -210 L ${-80} ${-150 - baila * 90} M 44 -210 L 80 ${-150 + baila * 90}`} stroke={c} strokeWidth={22} strokeLinecap="round" />
      )}
    </g>
  );
};

const Zzz: React.FC<{x: number; y: number; f: number; t0: number}> = ({x, y, f, t0}) => (
  <g>
    {[0, 1, 2].map((k) => {
      const a = ((f - t0 + k * 20) % 60) / 60;
      return (
        <text key={k} x={x + a * 60 + k * 10} y={y - a * 120} fontSize={40 + k * 14} style={fuente} fill="#FFFFFF" stroke={TINTA} strokeWidth={4}
          paintOrder="stroke" opacity={f < t0 ? 0 : interpolate(a, [0, 0.2, 0.8, 1], [0, 1, 1, 0])}>Z</text>
      );
    })}
  </g>
);

export const PiezaPueblo: React.FC<{e: ElementoPueblo; f: number; en: number; fin: number; c: CtxPueblo}> = ({e, f, en, c}) => {
  const entra = muelle(f, en);
  switch (e.tipo) {
    case 'casa': {
      const esc = e.esc ?? 1, y = e.y ?? c.suelo - 170;
      const luz = e.enciende ? f >= c.R(e.enciende) : !e.apagada;
      let abre = 0;
      for (const m of e.abre ?? []) {
        const a = f - c.R(m);
        if (a >= 0 && a < 40) abre = Math.max(abre, interpolate(a, [0, 5, 30, 40], [0, 1, 1, 0], cl));
      }
      const w = 340, h = e.estilo === 'estepa' ? 300 : 440;
      const mk = e.marca && f >= c.R(e.marca.t) ? muelle(f, c.R(e.marca.t), 10, 180) : 0;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${y}) scale(${esc * (0.8 + 0.2 * entra)})`}>
            {e.estilo === 'estepa'
              ? <CasaEstepa w={w} h={h} luz={luz} color={e.color ?? '#7FB3D5'} />
              : <CasaBlanca w={w} h={h} luz={luz} color={e.color} />}
            {/* hoja de la puerta que se abre (por encima de la puerta pintada) */}
            {e.estilo !== 'estepa' && (
              <g transform={`translate(${w * 0.08} 0) scale(${1 - abre * 0.85} 1)`}>
                <rect x={0} y={-h * 0.58} width={w * 0.24} height={h * 0.58} fill="#8E5C36" stroke={TINTA} strokeWidth={4} />
                <circle cx={w * 0.2} cy={-h * 0.3} r={6} fill="#F2C94C" />
              </g>
            )}
            {e.zzz && <Zzz x={-w * 0.24} y={-h * 0.66} f={f} t0={c.R(e.zzz)} />}
            {mk > 0 && (
              <g transform={`translate(0 ${-h - w * 0.2}) scale(${mk})`}>
                <circle r={60} fill={e.marca!.tipo === 'si' ? '#3BB273' : '#E5484D'} stroke={TINTA} strokeWidth={6} />
                <path d={e.marca!.tipo === 'si' ? 'M -28 2 L -6 24 L 30 -22' : 'M -24 -24 L 24 24 M 24 -24 L -24 24'}
                  stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </g>
            )}
          </g>
        </svg>
      );
    }
    case 'decimo': {
      const esc = (e.esc ?? 1) * entra;
      const bote = Math.sin(f / 6) * 4;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${e.y + bote}) rotate(${(e.rot ?? 0) + Math.sin(f / 9) * 3}) scale(${esc})`}>
            <rect x={-150} y={-90} width={300} height={180} rx={10} fill="#FFF6DC" stroke={TINTA} strokeWidth={6} />
            <rect x={-150} y={-90} width={300} height={44} rx={10} fill="#3E7BC4" stroke={TINTA} strokeWidth={5} />
            <text x={0} y={-58} textAnchor="middle" fontSize={26} style={fuente} fill="#FFFFFF">LOTERÍA</text>
            <text x={0} y={30} textAnchor="middle" fontSize={78} style={fuente} fill="#C0392B" letterSpacing={4}>{e.numero}</text>
            {e.premio && <text x={0} y={74} textAnchor="middle" fontSize={26} style={fuente} fill={TINTA}>{e.premio}</text>}
          </g>
        </svg>
      );
    }
    case 'vecino': {
      const esc = e.esc ?? 0.8;
      let x = e.x;
      for (const m of e.movimientos ?? []) {
        const t0 = c.R(m.t);
        if (f < t0) break;
        x += (m.x - x) * muelle(f, t0, 16, 90);
      }
      const y = e.y ?? c.suelo - 40;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) scale(${(e.espejo ? -1 : 1) * esc} ${esc})`} opacity={entra}>
            <Vecino pose={e.pose ?? 'pie'} f={f} />
          </g>
          {e.pose === 'duerme' && <Zzz x={x + 40} y={y - 120} f={f} t0={en} />}
        </svg>
      );
    }
    case 'casitas': {
      const cols = 10, n = e.n, dur = e.dur ?? 60;
      const y0 = e.y ?? 560, paso = 92;
      const filas = Math.ceil(n / cols);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <rect x={60} y={y0 - 70} width={960} height={filas * paso + 120} rx={30} fill="#FFFFFF" stroke={TINTA} strokeWidth={6} opacity={entra} />
          {e.etiqueta && <text x={540} y={y0 - 20} textAnchor="middle" fontSize={48} style={fuente} fill={TINTA} opacity={entra}>{e.etiqueta}</text>}
          {Array.from({length: n}, (_, k) => {
            const cx = 108 + (k % cols) * 96, cy = y0 + 60 + Math.floor(k / cols) * paso;
            const tk = en + (k / n) * dur;
            const s = muelle(f, tk, 12, 200);
            const falta = e.falta === k;
            const col = f < tk ? '#D8D8D8' : falta ? '#9AA0A6' : '#3BB273';
            return (
              <g key={k} transform={`translate(${cx} ${cy})`}>
                <path d="M -32 30 L -32 -6 L 0 -32 L 32 -6 L 32 30 Z" fill={col} stroke={TINTA} strokeWidth={4} />
                {f >= tk && (falta
                  ? <path d="M -16 -6 L 16 22 M 16 -6 L -16 22" stroke="#E5484D" strokeWidth={9 * s} strokeLinecap="round" />
                  : <path d="M -14 8 L -3 19 L 16 -4" stroke="#FFFFFF" strokeWidth={7 * s} strokeLinecap="round" fill="none" />)}
              </g>
            );
          })}
        </svg>
      );
    }
    case 'niebla': {
      const dur = e.dur ?? 90;
      const a = interpolate(f - en, [0, dur], [0, 1], cl);
      const des = e.despeja ? interpolate(f - c.R(e.despeja), [0, 20], [1, 0], cl) : 1;
      const x = e.de_x + (e.a_x - e.de_x) * a;
      const y = e.y ?? c.suelo - 200;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo} opacity={des * Math.min(1, (f - en) / 15)}>
          {Array.from({length: 14}, (_, k) => {
            const dx = (azar(k) - 0.5) * 900, dy = (azar(k + 3) - 0.5) * 260 + Math.sin(f / 15 + k) * 14;
            return <circle key={k} cx={x + dx} cy={y + dy} r={90 + azar(k + 7) * 90} fill="#9AA0AE" opacity={0.55} />;
          })}
          {e.texto && <text x={x} y={y + 30} textAnchor="middle" fontSize={110} style={fuente} fill="#FFFFFF" stroke={TINTA} strokeWidth={6} paintOrder="stroke">{e.texto}</text>}
        </svg>
      );
    }
    case 'ventana': {
      const esc = (e.esc ?? 1) * entra;
      const ab = e.abre ? muelle(f, c.R(e.abre), 10, 160) : 0;
      const t = e.abre ? f - c.R(e.abre) : -1;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${e.y}) scale(${esc})`}>
            <rect x={-170} y={-210} width={340} height={420} fill="#BFE8FF" stroke={TINTA} strokeWidth={8} />
            {[-1, 1].map((l) => (
              <g key={l} transform={`translate(${l * 170} 0) scale(${1 - ab * 0.8} 1) translate(${-l * 170} 0)`}>
                <rect x={l < 0 ? -170 : 0} y={-210} width={170} height={420} fill="#E6F6FF" stroke="#8B5A2B" strokeWidth={14} />
                <path d={`M ${l * 85} -210 L ${l * 85} 210`} stroke="#8B5A2B" strokeWidth={8} />
              </g>
            ))}
            {t >= 0 && Array.from({length: 7}, (_, k) => {
              const p = ((t * 14 + k * 70) % 500) - 60;
              return <path key={k} d={`M ${-120 + k * 40} ${-150 + k * 40} q ${p * 0.5} -30 ${p} 0`} stroke="#FFFFFF" strokeWidth={10}
                fill="none" strokeLinecap="round" opacity={interpolate(t, [0, 6, 50, 70], [0, 1, 1, 0], cl)} />;
            })}
          </g>
        </svg>
      );
    }
    case 'nevada': {
      const n = e.n ?? 60;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {Array.from({length: n}, (_, k) => {
            const v = 3 + azar(k) * 4;
            const y = ((azar(k + 1) * 2000 + (f - en) * v) % 2000) - 60;
            const x = azar(k + 2) * 1080 + Math.sin((f + k * 13) / 20) * 30;
            return <circle key={k} cx={x} cy={y} r={6 + azar(k + 3) * 9} fill="#FFFFFF" stroke={TINTA} strokeWidth={2} />;
          })}
        </svg>
      );
    }
  }
};
