// Piezas de escena reutilizables (Shorts 13 y 14): el suceso se VE, no solo se rotula.
//   destello    · fogonazo a pantalla completa (blanco/naranja) que se apaga
//   estela_humo · estela doble de humo que se va dibujando por el cielo y se queda (mundo)
//   onda        · onda expansiva: anillos que se abren desde un punto + líneas de velocidad
//   fachada     · fachada de pisos en primer término cuyas ventanas revientan (rompe) (mundo)
//   comparacion · viñeta «X = Y»: un autobús junto a un meteorito del mismo tamaño
//   aula        · viñeta de un aula: pizarra, ventana que revienta (rompe) y alumnos que se meten bajo las mesas (agacha)
//   casas       · caserío de piedra con tejas alrededor de la iglesia (mundo)
//   nivel       · medidor del embalse: el agua baja (o sube) de «de» a «a» por ciento
//   aguacero    · nubarrones que entran y lluvia en diagonal
//   grifo       · grifo enorme que gotea; cierra = la llave gira y deja de gotear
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

export type ElementoEscena =
  | {tipo: 'destello'; color?: string; pico?: number; dur?: number; halo?: boolean} // halo: false = sin resplandor naranja (fogonazo limpio)
  | {tipo: 'estela_humo'; de: [number, number]; a: [number, number]; dur?: number; ancho?: number}
  | {tipo: 'onda'; x: number; y: number; dur?: number}
  | {tipo: 'fachada'; x: number; y?: number; esc?: number; color?: string; rompe?: Marca}
  | {tipo: 'comparacion'; y?: number; titulo?: string}
  | {tipo: 'aula'; y?: number; agacha: Marca; rompe?: Marca; pizarra?: string}
  | {tipo: 'casas'; x: number; y?: number; esc?: number; n?: number; ancho?: number}
  | {tipo: 'nivel'; x?: number; y?: number; de: number; a: number; dur?: number; texto?: string; etiqueta?: string}
  | {tipo: 'aguacero'; n?: number; oscuro?: number}
  | {tipo: 'grifo'; x?: number; y?: number; esc?: number; cierra?: Marca};

export const TIPOS_ESCENA = new Set(['destello', 'estela_humo', 'onda', 'fachada', 'comparacion', 'aula', 'casas', 'nivel', 'aguacero', 'grifo']);
export const MUNDO_ESCENA = new Set(['estela_humo', 'fachada', 'casas']);

export type CtxEscena = {R: (m: string) => number; suelo: number};

// --- dibujos ---
const Autobus: React.FC = () => (
  <g>
    <rect x={-190} y={-130} width={380} height={130} rx={22} fill="#F2C14E" stroke={TINTA} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-165 + k * 78} y={-112} width={62} height={48} rx={6} fill="#BFE8FF" stroke={TINTA} strokeWidth={4} />)}
    <rect x={150} y={-112} width={30} height={80} rx={4} fill="#BFE8FF" stroke={TINTA} strokeWidth={4} />
    <path d="M -190 -40 L 190 -40" stroke={TINTA} strokeWidth={4} />
    {[-110, 110].map((x) => <circle key={x} cx={x} cy={0} r={28} fill="#3A3230" stroke={TINTA} strokeWidth={5} />)}
    {[-110, 110].map((x) => <circle key={x} cx={x} cy={0} r={10} fill="#BBB" />)}
  </g>
);

const Roca: React.FC<{f: number}> = ({f}) => (
  <g>
    {/* llamas detrás */}
    <path d={`M 150 -70 Q 260 ${-120 + Math.sin(f / 2) * 10} 330 -60 Q 250 -40 330 ${0 + Math.sin(f / 3) * 10} Q 240 10 150 10 Z`} fill="#FF9A3C" stroke={TINTA} strokeWidth={5} />
    <path d={`M 150 -50 Q 220 ${-80 + Math.sin(f / 2) * 8} 270 -40 Q 220 -20 150 -5 Z`} fill="#FFE75A" />
    <path d="M -190 -40 Q -170 -140 -40 -130 Q 60 -150 150 -90 Q 200 -30 150 10 Q 40 40 -80 20 Q -200 20 -190 -40 Z" fill="#7A6A5E" stroke={TINTA} strokeWidth={6} />
    {[[-110, -70, 22], [-10, -90, 16], [60, -40, 26], [-60, -10, 14]].map(([x, y, r], k) => (
      <circle key={k} cx={x} cy={y} r={r} fill="#5E5048" stroke={TINTA} strokeWidth={3} />
    ))}
  </g>
);

const Nino: React.FC<{color: string; pelo: string}> = ({color, pelo}) => (
  <g>
    <path d="M -26 0 L -26 -50 Q 0 -66 26 -50 L 26 0 Z" fill={color} stroke={TINTA} strokeWidth={4} />
    <circle cx={0} cy={-80} r={26} fill="#F3C9A0" stroke={TINTA} strokeWidth={4} />
    <path d="M -27 -86 Q -20 -112 0 -108 Q 22 -112 27 -86 Q 10 -96 -27 -86 Z" fill={pelo} stroke={TINTA} strokeWidth={3} />
    <circle cx={-9} cy={-80} r={3.5} fill={TINTA} /><circle cx={9} cy={-80} r={3.5} fill={TINTA} />
  </g>
);

const Casa: React.FC<{k: number}> = ({k}) => {
  const w = 120 + azar(k + 70) * 60, h = 90 + azar(k + 71) * 60;
  return (
    <g>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={k % 2 ? '#D8C6A6' : '#CBB592'} stroke={TINTA} strokeWidth={5} />
      <path d={`M ${-w / 2 - 14} ${-h} L 0 ${-h - 56} L ${w / 2 + 14} ${-h} Z`} fill="#B5573A" stroke={TINTA} strokeWidth={5} />
      <rect x={-14} y={-46} width={28} height={46} fill="#5C4030" stroke={TINTA} strokeWidth={4} />
      <rect x={-w / 2 + 14} y={-h + 18} width={24} height={24} fill="#3A3230" stroke={TINTA} strokeWidth={3} />
    </g>
  );
};

export const PiezaEscena: React.FC<{e: ElementoEscena; f: number; en: number; fin: number; c: CtxEscena}> = ({e, f, en, fin, c}) => {
  const t = f - en;
  const entra = muelle(f, en);
  switch (e.tipo) {
    case 'destello': {
      const dur = e.dur ?? 24;
      const o = interpolate(t, [0, 2, dur], [0, e.pico ?? 1, 0], cl);
      return (
        <>
          <AbsoluteFill style={{background: e.color ?? '#FFFBEA', opacity: o}} />
          {e.halo !== false && <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 20%, rgba(255,170,60,0.55), rgba(255,170,60,0) 70%)', opacity: interpolate(t, [0, 4, dur * 2], [0, 1, 0], cl)}} />}
        </>
      );
    }
    case 'estela_humo': {
      const dur = e.dur ?? 30, ancho = e.ancho ?? 50;
      const a = interpolate(t, [0, dur], [0, 1], cl);
      const [x0, y0] = e.de, [x1, y1] = e.a;
      const n = 40;
      const nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny) || 1;
      const salida = interpolate(f, [fin - 15, fin], [1, 0], cl);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo} opacity={salida}>
          {[-1, 1].map((lado) => Array.from({length: n}, (_, k) => {
            const p = k / (n - 1);
            if (p > a) return null;
            const edad = Math.max(0, t - p * dur);
            const r = ancho * (0.5 + p * 0.4) * (1 + Math.min(1.5, edad / 90)) * (0.8 + azar(k + (lado > 0 ? 200 : 300)) * 0.4);
            const sep = ancho * 0.6 * (0.3 + p);
            const px = x0 + (x1 - x0) * p + (nx / L) * sep * lado + Math.sin(edad / 25 + k) * 6;
            const py = y0 + (y1 - y0) * p + (ny / L) * sep * lado + edad * 0.05;
            return <circle key={`${lado}${k}`} cx={px} cy={py} r={r} fill={p > a - 0.06 ? '#FFE3A8' : '#F1EEE9'} stroke="#B9B2A8" strokeWidth={3} />;
          }))}
        </svg>
      );
    }
    case 'onda': {
      const dur = e.dur ?? 30;
      if (t > dur + 10) return null;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {[0, 6, 12].map((d, k) => {
            const tt = t - d;
            if (tt < 0) return null;
            const r = 40 + tt * 70;
            return <circle key={k} cx={e.x} cy={e.y} r={r} fill="none" stroke={k ? '#FFFFFF' : '#FFE3A8'} strokeWidth={Math.max(2, 40 - tt * 1.2)}
              opacity={interpolate(tt, [0, dur], [0.95, 0], cl)} />;
          })}
          {t < 18 && Array.from({length: 14}, (_, k) => {
            const ang = (k / 14) * Math.PI * 2 + azar(k + 40) * 0.2, r0 = 200 + t * 50;
            return <path key={k} d={`M ${e.x + Math.cos(ang) * r0} ${e.y + Math.sin(ang) * r0} l ${Math.cos(ang) * 160} ${Math.sin(ang) * 160}`}
              stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={1 - t / 18} />;
          })}
        </svg>
      );
    }
    case 'fachada': {
      const y = e.y ?? c.suelo - 120, s = e.esc ?? 1;
      const tr = e.rompe ? f - c.R(e.rompe) : -1;
      const cols = 3, filas = 6, w = 340, h = filas * 105 + 40;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${y}) scale(${s})`}>
            <rect x={-w / 2} y={-h} width={w} height={h} fill={e.color ?? '#E6C3A0'} stroke={TINTA} strokeWidth={6} />
            <rect x={-w / 2 - 12} y={-h - 16} width={w + 24} height={22} fill="#F4F7FA" stroke={TINTA} strokeWidth={5} />
            {Array.from({length: cols * filas}, (_, i) => {
              const cx = -w / 2 + 30 + (i % cols) * 100, cy = -h + 30 + Math.floor(i / cols) * 105;
              const rota = tr >= 0 && tr >= azar(i + 120) * 6;
              return (
                <g key={i}>
                  <rect x={cx} y={cy} width={80} height={80} fill={rota ? '#3A3230' : '#BFE8FF'} stroke={TINTA} strokeWidth={4} />
                  {!rota && <path d={`M ${cx + 12} ${cy + 60} L ${cx + 40} ${cy + 14}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />}
                  {rota && <path d={`M ${cx} ${cy} l 22 18 l 6 -18 l 20 26 l 14 -26 l 18 16 L ${cx + 80} ${cy} Z M ${cx} ${cy + 80} l 18 -22 l 16 14 l 14 -24 l 16 20 l 16 -16 L ${cx + 80} ${cy + 80} Z`}
                    fill="#CFEFFF" stroke={TINTA} strokeWidth={3} />}
                  {rota && tr < 40 && Array.from({length: 3}, (_, k) => {
                    const tt = tr - azar(i + 120) * 6, ang = -Math.PI / 2 + (azar(i * 3 + k) - 0.5) * 2.6, v = 10 + azar(i * 3 + k + 9) * 16;
                    const px = cx + 40 + Math.cos(ang) * v * tt, py = cy + 40 + Math.sin(ang) * v * tt + 0.8 * tt * tt;
                    const r = 14 + azar(i + k) * 14;
                    return <path key={k} d={`M 0 ${-r} L ${r * 0.6} ${r * 0.4} L ${-r * 0.5} ${r * 0.6} Z`} transform={`translate(${px} ${py}) rotate(${tt * 20})`}
                      fill="#CFEFFF" stroke={TINTA} strokeWidth={3} opacity={interpolate(tt, [0, 30, 40], [1, 1, 0], cl)} />;
                  })}
                </g>
              );
            })}
          </g>
        </svg>
      );
    }
    case 'comparacion': {
      const y = e.y ?? 560;
      const s = 0.6 + 0.4 * entra;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(540 ${y}) scale(${s}) rotate(${-2 * entra})`} opacity={Math.min(1, entra * 2)}>
            <rect x={-470} y={-300} width={940} height={600} rx={26} fill="#FFFDF4" stroke={TINTA} strokeWidth={8} />
            <text x={0} y={-215} textAnchor="middle" fontSize={56} style={fuente} fill={TINTA}>{e.titulo ?? 'TAMAÑO REAL'}</text>
            <g transform="translate(-200 20) scale(0.95)"><Autobus /></g>
            <text x={0} y={-10} textAnchor="middle" fontSize={110} style={fuente} fill="#E5484D" stroke={TINTA} strokeWidth={4}>=</text>
            <g transform={`translate(210 ${10 + Math.sin(f / 3) * 4}) scale(0.95)`}><Roca f={f} /></g>
            <path d="M -420 60 L 420 60" stroke={TINTA} strokeWidth={5} strokeDasharray="18 14" />
            <text x={-200} y={140} textAnchor="middle" fontSize={44} style={fuente} fill={TINTA}>AUTOBÚS</text>
            <text x={210} y={140} textAnchor="middle" fontSize={44} style={fuente} fill={TINTA}>METEORITO</text>
            <text x={0} y={240} textAnchor="middle" fontSize={40} style={fuente} fill="#C2410C">≈ 20 METROS</text>
          </g>
        </svg>
      );
    }
    case 'aula': {
      const y = e.y ?? 640;
      const tA = f - c.R(e.agacha);
      const tR = e.rompe ? f - c.R(e.rompe) : -1;
      const ag = tA < 0 ? 0 : spring({frame: tA, fps: FPS, config: {damping: 11, stiffness: 160}});
      const s = 0.6 + 0.4 * entra;
      const colores = ['#E5484D', '#5B8DEF', '#3BB273', '#F2C14E', '#9B6BD6', '#F08A5D'];
      const pelos = ['#3A3230', '#8B5A2B', '#E8C170', '#3A3230', '#C0392B', '#5C4030'];
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <defs><clipPath id="aula"><rect x={-470} y={-400} width={940} height={800} rx={24} /></clipPath></defs>
          <g transform={`translate(540 ${y}) scale(${s}) rotate(${1.5 * entra})`} opacity={Math.min(1, entra * 2)}>
            <g clipPath="url(#aula)">
              <rect x={-470} y={-400} width={940} height={800} fill="#F3E3C3" />
              <rect x={-470} y={180} width={940} height={220} fill="#C9A577" />
              {/* pizarra */}
              <rect x={-420} y={-340} width={460} height={250} fill="#2F5D50" stroke={TINTA} strokeWidth={7} />
              <text x={-190} y={-205} textAnchor="middle" fontSize={50} style={{...fuente, fontWeight: 700}} fill="#F4F7FA">{e.pizarra ?? '15-II-2013'}</text>
              {/* ventana grande */}
              <rect x={130} y={-350} width={300} height={360} fill={tR >= 0 && tR < 4 ? '#FFFFFF' : '#FFE9B0'} stroke={TINTA} strokeWidth={7} />
              {(tR < 0) && <path d="M 280 -350 L 280 10 M 130 -170 L 430 -170" stroke={TINTA} strokeWidth={6} />}
              {(tR < 0) && <path d="M 160 -40 L 230 -150" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />}
              {tR >= 0 && <path d="M 130 -350 l 40 50 l 20 -50 l 30 70 l 30 -70 l 26 40 l 30 -40 l 34 60 l 26 -60 L 430 -350 Z M 130 10 l 50 -60 l 30 40 l 40 -70 l 30 60 l 50 -50 l 34 40 l 26 -30 L 430 10 Z" fill="#CFEFFF" stroke={TINTA} strokeWidth={4} />}
              {tR >= 0 && tR < 45 && Array.from({length: 22}, (_, k) => {
                const ang = Math.PI + (azar(k + 60) - 0.5) * 1.6, v = 12 + azar(k + 61) * 18;
                const px = 280 + Math.cos(ang) * v * tR, py = -170 + Math.sin(ang) * v * tR + 0.5 * tR * tR;
                const r = 16 + azar(k + 62) * 22;
                return <path key={k} d={`M 0 ${-r} L ${r * 0.6} ${r * 0.4} L ${-r * 0.5} ${r * 0.6} Z`} transform={`translate(${px} ${py}) rotate(${tR * 25})`}
                  fill="#CFEFFF" stroke={TINTA} strokeWidth={3} opacity={interpolate(tR, [0, 35, 45], [1, 1, 0], cl)} />;
              })}
              {/* profesora */}
              <g transform={`translate(-400 175)`}>
                <path d="M -40 0 L -34 -150 Q 0 -175 34 -150 L 40 0 Z" fill="#3BB273" stroke={TINTA} strokeWidth={5} />
                <circle cx={0} cy={-190} r={36} fill="#F3C9A0" stroke={TINTA} strokeWidth={5} />
                <path d="M -38 -196 Q -36 -238 0 -232 Q 40 -238 38 -190 Q 20 -214 -38 -196 Z" fill="#8B5A2B" stroke={TINTA} strokeWidth={4} />
                <path d={`M 28 -140 L ${100} ${-140 + ag * 110}`} stroke={TINTA} strokeWidth={14} strokeLinecap="round" />
                <path d={`M 28 -140 L ${100} ${-140 + ag * 110}`} stroke="#3BB273" strokeWidth={8} strokeLinecap="round" />
              </g>
              {/* pupitres con alumnos: sentados → agachados debajo */}
              {Array.from({length: 6}, (_, i) => {
                const fila2 = Math.floor(i / 3), col = i % 3;
                const px = -180 + col * 210 + fila2 * 40, py = 160 + fila2 * 150, sc = 0.9 + fila2 * 0.15;
                const dy = ag * 95, enc = 1 - ag * 0.25;
                return (
                  <g key={i} transform={`translate(${px} ${py}) scale(${sc})`}>
                    <g transform={`translate(${(azar(i) - 0.5) * 10} ${-30 + dy}) scale(${enc})`}><Nino color={colores[i]} pelo={pelos[i]} /></g>
                    <rect x={-80} y={-62} width={160} height={20} rx={4} fill="#B0794A" stroke={TINTA} strokeWidth={5} />
                    <path d="M -66 -42 L -66 30 M 66 -42 L 66 30" stroke={TINTA} strokeWidth={9} />
                  </g>
                );
              })}
            </g>
            <rect x={-470} y={-400} width={940} height={800} rx={24} fill="none" stroke={TINTA} strokeWidth={9} />
          </g>
        </svg>
      );
    }
    case 'casas': {
      const y = e.y ?? c.suelo - 300, s = e.esc ?? 1, n = e.n ?? 7, ancho = e.ancho ?? 820;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {Array.from({length: n}, (_, k) => {
            const px = e.x - ancho / 2 + (ancho * (k + 0.5)) / n, py = y - (k % 2) * 40;
            const sub = interpolate(f, [en + k * 3, en + k * 3 + 12], [60, 0], cl);
            return <g key={k} transform={`translate(${px} ${py + sub}) scale(${s * (0.8 + azar(k + 72) * 0.3)})`}><Casa k={k} /></g>;
          })}
        </svg>
      );
    }
    case 'nivel': {
      const x = e.x ?? 540, y = e.y ?? 560, dur = e.dur ?? 50;
      const a = interpolate(t, [8, 8 + dur], [0, 1], {...cl, easing: (v) => 1 - (1 - v) ** 3});
      const v = e.de + (e.a - e.de) * a;
      const H = 520, W = 260;
      const s = 0.6 + 0.4 * entra;
      const lleno = (H - 20) * (v / 100);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, entra * 2)}>
            <rect x={-W / 2 - 30} y={-H / 2 - 90} width={W + 60} height={H + 210} rx={30} fill="#FFFDF4" stroke={TINTA} strokeWidth={7} />
            <text x={0} y={-H / 2 - 30} textAnchor="middle" fontSize={44} style={fuente} fill={TINTA}>{e.etiqueta ?? 'EMBALSE'}</text>
            <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={16} fill="#E9E2D2" stroke={TINTA} strokeWidth={6} />
            <path d={`M ${-W / 2 + 6} ${H / 2 - 10 - lleno} ${Array.from({length: 6}, (_, k) => `Q ${-W / 2 + 20 + k * 44} ${H / 2 - 22 - lleno + Math.sin(f / 5 + k) * 5} ${-W / 2 + 44 + k * 44} ${H / 2 - 10 - lleno}`).join(' ')} L ${W / 2 - 6} ${H / 2 - 8} L ${-W / 2 + 6} ${H / 2 - 8} Z`}
              fill="#4F9CC4" />
            {[25, 50, 75, 100].map((p) => (
              <g key={p}>
                <path d={`M ${W / 2} ${H / 2 - 10 - (H - 20) * p / 100} l -40 0`} stroke={TINTA} strokeWidth={4} />
                <text x={W / 2 + 12} y={H / 2 - 10 - (H - 20) * p / 100 + 12} fontSize={30} style={fuente} fill={TINTA}>{p}</text>
              </g>
            ))}
            <text x={0} y={H / 2 + 90} textAnchor="middle" fontSize={84} style={fuente} fill={v < 15 ? '#E5484D' : TINTA}>
              {a >= 1 && e.texto ? e.texto : `${Math.round(v)} %`}
            </text>
          </g>
        </svg>
      );
    }
    case 'aguacero': {
      const n = e.n ?? 90, oscuro = e.oscuro ?? 0.25;
      const o = interpolate(t, [0, 15], [0, 1], cl) * interpolate(f, [fin - 12, fin], [1, 0], cl);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo} opacity={o}>
          <rect x={0} y={0} width={1080} height={1920} fill="#1D2350" opacity={oscuro} />
          {Array.from({length: n}, (_, k) => {
            const vel = 60 + azar(k + 80) * 30;
            const px = ((azar(k + 81) * 1300 + (t * vel) * 0.35) % 1300) - 110;
            const py = ((azar(k + 82) * 2000 + t * vel) % 2000) - 60;
            return <path key={k} d={`M ${px} ${py} l -18 60`} stroke="#BFE8FF" strokeWidth={5} strokeLinecap="round" opacity={0.85} />;
          })}
          {Array.from({length: 9}, (_, k) => {
            const cy = interpolate(t, [0, 20], [-200, 60 + (k % 2) * 50], cl);
            return <circle key={k} cx={-60 + k * 150} cy={cy} r={130 + azar(k + 85) * 40} fill="#7A8396" stroke={TINTA} strokeWidth={5} />;
          })}
        </svg>
      );
    }
    case 'grifo': {
      const x = e.x ?? 600, y = e.y ?? 520, s = (e.esc ?? 1) * (0.6 + 0.4 * entra);
      const tc = e.cierra ? f - c.R(e.cierra) : -1;
      const giro = tc < 0 ? 0 : spring({frame: tc, fps: FPS, config: {damping: 10, stiffness: 140}}) * 90;
      const gotea = tc < 6;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-700} y={-60} width={560} height={110} fill="#C9D3DC" stroke={TINTA} strokeWidth={7} />
            <path d="M -160 -70 L 120 -70 Q 220 -70 220 30 L 220 120 L 120 120 L 120 50 Q 120 40 100 40 L -160 40 Z" fill="#DDE5EC" stroke={TINTA} strokeWidth={7} />
            <rect x={100} y={110} width={140} height={30} rx={8} fill="#B5C1CC" stroke={TINTA} strokeWidth={6} />
            <path d="M -100 -60 L 40 -60" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
            <rect x={-30} y={-130} width={40} height={64} fill="#B5C1CC" stroke={TINTA} strokeWidth={6} />
            <g transform={`translate(-10 -140) rotate(${giro})`}>
              <rect x={-110} y={-22} width={220} height={44} rx={22} fill="#E5484D" stroke={TINTA} strokeWidth={7} />
              <circle r={20} fill="#FFFFFF" stroke={TINTA} strokeWidth={5} />
            </g>
            {gotea && Array.from({length: 3}, (_, k) => {
              const tt = ((t + k * 12) % 36);
              return <path key={k} d={`M 170 ${150 + tt * tt * 0.6} q -16 26 0 34 q 16 -8 0 -34 Z`} fill="#7EC8E8" stroke={TINTA} strokeWidth={4} opacity={tt < 30 ? 1 : 0} />;
            })}
          </g>
        </svg>
      );
    }
  }
};
