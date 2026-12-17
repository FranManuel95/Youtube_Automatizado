// Recursos de animación reutilizables (dic-2026, rehechos de los Shorts 08-14). Todo vectorial y determinista.
//   vuela        · objeto que sale volando en arco de «de» a «a» girando (forma: salacot, casco, billete, decimo, bola,
//                  bola_nieve, corcho, ladrillo, cristal); encoge = se lo «traga» algo al llegar; queda = se queda en «a»
//   bombo        · bombo de lotería con bolas que giran; suelta = sale una bola con número que rueda hacia delante
//   billetes     · lluvia de billetes/décimos que caen dando vueltas (pantalla)
//   cava         · botella de cava; descorcha = el corcho sale disparado hacia arriba y brota la espuma
//   ovejas       · ovejas que saltan una valla una tras otra (contar ovejas: alguien se duerme)
//   enchufe      · enchufe de pared con clavija; chispa = chispazo con rayitos y humo
//   linterna     · linterna encendida con su cono de luz (sobre la oscuridad; pantalla)
//   muneco_nieve · muñeco de nieve con bufanda y zanahoria; cae = se le cae la cabeza rodando
//   atasco       · fila de coches parados de colores que avanzan a trompicones y pitan («¡PIII!»)
// Elementos con `delante: true` se pintan delante de las mascotas (cualquier tipo).
import React from 'react';
import {interpolate, spring} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const muelle = (f: number, t0: number, d = 12, s = 140) => (f < t0 ? 0 : spring({frame: f - t0, fps: FPS, config: {damping: d, stiffness: s}}));

export type FormaVuela = 'salacot' | 'casco' | 'billete' | 'decimo' | 'bola' | 'bola_nieve' | 'corcho' | 'ladrillo' | 'cristal';
export type ElementoRecursos =
  | {tipo: 'vuela'; forma: FormaVuela; de: [number, number]; a: [number, number]; dur?: number; alto?: number; giro?: number;
      esc?: number; encoge?: boolean; queda?: boolean; texto?: string; golpe?: 'glup' | 'clang' | 'pop' | 'chof' | 'plaf'; delante?: boolean}
  | {tipo: 'bombo'; x: number; y?: number; esc?: number; suelta?: Marca; numero?: string}
  | {tipo: 'billetes'; n?: number; dur?: number; semilla?: number; decimos?: boolean}
  | {tipo: 'cava'; x: number; y?: number; esc?: number; descorcha?: Marca; delante?: boolean}
  | {tipo: 'ovejas'; x: number; y?: number; esc?: number; n?: number; cada?: number}
  | {tipo: 'enchufe'; x: number; y: number; esc?: number; chispa?: Marca}
  | {tipo: 'linterna'; x: number; y: number; a: [number, number]; esc?: number}
  | {tipo: 'muneco_nieve'; x: number; y?: number; esc?: number; cae?: Marca}
  | {tipo: 'atasco'; y?: number; n?: number; esc?: number; semilla?: number};

export const TIPOS_RECURSOS = new Set(['vuela', 'bombo', 'billetes', 'cava', 'ovejas', 'enchufe', 'linterna', 'muneco_nieve', 'atasco']);
export const MUNDO_RECURSOS = new Set(['vuela', 'bombo', 'cava', 'ovejas', 'enchufe', 'muneco_nieve', 'atasco']);

export type CtxRecursos = {R: (m: string) => number; suelo: number};

// --- formas que vuelan (centradas en 0,0; ~200 px) ---
const Forma: React.FC<{forma: FormaVuela; texto?: string}> = ({forma, texto}) => {
  switch (forma) {
    case 'salacot': return (
      <g transform="translate(0 70)">
        <ellipse cx={0} cy={0} rx={150} ry={24} fill="#D9C58E" stroke={TINTA} strokeWidth={8} />
        <path d="M -110 0 Q -114 -100 0 -104 Q 114 -100 110 0 Z" fill="#EADBA8" stroke={TINTA} strokeWidth={8} />
        <path d="M -108 -24 Q 0 -40 108 -24 L 110 -4 Q 0 -18 -110 -4 Z" fill="#8A6A3A" stroke={TINTA} strokeWidth={5} />
      </g>);
    case 'casco': return (
      <g transform="translate(0 50)">
        <path d="M -120 0 Q -120 -120 0 -124 Q 120 -120 120 0 Z" fill="#FFD23F" stroke={TINTA} strokeWidth={8} />
        <rect x={-140} y={-10} width={280} height={26} rx={12} fill="#F2B705" stroke={TINTA} strokeWidth={8} />
        <circle cx={0} cy={-70} r={22} fill="#FFF6C8" stroke={TINTA} strokeWidth={6} />
      </g>);
    case 'billete': return (
      <g>
        <rect x={-120} y={-60} width={240} height={120} rx={8} fill="#9ED89A" stroke={TINTA} strokeWidth={6} />
        <rect x={-100} y={-42} width={200} height={84} rx={6} fill="none" stroke="#3E8E43" strokeWidth={4} />
        <circle cx={0} cy={0} r={30} fill="#C9EEC4" stroke="#3E8E43" strokeWidth={4} />
        <text x={0} y={14} textAnchor="middle" style={fuente} fontSize={40} fill="#2E6E33">€</text>
      </g>);
    case 'decimo': return (
      <g>
        <rect x={-130} y={-75} width={260} height={150} rx={8} fill="#FFF3D6" stroke={TINTA} strokeWidth={6} />
        <rect x={-130} y={-75} width={260} height={36} rx={8} fill="#D2463A" stroke={TINTA} strokeWidth={6} />
        <text x={0} y={-48} textAnchor="middle" style={fuente} fontSize={24} fill="#fff">LOTERÍA</text>
        <text x={0} y={38} textAnchor="middle" style={fuente} fontSize={64} fill="#D2463A">{texto ?? '58268'}</text>
      </g>);
    case 'bola': return (
      <g>
        <circle r={70} fill="#FFFFFF" stroke={TINTA} strokeWidth={7} />
        <ellipse cx={-22} cy={-26} rx={16} ry={9} fill="#fff" opacity={0.9} transform="rotate(-30 -22 -26)" />
        <text x={0} y={18} textAnchor="middle" style={fuente} fontSize={texto && texto.length > 2 ? 36 : 54} fill={TINTA}>{texto ?? '8'}</text>
      </g>);
    case 'bola_nieve': return (
      <g>
        <circle r={60} fill="#F4F8FF" stroke={TINTA} strokeWidth={6} />
        <circle cx={-18} cy={-16} r={14} fill="#fff" />
        <circle cx={20} cy={18} r={9} fill="#D6E4F5" />
      </g>);
    case 'corcho': return (
      <g>
        <path d="M -34 -50 L 34 -50 L 28 40 L -28 40 Z" fill="#D9A866" stroke={TINTA} strokeWidth={6} />
        <ellipse cx={0} cy={-50} rx={34} ry={10} fill="#E8C08A" stroke={TINTA} strokeWidth={5} />
        <circle cx={-8} cy={-10} r={4} fill="#8A5A2A" /><circle cx={10} cy={10} r={5} fill="#8A5A2A" />
      </g>);
    case 'ladrillo': return (
      <g>
        <rect x={-90} y={-40} width={180} height={80} rx={6} fill="#C8553D" stroke={TINTA} strokeWidth={6} />
        <line x1={-90} y1={0} x2={90} y2={0} stroke="#8E3424" strokeWidth={4} />
      </g>);
    case 'cristal': return (
      <path d="M -60 -70 L 50 -40 L 20 70 L -40 30 Z" fill="#CFEFFF" opacity={0.85} stroke="#5A8FB0" strokeWidth={5} />);
  }
};

const Oveja: React.FC<{fase: number}> = ({fase}) => (
  <g>
    {[[-30, 0], [30, 0]].map(([x], k) => <line key={k} x1={x} y1={20} x2={x + Math.sin(fase * 6 + k) * 8} y2={70} stroke={TINTA} strokeWidth={10} strokeLinecap="round" />)}
    {[[-45, -10], [-15, -30], [20, -28], [48, -8], [0, 8], [-30, 14], [32, 12]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={34} fill="#FFFFFF" stroke={TINTA} strokeWidth={6} />)}
    <circle cx={0} cy={-6} r={44} fill="#FFFFFF" />
    <ellipse cx={74} cy={-34} rx={28} ry={34} fill="#3A3540" stroke={TINTA} strokeWidth={5} />
    <circle cx={82} cy={-42} r={6} fill="#fff" />
  </g>
);

const Coche: React.FC<{color: string}> = ({color}) => (
  <g>
    <path d="M -150 20 L -150 -30 Q -140 -50 -100 -54 L -60 -100 L 70 -100 L 110 -54 Q 150 -50 155 -20 L 155 20 Z" fill={color} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -48 -88 L 60 -88 L 92 -56 L -78 -56 Z" fill="#CFEFFF" stroke={TINTA} strokeWidth={5} />
    <line x1={8} y1={-88} x2={8} y2={-56} stroke={TINTA} strokeWidth={5} />
    {[-90, 95].map((x) => <g key={x}><circle cx={x} cy={22} r={30} fill="#2E2A33" stroke={TINTA} strokeWidth={5} /><circle cx={x} cy={22} r={11} fill="#9AA2AA" /></g>)}
    <circle cx={146} cy={-14} r={9} fill="#FFE75A" stroke={TINTA} strokeWidth={3} />
  </g>
);

export const PiezaRecursos: React.FC<{e: ElementoRecursos; f: number; en: number; fin: number; c: CtxRecursos}> = ({e, f, en, c}) => {
  switch (e.tipo) {
    case 'vuela': {
      const dur = e.dur ?? 22, esc = e.esc ?? 1, t = f - en;
      const a = interpolate(t, [0, dur], [0, 1], cl);
      if (a >= 1 && e.encoge) return null;
      const [x0, y0] = e.de, [x1, y1] = e.a;
      const alto = e.alto ?? 260;
      const x = x0 + (x1 - x0) * a, y = y0 + (y1 - y0) * a - alto * 4 * a * (1 - a);
      const g = (e.giro ?? 540) * a + (a >= 1 ? Math.sin(t / 5) * 3 : 0);
      const s = esc * (e.encoge ? interpolate(a, [0.75, 1], [1, 0.15], cl) : 1);
      if (a >= 1 && !e.queda) return null;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {a < 1 && [0.1, 0.2].map((d, k) => {
            const b = Math.max(0, a - d), xs = x0 + (x1 - x0) * b, ys = y0 + (y1 - y0) * b - alto * 4 * b * (1 - b);
            return <line key={k} x1={xs} y1={ys} x2={x} y2={y} stroke="#FFFFFF" strokeWidth={10 - k * 4} strokeLinecap="round" opacity={0.5} />;
          })}
          <g transform={`translate(${x} ${y}) rotate(${g}) scale(${s})`}><Forma forma={e.forma} texto={e.texto} /></g>
        </svg>
      );
    }
    case 'bombo': {
      const esc = (e.esc ?? 1) * muelle(f, en), x = e.x, y = e.y ?? c.suelo;
      const giro = (f - en) * 9;
      const ts = e.suelta ? f - c.R(e.suelta) : -1;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) scale(${esc})`}>
            {/* pie */}
            <path d="M -150 0 L -60 -190 M 150 0 L 60 -190" stroke="#8A6A3A" strokeWidth={22} strokeLinecap="round" />
            <path d="M -150 0 L -60 -190 M 150 0 L 60 -190" stroke={TINTA} strokeWidth={6} strokeLinecap="round" opacity={0.4} />
            <g transform="translate(0 -330)">
              {/* bolas dentro, girando */}
              {Array.from({length: 14}, (_, k) => {
                const an = (giro * 1.7 + k * 47) * Math.PI / 180, r = 40 + azar(k + 70) * 85;
                return <circle key={k} cx={Math.cos(an) * r} cy={Math.sin(an) * r * 0.8 + 20} r={22} fill={['#FFFFFF', '#FFE75A', '#FF8A3D'][k % 3]} stroke={TINTA} strokeWidth={4} />;
              })}
              {/* jaula esférica que gira */}
              <circle r={150} fill="#FFD23F" fillOpacity={0.12} stroke="#C99A1F" strokeWidth={12} />
              {[0, 1, 2, 3].map((k) => {
                const ph = ((giro + k * 45) % 180) / 180, rx = Math.abs(Math.cos(ph * Math.PI)) * 150;
                return <ellipse key={k} rx={rx} ry={150} fill="none" stroke="#C99A1F" strokeWidth={7} />;
              })}
              <ellipse rx={150} ry={40} fill="none" stroke="#C99A1F" strokeWidth={7} />
              <circle r={150} fill="none" stroke={TINTA} strokeWidth={6} />
              <circle r={20} fill="#C99A1F" stroke={TINTA} strokeWidth={5} />
              {/* manivela */}
              <g transform={`rotate(${giro})`}><line x1={0} y1={0} x2={190} y2={0} stroke={TINTA} strokeWidth={10} /><circle cx={190} cy={0} r={18} fill="#D2463A" stroke={TINTA} strokeWidth={5} /></g>
            </g>
          </g>
          {ts >= 0 && (() => {
            const a = interpolate(ts, [0, 26], [0, 1], cl), bx = x + 60 * (e.esc ?? 1) + a * 260, by = y - 200 * (e.esc ?? 1) + a * 120 - Math.sin(a * Math.PI) * 120;
            const s = (e.esc ?? 1) * (1 + a * 1.4);
            return <g transform={`translate(${bx} ${by}) rotate(${a * 360}) scale(${s})`}><Forma forma="bola" texto={e.numero} /></g>;
          })()}
        </svg>
      );
    }
    case 'billetes': {
      const n = e.n ?? 26, dur = e.dur ?? 90, sem = e.semilla ?? 3, t = f - en;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {Array.from({length: n}, (_, k) => {
            const t0 = azar(k * 5 + sem) * dur * 0.6, tt = t - t0;
            if (tt < 0) return null;
            const vel = 9 + azar(k * 5 + sem + 1) * 7;
            const y = -120 + tt * vel;
            if (y > 2050) return null;
            const x = azar(k * 5 + sem + 2) * 1080 + Math.sin(tt / 9 + k) * 60;
            const g = Math.sin(tt / 7 + k) * 50 + k * 30;
            const sx = Math.cos(tt / 6 + k); // da vueltas
            return <g key={k} transform={`translate(${x} ${y}) rotate(${g}) scale(${0.55 * sx} 0.55)`}><Forma forma={e.decimos && k % 2 ? 'decimo' : 'billete'} /></g>;
          })}
        </svg>
      );
    }
    case 'cava': {
      const esc = (e.esc ?? 1) * muelle(f, en), x = e.x, y = e.y ?? c.suelo;
      const td = e.descorcha ? f - c.R(e.descorcha) : -1;
      const tiembla = td < 0 && e.descorcha && f > c.R(e.descorcha) - 20 ? Math.sin(f * 2.3) * 5 : 0;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) rotate(${-12 + tiembla}) scale(${esc})`}>
            <path d="M -60 0 L -60 -190 Q -60 -240 -22 -270 L -22 -360 L 22 -360 L 22 -270 Q 60 -240 60 -190 L 60 0 Z" fill="#2E6B3A" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
            <path d="M -24 -300 L 24 -300 L 24 -370 L -24 -370 Z" fill="#E8C35A" stroke={TINTA} strokeWidth={6} />
            <rect x={-52} y={-150} width={104} height={80} rx={6} fill="#FFF3D6" stroke={TINTA} strokeWidth={5} />
            <text x={0} y={-100} textAnchor="middle" style={fuente} fontSize={30} fill="#D2463A">CAVA</text>
            <path d="M -40 -40 L -40 -180" stroke="#fff" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
            {td < 0 && <g transform="translate(0 -380)"><Forma forma="corcho" /></g>}
            {td >= 0 && (
              <g>
                {/* espuma que brota */}
                {Array.from({length: 12}, (_, k) => {
                  const a = interpolate(td, [0, 30], [0, 1], cl), an = -Math.PI / 2 + (azar(k + 31) - 0.5) * 1.1;
                  const d = a * (180 + azar(k + 32) * 160);
                  return <circle key={k} cx={Math.cos(an) * d} cy={-370 + Math.sin(an) * d + a * a * 90} r={(16 + azar(k + 33) * 18) * (1 - a * 0.4)}
                    fill="#FFF8E1" stroke="#E8D8A8" strokeWidth={3} opacity={1 - a * 0.6} />;
                })}
                {/* corcho que sale disparado */}
                {td < 30 && <g transform={`translate(${td * 4} ${-380 - td * 38}) rotate(${td * 40})`}><Forma forma="corcho" /></g>}
              </g>
            )}
          </g>
        </svg>
      );
    }
    case 'ovejas': {
      const esc = e.esc ?? 0.6, n = e.n ?? 5, cada = e.cada ?? 22, y = e.y ?? c.suelo, t = f - en;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {/* valla */}
          <g transform={`translate(${e.x} ${y}) scale(${esc})`}>
            <rect x={-80} y={-120} width={20} height={120} fill="#B07A45" stroke={TINTA} strokeWidth={5} />
            <rect x={60} y={-120} width={20} height={120} fill="#B07A45" stroke={TINTA} strokeWidth={5} />
            <rect x={-100} y={-100} width={200} height={22} fill="#C98F55" stroke={TINTA} strokeWidth={5} />
            <rect x={-100} y={-50} width={200} height={22} fill="#C98F55" stroke={TINTA} strokeWidth={5} />
          </g>
          {Array.from({length: n}, (_, k) => {
            const a = interpolate(t - k * cada, [0, 40], [0, 1], cl);
            if (a <= 0 || a >= 1) return null;
            const x = e.x + (-420 + 840 * a) * esc, yy = y - 75 * esc - Math.max(0, Math.sin(a * Math.PI)) * 260 * esc;
            return <g key={k} transform={`translate(${x} ${yy}) scale(${esc})`}><Oveja fase={a} /></g>;
          })}
          {Array.from({length: n}, (_, k) => {
            const tt = t - k * cada - 20;
            if (tt < 0 || tt > 30) return null;
            return <text key={`n${k}`} x={e.x} y={y - 380 * esc - tt * 2} textAnchor="middle" style={fuente} fontSize={70} fill="#FFFFFF" stroke={TINTA}
              strokeWidth={6} paintOrder="stroke" opacity={interpolate(tt, [0, 5, 22, 30], [0, 1, 1, 0], cl)}>{k + 1}</text>;
          })}
        </svg>
      );
    }
    case 'enchufe': {
      const esc = (e.esc ?? 1) * muelle(f, en), tc = e.chispa ? f - c.R(e.chispa) : -1;
      const fl = tc >= 0 ? interpolate(tc, [0, 3, 14], [0, 1, 0], cl) : 0;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${e.y}) scale(${esc})`}>
            <rect x={-90} y={-90} width={180} height={180} rx={22} fill="#F4F1EA" stroke={TINTA} strokeWidth={8} />
            <circle r={58} fill="#E3DED2" stroke={TINTA} strokeWidth={6} />
            <circle cx={-22} cy={0} r={10} fill={TINTA} /><circle cx={22} cy={0} r={10} fill={TINTA} />
            {fl > 0 && (
              <g opacity={fl}>
                <circle r={150} fill="#FFF6A0" opacity={0.6} />
                {Array.from({length: 8}, (_, k) => {
                  const an = (k / 8) * Math.PI * 2 + azar(k + 80);
                  const r0 = 70, r1 = 170 + azar(k + 81) * 60;
                  return <path key={k} d={`M ${Math.cos(an) * r0} ${Math.sin(an) * r0} L ${Math.cos(an + 0.15) * (r0 + r1) / 2} ${Math.sin(an + 0.15) * (r0 + r1) / 2} L ${Math.cos(an) * r1} ${Math.sin(an) * r1}`}
                    stroke="#FFE75A" strokeWidth={10} fill="none" strokeLinecap="round" />;
                })}
              </g>
            )}
            {tc > 4 && tc < 60 && [0, 1, 2].map((k) => {
              const u = ((tc + k * 9) % 30) / 30;
              return <circle key={k} cx={Math.sin(u * 6 + k) * 20} cy={-60 - u * 200} r={14 + u * 30} fill="#6E6A66" opacity={0.5 * (1 - u)} />;
            })}
          </g>
        </svg>
      );
    }
    case 'linterna': {
      const esc = e.esc ?? 1, [ax, ay] = e.a;
      const an = Math.atan2(ay - e.y, ax - e.x), d = Math.hypot(ax - e.x, ay - e.y);
      const parpadeo = f - en < 8 ? (f - en) % 3 === 0 ? 0.2 : 1 : 1;
      const temblor = Math.sin(f / 7) * 0.03;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...lienzo, mixBlendMode: 'screen'}}>
          <g transform={`translate(${e.x} ${e.y}) rotate(${(an + temblor) * 180 / Math.PI})`} opacity={parpadeo}>
            <path d={`M 40 -22 L ${d} ${-d * 0.32} L ${d} ${d * 0.32} L 40 22 Z`} fill="#FFF3B0" opacity={0.55} />
            <ellipse cx={d} cy={0} rx={30} ry={d * 0.32} fill="#FFF8D0" opacity={0.5} />
            <g transform={`scale(${esc})`}>
              <rect x={-90} y={-22} width={110} height={44} rx={10} fill="#3E7BD8" />
              <path d="M 20 -22 L 50 -34 L 50 34 L 20 22 Z" fill="#9AA2AA" />
            </g>
          </g>
        </svg>
      );
    }
    case 'muneco_nieve': {
      const esc = (e.esc ?? 1) * muelle(f, en), x = e.x, y = e.y ?? c.suelo;
      const tc = e.cae ? f - c.R(e.cae) : -1;
      const a = tc >= 0 ? interpolate(tc, [0, 18], [0, 1], cl) : 0;
      const cab = {x: a * 240, y: -380 + (Math.sin(a * Math.PI) * -80) + a * 330, r: a * 400};
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y}) scale(${esc})`}>
            <circle cx={0} cy={-110} r={120} fill="#F7FAFF" stroke={TINTA} strokeWidth={7} />
            <circle cx={0} cy={-270} r={85} fill="#F7FAFF" stroke={TINTA} strokeWidth={7} />
            {[-300, -260, -220].map((yy) => <circle key={yy} cx={0} cy={yy + 10} r={9} fill={TINTA} />)}
            <path d="M -70 -265 L -170 -330 M 70 -265 L 170 -320" stroke="#7A4E2A" strokeWidth={10} strokeLinecap="round" />
            <path d="M -60 -335 Q 0 -315 60 -335 L 62 -310 Q 0 -292 -62 -310 Z" fill="#D2463A" stroke={TINTA} strokeWidth={5} />
            <path d="M 30 -318 L 44 -240 L 70 -244 L 52 -318 Z" fill="#D2463A" stroke={TINTA} strokeWidth={5} />
            <g transform={`translate(${cab.x} ${cab.y}) rotate(${cab.r})`}>
              <circle r={62} fill="#F7FAFF" stroke={TINTA} strokeWidth={7} />
              <circle cx={-20} cy={-10} r={8} fill={TINTA} /><circle cx={20} cy={-10} r={8} fill={TINTA} />
              <path d="M 0 2 L 60 14 L 0 18 Z" fill="#FF8A1F" stroke={TINTA} strokeWidth={4} />
              <rect x={-44} y={-110} width={88} height={60} fill="#2E2A33" stroke={TINTA} strokeWidth={5} />
              <rect x={-62} y={-56} width={124} height={12} fill="#2E2A33" stroke={TINTA} strokeWidth={5} />
            </g>
          </g>
        </svg>
      );
    }
    case 'atasco': {
      const n = e.n ?? 6, esc = e.esc ?? 0.7, y = e.y ?? c.suelo - 20, sem = e.semilla ?? 4, t = f - en;
      const colores = ['#E5484D', '#3E7BD8', '#FFD23F', '#2E9E5B', '#F7F7F2', '#FF8A3D'];
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {Array.from({length: n}, (_, k) => {
            const paso = Math.floor(Math.max(0, t - k * 4) / 34), dentro = (Math.max(0, t - k * 4) % 34) / 34;
            const avance = (paso + interpolate(dentro, [0, 0.25], [0, 1], cl)) * 18;
            const x = -120 + k * 330 * esc + avance;
            const bote = dentro < 0.25 ? Math.sin(dentro * Math.PI * 4) * 4 : 0;
            const pita = Math.floor((t + k * 13) / 20) % 4 === Math.floor(azar(k + sem) * 4) && t > 6;
            return (
              <g key={k} transform={`translate(${x} ${y - bote})`}>
                <g transform={`scale(${esc})`}><Coche color={colores[(k + sem) % colores.length]} /></g>
                {pita && <text x={0} y={-110 * esc - 20} textAnchor="middle" style={fuente} fontSize={46} fill="#FFE75A" stroke={TINTA} strokeWidth={5}
                  paintOrder="stroke" transform={`rotate(${-8 + k * 3} 0 ${-110 * esc})`}>¡PIII!</text>}
              </g>
            );
          })}
        </svg>
      );
    }
  }
};
