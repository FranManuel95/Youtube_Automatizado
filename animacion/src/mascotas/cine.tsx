// Piezas «cinematográficas» para episodios de viaje: decorados con profundidad (parallax), emús y bandadas,
// portal, camión, ametralladora de dibujo, onomatopeyas, partículas, bandas de cine y cartela.
// Todo es vectorial y determinista. `tm` es el «tiempo del mundo» en fotogramas (va más lento en la cámara lenta).
import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {TINTA, cl} from './piezas';

const fuente = {fontFamily: 'Inter'} as const;
// pseudoaleatorio estable a partir de un entero
export const azar = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export type TipoMundo = 'estudio' | 'outback' | 'presa' | 'camino' | 'milpa' | 'northend' | 'bosque' | 'rio' | 'pueblo' | 'estepa' | 'ciudad' | 'pantano' | 'valdivia';
export type Luz = 'dia' | 'atardecer' | 'amanecer' | 'noche';

const CIELO: Record<Luz, [string, string, string]> = {
  dia: ['#5FB4EA', '#A8DBF5', '#FCE7B2'],
  amanecer: ['#7FA8E0', '#F7B9A0', '#FFE1A8'],
  atardecer: ['#3A2A66', '#E5603A', '#FFC46B'],
  noche: ['#0B1030', '#1E2250', '#3B3070'],
};
const TONO: Record<Luz, {tierra: string; lejos: string; medio: string; trigo: string; velo: string; veloOp: number}> = {
  dia: {tierra: '#D9A066', lejos: '#C9774A', medio: '#8FA35A', trigo: '#E9C46A', velo: '#fff', veloOp: 0},
  amanecer: {tierra: '#D49A6A', lejos: '#B86E55', medio: '#86965A', trigo: '#E8B86A', velo: '#FFB38A', veloOp: 0.12},
  atardecer: {tierra: '#B9704A', lejos: '#7A3B46', medio: '#6F6A45', trigo: '#D9924A', velo: '#FF7A3C', veloOp: 0.22},
  noche: {tierra: '#4A3E5E', lejos: '#2C2548', medio: '#3A4150', trigo: '#6E6A6A', velo: '#1C1A44', veloOp: 0.45},
};
// milpa (campo de maíz de montaña): sierras azuladas, pinos, maíz verde y tierra oscura
const TONO_MILPA: typeof TONO = {
  dia: {tierra: '#8A6142', lejos: '#5B7FA6', medio: '#4E7A3E', trigo: '#8DB04A', velo: '#fff', veloOp: 0},
  amanecer: {tierra: '#86603F', lejos: '#7E86B0', medio: '#557046', trigo: '#9AAE52', velo: '#FFB38A', veloOp: 0.12},
  atardecer: {tierra: '#6E4A34', lejos: '#5A3A5E', medio: '#4A5238', trigo: '#8A8A40', velo: '#FF7A3C', veloOp: 0.22},
  noche: TONO.noche,
};

// colinas que se repiten en horizontal (periodo P): suma de senos con fase desplazada por el scroll
const perfil = (base: number, amp: number, P: number, off: number, semilla: number, puntos = 48) => {
  const pts: string[] = [];
  for (let k = 0; k <= puntos; k++) {
    const x = -600 + (k / puntos) * 2280;
    const u = ((x + off) / P) * Math.PI * 2;
    const y = base - amp * (0.55 * Math.sin(u + semilla) + 0.3 * Math.sin(2.3 * u + semilla * 2) + 0.15 * Math.sin(5.1 * u + semilla));
    pts.push(`${k ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `${pts.join(' ')} L 1680 2400 L -600 2400 Z`;
};

// Decorado con 4 capas a distinta profundidad. `scroll` = desplazamiento del suelo (travelling); `cx` = centro de cámara
// (las capas lejanas compensan el movimiento de cámara para que se muevan menos).
export const Decorado: React.FC<{tipo: TipoMundo; luz: Luz; scroll: number; cx: number; f: number; suelo: number}> = (
  {tipo, luz, scroll, cx, f, suelo}) => {
  if (tipo === 'northend') return <CalleNorthEnd luz={luz} scroll={scroll} cx={cx} f={f} suelo={suelo} />;
  const [c0, c1, c2] = CIELO[luz];
  const milpa = tipo === 'milpa';
  const T = (milpa ? TONO_MILPA : TONO)[luz];
  const hor = suelo - 430; // horizonte
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k; // desplazamiento de una capa de profundidad k
  const mod = (v: number, P: number) => ((v % P) + P) % P;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 45%, ${c2} 70%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {/* sol o luna (casi fijos) */}
        <g transform={`translate(${capa(0.03)} 0)`}>
          {luz === 'noche' ? (
            <g><circle cx={820} cy={300} r={80} fill="#FFF3B0" /><circle cx={855} cy={275} r={78} fill={c0} /></g>
          ) : (
            <g>
              <circle cx={luz === 'atardecer' ? 300 : 800} cy={luz === 'atardecer' ? hor - 120 : 330} r={150} fill="#FFF3C4" opacity={0.35} />
              <circle cx={luz === 'atardecer' ? 300 : 800} cy={luz === 'atardecer' ? hor - 120 : 330} r={95} fill={luz === 'atardecer' ? '#FFB347' : '#FFF6D0'} />
            </g>
          )}
          {luz === 'noche' && Array.from({length: 30}, (_, k) => (
            <circle key={k} cx={azar(k) * 1080} cy={azar(k + 50) * (hor - 200)} r={2 + azar(k + 9) * 3} fill="#fff"
              opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 9 + k))} />
          ))}
        </g>
        {/* nubes */}
        {luz !== 'noche' && [0, 1, 2].map((k) => {
          const x = mod(azar(k) * 1600 + f * (0.4 + k * 0.15) - capa(0.08) * -1, 1700) - 300;
          return (
            <g key={k} transform={`translate(${x} ${180 + k * 130})`} opacity={0.75}>
              <ellipse cx={0} cy={0} rx={120} ry={34} fill="#fff" /><ellipse cx={-50} cy={-20} rx={60} ry={34} fill="#fff" />
              <ellipse cx={45} cy={-26} rx={70} ry={40} fill="#fff" />
            </g>
          );
        })}
        {/* lejos: mesetas rojas */}
        <path d={perfil(hor + 10, 90, 900, -capa(0.12), 1.3)} fill={T.lejos} />
        <path d={perfil(hor + 40, 40, 520, -capa(0.2), 4.1)} fill={T.lejos} opacity={0.75} />
        {/* medio: matorral y postes de valla */}
        <path d={perfil(hor + 90, 26, 380, -capa(0.4), 2.2)} fill={T.medio} />
        {!milpa && Array.from({length: 12}, (_, k) => {
          const x = mod(k * 180 + capa(0.4), 2160) - 540;
          return <rect key={k} x={x} y={hor + 70} width={10} height={60} fill="#5A4632" opacity={0.8} />;
        })}
        {milpa && Array.from({length: 16}, (_, k) => {
          const x = mod(k * 137 + capa(0.4), 2192) - 556;
          const h = 70 + azar(k + 21) * 70, y = hor + 95 + azar(k + 5) * 20;
          return (
            <g key={k}>
              <rect x={x - 5} y={y - 14} width={10} height={18} fill="#4A3222" />
              <path d={`M ${x} ${y - h} L ${x + h * 0.32} ${y - 10} L ${x - h * 0.32} ${y - 10} Z`} fill="#2F5A3A" />
              <path d={`M ${x} ${y - h} L ${x + h * 0.32} ${y - 10} L ${x} ${y - 10} Z`} fill="#24482E" />
            </g>);
        })}
        {tipo === 'presa' && (
          <g transform={`translate(${capa(0.45)} 0)`}>
            <ellipse cx={640} cy={hor + 150} rx={420} ry={60} fill="#6E5A3E" />
            <ellipse cx={640} cy={hor + 142} rx={390} ry={46} fill={luz === 'atardecer' ? '#E9925A' : '#5DB3D9'} />
            <ellipse cx={560} cy={hor + 132} rx={160} ry={10} fill="#fff" opacity={0.4} />
          </g>
        )}
        {/* trigo (o maíz en la milpa) */}
        <path d={perfil(hor + 170, 14, 260, -capa(0.65), 0.7)} fill={T.trigo} />
        {milpa && Array.from({length: 30}, (_, k) => {
          const x = mod(k * 72 + capa(0.65), 2160) - 540;
          const sway = 5 * Math.sin(f / 13 + k), base = hor + 236, alto = 120 + azar(k + 40) * 40;
          return (
            <g key={k}>
              <path d={`M ${x} ${base} Q ${x + sway * 0.5} ${base - alto / 2} ${x + sway} ${base - alto}`} stroke="#5E7E34" strokeWidth={7} fill="none" />
              <path d={`M ${x} ${base - alto * 0.35} Q ${x + 34} ${base - alto * 0.5} ${x + 52 + sway} ${base - alto * 0.3}`} stroke="#6E9A3C" strokeWidth={6} fill="none" />
              <path d={`M ${x} ${base - alto * 0.55} Q ${x - 34} ${base - alto * 0.72} ${x - 50 + sway} ${base - alto * 0.5}`} stroke="#6E9A3C" strokeWidth={6} fill="none" />
              <ellipse cx={x + 8 + sway * 0.6} cy={base - alto * 0.62} rx={8} ry={18} fill="#F2C94C" stroke="#7A8A3A" strokeWidth={3} />
              <path d={`M ${x + sway} ${base - alto} l -10 -18 M ${x + sway} ${base - alto} l 10 -16`} stroke="#C9A24A" strokeWidth={4} />
            </g>);
        })}
        {!milpa && Array.from({length: 40}, (_, k) => {
          const x = mod(k * 54 + capa(0.65), 2160) - 540;
          const sway = 6 * Math.sin(f / 11 + k);
          return <path key={k} d={`M ${x} ${hor + 230} Q ${x + sway} ${hor + 200} ${x + sway * 1.6} ${hor + 168}`} stroke="#B8893A" strokeWidth={5} fill="none" />;
        })}
        {/* suelo cercano (o camino) */}
        <path d={perfil(hor + 250, 8, 700, -capa(0.9), 3.3)} fill={T.tierra} />
        {milpa && [0, 1, 2, 3].map((k) => (
          <path key={k} d={`M -600 ${hor + 300 + k * 70} L 1680 ${hor + 300 + k * 70}`} stroke="#5E4028" strokeWidth={6} opacity={0.35} />
        ))}
        {tipo === 'camino' && (
          <g>
            <rect x={-600} y={suelo + 60} width={2280} height={160} fill="#C08A55" />
            {Array.from({length: 14}, (_, k) => {
              const x = mod(k * 170 + capa(1), 2380) - 650;
              return <rect key={k} x={x} y={suelo + 130} width={90} height={12} rx={6} fill="#9A6A3E" />;
            })}
          </g>
        )}
        {Array.from({length: 22}, (_, k) => {
          const x = mod(k * 103 + capa(1), 2266) - 600;
          const y = hor + 300 + azar(k) * 260;
          return k % 3 ? <ellipse key={k} cx={x} cy={y} rx={10 + azar(k + 3) * 14} ry={6} fill="#8A5A36" opacity={0.6} />
            : <path key={k} d={`M ${x - 18} ${y} Q ${x - 10} ${y - 30} ${x} ${y} Q ${x + 8} ${y - 34} ${x + 18} ${y}`} stroke="#7A8A3A" strokeWidth={5} fill="none" />;
        })}
      </svg>
      <AbsoluteFill style={{background: T.velo, opacity: T.veloOp, mixBlendMode: 'multiply'}} />
    </AbsoluteFill>
  );
};

// --- Emú (vista lateral, mira a la derecha; pies en el origen) ---
export const Emu: React.FC<{x: number; y: number; esc?: number; tm: number; corre?: boolean; espejo?: boolean; jefe?: boolean;
  mira?: 'frente' | 'camara'; fase?: number; picotea?: boolean; soloCabeza?: boolean}> = (
  {x, y, esc = 1, tm, corre = false, espejo = false, jefe = false, mira = 'frente', fase = 0, picotea = true, soloCabeza = false}) => {
  const p = tm * 0.42 + fase; // ciclo de carrera
  const bob = corre ? -Math.abs(Math.sin(p)) * 18 : 2 * Math.sin(tm / 14 + fase);
  const incl = corre ? 10 : 0;
  const pico = !corre && picotea && mira === 'frente' ? Math.max(0, Math.sin(tm / 22 + fase * 3)) ** 6 : 0; // baja la cabeza a picotear
  const cuello: [number, number] = corre ? [125 + 14 * Math.sin(2 * p), -360] : [118 + 60 * pico, -385 + 230 * pico];
  const cuerpoC = jefe ? '#2C2422' : '#6E5D4C', cuerpoS = jefe ? '#1A1414' : '#57483A';
  const piel = '#5D7FA8';
  const pierna = (k: number) => {
    const q = p + k * Math.PI;
    const pie: [number, number] = corre ? [60 * Math.sin(q), -Math.max(0, Math.cos(q)) * 70] : [k ? 26 : -22, 0];
    // la cadera va con el cuerpo (bote + inclinación); el pie se queda en el suelo (y = 0) mientras apoya
    const hx = k ? 8 : -12, a = (incl * Math.PI) / 180;
    const cad: [number, number] = [hx * Math.cos(a) - 35 * Math.sin(a), -200 + hx * Math.sin(a) + 35 * Math.cos(a) + bob];
    const rod: [number, number] = [(cad[0] + pie[0]) / 2 - 34, (cad[1] + pie[1]) / 2 + 6];
    const d = `M ${cad[0]} ${cad[1]} L ${rod[0]} ${rod[1]} L ${pie[0]} ${pie[1]}`;
    return (
      <g key={k}>
        <path d={d} stroke={TINTA} strokeWidth={20} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={d} stroke="#9C8E78" strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {[-25, 0, 25].map((a) => (
          <line key={a} x1={pie[0]} y1={pie[1]} x2={pie[0] + 30 * Math.cos((a * Math.PI) / 180)} y2={pie[1] + 6 * Math.sin((a * Math.PI) / 180)}
            stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
        ))}
      </g>
    );
  };
  // cuerpo peludo: elipse con borde en zigzag (más desgreñado por abajo)
  const plumas = Array.from({length: 40}, (_, k) => {
    const a = (k / 40) * Math.PI * 2;
    const abajo = Math.sin(a) > 0;
    const r = 1 + (k % 2 ? (abajo ? 0.16 : 0.05) : 0) + 0.03 * Math.sin(tm / 5 + k);
    return `${k ? 'L' : 'M'} ${(-10 + 118 * r * Math.cos(a)).toFixed(1)} ${(-225 + 86 * r * Math.sin(a)).toFixed(1)}`;
  }).join(' ') + ' Z';
  const cab = cuello;
  const ojo = mira === 'camara';
  return (
    <g transform={`translate(${x} ${y}) scale(${(espejo ? -1 : 1) * esc * (jefe ? 1.2 : 1)} ${esc * (jefe ? 1.2 : 1)})`}>
      {!soloCabeza && <ellipse cx={0} cy={4} rx={110} ry={16} fill="#000" opacity={0.15} />}
      {!soloCabeza && [1, 0].map(pierna)}
      <g transform={`translate(0 ${bob}) rotate(${incl} 0 -200)`}>
        {!soloCabeza && <path d={plumas} fill={cuerpoC} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />}
        {!soloCabeza && <path d="M -90 -250 Q -20 -290 60 -255" stroke={cuerpoS} strokeWidth={14} fill="none" strokeLinecap="round" />}
        {/* cuello */}
        <path d={`M 70 -250 Q ${cab[0] - 70} ${(cab[1] - 250) / 2 - 40} ${cab[0]} ${cab[1]}`} stroke={TINTA} strokeWidth={36} fill="none" strokeLinecap="round" />
        <path d={`M 70 -250 Q ${cab[0] - 70} ${(cab[1] - 250) / 2 - 40} ${cab[0]} ${cab[1]}`} stroke={piel} strokeWidth={22} fill="none" strokeLinecap="round" />
        {/* cabeza */}
        <g transform={`translate(${cab[0]} ${cab[1]})`}>
          <ellipse cx={0} cy={0} rx={38} ry={33} fill="#4D5E7A" stroke={TINTA} strokeWidth={7} />
          {jefe && <path d="M -20 -30 Q -10 -60 0 -34 Q 10 -64 18 -30" stroke={TINTA} strokeWidth={6} fill="#2C2422" />}
          {ojo ? (
            <>
              {[-15, 15].map((ox) => (
                <g key={ox}><circle cx={ox} cy={-6} r={14} fill="#fff" stroke={TINTA} strokeWidth={4} /><circle cx={ox} cy={-4} r={7} fill={TINTA} /></g>
              ))}
              <path d="M -10 10 L 0 30 L 10 10 Z" fill="#E7C38A" stroke={TINTA} strokeWidth={4} strokeLinejoin="round" />
              {jefe && <path d="M -32 -26 L -4 -16 M 32 -26 L 4 -16" stroke={TINTA} strokeWidth={6} strokeLinecap="round" />}
            </>
          ) : (
            <>
              <circle cx={12} cy={-8} r={14} fill="#fff" stroke={TINTA} strokeWidth={4} />
              <circle cx={16} cy={-7} r={7} fill={TINTA} />
              {jefe && <path d="M -6 -28 L 26 -18" stroke={TINTA} strokeWidth={6} strokeLinecap="round" />}
              <path d="M 30 -4 L 68 4 L 30 12 Z" fill="#E7C38A" stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
            </>
          )}
        </g>
      </g>
    </g>
  );
};

// Bandada: n emús en profundidad que cruzan de `deX` a `aX` en el intervalo; si `dispersa`, se abren en abanico.
export type DatosBandada = {n: number; deX: number; aX: number; y: number; prof?: [number, number]; semilla?: number; dur: number;
  dispersa?: number; quietos?: boolean};
export const Bandada: React.FC<{b: DatosBandada; tm: number; tmEn: number; tmDispersa?: number; filtro?: 'lejos' | 'cerca'}> = (
  {b, tm, tmEn, tmDispersa, filtro}) => {
  const [p0, p1] = b.prof ?? [0.35, 1];
  const s = b.semilla ?? 1;
  const emus = Array.from({length: b.n}, (_, i) => {
    const d = p0 + (p1 - p0) * azar(i * 3 + s); // profundidad (0 lejos, 1 cerca)
    const avance = interpolate(tm - tmEn - azar(i + s * 7) * 10, [0, b.dur], [0, 1], cl);
    let x = b.deX + (b.aX - b.deX) * avance + (azar(i * 5 + s) - 0.5) * 500;
    let yy = b.y - (1 - d) * 300;
    let espejo = b.aX < b.deX;
    if (tmDispersa !== undefined && tm > tmDispersa) {
      const t = tm - tmDispersa;
      const dir = azar(i * 11 + s) > 0.5 ? 1 : -1;
      x += dir * t * (14 + azar(i + 2) * 10);
      yy -= Math.abs(Math.sin(t * 0.3 + i)) * 30;
      espejo = dir < 0;
    }
    return {i, d, x, yy, espejo};
  }).filter((e) => !filtro || (filtro === 'cerca' ? e.d > 0.85 : e.d <= 0.85)).sort((a, b2) => a.d - b2.d);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {emus.map((e) => (
        <Emu key={e.i} x={e.x} y={e.yy} esc={0.35 + 0.6 * e.d} tm={tm} fase={e.i * 1.7}
          corre={!b.quietos || (tmDispersa !== undefined && tm > tmDispersa)} espejo={e.espejo} />
      ))}
    </svg>
  );
};

// --- Portal (remolino) ---
export const Portal: React.FC<{x: number; y: number; r: number; f: number; en: number; fin: number; id: string}> = ({x, y, r, f, en, fin, id}) => {
  const abre = spring({frame: f - en, fps: 30, config: {damping: 12, stiffness: 120}});
  const cierra = interpolate(f, [fin - 10, fin], [1, 0], cl);
  const R = r * abre * cierra;
  if (R < 1) return null;
  const giro = (f - en) * 9;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        <radialGradient id={`pg-${id}`}>
          <stop offset="0%" stopColor="#FFFFFF" /><stop offset="25%" stopColor="#B98CFF" /><stop offset="70%" stopColor="#3A1F7A" />
          <stop offset="100%" stopColor="#3A1F7A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={R * 1.5} fill={`url(#pg-${id})`} opacity={0.55} />
      <circle cx={x} cy={y} r={R} fill="#2B1A5A" stroke={TINTA} strokeWidth={12} />
      <g transform={`translate(${x} ${y}) rotate(${giro})`}>
        {Array.from({length: 6}, (_, k) => (
          <path key={k} transform={`rotate(${k * 60})`} d={`M 0 0 Q ${R * 0.6} ${-R * 0.2} ${R * 0.92} ${R * 0.35}`}
            stroke={['#7CF5C8', '#FFD23F', '#FF5FA2'][k % 3]} strokeWidth={R * 0.09} fill="none" strokeLinecap="round" />
        ))}
        <circle r={R * 0.18} fill="#fff" />
      </g>
      {Array.from({length: 10}, (_, k) => {
        const a = k * 0.63 + (f - en) * 0.12, rr = R * (1.15 + 0.25 * Math.sin(f / 4 + k));
        return <circle key={k} cx={x + rr * Math.cos(a)} cy={y + rr * Math.sin(a)} r={8} fill="#FFF3B0" />;
      })}
    </svg>
  );
};

// --- Camión de 1930 (mira a la derecha; suelo en y). Los botes se devuelven con `botesCamion` para mover a la carga. ---
export const botesCamion = (tm: number) => -Math.abs(Math.sin(tm * 0.5)) * 6
  - [13, 29, 41, 58, 77, 90, 104, 121].reduce((s, b) => {
    const a = (tm % 130) - b;
    return a < 0 ? s : s + 34 * Math.exp(-a / 4) * Math.abs(Math.cos(a * 0.6));
  }, 0);
export const Camion: React.FC<{x: number; y: number; tm: number; esc?: number}> = ({x, y, tm, esc = 1}) => {
  const bote = botesCamion(tm);
  const rueda = (cx: number) => (
    <g transform={`translate(${cx} -78)`}>
      <circle r={78} fill="#2A2A2A" stroke={TINTA} strokeWidth={8} />
      <circle r={40} fill="#C9C2B0" stroke={TINTA} strokeWidth={6} />
      <g transform={`rotate(${tm * 22})`}>{[0, 60, 120].map((a) => <rect key={a} x={-4} y={-38} width={8} height={76} fill="#7A7060" transform={`rotate(${a})`} />)}</g>
      <circle r={10} fill={TINTA} />
    </g>
  );
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <g transform={`translate(${x} ${y}) scale(${esc})`}>
        <ellipse cx={0} cy={4} rx={460} ry={22} fill="#000" opacity={0.2} />
        {rueda(-260)}{rueda(270)}
        <g transform={`translate(0 ${bote})`}>
          {/* caja */}
          <rect x={-420} y={-270} width={560} height={140} rx={10} fill="#6E8B4E" stroke={TINTA} strokeWidth={10} />
          {[-360, -260, -160, -60, 40].map((px) => <line key={px} x1={px} y1={-262} x2={px} y2={-138} stroke="#56703C" strokeWidth={6} />)}
          <rect x={-430} y={-282} width={580} height={22} rx={8} fill="#56703C" stroke={TINTA} strokeWidth={8} />
          {/* cabina */}
          <path d="M 140 -130 L 150 -350 Q 152 -362 166 -362 L 300 -362 Q 318 -362 324 -344 L 350 -240 L 440 -226 Q 460 -222 460 -200 L 460 -130 Z"
            fill="#5F7A43" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
          <path d="M 182 -330 L 290 -330 L 312 -250 L 182 -250 Z" fill="#BFE6F5" stroke={TINTA} strokeWidth={7} />
          <circle cx={452} cy={-205} r={18} fill="#FFE58A" stroke={TINTA} strokeWidth={6} />
          {[-370, 160].map((fx) => <path key={fx} d={`M ${fx} -120 Q ${fx + 110} -230 ${fx + 220} -120`} fill="none" stroke={TINTA} strokeWidth={14} />)}
          {/* humo del tubo de escape */}
          {Array.from({length: 5}, (_, k) => {
            const a = (tm * 1.2 + k * 9) % 45;
            return <circle key={k} cx={-440 - a * 6} cy={-120 - a * 2} r={14 + a * 0.9} fill="#8C8C8C" opacity={0.5 * (1 - a / 45)} />;
          })}
        </g>
      </g>
    </svg>
  );
};

// --- Ametralladora de dibujo (sin realismo): dispara entre `dispara` y `atasca`; luego humo y cañón caído ---
export const Ametralladora: React.FC<{x: number; y: number; esc?: number; f: number; dispara?: number; atasca?: number; espejo?: boolean}> = (
  {x, y, esc = 1, f, dispara, atasca, espejo = false}) => {
  const fuego = dispara !== undefined && f >= dispara && (atasca === undefined || f < atasca);
  const atascada = atasca !== undefined && f >= atasca;
  const a = atascada ? f - atasca! : 0;
  const caida = atascada ? 14 * (1 - Math.exp(-a / 4)) + 6 * Math.exp(-a / 6) * Math.sin(a * 0.9) : 0;
  const retro = fuego ? 6 * Math.sin(f * 2.4) : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <g transform={`translate(${x} ${y}) scale(${(espejo ? -1 : 1) * esc} ${esc})`}>
        <line x1={150} y1={-112} x2={100} y2={0} stroke={TINTA} strokeWidth={10} strokeLinecap="round" />
        <line x1={150} y1={-112} x2={200} y2={0} stroke={TINTA} strokeWidth={10} strokeLinecap="round" />
        <g transform={`translate(${-retro} 0) rotate(${caida} 0 -120)`}>
          <path d="M -40 -110 L -175 -80 L -175 -50 L -40 -92 Z" fill="#8B5A2B" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-45} y={-140} width={250} height={44} rx={18} fill="#4A4A40" stroke={TINTA} strokeWidth={8} />
          {[0, 30, 60, 90, 120, 150, 180].map((px) => <line key={px} x1={px - 20} y1={-136} x2={px - 20} y2={-100} stroke="#33332C" strokeWidth={5} />)}
          <path d="M 205 -132 L 245 -126 L 245 -110 L 205 -104 Z" fill="#33332C" stroke={TINTA} strokeWidth={6} />
          <ellipse cx={40} cy={-152} rx={80} ry={16} fill="#3C3C34" stroke={TINTA} strokeWidth={7} />
          <ellipse cx={40} cy={-158} rx={30} ry={6} fill="#5A5A50" />
          {fuego && (
            <g transform={`translate(262 -118) rotate(${(f * 37) % 360}) scale(${0.8 + 0.4 * (f % 2)})`}>
              <path d="M 0 -40 L 10 -10 L 40 0 L 10 10 L 0 40 L -10 10 L -40 0 L -10 -10 Z" fill="#FFD23F" stroke="#FF7A1F" strokeWidth={6} />
            </g>
          )}
        </g>
        {atascada && Array.from({length: 6}, (_, k) => {
          const t = a - k * 4;
          if (t < 0) return null;
          return <circle key={k} cx={250 + t * 1.5 + k * 6} cy={-130 - t * 4} r={18 + t * 1.2} fill="#9A9A9A" opacity={Math.max(0, 0.7 - t / 50)} />;
        })}
      </g>
    </svg>
  );
};

// --- Onomatopeya de cómic con estallido detrás ---
export const Onomatopeya: React.FC<{t: string; x: number; y: number; f: number; en: number; size?: number; color?: string; rot?: number}> = (
  {t, x, y, f, en, size = 120, color = '#FFD23F', rot = -8}) => {
  const a = f - en;
  const s = interpolate(a, [0, 4, 8], [0.2, 1.25, 1], cl);
  const temb = 4 * Math.exp(-a / 6) * Math.sin(a * 2.5);
  const R = size * (t.length * 0.32 + 0.9);
  const estrella = Array.from({length: 28}, (_, k) => {
    const ang = (k / 28) * Math.PI * 2, r = k % 2 ? R * 0.62 : R;
    return `${k ? 'L' : 'M'} ${(r * Math.cos(ang)).toFixed(1)} ${(r * 0.62 * Math.sin(ang)).toFixed(1)}`;
  }).join(' ') + ' Z';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, transform: `translate(${temb}px, 0) rotate(${rot}deg) scale(${s})`}}>
      <svg width={R * 2.2} height={R * 1.5} viewBox={`${-R * 1.1} ${-R * 0.75} ${R * 2.2} ${R * 1.5}`} style={{position: 'absolute', left: -R * 1.1, top: -R * 0.75}}>
        <path d={estrella} fill="#fff" stroke={TINTA} strokeWidth={10} strokeLinejoin="round" />
      </svg>
      <div style={{...fuente, position: 'absolute', left: 0, top: 0, transform: 'translate(-50%, -50%)', fontWeight: 900, fontSize: size, color,
        WebkitTextStroke: `${size * 0.1}px ${TINTA}`, paintOrder: 'stroke', whiteSpace: 'nowrap', letterSpacing: -2, fontStyle: 'italic'}}>{t}</div>
    </div>
  );
};

// --- Partículas: polvo, plumas, confeti o ceniza ---
export const Particulas: React.FC<{clase: 'polvo' | 'plumas' | 'confeti' | 'ceniza' | 'melaza'; x: number; y: number; ancho?: number; tm: number; tmEn: number; n?: number}> = (
  {clase, x, y, ancho = 600, tm, tmEn, n = 24}) => {
  const a = tm - tmEn;
  const colores = ['#FFD23F', '#FF5FA2', '#2EC4F1', '#7CF5C8', '#FF8A1F'];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {Array.from({length: n}, (_, k) => {
        const nace = azar(k * 7) * 30;
        const t = a - nace;
        if (t < 0) return null;
        const px = x + (azar(k) - 0.5) * ancho;
        if (clase === 'polvo') {
          const vida = (t % 40) / 40;
          return <circle key={k} cx={px - vida * 120} cy={y - vida * 90} r={20 + vida * 60} fill="#C9A47A" opacity={0.55 * (1 - vida)} />;
        }
        if (clase === 'melaza') { // gotas gordas de melaza que caen hasta y y se quedan como charco
          const cae = Math.min(1, t / 14), py = -80 + (y + 80) * cae * cae;
          if (cae < 1) return <ellipse key={k} cx={px} cy={py} rx={16 + azar(k + 4) * 10} ry={24 + azar(k + 4) * 12} fill="#4A2512" stroke={TINTA} strokeWidth={5} />;
          const sp = Math.min(1, (t - 14) / 5);
          return (
            <g key={k}>
              <ellipse cx={px} cy={y} rx={(30 + azar(k + 4) * 30) * (0.4 + 0.6 * sp)} ry={10 + 6 * sp} fill="#4A2512" stroke={TINTA} strokeWidth={4} />
              <ellipse cx={px - 8} cy={y - 3} rx={10} ry={3} fill="#C9844A" opacity={0.7} />
            </g>);
        }
        if (clase === 'ceniza') {
          const py = -40 + ((t * (1.4 + azar(k + 8)) + azar(k + 2) * 1900) % 1960);
          return <circle key={k} cx={px + Math.sin(t / 15 + k) * 30 - t * 0.6} cy={py} r={4 + azar(k + 6) * 7}
            fill={k % 4 ? '#6B6560' : '#9A948C'} opacity={Math.min(1, t / 15) * 0.85} />;
        }
        const cae = clase === 'plumas' ? 2.2 : 6;
        const py = y - 200 * azar(k + 3) + t * cae;
        if (py > 1900) return null;
        const vaiven = Math.sin(t / 7 + k) * (clase === 'plumas' ? 40 : 15);
        return clase === 'plumas' ? (
          <path key={k} transform={`translate(${px + vaiven} ${py}) rotate(${Math.sin(t / 9 + k) * 50})`}
            d="M 0 -26 Q 14 -6 0 26 Q -14 -6 0 -26 Z" fill="#7A6652" stroke={TINTA} strokeWidth={3} />
        ) : (
          <rect key={k} x={px + vaiven} y={py} width={16} height={26} rx={3} fill={colores[k % 5]}
            transform={`rotate(${t * 9 + k * 40} ${px + vaiven + 8} ${py + 13})`} />
        );
      })}
    </svg>
  );
};

// --- Bandas de cine (panorámico) ---
export const Bandas: React.FC<{t: number}> = ({t}) => (t <= 0 ? null : (
  <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 190 * t, background: '#000'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 190 * t, background: '#000'}} />
  </>
));

// --- Cartela de película con máquina de escribir ---
export const Cartela: React.FC<{t: string; sub?: string; f: number; en: number; y?: number}> = ({t, sub, f, en, y = 300}) => {
  const a = f - en;
  const n = Math.floor(a / 1.5);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center',
      opacity: interpolate(a, [0, 4], [0, 1], cl)}}>
      <div style={{...fuente, fontWeight: 900, fontSize: 54, letterSpacing: 4, color: '#fff', background: '#000000AA', padding: '14px 26px',
        borderTop: '4px solid #FFD23F', borderBottom: '4px solid #FFD23F', whiteSpace: 'nowrap'}}>
        {t.slice(0, n)}<span style={{opacity: n < t.length && a % 10 < 5 ? 1 : 0}}>▌</span>
      </div>
      {sub && <div style={{...fuente, fontWeight: 800, fontSize: 40, color: '#FFD23F', marginTop: 12, letterSpacing: 4,
        background: '#000000AA', padding: '6px 20px',
        opacity: interpolate(a, [t.length * 1.5, t.length * 1.5 + 6], [0, 1], cl)}}>{sub}</div>}
    </div>
  );
};

// --- Cierre «síguenos» (sin voz): pregunta adaptada al vídeo + botón rojo con campana. Entra con muelle y se funde en los
// últimos 8 fotogramas para que la vuelta al fotograma 0 (bucle) no tenga salto. *texto* = resaltado en amarillo ---
const Campana: React.FC<{a: number}> = ({a}) => (
  <svg width={54} height={54} viewBox="-30 -32 60 64" style={{marginLeft: 14, overflow: 'visible'}}>
    <g transform={`rotate(${Math.sin(a / 2.2) * 18 * Math.max(0, 1 - ((a % 45) / 22))} 0 -26)`}>
      <path d="M-20,12 Q-20,-22 0,-24 Q20,-22 20,12 L26,18 L-26,18 Z" fill="#FFFFFF" stroke="#7A0F1C" strokeWidth={3} strokeLinejoin="round" />
      <circle cx={0} cy={24} r={6} fill="#FFFFFF" stroke="#7A0F1C" strokeWidth={3} />
      <circle cx={0} cy={-27} r={4} fill="#FFFFFF" />
    </g>
  </svg>
);
export const Siguenos: React.FC<{t: string; boton?: string; f: number; en: number; fin: number; y?: number}> = (
  {t, boton = 'SÍGUENOS', f, en, fin, y = 300}) => {
  const a = f - en;
  const entra = spring({frame: a, fps: 30, config: {damping: 11, stiffness: 160}});
  const entraBoton = spring({frame: a - 7, fps: 30, config: {damping: 9, stiffness: 180}});
  const sale = interpolate(f, [fin - 8, fin], [1, 0], cl);
  const late = 1 + 0.045 * Math.max(0, Math.sin((a - 14) / 4.2)) * (a > 14 ? 1 : 0);
  const trozos = t.split('*');
  // el texto cambia con cada vídeo: la letra se ajusta para que la pregunta quepa en ~900 px (márgenes seguros a los lados)
  const tam = Math.min(52, Math.floor(1500 / Math.max(1, t.replace(/\*/g, '').length)));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: sale}}>
      <div style={{...fuente, fontWeight: 900, fontSize: tam, color: '#fff', background: '#000000B3', padding: '14px 30px', borderRadius: 22,
        whiteSpace: 'nowrap', transform: `scale(${0.6 + 0.4 * entra})`, opacity: Math.min(1, entra * 1.6), letterSpacing: 0.5}}>
        {trozos.map((x, i) => <span key={i} style={{color: i % 2 ? '#FFD23F' : '#FFFFFF'}}>{x}</span>)}
      </div>
      <div style={{...fuente, fontWeight: 900, fontSize: 62, color: '#fff', background: '#E8213A', marginTop: 18, padding: '12px 40px 12px 46px',
        borderRadius: 999, border: `6px solid ${TINTA}`, boxShadow: '0 10px 0 #7A0F1C', display: 'flex', alignItems: 'center', letterSpacing: 2,
        transform: `scale(${(0.4 + 0.6 * entraBoton) * late})`, opacity: Math.min(1, entraBoton * 2)}}>
        {boton}<Campana a={a} />
      </div>
    </div>
  );
};

// destello blanco (transición del portal)
export const Destello: React.FC<{f: number; en: number}> = ({f, en}) => {
  const op = interpolate(f - en, [-4, 0, 6], [0, 1, 0], cl);
  return op > 0 ? <AbsoluteFill style={{background: '#fff', opacity: op}} /> : null;
};

// --- Volcán que nace y crece por fases (pies en el origen). fase continua: 0 grieta con humo · 1 montículo ·
// 2 cerro con bombas · 3 cono grande con columna de ceniza y coladas de lava ---
const lerpTramos = (v: number, xs: number[], ys: number[]) => interpolate(v, xs, ys, cl);
export const Volcan: React.FC<{x: number; y: number; esc?: number; fase: number; tm: number}> = ({x, y, esc = 1, fase, tm}) => {
  const h = lerpTramos(fase, [0, 1, 2, 3], [0, 70, 300, 600]);
  const w = 70 + h * 1.25, boca = 14 + h * 0.11;
  const humoOp = Math.min(1, 0.45 + fase * 0.3);
  const gris = fase < 2 ? '#B9B3AA' : '#6E6862';
  const lava = interpolate(fase, [2.5, 3], [0, 1], cl);
  const brillo = interpolate(fase, [1.4, 2], [0, 1], cl);
  const grieta = interpolate(fase, [0, 1.2], [1, 0], cl);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <g transform={`translate(${x} ${y}) scale(${esc})`}>
        {/* columna de humo/ceniza: bocanadas que suben y se ensanchan */}
        {Array.from({length: 14}, (_, k) => {
          const vida = ((tm + k * 9) % 120) / 120;
          const sube = vida * (260 + h * 1.6);
          const r = (26 + h * 0.12) * (0.6 + vida * 1.8);
          const dx = Math.sin(k * 1.7 + tm / 30) * 20 * vida + vida * 60;
          return <circle key={k} cx={dx} cy={-h - 10 - sube} r={r} fill={k % 3 ? gris : '#8E8880'} opacity={humoOp * (1 - vida) * 0.85} />;
        })}
        {/* grieta en el suelo del principio */}
        {grieta > 0 && (
          <g opacity={grieta}>
            <ellipse cx={0} cy={0} rx={190} ry={26} fill="#6E4A30" />
            <path d="M -170 0 L -110 -8 L -70 6 L -20 -6 L 30 8 L 80 -6 L 120 6 L 175 -2" stroke="#1E1410" strokeWidth={12} fill="none" strokeLinejoin="round" />
          </g>
        )}
        {/* cono */}
        {h > 2 && (
          <g>
            <path d={`M ${-w} 4 Q ${-w * 0.42} ${-h * 0.7} ${-boca} ${-h} L ${boca} ${-h} Q ${w * 0.42} ${-h * 0.7} ${w} 4 Z`}
              fill="#5A4B44" stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
            <path d={`M ${boca * 0.3} ${-h} Q ${w * 0.3} ${-h * 0.6} ${w * 0.75} 4 L ${w} 4 Q ${w * 0.42} ${-h * 0.7} ${boca} ${-h} Z`} fill="#3E332F" />
            {h > 120 && [0.35, 0.6, 0.82].map((q, k) => (
              <path key={k} d={`M ${-w * q * 0.9} ${-h * (1 - q) + 6} q ${w * 0.12} -6 ${w * 0.22} 4`} stroke="#7A6A60" strokeWidth={5} fill="none" />
            ))}
            {brillo > 0 && <ellipse cx={0} cy={-h} rx={boca * 1.4} ry={boca * 0.45} fill="#FF7A1F" opacity={brillo * (0.75 + 0.25 * Math.sin(tm / 4))} />}
          </g>
        )}
        {/* coladas de lava */}
        {lava > 0 && (
          <g opacity={lava}>
            {[[-1, 0.55], [1, 0.75]].map(([lado, largo], k) => (
              <g key={k}>
                <path d={`M ${lado * boca * 0.4} ${-h} Q ${lado * w * 0.3} ${-h * 0.55} ${lado * w * largo} 2`} stroke="#FF6A1F" strokeWidth={26} fill="none" strokeLinecap="round" />
                <path d={`M ${lado * boca * 0.4} ${-h} Q ${lado * w * 0.3} ${-h * 0.55} ${lado * w * largo} 2`} stroke="#FFD23F" strokeWidth={8} fill="none" strokeLinecap="round"
                  opacity={0.6 + 0.4 * Math.sin(tm / 5 + k)} />
              </g>
            ))}
          </g>
        )}
        {/* bombas volcánicas */}
        {fase >= 1.8 && Array.from({length: 7}, (_, k) => {
          const t = ((tm + k * 11) % 45) / 45;
          const vx = (azar(k + 70) - 0.5) * (300 + h * 0.6), vy = 260 + h * 0.5 + azar(k + 3) * 140;
          return <circle key={k} cx={vx * t} cy={-h - vy * t + vy * t * t} r={7 + azar(k) * 7} fill={k % 2 ? '#FF7A1F' : '#3A2A22'}
            stroke={TINTA} strokeWidth={3} opacity={1 - t * 0.4} />;
        })}
      </g>
    </svg>
  );
};

// --- Edificio de referencia (escala): pisos de 24 px, pies en el origen ---
export const Edificio: React.FC<{x: number; y: number; pisos?: number; esc?: number}> = ({x, y, pisos = 10, esc = 1}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <g transform={`translate(${x} ${y}) scale(${esc})`}>
      <rect x={-45} y={-pisos * 24} width={90} height={pisos * 24} fill="#D8DEE6" stroke={TINTA} strokeWidth={6} />
      {Array.from({length: pisos}, (_, p) => [-26, 0, 26].map((wx) => (
        <rect key={`${p}${wx}`} x={wx - 8} y={-pisos * 24 + p * 24 + 6} width={16} height={12} fill="#5FA8D9" />
      )))}
    </g>
  </svg>
);

// --- Campo de lava con la torre de la iglesia asomando (pies = nivel de la lava) ---
export const Torre: React.FC<{x: number; y: number; esc?: number; tm: number}> = ({x, y, esc = 1, tm}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <g transform={`translate(${x} ${y}) scale(${esc})`}>
      {/* torre: cuerpo, campanario con arco, cúpula y cruz */}
      <rect x={-48} y={-210} width={96} height={230} fill="#EDE3CC" stroke={TINTA} strokeWidth={7} />
      <rect x={-56} y={-222} width={112} height={16} fill="#D9CBAA" stroke={TINTA} strokeWidth={6} />
      <rect x={-40} y={-330} width={80} height={110} fill="#EDE3CC" stroke={TINTA} strokeWidth={7} />
      <path d="M -20 -232 L -20 -290 Q 0 -315 20 -290 L 20 -232 Z" fill="#3A2E2A" />
      <path d="M -44 -330 Q 0 -400 44 -330 Z" fill="#D9CBAA" stroke={TINTA} strokeWidth={7} />
      <path d="M 0 -372 L 0 -430 M -16 -410 L 16 -410" stroke={TINTA} strokeWidth={8} />
      <rect x={-14} y={-150} width={28} height={44} rx={12} fill="#3A2E2A" />
      {/* campo de lava negra con grietas incandescentes */}
      <path d="M -520 0 Q -380 -38 -220 -14 Q -80 -40 40 -10 Q 200 -44 330 -12 Q 450 -36 540 -4 L 560 90 L -540 90 Z" fill="#2A2224" stroke={TINTA} strokeWidth={6} />
      {[[-420, 20], [-250, 40], [-120, 18], [140, 30], [300, 46], [430, 22]].map(([cx, cy], k) => (
        <path key={k} d={`M ${cx - 50} ${cy} l 30 -8 l 24 10 l 34 -6`} stroke="#FF6A1F" strokeWidth={5} fill="none"
          opacity={0.5 + 0.5 * Math.sin(tm / 7 + k)} />
      ))}
    </g>
  </svg>
);

// --- Silueta de jinete al galope; opcionalmente le siguen dos bueyes con su yugo ---
export const Jinete: React.FC<{deX: number; aX: number; y: number; esc?: number; dur: number; f: number; en: number; bueyes?: boolean}> = (
  {deX, aX, y, esc = 1, dur, f, en, bueyes = true}) => {
  const a = f - en;
  const x = interpolate(a, [0, dur], [deX, aX], cl);
  const dir = aX < deX ? -1 : 1;
  const S = '#2A1E1A';
  const p = a * 0.55;
  const pata = (bx: number, k: number, largo: number, paso: number) => {
    const q = p * paso + k * Math.PI;
    return <path key={`${bx}${k}`} d={`M ${bx} -70 L ${bx + Math.sin(q) * 26} ${-30 + Math.max(0, -Math.cos(q)) * -12} L ${bx + Math.sin(q) * 38} ${-Math.max(0, Math.cos(q)) * 14 * (largo / 70)}`}
      stroke={S} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  };
  const bote = -Math.abs(Math.sin(p)) * 10;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <g transform={`translate(${x} ${y}) scale(${esc * dir} ${esc})`}>
        {/* caballo */}
        <g transform={`translate(0 ${bote})`}>
          {pata(-50, 0, 70, 1)}{pata(-35, 1, 70, 1)}{pata(45, 0.5, 70, 1)}{pata(60, 1.5, 70, 1)}
          <ellipse cx={5} cy={-92} rx={78} ry={34} fill={S} />
          <path d="M 60 -105 L 95 -165 L 128 -150 L 100 -96 Z" fill={S} />
          <path d="M 92 -168 L 140 -150 L 132 -136 L 96 -146 Z" fill={S} />
          <path d={`M -72 -100 Q -110 ${-90 + Math.sin(p) * 14} -118 -50`} stroke={S} strokeWidth={14} fill="none" strokeLinecap="round" />
          {/* jinete con sombrero */}
          <path d="M -6 -120 L 14 -190 L 40 -186 L 26 -118 Z" fill={S} />
          <path d="M 24 -170 L 58 -150" stroke={S} strokeWidth={11} strokeLinecap="round" />
          <circle cx={28} cy={-206} r={16} fill={S} />
          <ellipse cx={28} cy={-218} rx={38} ry={7} fill={S} />
          <path d="M 14 -220 Q 28 -246 42 -220 Z" fill={S} />
        </g>
        {/* bueyes con yugo, detrás */}
        {bueyes && <rect x={-260} y={-138} width={60} height={12} rx={4} fill={S} />}
        {bueyes && [0, 1].map((k) => (
          <g key={k} transform={`translate(${-300 - k * 40} ${-k * 8})`} opacity={k ? 0.85 : 1}>
            {[-45, -25, 40, 58].map((bx, j) => {
              const q = p * 0.5 + j * 1.6 + k;
              return <path key={j} d={`M ${bx} -60 L ${bx + Math.sin(q) * 14} 0`} stroke={S} strokeWidth={14} strokeLinecap="round" />;
            })}
            <ellipse cx={5} cy={-80} rx={78} ry={36} fill={S} />
            <path d="M 60 -96 L 104 -92 L 108 -62 L 70 -62 Z" fill={S} />
            <path d="M 80 -96 Q 74 -122 58 -126 M 92 -96 Q 104 -120 118 -122" stroke={S} strokeWidth={6} fill="none" strokeLinecap="round" />
            <path d="M -74 -86 Q -88 -60 -84 -34" stroke={S} strokeWidth={6} fill="none" />
            <rect x={50} y={-130} width={14} height={34} fill={S} />
          </g>
        ))}
      </g>
    </svg>
  );
};

// ======================= Short 06 · melaza de Boston (1919) =======================
// Calle del North End: cielo de invierno, almacenes de ladrillo en dos profundidades, farolas y adoquines.
export const CalleNorthEnd: React.FC<{luz: Luz; scroll: number; cx: number; f: number; suelo: number}> = ({luz, scroll, cx, f, suelo}) => {
  const [c0, c1, c2] = luz === 'dia' ? ['#8FB8D8', '#C9DCE8', '#EFE6D2'] as const : CIELO[luz];
  const hor = suelo - 430;
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  const mod = (v: number, P: number) => ((v % P) + P) % P;
  const ladrillos = ['#9C4A32', '#B05A3A', '#8A3F2C', '#A8624A', '#7E4A3A'];
  const fachada = (k: number, prof: number, base: number, P: number, esc: number) => {
    const x = mod(k * (P / 6) + capa(prof), P) - (P - 1080) / 2 - 120;
    const w = (150 + azar(k + 11) * 70) * esc, h = (220 + azar(k + 3) * 220) * esc;
    const col = ladrillos[k % 5];
    const vent = Math.max(2, Math.floor(w / (44 * esc))), pisos = Math.max(2, Math.floor(h / (70 * esc)));
    return (
      <g key={`${prof}-${k}`}>
        <rect x={x} y={base - h} width={w} height={h} fill={col} stroke={TINTA} strokeWidth={5 * esc} />
        <rect x={x - 6 * esc} y={base - h - 14 * esc} width={w + 12 * esc} height={16 * esc} fill="#5A2E22" stroke={TINTA} strokeWidth={4 * esc} />
        {Array.from({length: pisos - 1}, (_, p) => Array.from({length: vent}, (_, v) => (
          <rect key={`${p}${v}`} x={x + (v + 0.5) * (w / vent) - 11 * esc} y={base - h + 26 * esc + p * 70 * esc} width={22 * esc} height={36 * esc}
            fill={(k + p + v) % 4 ? '#3E4A5A' : '#F2D98A'} stroke="#2A1A14" strokeWidth={3 * esc} />
        )))}
        <rect x={x + w / 2 - 20 * esc} y={base - 62 * esc} width={40 * esc} height={62 * esc} fill="#3A241A" />
      </g>);
  };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${c0} 0%, ${c1} 50%, ${c2} 75%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <circle cx={790 + capa(0.03)} cy={320} r={80} fill="#FFF6D8" opacity={luz === 'noche' ? 0 : 0.9} />
        {/* lejos: siluetas de la ciudad y chimeneas del puerto */}
        <g transform={`translate(${capa(0.12)} 0)`}>
          {Array.from({length: 14}, (_, k) => {
            const w = 90 + azar(k + 30) * 80, h = 80 + azar(k + 31) * 160, x = -500 + k * 150;
            return <rect key={k} x={x} y={hor + 40 - h} width={w} height={h + 200} fill="#8E8FA0" opacity={0.7} />;
          })}
          {[[-120, 180], [380, 230], [900, 200]].map(([x, h], k) => (
            <g key={k}><rect x={x} y={hor + 40 - h} width={26} height={h} fill="#7A7B8C" />
              {Array.from({length: 4}, (_, j) => { const v = ((f * 0.7 + j * 20) % 80) / 80;
                return <circle key={j} cx={x + 13 + v * 60} cy={hor + 30 - h - v * 120} r={14 + v * 26} fill="#C9C9D0" opacity={0.6 * (1 - v)} />; })}
            </g>))}
        </g>
        {/* medio: almacenes de ladrillo */}
        {Array.from({length: 6}, (_, k) => fachada(k, 0.45, hor + 150, 1500, 0.75))}
        {/* acera y calle empedrada */}
        <rect x={-600} y={hor + 150} width={2280} height={40} fill="#A9A196" stroke={TINTA} strokeWidth={4} />
        <rect x={-600} y={hor + 190} width={2280} height={1000} fill="#8C8378" />
        {Array.from({length: 7}, (_, r) => Array.from({length: 20}, (_, k) => {
          const y = hor + 215 + r * 42 + r * r * 4, ancho = 70 + r * 12;
          const x = mod(k * ancho + (r % 2) * ancho / 2 + capa(0.6 + r * 0.06), ancho * 20) - 700;
          return <ellipse key={`${r}-${k}`} cx={x} cy={y} rx={ancho * 0.42} ry={12 + r * 2} fill={(k + r) % 3 ? '#9A9084' : '#7E766C'} opacity={0.9} />;
        }))}
        {/* raíles del tranvía */}
        {[hor + 330, hor + 352].map((y) => <rect key={y} x={-600} y={y} width={2280} height={6} fill="#5A544C" />)}
        {/* farolas (cerca) */}
        {Array.from({length: 4}, (_, k) => {
          const x = mod(k * 560 + 200 + capa(0.95), 2240) - 580;
          return (
            <g key={k}>
              <rect x={x - 7} y={hor - 120} width={14} height={300} fill="#2E2E2E" />
              <path d={`M ${x - 26} ${hor - 120} L ${x + 26} ${hor - 120} L ${x + 16} ${hor - 170} L ${x - 16} ${hor - 170} Z`} fill="#F2D98A" stroke={TINTA} strokeWidth={5} />
              <rect x={x - 30} y={hor - 180} width={60} height={12} fill="#2E2E2E" />
            </g>);
        })}
      </svg>
    </AbsoluteFill>
  );
};

// --- Tanque de melaza (pies en el origen). fase continua: 0 entero gris · 1 pintado de marrón con goteras ·
// 2 remaches que saltan y grieta · 3 reventado (las chapas se abren). Ancho 380 × alto 440 a esc 1. ---
export const Tanque: React.FC<{x: number; y: number; esc?: number; fase: number; tm: number}> = ({x, y, esc = 1, fase, tm}) => {
  const W = 380, H = 440;
  const pintura = interpolate(fase, [0.35, 1], [0, 1], cl);      // cuánto está pintado (de arriba abajo)
  const goteo = interpolate(fase, [0.1, 0.5, 2.6, 3], [0, 1, 1, 0], cl);
  const tension = interpolate(fase, [1.6, 2.6], [0, 1], cl);
  const abre = interpolate(fase, [2.6, 3], [0, 1], cl);
  const temb = tension > 0 && abre < 1 ? tension * 5 * Math.sin(tm * 3.1) : 0;
  const gris = '#8E959E', marron = '#5E3A22';
  const cuerpo = (lado: -1 | 1) => {
    const x0 = lado < 0 ? -W / 2 : 0;
    return (
      <g transform={`rotate(${lado * abre * 38} ${lado * W / 2} 0) translate(${lado * abre * 40} ${abre * 10})`}>
        <rect x={x0} y={-H} width={W / 2} height={H} fill={gris} stroke={TINTA} strokeWidth={8} />
        <rect x={x0} y={-H} width={W / 2} height={H * pintura} fill={marron} />
        {[0.25, 0.5, 0.75].map((q) => <line key={q} x1={x0} y1={-H * q} x2={x0 + W / 2} y2={-H * q} stroke={TINTA} strokeWidth={4} opacity={0.6} />)}
        {[0.25, 0.5, 0.75].flatMap((q) => Array.from({length: 6}, (_, k) => (
          <circle key={`${q}${k}`} cx={x0 + 16 + k * 30} cy={-H * q} r={4} fill="#3A3A3A" />)))}
        <rect x={x0} y={-H} width={W / 2} height={H} fill="none" stroke={TINTA} strokeWidth={8} />
      </g>);
  };
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <g transform={`translate(${x + temb} ${y}) scale(${esc})`}>
        <ellipse cx={0} cy={6} rx={W * 0.62} ry={22} fill="#000" opacity={0.2} />
        {/* interior oscuro que se ve al reventar */}
        {abre > 0 && <rect x={-W / 2 + 10} y={-H * (1 - abre * 0.6)} width={W - 20} height={H * (1 - abre * 0.6)} fill="#2E160A" />}
        {cuerpo(-1)}{cuerpo(1)}
        {/* techo cónico (sale volando al reventar) */}
        <g transform={`translate(0 ${-abre * 260}) rotate(${abre * 35})`}>
          <path d={`M ${-W / 2 - 8} ${-H} L 0 ${-H - 70} L ${W / 2 + 8} ${-H} Z`} fill={pintura > 0.98 ? marron : gris} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
        </g>
        {/* rótulo de la empresa (genérico) */}
        {abre < 0.3 && <text x={0} y={-H * 0.58} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill="#F1E6CF" opacity={0.85}>MOLASSES</text>}
        {/* goteras: chorros que bajan por la chapa y gotas que caen */}
        {goteo > 0 && [-120, -40, 70, 140].map((gx, k) => {
          const largo = goteo * (90 + azar(k + 2) * 160);
          const y0 = -H * (0.3 + azar(k) * 0.4);
          const v = ((tm + k * 13) % 26) / 26;
          return (
            <g key={k} opacity={1 - abre}>
              <path d={`M ${gx} ${y0} L ${gx} ${y0 + largo}`} stroke="#3B1C0C" strokeWidth={14} strokeLinecap="round" />
              <circle cx={gx} cy={y0 + largo + v * 120} r={9} fill="#3B1C0C" opacity={1 - v} />
            </g>);
        })}
        {/* rodillo de pintor que sube y baja mientras se pinta */}
        {pintura > 0 && pintura < 1 && (
          <g transform={`translate(${-60 + 40 * Math.sin(tm / 6)} ${-H + H * pintura})`}>
            <rect x={-50} y={-16} width={100} height={32} rx={14} fill="#7A4A2A" stroke={TINTA} strokeWidth={6} />
            <path d="M 50 0 L 80 0 L 80 120" stroke={TINTA} strokeWidth={8} fill="none" />
          </g>)}
        {/* grieta y remaches que saltan */}
        {tension > 0 && abre < 1 && (
          <path d={`M 0 ${-H * 0.1} L -14 ${-H * 0.3} L 10 ${-H * 0.45} L -8 ${-H * (0.45 + 0.4 * tension)}`} stroke="#1A0A04" strokeWidth={10} fill="none" strokeLinejoin="round" />)}
        {tension > 0 && Array.from({length: 10}, (_, k) => {
          const t = ((tm * 1.5 + k * 7) % 30) / 30;
          if (azar(k + 9) > tension) return null;
          const ang = azar(k) * Math.PI * 2, d = t * 260;
          return <circle key={k} cx={(azar(k + 1) - 0.5) * W + Math.cos(ang) * d} cy={-H * (0.25 + 0.5 * azar(k + 5)) + Math.sin(ang) * d + t * t * 120}
            r={7} fill="#3A3A3A" stroke={TINTA} strokeWidth={3} opacity={1 - t} />;
        })}
      </g>
    </svg>
  );
};

// --- Ola de melaza: masa marrón que avanza desde fuera de cuadro hasta `aX` (frente) en `dur` fotogramas.
// alto = altura de la ola; tras llegar baja al 40 % (calle cubierta). espesa = brillo apagado y movimiento casi parado. ---
export const Ola: React.FC<{deX: number; aX: number; y: number; alto: number; dur: number; f: number; en: number; espesa?: number}> = (
  {deX, aX, y, alto, dur, f, en, espesa}) => {
  const a = f - en;
  const av = interpolate(a, [0, dur], [0, 1], {...cl, easing: (t) => 1 - (1 - t) ** 1.6});
  const dir = aX >= deX ? 1 : -1;
  const frente = deX + (aX - deX) * av;
  const lento = espesa !== undefined && f > espesa ? Math.max(0.08, 1 - (f - espesa) / 20) : 1;
  const h = alto * interpolate(av, [0, 0.15, 0.7, 1], [0.6, 1, 1, 0.42], cl);
  const fase = a * 0.25 * lento;
  const atras = frente - dir * 2600;
  const pts: string[] = [];
  const N = 40;
  for (let k = 0; k <= N; k++) {
    const u = k / N;                       // 0 atrás · 1 frente
    const xx = atras + (frente - atras) * u;
    const cresta = u > 0.86 ? Math.sin(((u - 0.86) / 0.14) * Math.PI / 2) : 0; // el frente se curva hacia delante
    const yy = y - h * (1 - 0.25 * cresta ** 3) - 14 * Math.sin(xx / 70 + fase) - 8 * Math.sin(xx / 31 - fase * 1.7);
    pts.push(`${k ? 'L' : 'M'} ${xx.toFixed(1)} ${yy.toFixed(1)}`);
  }
  const labio = frente + dir * h * 0.18;
  const d = `${pts.join(' ')} Q ${labio} ${y - h * 0.8} ${frente + dir * h * 0.1} ${y - h * 0.35} Q ${frente} ${y - 10} ${frente + dir * 30} ${y + 8} L ${atras} ${y + 8} Z`;
  const opBrillo = espesa !== undefined && f > espesa ? 0.15 : 0.55;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        <linearGradient id={`ola${en}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A4420" /><stop offset="45%" stopColor="#4E2A12" /><stop offset="100%" stopColor="#2A1408" />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#ola${en})`} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      {/* brillos pegajosos */}
      {Array.from({length: 9}, (_, k) => {
        const xx = frente - dir * (60 + k * 150 + ((a * 3 * lento + k * 40) % 150));
        return <path key={k} d={`M ${xx} ${y - h * (0.55 + 0.25 * azar(k))} q ${dir * 40} -10 ${dir * 80} 0`} stroke="#E8B07A" strokeWidth={8}
          fill="none" strokeLinecap="round" opacity={opBrillo} />;
      })}
      {/* salpicaduras del frente mientras avanza */}
      {av < 1 && Array.from({length: 8}, (_, k) => {
        const t = ((a + k * 5) % 18) / 18;
        return <circle key={k} cx={frente + dir * (20 + t * (60 + azar(k) * 80))} cy={y - h * 0.9 - t * 90 + t * t * 160} r={10 + azar(k + 3) * 10}
          fill="#4E2A12" stroke={TINTA} strokeWidth={3} opacity={1 - t} />;
      })}
    </svg>
  );
};

// --- Tren elevado de Atlantic Avenue: viga de celosía sobre pilares; al `doblar`, el tramo central se hunde ---
export const Elevado: React.FC<{x: number; y: number; ancho: number; f: number; dobla?: number}> = ({x, y, ancho, f, dobla}) => {
  const a = dobla !== undefined ? f - dobla : -1;
  const th = a < 0 ? 0 : 14 * (1 - Math.exp(-a / 6)) + 3 * Math.exp(-a / 8) * Math.sin(a * 0.9);
  const mitad = ancho / 2;
  const viga = (lado: -1 | 1) => {
    const x0 = lado < 0 ? -mitad : 0;
    return (
      <g transform={`rotate(${-lado * th} ${lado * mitad} 0)`}>
        <rect x={x0} y={-70} width={mitad} height={70} fill="none" stroke="#3E4A3A" strokeWidth={14} />
        {Array.from({length: Math.ceil(mitad / 70)}, (_, k) => (
          <path key={k} d={`M ${x0 + k * 70} 0 L ${x0 + k * 70 + 35} -70 L ${x0 + k * 70 + 70} 0`} stroke="#3E4A3A" strokeWidth={8} fill="none" />))}
        <rect x={x0} y={-84} width={mitad} height={16} fill="#2E382C" stroke={TINTA} strokeWidth={4} />
      </g>);
  };
  const pilar = (px: number, inclina = 0) => (
    <g transform={`rotate(${inclina} ${px} 400)`}>
      <rect x={px - 16} y={0} width={32} height={400} fill="#3E4A3A" stroke={TINTA} strokeWidth={5} />
      {[60, 160, 260].map((yy) => <path key={yy} d={`M ${px - 16} ${yy} L ${px + 16} ${yy + 60} M ${px + 16} ${yy} L ${px - 16} ${yy + 60}`} stroke="#2E382C" strokeWidth={4} />)}
    </g>);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <g transform={`translate(${x} ${y})`}>
        {pilar(-mitad + 20)}{pilar(mitad - 20)}{pilar(0, th * 1.6)}
        {viga(-1)}{viga(1)}
        {a >= 0 && a < 25 && Array.from({length: 6}, (_, k) => (
          <circle key={k} cx={(azar(k) - 0.5) * 120} cy={-40 - a * 4 * azar(k + 1)} r={8} fill="#FFD23F" opacity={1 - a / 25} />))}
      </g>
    </svg>
  );
};

// --- Termómetro (pantalla): el mercurio baja de `de` a `a` (0-1) en `dur`; copos que caen; etiqueta debajo ---
export const Termometro: React.FC<{x: number; y: number; f: number; en: number; de?: number; a?: number; dur?: number; etiqueta?: string}> = (
  {x, y, f, en, de = 0.75, a = 0.2, dur = 40, etiqueta}) => {
  const t = f - en;
  const s = interpolate(t, [0, 4, 8], [0.3, 1.1, 1], cl);
  const nivel = interpolate(t, [6, 6 + dur], [de, a], {...cl, easing: (v) => 1 - (1 - v) ** 2});
  const frio = de === a ? 1 : Math.min(1, Math.max(0, (de - nivel) / (de - a)));
  const H = 300;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, transform: `scale(${s})`}}>
      <svg width={300} height={460} viewBox="-150 -400 300 460" style={{position: 'absolute', left: -150, top: -400, overflow: 'visible'}}>
        <rect x={-34} y={-H - 34} width={68} height={H + 40} rx={34} fill="#fff" stroke={TINTA} strokeWidth={9} />
        <circle cx={0} cy={20} r={52} fill="#fff" stroke={TINTA} strokeWidth={9} />
        <rect x={-16} y={-H * nivel} width={32} height={H * nivel + 10} fill={frio > 0.5 ? '#2E8BE6' : '#E8453C'} />
        <circle cx={0} cy={20} r={38} fill={frio > 0.5 ? '#2E8BE6' : '#E8453C'} />
        {[0.2, 0.4, 0.6, 0.8].map((q) => <line key={q} x1={34} y1={-H * q} x2={60} y2={-H * q} stroke={TINTA} strokeWidth={6} />)}
        {Array.from({length: 6}, (_, k) => {
          const v = ((t * 1.2 + k * 17) % 60) / 60;
          return <text key={k} x={-120 + k * 48} y={-380 + v * 420} fontSize={44} opacity={frio * (1 - v)} textAnchor="middle">❄</text>;
        })}
      </svg>
      {etiqueta && <div style={{...fuente, position: 'absolute', top: 100, left: 0, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontWeight: 900,
        fontSize: 52, color: '#fff', background: TINTA, padding: '6px 22px', borderRadius: 14, opacity: interpolate(t, [10, 16], [0, 1], cl)}}>{etiqueta}</div>}
    </div>
  );
};

// --- Bomba de dibujo con mecha encendida (pantalla); en `tacha` la cruza una X roja ---
export const Bomba: React.FC<{x: number; y: number; f: number; en: number; tacha?: number; texto?: string}> = ({x, y, f, en, tacha, texto}) => {
  const t = f - en;
  const s = interpolate(t, [0, 4, 8], [0.3, 1.15, 1], cl);
  const x1 = tacha !== undefined ? interpolate(f - tacha, [0, 6], [0, 1], cl) : 0;
  const x2 = tacha !== undefined ? interpolate(f - tacha, [5, 11], [0, 1], cl) : 0;
  const chispa = tacha !== undefined && f >= tacha ? 0 : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, transform: `scale(${s}) rotate(${3 * Math.sin(t / 5)}deg)`}}>
      <svg width={420} height={420} viewBox="-210 -230 420 420" style={{position: 'absolute', left: -210, top: -230, overflow: 'visible'}}>
        <circle cx={0} cy={20} r={120} fill="#2A2A2E" stroke={TINTA} strokeWidth={10} />
        <ellipse cx={-40} cy={-20} rx={30} ry={18} fill="#fff" opacity={0.35} />
        <rect x={-30} y={-122} width={60} height={34} rx={6} fill="#4A4A50" stroke={TINTA} strokeWidth={8} />
        <path d={`M 0 -122 Q 30 -170 70 -160 Q 100 -150 ${110 - 20 * (1 - chispa)} -185`} stroke="#B08A5A" strokeWidth={9} fill="none" />
        {chispa > 0 && <g transform={`translate(110 -185) rotate(${t * 40})`}>
          <path d="M 0 -26 L 7 -7 L 26 0 L 7 7 L 0 26 L -7 7 L -26 0 L -7 -7 Z" fill="#FFD23F" stroke="#FF7A1F" strokeWidth={4} /></g>}
        {x1 > 0 && <line x1={-170} y1={-170} x2={-170 + 340 * x1} y2={-170 + 340 * x1} stroke="#E8253C" strokeWidth={34} strokeLinecap="round" />}
        {x2 > 0 && <line x1={170} y1={-170} x2={170 - 340 * x2} y2={-170 + 340 * x2} stroke="#E8253C" strokeWidth={34} strokeLinecap="round" />}
      </svg>
      {texto && <div style={{...fuente, position: 'absolute', top: 200, left: 0, transform: 'translateX(-50%) rotate(-4deg)', whiteSpace: 'nowrap', fontWeight: 900,
        fontSize: 64, color: '#FFD23F', WebkitTextStroke: `7px ${TINTA}`, paintOrder: 'stroke'}}>{texto}</div>}
    </div>
  );
};
