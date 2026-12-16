// Piezas del Short 08 (hipopótamos del Magdalena Medio), reutilizables:
//   Rio          · mundo «rio»: cielo tropical, cerros, selva (palmas y ceibas), río con reflejos y orilla de hierba
//   hipopotamo   · hipopótamo de dibujos: en tierra (corre) o en el agua (profundidad animada: solo ojitos → medio cuerpo),
//                  boca que se abre de golpe, orejas que se agitan, salpicón al emerger
//   manada       · cabezas de hipopótamo que van asomando en el río una a una (para el contador)
//   verja        · portón de hacienda con letrero que se abre de un empujón
//   sedal        · caña de pescar con corcho que flota (picada = se hunde)
//   bicho        · manatí o nutria apartados y ofendidos
// Todo vectorial y determinista.
import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter'} as const;

export type ElementoHipo =
  // y = línea del agua (agua: true) o pies (en tierra); profundidad = cuánto se hunde (px a escala 1; 290 = solo ojitos, 0 = entero)
  | {tipo: 'hipopotamo'; x: number; y?: number; esc?: number; espejo?: boolean; agua?: boolean;
      profundidad?: {t: Marca; p: number}[]; boca?: Marca[]; corre?: boolean; movimientos?: {t: Marca; x: number; y?: number}[];
      delante?: boolean; salpica?: Marca}
  | {tipo: 'manada'; n: number; de_x: number; a_x: number; y?: number; prof?: number; esc?: number; dur?: number; semilla?: number}
  | {tipo: 'verja'; x: number; y?: number; esc?: number; texto: string; abre?: Marca}
  | {tipo: 'sedal'; x0: number; y0: number; x1: number; y1: number; picada?: Marca}
  | {tipo: 'bicho'; especie: 'manati' | 'nutria'; x: number; y?: number; esc?: number; espejo?: boolean};

export const TIPOS_HIPO = new Set(['hipopotamo', 'manada', 'verja', 'sedal', 'bicho']);
export const MUNDO_HIPO = TIPOS_HIPO;

export type CtxHipo = {R: (m: string) => number; tm: (fr: number) => number; suelo: number};

// --- mundo: río tropical ---
const palmas = (base: number, alto: number, P: number, off: number, s: number, color: string) => {
  const n = Math.ceil(1600 / P) + 3;
  const mod = (v: number) => ((v % P) + P) % P;
  return Array.from({length: n}, (_, k) => {
    const x = -300 + k * P + mod(off) - P + azar(s + k) * P * 0.45;
    const h = alto * (0.7 + 0.5 * azar(s + k + 7));
    const ceiba = azar(s + k + 3) > 0.6;
    return (
      <g key={k} transform={`translate(${x.toFixed(1)} ${base})`}>
        {ceiba ? (
          <>
            <path d={`M -14 0 Q -6 ${-h * 0.5} -10 ${-h * 0.72} L 10 ${-h * 0.72} Q 6 ${-h * 0.5} 14 0 Z`} fill="#5A4030" stroke={TINTA} strokeWidth={4} />
            <ellipse cx={0} cy={-h * 0.8} rx={h * 0.42} ry={h * 0.2} fill={color} stroke={TINTA} strokeWidth={5} />
            <ellipse cx={-h * 0.18} cy={-h * 0.9} rx={h * 0.22} ry={h * 0.13} fill={color} stroke={TINTA} strokeWidth={5} />
          </>
        ) : (
          <>
            <path d={`M -7 0 Q ${h * 0.12} ${-h * 0.5} ${h * 0.05} ${-h} L ${h * 0.05 + 12} ${-h} Q ${h * 0.12 + 12} ${-h * 0.5} 7 0 Z`}
              fill="#6B4E36" stroke={TINTA} strokeWidth={4} />
            {[-150, -105, -60, -20, 25, 70].map((a, j) => {
              const r = (a * Math.PI) / 180, L = h * 0.38;
              const cx = h * 0.05 + 6, cy = -h;
              return <path key={j} d={`M ${cx} ${cy} Q ${cx + Math.cos(r) * L * 0.6} ${cy + Math.sin(r) * L * 0.6 - 30} ${cx + Math.cos(r) * L} ${cy + Math.sin(r) * L + 40}`}
                stroke={color} strokeWidth={22} fill="none" strokeLinecap="round" />;
            })}
          </>
        )}
      </g>);
  });
};
const cerros = (base: number, amp: number, P: number, off: number, s: number) => {
  const pts: string[] = [];
  for (let k = 0; k <= 40; k++) {
    const x = -300 + k * 42;
    const u = (x + off) / P;
    const y = base - amp * (0.5 + 0.35 * Math.sin(u * 2 * Math.PI + s) + 0.15 * Math.sin(u * 4.1 * Math.PI + s * 2));
    pts.push(`${k ? 'L' : 'M'} ${x} ${y.toFixed(1)}`);
  }
  return `${pts.join(' ')} L 1400 2200 L -300 2200 Z`;
};
export const aguaDe = (suelo: number) => ({arriba: suelo - 470, orilla: suelo - 150});

export const Rio: React.FC<{luz: string; scroll: number; cx: number; f: number; suelo: number}> = ({luz, scroll, cx, f, suelo}) => {
  const tarde = luz === 'atardecer';
  const {arriba, orilla} = aguaDe(suelo);
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  const [c0, c1] = tarde ? ['#F08A5D', '#FFD39A'] : ['#5EC8F2', '#C9F0FF'];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 60%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
        {/* sol y nubes */}
        <circle cx={820 - capa(0.03) * 0.2} cy={260} r={90} fill={tarde ? '#FFB347' : '#FFF3A8'} stroke={TINTA} strokeWidth={5} />
        {[0, 1, 2].map((k) => {
          const x = ((azar(k + 9) * 1500 + f * (0.4 + k * 0.15) + capa(0.05)) % 1600 + 1600) % 1600 - 250;
          return (
            <g key={k} transform={`translate(${x} ${150 + k * 140})`}>
              {[[-70, 8, 80, 36], [0, -14, 100, 48], [80, 6, 80, 38]].map(([dx, dy, rx, ry], j) => (
                <ellipse key={j} cx={dx} cy={dy} rx={rx} ry={ry} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />
              ))}
            </g>);
        })}
        {/* cerros del Magdalena Medio */}
        <path d={cerros(arriba - 120, 240, 820, -capa(0.1), 0.7)} fill={tarde ? '#8A6E8E' : '#6FA58C'} />
        <path d={cerros(arriba - 30, 150, 560, -capa(0.2), 2.9)} fill={tarde ? '#6C5A78' : '#4E8C6C'} />
        {/* selva al fondo */}
        {palmas(arriba + 10, 260, 120, -capa(0.32), 5, tarde ? '#3E6B4A' : '#2F8A4E')}
        <rect x={-300} y={arriba} width={1700} height={orilla - arriba + 10} fill={tarde ? '#5E7FA0' : '#3FA2C8'} />
        <path d={`M -300 ${arriba} L 1400 ${arriba}`} stroke={TINTA} strokeWidth={6} />
        {/* reflejos que corren con la corriente */}
        {Array.from({length: 26}, (_, k) => {
          const P = 1500, y = arriba + 30 + azar(k + 2) * (orilla - arriba - 60);
          const x = (((azar(k) * P + f * (1.2 + azar(k + 5)) - capa(0.5)) % P) + P) % P - 200;
          const w = 50 + azar(k + 8) * 90;
          return <path key={k} d={`M ${x} ${y} q ${w / 2} -10 ${w} 0`} stroke="#E6FAFF" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />;
        })}
        {/* orilla: barro + hierba */}
        <path d={`M -300 ${orilla} Q 200 ${orilla - 26} 540 ${orilla} T 1400 ${orilla} L 1400 2200 L -300 2200 Z`} fill="#8A6A44" stroke={TINTA} strokeWidth={7} />
        <rect x={-300} y={orilla + 40} width={1700} height={900} fill={tarde ? '#5F8A3A' : '#6DB33F'} />
        <path d={`M -300 ${orilla + 40} L 1400 ${orilla + 40}`} stroke={TINTA} strokeWidth={6} />
        {/* juncos de primer plano */}
        {Array.from({length: 9}, (_, k) => {
          const P = 1500, x = (((k * 170 - capa(0.9)) % P) + P) % P - 200;
          const sw = Math.sin(f / 18 + k) * 6;
          return (
            <g key={k} transform={`translate(${x} ${orilla + 44})`}>
              {[-14, 0, 14].map((d, j) => (
                <path key={j} d={`M ${d} 0 Q ${d + sw} -60 ${d * 2 + sw * 2} ${-110 - j * 14}`} stroke="#3E7A2A" strokeWidth={9} fill="none" strokeLinecap="round" />
              ))}
            </g>);
        })}
      </svg>
    </AbsoluteFill>
  );
};

// --- hipopótamo (origen = suelo bajo el centro del cuerpo; mira a la derecha) ---
const PIEL = '#9C88AC', PANZA = '#C4B0CE', HOCICO = '#D7A6BA', BOCA = '#E0607E';
export const Hipo: React.FC<{boca: number; orejas: number; corre: number; parpadeo: boolean}> = ({boca, orejas, corre, parpadeo}) => {
  const pata = (x: number, k: number) => {
    const a = corre ? Math.sin(corre * 0.9 + k * Math.PI) * 18 : 0;
    return <rect key={k} x={x - 30} y={-95} width={60} height={95} rx={18} fill={PIEL} stroke={TINTA} strokeWidth={6}
      transform={`rotate(${a} ${x} -95)`} />;
  };
  const o = boca;
  return (
    <g>
      {pata(-150, 1)}{pata(70, 0)}
      {/* cola */}
      <path d="M -255 -190 q -40 10 -42 40" stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* cuerpo */}
      <ellipse cx={-40} cy={-185} rx={232} ry={140} fill={PIEL} stroke={TINTA} strokeWidth={7} />
      <ellipse cx={-30} cy={-120} rx={170} ry={60} fill={PANZA} opacity={0.8} />
      {pata(-90, 0)}{pata(130, 1)}
      {/* boca abierta (interior) */}
      {o > 0.02 && (
        <g>
          <ellipse cx={262} cy={-175} rx={125} ry={20 + 95 * o} fill={BOCA} stroke={TINTA} strokeWidth={6} />
          <ellipse cx={262} cy={-160 + 40 * o} rx={70} ry={18 + 25 * o} fill="#C0405E" />
          {[205, 320].map((x) => (
            <path key={x} d={`M ${x} ${-175 + 80 * o} l 14 ${-40 * o - 10} l 14 ${40 * o + 10} Z`} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />
          ))}
        </g>
      )}
      {/* mandíbula inferior */}
      <g transform={`rotate(${o * 34} 160 -150)`}>
        <ellipse cx={262} cy={-140} rx={118} ry={44} fill={HOCICO} stroke={TINTA} strokeWidth={6} />
      </g>
      {/* cabeza + hocico superior */}
      <g transform={`rotate(${-o * 26} 150 -190)`}>
        <ellipse cx={165} cy={-238} rx={108} ry={88} fill={PIEL} stroke={TINTA} strokeWidth={7} />
        <ellipse cx={258} cy={-190} rx={124} ry={72} fill={HOCICO} stroke={TINTA} strokeWidth={7} />
        <ellipse cx={292} cy={-226} rx={13} ry={9} fill={TINTA} />
        <ellipse cx={332} cy={-214} rx={13} ry={9} fill={TINTA} />
        {o < 0.1 && <path d="M 200 -168 q 60 26 140 4" stroke={TINTA} strokeWidth={5} fill="none" strokeLinecap="round" />}
        {/* orejas */}
        {[[112, -312], [146, -326]].map(([x, y], k) => (
          <ellipse key={k} cx={x} cy={y} rx={15} ry={24} fill={PIEL} stroke={TINTA} strokeWidth={5}
            transform={`rotate(${-20 + Math.sin(orejas + k) * 22} ${x} ${y + 18})`} />
        ))}
        {/* ojitos saltones */}
        {[[150, -300], [202, -306]].map(([x, y], k) => (
          <g key={k}>
            <circle cx={x} cy={y} r={27} fill="#FFFFFF" stroke={TINTA} strokeWidth={5} />
            {parpadeo ? <path d={`M ${x - 20} ${y} L ${x + 20} ${y}`} stroke={TINTA} strokeWidth={6} />
              : <circle cx={x + 8} cy={y + 3} r={11} fill={TINTA} />}
          </g>
        ))}
      </g>
    </g>
  );
};

// salpicón de gotas alrededor de (x, y) desde en, ~22 fotogramas
const Salpicon: React.FC<{x: number; y: number; f: number; en: number; esc: number}> = ({x, y, f, en, esc}) => {
  const a = f - en;
  if (a < 0 || a > 24) return null;
  return (
    <g>
      {Array.from({length: 16}, (_, k) => {
        const ang = Math.PI * (0.1 + 0.8 * azar(k + en)), v = (10 + azar(k + 3) * 14) * esc;
        const px = x + Math.cos(ang) * v * a * (azar(k) > 0.5 ? 1 : -1), py = y - Math.sin(ang) * v * a + 0.9 * a * a;
        return <circle key={k} cx={px} cy={py} r={(10 + azar(k + 7) * 10) * esc} fill="#E6FAFF" stroke={TINTA} strokeWidth={3} opacity={1 - a / 24} />;
      })}
    </g>
  );
};

const Onda: React.FC<{x: number; y: number; ancho: number; f: number}> = ({x, y, ancho, f}) => (
  <g>
    {[0, 1].map((k) => {
      const t = ((f / 40 + k / 2) % 1);
      return <ellipse key={k} cx={x} cy={y} rx={ancho * (0.6 + t * 0.6)} ry={ancho * (0.08 + t * 0.06)} fill="none" stroke="#E6FAFF"
        strokeWidth={5} opacity={1 - t} />;
    })}
  </g>
);

const valorEn = (pasos: {f0: number; v: number}[], f: number, ini: number) => {
  let v = ini;
  for (const p of pasos) {
    if (f < p.f0) break;
    const s = spring({frame: f - p.f0, fps: FPS, config: {damping: 13, stiffness: 110}});
    v += (p.v - v) * s;
  }
  return v;
};

export const PiezaHipo: React.FC<{e: ElementoHipo; f: number; en: number; fin: number; c: CtxHipo}> = ({e, f, en, c}) => {
  const {orilla} = aguaDe(c.suelo);
  switch (e.tipo) {
    case 'hipopotamo': {
      const esc = e.esc ?? 1;
      let x = e.x, y = e.y ?? (e.agua ? orilla - 20 : c.suelo);
      for (const m of e.movimientos ?? []) {
        const t0 = c.R(m.t);
        if (f < t0) break;
        const s = spring({frame: f - t0, fps: FPS, config: {damping: 16, stiffness: 90}});
        x += (m.x - x) * s; if (m.y !== undefined) y += (m.y - y) * s;
      }
      const pasos = (e.profundidad ?? []).map((p) => ({f0: c.R(p.t), v: p.p})).sort((a, b) => a.f0 - b.f0);
      const prof = e.agua ? valorEn(pasos, f, pasos[0]?.v ?? 290) : 0;
      let boca = 0;
      for (const b of e.boca ?? []) {
        const a = f - c.R(b);
        if (a >= 0 && a < 30) boca = Math.max(boca, interpolate(a, [0, 4, 22, 30], [0, 1, 1, 0], cl));
      }
      const tm = c.tm(f);
      const corre = e.corre ? tm * 0.55 : 0;
      const bote = e.corre ? Math.abs(Math.sin(tm * 0.45)) * -14 : Math.sin(f / 22) * 4;
      const parpadeo = f % 97 < 4;
      const id = `hc${Math.round(e.x)}${en}`;
      const tr = `translate(${x} ${y + (prof + bote) * esc}) scale(${(e.espejo ? -1 : 1) * esc} ${esc})`;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {e.agua && <defs><clipPath id={id}><rect x={-3000} y={-3000} width={7000} height={3000 + y} /></clipPath></defs>}
          <g clipPath={e.agua ? `url(#${id})` : undefined}>
            <g transform={tr}><Hipo boca={boca} orejas={f / 4} corre={corre} parpadeo={parpadeo} /></g>
          </g>
          {e.agua && <Onda x={x + (e.espejo ? -120 : 120) * esc} y={y} ancho={260 * esc} f={f} />}
          {e.salpica && <Salpicon x={x + (e.espejo ? -120 : 120) * esc} y={y} f={f} en={c.R(e.salpica)} esc={esc} />}
        </svg>);
    }
    case 'manada': {
      const esc0 = e.esc ?? 0.42, dur = e.dur ?? 40, y0 = e.y ?? orilla - 40, prof = e.prof ?? 260, s = e.semilla ?? 4;
      const cabezas = Array.from({length: e.n}, (_, k) => {
        const u = e.n > 1 ? k / (e.n - 1) : 0.5;
        const z = azar(s + k * 2.3);                       // 0 = lejos, 1 = cerca
        return {k, x: e.de_x + (e.a_x - e.de_x) * ((u + (azar(s + k) - 0.5) * 0.12)), y: y0 - (1 - z) * 230, esc: esc0 * (0.55 + 0.55 * z),
          t0: en + Math.round((dur * k) / Math.max(1, e.n)), espejo: azar(s + k + 9) > 0.5};
      }).sort((a, b) => a.y - b.y);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {cabezas.map((h) => {
            const a = f - h.t0;
            if (a < 0) return null;
            const sube = spring({frame: a, fps: FPS, config: {damping: 11, stiffness: 140}});
            const p = 340 - (340 - prof) * sube + Math.sin((f + h.k * 13) / 16) * 6;
            const id = `mn${h.k}${en}`;
            return (
              <g key={h.k}>
                <defs><clipPath id={id}><rect x={-3000} y={-3000} width={7000} height={3000 + h.y} /></clipPath></defs>
                <g clipPath={`url(#${id})`}>
                  <g transform={`translate(${h.x} ${h.y + p * h.esc}) scale(${(h.espejo ? -1 : 1) * h.esc} ${h.esc})`}>
                    <Hipo boca={0} orejas={f / 4 + h.k} corre={0} parpadeo={(f + h.k * 11) % 89 < 4} />
                  </g>
                </g>
                <ellipse cx={h.x + (h.espejo ? -150 : 150) * h.esc} cy={h.y} rx={170 * h.esc} ry={22 * h.esc} fill="none" stroke="#E6FAFF" strokeWidth={4} opacity={0.8} />
              </g>);
          })}
        </svg>);
    }
    case 'verja': {
      const esc = e.esc ?? 1, y = e.y ?? orilla + 20;
      const ab = e.abre ? spring({frame: f - c.R(e.abre), fps: FPS, config: {damping: 9, stiffness: 160}}) : 0;
      const hoja = (lado: 1 | -1) => (
        <g transform={`translate(${lado * 230} 0) scale(${1 - ab * 0.85} 1) translate(${-lado * 230} 0)`}>
          <rect x={lado > 0 ? 0 : -230} y={-300} width={230} height={300} fill="none" />
          {Array.from({length: 6}, (_, k) => {
            const xx = lado * (18 + k * 38);
            return <rect key={k} x={xx - 7} y={-290} width={14} height={290} fill="#2E2A3A" stroke={TINTA} strokeWidth={3} />;
          })}
          <rect x={lado > 0 ? 0 : -230} y={-200} width={230} height={16} fill="#2E2A3A" stroke={TINTA} strokeWidth={3} />
          <rect x={lado > 0 ? 0 : -230} y={-80} width={230} height={16} fill="#2E2A3A" stroke={TINTA} strokeWidth={3} />
        </g>);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${y}) scale(${esc})`}>
            {[-275, 245].map((xx) => <rect key={xx} x={xx} y={-470} width={30 + 0} height={470} fill="#F2E2C2" stroke={TINTA} strokeWidth={6} />)}
            <path d="M -290 -440 Q 0 -560 290 -440" stroke="#F2E2C2" strokeWidth={34} fill="none" />
            <path d="M -290 -440 Q 0 -560 290 -440" stroke={TINTA} strokeWidth={4} fill="none" />
            <rect x={-230} y={-560} width={460} height={78} rx={10} fill="#FFFFFF" stroke={TINTA} strokeWidth={6} />
            <text x={0} y={-508} textAnchor="middle" style={{...fuente, fontWeight: 900, fontSize: 40, fill: TINTA, letterSpacing: 1}}>{e.texto}</text>
            {hoja(-1)}{hoja(1)}
          </g>
        </svg>);
    }
    case 'sedal': {
      const pic = e.picada ? c.R(e.picada) : Infinity;
      const hunde = f >= pic ? interpolate(f - pic, [0, 4, 8], [0, 26, 18], cl) : 0;
      const by = e.y1 + Math.sin(f / 9) * 5 + hunde;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <path d={`M ${e.x0} ${e.y0} Q ${(e.x0 + e.x1) / 2} ${Math.max(e.y0, by) + 60} ${e.x1} ${by - 18}`} stroke="#F4F4F4" strokeWidth={3} fill="none" />
          <g transform={`translate(${e.x1} ${by})`}>
            <ellipse cx={0} cy={-14} rx={14} ry={14} fill="#FFFFFF" stroke={TINTA} strokeWidth={4} />
            <path d="M -14 -14 A 14 14 0 0 1 14 -14 Z" fill="#E83A3A" stroke={TINTA} strokeWidth={4} />
          </g>
          <ellipse cx={e.x1} cy={e.y1 + 2} rx={34 + Math.sin(f / 7) * 6} ry={7} fill="none" stroke="#E6FAFF" strokeWidth={3} opacity={0.8} />
        </svg>);
    }
    case 'bicho': {
      const esc = e.esc ?? 1, y = e.y ?? orilla - 10;
      const flota = Math.sin(f / 15) * 6;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${y + flota}) scale(${(e.espejo ? -1 : 1) * esc} ${esc})`}>
            {e.especie === 'manati' ? (
              <g>
                <ellipse cx={0} cy={-40} rx={150} ry={62} fill="#9AA3A8" stroke={TINTA} strokeWidth={6} />
                <path d="M -140 -40 q -70 -30 -90 10 q 30 30 90 10 Z" fill="#9AA3A8" stroke={TINTA} strokeWidth={6} />
                <ellipse cx={130} cy={-48} rx={52} ry={40} fill="#B5BCC0" stroke={TINTA} strokeWidth={6} />
                <circle cx={128} cy={-62} r={7} fill={TINTA} />
                <path d="M 112 -78 l 26 -6" stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
              </g>
            ) : (
              <g>
                <path d="M -70 -30 q -60 10 -80 50" stroke="#7A5232" strokeWidth={22} fill="none" strokeLinecap="round" />
                <ellipse cx={0} cy={-50} rx={80} ry={46} fill="#8A5E3A" stroke={TINTA} strokeWidth={6} />
                <circle cx={78} cy={-92} r={40} fill="#8A5E3A" stroke={TINTA} strokeWidth={6} />
                <ellipse cx={98} cy={-80} rx={22} ry={16} fill="#E8D2B0" stroke={TINTA} strokeWidth={4} />
                <circle cx={80} cy={-104} r={6} fill={TINTA} />
                <path d="M 66 -118 l 24 -4" stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
                <circle cx={54} cy={-124} r={10} fill="#8A5E3A" stroke={TINTA} strokeWidth={4} />
              </g>
            )}
          </g>
        </svg>);
    }
  }
};
