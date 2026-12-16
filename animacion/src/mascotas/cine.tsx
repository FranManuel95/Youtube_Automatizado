// Piezas «cinematográficas» para episodios de viaje: decorados con profundidad (parallax), emús y bandadas,
// portal, camión, ametralladora de dibujo, onomatopeyas, partículas, bandas de cine y cartela.
// Todo es vectorial y determinista. `tm` es el «tiempo del mundo» en fotogramas (va más lento en la cámara lenta).
import React from 'react';
import {AbsoluteFill, interpolate, spring} from 'remotion';
import {TINTA, cl} from './piezas';

const fuente = {fontFamily: 'Inter'} as const;
// pseudoaleatorio estable a partir de un entero
export const azar = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export type TipoMundo = 'estudio' | 'outback' | 'presa' | 'camino';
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
  const [c0, c1, c2] = CIELO[luz];
  const T = TONO[luz];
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
        {Array.from({length: 12}, (_, k) => {
          const x = mod(k * 180 + capa(0.4), 2160) - 540;
          return <rect key={k} x={x} y={hor + 70} width={10} height={60} fill="#5A4632" opacity={0.8} />;
        })}
        {tipo === 'presa' && (
          <g transform={`translate(${capa(0.45)} 0)`}>
            <ellipse cx={640} cy={hor + 150} rx={420} ry={60} fill="#6E5A3E" />
            <ellipse cx={640} cy={hor + 142} rx={390} ry={46} fill={luz === 'atardecer' ? '#E9925A' : '#5DB3D9'} />
            <ellipse cx={560} cy={hor + 132} rx={160} ry={10} fill="#fff" opacity={0.4} />
          </g>
        )}
        {/* trigo */}
        <path d={perfil(hor + 170, 14, 260, -capa(0.65), 0.7)} fill={T.trigo} />
        {Array.from({length: 40}, (_, k) => {
          const x = mod(k * 54 + capa(0.65), 2160) - 540;
          const sway = 6 * Math.sin(f / 11 + k);
          return <path key={k} d={`M ${x} ${hor + 230} Q ${x + sway} ${hor + 200} ${x + sway * 1.6} ${hor + 168}`} stroke="#B8893A" strokeWidth={5} fill="none" />;
        })}
        {/* suelo cercano (o camino) */}
        <path d={perfil(hor + 250, 8, 700, -capa(0.9), 3.3)} fill={T.tierra} />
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

// --- Partículas: polvo, plumas o confeti ---
export const Particulas: React.FC<{clase: 'polvo' | 'plumas' | 'confeti'; x: number; y: number; ancho?: number; tm: number; tmEn: number; n?: number}> = (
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

// destello blanco (transición del portal)
export const Destello: React.FC<{f: number; en: number}> = ({f, en}) => {
  const op = interpolate(f - en, [-4, 0, 6], [0, 1, 0], cl);
  return op > 0 ? <AbsoluteFill style={{background: '#fff', opacity: op}} /> : null;
};
