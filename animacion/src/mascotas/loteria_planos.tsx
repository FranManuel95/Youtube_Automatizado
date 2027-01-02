// Short 37: planos de las frases 1 a 7 (la idea, las cuentas y el plazo). Piezas y decorados, en `loteria_set.tsx`.
import React from 'react';
import {AMAR, BOL, Barra, Billete, Bola, BoletoG, Bombo, CAJERA, COMPRA, Delantal, Dias, Entra, Lluvia, MH, MOR, MW, Maleta, Maquina, Mini, Mostrador, Muro, NEG, OlaBol, ROJO, Relleno, Reloj, SOCIA, SOCIO, Super, Traje, VD, monte} from './loteria_set';
import {Persona, Ropa} from './hielo_set';
import {Bicho} from './hielo_planos';
import {Medio} from './niagara_set';
import {Primer} from './fudai_planos';
import {Golpe, Texto} from './piloto_escenas';
import {Cam, Dib, Mano, T, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const NADA = <g />;
const ropa = (q: typeof COMPRA): Ropa => ({abrigo: q.camisa, pantalon: q.pantalon, gorro: '#fff', piel: q.piel, pelo: q.pelo, estilo: q.estilo});
export const R_COMPRA = ropa(COMPRA), R_SOCIA = ropa(SOCIA), R_SOCIO = ropa(SOCIO), R_CAJERA = ropa(CAJERA);

// ------------------------------------------------------------------ 1 · «¡Los quiero todos!»
export const CAM0 = {x: 540, y: 960, z: 1.03};
/** el fotograma 0. `ola` 0-1 = cuánto se ha levantado; `llega` 0-1 = quien compra ya está en su sitio. Lo usa también el cierre, para el bucle */
export const Escena0: React.FC<{f: number; id: string; ola?: number; llega?: number; calma?: number}> = ({f, id, ola = 1, llega = 1, calma = 0}) => { const su = 1560, b = Math.sin(f * 0.5) * 8; return (
  <Super f={f} id={id} suelo={su} estantes={[[-330, 620], [330, 420], [790, 620]]}>
    {ola > 0 && <OlaBol f={f} x={mez(900, 190, ola)} y={su - 30} h={mez(200, 1300, ola)} rompe={mez(0.2, 1, ola)} caen={ola > 0.8 ? 16 : 0} />}
    <Medio f={f} x={190} y={1010} e={1.72} flip={-1} q={CAJERA} pecho={<Delantal />} gesto={calma > 0.5 ? {ojos: 'calma', boca: 'leve', mira: [-6, 0]} : {ojos: 'susto', boca: 'grito', mira: [-5, -9], suda: true}} manos={calma > 0.5 ? [[-70, 130], [70, 130]] : [[-128, -116 + b], [112, -128 - b]]} abiertas={calma <= 0.5} giro={calma > 0.5 ? 0 : 8} />
    <Mostrador x1={440} y={1196} suelo={su} tx={226} ts={80} />
    {llega > 0 && <g transform={`translate(${n1(mez(640, 0, llega))} 0)`}><Medio f={f * 1.2} x={706} y={1034 - Math.abs(Math.sin(f * 0.34)) * 16} e={1.8} q={COMPRA} piernas quietas={llega >= 1} pecho={<Traje />} gesto={{ojos: 'feliz', boca: f % 10 < 6 ? 'grito' : 'sonrisa', mira: [-6, 0]}} manos={[[-158, mez(40, -74, llega) + b], [158, mez(40, -104, llega) - b]]} abiertas /></g>}
    {llega > 0.5 && <Maleta x={330} y={1196} e={0.82} abre={lim(llega * 2 - 1)} />}
    {/* los primeros boletos que llegan al mostrador */}
    {ola >= 1 && Array.from({length: 9}, (_, i) => <Mini key={i} x={-10 + i * 52 + rnd(i) * 30} y={su - 40 + rnd(i + 3) * 50} g={rnd(i) * 180} e={1.25} k={i % 3} />)}
  </Super>
); };
const F0: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={CAM0.x} y={CAM0.y} z={CAM0.z + f * 0.0035} r={Math.sin(f * 0.34) * 0.6}><Escena0 f={f} id="l0" /></Cam></Pintado>;

// ------------------------------------------------------------------ 2 · «Esto pasó de verdad: un grupo intenta comprar todos los números de la lotería»
const SuperAbierto: React.FC<PropsPlano> = ({f}) => { const a = f / 22, x = mez(900, 560, lim(f / 52)); return (
  <Pintado><Cam x={mez(560, 530, lim(f / 58))} y={1010} z={1.1 + f * 0.0012}><Super f={f} id="l1" suelo={1290} estantes={[[-360, 380], [470, 480], [1000, 620]]}>
    <Maquina x={232} y={1090} f={f} e={0.86} />
    <g transform="translate(20 1400) scale(1.24)"><Persona f={f} x={0} y={0} flip={-1} ropa={R_CAJERA} inc={0.04} gesto={{ojos: 'susto', boca: 'o', mira: [-6, 0]}} manos={[[90, -190], [40, -180]]} tocado={NADA} /></g>
    <Mostrador x1={400} y={1088} suelo={1420} ts={74} tx={222} />
    {/* el grupo entra con sus maletas */}
    {[[640, R_SOCIA, 0.62], [330, R_SOCIO, 0.3], [0, R_COMPRA, 0]].map(([dx, r, q], i) => <g key={i} transform={`translate(${n1(x + (dx as number))} ${1470 + (2 - i) * -16}) scale(1.34)`}><Maleta x={-104} y={-64 - Math.abs(Math.sin((a + (q as number)) * 6.28)) * 8} e={0.62} /><Persona f={f} x={0} y={0} ropa={r as Ropa} anda={a + (q as number)} inc={-0.12} gesto={{ojos: i === 2 ? 'feliz' : 'firme', boca: 'sonrisa', mira: [-6, 0]}} manos={[[-104, -196], [66, -226]]} tocado={NADA} /></g>)}
  </Super></Cam></Pintado>
); };
/** el rollo con TODAS las combinaciones, que no se acaba */
const Rollo: React.FC<PropsPlano> = ({f}) => { const d = f * 9 + Math.pow(Math.max(0, f - 14), 1.9) * 2.4, paso = 150, n0 = Math.floor(d / paso), cs = (k: number) => { const q = [1, 2, 3, 4, 5, 6]; let r = k; const t: number[] = [...q]; t[5] = 6 + (r % 39); r = Math.floor(r / 39); t[4] = 5 + Math.min(r, 20); if (t[5] <= t[4]) t[5] = t[4] + 1; return t; }; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.001} r={-2}><rect x={-400} y={-400} width={1900} height={2800} fill="#2C8F90" /><g stroke={tinte('#2C8F90', T, 0.2)} strokeWidth={14}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M-400,${-100 + i * 270} H1500`} />)}</g>
    <Dib o={12} q={[{d: 'M96,-300 H984 V2300 H96 Z', c: '#FFFDF2'}]} /><path d="M140,-300 V2300 M940,-300 V2300" stroke={ROJO} strokeWidth={7} strokeDasharray="6 24" />
    {Array.from({length: 15}, (_, i) => { const k = n0 + i - 1, y = -60 + i * paso - (d % paso); return <g key={k}>{cs(Math.max(0, k)).map((v, m) => <g key={m}><circle cx={212 + m * 131} cy={n1(y)} r={54} fill={m === 5 ? AMAR : '#fff'} stroke={T} strokeWidth={8} /><Texto x={212 + m * 131} y={y + 22} t={String(v)} size={64} c={T} borde={0} /></g>)}</g>; })}
    {/* la mano que va tachando */}
    <g transform={`translate(${n1(890 + Math.sin(f * 0.9) * 36)} ${n1(1180 + Math.cos(f * 0.7) * 24)}) rotate(-24)`}><Dib o={9} q={[{d: 'M0,0 L-16,40 H16 Z', c: '#F6CBA4'}, {d: 'M-16,40 H16 V250 H-16 Z', c: AMAR}]} /><Dib o={10} q={[{d: 'M70,230 L330,1100', c: MOR, w: 150}]} /><g transform="translate(18 200) scale(2.5)"><Mano x={0} y={0} g={-112} piel={COMPRA.piel} /></g></g></Cam></Pintado>
); };

// ------------------------------------------------------------------ 3 · «¿Todos? ¿Y cuántos son?»
const Uno: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 9, 40), z = Math.exp(mez(Math.log(7.2), 0, k)), e = mez(1.14, 0.3, k), P: [number, number][] = [[-120, -120], [1200, -120], [1200, 2040], [-120, 2040]]; return (
  <Pintado><rect x={-20} y={-20} width={1120} height={1960} fill="#9FD3D8" /><g transform={`translate(540 860) scale(${n1(z * 1000)}e-3) translate(-540 -860)`} opacity={lim(k * 7)}><Relleno P={P} f={f} paso={74} e={1.16} s={5} borde={0} baila={k < 1 ? 0 : 5} /></g>
    <g transform={`rotate(${n1(Math.sin(f * 0.2) * 3)} 540 860)`}><BoletoG x={540} y={860} e={e} brilla={k > 0.5 ? 0.9 : 0} /></g>
    {k < 0.5 && <g transform={`translate(${n1(mez(540, 1000, k * 2))} ${n1(1180 + k * 1400)}) scale(3.1)`}><Dib o={7} q={[{d: 'M20,20 L120,330', c: MOR, w: 74}]} /><Mano x={0} y={0} g={-104} piel={COMPRA.piel} /></g>}</Pintado>
); };

// ------------------------------------------------------------------ 4 · «Siete millones, a dólar cada uno. Y el premio es de veintisiete»
const punto = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const Cuestan: React.FC<PropsPlano> = ({f}) => { const k = Math.pow(lim(f / 20), 0.5), c = f >= 20 ? 7059052 : 7059052 * k * 0.98 + f * 137, d = rebote(f, 30, 40); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0012}><Super f={f} id="l4" suelo={1500} oscuro={0.22} estantes={[[-330, 560], [290, 500], [850, 560]]} />
    <Relleno P={monte(540, 1700, 900, 1010, 0.35 + 0.65 * k, 3)} f={0} paso={72} e={1.14} s={2} />
    <Medio f={f} x={250} y={1210} e={1.5} flip={-1} q={COMPRA} piernas quietas pecho={<Traje />} gesto={{ojos: 'susto', boca: 'sonrisa', mira: [-5, -6]}} manos={[[-112, -84], [96, 110]]} abiertas />
    <g transform={`translate(540 400) scale(${n1((1 + (f >= 20 && f < 26 ? 0.06 : 0)) * 1000)}e-3)`}><Texto x={0} y={0} t={punto(c)} size={172} c={AMAR} borde={30} /><Texto x={0} y={110} t="NÚMEROS DISTINTOS" size={80} c="#fff" borde={19} /></g>
    {d > 0 && <g transform={`translate(706 890) rotate(6) scale(${n1(d * 1000)}e-3)`}><Dib o={11} q={[{d: 'M-264,-132 H264 V132 H-264 Z', c: '#FFFDF2'}]} /><Mini x={-182} y={0} e={1.7} g={-6} /><Texto x={-84} y={30} t="=" size={96} c={T} borde={0} /><Billete x={92} y={0} e={1.75} t="1 $" /></g>}<Golpe x={706} y={890} f={f - 34} r={250} n={10} /></Cam></Pintado>
); };
/** la balanza: 7 contra 27 */
const Balanza: React.FC<PropsPlano> = ({f}) => { const b = mez(-3, 15, rebote(f, 18, 34)), a = (b * Math.PI) / 180, L = 292, cx = 540, cy = 720, iz = [cx - L * Math.cos(a), cy - L * Math.sin(a)], de = [cx + L * Math.cos(a), cy + L * Math.sin(a)], t = rebote(f, 14, 23), plato = (x: number, y: number, q: React.ReactNode) => <g><path d={`M${n1(x)},${n1(y)} L${n1(x - 160)},${n1(y + 300)} M${n1(x)},${n1(y)} L${n1(x + 160)},${n1(y + 300)}`} stroke={T} strokeWidth={9} />{q}<Dib o={9} q={[{d: `M${n1(x - 190)},${n1(y + 296)} H${n1(x + 190)} Q${n1(x + 150)},${n1(y + 366)} ${n1(x)},${n1(y + 366)} Q${n1(x - 150)},${n1(y + 366)} ${n1(x - 190)},${n1(y + 296)} Z`, c: '#C9D2E6'}]} /></g>; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0012}><rect x={-400} y={-400} width={1900} height={2800} fill="#5E43B8" />{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + f * 0.3} 540 900)`} d="M540,900 L380,-900 H700 Z" fill={i % 2 ? '#6B4FC8' : '#5E43B8'} />)}
    <Dib o={11} q={[{d: 'M506,690 H574 L596,1500 H484 Z', c: AMAR}, {d: 'M320,1500 H760 V1580 H320 Z', c: '#E0A52E'}]} /><Dib o={11} q={[{d: lin(iz as [number, number], de as [number, number]), c: AMAR, w: 40}]} /><circle cx={cx} cy={cy} r={46} fill="#FFF3DC" stroke={T} strokeWidth={12} />
    {plato(iz[0], iz[1], <Relleno P={monte(iz[0], iz[1] + 300, 150, 190, 1, 2)} paso={52} e={0.8} s={4} borde={9} />)}
    {plato(de[0], de[1], <g><Relleno P={monte(de[0], de[1] + 300, 170, 330, 1, 7)} paso={58} e={0.72} s={9} borde={9} dinero c="#3E9E62" /></g>)}
    <g transform={`translate(${n1(iz[0] + 22)} ${n1(iz[1] + 480)})`}><Texto x={0} y={0} t="7" size={200} c="#fff" borde={30} /><Texto x={0} y={74} t="MILLONES" size={66} c="#fff" borde={17} /></g>
    {t > 0 && <g transform={`translate(${n1(de[0] - 22)} ${n1(de[1] + 486)}) scale(${n1(t * 1000)}e-3)`}><Texto x={0} y={0} t="27" size={250} c={AMAR} borde={34} /><Texto x={0} y={78} t="MILLONES" size={76} c={AMAR} borde={19} /></g>}
    <Texto x={270} y={430} t="COMPRARLOS" size={62} c="#fff" borde={18} /><Texto x={814} y={430} t="EL PREMIO" size={70} c={AMAR} borde={18} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 5 · «¡Entonces ganan seguro!» — el único plano de Topo y Chispa
const Seguro: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 540, y: 960, z: 1.02 + f * 0.0012}; return (
  <><Pintado><Cam {...cam}><Super f={f} id="l5" suelo={1400} estantes={[[-330, 560], [290, 500], [850, 560]]} /><Lluvia f={f * 1.6} n={18} dinero e={1.3} s={3} /><Relleno P={monte(540, 2100, 1060, 900, 1, 5)} dinero paso={92} e={1.24} c="#3E9E62" s={4} /></Cam></Pintado>
    <Bicho q="chispa" id="lch" cam={cam} en={[815, 1420]} e={0.66} acciones={[{f: 0, accion: 'piensa', mira: [-0.9, -0.2]}]} voz={voz} /><Bicho q="topo" id="lto" cam={cam} en={[400, 1380]} e={0.98} acciones={[{f: 0, accion: 'salta', mira: [0.2, -0.6]}]} voz={voz} /></>
); };

// ------------------------------------------------------------------ 6 · «Solo si los tienen todos. Si les falta uno y sale ese, lo pierden casi todo»
const MuroLleno: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.14 - tramo(f, 0, 40) * 0.1}><Muro estado={(i, j) => rebote(f, (16 - j) * 1.5 + rnd(i * 5 + j) * 9 - 8, (16 - j) * 1.5 + rnd(i * 5 + j) * 9 - 2)} />
    <rect x={-300} y={1480} width={1700} height={900} fill="#2C8F90" stroke={T} strokeWidth={10} /><Medio f={f} x={540} y={1180} e={1.9} q={COMPRA} piernas quietas pecho={<Traje />} gesto={{ojos: f > 30 ? 'feliz' : 'susto', boca: 'sonrisa', mira: [0, -7]}} manos={[[-130, -96], [130, -100]]} abiertas /></Cam></Pintado>
);
/** casilla del número que falta */
const HI = 3, HJ = 6, HX = -180 + (HI + 0.5) * MW, HY = -90 + (HJ + 0.5) * MH;
const UnoFalta: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 14), s = f - 25, g = f - 3, v = s >= 0; return (
  <Pintado><Cam x={mez(540, HX, k)} y={mez(960, HY + 60, k)} z={mez(1.1, 2.5, k) + f * 0.003}><Muro estado={(i, j) => (i === HI && j === HJ && g >= 0 ? 0 : 1)} /><g fill={NEG} opacity={v ? 0.45 : 0}><rect x={-400} y={-400} width={HX - MW / 2 + 400} height={2900} /><rect x={HX + MW / 2} y={-400} width={1200} height={2900} /><rect x={HX - MW / 2} y={-400} width={MW} height={HY - MH / 2 + 400} /><rect x={HX - MW / 2} y={HY + MH / 2} width={MW} height={1900} /></g>
    {g >= 0 && g < 26 && <g transform={`translate(${n1(HX + g * 3)} ${n1(HY + g * g * 1.1)}) rotate(${n1(g * 7)})`}><rect x={-MW / 2 + 6} y={-MH / 2 + 6} width={MW - 12} height={MH - 12} rx={8} fill={BOL} stroke={T} strokeWidth={6} /></g>}
    <rect x={HX - MW / 2} y={HY - MH / 2} width={MW} height={MH} fill={NEG} stroke={v ? ROJO : T} strokeWidth={v ? 11 + Math.sin(f * 0.9) * 4 : 6} />{!v && f > 12 && <Texto x={HX} y={HY + 32} t="?" size={92} c="#fff" borde={0} />}
    {v && <g fontFamily="Arial, sans-serif" fontWeight={900} fontSize={42} textAnchor="middle" fill={ROJO}>{[4, 12, 21, 28, 33, 41].map((n, m) => <text key={m} x={HX - 54 + (m % 3) * 54} y={HY - 8 + Math.floor(m / 3) * 50} opacity={lim((s - m * 1.5) / 3)}>{n}</text>)}</g>}
    {v && <g transform={`translate(${HX} ${HY - 150}) scale(${n1(rebote(f, 25, 34) * 1000)}e-3)`}><Texto x={0} y={0} t="¿Y SI SALE ESTE?" size={39} c={AMAR} borde={12} /></g>}</Cam></Pintado>
); };
/** el dinero se va por el agujero negro */
const Pierden: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0025} r={Math.sin(f * 0.8) * 0.5}><Muro estado={(i, j) => (i >= 4 && i <= 5 && j >= 2 && j <= 4 ? 0 : 1)} /><rect x={-300} y={-300} width={1700} height={2600} fill={T} opacity={0.38} /><rect x={540} y={166} width={360} height={384} fill="#05060F" stroke={ROJO} strokeWidth={13} />{[0, 1, 2].map((i) => <ellipse key={i} cx={720} cy={358} rx={n1(150 - ((f * 5 + i * 50) % 150))} ry={n1(150 - ((f * 5 + i * 50) % 150))} fill="none" stroke="#4B4A8A" strokeWidth={8} />)}
    {Array.from({length: 24}, (_, i) => { const u = (i / 24 + f * 0.03) % 1, q = 1 - u, x = q * q * 300 + 2 * q * u * 90 + u * u * 720, y = q * q * 1420 + 2 * q * u * 420 + u * u * 358; return <Billete key={i} x={x + Math.sin(i * 2.3) * 70 * q} y={y + Math.cos(i * 1.9) * 60 * q} g={f * 9 + i * 50} e={mez(1.7, 0.25, u)} />; })}
    <Medio f={f} x={690} y={1180} e={2.3} q={COMPRA} pecho={<Traje />} gesto={{ojos: 'susto', boca: 'grito', mira: [-3, -9], suda: true}} manos={[[-92, -70], [96, -66]]} quietas />
    <Maleta x={270} y={1560} e={1.5} abre={1} llena={mez(1, 0.1, lim(f / 34))} /></Cam></Pintado>
);

// ------------------------------------------------------------------ 7 · «Y hay que sacarlos en tres días, antes del sorteo del sábado»
const Calendario: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 8, 32), t = rebote(f, 28, 37); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0012}><rect x={-400} y={-400} width={1900} height={2800} fill="#7FBBC4" /><g transform="rotate(-2 540 700)"><Dib o={12} q={[{d: 'M50,300 H1030 V1210 H50 Z', c: '#FFFDF2'}, {d: 'M50,300 H1030 V470 H50 Z', c: ROJO}]} />{[150, 350, 540, 730, 930].map((x) => <Dib key={x} o={8} q={[{d: `M${x},250 V350`, c: '#C9D2E6', w: 22}]} />)}<Texto x={540} y={424} t="FEBRERO 1992" size={110} c="#fff" borde={0} />
      {['MIÉ', 'JUE', 'VIE', 'SÁB'].map((d, i) => { const x = 182 + i * 240, p = rebote(f, 2 + i * 7, 9 + i * 7), s = i === 0 || i === 3; return <g key={d}><Texto x={x} y={566} t={d} size={78} c={i === 3 ? ROJO : T} borde={0} /><path d={`M${x + 122},490 V1180`} stroke={i < 3 ? '#C9D2E6' : 'none'} strokeWidth={8} /><g transform={`translate(${x} 760) scale(${n1(Math.max(0.001, p) * 1000)}e-3)`}>{s && <circle r={104} cy={-4} fill={i ? ROJO : '#C9D2E6'} stroke={T} strokeWidth={10} />}<Texto x={0} y={44} t={String(12 + i)} size={136} c={i === 3 ? '#fff' : T} borde={0} /></g>{s && p > 0.5 && <Texto x={x} y={950} t="SORTEO" size={58} c={i ? ROJO : '#7C86A4'} borde={0} />}</g>; })}
      {k > 0 && <g><path d={`M196,1060 H${n1(mez(196, 880, k))}`} stroke={T} strokeWidth={46} strokeLinecap="round" /><path d={`M196,1060 H${n1(mez(196, 880, k))}`} stroke={MOR} strokeWidth={26} strokeLinecap="round" /><Dib o={10} q={[{d: `M${n1(mez(200, 884, k))},1004 l74,56 l-74,56 Z`, c: MOR}]} /></g>}</g>
    {t > 0 && <g transform={`translate(540 1330) rotate(-4) scale(${n1(t * 1000)}e-3)`}><Texto x={0} y={0} t="¡3 DÍAS!" size={220} c={AMAR} borde={36} /></g>}<Golpe x={540} y={1260} f={f - 32} r={330} n={12} /></Cam></Pintado>
); };
const Sorteo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0022}><rect x={-400} y={-400} width={1900} height={2800} fill="#3B2C86" />{[[120, -14], [540, 0], [960, 14]].map(([x, g], i) => <path key={i} transform={`rotate(${n1((g as number) + Math.sin(f * 0.06 + i) * 5)} ${x} -60)`} d={`M${x},-60 L${(x as number) - 250},1700 H${(x as number) + 250} Z`} fill="#8D7BF0" opacity={0.3} />)}
    <path d="M-400,1380 H1500 V2400 H-400 Z" fill="#5B3FA8" stroke={T} strokeWidth={10} /><Dib o={10} q={[{d: 'M170,1330 H910 L960,1440 H120 Z', c: '#B77CF2'}]} /><Bombo x={540} y={930} r={300} f={f * 1.5} />
    <Reloj x={850} y={450} r={128} h={9 + f * 0.05} c="#FFF3DC" />
    <g transform="translate(380 440)"><Dib o={11} q={[{d: 'M-270,-92 H270 V92 H-270 Z', c: ROJO}]} /><g fill={AMAR}>{Array.from({length: 11}, (_, i) => <g key={i}><circle cx={-250 + i * 50} cy={-76} r={(i + Math.floor(f / 5)) % 2 ? 10 : 6} /><circle cx={-250 + i * 50} cy={76} r={(i + Math.floor(f / 5)) % 2 ? 6 : 10} /></g>)}</g><Texto x={0} y={40} t="SÁBADO" size={116} c="#fff" borde={0} /></g></Cam></Pintado>
);

// ------------------------------------------------------------------ portada
const Portada: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={520} y={790} z={1.02}><Escena0 f={f} id="lp" /></Cam></Pintado>;
export const _ = {Bola, Dias, Barra, VD, Entra};
export const PLANOS_LOTERIA: Record<string, React.FC<PropsPlano>> = {lo_f0: F0, lo_super: SuperAbierto, lo_rollo: Rollo, lo_uno: Uno, lo_cuestan: Cuestan, lo_balanza: Balanza, lo_seguro: Seguro, lo_muro: MuroLleno, lo_falta: UnoFalta, lo_pierden: Pierden, lo_calendario: Calendario, lo_sorteo: Sorteo, lo_portada: Portada};
