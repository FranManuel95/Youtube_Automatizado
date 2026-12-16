// Short 03 · «¿Y si te saltaras 10 días? Ya pasó» — Chispa, Topo y Bit se pelean contando el salto de 1582.
// La voz (public/short-03/voz.wav) y los tiempos (linea_tiempo.json) salen de las frases ElevenLabs;
// cada mascota mueve la boca solo con su propia envolvente (envolventes.json).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {DISENOS, MarcaAccion, Muneco} from '../short/Muneco';
import lineas from '../../public/short-03/linea_tiempo.json';
import envs from '../../public/short-03/envolventes.json';
import '@fontsource/inter/latin-900.css';
import '@fontsource/inter/latin-800.css';

export const DUR_DIEZ_DIAS = 1800;
const FPS = 30;
const TINTA = '#1B1530';
type Quien = 'chispa' | 'topo' | 'bit';
const L = (lineas as {i: number; quien: Quien; texto: string; ini: number; fin: number}[]).map((l) => ({
  ...l, f0: Math.round(l.ini * FPS), f1: Math.round(l.fin * FPS),
}));
const lineaEn = (f: number) => {
  let k = 0;
  L.forEach((l, j) => { if (l.f0 - 3 <= f) k = j; });
  return L[k];
};
const COLOR: Record<Quien, string> = {chispa: '#FFD23F', topo: '#FF9F43', bit: '#1FD1A5'};
const NOMBRE_COLOR: Record<Quien, string> = {chispa: '#2EC4F1', topo: '#7D7AA6', bit: '#FF8A1F'};
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const pop = (f: number, en: number) => interpolate(f - en, [0, 5, 9], [0, 1.18, 1], cl);

// ---------------- coreografía (fotogramas absolutos) ----------------
// Chispa a la izquierda, Topo en el centro, Bit a la derecha (en espejo: mira y señala hacia los otros).
const DER: [number, number] = [1, 0], IZQ: [number, number] = [-1, 0];
const ACC: Record<Quien, MarcaAccion[]> = {
  chispa: [
    {f: 0, accion: 'entra'}, {f: 22, accion: 'presenta'}, {f: 98, accion: 'sorpresa'}, {f: 136, accion: 'reposo', mira: DER},
    {f: 369, accion: 'sorpresa'}, {f: 392, accion: 'levanta'}, {f: 432, accion: 'presenta'}, {f: 491, accion: 'reposo', mira: DER},
    {f: 627, accion: 'sorpresa'}, {f: 650, accion: 'presenta'}, {f: 721, accion: 'reposo', mira: DER},
    {f: 987, accion: 'presenta'}, {f: 1060, accion: 'levanta'}, {f: 1169, accion: 'reposo', mira: DER},
    {f: 1440, accion: 'sorpresa'}, {f: 1462, accion: 'senala'}, {f: 1540, accion: 'reposo', mira: DER},
    {f: 1700, accion: 'reposo', mira: [0.6, 0]}, {f: 1758, accion: 'sorpresa'},
  ],
  topo: [
    {f: 205, accion: 'entra'}, {f: 228, accion: 'piensa'}, {f: 300, accion: 'levanta'},
    {f: 369, accion: 'reposo', mira: IZQ}, {f: 491, accion: 'reposo', mira: DER}, {f: 569, accion: 'saluda'},
    {f: 627, accion: 'reposo', mira: IZQ}, {f: 721, accion: 'reposo', mira: DER}, {f: 868, accion: 'presenta'},
    {f: 930, accion: 'levanta'}, {f: 987, accion: 'reposo', mira: IZQ}, {f: 1169, accion: 'levanta'},
    {f: 1225, accion: 'salta'}, {f: 1311, accion: 'reposo', mira: DER}, {f: 1340, accion: 'sorpresa'},
    {f: 1370, accion: 'reposo', mira: DER}, {f: 1431, accion: 'levanta'}, {f: 1462, accion: 'reposo', mira: IZQ},
    {f: 1540, accion: 'reposo', mira: DER}, {f: 1679, accion: 'piensa'}, {f: 1735, accion: 'sale'},
  ],
  bit: [
    {f: 128, accion: 'entra'}, {f: 140, accion: 'levanta'}, {f: 209, accion: 'reposo', mira: DER},
    {f: 491, accion: 'levanta'}, {f: 571, accion: 'reposo', mira: DER}, {f: 721, accion: 'presenta'}, {f: 780, accion: 'senala'},
    {f: 868, accion: 'reposo', mira: DER}, {f: 1311, accion: 'sorpresa'}, {f: 1332, accion: 'senala'},
    {f: 1434, accion: 'reposo', mira: DER}, {f: 1540, accion: 'levanta'}, {f: 1600, accion: 'presenta'},
    {f: 1671, accion: 'reposo', mira: DER}, {f: 1758, accion: 'sorpresa'},
  ],
};
const POS: Record<Quien, number> = {chispa: 220, topo: 540, bit: 860};
const APARECE: Record<Quien, number> = {chispa: 0, topo: 205, bit: 128};

// ---------------- fondo y cámara ----------------
const Fondo: React.FC<{color: string; noche: number}> = ({color, noche}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #ffffff66, transparent 62%), ${color}`}}>
      <svg viewBox="-540 -960 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(0 -420) rotate(${f * 0.35})`} opacity={0.16}>
          {Array.from({length: 16}, (_, k) => (
            <path key={k} d="M 0 0 L -130 -1800 L 130 -1800 Z" fill="#fff" transform={`rotate(${k * 22.5})`} />
          ))}
        </g>
      </svg>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#00000020 3px, transparent 3.5px)', backgroundSize: '26px 26px',
        backgroundPosition: `${f * 0.6}px ${f * 0.6}px`}} />
      {/* suelo */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1560, bottom: 0, background: '#00000022'}} />
      {/* noche (frase 16) */}
      <AbsoluteFill style={{background: '#1C1A44', opacity: noche * 0.88}}>
        <svg width={1080} height={1920}>
          <circle cx={820} cy={330} r={95} fill="#FFF3B0" />
          <circle cx={862} cy={300} r={92} fill="#1C1A44" />
          {[[150, 220], [330, 140], [560, 260], [260, 520], [700, 560], [960, 620], [430, 420]].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={5 + (k % 3) * 2} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 6 + k)} />
          ))}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const golpe = (f: number, en: number, fuerza = 1) => {
  const a = f - en;
  if (a < 0) return {s: 1, x: 0, y: 0};
  const e = Math.exp(-a / 5);
  return {s: 1 + 0.06 * fuerza * e, x: 14 * fuerza * e * Math.sin(a * 2.1), y: 10 * fuerza * e * Math.cos(a * 2.7)};
};
const GOLPES: [number, number][] = [[98, 1], [136, 0.6], [209, 0.6], [369, 1], [491, 0.5], [569, 0.7], [627, 0.8], [780, 0.6],
  [900, 1.4], [987, 0.6], [1169, 0.7], [1330, 1.5], [1431, 0.8], [1462, 0.9], [1540, 0.5], [1600, 0.6], [1758, 1.5]];

// ---------------- piezas de atrezo ----------------
const Rotulo: React.FC<{t: string; f: number; en: number; y: number; size?: number; color?: string; rot?: number; fondo?: string}> = (
  {t, f, en, y, size = 92, color = TINTA, rot = -3, fondo = '#fff'}) => (
  <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', transform: `scale(${pop(f, en)}) rotate(${rot}deg)`}}>
    <span style={{fontFamily: 'Inter', fontWeight: 900, fontSize: size, color, background: fondo, padding: '6px 30px',
      border: `8px solid ${TINTA}`, borderRadius: 22, boxShadow: `10px 10px 0 ${TINTA}`, letterSpacing: '-0.02em'}}>{t}</span>
  </div>
);

const Sello: React.FC<{t: string; f: number; en: number; x?: number; y: number; size?: number; rot?: number; color?: string}> = (
  {t, f, en, x = 540, y, size = 120, rot = -12, color = '#E8213A'}) => {
  const a = f - en;
  if (a < 0) return null;
  const s = interpolate(a, [0, 4, 8], [2.4, 0.92, 1], cl);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${rot}deg)`,
      opacity: interpolate(a, [0, 3], [0, 1], cl), fontFamily: 'Inter', fontWeight: 900, fontSize: size, color,
      border: `12px solid ${color}`, borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', background: '#ffffffcc'}}>{t}</div>
  );
};

const DIAS = ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'];
// 1-oct-1582 fue lunes (juliano); tras el salto, el 15 fue viernes
const diaSemana = (d: number) => (d <= 4 ? DIAS[d % 7] : d <= 14 ? '¡BORRADO!' : 'VIERNES');
const Hoja: React.FC<{dia: number; nombre: string}> = ({dia, nombre}) => (
  <div style={{width: 480, height: 540, background: '#fff', border: `10px solid ${TINTA}`, borderRadius: 26, overflow: 'hidden',
    boxShadow: `14px 14px 0 ${TINTA}`, fontFamily: 'Inter', textAlign: 'center', color: TINTA}}>
    <div style={{background: '#E8213A', color: '#fff', fontWeight: 900, fontSize: 58, padding: '18px 0', borderBottom: `10px solid ${TINTA}`}}>
      OCTUBRE 1582
    </div>
    <div style={{fontWeight: 900, fontSize: 280, lineHeight: '300px'}}>{dia}</div>
    <div style={{fontWeight: 800, fontSize: 62}}>{nombre}</div>
  </div>
);

// taco de calendario: pasa hojas en los fotogramas dados; cada hoja arrancada sale volando
const Taco: React.FC<{f: number; hojas: {f: number; dia: number}[]; x?: number; y?: number; escala?: number}> = (
  {f, hojas, x = 540, y = 560, escala = 1}) => {
  let k = 0;
  hojas.forEach((h, j) => { if (h.f <= f) k = j; });
  const visibles = hojas.slice(Math.max(0, k - 3), k);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${escala})`}}>
      <div style={{position: 'relative', width: 480, height: 540}}>
        <Hoja dia={hojas[k].dia} nombre={diaSemana(hojas[k].dia)} />
        {visibles.map((h, j) => {
          const sig = hojas[Math.max(0, k - visibles.length + j + 1)];
          const a = f - sig.f;
          const dir = j % 2 ? 1 : -1;
          return (
            <div key={h.dia} style={{position: 'absolute', inset: 0, opacity: interpolate(a, [0, 14], [1, 0], cl),
              transform: `translate(${dir * a * 34}px, ${-a * 40 + a * a * 1.2}px) rotate(${dir * a * 9}deg)`}}>
              <Hoja dia={h.dia} nombre={diaSemana(h.dia)} />
            </div>
          );
        })}
        {[110, 240, 370].map((rx) => (
          <div key={rx} style={{position: 'absolute', left: rx - 14, top: -26, width: 28, height: 56, borderRadius: 14, background: '#9AA6B8', border: `6px solid ${TINTA}`}} />
        ))}
      </div>
    </div>
  );
};

const Mes: React.FC<{f: number; en: number}> = ({f, en}) => {
  // octubre 1582 empieza en lunes; cuadrícula L-D
  const a = f - en;
  const celdas = Array.from({length: 31}, (_, d) => d + 1);
  return (
    <div style={{position: 'absolute', left: 540, top: 530, transform: `translate(-50%, -50%) scale(${pop(f, en)})`,
      width: 900, background: '#fff', border: `10px solid ${TINTA}`, borderRadius: 26, boxShadow: `14px 14px 0 ${TINTA}`, fontFamily: 'Inter'}}>
      <div style={{background: '#E8213A', color: '#fff', fontWeight: 900, fontSize: 60, textAlign: 'center', padding: '12px 0',
        borderBottom: `10px solid ${TINTA}`}}>OCTUBRE 1582</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', padding: 18, gap: 8}}>
        {celdas.map((d) => {
          const borrado = d >= 5 && d <= 14;
          const t = a - 40 - (d - 5) * 5; // los tacha uno a uno
          const x = borrado ? interpolate(t, [0, 5], [0, 1], cl) : 0;
          return (
            <div key={d} style={{position: 'relative', height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: 54, color: borrado && x > 0.5 ? '#bbb' : TINTA,
              background: d === 4 || d === 15 ? '#FFD23F' : 'transparent', borderRadius: 14}}>
              {d}
              {borrado && (
                <svg style={{position: 'absolute', inset: 0}} viewBox="0 0 100 92">
                  <path d="M 18 14 L 82 78 M 82 14 L 18 78" stroke="#E8213A" strokeWidth={12} strokeLinecap="round"
                    pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} fill="none" />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Contador: React.FC<{f: number; en: number; dur: number; hasta: number; etiqueta: string; y: number; color?: string}> = (
  {f, en, dur, hasta, etiqueta, y, color = TINTA}) => {
  const v = Math.round(interpolate(f - en, [0, dur], [0, hasta], {...cl, easing: (t) => 1 - Math.pow(1 - t, 3)}));
  return (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'Inter', color,
      transform: `scale(${pop(f, en)})`}}>
      <div style={{fontWeight: 900, fontSize: 210, lineHeight: '210px', textShadow: '8px 8px 0 #fff'}}>{v.toLocaleString('es-ES')}</div>
      <div style={{fontWeight: 900, fontSize: 64}}>{etiqueta}</div>
    </div>
  );
};

const Reloj: React.FC<{f: number; en: number}> = ({f, en}) => {
  const a = f - en;
  return (
    <div style={{position: 'absolute', left: 540, top: 470, transform: `translate(-50%, -50%) scale(${pop(f, en)})`}}>
      <svg width={460} height={460} viewBox="-230 -230 460 460">
        <circle r={200} fill="#fff" stroke={TINTA} strokeWidth={14} />
        {Array.from({length: 12}, (_, k) => (
          <line key={k} x1={0} y1={-170} x2={0} y2={-150} stroke={TINTA} strokeWidth={10} transform={`rotate(${k * 30})`} />
        ))}
        <path d={`M 0 0 L 0 -170 A 170 170 0 0 1 ${170 * Math.sin(Math.PI * 2 * 11 / 60)} ${-170 * Math.cos(Math.PI * 2 * 11 / 60)} Z`}
          fill="#E8213A" opacity={interpolate(a, [10, 30], [0, 0.55], cl)} />
        <line x1={0} y1={0} x2={0} y2={-160} stroke={TINTA} strokeWidth={12} strokeLinecap="round"
          transform={`rotate(${interpolate(a, [10, 30], [0, 66], cl)})`} />
        <line x1={0} y1={0} x2={0} y2={-100} stroke={TINTA} strokeWidth={16} strokeLinecap="round" />
        <circle r={16} fill={TINTA} />
      </svg>
      <div style={{textAlign: 'center', fontFamily: 'Inter', fontWeight: 900, fontSize: 92, color: '#E8213A', marginTop: -10, whiteSpace: 'nowrap',
        textShadow: '6px 6px 0 #fff'}}>+11 MIN / AÑO</div>
    </div>
  );
};

const Cartel: React.FC<{t: string; x: number; y: number; f: number; en: number; cae?: number; rot?: number}> = ({t, x, y, f, en, cae, rot = 0}) => {
  const a = f - en;
  if (a < 0) return null;
  const caida = cae !== undefined ? Math.max(0, f - cae) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y + caida * caida * 1.4, opacity: interpolate(caida, [10, 22], [1, 0], cl),
      transform: `translate(-50%, -50%) scale(${pop(f, en)}) rotate(${rot + 6 * Math.sin((f + x) / 5) + caida * 3}deg)`}}>
      <div style={{width: 360, padding: '22px 18px', background: '#FFF6DF', border: `8px solid ${TINTA}`, borderRadius: 12,
        fontFamily: 'Inter', fontWeight: 900, fontSize: 50, textAlign: 'center', color: TINTA, lineHeight: 1.05}}>{t}</div>
      <div style={{width: 22, height: 200, background: '#A8743B', border: `6px solid ${TINTA}`, margin: '0 auto'}} />
    </div>
  );
};

const Bocadillo: React.FC<{t: string; x: number; y: number; f: number; en: number; hasta: number; color?: string}> = (
  {t, x, y, f, en, hasta, color = '#fff'}) => {
  if (f < en || f > hasta) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${pop(f, en)}) rotate(${Math.sin(f / 3) * 2}deg)`,
      transformOrigin: '50% 100%'}}>
      <div style={{background: color, border: `8px solid ${TINTA}`, borderRadius: 40, padding: '14px 34px', fontFamily: 'Inter',
        fontWeight: 900, fontSize: 70, color: color === '#fff' ? TINTA : '#fff', whiteSpace: 'nowrap'}}>{t}</div>
      <svg width={60} height={50} style={{display: 'block', margin: '-8px auto 0'}}>
        <path d="M 8 0 L 30 44 L 52 0" fill={color} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const Tarjeta: React.FC<{f: number; en: number; filas: {t: string; en: number; color?: string}[]; titulo: string}> = ({f, en, filas, titulo}) => (
  <div style={{position: 'absolute', left: 540, top: 540, transform: `translate(-50%, -50%) scale(${pop(f, en)}) rotate(-2deg)`,
    width: 900, background: '#fff', border: `10px solid ${TINTA}`, borderRadius: 26, boxShadow: `14px 14px 0 ${TINTA}`,
    fontFamily: 'Inter', color: TINTA, textAlign: 'center', padding: '26px 24px'}}>
    <div style={{fontWeight: 900, fontSize: 66, marginBottom: 12}}>{titulo}</div>
    {filas.map((r) => (
      <div key={r.t} style={{fontWeight: 900, fontSize: 76, color: r.color ?? TINTA, opacity: interpolate(f - r.en, [0, 4], [0, 1], cl),
        transform: `scale(${pop(f, r.en) || 0.001})`, margin: '10px 0'}}>{r.t}</div>
    ))}
  </div>
);

// ---------------- subtítulos (palabra a palabra, color del que habla) ----------------
const Subtitulo: React.FC<{f: number}> = ({f}) => {
  const l = lineaEn(f);
  if (f > l.f1 + 8) return null;
  const palabras = l.texto.split(' ');
  const pesos = palabras.map((p) => p.length + 2);
  const tot = pesos.reduce((a, b) => a + b, 0);
  let acc = 0;
  const u = (f - l.f0) / Math.max(1, l.f1 - l.f0);
  return (
    <div style={{position: 'absolute', top: 880, left: 50, right: 50, textAlign: 'center', fontFamily: 'Inter', fontWeight: 900, letterSpacing: '0.03em', wordSpacing: '0.08em',
      fontSize: 58, lineHeight: 1.25, color: '#fff', textShadow: [...Array(16)].map((_, k) => `${(6 * Math.cos(k * Math.PI / 8)).toFixed(1)}px ${(6 * Math.sin(k * Math.PI / 8)).toFixed(1)}px 0 ${TINTA}`).join(', ') + `, 0 10px 0 ${TINTA}`}}>
      <span style={{display: 'inline-block', background: NOMBRE_COLOR[l.quien], color: '#fff', textShadow: 'none', fontSize: 38,
        padding: '2px 18px', borderRadius: 12, border: `5px solid ${TINTA}`, marginBottom: 8}}>{l.quien.toUpperCase()}</span>
      <br />
      {palabras.map((p, k) => {
        const ini = acc / tot; acc += pesos[k];
        const on = u >= ini;
        return (
          <span key={k} style={{opacity: on ? 1 : 0.0, color: on && u < acc / tot + 0.05 ? '#FFE14D' : '#fff'}}>{p} </span>
        );
      })}
    </div>
  );
};

// ---------------- composición ----------------
export const DiezDias: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const l = lineaEn(f);
  const noche = interpolate(f, [1676, 1690, 1752, 1760], [0, 1, 1, 0], cl);
  const color = f < 6 ? COLOR.chispa : COLOR[l.quien];
  let cam = {s: 1, x: 0, y: 0};
  for (const [en, fu] of GOLPES) { const g = golpe(f, en, fu); cam = {s: cam.s * g.s, x: cam.x + g.x, y: cam.y + g.y}; }

  // atrezo por frase
  const hojasIntro = [{f: 0, dia: 4}, {f: 104, dia: 15}];
  const hojasSalto = [{f: 0, dia: 4}, ...Array.from({length: 11}, (_, k) => ({f: 900 + k * 4, dia: 5 + k}))];

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Fondo color={color} noche={noche} />
      <AbsoluteFill style={{transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`}}>
        {/* 1-3: el taco del 4 al 15 */}
        {f < 369 && <Taco f={f} hojas={hojasIntro} y={520} escala={f < 136 ? 1 : interpolate(f, [136, 150], [1, 0.82], cl)} />}
        {f >= 40 && f < 104 && <div style={{position: 'absolute', left: 760, top: 210, fontFamily: 'Inter', fontWeight: 900,
          fontSize: 90, color: TINTA, opacity: interpolate(f, [40, 50, 96, 104], [0, 1, 1, 0], cl),
          transform: `translateY(${-(f - 40) * 2}px) rotate(-10deg)`}}>Z<span style={{fontSize: 70}}>z</span><span style={{fontSize: 52}}>z</span></div>}
        {f >= 160 && f < 369 && <Sello t="−10 DÍAS" f={f} en={160} y={640} />}
        {f >= 290 && f < 369 && <Sello t="ESPAÑA · 1582" f={f} en={290} y={250} size={92} rot={6} color="#2B2350" />}
        {/* 4: el calendario de Julio César iba mal */}
        {f >= 372 && f < 491 && <Rotulo t="CALENDARIO" f={f} en={372} y={330} size={110} />}
        {f >= 420 && f < 491 && <Rotulo t="DE JULIO CÉSAR" f={f} en={420} y={500} size={96} rot={2} fondo="#FFD23F" />}
        {f >= 455 && f < 491 && <Sello t="FALLA" f={f} en={455} y={720} size={110} />}
        {/* 5: +11 minutos */}
        {f >= 491 && f < 569 && <Reloj f={f} en={491} />}
        {/* 6: ¡Bah! */}
        {f >= 569 && f < 627 && <Rotulo t="11 MIN..." f={f} en={569} y={420} size={130} />}
        {/* 7: 1200 años → 10 días */}
        {f >= 627 && f < 721 && <Contador f={f} en={627} dur={40} hasta={1200} etiqueta="AÑOS" y={250} />}
        {f >= 670 && f < 721 && <Contador f={f} en={670} dur={30} hasta={10} etiqueta="DÍAS DE DESFASE" y={560} color="#E8213A" />}
        {/* 8: Gregorio XIII borra del 5 al 14 */}
        {f >= 721 && f < 868 && <Mes f={f} en={721} />}
        {f >= 730 && f < 868 && <Rotulo t="GREGORIO XIII" f={f} en={730} y={115} size={80} fondo="#FFD23F" />}
        {/* 9: clímax, salto del 4 al 15 */}
        {f >= 868 && f < 987 && <Taco f={f} hojas={hojasSalto} y={540} escala={interpolate(f, [868, 900, 945, 960], [0.9, 1, 1, 1.12], cl)} />}
        {f >= 945 && f < 987 && <Sello t="¡ZAS!" f={f} en={945} x={800} y={250} size={110} rot={14} />}
        {/* 10: Santa Teresa */}
        {f >= 987 && f < 1169 && <Tarjeta f={f} en={987} titulo="SANTA TERESA DE JESÚS" filas={[
          {t: 'murió: noche del 4', en: 1010}, {t: '⬇', en: 1050, color: '#E8213A'}, {t: 'al día siguiente: 15', en: 1060},
          {t: 'fiesta: 15 de octubre', en: 1110, color: '#E8213A'}]} />}
        {/* 11-12: Inglaterra y el mito */}
        {f >= 1169 && f < 1462 && <Rotulo t="INGLATERRA · 1752" f={f} en={1169} y={110} size={78} fondo="#fff" />}
        {f >= 1169 && f < 1462 && <>
          <Cartel t="¡DEVOLVED-NOS 11 DÍAS!" x={300} y={560} f={f} en={1195} cae={1340} rot={-6} />
          <Cartel t="¡QUEREMOS NUESTROS DÍAS!" x={780} y={600} f={f} en={1225} cae={1346} rot={7} />
        </>}
        {f >= 1330 && f < 1462 && <Sello t="MITO" f={f} en={1330} y={560} size={200} />}
        <Bocadillo t="ERROR" x={POS.bit - 10} y={870} f={f} en={1316} hasta={1420} color="#E8213A" />
        <Bocadillo t="¡YO ESTABA ALLÍ!" x={POS.topo} y={870} f={f} en={1433} hasta={1470} />
        {/* 14: 1752 */}
        {f >= 1462 && f < 1540 && <Contador f={f} en={1462} dur={1} hasta={1752} etiqueta="¡HACE SIGLOS, TOPO!" y={340} />}
        {/* 15: bisiestos */}
        {f >= 1540 && f < 1676 && <Tarjeta f={f} en={1540} titulo="LO QUE SÍ QUEDÓ" filas={[
          {t: '1900 ✗ no bisiesto', en: 1585, color: '#E8213A'}, {t: '2000 ✓ bisiesto', en: 1630, color: '#16A34A'}]} />}
        {/* 16-17: vuelta al jueves 4 (bucle con el gancho) */}
        {f >= 1690 && <Taco f={f} hojas={[{f: 0, dia: 4}]} y={520} escala={interpolate(f, [1690, 1700], [0.6, 1], cl)} />}
        {f >= 1700 && f < 1752 && <div style={{position: 'absolute', left: 760, top: 210, fontFamily: 'Inter', fontWeight: 900,
          fontSize: 90, color: '#fff', transform: `translateY(${-(f - 1700) * 2}px) rotate(-10deg)`}}>Z<span style={{fontSize: 70}}>z</span></div>}
        {f >= 1762 && <Sello t="¡¿OTRA VEZ?!" f={f} en={1762} y={820} size={100} rot={-8} />}

        {/* mascotas */}
        {(['chispa', 'topo', 'bit'] as const).map((q) => {
          if (f < APARECE[q]) return null;
          const habla = l.quien === q && f <= l.f1 + 6; // baja un poco al frente
          const k = L.indexOf(l);
          const antes = k > 0 && L[k - 1].quien === q ? 1 : 0, ahora = l.quien === q ? 1 : 0;
          const t = spring({frame: f - l.f0 + 3, fps, config: {damping: 12, stiffness: 160}});
          const esc = 0.62 + 0.08 * (antes + (ahora - antes) * t);
          return (
            <Muneco key={q} diseno={DISENOS[q]} id={`s3${q}`} acciones={ACC[q]} envolvente={(envs as Record<string, number[]>)[q]}
              x={POS[q]} y={1555 + (habla ? 20 : 0)} escala={esc} espejo={q === 'bit'} />
          );
        })}

        <Subtitulo f={f} />
      </AbsoluteFill>
      <Audio src={staticFile('short-03/voz.wav')} />
    </AbsoluteFill>
  );
};
