// Short 25, segunda parte: del parabrisas que salta al aterrizaje y los tornillos. Mismo avión en corte que `piloto_planos.tsx`.
// Una idea por plano. Los datos salen del informe AAIB 1/92 (22 min, 81 pasajeros, 84 de 90 tornillos, 0,66 mm).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISENOS} from '../short/Muneco';
import {AUX2, Aire, Avion, Cabeza, Cam, Dib, Mano, T, Viento, circ, lin, tirones} from './piloto_planos';
import {Mascota, Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tramo} from './pintura';

const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
export const Texto: React.FC<{x: number; y: number; t: string; size: number; c?: string; borde?: number; g?: number; ancla?: 'middle' | 'start'}> = ({x, y, t, size, c = '#fff', borde = 16, g = 0, ancla = 'middle'}) => (
  <text {...fuente} transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`} fontSize={size} textAnchor={ancla} fill={c} stroke={T} strokeWidth={borde} strokeLinejoin="round" paintOrder="stroke">{t}</text>
);
/** golpe de dibujo animado: rayas que salen de un punto */
export const Golpe: React.FC<{x: number; y: number; f: number; r?: number; n?: number; c?: string}> = ({x, y, f, r = 90, n = 9, c = '#fff'}) => f < 0 || f > 8 ? null : (
  <g strokeLinecap="round">{Array.from({length: n}, (_, i) => { const w = (i / n) * Math.PI * 2 + 0.3, a = r + f * 16, b = a + 70 * (1 - f / 9); return [T, c].map((q, j) => <path key={`${i}${j}`} d={lin([x + Math.cos(w) * a, y + Math.sin(w) * a], [x + Math.cos(w) * b, y + Math.sin(w) * b])} stroke={q} strokeWidth={j ? 13 : 27} />); })}</g>
);
export const temblor = (f: number, a: number): [number, number] => (f < 0 || f > 9 ? [0, 0] : [Math.sin(f * 2.7) * a * (1 - f / 10), Math.cos(f * 3.3) * a * (1 - f / 10)]);
const AIRE_LIGERO: [number, number, number][] = [[250, 260, 0.9], [980, 520, 0.55]];

// ------------------------------------------------------------------ 5 · un segundo antes: todo en calma… y el cristal salta
const PUM = 56;
const Antes: React.FC<PropsPlano> = ({f}) => {
  const g = f - PUM, sale = g >= 0, k = tramo(f, PUM - 2, PUM + 5), [tx, ty] = temblor(g, 34), v = tramo(f, 30, PUM - 2);
  const u = Math.max(0, g) / 16;
  return (
    <Pintado><Aire f={f} id="e5" nubes={AIRE_LIGERO} vel={sale ? 40 : 14} />{sale && <Viento f={f} ys={[180, 420, 640, 1680]} vel={150} />}
      <Cam x={mez(410, 560, k) + tx} y={mez(1090, 860, k) + ty} z={mez(1.62 + f * 0.003, 1.14, k)} r={mez(0, 4, k)}>
        <Avion f={sale ? f : f * 0.2} id="b5" morro={1} hasta={1500} mandos={false} aux={[]} piloto={sale ? 'fuera' : 'sentado'} cristal={sale ? null : v} cop={sale ? {ojos: 'susto', boca: 'grito', mira: [-4, -9]} : null} tira={sale ? -250 + 290 * rebote(g, 0, 11) : 0} />
        {!sale && [[300, 1018], [356, 959], [412, 900]].map(([x, y], i) => { const q = f - (36 + i * 7); return q < 0 ? null : <g key={i} transform={`translate(${n1(x - 26 + q * 9)} ${n1(y - 30 - q * 17 + q * q * 0.6)}) rotate(${q * 40})`}><Dib o={6} q={[{d: 'M-14,-12 H14 L8,0 V26 H-8 V0 Z', c: '#C9D2E6'}]} /></g>; })}
        {sale && g < 20 && <g transform={`translate(${n1(330 + 1150 * u * u + 90 * u)} ${n1(930 - 700 * u + 60 * u * u)}) rotate(${n1(-46 + g * 12)}) scale(1.15)`}><Dib o={9} q={[{d: 'M-112,-66 L96,-74 L118,62 L-92,74 Z', c: '#8E9AB8'}]} /><path d="M-90,-46 L80,-53 L97,44 L-74,53 Z" fill="#D3F3FF" stroke={T} strokeWidth={6} strokeLinejoin="round" /></g>}
        <Golpe x={365} y={958} f={g} r={120} n={11} />
      </Cam></Pintado>
  );
};

// ------------------------------------------------------------------ 6 · la radio
export const Globo: React.FC<{x: number; y: number; w: number; h: number; e: number; cola: string; c?: string; children: React.ReactNode}> = ({x, y, w, h, e, cola, c = '#fff', children}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e.toFixed(3)})`}><Dib o={9} q={[{d: cola, c}, {d: `M${-w / 2 + 50},${-h / 2} H${w / 2 - 50} Q${w / 2},${-h / 2} ${w / 2},0 Q${w / 2},${h / 2} ${w / 2 - 50},${h / 2} H${-w / 2 + 50} Q${-w / 2},${h / 2} ${-w / 2},0 Q${-w / 2},${-h / 2} ${-w / 2 + 50},${-h / 2} Z`, c}]} />{children}</g>
);
const Radio: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Aire f={f} id="e6" nubes={[[250, 300, 0.9]]} /><Viento f={f} ys={[160, 1720]} />
    <Cam x={350} y={1290} z={2.05 + f * 0.004} r={Math.sin(f * 1.9) * 0.5}><Avion f={f} id="b6" morro={1} hasta={1500} tira={8} cop={{ojos: 'susto', boca: f % 8 < 5 ? 'grito' : 'o', giro: -8, mira: [-9, -2]}} /></Cam>
    <Globo x={350} y={330} w={600} h={210} e={rebote(f, 3, 13)} cola="M-40,80 L90,80 L92,330 Z" c="#FFE75A"><Texto x={0} y={34} t="¡MAYDAY!" size={104} c="#E2483D" borde={0} g={Math.sin(f * 1.7) * 1.5} /></Globo></Pintado>
);
const Sordo: React.FC<PropsPlano> = ({f}) => {
  const L = '¡TE OÍMOS!', q = f - 19;
  return (
    <Pintado><Aire f={f} id="e7" nubes={[[600, 330, 0.8]]} vel={50} />
      <Cam x={388} y={1262} z={2.3 + f * 0.003} r={Math.sin(f * 2.1) * 0.7}><Avion f={f} id="b7" morro={1} hasta={1500} tira={8} cop={{ojos: 'susto', boca: 'o', giro: 5 + Math.sin(f * 0.35) * 4, mira: [8, -8], oreja: true}} /></Cam>
      {/* la respuesta llega… y el viento se la lleva letra a letra */}
      <g opacity={1 - lim((q - 8) / 8)}><Globo x={390 + Math.max(0, q) * 6} y={360} w={680} h={210} e={rebote(f, 0, 9)} cola="M-250,80 L-120,90 L-300,200 Z"><g /></Globo></g>
      {L.split('').map((l, i) => { const w = Math.max(0, q - (9 - i) * 1.1), x = 118 + [0, 38, 96, 160, 190, 262, 290, 380, 452, 520][i]; return f < 5 ? null : <Texto key={i} x={x + w * w * 2.6} y={394 - w * 9 + Math.sin(w * 0.8 + i) * w * 3} t={l} size={90} c="#1E7FD0" borde={0} g={w * (i % 2 ? 11 : -9)} ancla="start" />; })}
      <Viento f={f} ys={q > -6 ? [200, 300, 400, 510, 640, 1600, 1740] : [240, 1700]} vel={190} /></Pintado>
  );
};

// ------------------------------------------------------------------ 7 y 8 · los auxiliares
const CINTURA: [number, number] = [-172, -132]; // el primero lo agarra por la cintura (AAIB, p. 3)
const Agarra: React.FC<PropsPlano> = ({f}) => {
  const g = f - 15, k = tramo(f, 9, 15), [tx, ty] = temblor(g, 20);
  return (
    <Pintado><Aire f={f} id="e8" nubes={AIRE_LIGERO} /><Viento f={f} ys={[210, 480]} />
      <Cam x={mez(690, 700, k) + tx} y={1050 + ty} z={1.5 + k * 0.22 + f * 0.001} r={3}>
        <Avion f={f} id="b8" morro={0} hasta={1500} tira={f < 15 ? 10 + f * 5.5 : 92 - 84 * rebote(f, 15, 30) + Math.sin(f * 0.9) * 4} mano={CINTURA} aux={[{dx: 430 * (1 - tramo(f, 0, 13)) - 80, llega: k, ojos: f < 15 ? 'susto' : 'fuerza', boca: f < 15 ? 'grito' : 'dientes'}]} />
        <Golpe x={545} y={1000} f={g} r={96} c="#FFE75A" /></Cam></Pintado>
  );
};
const Hielo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Aire f={f} id="e9" nubes={AIRE_LIGERO} vel={44} />
    <Cam x={672 + Math.sin(f * 3.1) * 2.4} y={1052} z={2.3 + f * 0.005} r={3}><Avion f={f} id="b9" morro={0} hasta={1500} tira={6} mano={CINTURA} aux={[{dx: -80, hielo: tramo(f, 3, 36), ojos: f > 20 ? 'susto' : 'fuerza', boca: 'dientes'}]} /></Cam>
    <Viento f={f} ys={[240, 620, 1290, 1660]} vel={170} />
    {Array.from({length: 22}, (_, i) => { const x = ((rnd(i) * 1500 + f * (26 + rnd(i + 5) * 26)) % 1500) - 200, y = 120 + rnd(i + 9) * 1650 + Math.sin(f * 0.3 + i) * 22; return <circle key={i} cx={n1(x)} cy={n1(y)} r={n1(6 + rnd(i + 2) * 9)} fill="#fff" opacity={0.92} />; })}</Pintado>
);
const Releva: React.FC<PropsPlano> = ({f}) => {
  const k = tramo(f, 6, 13), v = tramo(f, 11, 30);
  return (
    <Pintado><Aire f={f} id="e10" nubes={AIRE_LIGERO} /><Viento f={f} ys={[210, 480]} />
      <Cam x={820} y={1070} z={1.42 + f * 0.002} r={3}>
        <Avion f={f} id="b10" morro={0} hasta={1500} tira={6 + tramo(f, 12, 20) * 14} aux={[{...AUX2, dx: 360 * (1 - tramo(f, 0, 11)), llega: k}, {dx: 60 * k + 250 * v, llega: 1 - tramo(f, 11, 15), hielo: 1, ojos: 'susto', boca: 'o', suelto: f > 11}]} />
        <Golpe x={640} y={1070} f={f - 13} r={90} c="#FFE75A" /></Cam></Pintado>
  );
};
const Escurre: React.FC<PropsPlano> = ({f}) => {
  const k = tramo(f, 30, 38), [tx, ty] = temblor(f - 33, 26), t = 8 + 150 * k + Math.sin(f * 0.9) * 4;
  return (
    <Pintado><Aire f={f} id="e11" nubes={[[860, 250, 0.85], [120, 470, 0.55]]} vel={34} /><Viento f={f} ys={[170, 330, 640]} vel={150} />
      <Cam x={530 + tx} y={mez(900, 715, k) + ty} z={1.24 + f * 0.0012} r={4}>
        <Avion f={f} id="b11" morro={0} hasta={1500} tira={t} aux={[{...AUX2, ojos: f > 30 && f < 52 ? 'susto' : 'fuerza', boca: f > 30 && f < 52 ? 'grito' : 'dientes'}]} />
        <Golpe x={470} y={1010} f={f - 33} r={150} /></Cam></Pintado>
  );
};

// ------------------------------------------------------------------ 9 a 13 · ¿lo sueltan?
const TopoMira: React.FC<PropsPlano> = ({f, voz}) => (
  <>
    <Pintado><Aire f={f} id="e12" nubes={AIRE_LIGERO} />
      <Cam x={820} y={1130} z={1.34 + f * 0.003} r={2}><Avion f={f} id="b12" morro={0} hasta={1500} tira={90} aux={[{...AUX2, ojos: 'susto', boca: 'dientes'}]} /></Cam></Pintado>
    <AbsoluteFill><Mascota ade={20} diseno={DISENOS.topo} id="p9-topo" x={mez(1130, 842, tramo(f, -4, 7))} y={1425} escala={1.22} acciones={[{f: 0, accion: 'piensa', mira: [-1, -0.7]}]} {...(voz.topo ?? {})} /></AbsoluteFill>
  </>
);
const Inerte: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Aire f={f} id="e13" nubes={[[300, 300, 1.1]]} vel={44} /><Viento f={f} ys={[260, 520, 1500, 1690]} vel={150} />
    <Cam x={690} y={580} z={2.35 + f * 0.012} r={-8 + Math.sin(f * 0.9) * 0.5}><Avion f={f} id="b13" morro={0} hasta={1500} tira={90} inconsciente aux={[AUX2]} /></Cam></Pintado>
);
/** las manos, solas: resbalan pierna abajo hacia el pie */
const Manos: React.FC<PropsPlano> = ({f}) => {
  const a = tramo(f, 8, 20) * 0.45 + tramo(f, 42, 50) * 0.55;
  return (
    <Pintado><Aire f={f} id="e14" nubes={[[300, 330, 0.9]]} vel={44} /><Viento f={f} ys={[170, 420]} vel={140} />
      <Cam x={600 + Math.sin(f * 2.7) * 1.6} y={1000} z={1.95 + f * 0.006} r={3}><Avion f={f} id="b14" morro={0} hasta={1500} tira={86 + 24 * a} mano={[mez(-120, -36, a), mez(-90, -22, a)]} inconsciente mandos={false} aux={[AUX2]} /></Cam></Pintado>
  );
};
const Tobillos: React.FC<PropsPlano> = ({f}) => {
  const k = tramo(f, 18, 25), g = f - 25, [tx, ty] = temblor(g, 26);
  return (
    <Pintado><Aire f={f} id="e15" nubes={AIRE_LIGERO} /><Viento f={f} ys={[210, 420]} />
      <Cam x={760 + tx} y={1110 + ty} z={mez(1.5, 1.86, k) + f * 0.001} r={2}>
        <Avion f={f} id="b15" morro={0} hasta={1500} tira={mez(104, 50, tramo(f, 25, 34))} inconsciente mano={[-26, -14]} mandos={false} aux={[{...AUX2, asiento: true, llega: f < 18 ? 0.72 : mez(0.72, 1, k), ojos: 'fuerza', boca: 'dientes'}]} />
        <Golpe x={650} y={1075} f={g} r={104} n={11} c="#FFE75A" /></Cam></Pintado>
  );
};
/** el momento clave: las piernas se mueven solas */
const Patada: React.FC<PropsPlano> = ({f, voz}) => {
  const p = (a: number) => { const q = f - a; return q < 0 || q > 12 ? 0 : Math.sin((q / 12) * Math.PI) * 24; }, A = p(3) + p(24) + p(43), B = p(13) + p(33);
  return (
    <>
      <Pintado><Aire f={f} id="e16" nubes={AIRE_LIGERO} /><Viento f={f} ys={[210, 420]} />
        <Cam x={655} y={1128} z={1.66 + f * 0.003} r={2}>
          <Avion f={f} id="b16" morro={0} hasta={1500} tira={40} inconsciente mano={[-26, -14]} mandos={false} pat={[-A, -B]} aux={[{...AUX2, asiento: true, ojos: 'susto', boca: 'o'}]} />
          {[5, 26, 45].map((a) => <Golpe key={a} x={690} y={1010} f={f - a - 3} r={86} n={8} c="#FFE75A" />)}</Cam></Pintado>
      <AbsoluteFill><Mascota ade={12} diseno={DISENOS.chispa} id="p13-chispa" x={205} y={1430} escala={0.98} acciones={[{f: 0, accion: 'sorpresa', mira: [0.8, -0.8]}, {f: 22, accion: 'salta', mira: [0.8, -0.8]}]} {...(voz.chispa ?? {})} /></AbsoluteFill>
    </>
  );
};

// ------------------------------------------------------------------ 14 · vivo y en tierra
const Alivio: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Aire f={f} id="e17" nubes={AIRE_LIGERO} /><Viento f={f} ys={[210, 420]} />
    <Cam x={610} y={1070} z={1.16 + f * 0.0025} r={2}><Avion f={f} id="b17" morro={1} hasta={1500} tira={34} inconsciente mano={[-26, -14]} mandos={false} pat={[-Math.abs(Math.sin(f * 0.27)) * 17, -Math.abs(Math.cos(f * 0.27)) * 13]}
      cop={{ojos: f < 7 ? 'susto' : 'feliz', boca: f < 7 ? 'o' : 'sonrisa', suda: false, giro: 6}} aux={[{...AUX2, asiento: true, ojos: 'feliz', boca: 'sonrisa'}]} /></Cam></Pintado>
);
const Tierra: React.FC<{f: number; y: number; vel: number}> = ({f, y, vel}) => (
  <g>
    <g transform={`translate(${n1(((f * vel * 0.16) % 1500) - 160)} ${y})`}><Dib q={[{d: 'M-26,-10 L-18,-190 H18 L26,-10 Z', c: '#C9D2E6'}, {d: 'M-52,-190 H52 L64,-262 H-64 Z', c: '#8FD0F2'}, {d: 'M-70,-262 H70 V-286 H-70 Z', c: '#E2483D'}]} /></g>
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${n1(((i * 330 + 420 + f * vel * 0.3) % 1650) - 260)} ${y + 6})`}><Dib q={[{d: 'M-10,0 V-46 H10 V0 Z', c: '#8A5A44'}, {d: circ(0, -84, 54), c: '#3E9E58'}]} /></g>)}
    <rect x={-60} y={y} width={1200} height={900} fill="#7CC95A" /><rect x={-60} y={y + 44} width={1200} height={330} fill="#59617E" /><path d={`M-60,${y} H1140`} stroke={T} strokeWidth={9} /><path d={`M-60,${y + 44} H1140 M-60,${y + 374} H1140`} stroke={T} strokeWidth={9} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={((i * 260 + f * vel) % 1560) - 240} y={y + 196} width={150} height={26} rx={6} fill="#fff" />)}
  </g>
);
const Aproxima: React.FC<PropsPlano> = ({f, dur}) => {
  const k = lim(f / dur), z = 0.205;
  return (
    <Pintado><Aire f={f} id="e18" nubes={[[260, 620, 0.55], [900, 760, 0.45]]} vel={16} /><Tierra f={f} y={1290} vel={34} />
      <Cam x={2420} y={mez(3150, -120, 1 - Math.pow(1 - k, 1.35))} z={z} r={mez(-3, 3, k)}><Avion f={f} id="b18" morro={1} hasta={3520} tira={34} ruedas inconsciente mano={[-26, -14]} aux={[AUX2]} /></Cam></Pintado>
  );
};
const Ruedas: React.FC<PropsPlano> = ({f}) => {
  const g = f - 13, k = tramo(f, 0, 13), [tx, ty] = temblor(g, 40), z = 0.68;
  return (
    <Pintado><Aire f={f} id="e19" nubes={[[260, 300, 0.7]]} vel={18} /><Tierra f={f} y={1190} vel={70} />
      <Cam x={800 + tx} y={mez(1530, 1366, k) + ty} z={z} r={mez(5, 0, k)}><Avion f={f} id="b19" morro={1} hasta={1800} tira={34} ruedas inconsciente mano={[-26, -14]} cop={{ojos: 'fuerza', boca: 'dientes'}} aux={[AUX2]} /></Cam>
      {g >= 0 && Array.from({length: 9}, (_, i) => { const q = g * 0.9 - i * 0.8; return q < 0 ? null : <g key={i} opacity={lim(1.5 - q / 12)}><Dib o={7} q={[{d: circ(500 + q * (20 + i * 5), 1296 - q * (3 + (i % 3) * 5), 26 + q * 5), c: '#fff'}]} /></g>; })}</Pintado>
  );
};

// ------------------------------------------------------------------ 15 a 17 · por qué saltó
const TopoPregunta: React.FC<PropsPlano> = ({f, voz}) => (
  <>
    <Pintado><Aire f={f} id="e20" nubes={[[260, 300, 0.8], [900, 560, 0.5]]} vel={3} />
      <Cam x={520} y={1010} z={1.3 + f * 0.002} r={0}><Avion f={0} id="b20" morro={1} hasta={1500} piloto="no" aux={[]} cop={null} mandos={false} vacio />
        <path d="M200,1082 L464,802 L500,836 L236,1114 Z" fill={f % 16 < 10 ? '#FFFFFF66' : 'none'} stroke={T} strokeWidth={15} strokeDasharray="34 24" strokeLinejoin="round" /><path d="M200,1082 L464,802 L500,836 L236,1114 Z" fill="none" stroke="#FFE75A" strokeWidth={8} strokeDasharray="34 24" strokeLinejoin="round" />
      </Cam><g transform={`translate(250 ${n1(520 + Math.sin(f * 0.3) * 10)}) scale(${rebote(f, 4, 16).toFixed(3)})`}><Texto x={0} y={90} t="?" size={300} c="#FFE75A" borde={34} g={-8 + Math.sin(f * 0.25) * 5} /></g></Pintado>
    <AbsoluteFill><Mascota ade={14} diseno={DISENOS.topo} id="p15-topo" x={800} y={1425} escala={1.24} acciones={[{f: 0, accion: 'piensa', mira: [-0.9, -0.8]}]} {...(voz.topo ?? {})} /></AbsoluteFill>
  </>
);
const Taller: React.FC<PropsPlano> = ({f}) => {
  const g = Math.sin(f * 0.75) * 16;
  return (
    <Pintado>
      <rect width={1080} height={1920} fill="#39407A" /><rect y={1500} width={1080} height={420} fill="#2B3060" />
      <g><rect x={90} y={150} width={900} height={430} rx={26} fill="#141A3C" stroke={T} strokeWidth={16} /><circle cx={790} cy={300} r={74} fill="#FFF1B8" /><circle cx={824} cy={278} r={62} fill="#141A3C" />{[[200, 260], [330, 420], [470, 230], [610, 460], [900, 480]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#fff" />)}<path d="M390,150 V580 M690,150 V580" stroke={T} strokeWidth={14} /></g>
      <Cam x={330} y={1060} z={1.42 + f * 0.002}><Avion f={0} id="b21" morro={0} hasta={1500} piloto="no" cristal={0} aux={[]} cop={null} mandos={false} vacio />
        {/* escalera y mecánico, de espaldas al pasaje: mira a la derecha */}
        <Dib q={[{d: 'M70,1240 L10,1760 M200,1240 L250,1760', c: '#F7C548', w: 24}, {d: 'M52,1380 H216 M34,1510 H228 M20,1640 H240', c: '#F7C548', w: 20}]} />
        <Dib q={[{d: lin([120, 1130], [126, 1236], [122, 1362]), c: '#C96A28', w: 60}, {d: lin([160, 1130], [188, 1226], [176, 1362]), c: '#F08A3C', w: 60}, {d: 'M80,930 Q136,890 188,934 L196,1156 H92 Z', c: '#F08A3C'}]} />
        <g transform="translate(140 838) scale(-1 1)"><Cabeza x={0} y={0} esc={0.92} piel="#D99C6E" pelo="#33232A" estilo="corto" ojos="calma" boca="sonrisa" mira={[-7, 3]} f={f} /><Dib o={7} q={[{d: 'M-66,-30 Q-60,-88 0,-88 Q62,-88 62,-26 Z', c: '#2F6FC0'}, {d: 'M-66,-30 L-104,-18 L-60,-14 Z', c: '#2F6FC0'}]} /></g>
        <g transform={`translate(300 975) rotate(${n1(46)})`}><Dib o={6} q={[{d: 'M-60,-9 H8 V9 H-60 Z', c: '#C9D2E6'}, {d: 'M-128,-20 H-58 V20 H-128 Z', c: '#E2483D'}]} /><path d={`M-112,${n1(-g / 2)} H-74`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>
        <Dib q={[{d: lin([150, 970], [176, 1010], [214, 906]), c: '#F08A3C', w: 40}]} /><Mano x={222} y={892} g={-48 + g} piel="#D99C6E" e={1} />
      </Cam></Pintado>
  );
};
const MARCO: [number, number][] = [[190, 560], [890, 560], [968, 1210], [112, 1210]];
const puntoMarco = (u: number): [number, number] => {
  const L = MARCO.map((p, i) => { const q = MARCO[(i + 1) % 4]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), tot = L.reduce((a, b) => a + b, 0); let d = u * tot;
  for (let i = 0; i < 4; i++) { if (d <= L[i]) { const p = MARCO[i], q = MARCO[(i + 1) % 4], k = d / L[i]; return [mez(p[0], q[0], k), mez(p[1], q[1], k)]; } d -= L[i]; }
  return MARCO[0];
};
/** los 90 tornillos del parabrisas: 84 se ponen rojos (los otros 6 tampoco eran los buenos: quedan grises) */
const Tornillos: React.FC<PropsPlano> = ({f}) => {
  const n = Math.round(84 * tramo(f, 12, 52)); let rojo = 0;
  return (
    <Pintado><rect width={1080} height={1920} fill="#FFC23D" /><path d="M0,1500 L1080,1300 V1920 H0 Z" fill="#FFB01F" />
      <g transform={`translate(540 885) scale(${n1(1)}) scale(${(1 + f * 0.0007).toFixed(4)}) translate(-540 -885)`}>
        <path d="M150,500 H930 Q960,500 966,530 L1030,1240 Q1034,1272 1000,1272 H80 Q46,1272 50,1240 L114,530 Q120,500 150,500 Z" fill="#8E9AB8" stroke={T} strokeWidth={18} strokeLinejoin="round" />
        <path d="M244,622 H836 L892,1148 H188 Z" fill="#BFEBFF" stroke={T} strokeWidth={14} strokeLinejoin="round" /><path d="M300,1090 L420,680 M390,1090 L480,790" stroke="#fff" strokeWidth={26} strokeLinecap="round" opacity={0.75} />
        {Array.from({length: 90}, (_, i) => { const [x, y] = puntoMarco((i + 0.5) / 90), malo = i % 15 !== 7, idx = malo ? rojo++ : -1, on = malo && idx < n, q = on ? 1 + 0.6 * Math.max(0, 1 - (n - idx) / 6) : 1; return <g key={i} transform={`translate(${n1(x)} ${n1(y)}) scale(${q.toFixed(2)})`}><circle r={13} fill={on ? '#FF3B30' : '#E8ECF6'} stroke={T} strokeWidth={6} /></g>; })}
        <Texto x={540} y={960} t={`${n}`} size={330} c={n >= 84 ? '#FF3B30' : '#FFE75A'} borde={36} /><Texto x={540} y={1086} t="DE 90 TORNILLOS" size={66} borde={18} />
      </g></Pintado>
  );
};
/** tornillo a escala: `d` = diámetro en px; el paso de rosca es el mismo en los dos, como en los de verdad */
const Tornillo: React.FC<{x: number; y: number; d: number; l: number; c: string; hueco?: boolean}> = ({x, y, d, l, c, hueco}) => {
  const w = d / 2, dibujo = `M${-d * 0.86},0 H${d * 0.86} L${w},${d * 0.36} V${l - 26} L${w - 26},${l} H${-w + 26} L${-w},${l - 26} V${d * 0.36} Z`;
  return <g transform={`translate(${n1(x)} ${n1(y)})`}>{hueco ? <path d={dibujo} fill="#4ECB7133" stroke={T} strokeWidth={9} strokeDasharray="30 22" strokeLinejoin="round" /> : <><Dib o={11} q={[{d: dibujo, c}]} />{Array.from({length: Math.floor((l - d * 0.36 - 60) / 46)}, (_, i) => <path key={i} d={`M${n1(-w + 6)},${n1(d * 0.36 + 44 + i * 46)} L${n1(w - 6)},${n1(d * 0.36 + 22 + i * 46)}`} stroke={T} strokeWidth={8} opacity={0.75} strokeLinecap="round" />)}<path d={`M${-d * 0.3},14 H${d * 0.3}`} stroke={T} strokeWidth={14} strokeLinecap="round" /></>}</g>;
};
const Hueco: React.FC<PropsPlano> = ({f}) => {
  const q = Math.max(0, f - 20), y = 640 + Math.sin(f * 1.4) * 6 - q * q * 3.1, x = 540 + Math.sin(f * 1.9) * 20;
  return (
    <Pintado><rect width={1080} height={1920} fill="#7CC7F2" /><rect y={1330} width={1080} height={600} fill="#F9D59C" />
      {[250, 540, 830].map((a, i) => { const u = (f * 1.4 + i * 9) % 26; return <g key={a} opacity={lim(1.4 - u / 20)}><Dib o={9} q={[{d: lin([a - 54, 1610 - u * 9], [a, 1556 - u * 9], [a + 54, 1610 - u * 9]), c: '#FF6A3D', w: 26}]} /></g>; })}
      <Tornillo x={x} y={y} d={258} l={640} c="#FF5A4D" />
      <Dib o={11} q={[{d: 'M-60,830 H330 L390,900 V1330 H-60 Z', c: '#8E9AB8'}, {d: 'M1140,830 H750 L690,900 V1330 H1140 Z', c: '#8E9AB8'}]} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M392,${934 + i * 44} l-26,14 M688,${934 + i * 44} l26,14`} stroke={T} strokeWidth={8} strokeLinecap="round" />)}</Pintado>
  );
};
const Milimetro: React.FC<PropsPlano> = ({f}) => {
  const k = tramo(f, 13, 22), D = 380, d = 380 * (4.11 / 4.78), y = 640;
  return (
    <Pintado><rect width={1080} height={1920} fill="#2F6FC0" /><path d="M0,1500 L1080,1300 V1920 H0 Z" fill="#265CA6" />
      <g opacity={1 - k}><Tornillo x={280} y={y} d={D * 0.8} l={640} c="#4ECB71" /></g>
      {k > 0 && <g opacity={k}><Tornillo x={540} y={y} d={D} l={700} c="#4ECB71" hueco /><rect x={540 - D / 2} y={y + D * 0.36} width={(D - d) / 2} height={700 - D * 0.36 - 26} fill={f % 10 < 7 ? '#FF3B30' : '#fff'} /><rect x={540 + d / 2} y={y + D * 0.36} width={(D - d) / 2} height={700 - D * 0.36 - 26} fill={f % 10 < 7 ? '#FF3B30' : '#fff'} /></g>}
      <Tornillo x={mez(800, 540, k)} y={y} d={mez(d * 0.8, d, k)} l={mez(640, 700, k)} c="#FF5A4D" /></Pintado>
  );
};
/** 18 · las manos que no sueltan → se abre hasta el fotograma 0 */
const Final: React.FC<PropsPlano> = ({f}) => {
  const k = tramo(f, 10, 46);
  return (
    <Pintado><Aire f={f} id="e25" nubes={[[860 - 26 * 0.85 * 92, 250, 0.85], [120 - 26 * 0.55 * 92 + 1620, 470, 0.55]]} /><Viento f={f} ys={[170, 380, 700]} />
      <Cam x={mez(660, 552, k)} y={mez(1070, 930, k)} z={Math.exp(mez(Math.log(2.5), Math.log(1.1), k))} r={4 + Math.sin(f * 1.9) * 0.4}><Avion f={f} id="b25" morro={0} hasta={1500} tira={tirones((f % 46) - 6) * 0.6} /></Cam></Pintado>
  );
};
/** portada: la imagen del gancho, bajada para dejar el cielo al texto (regla 11) */
const Portada: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Aire f={f} id="e26" nubes={[[190, 1000, 0.8], [960, 780, 0.6]]} /><Viento f={f} ys={[830, 1010, 1240]} />
    <Cam x={556} y={508} z={1.05} r={4}><Avion f={8} id="b26" morro={0} hasta={1500} tira={34} vacio /></Cam></Pintado>
);

export const PLANOS_PILOTO_2: Record<string, React.FC<PropsPlano>> = {
  piloto_antes: Antes, piloto_radio: Radio, piloto_sordo: Sordo, piloto_agarra: Agarra, piloto_hielo: Hielo, piloto_releva: Releva, piloto_escurre: Escurre, piloto_topo: TopoMira, piloto_inerte: Inerte,
  piloto_manos: Manos, piloto_tobillos: Tobillos, piloto_patada: Patada, piloto_alivio: Alivio, piloto_aproxima: Aproxima, piloto_ruedas: Ruedas, piloto_pregunta: TopoPregunta, piloto_taller: Taller,
  piloto_tornillos: Tornillos, piloto_hueco: Hueco, piloto_milimetro: Milimetro, piloto_final: Final, piloto_portada: Portada};
