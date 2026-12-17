// Piezas de ciudad (Shorts 11 y 12), reutilizables para episodios «de tu calle»:
//   Ciudad      · mundo «ciudad»: avenida con bloques de pisos, farolas, semáforos y calzada.
//                 apagon = ventanas, farolas y semáforos apagados · nieve = todo cubierto de nieve
//   semaforo    · semáforo en primer término que se apaga (apaga) o se enciende (enciende)
//   coche       · utilitario genérico (sin marca); enterrado = cubierto de nieve hasta el techo
//   radio       · transistor de pilas con ondas de sonido
//   esquiador   · silueta que cruza esquiando
//   bola        · bola de nieve que vuela de un punto a otro y revienta («¡PLAF!» lo pone una onomatopeya)
//   avalancha   · alud de nieve que cae desde arriba y deja un montón en el suelo (pantalla, delante)
//   oscuridad   · se va la luz: pantalla oscura con parpadeo inicial (y vuelve si hay «vuelve»)
//   centrales   · fila de centrales que se desconectan en cascada (rayo → gris)
//   ventanas    · fachada cuyas ventanas se van encendiendo una a una (la luz vuelve poco a poco)
// Todo vectorial y determinista.
import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const muelle = (f: number, t0: number, d = 14, s = 120) => (f < t0 ? 0 : spring({frame: f - t0, fps: FPS, config: {damping: d, stiffness: s}}));

export type ElementoCiudad =
  | {tipo: 'semaforo'; x: number; y?: number; esc?: number; apaga?: Marca; enciende?: Marca}
  | {tipo: 'coche'; x: number; y?: number; esc?: number; color?: string; enterrado?: boolean; espejo?: boolean}
  | {tipo: 'radio'; x: number; y: number; esc?: number}
  | {tipo: 'esquiador'; de_x: number; a_x: number; y?: number; esc?: number; dur?: number}
  | {tipo: 'bola'; de: [number, number]; a: [number, number]; dur?: number}
  | {tipo: 'avalancha'; alto?: number; dur?: number}
  | {tipo: 'oscuridad'; nivel?: number; vuelve?: Marca}
  | {tipo: 'centrales'; n?: number; y?: number; dur?: number}
  | {tipo: 'ventanas'; filas?: number; cols?: number; y?: number; dur?: number; etiqueta?: string}
  | {tipo: 'bola_fuego'; de: [number, number]; a: [number, number]; dur?: number; estalla?: boolean; esc?: number}
  | {tipo: 'cristales'; x?: number; y?: number; n?: number};

export const TIPOS_CIUDAD = new Set(['semaforo', 'coche', 'radio', 'esquiador', 'bola', 'avalancha', 'oscuridad', 'centrales', 'ventanas', 'bola_fuego', 'cristales']);
export const MUNDO_CIUDAD = new Set(['semaforo', 'coche']);
export const DELANTE_CIUDAD = new Set(['avalancha', 'oscuridad', 'cristales']);

export type CtxCiudad = {R: (m: string) => number; suelo: number};

const fila = (P: number, off: number, n: number, pinta: (k: number, x: number) => React.ReactNode) => {
  const mod = (v: number) => ((v % P) + P) % P;
  return Array.from({length: n}, (_, k) => pinta(k, -260 + k * P + mod(off) - P));
};

const cielo = (luz: string, apagon: boolean, nieve: boolean) =>
  luz === 'noche' ? (apagon ? ['#0E1230', '#232848'] : ['#1D2350', '#3B3F7A'])
    : luz === 'atardecer' ? ['#F08A5D', '#FFD39A']
    : nieve ? ['#AFC4D6', '#E9EFF4'] : ['#6CC6F0', '#D3F1FF'];

const COLORES = ['#E8B07A', '#D98C6A', '#F2D49B', '#C9A27E', '#E6C3A0', '#B9876A'];

// bloque de pisos: fachada, ventanas (encendidas o no), cornisa, nieve en el tejado
const Bloque: React.FC<{w: number; h: number; color: string; luces: (i: number) => boolean; nieve: boolean}> = ({w, h, color, luces, nieve}) => {
  const cols = 3, filas = Math.floor((h - 60) / 90);
  return (
    <g>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={TINTA} strokeWidth={5} />
      <rect x={-w / 2 - 10} y={-h - 16} width={w + 20} height={18} fill="#8F7B6A" stroke={TINTA} strokeWidth={4} />
      {nieve && <path d={`M ${-w / 2 - 14} ${-h - 14} Q 0 ${-h - 50} ${w / 2 + 14} ${-h - 14} Z`} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />}
      {Array.from({length: filas * cols}, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols);
        const x = -w / 2 + 24 + c * ((w - 48) / cols), y = -h + 40 + r * 90;
        return <rect key={i} x={x} y={y} width={(w - 48) / cols - 18} height={52} fill={luces(i) ? '#FFE27A' : '#4C5A75'} stroke={TINTA} strokeWidth={3} />;
      })}
      <rect x={-34} y={-90} width={68} height={90} fill="#6B4A32" stroke={TINTA} strokeWidth={4} />
    </g>
  );
};

export const Ciudad: React.FC<{luz: string; scroll: number; cx: number; f: number; suelo: number; apagon?: boolean; nieve?: boolean}> = (
  {luz, scroll, cx, f, suelo, apagon = false, nieve = false}) => {
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  const noche = luz === 'noche';
  const [c0, c1] = cielo(luz, apagon, nieve);
  const acera = suelo - 170;
  const encendida = (k: number, i: number) => !apagon && (noche ? azar(k * 31 + i) > 0.35 : azar(k * 31 + i) > 0.85);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 62%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        {noche ? <circle cx={820} cy={230} r={64} fill="#FFF7D6" stroke={TINTA} strokeWidth={5} />
          : !nieve && <circle cx={820} cy={240} r={80} fill="#FFF3A8" stroke={TINTA} strokeWidth={5} />}
        {/* skyline lejano */}
        {fila(170, -capa(0.2), 11, (k, x) => (
          <rect key={k} x={x - 70} y={acera - 520 - azar(k + 40) * 260} width={140} height={800} fill={noche ? '#2E3458' : nieve ? '#C7D2DC' : '#A9C3D8'} stroke={TINTA} strokeWidth={4} />
        ))}
        {/* bloques de pisos en primer término */}
        {fila(300, -capa(0.55), 7, (k, x) => (
          <g key={k} transform={`translate(${x} ${acera})`}>
            <Bloque w={280} h={460 + (k % 3) * 70} color={COLORES[k % COLORES.length]} luces={(i) => encendida(k, i)} nieve={nieve} />
          </g>
        ))}
        {/* farolas */}
        {fila(360, -capa(0.8), 6, (k, x) => (
          <g key={k}>
            <path d={`M ${x} ${acera + 20} L ${x} ${acera - 300} Q ${x} ${acera - 340} ${x + 50} ${acera - 340}`} stroke="#3D4250" strokeWidth={12} fill="none" />
            <ellipse cx={x + 60} cy={acera - 334} rx={30} ry={14} fill={!apagon && noche ? '#FFE27A' : '#9AA3B2'} stroke={TINTA} strokeWidth={4} />
            {!apagon && noche && <path d={`M ${x + 36} ${acera - 326} L ${x - 20} ${acera + 20} L ${x + 140} ${acera + 20} L ${x + 84} ${acera - 326} Z`} fill="#FFE27A" opacity={0.16} />}
            {nieve && <ellipse cx={x + 58} cy={acera - 350} rx={34} ry={10} fill="#FFFFFF" stroke={TINTA} strokeWidth={3} />}
          </g>
        ))}
        {/* acera y calzada */}
        <rect x={-300} y={acera} width={1700} height={40} fill={nieve ? '#F4F8FB' : '#BFC3C9'} stroke={TINTA} strokeWidth={5} />
        <rect x={-300} y={acera + 40} width={1700} height={900} fill={nieve ? '#E8EFF5' : noche ? '#3E4252' : '#5E6370'} />
        <path d={`M -300 ${acera + 40} L 1400 ${acera + 40}`} stroke={TINTA} strokeWidth={5} />
        {!nieve && fila(220, -capa(1), 9, (k, x) => (
          <rect key={k} x={x} y={suelo + 110} width={120} height={14} rx={7} fill="#F2F2F2" opacity={0.8} />
        ))}
        {nieve && fila(260, -capa(1), 7, (k, x) => (
          <ellipse key={k} cx={x + azar(k) * 90} cy={suelo + 60 + azar(k + 9) * 160} rx={90} ry={18} fill="#FFFFFF" stroke="#C9D6E2" strokeWidth={3} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const Semaforo: React.FC<{on: boolean; f: number}> = ({on, f}) => {
  const fase = Math.floor(f / 45) % 3; // rojo · ámbar · verde
  const luz = (k: number, c: string) => <circle cx={0} cy={-330 + k * 70} r={26} fill={on && fase === k ? c : '#3A3F4A'} stroke={TINTA} strokeWidth={4} />;
  return (
    <g>
      <rect x={-9} y={-200} width={18} height={200} fill="#3D4250" stroke={TINTA} strokeWidth={3} />
      <rect x={-44} y={-370} width={88} height={220} rx={16} fill="#2A2E37" stroke={TINTA} strokeWidth={5} />
      {luz(0, '#FF4B3E')}{luz(1, '#FFC23A')}{luz(2, '#3BD16F')}
    </g>
  );
};

const Coche: React.FC<{color: string; enterrado: boolean}> = ({color, enterrado}) => (
  <g>
    <path d="M -160 -40 L -150 -100 Q -110 -170 -40 -170 L 60 -170 Q 110 -170 140 -110 L 170 -100 L 170 -40 Z" fill={color} stroke={TINTA} strokeWidth={5} />
    <path d="M -110 -110 Q -90 -150 -40 -150 L 0 -150 L 0 -110 Z M 20 -150 L 60 -150 Q 95 -150 115 -110 L 20 -110 Z" fill="#BFE8FF" stroke={TINTA} strokeWidth={4} />
    {[-95, 105].map((x) => <g key={x}><circle cx={x} cy={-36} r={34} fill="#2A2A2A" stroke={TINTA} strokeWidth={5} /><circle cx={x} cy={-36} r={13} fill="#C9C2B0" /></g>)}
    {enterrado && <>
      <path d="M -150 -168 Q -60 -230 40 -200 Q 120 -215 150 -160 L 60 -170 L -40 -170 Z" fill="#FFFFFF" stroke={TINTA} strokeWidth={5} />
      <path d="M -210 0 Q -200 -100 -120 -112 Q 0 -128 120 -108 Q 205 -95 215 0 Z" fill="#FFFFFF" stroke={TINTA} strokeWidth={5} />
    </>}
  </g>
);

const Esquiador: React.FC<{f: number}> = ({f}) => {
  const c = '#4A4F66';
  const brazo = Math.sin(f / 5) * 18;
  return (
    <g transform="rotate(8)">
      <ellipse cx={0} cy={-250} rx={36} ry={40} fill={c} stroke={TINTA} strokeWidth={4} />
      <path d="M -28 -276 Q 0 -310 28 -276 Z" fill="#E5484D" stroke={TINTA} strokeWidth={3} />
      <path d="M -40 -205 Q 0 -220 40 -205 L 34 -90 L -34 -90 Z" fill={c} stroke={TINTA} strokeWidth={4} />
      <path d="M -18 -92 L -30 -10 M 18 -92 L 30 -10" stroke={c} strokeWidth={22} strokeLinecap="round" />
      <path d={`M -36 -190 L -80 ${-120 + brazo} M 36 -190 L 84 ${-120 - brazo}`} stroke={c} strokeWidth={18} strokeLinecap="round" />
      <path d={`M -80 ${-120 + brazo} L -110 0 M 84 ${-120 - brazo} L 60 0`} stroke="#22252E" strokeWidth={6} />
      <path d="M -120 0 L 110 0 Q 130 -2 136 -16" stroke="#E5484D" strokeWidth={10} strokeLinecap="round" fill="none" />
    </g>
  );
};

export const PiezaCiudad: React.FC<{e: ElementoCiudad; f: number; en: number; fin: number; c: CtxCiudad}> = ({e, f, en, fin, c}) => {
  const entra = muelle(f, en);
  switch (e.tipo) {
    case 'semaforo': {
      let on = true;
      if (e.apaga && f >= c.R(e.apaga)) on = (f - c.R(e.apaga)) < 8 && (f - c.R(e.apaga)) % 4 < 2;
      if (e.enciende) on = f >= c.R(e.enciende);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${e.y ?? c.suelo - 150}) scale(${(e.esc ?? 1) * (0.7 + 0.3 * entra)})`}><Semaforo on={on} f={f} /></g>
        </svg>
      );
    }
    case 'coche':
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${e.y ?? c.suelo - 120}) scale(${(e.espejo ? -1 : 1) * (e.esc ?? 1)} ${e.esc ?? 1})`}>
            <Coche color={e.color ?? '#5B8DEF'} enterrado={!!e.enterrado} />
          </g>
        </svg>
      );
    case 'radio': {
      const t = f - en;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${e.y}) scale(${(e.esc ?? 1) * entra}) rotate(${Math.sin(t / 6) * 3})`}>
            <path d="M -60 -110 L 70 -190" stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
            <rect x={-170} y={-110} width={340} height={210} rx={28} fill="#C8643C" stroke={TINTA} strokeWidth={7} />
            <circle cx={-70} cy={0} r={64} fill="#3A3230" stroke={TINTA} strokeWidth={5} />
            {[0, 1, 2, 3].map((k) => <circle key={k} cx={-70} cy={0} r={12 + k * 14} fill="none" stroke="#6B5E58" strokeWidth={4} />)}
            <rect x={20} y={-60} width={120} height={50} rx={8} fill="#FFE9A8" stroke={TINTA} strokeWidth={4} />
            <path d={`M ${40 + (t % 60)} -56 L ${40 + (t % 60)} -14`} stroke="#E5484D" strokeWidth={5} />
            <circle cx={50} cy={40} r={18} fill="#FBF7EE" stroke={TINTA} strokeWidth={4} />
            <circle cx={110} cy={40} r={18} fill="#FBF7EE" stroke={TINTA} strokeWidth={4} />
            {[0, 1, 2].map((k) => {
              const a = ((t + k * 12) % 36) / 36;
              return <path key={k} d={`M ${190 + a * 80} ${-60 - a * 30} q ${30 + a * 30} ${50} 0 ${110 + a * 60}`} stroke="#FFFFFF" strokeWidth={9}
                fill="none" strokeLinecap="round" opacity={interpolate(a, [0, 0.2, 1], [0, 1, 0])} />;
            })}
          </g>
        </svg>
      );
    }
    case 'esquiador': {
      const a = interpolate(f - en, [0, e.dur ?? 70], [0, 1], cl);
      const x = e.de_x + (e.a_x - e.de_x) * a;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${(e.y ?? c.suelo - 30) + Math.sin(f / 4) * 6}) scale(${(e.a_x < e.de_x ? -1 : 1) * (e.esc ?? 0.8)} ${e.esc ?? 0.8})`}>
            <Esquiador f={f} />
          </g>
        </svg>
      );
    }
    case 'bola': {
      const dur = e.dur ?? 16;
      const a = (f - en) / dur;
      if (a > 1.6) return null;
      const [x0, y0] = e.de, [x1, y1] = e.a;
      const p = Math.min(1, a);
      const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 160;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {a < 1 ? <circle cx={x} cy={y} r={38} fill="#FFFFFF" stroke={TINTA} strokeWidth={5} />
            : Array.from({length: 9}, (_, k) => {
              const ang = (k / 9) * Math.PI * 2, d = 30 + (a - 1) * 260;
              return <circle key={k} cx={x1 + Math.cos(ang) * d} cy={y1 + Math.sin(ang) * d} r={16 * (1.6 - a)} fill="#FFFFFF" stroke={TINTA} strokeWidth={3} />;
            })}
        </svg>
      );
    }
    case 'avalancha': {
      const dur = e.dur ?? 16;
      const a = interpolate(f - en, [0, dur], [0, 1], cl);
      const alto = e.alto ?? 420;
      const base = c.suelo + 80;
      const top = base - alto * a;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {a < 1 && Array.from({length: 22}, (_, k) => {
            const x = azar(k + 60) * 1080, y = -200 + a * (base + 200) - azar(k + 70) * 500;
            return <circle key={k} cx={x} cy={y} r={40 + azar(k + 80) * 50} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />;
          })}
          <path d={`M -40 1960 L -40 ${top + 60} Q 120 ${top - 30} 270 ${top + 30} Q 420 ${top - 50} 560 ${top + 20} Q 720 ${top - 40} 860 ${top + 30} Q 980 ${top - 20} 1120 ${top + 40} L 1120 1960 Z`}
            fill="#FFFFFF" stroke={TINTA} strokeWidth={6} opacity={a > 0 ? 1 : 0} />
          {a >= 1 && Array.from({length: 6}, (_, k) => (
            <ellipse key={k} cx={90 + k * 180} cy={top + 120 + (k % 2) * 60} rx={50} ry={10} fill="#DDE7F0" />
          ))}
        </svg>
      );
    }
    case 'oscuridad': {
      const nivel = e.nivel ?? 0.8;
      const t = f - en;
      const parpadeo = t < 14 ? (t % 6 < 3 ? 1 : 0.25) : 1;
      const vuelve = e.vuelve ? interpolate(f - c.R(e.vuelve), [0, 10], [1, 0], cl) : 1;
      const sale = interpolate(f, [fin - 6, fin], [1, 0], cl);
      return <AbsoluteFill style={{background: '#070A1C', opacity: nivel * parpadeo * vuelve * sale, pointerEvents: 'none'}} />;
    }
    case 'centrales': {
      const n = e.n ?? 5, dur = e.dur ?? 60, y = e.y ?? 560;
      const paso = 1000 / n;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <path d={`M 40 ${y - 40} L 1040 ${y - 40}`} stroke={TINTA} strokeWidth={6} />
          {Array.from({length: n}, (_, k) => {
            const cx = 40 + paso * (k + 0.5);
            const tk = en + (k / n) * dur;
            const cae = f >= tk;
            const s = muelle(f, tk, 10, 200);
            return (
              <g key={k} transform={`translate(${cx} ${y}) scale(${entra})`}>
                <path d="M -60 0 L -46 -110 L -20 -110 L -10 0 Z M 0 0 L 0 -70 L 70 -70 L 70 0 Z" fill={cae ? '#9AA0A6' : '#E8E2D4'} stroke={TINTA} strokeWidth={5} />
                <rect x={10} y={-56} width={18} height={18} fill={cae ? '#4C5A75' : '#FFE27A'} stroke={TINTA} strokeWidth={3} />
                <rect x={40} y={-56} width={18} height={18} fill={cae ? '#4C5A75' : '#FFE27A'} stroke={TINTA} strokeWidth={3} />
                {cae && <path d="M -6 -200 L -30 -130 L -2 -130 L -24 -60 L 34 -150 L 6 -150 L 26 -200 Z" fill="#FFE75A" stroke={TINTA} strokeWidth={4}
                  opacity={interpolate(f - tk, [0, 3, 14, 20], [0, 1, 1, 0], cl)} transform={`scale(${0.6 + 0.4 * s})`} />}
                {cae && <path d="M -20 20 L 20 60 M 20 20 L -20 60" stroke="#E5484D" strokeWidth={9 * s} strokeLinecap="round" />}
              </g>
            );
          })}
        </svg>
      );
    }
    case 'bola_fuego': {
      // bola de fuego que cruza el cielo con estela de humo; al final (estalla) destello blanco a pantalla completa
      const dur = e.dur ?? 40;
      const a = interpolate(f - en, [0, dur], [0, 1], cl);
      const [x0, y0] = e.de, [x1, y1] = e.a;
      const x = x0 + (x1 - x0) * a, y = y0 + (y1 - y0) * a;
      const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      const tras = f - en - dur;
      const fl = e.estalla && tras >= 0 ? interpolate(tras, [0, 3, 18], [0, 1, 0], cl) : 0;
      const largo = 900 * a;
      return (
        <>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
            <defs>
              <linearGradient id="estela" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0" stopColor="#FFF6C8" stopOpacity="1" />
                <stop offset="0.25" stopColor="#FFB23E" stopOpacity="0.9" />
                <stop offset="1" stopColor="#D9D4CC" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="nucleo">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="0.4" stopColor="#FFF1A8" />
                <stop offset="1" stopColor="#FF8A2A" stopOpacity="0" />
              </radialGradient>
            </defs>
            {(!e.estalla || tras < 0) && (
              <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${e.esc ?? 1})`}>
                <path d={`M 0 -46 Q ${-largo * 0.5} -60 ${-largo} 0 Q ${-largo * 0.5} 60 0 46 Z`} fill="url(#estela)" />
                <circle r={120 + Math.sin(f) * 8} fill="url(#nucleo)" />
                <circle r={78} fill="#FF9A3C" stroke={TINTA} strokeWidth={5} opacity={0.9} />
                <circle r={50} fill="#FFFFFF" stroke={TINTA} strokeWidth={5} />
              </g>
            )}
            {e.estalla && tras >= 0 && (
              <path d={`M ${x1} ${y1} L ${x1 - (x1 - x0)} ${y1 - (y1 - y0)}`} stroke="#E6E1D8" strokeWidth={60 * (e.esc ?? 1) * Math.max(0, 1 - tras / 60)} strokeLinecap="round" opacity={0.7} />
            )}
          </svg>
          {fl > 0 && <AbsoluteFill style={{background: '#FFFBEA', opacity: fl}} />}
        </>
      );
    }
    case 'cristales': {
      // ventana que revienta: esquirlas que salen disparadas hacia la cámara
      const t = f - en;
      const n = e.n ?? 18, cx = e.x ?? 540, cy = e.y ?? 800;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {t < 6 && <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={0.5 * (1 - t / 6)} />}
          {Array.from({length: n}, (_, k) => {
            const ang = azar(k + 5) * Math.PI * 2, v = 14 + azar(k + 6) * 26;
            const px = cx + Math.cos(ang) * v * t, py = cy + Math.sin(ang) * v * t + 0.6 * t * t;
            const r = 30 + azar(k + 7) * 50, rot = t * (azar(k + 8) - 0.5) * 30;
            return <path key={k} d={`M 0 ${-r} L ${r * 0.6} ${r * 0.4} L ${-r * 0.5} ${r * 0.6} Z`} transform={`translate(${px} ${py}) rotate(${rot})`}
              fill="#CFEFFF" stroke={TINTA} strokeWidth={4} opacity={interpolate(t, [0, 30, 40], [1, 1, 0], cl)} />;
          })}
        </svg>
      );
    }
    case 'ventanas': {
      const filas = e.filas ?? 6, cols = e.cols ?? 5, dur = e.dur ?? 70, y = e.y ?? 220;
      const n = filas * cols;
      const w = 620, h = filas * 96 + 60, x0 = 540 - w / 2;
      const orden = Array.from({length: n}, (_, i) => i).sort((a, b) => azar(a + 90) - azar(b + 90));
      const rango = new Map(orden.map((i, k) => [i, k]));
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(0 ${(1 - entra) * 80})`} opacity={entra}>
            <rect x={x0} y={y} width={w} height={h} fill="#D98C6A" stroke={TINTA} strokeWidth={7} />
            {Array.from({length: n}, (_, i) => {
              const c2 = i % cols, r = Math.floor(i / cols);
              const tk = en + 8 + ((rango.get(i) ?? 0) / n) * dur;
              const on = f >= tk;
              return <rect key={i} x={x0 + 30 + c2 * ((w - 60) / cols)} y={y + 40 + r * 96} width={(w - 60) / cols - 22} height={60}
                fill={on ? '#FFE27A' : '#2E3650'} stroke={TINTA} strokeWidth={4} />;
            })}
            {e.etiqueta && <text x={540} y={y - 24} textAnchor="middle" fontSize={56} style={fuente} fill="#FFFFFF" stroke={TINTA} strokeWidth={6} paintOrder="stroke">{e.etiqueta}</text>}
          </g>
        </svg>
      );
    }
  }
};
