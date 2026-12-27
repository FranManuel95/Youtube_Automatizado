// Short 32: planos del vuelo, la caída y el encuentro con los policías. Al final, la misma frontera del principio, pero ya se sabe de qué lado.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AGENTE_Q, AMA, AMIGO, AMIGO_R, Agente, Amigo, BOCA_Y, Base, Bosque, Caida, Cielo, CocheFrente, Dib, DePie, Faros, Frontera, Globo, GorraP, H11, H15, H2, H5, HIERRO, HIERRO2, Haz, Llama, MAMA1, MAMA2, Nene, OCHO, PETER, PETER_R, Peter, Pino, RETAL, Sitio, Suelo, T, Tela, Texto, Torre, Valla, circ, lin} from './globo_set';
import {Persona} from './hielo_set';
import {Medio} from './niagara_set';
import {Cam, Mano} from './piloto_planos';
import {DISENOS} from '../short/Muneco';
import {Mascota, Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const NADA = <g />;
const tiembla = (f: number, a = 3): [number, number] => [Math.sin(f * 1.9) * a, Math.cos(f * 2.3) * a];

// ------------------------------------------------------------------ 13 · «Una cuerda no se suelta. El globo se inclina…»
/** la cuerda tensa en su estaca: la mano tira y no sale */
const Cuerda: React.FC<PropsPlano> = ({f}) => { const t = Math.sin(f * 1.7) * 5, k = tramo(f, 0, 40), tira = Math.max(0, Math.sin(f * 0.45)) * 26; return (
  <Pintado><Cielo id="d1" /><Bosque y={1180} e={0.95} s={5} c="#34609A" /><Suelo y={1300} c="#2F6B78" />
    <g transform="translate(600 -140) rotate(14) scale(1.15)"><Dib o={11} q={[{d: 'M-700,0 H480 V56 H-700 Z', c: HIERRO}]} /></g>
    <Dib o={9} q={[{d: `M610,20 Q${n1(560 + t)},700 420,1330`, c: '#F4EBD6', w: 34}]} /><g stroke="#C9B48A" strokeWidth={7}>{Array.from({length: 22}, (_, i) => { const u = i / 22, x = (1 - u) * (1 - u) * 610 + 2 * u * (1 - u) * 560 + u * u * 420, y = 20 * (1 - u) * (1 - u) + 2 * u * (1 - u) * 700 + u * u * 1330; return <path key={i} d={`M${n1(x - 14)},${n1(y + 9)} l28,-18`} />; })}</g>
    <g transform={`translate(420 1330) rotate(${n1(-12 + k * 7 + t * 0.3)})`}><Dib o={12} q={[{d: 'M-34,-110 H34 L26,250 L0,330 L-26,250 Z', c: '#A5673F'}]} /><Dib o={9} q={[0, 1, 2].map((i) => ({d: `M-54,${-30 + i * 34} Q0,${-6 + i * 34} 54,${-34 + i * 34}`, c: '#F4EBD6', w: 28}))} /></g><Dib o={10} q={[{d: 'M250,1480 Q300,1400 420,1410 Q550,1400 610,1490 Z', c: '#23586A'}]} />
    <g transform={`translate(${n1(tira)} ${n1(-tira * 0.7)})`}><Dib o={12} q={[{d: lin([1240, 860], [640, 1120]), c: AMIGO.camisa, w: 180}, {d: lin([680, 1100], [570, 1150]), c: AMIGO.piel, w: 118}]} /><g transform="translate(500 1186) scale(3)"><Mano x={0} y={0} g={160} piel={AMIGO.piel} /></g></g>
    {f % 13 < 5 && <g stroke="#fff" strokeWidth={17} strokeLinecap="round"><path d="M250,1230 l-70,-40 M300,1130 l-44,-66 M230,1340 l-84,4" /></g>}</Pintado>
); };
/** todo se vence hacia un lado: la gente resbala y la llama se acerca a la tela */
const Inclina: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 2, dur - 8), g = mez(2, 27, k), w = Math.sin(f * 0.8) * 6; const [a, b] = OCHO('cae', f, {manos: [[-150, -30], [96, -150]]}); const res = (s: Sitio): Sitio => ({...s, x: s.x + 40 * k, g: -g * 0.45}); return (
  <Pintado><Cam x={560} y={960} z={1}><Cielo id="d2" /><Bosque y={1500} e={0.95} s={5} c="#34609A" /><Suelo y={1560} c="#2F6B78" />
    <path d={lin([330, 1250 - 60 * k], [170, 1600])} stroke={T} strokeWidth={24} /><path d={lin([330, 1250 - 60 * k], [170, 1600])} stroke="#F4EBD6" strokeWidth={12} />
    <Globo f={f} id="d2g" x={600} y={1330 - k * 40} e={0.92} g={g + w * 0.2} lado={-0.32 * k} floja={0.12} llama={1.15} gente={[a.map(res), b.map(res)]} neneG={{ojos: 'cerrados', boca: 'grito'}} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 14 · «¡y la tela se prende!»
const Lengua: React.FC<{f: number; x: number; y: number; h: number; s: number}> = ({f, x, y, h, s}) => <Llama f={f + s * 9} x={x} y={y} h={h} w={h * 0.62} s={s} o={9} />;
const Arde: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 26), [tx, ty] = tiembla(f, 5); const [a, b] = OCHO('cae', f, {gesto: {ojos: 'susto', boca: 'grito', mira: [2, -10]}}); const arriba = (s: Sitio): Sitio => ({...s, gesto: {...s.gesto, ojos: 'susto', mira: [2, -10]}}); return (
  <Pintado><Cam x={560 + tx} y={960 + ty} z={1.06}><Cielo id="d3" a="#3A2A86" b="#C06A8A" />
    <Globo f={f} id="d3g" x={560} y={1450} e={1.18} g={15} lado={-0.22} floja={0.1} llama={1.25} gente={[a.map(arriba), b.map(arriba)]} neneG={{ojos: 'cerrados', boca: 'grito'}} />
    {[[430, 190, 0.8, 16, -12], [560, 210, 0.75, 18, 6], [480, 330, 0.95, 12, -10], [610, 350, 0.8, 13, 8], [520, 470, 1.05, 8, -8], [650, 480, 0.85, 9, 10], [590, 600, 1.05, 4, -4], [690, 640, 0.8, 5, 10], [640, 730, 0.9, 0, 0]].map(([x, y, e, t, g], i) => <g key={i} transform={`translate(${x + 30} ${y}) rotate(${g})`}><Llama f={f + i * 9} x={0} y={0} h={420 * e * lim((f - t) / 7) * (0.75 + 0.25 * k)} w={230 * e} s={i} o={8} /></g>)}
    {Array.from({length: 14}, (_, i) => { const u = (rnd(i) + f * 0.02) % 1; return <circle key={i} cx={n1(400 + rnd(i + 3) * 500 + Math.sin(f * 0.2 + i) * 30)} cy={n1(700 - u * 800)} r={n1(9 * (1 - u) + 3)} fill="#FF8A2B" stroke={T} strokeWidth={4} />; })}</Cam></Pintado>
); };

// ------------------------------------------------------------------ 15 · «Lo apagan. Suben. Dos mil metros.»
const Apagan: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 18); return (
  <Pintado><Cielo id="d4" a="#3A2A86" b="#A07AD0" /><g transform="translate(560 330) rotate(8)"><Tela f={f} id="d4t" luz={0.5} floja={0.08} alto={1700} radio={820} /></g>
    {[[430, 330], [600, 210], [760, 320]].map(([x, y], i) => <Lengua key={i} f={f} x={x} y={y} h={mez(400, 0, lim(k * 1.4 - i * 0.18))} s={i} />)}
    <Amigo f={f} x={470} y={1290} e={1.9} flip={-1} gesto={{ojos: 'fuerza', boca: 'dientes'}} giro={-10} manos={[[-128, -120], [-60, 40]]} />
    <Dib o={12} q={[{d: lin([700, 1180], [640, 1010]), c: '#3A3468', w: 26}]} /><g transform="translate(610 1300) rotate(14)"><Dib o={12} q={[{d: 'M-66,-130 Q-66,-190 0,-190 Q66,-190 66,-130 V170 H-66 Z', c: '#E2483D'}, {d: 'M-30,-190 V-226 H30 V-190 Z', c: HIERRO2}]} /><path d="M-40,-60 H40 V20 H-40 Z" fill="#FFFFFF" stroke={T} strokeWidth={8} /></g>
    <Dib o={9} q={Array.from({length: 20}, (_, i) => { const u = ((i / 20 + f * 0.05) % 1); return {d: circ(mez(660, 600 + (rnd(i) - 0.5) * 460, u), mez(980, 230 + (rnd(i + 4) - 0.5) * 160, u), 20 + u * 92), c: i % 3 ? '#FFFFFF' : '#E6EAFB'}; })} />
    <g transform="translate(622 1010) scale(2)"><Mano x={0} y={0} g={-70} piel={AMIGO.piel} /></g></Pintado>
); };
/** sube y sube: el suelo queda abajo y pasa entre las nubes. Cota de 2.000 metros */
const Sube: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 34); return (
  <Pintado><Cielo id="d5" luna={[190, 620]} r={84} f={f} /><g transform={`translate(0 ${n1(mez(-560, 190, k))})`}><Bosque y={1880} e={0.42} s={5} c="#34609A" /><Suelo y={1900} c="#2F6B78" /></g>
    <Globo f={f} id="d5g" fino x={560} y={mez(1560, 1270, k)} e={0.4} g={Math.sin(f * 0.1) * 2} floja={0.03} llama={1} agujero gente={OCHO('mira', f)} neneG={{ojos: 'calma', boca: 'o'}} />
    <g transform={`translate(540 330) scale(${rebote(f, 14, 24).toFixed(3)})`}><Texto x={0} y={0} t="2.000 METROS" size={116} c="#FFFFFF" borde={36} /></g><Dib o={8} q={Array.from({length: 11}, (_, i) => ({d: circ(-60 + i * 122, 1660 + mez(-900, 60, k) * 0.9 + rnd(i) * 40, 100 + rnd(i + 2) * 40), c: '#8D93EA'}))} /></Pintado>
); };

// ------------------------------------------------------------------ 16 · «Pero hay un agujero arriba. Y el gas se gasta.»
/** la coronilla del globo, rota: el aire caliente se escapa por ahí */
const Agujero: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.003}><Cielo id="d6" luna={[880, 290]} r={70} /><g transform="translate(540 3150)"><Tela f={f} id="d6t" floja={0.05} alto={2400} radio={980} /></g>
    <Dib o={13} q={[{d: 'M330,880 L420,800 L480,850 L560,770 L640,840 L740,800 L770,900 L690,960 L640,930 L560,1000 L470,940 L400,970 Z', c: '#3A2668'}]} /><path d="M330,880 L250,1000 M770,900 L850,1010 M560,1000 L548,1140 M420,800 L372,744" stroke={T} strokeWidth={14} strokeLinecap="round" /><Dib o={10} q={[{d: 'M770,900 L880,850 L850,960 Z', c: RETAL[0]}, {d: 'M330,880 L236,820 L286,930 Z', c: RETAL[1]}]} />
    <g fill="none" strokeLinecap="round">{[430, 550, 670].map((x, i) => <g key={x}>{([[T, 40], ['#FFD9B0', 22]] as [string, number][]).map(([c, w]) => <path key={c} d={`M${x},860 q${n1(60 * Math.sin(f * 0.3 + i))},-130 0,-250 t0,-250`} stroke={c} strokeWidth={w} strokeDasharray="200 90" strokeDashoffset={n1(-f * 17 - i * 90 + 0)} transform={`translate(0 0)`} />)}</g>)}</g></Cam></Pintado>
);
/** la aguja del manómetro cae a cero */
const Aguja: React.FC<PropsPlano> = ({f, dur}) => { const k = mez(0.42, 0.04, tramo(f, 2, dur - 6)), a = (-215 + 250 * k + Math.sin(f * 1.9) * 2) * 0.01745, p = (g: number, r: number): [number, number] => [Math.cos(g * 0.01745) * r, Math.sin(g * 0.01745) * r], arco = (g0: number, g1: number, r: number) => `M${p(g0, r).map(n1).join(',')} A${r},${r} 0 ${g1 - g0 > 180 ? 1 : 0} 1 ${p(g1, r).map(n1).join(',')}`; return (
  <Pintado><rect width={1080} height={1920} fill="#2F42B0" /><Dib o={14} q={[{d: 'M240,1220 Q240,1080 400,1080 H680 Q840,1080 840,1220 V2100 H240 Z', c: HIERRO}, {d: 'M480,1000 H600 V1090 H480 Z', c: HIERRO2}]} /><path d="M330,1420 H750" stroke="#C9D0E6" strokeWidth={30} strokeLinecap="round" />
    <g transform={`translate(540 700) rotate(${n1(Math.sin(f * 1.5) * 0.8)})`}><Dib o={15} q={[{d: circ(0, 0, 350), c: HIERRO2}, {d: circ(0, 0, 296), c: '#FFFFFF'}]} /><path d={arco(-215, -152, 226)} stroke="#E2483D" strokeWidth={60} fill="none" /><path d={arco(-148, 35, 226)} stroke="#C9D0E6" strokeWidth={60} fill="none" />
      <g stroke={T} strokeWidth={13} strokeLinecap="round">{Array.from({length: 9}, (_, i) => <path key={i} d={lin(p(-215 + i * 31.25, 262), p(-215 + i * 31.25, 200))} />)}</g><path d={lin([-Math.cos(a) * 50, -Math.sin(a) * 50], [Math.cos(a) * 218, Math.sin(a) * 218])} stroke={T} strokeWidth={28} strokeLinecap="round" /><circle r={36} fill="#E2483D" stroke={T} strokeWidth={13} /><Texto x={0} y={196} t="GAS" size={92} c={T} borde={1} /></g></Pintado>
); };

// ------------------------------------------------------------------ 17-18 · «Abajo, los focos de la frontera.» · «Que no miren arriba…»
/** desde arriba: la franja de la frontera y los focos barriendo */
const Focos: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.06} r={-13}><rect x={-600} y={-400} width={1010} height={2800} fill="#3A3878" /><rect x={690} y={-400} width={1200} height={2800} fill="#23606E" />
    {Array.from({length: 26}, (_, i) => { const izq = i % 2, x = izq ? -260 + rnd(i) * 600 : 760 + rnd(i) * 480, y = -260 + (i / 26) * 2500; return <Dib key={i} o={7} q={[{d: circ(x, y, 58 + rnd(i + 3) * 30), c: izq ? '#4A5A9A' : '#2F8A84'}, {d: circ(x, y, 26), c: izq ? '#5E70B4' : '#48A69C'}]} />; })}
    <Dib o={9} q={[{d: 'M410,-400 H690 V2400 H410 Z', c: '#E9D8B8'}]} /><g stroke="#C9B48A" strokeWidth={9}>{Array.from({length: 40}, (_, i) => <path key={i} d={`M440,${-380 + i * 70} H660`} />)}</g>{[410, 690].map((x) => <g key={x}><path d={`M${x},-400 V2400`} stroke={T} strokeWidth={30} /><path d={`M${x},-400 V2400`} stroke="#DAD7EC" strokeWidth={14} strokeDasharray="44 14" /></g>)}
    {/* el globo, a vista de pájaro */}
    {[[300, 420, 0.055, 0], [300, 1120, 0.07, 2], [300, 1820, 0.05, 4]].map(([x, y, v, d], i) => { const g = Math.sin(f * v * 1.6 + d) * 46 + (i % 2 ? 12 : -8); return <g key={i}><g transform={`translate(${x} ${y}) rotate(${n1(g)})`}><path d="M0,-20 L760,-130 A150,150 0 0 1 760,130 L0,20 Z" fill="#FFF9E6" opacity={0.6} /></g><Dib o={9} q={[{d: `M${x - 64},${y - 64} h128 v128 h-128 Z`, c: '#8B84AE'}, {d: circ(x, y, 30), c: '#FFFFFF'}]} /></g>; })}
    <g transform={`translate(${n1(330 + f * 7)} ${n1(860 - f * 1.5)}) rotate(${f * 0.8})`}>{Array.from({length: 24}, (_, i) => { const n = i % 12, r1 = i < 12 ? 190 : 100, a = n * 30, c = Math.cos(0.5236) * r1, s = Math.sin(0.5236) * r1; return <path key={i} d={`M0,0 L${r1},0 A${r1},${r1} 0 0 1 ${n1(c)},${n1(s)} Z`} transform={`rotate(${a})`} fill={RETAL[(n * 3 + (i < 12 ? 0 : 4)) % 8]} stroke={T} strokeWidth={8} />; })}<circle r={34} fill="#3A2668" stroke={T} strokeWidth={8} /></g></Cam></Pintado>
);
/** los ocho, agachados y quietos; los focos barren justo por debajo y no los alcanzan (así fue: guion.md) */
const Rozan: React.FC<PropsPlano> = ({f, dur}) => { const g = mez(-128, -56, f / dur); const [a, b] = OCHO('quieto', f, {manos: [[-60, 100], [70, 110]], gesto: {ojos: 'susto', boca: 'floja', mira: [mez(-8, 8, f / dur), 9]}}); const agacha = (s: Sitio): Sitio => ({...s, manos: [[-60, 96], [62, 100]]}); return (
  <Pintado><Cam x={540} y={960} z={1.03}><Cielo id="d8" /><Globo f={f} id="d8g" x={540} y={1240} e={1.2} g={Math.sin(f * 0.1) * 1.5} floja={0.1} llama={0.3} gente={[a.map(agacha), b.map((s, i) => (i ? agacha(s) : s))]} neneG={{ojos: 'cerrados', boca: 'floja'}} />
    <defs><linearGradient id="d8h" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0.3" stopColor="#FFF9E6" stopOpacity="0.85" /><stop offset="1" stopColor="#FFF9E6" stopOpacity="0" /></linearGradient></defs>
    {[[300, 2320, g + 6], [860, 2360, -180 - g], [560, 2340, -90 + (g + 92) * 0.5]].map(([x, y, a], i) => <path key={i} d="M0,-24 L1000,-170 V170 L0,24 Z" fill="url(#d8h)" transform={`translate(${x} ${y}) rotate(${n1(a)})`} />)}</Cam></Pintado>
); };
/** el único plano de Chispa y Topo: escondidos detrás de una nube */
const Nube18: React.FC<PropsPlano> = ({f, voz}) => (
  <AbsoluteFill><Pintado><Cielo id="d9" luna={[860, 330]} f={f} /><Haz x={200} y={2300} g={mez(-116, -66, lim(f / 42))} largo={2700} ancho={6} o={0.5} /></Pintado>
    <AbsoluteFill><Mascota ade={12} diseno={DISENOS.topo} id="d9-topo" x={760} y={1390} escala={1.3} acciones={[{f: 0, accion: 'triste', mira: [-0.7, 0.7]}]} {...(voz.topo ?? {})} /></AbsoluteFill>
    <AbsoluteFill><Mascota ade={4} diseno={DISENOS.chispa} id="d9-chispa" x={335} y={1390} escala={1.2} acciones={[{f: 0, accion: 'triste', mira: [0.6, 0.8]}]} {...(voz.chispa ?? {})} /></AbsoluteFill>
    <Pintado><Dib o={11} q={[...[60, 220, 390, 560, 730, 900, 1040].map((x, i) => ({d: circ(x, 1470 + (i % 2) * 34 + Math.sin(f * 0.1 + i) * 5, 140 + (i % 3) * 16), c: '#A9B0F4'})), {d: 'M-60,1490 H1140 V2000 H-60 Z', c: '#A9B0F4'}]} /><path d="M120,1420 q90,-90 190,-16 M470,1390 q100,-96 210,0 M830,1410 q80,-76 170,-6" stroke="#DDE0FF" strokeWidth={20} fill="none" strokeLinecap="round" /></Pintado></AbsoluteFill>
);

// ------------------------------------------------------------------ 19 · «Y la llama… se apaga.»
/** las caras miran arriba: la llama tose; la luz se va de sus caras */
const Apaga: React.FC<PropsPlano> = ({f: f0}) => { const f = f0 - 20, v = f < 0 ? 0.8 + 0.06 * Math.sin(f * 0.9) : f < 8 ? 0.75 - f * 0.05 : f < 14 ? 0.2 : f < 20 ? 0.5 : f < 27 ? 0.13 : f < 32 ? 0.28 : f < 41 ? 0.1 : 0; const [a, b] = OCHO('mira', f); const arr = (s: Sitio): Sitio => ({...s, gesto: {ojos: v ? 'calma' : 'susto', boca: v ? 'floja' : 'o', mira: [2, -8]}, manos: [[-56, 90], [58, 96]]}); return (
  <Pintado><Cam x={540} y={mez(980, 940, f / 50)} z={1.34 + f * 0.002}><Cielo id="d10" a={tinte('#1A2676', '#4A3A96', v)} b={tinte('#4C5CC0', '#C08AD0', v)} /><Globo f={f} id="d10g" x={540} y={1430} e={1.12} floja={mez(0.45, 0.1, v)} luz={v} llama={v * 1.3} humito={v === 0} gente={[a.map(arr), b.map(arr)]} neneG={{ojos: 'calma', boca: 'floja', mira: [2, -8]}} />{v === 0 && <rect x={-400} y={-400} width={2000} height={2800} fill="#101650" opacity={0.28 * tramo(f, 41, 45)} />}</Cam></Pintado>
); };
/** la caída, de lejos y muy rápida, hasta que se la tragan los pinos */
const Cae: React.FC<PropsPlano> = ({f}) => { const k = lim(f / 13), y = mez(420, 1980, k * k), t = f - 13, [tx, ty] = t >= 0 && t < 10 ? [Math.sin(t * 2.7) * 16 * (1 - t / 10), Math.cos(t * 3.1) * 16 * (1 - t / 10)] : [0, 0]; return (
  <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Cielo id="d11" a="#1A2676" b="#5C6CD0" />{t < 0 && <Caida f={f} xs={[90, 250, 830, 990]} vel={150} />}
    <Globo f={f} id="d11g" fino x={560} y={y} e={0.5} g={-14} floja={1} gente={OCHO('cae', f)} />
    {[60, 250, 430, 610, 800, 1000].map((x, i) => <Pino key={x} x={x} y={1700 + (i % 2) * 50} e={1.12 + (i % 3) * 0.14} c={i % 2 ? '#2A5F96' : '#1F7F8A'} g={t >= 0 && t < 16 ? Math.sin(t * 0.9 + i) * 7 * (1 - t / 16) * (x < 560 ? -1 : 1) : 0} />)}<Suelo y={1740} c="#1F5468" />
    {t >= 0 && <Dib o={8} q={Array.from({length: 13}, (_, i) => { const w = Math.sqrt(t + 0.5), d = i - 6; return {d: circ(560 + d * (22 + w * 17), 1690 - (6 - Math.abs(d)) * w * 9 - (i % 2) * 34, Math.max(0.5, (112 - Math.abs(d) * 9 + rnd(i) * 26) * Math.min(1, 0.5 + t * 0.2) * (1 - t / 26))), c: '#C9CCFF'}; })} />}</g></Pintado>
); };

// ------------------------------------------------------------------ 20-21 · «Vivos. Los ocho.» · «Pero… ¿dónde?»
/** la tela por el suelo; van asomando las ocho cabezas, y se cuentan */
const Vivos: React.FC<PropsPlano> = ({f}) => { const L: [typeof PETER, number, number, number, number][] = [[PETER, 330, 1090, 1.5, 0], [AMIGO, 770, 1080, 1.4, 5], [MAMA1, 550, 990, 1.2, 10], [H15, 170, 1210, 1.2, 15], [MAMA2, 940, 1190, 1.2, 19], [H11, 460, 1290, 1.12, 23], [H5, 800, 1330, 1.08, 27], [H2, 640, 1250, 1.05, 31]]; return (
  <Pintado><Cielo id="d12" a="#1A2676" b="#6C7CD8" luna={[540, 330]} r={84} /><Bosque y={930} e={0.95} s={5} c="#2F4F92" /><Suelo y={960} c="#235A6C" />
    <g strokeLinejoin="round">{Array.from({length: 7}, (_, j) => Array.from({length: 8}, (_, i) => { const p = (a: number, b: number): [number, number] => { const x = -80 + a * 156, y = 1000 + b * 120; const m = L.reduce((s, [, hx, hy, , t]) => s + 90 * rebote(f, t, t + 9) * Math.exp(-((x - hx) ** 2 + (y - hy - 90) ** 2) / 26000), 0); return [x + Math.sin(b * 2 + a) * 16, y - m + Math.sin(a * 1.7 + b) * 16 - (b === 0 ? 0 : 0)]; }; return <path key={`${i}${j}`} d={`${lin(p(i, j), p(i + 0.5, j), p(i + 1, j), p(i + 1, j + 0.5), p(i + 1, j + 1), p(i + 0.5, j + 1), p(i, j + 1), p(i, j + 0.5))} Z`} fill={RETAL[(i * 3 + j * 5) % 8]} stroke={T} strokeWidth={8} />; }))}</g>
    {[2, 1, 0, 4, 3, 7, 5, 6].map((k) => { const [q, x, y, e, t] = L[k], u = rebote(f, t, t + 9); return u <= 0 ? null : <g key={k}><clipPath id={`d12c${k}`}><rect x={x - 200} y={y - 400} width={400} height={400 + 74 * e} /></clipPath><g clipPath={`url(#d12c${k})`}><Medio f={f + k * 9} x={x} y={y + mez(230, 40, u) * e} e={e} q={q} flip={k % 2 ? 1 : -1} gesto={{ojos: k === 0 ? 'susto' : k % 3 ? 'calma' : 'feliz', boca: k % 2 ? 'o' : 'leve', mira: [-5, 2]}} manos={[[-80, 90], [80, 90]]} /></g><path d={`M${x - 84 * e},${y + 66 * e} Q${x},${y + 96 * e} ${x + 84 * e},${y + 66 * e}`} stroke={T} strokeWidth={11} fill="none" strokeLinecap="round" /></g>; })}</Pintado>
); };
/** muy lejos: un montoncito de color en medio de un bosque enorme y oscuro */
const Donde: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={mez(1.5, 1, tramo(f, 0, 30))}><rect x={-600} y={-600} width={2400} height={3200} fill="#16245E" />
    {Array.from({length: 14}, (_, j) => Array.from({length: 11}, (_, i) => { const x = -260 + i * 160 + (j % 2) * 80, y = -260 + j * 170, d = Math.hypot(x - 540, (y - 930) * 1.25); return d < 190 ? null : <Dib key={`${i}${j}`} o={7} q={[{d: circ(x + rnd(i * j + 3) * 30, y, 98 + rnd(i + j * 3) * 26), c: tinte('#235C86', '#16245E', lim((d - 220) / 1000))}, {d: circ(x + rnd(i * j + 3) * 30, y, 40), c: tinte('#3A7CA4', '#1C2C6C', lim((d - 220) / 900))}]} />; }))}
    <g transform="translate(540 930)" strokeLinejoin="round">{Array.from({length: 12}, (_, i) => <path key={i} d={`M${-150 + (i % 4) * 76},${-90 + Math.floor(i / 4) * 62} h76 v62 h-76 Z`} fill={RETAL[(i * 3) % 8]} stroke={T} strokeWidth={6} />)}{([[PETER, -40, 8], [AMIGO, 30, 24], [MAMA1, 70, -30], [MAMA2, -100, -40], [H15, 104, 40], [H11, -80, 50], [H5, 0, -50], [H2, 36, -14]] as [typeof PETER, number, number][]).map(([q, x, y], i) => <Dib key={i} o={5} q={[{d: circ(x, y, 23), c: q.camisa}, {d: circ(x, y - 5, 14), c: q.pelo}]} />)}</g></Cam></Pintado>
);

// ------------------------------------------------------------------ 22 · «Las madres esconden a los niños. Peter y su amigo echan a andar, a oscuras.»
const Esconden: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 16); return (
  <Pintado><Cielo id="d14" a="#1A2676" b="#4C5CC0" /><Bosque y={980} e={0.95} s={3} c="#2F4F92" /><Suelo y={1010} c="#235A6C" />
    <g transform={`translate(0 ${n1(mez(-120, 0, k))})`}><Medio f={f} x={330} y={1060} e={1.45} q={MAMA1} flip={-1} gesto={{ojos: 'susto', boca: 'floja', mira: [-8, 0]}} manos={[[-110, 100], [90, 100]]} /><Medio f={f + 5} x={760} y={1060} e={1.45} q={MAMA2} gesto={{ojos: 'susto', boca: 'floja', mira: [-8, -2]}} manos={[[-100, 100], [90, 100]]} />
      <Medio f={f + 9} x={150} y={1190} e={1.25} q={H15} flip={-1} gesto={{ojos: 'susto', boca: 'floja', mira: [-8, 0]}} manos={[[-60, 100], [60, 100]]} /><Medio f={f + 3} x={480} y={1250} e={1.15} q={H11} flip={-1} gesto={{ojos: 'susto', boca: 'floja', mira: [-8, 0]}} manos={[[-60, 100], [60, 100]]} /><Medio f={f + 7} x={650} y={1270} e={1.08} q={H5} gesto={{ojos: 'susto', boca: 'floja', mira: [-6, -2]}} manos={[[-60, 100], [60, 100]]} /><Medio f={f} x={850} y={1230} e={1.02} q={H2} gesto={{ojos: 'calma', boca: 'floja', mira: [-6, 0]}} manos={[[-60, 100], [60, 100]]} /></g>
    <Dib o={11} q={[...[-20, 140, 320, 500, 680, 860, 1040].map((x, i) => ({d: circ(x, 1430 + (i % 2) * 40, 150), c: '#1F7F7A'})), {d: 'M-60,1450 H1140 V2100 H-60 Z', c: '#1F7F7A'}]} /><g stroke="#48A69C" strokeWidth={15} strokeLinecap="round" fill="none">{[70, 260, 430, 620, 800, 960].map((x, i) => <path key={x} d={`M${x},${1400 + (i % 2) * 70} q30,-46 74,-28`} />)}</g></Pintado>
); };
const Andan: React.FC<PropsPlano> = ({f}) => { const s = f * 5, u = f * 0.033; return (
  <Pintado><Cielo id="d15" a="#141E62" b="#4858B8" luna={[230, 330]} r={74} /><g transform={`translate(${n1(-s * 0.4)} 0)`}><Bosque y={1300} e={1.05} s={7} c="#28468A" x0={-160} x1={1700} /></g><Suelo y={1440} c="#1B4A62" />
    <Persona f={f} x={360} y={1490} flip={-1} ropa={PETER_R} anda={u} inc={0.6} tocado={NADA} gesto={{ojos: 'susto', boca: 'floja', mira: [f % 40 < 20 ? -7 : 5, -1]}} /><Persona f={f} x={690} y={1490} flip={-1} ropa={AMIGO_R} anda={u + 0.35} inc={0.6} tocado={NADA} gesto={{ojos: 'susto', boca: 'floja', mira: [f % 34 < 17 ? 6 : -7, 0]}} />
    <g transform={`translate(${n1(-s * 1.8)} 0)`}>{[190, 1010, 1640].map((x, i) => <Dib key={x} o={12} q={[{d: `M${x - 38},-100 L${x - 50},2100 H${x + 52} L${x + 36},-100 Z`, c: '#141B4E'}, {d: lin([x + 40, 520 + i * 90], [x + 230, 380 + i * 90]), c: '#141B4E', w: 40}]} />)}</g></Pintado>
); };

// ------------------------------------------------------------------ 23-24 · «Unos faros. Un coche. Bajan dos policías.» · «Ay, no…»
const Carretera: React.FC<{id: string}> = ({id}) => <g><Cielo id={id} a="#10184F" b="#3444A0" /><Bosque y={1010} e={0.9} s={4} c="#1F3A7A" /><Suelo y={1020} c="#173F58" /><path d="M430,1020 H650 L1300,2000 H-220 Z" fill="#4C5486" stroke={T} strokeWidth={11} /><path d="M540,1060 V1130 M540,1200 V1330 M540,1440 V1650" stroke="#E4E0F2" strokeWidth={20} /></g>;
const FarosP: React.FC<PropsPlano> = ({f}) => { const e = mez(0.1, 0.34, Math.pow(lim(f / 33), 2)); return (
  <Pintado><Carretera id="d16" /><Dib o={6} q={[-262, 262].map((d) => ({d: circ(540 + d * e, 1030 + 260 * e - 192 * e, 74 * e), c: '#FFFFFF'}))} /><Faros x={540} y={1030 + 260 * e} e={e * 1.3} />
    <Peter f={f} x={250} y={1420} e={1.75} flip={-1} gesto={{ojos: 'susto', boca: 'o', mira: [-8, -6]}} giro={-3} manos={[[-128, 40], [90, 130]]} /><Amigo f={f + 6} x={850} y={1440} e={1.7} gesto={{ojos: 'susto', boca: 'floja', mira: [-8, -6]}} giro={3} manos={[[-120, 60], [90, 130]]} /></Pintado>
); };
const Coche: React.FC<PropsPlano> = ({f}) => { const k = 1 - Math.pow(1 - lim(f / 14), 3), e = mez(0.5, 1.12, k), y = mez(1140, 1500, k); return <Pintado><Carretera id="d17" /><CocheFrente x={540} y={y} e={e} c="#8B8FC0" /><Faros x={540} y={y} e={e * 1.15} /></Pintado>; };
/** a contraluz: dos siluetas con gorra */
const Silueta: React.FC<{x: number; y: number; e: number; flip?: 1 | -1; f: number; anda?: boolean}> = ({x, y, e, flip = 1, f}) => { const c = '#1B2158', n = {camisa: c, pantalon: c, piel: c, pelo: c, estilo: 'corto' as const, cab: 1, h: 158, w: 72, largo: true, manga: true, zapato: c}; return <g><Medio f={f} x={x} y={y} e={e} q={n} flip={flip} piernas quietas gesto={{ojos: 'cerrados', boca: 'floja'}} manos={[[-104, 110], [104, 110]]} tocado={<g><circle r={62} fill={c} /><GorraP c={c} v={c} /></g>} /></g>; };
const Bajan: React.FC<PropsPlano> = ({f}) => { const a = rebote(f, 0, 10), b = rebote(f, 9, 19); return (
  <Pintado><Carretera id="d18" /><CocheFrente x={540} y={1500} e={1.12} c="#6E72A8" /><Faros x={540} y={1500} e={1.5} /><g opacity={lim(a * 3)}><Silueta f={f} x={mez(300, 205, a)} y={900} e={1.75} flip={-1} /></g><g opacity={lim(b * 3)}><Silueta f={f + 9} x={mez(780, 875, b)} y={900} e={1.75} /></g></Pintado>
); };
const AyNo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect width={1080} height={1920} fill="#10184F" /><circle cx={540} cy={1040} r={760} fill="#3444A0" /><circle cx={540} cy={1040} r={520} fill="#6474D0" /><Peter f={f} x={540} y={1330} e={3.7 + f * 0.01} gesto={{ojos: f < 12 ? 'susto' : 'cerrados', boca: f < 12 ? 'floja' : 'dientes', mira: [0, 0], suda: true}} giro={f < 12 ? 0 : 6} manos={[[-150, 150], [150, 150]]} /></Pintado>
);

// ------------------------------------------------------------------ 25 · «Solo preguntan una cosa: ¿estamos en el Oeste?»
const Cara2: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cielo id="d20" a="#10184F" b="#3444A0" /><Bosque y={1180} e={1} s={4} c="#1F3A7A" /><Suelo y={1250} c="#173F58" /><circle cx={860} cy={1010} r={560} fill="#3F52B8" /><circle cx={860} cy={1010} r={400} fill="#7C8CE8" /><circle cx={860} cy={1010} r={250} fill="#C9D2FA" />
    <Silueta f={f + 7} x={985} y={910} e={1.6} /><Silueta f={f} x={735} y={910} e={1.65} />
    <Peter f={f} x={310} y={960} e={1.62} flip={-1} piernas quietas gesto={{ojos: 'susto', boca: f % 12 < 6 ? 'o' : 'floja', mira: [-8, 0]}} manos={[[-118, 20 + Math.sin(f * 0.3) * 8], [70, 130]]} /><Amigo f={f + 9} x={80} y={980} e={1.55} flip={-1} piernas quietas gesto={{ojos: 'susto', boca: 'dientes', mira: [-8, 0]}} manos={[[-60, 90], [60, 120]]} /></Pintado>
);
const Pregunta: React.FC<PropsPlano> = ({f, dur}) => (
  <Pintado><rect width={1080} height={1920} fill="#1C2878" /><circle cx={860} cy={900} r={620} fill="#3444A0" /><circle cx={980} cy={900} r={400} fill="#8C9AF2" opacity={0.6} /><Peter f={f} x={480} y={1330} e={3.7} flip={-1} gesto={{ojos: 'susto', boca: f > dur - 6 ? 'floja' : ['floja', 'o', 'dientes', 'o'][Math.floor(f / 4) % 4] as 'o', mira: [-8, -2], suda: true}} giro={Math.sin(f * 0.4) * 2} manos={[[-150, 140], [150, 150]]} /></Pintado>
);
/** el silencio: el policía, a oscuras, no contesta */
const Calla: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect width={1080} height={1920} fill="#6474D0" /><circle cx={540} cy={860} r={720} fill="#A9B4F4" /><circle cx={540} cy={860} r={470} fill="#E6EAFB" /><g transform={`translate(540 960) scale(${1 + f * 0.0035}) translate(-540 -960)`}><Silueta f={f} x={540} y={1240} e={3.9} /><g transform="translate(540 936) scale(3.9)">{[-38, 6].map((x) => <ellipse key={x} cx={x} cy={-6} rx={14} ry={f % 26 > 21 ? 2 : 11} fill="#E6EAFB" />)}</g></g></Pintado>
);

// ------------------------------------------------------------------ 26-27 · «Claro que sí.» · «Se habían caído… en el lado bueno.»
/** la misma cara, ahora con luz: uniforme verde y sonrisa */
const ClaroQueSi: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 7); return (
  <Pintado><rect width={1080} height={1920} fill="#FF9F6B" /><g fill="#FFC58A">{Array.from({length: 12}, (_, i) => <path key={i} d="M0,0 L1500,-150 V150 Z" transform={`translate(540 900) rotate(${i * 30 + f * 0.5})`} />)}</g>
    <Agente f={f} x={540} y={1240} e={mez(3.6, 3.9, k)} gesto={{ojos: f < 4 ? 'calma' : 'feliz', boca: 'sonrisa', mira: [-3, 0]}} giro={Math.sin(f * 0.5) * 4} manos={[[-150, 140], [150, 140]]} /><rect width={1080} height={1920} fill="#1B2158" opacity={0.85 * (1 - k)} /></Pintado>
); };
/** otra vez la frontera del principio: el rastro cruza la valla y acaba en el Oeste */
const Oeste: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 4, dur - 14), P = (u: number): [number, number] => [(1 - u) * (1 - u) * 60 + 2 * u * (1 - u) * 470 + u * u * 860, (1 - u) * (1 - u) * 910 + 2 * u * (1 - u) * 60 + u * u * 1080], n = Math.floor(k * 22), [x, y] = P(k); return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="d23" luna={[880, 250]} f={f} /><Frontera f={f} x={520} y={1180} e={0.82} verde={tramo(f, dur - 22, dur - 12)} focos={[-128, 0]} />
    {Array.from({length: n}, (_, i) => { const [a, b] = P(i / 22); return <Dib key={i} o={6} q={[{d: circ(a, b, 14), c: '#FFFFFF'}]} />; })}<Globo f={f} id="d23g" fino x={x} y={y + 90} e={0.2} g={8} floja={k > 0.6 ? 0.8 : 0.1} gente={OCHO('cae', f)} />
    {k > 0.98 && <g stroke="#fff" strokeWidth={17} strokeLinecap="round">{[-150, -115, -65, -30].map((g) => <path key={g} d={`M0,0`} transform={`translate(860 1240) rotate(${g})`} />)}</g>}</Cam></Pintado>
); };
/** las dos familias, abrazadas y saltando */
const Abrazo: React.FC<PropsPlano> = ({f}) => { const s = (i: number) => -Math.abs(Math.sin(f * 0.33 + i * 0.8)) * 54; const fe = (i: number): Sitio['gesto'] => ({ojos: i % 3 ? 'feliz' : 'cerrados', boca: 'sonrisa'}); return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="d24" a="#5A4AB8" b="#FFB08A" y1={1500} /><Bosque y={1290} e={0.95} s={5} c="#3E7FA0" /><Suelo y={1380} c="#3FA06E" />
    {([[MAMA1, 170, 1.5, 4], [AMIGO, 420, 1.62, 3], [MAMA2, 690, 1.5, 1], [H15, 925, 1.42, 2]] as [typeof PETER, number, number, number][]).map(([q, x, e, i]) => <DePie key={i} f={f + i * 7} q={q} x={x} e={e} suelo={1430 + s(i)} flip={x < 540 ? -1 : 1} gesto={fe(i)} manos={[[-92, -168], [92, -172]]} abiertas />)}
    {([[H11, 225, 1.36, 5], [PETER, 545, 1.62, 0], [H5, 835, 1.28, 6]] as [typeof PETER, number, number, number][]).map(([q, x, e, i]) => <DePie key={i} f={f + i * 7} q={q} x={x} e={e} suelo={1700 + s(i)} flip={x < 540 ? -1 : 1} gesto={fe(i + 1)} manos={i ? [[-128, 40], [128, 34]] : [[-104, 104], [128, 34]]} abiertas />)}
    <Nene f={f} x={650} y={1700 + s(0) - 300} e={1.05} gesto={{ojos: 'feliz', boca: 'sonrisa'}} /></Cam></Pintado>
); };
export const PLANOS_GLOBO3: Record<string, React.FC<PropsPlano>> = {glo_cuerda: Cuerda, glo_inclina: Inclina, glo_arde: Arde, glo_apagan: Apagan, glo_sube: Sube, glo_agujero: Agujero, glo_aguja: Aguja, glo_focos: Focos, glo_rozan: Rozan, glo_mascotas: Nube18, glo_apaga: Apaga, glo_cae: Cae, glo_vivos: Vivos, glo_donde: Donde, glo_esconden: Esconden, glo_andan: Andan, glo_faros: FarosP, glo_coche: Coche, glo_bajan: Bajan, glo_ayno: AyNo, glo_cara2: Cara2, glo_pregunta: Pregunta, glo_calla: Calla, glo_claro: ClaroQueSi, glo_oeste: Oeste, glo_abrazo: Abrazo};
export {AMA, AGENTE_Q, BOCA_Y, Base, Torre, Valla};
