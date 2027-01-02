// Short 37: planos de las frases 8 a 18 (las máquinas, el sábado, el número, la duda y el reparto) y el cierre en bucle.
import React from 'react';
import {AMAR, BOL, Barra, Franja, Billete, Bola, BoletoG, Bombo, CAJERA, COMPRA, DENTRO_VA, Delantal, Dias, Entra, Gafas, Humo, LOTERO, Lluvia, MOR, MULTITUD, Maleta, Maquina, Mini, Mostrador, Muro, NEG, Oficina, PREMIO, ROJO, Relleno, Reloj, SOCIA, SOCIO, SelloT, Super, Tampon, Tienda, Tira, Traje, VD, VD2, Virginia, monte, va} from './loteria_set';
import {CAM0, Escena0, R_COMPRA, R_SOCIO} from './loteria_planos';
import {Persona} from './hielo_set';
import {Medio} from './niagara_set';
import {Tablon} from './fudai_set';
import {Golpe, Texto} from './piloto_escenas';
import {Abierta, Cam, Dib, Mano, P2, T} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const NADA = <g />;
const Rayos: React.FC<{f: number; a: string; b: string; x?: number; y?: number}> = ({f, a, b, x = 540, y = 800}) => <g><rect x={-500} y={-500} width={2100} height={3000} fill={a} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${n1(i * 30 + f * 0.4)} ${x} ${y})`} d={`M${x},${y} L${x - 210},${y - 2100} H${x + 210} Z`} fill={b} />)}</g>;

// ------------------------------------------------------------------ 8 · «Reparten los números en decenas de supermercados, y las máquinas no paran»
const MapaVa: React.FC<PropsPlano> = ({f}) => { const S = [...DENTRO_VA].sort((a, b) => b[0] - a[0]), o: P2 = va([-76.4, 36.9]); return (
  <Pintado><Cam x={540} y={960} z={1.04 + f * 0.0014}><g transform="translate(0 60)"><Virginia />
      {S.map((p, i) => { const q = va(p), t0 = 12 + i * 1.7, k = tramo(f, t0 - 9, t0); return k > 0 && k < 1 ? <path key={i} d={`M${n1(o[0])},${n1(o[1])} Q${n1((o[0] + q[0]) / 2)},${n1(Math.min(o[1], q[1]) - 170)} ${n1(mez(o[0], q[0], k))},${n1(mez(o[1], q[1], k))}`} fill="none" stroke={MOR} strokeWidth={9} strokeDasharray="4 18" strokeLinecap="round" /> : null; })}
      {[...S].map((p, i) => ({p, i})).sort((a, b) => b.p[1] - a.p[1]).map(({p, i}) => { const q = va(p), k = rebote(f, 12 + i * 1.7, 19 + i * 1.7); return k > 0 ? <Tienda key={i} x={q[0]} y={q[1] + 26} e={0.6 * k} luz={1} /> : <circle key={i} cx={q[0]} cy={q[1]} r={7} fill={T} opacity={0.5} />; })}
    </g><Tablon x={540} y={400} w={480} h={120} t="VIRGINIA" s={92} /></Cam></Pintado>
); };
const MaquinaSuelta: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0018} r={Math.sin(f * 0.9) * 0.4}><Super f={f} id="l8" suelo={1500} estantes={[[-330, 560], [290, 500], [850, 560]]} />
    <Medio f={f * 1.6} x={196} y={770} e={1.5} flip={-1} q={CAJERA} pecho={<Delantal />} gesto={{ojos: 'susto', boca: 'dientes', mira: [-5, 4], suda: true}} manos={[[-146, 20 + Math.sin(f * 0.8) * 20], [60, 130]]} />
    <Mostrador x0={-400} x1={1500} y={1150} suelo={1620} t="" /><Maquina x={600} y={1160} e={1.95} f={f} cruje={1} />
    <Tira f={f} n={13} vel={0.62} w={380} h={92} p={(u) => [600 + Math.sin(u * 7 + f * 0.12) * 46 * u, 992 + u * 1050]} />
    {Array.from({length: 7}, (_, i) => { const u = (rnd(i) + f * 0.035) % 1; return <Mini key={i} x={600 + (rnd(i + 3) - 0.5) * 900 * u} y={1000 - Math.sin(u * 3.1) * 420 + u * 700} g={f * 14 + i * 60} e={1.6} k={i % 3} />; })}</Cam></Pintado>
);

// ------------------------------------------------------------------ 9 · «Pero cada una saca cuarenta y cinco mil al día, y no dan abasto»
const Cuarenta: React.FC<PropsPlano> = ({f}) => { const k = lim((f - 12) / 24), v = f < 12 ? 0 : Math.round(45000 * Math.pow(k, 0.7) / 100) * 100, t = rebote(f, 54, 62); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0016}><Super f={f} id="l9" suelo={1500} oscuro={0.3} estantes={[[-330, 560], [290, 500], [850, 560]]} />
    <Humo x={540} y={820} f={f} n={11} r={74} alto={620} /><Mostrador x0={-400} x1={1500} y={1290} suelo={1700} t="" /><Maquina x={540} y={1300} e={1.7} f={f} cruje={1.3} rojo={lim(f / 50)} />
    <Tira f={f} n={9} vel={0.3} w={330} h={92} p={(u) => [540 + Math.sin(u * 6 + f * 0.08) * 30 * u, 1156 + u * 820]} />
    <g transform={`translate(540 430) scale(${n1((1 + (k >= 1 && f < 42 ? 0.05 : 0)) * 1000)}e-3)`}><Texto x={0} y={0} t={v.toLocaleString('de-DE')} size={226} c={AMAR} borde={34} /></g>{t > 0 && <g transform={`translate(540 540) scale(${n1(t * 1000)}e-3)`}><Texto x={0} y={0} t="AL DÍA" size={100} c="#fff" borde={22} /></g>}</Cam></Pintado>
); };
const Faltan: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.002}><rect x={-400} y={-400} width={1900} height={2800} fill="#F2933E" /><Relleno P={monte(540, 2100, 1100, 1150, 1, 8)} paso={88} e={1.3} s={21} mini="#2C3260" c="#1B2040" />
    <Medio f={f} x={540} y={1260} e={2.5} q={COMPRA} pecho={<Traje />} gesto={{ojos: 'susto', boca: 'dientes', mira: [0, -9], suda: true}} manos={[[-98, -58], [98, -58]]} quietas /><Barra y={500} w={920} k={mez(0.9, 0.84, tramo(f, 4, 34))} e={1.06} /><Dias y={690} hoy={2} e={0.9} late={Math.sin(f * 0.5)} /></Cam></Pintado>
);

// ------------------------------------------------------------------ 10 · «Llega el sábado, se acaba el tiempo, y les falta más de un millón»
const Persiana: React.FC<PropsPlano> = ({f}) => { const k = f < 14 ? lim(f / 14) * 0.3 : mez(0.3, 1, Math.pow(lim((f - 14) / 15), 2)), yy = mez(500, 1330, k), gol = f >= 29 && f < 34 ? (34 - f) * 2.4 : 0; return (
  <Pintado><Cam x={540} y={960 + Math.sin(f * 3) * gol} z={1.02 + f * 0.0012}><rect x={-400} y={-400} width={1900} height={2800} fill="#4A3A8C" /><rect x={-400} y={250} width={1900} height={1120} fill="#8C6BB8" stroke={T} strokeWidth={10} />
    {/* el escaparate: dentro, la máquina sigue escupiendo */}
    <rect x={110} y={490} width={860} height={860} fill="#FFE9A8" stroke={T} strokeWidth={12} /><clipPath id="lper"><rect x={116} y={496} width={848} height={848} /></clipPath><g clipPath="url(#lper)"><Mostrador x0={0} x1={1100} y={1130} suelo={1400} t="" /><Maquina x={540} y={1140} e={1.25} f={f} cruje={1} /><Tira f={f} n={5} vel={0.5} w={230} h={70} p={(u) => [540, 1040 + u * 340]} /></g>
    <g><rect x={104} y={484} width={872} height={n1(yy - 484)} fill="#B8C3DC" stroke={T} strokeWidth={12} />{Array.from({length: 18}, (_, i) => { const y = yy - 24 - i * 48; return y > 496 ? <path key={i} d={`M110,${n1(y)} H970`} stroke="#8796BA" strokeWidth={10} /> : null; })}<rect x={104} y={n1(yy - 20)} width={872} height={32} fill="#8796BA" stroke={T} strokeWidth={10} /></g>
    <Dib o={11} q={Array.from({length: 8}, (_, i) => ({d: `M${40 + i * 125},380 h125 v110 q-62,58 -125,0 Z`, c: i % 2 ? '#fff' : ROJO}))} /><path d="M-400,1370 H1500 V2400 H-400 Z" fill="#6A5A9C" stroke={T} strokeWidth={10} />
    {[[-330, 236, R_COMPRA, -1], [1410, 850, R_SOCIO, 1]].map(([a, b, r, s], i) => { const u = lim(f / 30), para = f >= 30; return <g key={i} transform={`translate(${n1(mez(a as number, b as number, u))} 1530) scale(1.5)`}><Persona f={f} x={0} y={0} flip={s as 1 | -1} ropa={r as typeof R_COMPRA} inc={para ? 0.04 : -0.34} anda={para ? undefined : f / 11 + i * 0.3} gesto={{ojos: 'susto', boca: 'grito', mira: [-6, -3]}} manos={para ? [[(s as number) * -116, -352 + Math.sin(f * 1.2) * 18], [(s as number) * 60, -210]] : [[(s as number) * -190, -330], [(s as number) * 50, -210]]} tocado={NADA} /></g>; })}
    <Dias y={300} hoy={3} e={1.02} late={Math.sin(f * 0.6)} /><Golpe x={540} y={1340} f={f - 29} r={430} n={14} /></Cam></Pintado>
); };
const SinComprar: React.FC<PropsPlano> = ({f}) => { const t = rebote(f, 20, 29), g = Math.pow(lim(f / 24), 0.6); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0016}><Rayos f={f} a="#B8342F" b="#CB4038" y={1000} /><Medio f={f} x={540} y={1150} e={2.1} q={COMPRA} pecho={<Traje />} gesto={{ojos: 'susto', boca: 'grito', mira: [0, -7], suda: true}} manos={[[-150, -96 + Math.sin(f * 0.7) * 16], [150, -96 - Math.sin(f * 0.7) * 16]]} abiertas quietas />
    <Relleno P={monte(540, 2140, 1120, mez(300, 940, g), 1, 6)} paso={86} e={1.3} s={33} mini="#2C3260" c="#1B2040" />{Array.from({length: 12}, (_, i) => { const u = (rnd(i) + f * 0.04) % 1; return <Mini key={i} x={(i % 2 ? 70 : 760) + rnd(i + 5) * 250} y={-60 + u * 1500} g={f * 8 + i * 40} e={1.35} c="#2C3260" />; })}
    {t > 0 && <g transform={`translate(540 430) scale(${n1(t * 1000)}e-3)`}><Texto x={0} y={0} t="+1.000.000" size={156} c="#fff" borde={30} /><Texto x={0} y={110} t="SIN COMPRAR" size={104} c={AMAR} borde={24} /></g>}<Golpe x={540} y={430} f={f - 24} r={420} n={14} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 11 · «¿Y si sale uno de esos?»
const AGU = (i: number, j: number) => Math.hypot((i - 3.6) * 1.15, j - 6.1) < 2.9 + rnd(i * 3 + j) * 0.7;
const Agujero: React.FC<PropsPlano> = ({f}) => { const u = lim((f - 6) / 26), x = mez(930, 470, u), y = mez(300, 760, u) - Math.sin(u * 3.14) * 120; return (
  <Pintado><Cam x={540} y={960} z={1.16 - tramo(f, 0, 40) * 0.12}><Muro estado={(i, j) => (AGU(i, j) ? 0 : 1)} />{[0, 1, 2].map((i) => { const r = 330 - ((f * 4 + i * 110) % 330); return <ellipse key={i} cx={470} cy={760} rx={r} ry={r} fill="none" stroke="#4B4A8A" strokeWidth={10} />; })}
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(f * 11)}) scale(${n1(mez(1.5, 1, u) * 1000)}e-3)`}><Bola x={0} y={0} r={96} /></g><Texto x={x} y={y + 46} t="?" size={mez(190, 130, u)} c={ROJO} borde={0} />
    <rect x={-300} y={1620} width={1700} height={900} fill="#2C8F90" stroke={T} strokeWidth={10} /><Medio f={f} x={540} y={1430} e={1.1} q={COMPRA} piernas quietas pecho={<Traje />} gesto={{ojos: 'susto', boca: 'o', mira: [0, -9], suda: true}} manos={[[-120, -96], [92, 96]]} abiertas /></Cam><Franja o={0.4} /></Pintado>
); };

// ------------------------------------------------------------------ 12 · «Sale el número premiado, y lo tienen»
const Bolas: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={880} z={1.03 + f * 0.0016}><rect x={-400} y={-400} width={1900} height={2800} fill="#3B2C86" />{[120, 540, 960].map((x, i) => <path key={i} transform={`rotate(${n1([-14, 0, 14][i] + Math.sin(f * 0.06 + i) * 5)} ${x} -60)`} d={`M${x},-60 L${x - 250},1700 H${x + 250} Z`} fill="#8D7BF0" opacity={0.3} />)}
    <path d="M-400,1290 H1500 V2400 H-400 Z" fill="#5B3FA8" stroke={T} strokeWidth={10} /><Bombo x={540} y={640} r={290} f={f * 1.8} /><Dib o={11} q={[{d: 'M30,1100 H1050 Q1062,1100 1062,1112 V1290 Q1062,1302 1050,1302 H30 Q18,1302 18,1290 V1112 Q18,1100 30,1100 Z', c: '#FFF3DC'}]} />
    {PREMIO.map((v, i) => { const a = 2 + i * 4.4, k = lim((f - a) / 7), x = mez(540, 124 + i * 166, k), y = k < 1 ? mez(930, 1200, k) - Math.sin(k * 3.14) * 190 : 1200 - Math.abs(Math.sin(lim((f - a - 7) / 6) * 3.14)) * 22; return k > 0 ? <Bola key={i} x={x} y={y} r={76} n={v} c={AMAR} /> : null; })}</Cam></Pintado>
);
const Brilla: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 2, 12); return (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.003}><Rayos f={f * 2} a="#F7A531" b="#FFC34D" y={900} /><Relleno P={monte(540, 2100, 1100, 1000, 1, 12)} paso={88} e={1.34} s={14} mini="#C99A3A" c="#8F6A22" /><BoletoG x={540} y={mez(1500, 830, k)} e={1.16} g={Math.sin(f * 0.3) * 4} n={PREMIO} brilla={lim(f / 9)} /></Cam><Franja /></Pintado>
); };

// ------------------------------------------------------------------ 13 · «¡Son ricos!»
const Ricos: React.FC<PropsPlano> = ({f}) => { const s = (i: number) => -Math.abs(Math.sin(f * 0.36 + i * 0.5)) * 46; return (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.002} r={Math.sin(f * 0.36) * 0.8}><Rayos f={f * 2} a="#2FA36B" b="#3CB87B" y={1000} /><Lluvia f={f * 1.7} n={22} dinero e={1.3} s={7} />
    <Medio f={f} x={215} y={1080 + s(0)} e={1.86} flip={-1} q={SOCIA} piernas quietas gesto={{ojos: 'feliz', boca: 'grito', mira: [-4, 0]}} manos={[[-110, 20], [70, -150]]} abiertas /><Medio f={f} x={870} y={1080 + s(1)} e={1.86} q={SOCIO} piernas quietas gesto={{ojos: 'feliz', boca: 'sonrisa', mira: [-4, 0]}} manos={[[-110, 20], [70, -150]]} abiertas />
    <Medio f={f} x={540} y={1130 + s(2)} e={2.05} q={COMPRA} piernas quietas pecho={<Traje />} gesto={{ojos: 'feliz', boca: 'grito', mira: [0, 0]}} manos={[[-112, -150], [112, -150]]} abiertas /><g transform={`translate(540 ${n1(560 + s(2) * 2)}) rotate(${n1(Math.sin(f * 0.4) * 8)})`}><BoletoG x={0} y={0} e={0.5} n={PREMIO} /></g></Cam></Pintado>
); };

// ------------------------------------------------------------------ 14 · «Todavía no: la lotería dice que ese boleto quizá no vale»
const MesaOficina: React.FC<{y?: number}> = ({y = 1180}) => <g><rect x={-400} y={-400} width={1900} height={2800} fill="#A9C0DC" /><g fill="#96B0CF">{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-120 + i * 240} y={-400} width={110} height={1700} />)}</g><Dib o={10} q={[{d: `M-400,${y} H1500 V2400 H-400 Z`, c: '#7A5238'}]} /><path d={`M-400,${y + 46} H1500`} stroke="#5E3D29" strokeWidth={14} /></g>;
const Lupa: React.FC<PropsPlano> = ({f}) => { const lx = 540 + Math.sin(f * 0.13) * 120, ly = 1290 + Math.cos(f * 0.19) * 46, mano: P2 = [lx + 210, ly + 250]; return (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.0018}><MesaOficina y={1150} /><Medio f={f} x={540} y={900} e={2.5} q={LOTERO} pecho={<Traje c="#8A2E3A" />} gesto={{ojos: 'firme', boca: 'floja', mira: [(lx - 540) / 22, 9]}} manos={[[-150, 120], [150, 120]]} sinBrazo={1} />
    <BoletoG x={540} y={1400} e={1.12} g={-3} n={PREMIO} /><g><clipPath id="llup"><circle cx={n1(lx)} cy={n1(ly)} r={178} /></clipPath><g clipPath="url(#llup)"><rect x={lx - 200} y={ly - 200} width={400} height={400} fill="#DDF4FF" /><g transform={`translate(${n1(lx)} ${n1(ly)}) scale(1.55) translate(${n1(-lx)} ${n1(-ly)})`}><BoletoG x={540} y={1400} e={1.12} g={-3} n={PREMIO} /></g><path d={`M${n1(lx - 130)},${n1(ly - 60)} Q${n1(lx - 90)},${n1(ly - 130)} ${n1(lx - 20)},${n1(ly - 142)}`} stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.9} /></g><circle cx={n1(lx)} cy={n1(ly)} r={178} fill="none" stroke={T} strokeWidth={46} /><circle cx={n1(lx)} cy={n1(ly)} r={178} fill="none" stroke="#C9D2E6" strokeWidth={24} /><Dib o={10} q={[{d: `M${n1(lx + 138)},${n1(ly + 140)} L${n1(mano[0] + 30)},${n1(mano[1] + 36)}`, c: '#5E3D29', w: 46}, {d: `M${n1(mano[0] + 30)},${n1(mano[1] + 50)} L1180,1990`, c: LOTERO.camisa, w: 150}]} /><g transform={`translate(${n1(mano[0])} ${n1(mano[1])}) scale(2.5)`}><Mano x={0} y={0} g={-130} piel={LOTERO.piel} /></g></g>
    <g transform="translate(528 690) scale(2.5)"><Gafas /></g></Cam></Pintado>
); };
const Duda: React.FC<PropsPlano> = ({f}) => { const b = f < 10 ? -900 * (1 - Math.pow(f / 10, 2)) : f < 16 ? 0 : -1300 * Math.pow(lim((f - 16) / 12), 1.6), gol = f >= 10 && f < 15 ? (15 - f) * 3 : 0; return (
  <Pintado><Cam x={540} y={960 + Math.sin(f * 3) * gol} z={1.05 + f * 0.0018}><MesaOficina y={-500} /><BoletoG x={540} y={960} e={1.5} g={-4} n={PREMIO} />{f >= 10 && <SelloT x={540} y={930} t="¿VÁLIDO?" c={ROJO} s={160} w={850} g={-13} />}{b > -1290 && <g transform="rotate(-13 540 930)"><Tampon x={540} y={930 + b + 20} w={900} /><Dib o={10} q={[{d: `M540,${n1(600 + b)} L760,${n1(-300 + b)}`, c: LOTERO.camisa, w: 190}]} /><g transform={`translate(540 ${n1(590 + b)}) scale(4)`}><Mano x={0} y={0} g={80} piel={LOTERO.piel} /></g></g>}<Golpe x={540} y={940} f={f - 10} r={520} n={16} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 15 · «Creen que no lo pagaron en la tienda, como mandan las normas»
const NoTienda: React.FC<PropsPlano> = ({f}) => { const x = mez(250, 790, lim(f / 44)), c = rebote(f, 28, 36); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0014}><rect x={-400} y={-400} width={1900} height={2800} fill="#9FD3EA" /><g fill="#fff" opacity={0.85}><path d="M120,420 q40,-70 110,-40 q60,-60 120,0 q80,0 70,60 H100 Q80,440 120,420 Z" /><path d="M700,300 q40,-60 100,-34 q60,-50 110,4 q70,4 60,54 H690 Q664,320 700,300 Z" /></g><path d="M-400,1260 H1500 V2400 H-400 Z" fill="#8FBF8A" stroke={T} strokeWidth={10} /><path d="M-400,1380 H1500 V1640 H-400 Z" fill="#8D94AC" stroke={T} strokeWidth={10} /><path d="M-400,1510 H1500" stroke="#fff" strokeWidth={14} strokeDasharray="70 60" />
    <Tienda x={284} y={1290} e={2.36} t="TIENDA" /><Oficina x={790} y={1290} e={1.84} />{c > 0 && <g transform={`translate(284 1110) scale(${n1(c * 1000)}e-3)`}><path d="M-150,-150 L150,150 M150,-150 L-150,150" stroke={T} strokeWidth={92} strokeLinecap="round" /><path d="M-150,-150 L150,150 M150,-150 L-150,150" stroke={ROJO} strokeWidth={58} strokeLinecap="round" /></g>}
    <g transform={`translate(${n1(x)} 1560) scale(1.36)`}><Persona f={f} x={0} y={0} flip={-1} ropa={R_COMPRA} anda={f / 20} inc={-0.12} gesto={{ojos: 'firme', boca: 'leve', mira: [-6, 0]}} manos={[[-96, -196], [66, -226]]} tocado={NADA} /></g><Maleta x={x + 132} y={1480 - Math.abs(Math.sin(f / 20 * 6.28)) * 10} e={0.9} /></Cam></Pintado>
); };
const Trampa: React.FC<PropsPlano> = ({f}) => { const t = rebote(f, 4, 13), d = Math.sin(f * 0.4) * 5; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.002}><rect x={-400} y={-400} width={1900} height={2800} fill="#C9A6F5" /><path d="M660,-400 H1500 V2400 H420 Z" fill="#7FA8D6" /><path d="M660,-400 L420,2400" stroke={T} strokeWidth={20} />
    <Medio f={f} x={250} y={1230} e={2.15} flip={-1} q={COMPRA} piernas quietas pecho={<Traje />} gesto={{ojos: 'susto', boca: 'dientes', mira: [-5, 0], suda: true}} manos={[[-118, 16 + d], [112, 16 + d]]} abiertas /><Medio f={f} x={840} y={1230} e={2.15} q={LOTERO} piernas quietas pecho={<Traje c="#8A2E3A" />} gesto={{ojos: 'firme', boca: 'floja', mira: [-7, 0]}} manos={[[-112, -40 + d], [62, 120]]} />
    {t > 0 && <g transform={`translate(540 520) rotate(-5) scale(${n1(t * 1000)}e-3)`}><Texto x={0} y={0} t="¿TRAMPA?" size={172} c={AMAR} borde={34} /></g>}<Golpe x={540} y={460} f={f - 9} r={430} n={14} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 16 · «Tardan más de tres semanas en decidirlo, y al final les pagan»
const Semanas: React.FC<PropsPlano> = ({f}) => { const n = Math.min(24, Math.floor(lim((f - 2) / 40) * 24.99)), d = n <= 14 ? 15 + n : n - 14, t = rebote(f, 14, 23); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0014}><rect x={-400} y={-400} width={1900} height={2800} fill="#A9C0DC" /><path d="M-400,1250 H1500 V2400 H-400 Z" fill="#7C8FB4" stroke={T} strokeWidth={10} />
    <g transform="translate(540 800)">{[2, 1].map((i) => <Dib key={i} o={9} q={[{d: `M${-250 + i * 8},${-250 + i * 10} H${250 + i * 8} V${270 + i * 10} H${-250 + i * 8} Z`, c: '#E4E9F4'}]} />)}<Dib o={11} q={[{d: 'M-250,-250 H250 V270 H-250 Z', c: '#FFFDF2'}, {d: 'M-250,-250 H250 V-120 H-250 Z', c: ROJO}]} /><Texto x={0} y={-152} t={n <= 14 ? 'FEBRERO' : 'MARZO'} size={92} c="#fff" borde={0} /><Texto x={0} y={170} t={String(d)} size={330} c={T} borde={0} />
      {Array.from({length: 24}, (_, i) => { const a = 2 + (i + 1) * 1.6, u = (f - a) / 13; if (u <= 0 || u >= 1) return null; return <g key={i} transform={`translate(${n1((i % 2 ? 1 : -1) * (620 + rnd(i) * 300) * u)} ${n1(-300 * u + 640 * u * u)}) rotate(${n1((rnd(i + 4) - 0.5) * 300 * u)}) scale(${n1((1 - u * 0.35) * 1000)}e-3)`}><Dib o={9} q={[{d: 'M-240,-120 H240 V260 H-240 Z', c: '#FFFDF2'}]} /><Texto x={0} y={168} t={String(i <= 13 ? 16 + i : i - 13)} size={280} c="#9AA7C6" borde={0} /></g>; })}</g>
    {[[190, SOCIA, -1, 0], [890, SOCIO, 1, 2]].map(([x, q, s, a], i) => <Medio key={i} f={f * 0.5} x={x as number} y={1390} e={1.7} flip={s as 1 | -1} q={q as typeof COMPRA} gesto={{ojos: 'sueno', boca: 'floja', mira: [0, 0]}} giro={8 + Math.sin(f * 0.14 + (a as number)) * 7} manos={[[-60, 140], [70, 140]]} />)}<Medio f={f * 0.5} x={540} y={1440} e={1.8} q={COMPRA} pecho={<Traje />} gesto={{ojos: 'sueno', boca: 'o', mira: [0, 0]}} giro={-6 + Math.sin(f * 0.14 + 4) * 7} manos={[[-60, 140], [70, 140]]} />
    {t > 0 && <g transform={`translate(540 400) rotate(-3) scale(${n1(t * 1000)}e-3)`}><Texto x={0} y={0} t="+3 SEMANAS" size={130} c={AMAR} borde={30} /></g>}</Cam></Pintado>
); };
const Pagado: React.FC<PropsPlano> = ({f}) => { const h = 22, b = f < 12 ? -1300 : f < h ? -1300 * (1 - Math.pow((f - 12) / 10, 2)) : f < h + 5 ? 0 : -1300 * Math.pow(lim((f - h - 5) / 9), 1.6), gol = f >= h && f < h + 5 ? (h + 5 - f) * 3 : 0; return (
  <Pintado><Cam x={540} y={960 + Math.sin(f * 3) * gol} z={1.05 + f * 0.0018}><MesaOficina y={-500} />{f >= h && <Lluvia f={f * 1.8} n={18} dinero e={1.3} s={12} />}<BoletoG x={540} y={960} e={1.5} g={4} n={PREMIO} />{f >= h && <SelloT x={540} y={930} t="PAGADO" c={VD2} s={184} w={850} g={-9} />}
    {b > -1290 && <g transform="rotate(-9 540 930)"><Tampon x={540} y={950 + b} w={900} /><Dib o={10} q={[{d: `M540,${n1(600 + b)} L760,${n1(-300 + b)}`, c: LOTERO.camisa, w: 190}]} /><g transform={`translate(540 ${n1(590 + b)}) scale(4)`}><Mano x={0} y={0} g={80} piel={LOTERO.piel} /></g></g>}<Golpe x={540} y={940} f={f - h} r={520} n={16} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 17 · «Pero el grupo son dos mil quinientos: a cada uno le tocan cuatrocientos dólares al año»
const GENTE = MULTITUD(-28, 830, 23.2, 23.6, 7);
const Multitud: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 3, 36), z = Math.exp(mez(Math.log(7), 0, k)), cy = mez(1290, 960, k), t = rebote(f, 27, 36); return (
  <Pintado><Cam x={540} y={cy} z={z * (1.02 + f * 0.0006)}><rect x={-400} y={-400} width={1900} height={2800} fill="#8FCF9C" /><path d="M-400,780 H1500 V2400 H-400 Z" fill="#CFE8C4" stroke={T} strokeWidth={10} />{k > 0.3 && <Relleno P={monte(540, 826, 470, 560, 1, 4)} dinero paso={74} e={0.92} s={8} c="#3E9E62" />}
    {GENTE.map((g, i) => <g key={i} stroke={T} strokeWidth={2.4} strokeLinejoin="round"><path d={g.cuerpos} fill={[MOR, '#B77CF2', '#7D48C9'][i]} /><path d={g.cabezas} fill={['#F3C79C', '#B97A50', '#F6D0A8'][i]} /><path d={g.pelos} fill={['#33232A', '#241A22', '#C9883A'][i]} strokeWidth={1.4} />{k < 0.8 && <path d={g.ojos} fill={T} stroke="none" />}</g>)}</Cam>
    {t > 0 && <g transform={`translate(540 1060) scale(${n1(t * 1000)}e-3)`}><Dib o={11} q={[{d: 'M-400,-150 H400 V150 H-400 Z', c: '#fff'}]} /><Texto x={0} y={26} t="2.500" size={200} c={MOR} borde={0} /><Texto x={0} y={116} t="PERSONAS" size={78} c={T} borde={0} /></g>}<Franja /></Pintado>
); };
const Reparto: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.003}><rect x={-400} y={-400} width={1900} height={2800} fill="#3E7FC0" /><Rayos f={f} a="#3E7FC0" b="#4A8CCE" y={500} /><Relleno P={monte(540, 700, 480, mez(520, 120, lim(f / 30)), 1, 4)} dinero paso={74} e={0.92} s={8} c="#3E9E62" />
    {Array.from({length: 26}, (_, i) => { const u = (rnd(i) + f * 0.045) % 1, x0 = 540 + (rnd(i + 2) - 0.5) * 500, x1 = rnd(i + 7) * 1080; return <Billete key={i} x={mez(x0, x1, u)} y={mez(560, 1500, u * u)} g={f * 10 + i * 40} e={0.95} />; })}
    {Array.from({length: 14}, (_, i) => { const r = i % 2, x = -10 + i * 84, y = (r ? 1290 : 1130) + Math.sin(f * 0.5 + i * 1.3) * 34, c = [MOR, '#B77CF2', '#7D48C9'][i % 3], p = ['#F3C79C', '#B97A50', '#F6D0A8'][(i * 2) % 3]; return <g key={i}><Dib o={9} q={[{d: `M${x},${n1(y + 40)} L${n1(x + (x - 540) * 0.12)},2200`, c, w: 74}]} /><g transform={`translate(${x} ${n1(y)}) scale(2)`}><Abierta x={0} y={0} g={-90 + (x - 540) * 0.02} piel={p} /></g></g>; })}</Cam></Pintado>
);
const Cuatrocientos: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 1, 9), t = rebote(f, 31, 39); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0014}><rect x={-400} y={-400} width={1900} height={2800} fill="#8C7AD0" /><path d="M-400,1560 H1500 V2400 H-400 Z" fill="#6B59B0" stroke={T} strokeWidth={10} />
    <Medio f={f} x={540} y={1190} e={2.2} q={COMPRA} piernas quietas pecho={<Traje />} gesto={{ojos: 'susto', boca: 'floja', mira: [0, 9]}} manos={[[-54, 60], [54, 60]]} /><Maleta x={200} y={1640} e={1.15} abre={1} llena={0} />
    <g transform={`translate(540 ${n1(mez(900, 1222, k))})`}>{[-2, -1, 0, 1].map((i) => <Billete key={i} x={i * 42 + 21} y={-Math.abs(i + 0.5) * -8} g={i * 15 + 7} e={1.15} t="100" />)}</g><g transform="translate(540 1190) scale(2.2)"><Mano x={-40} y={66} g={-60} piel={COMPRA.piel} /><Mano x={40} y={66} g={-120} piel={COMPRA.piel} /></g>
    <Texto x={540} y={450} t="400 $ AL AÑO" size={136} c={AMAR} borde={30} />{t > 0 && <g transform={`translate(540 560) scale(${n1(t * 1000)}e-3)`}><Texto x={0} y={0} t="DURANTE 20 AÑOS" size={92} c="#fff" borde={22} /></g>}</Cam></Pintado>
); };

// ------------------------------------------------------------------ 18 · «Y la lotería ya ha puesto un límite, para que nadie vuelva a entrar diciendo:»
const Limite: React.FC<PropsPlano> = ({f}) => { const k = f < 24 ? 0 : 1, y = f < 24 ? -260 : 560 - Math.exp(-(f - 24) / 5) * 120 * Math.cos((f - 24) * 0.8), y1 = f < 14 ? -260 : f < 24 ? mez(-260, 560, Math.pow((f - 14) / 10, 2)) : y; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0014}><Super f={f} id="l18" suelo={1560} estantes={[[-330, 620], [330, 420], [790, 620]]} /><Medio f={f} x={360} y={1030} e={1.9} flip={-1} q={CAJERA} pecho={<Delantal />} gesto={{ojos: k ? 'feliz' : 'calma', boca: 'sonrisa', mira: [-3, -7]}} manos={k ? [[-96, -90], [84, 120]] : [[-70, 130], [70, 130]]} abiertas={!!k} /><Mostrador x0={-400} x1={1500} y={1220} suelo={1660} t="" /><Maquina x={800} y={1230} e={1.2} f={f} />
    <g transform={`translate(540 ${n1(y1)})`}><path d="M-300,-1200 V-120 M300,-1200 V-120" stroke={T} strokeWidth={16} /><Tablon x={0} y={0} w={920} h={290} t="LÍMITE" s={170} c="#FFF3DC" /><Texto x={0} y={122} t="POR TIENDA" size={74} c={ROJO} borde={0} /></g></Cam></Pintado>
); };
const Puerta: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 16), e = mez(1.15, 2.05, lim((f - 8) / 48)), a = Math.abs(Math.sin(f * 0.34)); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0022}><rect x={-400} y={-400} width={1900} height={2800} fill="#BFE3E4" /><rect x={-400} y={-400} width={1900} height={760} fill="#7FBBC4" /><path d="M-400,1420 H1500 V2400 H-400 Z" fill="#EAF4F4" stroke={T} strokeWidth={10} />
    <rect x={130} y={480} width={820} height={950} fill="#FFE9A8" stroke={T} strokeWidth={14} /><clipPath id="lpue"><rect x={138} y={488} width={804} height={934} /></clipPath><g clipPath="url(#lpue)">{Array.from({length: 9}, (_, i) => <path key={i} transform={`rotate(${i * 22 - 88} 540 1300)`} d="M540,1300 L470,300 H610 Z" fill="#FFF5CF" opacity={0.8} />)}{[-1, 1].map((s) => <g key={s} transform={`translate(${n1(540 + s * (205 + k * 380))} 955)`}><rect x={-202} y={-470} width={404} height={940} fill="#A9DDF0" fillOpacity={0.9} stroke={T} strokeWidth={14} /><path d="M-120,-380 L40,-440 M-120,-280 L120,-370" stroke="#fff" strokeWidth={18} strokeLinecap="round" /></g>)}</g><path d="M130,1430 V480 H950 V1430" fill="none" stroke={T} strokeWidth={26} /><path d="M130,1430 V480 H950 V1430" fill="none" stroke="#2C8F90" strokeWidth={10} />
    <path d="M150,1430 H930 L1160,1980 H-80 Z" fill="#FFF0B8" opacity={0.8} /><ellipse cx={540} cy={n1(1180 + e * 290)} rx={n1(120 * e)} ry={n1(24 * e)} fill={T} opacity={0.25} /><Medio f={f} x={540} y={1180 - e * 20 - a * 18} e={e} q={COMPRA} piernas quietas pecho={<Traje />} gesto={{ojos: 'feliz', boca: f > 40 ? 'grito' : 'sonrisa', mira: [0, 0]}} manos={[[-92, 118], [92, mez(118, -130, tramo(f, 34, 46))]]} abiertas={f > 36} /><Maleta x={540 - 100 * e} y={1180 - e * 20 + e * 250} e={e * 0.62} />
    <Dib o={11} q={[{d: 'M240,372 H840 V492 H240 Z', c: ROJO}]} /><Texto x={540} y={456} t="SUPERMERCADO" size={63} c="#fff" borde={0} /></Cam></Pintado>
); };
const Bucle: React.FC<PropsPlano> = ({f, dur}) => { const g = f - dur, ola = Math.pow(lim((f - 9) / (dur - 10)), 1.15); return <Pintado><Cam x={CAM0.x} y={CAM0.y} z={CAM0.z}><Escena0 f={g} id="lb" ola={ola} llega={lim((f + 6) / 16)} calma={f < 9 ? 1 : 0} /></Cam></Pintado>; };

export const _2 = {Entra, Reloj, BOL, NEG, VD, tinte};
export const PLANOS_LOTERIA2: Record<string, React.FC<PropsPlano>> = {lo_mapa: MapaVa, lo_maquina: MaquinaSuelta, lo_45mil: Cuarenta, lo_faltan: Faltan, lo_persiana: Persiana, lo_sincomprar: SinComprar, lo_agujero: Agujero, lo_bolas: Bolas, lo_brilla: Brilla, lo_ricos: Ricos, lo_lupa: Lupa, lo_duda: Duda, lo_notienda: NoTienda, lo_trampa: Trampa, lo_semanas: Semanas, lo_pagado: Pagado, lo_multitud: Multitud, lo_reparto: Reparto, lo_400: Cuatrocientos, lo_limite: Limite, lo_puerta: Puerta, lo_bucle: Bucle};
