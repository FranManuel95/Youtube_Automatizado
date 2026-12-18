// Vestuario, estados, pantallas de Bit, luz ambiente y «estudio vestido» declarados en episodio.json (ver mascotas.md §Vestuario).
// Sin las claves nuevas (vestuario/estados/pantallas/luz/estudio) nada de esto se pinta: los episodios antiguos quedan igual.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import type {AccesorioMano, Estados, ModoPantalla, VestActivo} from '../short/vestuario';
import {FOCOS, esTrajeCompleto} from '../short/vestuario';
import type {DatosEpisodio, MarcaLuz, MarcaVestuario, Quien} from './tipos';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const suave = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };

// ---------- resolución por fotograma ----------
export type VestEp = VestActivo & {apunta?: number};
export const vestuarioDe = (datos: DatosEpisodio, R: (m: string) => number, q: Quien, f: number): VestEp | undefined => {
  const tr = datos.reparto[q]?.trajes ?? [];
  const delReparto = (tr.some((x) => esTrajeCompleto(x.traje)) || datos.vestuario || datos.estados ? tr : [])
    .map((x): MarcaVestuario => ({t: x.t, quien: q, traje: x.traje}));
  const marcas = [...delReparto, ...(datos.vestuario ?? []).filter((v) => v.quien === q)].map((v) => ({v, f0: R(String(v.t))}))
    .sort((a, b) => a.f0 - b.f0);
  const ests = (datos.estados ?? []).filter((e) => e.quien === q).map((e) => ({e, f0: R(String(e.t))})).sort((a, b) => a.f0 - b.f0);
  const pants = q === 'bit' || (datos.pantallas ?? []).some((p) => p.quien === q)
    ? (datos.pantallas ?? []).filter((p) => (p.quien ?? 'bit') === q).map((p) => ({p, f0: R(String(p.t)), f1: p.hasta ? R(String(p.hasta)) : Infinity}))
      .sort((a, b) => a.f0 - b.f0) : [];
  if (!marcas.some((m) => m.f0 <= f) && !ests.some((e) => e.f0 <= f) && !pants.some((p) => p.f0 <= f)) return undefined;

  const out: VestEp = {};
  const cur: Record<string, number> = {};
  // la línea de tiempo mezcla marcas de vestuario (estados de golpe) y de estados (con fundido)
  const linea = [...marcas.map((m) => ({f0: m.f0, k: 0 as const, m})), ...ests.map((e) => ({f0: e.f0, k: 1 as const, e}))]
    .sort((a, b) => a.f0 - b.f0 || a.k - b.k);
  let ultimoCambio: number | undefined;
  for (const x of linea) {
    if (x.f0 > f) break;
    if (x.k === 0) {
      const v = x.m.v;
      if (v.traje !== undefined) {
        const nuevo = v.traje === 'ninguno' ? undefined : v.traje;
        if (nuevo !== out.traje && v.poof !== false && x.f0 > 0) ultimoCambio = x.f0;
        out.traje = nuevo;
      }
      if (v.mano !== undefined) out.mano = (v.mano ?? undefined) as AccesorioMano | undefined;
      if (v.manoI !== undefined) out.manoI = (v.manoI ?? undefined) as AccesorioMano | undefined;
      if (v.lampara !== undefined) out.lampara = v.lampara;
      if (v.apunta !== undefined) out.apunta = v.apunta;
      for (const [k, val] of Object.entries(v.estado ?? {})) cur[k] = val as number;
    } else {
      const {t: _t, quien: _q, dur, ...vals} = x.e.e;
      const u = suave((f - x.f0) / Math.max(1, dur ?? 30));
      for (const [k, val] of Object.entries(vals)) if (typeof val === 'number') cur[k] = (cur[k] ?? 0) + (val - (cur[k] ?? 0)) * u;
    }
  }
  if (Object.keys(cur).length) out.estados = cur as Estados;
  if (ultimoCambio !== undefined && f - ultimoCambio <= 14) out.cambio = f - ultimoCambio;
  const p = [...pants].reverse().find((x) => x.f0 <= f);
  if (p && f < p.f1 && p.p.modo !== 'ninguno') out.pantalla = {modo: p.p.modo as ModoPantalla, valor: p.p.valor, texto: p.p.texto, a: f - p.f0, dur: p.p.dur ?? 45};
  return out;
};

// ---------- luz ambiente ----------
export const lucesDe = (datos: DatosEpisodio): MarcaLuz[] => (datos.luz ? (Array.isArray(datos.luz) ? datos.luz : [datos.luz]) : []);
export const opLuz = (l: MarcaLuz, R: (m: string) => number, f: number, fin: number) => {
  const a = R(String(l.t)), b = l.hasta ? R(String(l.hasta)) : fin + 999, fu = l.fundido ?? 10;
  if (fu <= 0) return f >= a && f < b ? 1 : 0; // corte seco (encadenar tramos sin parpadeo)
  return interpolate(f, [a, a + fu], [0, 1], cl) * interpolate(f, [b - fu, b], [1, 0], cl);
};

// tipo «zona»: rectángulo (x, y, ancho = largo, alto = h) que queda FUERA de la oscuridad (p. ej. el cielo sobre un tejado)
export type FuenteLuz = {x: number; y: number; ang: number; largo: number; abre: number; tipo: 'linterna' | 'lampara' | 'antorcha' | 'zona'; h?: number};
// haz cónico desde (x,y) con ángulo (grados, 0 = derecha, + hacia abajo)
const cono = (s: FuenteLuz) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const a1 = r(s.ang - s.abre), a2 = r(s.ang + s.abre);
  const p1 = [s.x + Math.cos(a1) * s.largo, s.y + Math.sin(a1) * s.largo], p2 = [s.x + Math.cos(a2) * s.largo, s.y + Math.sin(a2) * s.largo];
  return `M ${s.x} ${s.y} L ${p1[0]} ${p1[1]} Q ${s.x + Math.cos(r(s.ang)) * s.largo * 1.12} ${s.y + Math.sin(r(s.ang)) * s.largo * 1.12} ${p2[0]} ${p2[1]} Z`;
};

// Oscuridad en coordenadas del mundo (dentro de la cámara, después de las mascotas): velo negro con agujeros en los haces
export const Oscuridad: React.FC<{f: number; op: number; nivel?: number; ver?: number; fuentes: FuenteLuz[];
  mascotas: {x: number; y: number; r: number}[]}> = ({f, op, nivel = 0.9, ver = 0.28, fuentes, mascotas}) => {
  const temb = (k: number) => 1 + 0.025 * Math.sin(f * 0.9 + k * 2) + 0.015 * Math.sin(f * 2.3 + k);
  const zonas = fuentes.filter((s) => s.tipo === 'zona');
  const fs = fuentes.filter((s) => s.tipo !== 'zona').map((s, k) => ({...s, largo: s.largo * temb(k)}));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <defs>
        <filter id="osc-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={22} /></filter>
        <radialGradient id="osc-masc"><stop offset="0" stopColor="#000" stopOpacity={ver} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
        <mask id="osc-mask" maskUnits="userSpaceOnUse" x={-3000} y={-3000} width={7080} height={7920}>
          <rect x={-3000} y={-3000} width={7080} height={7920} fill="#fff" />
          {mascotas.map((m, k) => <ellipse key={`m${k}`} cx={m.x} cy={m.y} rx={m.r} ry={m.r * 1.15} fill="url(#osc-masc)" />)}
          {zonas.map((z, k) => <rect key={`z${k}`} x={z.x} y={z.y} width={z.largo} height={z.h ?? 0} fill="#000" />)}
          <g filter="url(#osc-blur)">
            {fs.map((s, k) => <path key={k} d={cono(s)} fill="#000" />)}
            {fs.map((s, k) => <circle key={`c${k}`} cx={s.x} cy={s.y} r={s.tipo === 'antorcha' ? 260 : 110} fill="#000" />)}
          </g>
        </mask>
        {fs.map((s, k) => (
          <radialGradient key={k} id={`osc-haz-${k}`} gradientUnits="userSpaceOnUse" cx={s.x} cy={s.y} r={s.largo}>
            <stop offset="0" stopColor="#FFF4C2" stopOpacity={0.55} /><stop offset="0.6" stopColor="#FFE9A0" stopOpacity={0.16} /><stop offset="1" stopColor="#FFE9A0" stopOpacity={0} />
          </radialGradient>))}
      </defs>
      <g opacity={op}>
        <rect x={-3000} y={-3000} width={7080} height={7920} fill="#05040C" opacity={nivel} mask="url(#osc-mask)" />
        {fs.map((s, k) => <path key={k} d={cono(s)} fill={`url(#osc-haz-${k})`} style={{mixBlendMode: 'screen'}} />)}
        {fs.map((s, k) => (
          <g key={`p${k}`}>
            {[0, 1, 2, 3, 4, 5].map((j) => { // polvo en el haz
              const t = ((f * 0.7 + j * 37 + k * 11) % 100) / 100, d = s.largo * (0.2 + 0.7 * ((j * 0.37) % 1));
              const a = ((s.ang + (j % 3 - 1) * s.abre * 0.5) * Math.PI) / 180;
              return <circle key={j} cx={s.x + Math.cos(a) * d} cy={s.y + Math.sin(a) * d - t * 40} r={3 + (j % 2) * 2} fill="#FFF8D8" opacity={0.6 * Math.sin(t * Math.PI)} />;
            })}
            <circle cx={s.x} cy={s.y} r={34} fill="#FFFBE0" opacity={0.85} />
          </g>))}
      </g>
    </svg>
  );
};

// Oscuridad que toma los focos que las mascotas apuntaron al pintarse en este fotograma (FOCOS de short/vestuario.tsx)
export const OscuridadFocos: React.FC<{f: number; op: number; nivel?: number; ver?: number; ids: string[]; escala: Record<string, number>;
  apunta?: Record<string, number | undefined>; mascotas: {x: number; y: number; r: number}[]; extra?: FuenteLuz[]}> = ({f, op, nivel, ver, ids, escala, apunta = {}, mascotas, extra = []}) => {
  const fuentes: FuenteLuz[] = [...extra];
  for (const id of ids) {
    const r = FOCOS.get(id);
    if (!r || r.f !== f) continue;
    const e = escala[id] ?? 1;
    for (const x of r.focos) {
      const giro = apunta[id] !== undefined && x.tipo === 'lampara' ? (Math.cos((x.ang * Math.PI) / 180) >= 0 ? 1 : -1) * (apunta[id]! - 17) : 0;
      fuentes.push(x.tipo === 'antorcha' ? {x: x.x, y: x.y, ang: -90, largo: 10, abre: 1, tipo: 'antorcha'}
        : {x: x.x, y: x.y, ang: x.ang + giro, largo: (x.tipo === 'linterna' ? 1250 : 1350) * e, abre: x.tipo === 'linterna' ? 19 : 16, tipo: x.tipo});
    }
  }
  return <Oscuridad f={f} op={op} nivel={nivel} ver={ver} fuentes={fuentes} mascotas={mascotas} />;
};

// Alarma roja (pantalla): pulso cada segundo, con viñeta y franja de baliza
export const Alarma: React.FC<{f: number; op: number; nivel?: number}> = ({f, op, nivel = 1}) => {
  const p = Math.pow(Math.abs(Math.sin((f / 30) * Math.PI)), 1.6);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: op}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 35%, #FF1A1A 120%)', opacity: (0.35 + 0.55 * p) * nivel}} />
      <AbsoluteFill style={{background: '#FF2A2A', opacity: 0.16 * p * nivel, mixBlendMode: 'multiply'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(540 -40) rotate(${(f * 9) % 360})`} opacity={0.35 * nivel}>
          <path d="M 0 0 L -160 1400 L 160 1400 Z" fill="#FF4A4A" />
          <path d="M 0 0 L -160 -1400 L 160 -1400 Z" fill="#FF4A4A" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Luz de selva (pantalla): haces filtrados entre hojas, motas de polvo y tono verde
export const LuzSelva: React.FC<{f: number; op: number; nivel?: number}> = ({f, op, nivel = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: op}}>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0E3B1A 0%, transparent 45%, #14301A 100%)', opacity: 0.35 * nivel, mixBlendMode: 'multiply'}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="selva-haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6C8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFF6C8" stopOpacity={0} /></linearGradient>
      </defs>
      {[[120, 90], [420, 60], [700, 120], [930, 80]].map(([x, w], k) => {
        const s = Math.sin(f / 50 + k * 1.7) * 30;
        return <path key={k} d={`M ${x + s} -20 L ${x + s + w} -20 L ${x + 380 + s * 2} 1920 L ${x + 200 + s * 2} 1920 Z`} fill="url(#selva-haz)"
          opacity={(0.32 + 0.18 * Math.sin(f / 23 + k)) * nivel} style={{mixBlendMode: 'screen'}} />;
      })}
      {Array.from({length: 22}, (_, k) => {
        const x = (k * 173 + f * (0.4 + (k % 3) * 0.2)) % 1080, y = (k * 311 - f * (0.3 + (k % 4) * 0.15) + 3000) % 1920;
        return <circle key={k} cx={x + Math.sin(f / 15 + k) * 12} cy={y} r={2.5 + (k % 3)} fill="#FFF6C8" opacity={0.5 + 0.4 * Math.sin(f / 9 + k)} />;
      })}
      {/* sombras de hojas arriba */}
      {Array.from({length: 9}, (_, k) => (
        <ellipse key={`h${k}`} cx={k * 130 + Math.sin(f / 40 + k) * 10} cy={-20 + (k % 3) * 30} rx={120} ry={60} fill="#0C2A12" opacity={0.45 * nivel} />))}
    </svg>
  </AbsoluteFill>
);

// Bajo el agua (pantalla): tono azul, cáusticas y burbujas
export const LuzAgua: React.FC<{f: number; op: number; nivel?: number}> = ({f, op, nivel = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: op}}>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #3FA7E0 0%, #0B3A66 100%)', opacity: 0.38 * nivel, mixBlendMode: 'multiply'}} />
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 7}, (_, k) => (
        <path key={k} d={Array.from({length: 13}, (_, j) => `${j ? 'L' : 'M'} ${j * 90} ${80 + k * 70 + Math.sin(j * 0.9 + f / 10 + k) * 22}`).join(' ')}
          stroke="#BFF0FF" strokeWidth={6} fill="none" opacity={0.25 * (1 - k / 7) * nivel} />))}
      {Array.from({length: 16}, (_, k) => {
        const y = 1920 - ((f * (2 + (k % 3)) + k * 157) % 2100);
        return <circle key={`b${k}`} cx={(k * 211) % 1080 + Math.sin(f / 8 + k) * 14} cy={y} r={6 + (k % 4) * 4} fill="none" stroke="#E6FAFF" strokeWidth={3} opacity={0.6} />;
      })}
    </svg>
  </AbsoluteFill>
);

// ---------- estudio vestido: marco temático sobre el fondo de color de siempre ----------
export type TemaEstudio = 'selva' | 'nave' | 'mina' | 'mar' | 'nieve' | 'desierto';
const T = '#1B1530';
export const EstudioVestido: React.FC<{tema: TemaEstudio; f: number; suelo: number; op?: number}> = ({tema, f, suelo, op = 1}) => {
  let c: React.ReactNode = null;
  if (tema === 'selva') {
    const liana = (x: number, largo: number, k: number) => {
      const s = Math.sin(f / 30 + k) * 18;
      return (
        <g key={k}>
          <path d={`M ${x} -20 Q ${x + s} ${largo / 2} ${x + s * 1.6} ${largo}`} stroke="#3F7F2E" strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d={`M ${x} -20 Q ${x + s} ${largo / 2} ${x + s * 1.6} ${largo}`} stroke={T} strokeWidth={4} fill="none" opacity={0.4} />
          {Array.from({length: Math.floor(largo / 110)}, (_, j) => {
            const t = (j + 1) / (largo / 110 + 1), yy = largo * t, xx = x + s * 1.6 * t * t + (j % 2 ? 18 : -18);
            return <path key={j} transform={`translate(${xx} ${yy}) rotate(${j % 2 ? 30 : 150})`} d="M 0 0 Q 30 -24 64 0 Q 30 24 0 0 Z" fill={j % 3 ? '#4F9A3A' : '#6CB34A'} stroke={T} strokeWidth={4} />;
          })}
        </g>);
    };
    c = (<g>
      {liana(60, 760, 0)}{liana(170, 420, 1)}{liana(930, 640, 2)}{liana(1030, 980, 3)}
      <path d="M -40 -40 Q 300 120 540 30 Q 780 120 1120 -40 L 1120 -100 L -40 -100 Z" fill="#2F6B2A" stroke={T} strokeWidth={6} />
      {[-20, 1100].map((x, k) => (
        <g key={`h${k}`} transform={`translate(${x} ${suelo + 10}) scale(${k ? -1 : 1} 1)`}>
          {[-60, -30, 0, 25, 50].map((a, j) => <path key={j} transform={`rotate(${a + Math.sin(f / 25 + j) * 3})`} d="M 0 0 Q 70 -180 40 -330 Q 110 -170 0 0 Z" fill={j % 2 ? '#3F7F2E' : '#5BA33F'} stroke={T} strokeWidth={5} />)}
        </g>))}
    </g>);
  } else if (tema === 'nave') {
    const panel = (x: number, y: number, w: number, h: number, k: number) => (
      <g key={k}>
        <rect x={x} y={y} width={w} height={h} rx={14} fill="#C9D3DE" stroke={T} strokeWidth={7} />
        <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} rx={8} fill="#B3BFCC" />
        {[[x + 16, y + 16], [x + w - 16, y + 16], [x + 16, y + h - 16], [x + w - 16, y + h - 16]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={6} fill="#7F8A99" />)}
        {[0, 1, 2].map((j) => <circle key={`l${j}`} cx={x + 40 + j * 36} cy={y + h - 46} r={11} fill={['#FF4A4A', '#FFC94A', '#7CF5C8'][j]} opacity={(f + j * 9 + k * 5) % 30 < 18 ? 1 : 0.25} />)}
      </g>);
    c = (<g>
      {panel(-30, 150, 170, 380, 0)}{panel(-30, 560, 170, 300, 1)}{panel(940, 180, 170, 330, 2)}{panel(940, 540, 170, 340, 3)}
      <rect x={-20} y={-20} width={1120} height={130} fill="#A9B4C2" stroke={T} strokeWidth={7} />
      {Array.from({length: 12}, (_, k) => <rect key={k} x={k * 95 + 10} y={40} width={60} height={22} rx={6} fill={(k + Math.floor(f / 8)) % 4 ? '#5E6B7C' : '#7CF5C8'} />)}
      <g transform="translate(830 330)">
        <circle r={86} fill="#0B1030" stroke="#8792A3" strokeWidth={22} />
        <circle r={86} fill="none" stroke={T} strokeWidth={5} />
        {[[-30, -20], [25, 30], [40, -40], [-10, 45], [-50, 20]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={3 + (k % 2) * 2} fill="#fff" opacity={0.6 + 0.4 * Math.sin(f / 7 + k)} />)}
        <circle cx={-20} cy={20} r={26} fill="#4A9BE0" /><path d="M -36 14 Q -20 4 -6 18" stroke="#3BA55D" strokeWidth={8} fill="none" />
      </g>
      <rect x={-20} y={suelo + 5} width={1120} height={30} fill="#8792A3" opacity={0.7} />
    </g>);
  } else if (tema === 'mina') {
    const viga = (x: number) => (<g><rect x={x} y={-20} width={70} height={suelo + 30} fill="#8A5A30" stroke={T} strokeWidth={7} />
      {[200, 520, 840, 1160].map((y) => <rect key={y} x={x - 6} y={y} width={82} height={20} fill="#5A3A1A" />)}
      <path d={`M ${x + 22} 0 L ${x + 22} ${suelo}`} stroke="#6E4422" strokeWidth={4} /></g>);
    const sw = Math.sin(f / 22) * 8;
    c = (<g>
      {viga(-10)}{viga(1020)}
      <rect x={-20} y={90} width={1120} height={64} fill="#9A6A3A" stroke={T} strokeWidth={7} />
      <path d="M 60 154 L 160 260 M 1020 154 L 920 260" stroke="#8A5A30" strokeWidth={26} /><path d="M 60 154 L 160 260 M 1020 154 L 920 260" stroke={T} strokeWidth={4} opacity={0.4} />
      <g transform={`translate(540 154) rotate(${sw})`}>
        <path d="M 0 0 L 0 140" stroke={T} strokeWidth={5} />
        <circle cx={0} cy={160} r={60} fill="#FFE58A" opacity={0.3 + 0.08 * Math.sin(f / 3)} />
        <path d="M -20 140 L 20 140 L 26 180 Q 0 200 -26 180 Z" fill="#FFF1B0" stroke={T} strokeWidth={5} />
      </g>
      {[0, 1].map((k) => <path key={k} d={`M ${300 + k * 480} ${suelo + 8} L ${120 + k * 840} 1920`} stroke="#6B6F7A" strokeWidth={16} />)}
      {[0, 1, 2, 3, 4].map((k) => { const y = suelo + 30 + k * 80, t = (y - suelo) / (1920 - suelo); return <rect key={`t${k}`} x={300 - 180 * t - 30} y={y} width={480 + 360 * t + 60} height={18} fill="#6E4422" />; })}
      {Array.from({length: 10}, (_, k) => <circle key={`p${k}`} cx={(k * 197) % 1080} cy={(k * 271 + f * 2) % suelo} r={3} fill="#C9B79A" opacity={0.5} />)}
    </g>);
  } else if (tema === 'mar') {
    c = (<g>
      {[-10, 1050].map((x, k) => (
        <g key={k}>{[0, 1, 2].map((j) => <path key={j} d={`M ${x + j * 24 * (k ? -1 : 1)} ${suelo + 10} Q ${x + 60 * (k ? -1 : 1) + Math.sin(f / 20 + j) * 30} ${suelo - 300} ${x + j * 20 * (k ? -1 : 1) + Math.sin(f / 15 + j) * 40} ${suelo - 520 - j * 90}`} stroke={j % 2 ? '#2E8B57' : '#3FA66B'} strokeWidth={22} fill="none" strokeLinecap="round" />)}</g>))}
      {Array.from({length: 10}, (_, k) => { const y = suelo - ((f * 3 + k * 190) % suelo); return <circle key={`b${k}`} cx={(k * 113) % 1080} cy={y} r={8 + (k % 3) * 5} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />; })}
      <path d={`M -20 ${suelo + 5} ${Array.from({length: 13}, (_, j) => `Q ${j * 90 + 45} ${suelo - 20 + Math.sin(f / 10 + j) * 6} ${(j + 1) * 90} ${suelo + 5}`).join(' ')} L 1100 1920 L -20 1920 Z`} fill="#F2D49B" opacity={0.6} />
    </g>);
  } else if (tema === 'nieve') {
    c = (<g>
      <path d="M -20 -20 L 1100 -20 L 1100 70 Q 980 110 900 70 Q 800 120 700 70 Q 600 115 500 70 Q 400 120 300 70 Q 180 110 100 70 Q 40 100 -20 70 Z" fill="#FFFFFF" stroke={T} strokeWidth={6} />
      {[80, 230, 410, 620, 790, 960].map((x, k) => <path key={k} d={`M ${x - 16} 80 L ${x + 16} 80 L ${x} ${150 + (k % 3) * 40} Z`} fill="#DFF4FF" stroke={T} strokeWidth={4} />)}
      {Array.from({length: 30}, (_, k) => { const y = (f * (2 + (k % 3)) + k * 97) % 1920, x = (k * 151) % 1080 + Math.sin(f / 20 + k) * 20; return <circle key={`n${k}`} cx={x} cy={y} r={4 + (k % 3) * 2} fill="#fff" opacity={0.85} />; })}
      <path d={`M -20 ${suelo + 5} Q 270 ${suelo - 40} 540 ${suelo + 5} Q 810 ${suelo - 40} 1100 ${suelo + 5} L 1100 1920 L -20 1920 Z`} fill="#FFFFFF" opacity={0.75} />
    </g>);
  } else if (tema === 'desierto') {
    const cactus = (x: number, k: number) => (
      <g key={k} transform={`translate(${x} ${suelo})`}>
        <path d="M -30 0 L -30 -330 Q 0 -370 30 -330 L 30 0 Z M -30 -160 L -80 -160 L -80 -240 M 30 -200 L 80 -200 L 80 -280" fill="#4F9A3A" stroke="#4F9A3A" strokeWidth={36} strokeLinejoin="round" />
        <path d="M -30 0 L -30 -330 Q 0 -370 30 -330 L 30 0" fill="none" stroke={T} strokeWidth={5} />
      </g>);
    c = (<g>
      <circle cx={880} cy={260} r={110 + Math.sin(f / 10) * 4} fill="#FFE58A" opacity={0.85} />
      {cactus(70, 0)}{cactus(1010, 1)}
      <path d={`M -20 ${suelo + 5} Q 300 ${suelo - 30} 600 ${suelo + 5} Q 850 ${suelo - 25} 1100 ${suelo + 5} L 1100 1920 L -20 1920 Z`} fill="#E8C27A" opacity={0.7} />
    </g>);
  }
  return <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: op, overflow: 'visible'}}>{c}</svg>;
};
