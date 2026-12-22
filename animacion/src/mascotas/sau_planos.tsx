// Short 14 pintado: los planos de la historia de la iglesia de Sau, por nombre (los pide `episodio.json` en «pintados»).
//   niebla · ventana · barca · pueblo  (sau_pintura.tsx, la muestra aprobada)
//   estaciones · grifo · presa · topo · mudanza · inunda · vaiven · grietas · nivel_baja · chispa · entera · moviles · atasco · gota · lluvia · nivel_sube · tapa · final
// El mundo va pintado; Chispa, Topo y Bit, como siempre. La franja del subtítulo (y 870-1030) queda libre de caras.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISENOS} from '../short/Muneco';
import {Acabado, FiltrosPintura, Haces, Mascota, Motas, Pintado, PropsPlano, Reflejo, lim, mez, n1, rnd, suave, tinte, tramo} from './pintura';
import {Alga, Arbol, Bancos, Casa, Cielo, Cumulo, Mujer, Nino, PaisajeLago, Pez, PlanoBarca, PlanoNiebla, PlanoPueblo, PlanoVentana, Risco, Torre} from './sau_pintura';
import {Barca, CamionMudanza, CocheAtras, DeEspaldas, Grifo, Iglesia, Lluvia, Maleta, Nubarrones, PIEDRA_SECA, PIEDRA_SECA_SOMBRA, Salpicaduras, SueloSeco} from './sau_piezas';

// ------------------------------------------------------------------ agua en corte: la cámara está a medias dentro del pantano
const AguaCorte: React.FC<{p: string; f: number; nivel: number; c?: [string, string, string]; op?: number; mueve?: number; luz?: number; capa?: number}> = ({p, f, nivel, c = ['#8FDCCB', '#2A8C9C', '#0A3B54'], op = 0.86, capa = 0.4, mueve = 1, luz = 0.6}) => {
  const xs = Array.from({length: 40}, (_, i) => -60 + i * 31);
  const ola = (x: number, fa = 0) => nivel + (Math.sin(x / 105 + f / 6 + fa) * 9 + Math.sin(x / 43 - f / 4.3 + fa) * 4) * mueve;
  const linea = xs.map((x) => `${x},${n1(ola(x))}`).join(' L');
  return (
    <g>
      <defs>
        <linearGradient id={`${p}-ac`} x1="0" y1={n1(nivel)} x2="0" y2={n1(nivel + 1150)} gradientUnits="userSpaceOnUse">{c.map((q, i) => <stop key={i} offset={[0, 0.4, 1][i]} stopColor={q} />)}</linearGradient>
        <clipPath id={`${p}-acc`}><path d={`M${linea} L1200,2200 L-60,2200 Z`} /></clipPath>
      </defs>
      {/* el «multiplicar» va en el propio grupo recortado: dentro de otro recorte dejaría de ver lo que hay debajo del agua */}
      <g clipPath={`url(#${p}-acc)`} style={{mixBlendMode: 'multiply'}}><rect x={-60} y={n1(nivel - 40)} width={1260} height={2100} fill={`url(#${p}-ac)`} opacity={op} /></g>
      <g clipPath={`url(#${p}-acc)`}>
        <rect x={-60} y={n1(nivel - 40)} width={1260} height={2100} fill={`url(#${p}-ac)`} opacity={capa} />
        <rect x={-60} y={n1(nivel - 40)} width={1260} height={n1(2060 - nivel)} filter={`url(#${p}-causticas)`} opacity={0.26 * luz} style={{mixBlendMode: 'screen'}} transform={`translate(${n1(Math.sin(f / 20) * 14)} 0)`} />
        <Haces p={p} x={430} y={nivel - 30} f={f} op={luz} dir={0.24} largo={1300} n={7} />
        <path d={`M${linea}`} stroke="#0E5468" strokeWidth={46} fill="none" opacity={0.4} filter={`url(#${p}-d10)`} />
      </g>
      <path d={`M${xs.map((x) => `${x},${n1(ola(x, 1.4) - 13)}`).join(' L')} L${xs.slice().reverse().map((x) => `${x},${n1(ola(x))}`).join(' L')} Z`} fill="#BFEFE6" opacity={0.75} />
      <path d={`M${linea}`} stroke="#F4FFFB" strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  );
};
const Burbujas: React.FC<{f: number; n?: number; x: number; y: number; ancho?: number; hasta: number; semilla?: number}> = ({f, n = 14, x, y, ancho = 90, hasta, semilla = 1}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const per = 34 + rnd(i + semilla) * 26, q = ((f + rnd(i * 3 + semilla) * per) % per) / per, r = 5 + rnd(i + 6) * 13, yy = mez(y, hasta, q);
    if (yy < hasta + 10) return null;
    return <g key={i} transform={`translate(${n1(x + (rnd(i * 5 + semilla) - 0.5) * ancho + Math.sin(f / 5 + i) * 12)} ${n1(yy)})`}><circle r={n1(r)} fill="#D9FFF6" opacity={0.2} /><circle r={n1(r)} fill="none" stroke="#F0FFFB" strokeWidth={2.6} opacity={0.8} /><circle cx={n1(-r * 0.35)} cy={n1(-r * 0.35)} r={n1(r * 0.24)} fill="#fff" /></g>;
  })}</g>
);
const Pajaros: React.FC<{f: number; n?: number; y?: number; c?: string; semilla?: number}> = ({f, n = 6, y = 480, c = '#2E2A48', semilla = 1}) => (
  <g>{Array.from({length: n}, (_, i) => { const x = ((rnd(i + semilla) * 1200 + f * (4 + rnd(i + 2) * 4)) % 1300) - 100, yy = y + rnd(i + 5) * 240 + Math.sin(f / 9 + i) * 22, a = Math.sin(f / 2.3 + i * 2) * 11; return <path key={i} d={`M${n1(x - 24)},${n1(yy - a)} Q${n1(x - 8)},${n1(yy - 6)} ${n1(x)},${n1(yy)} Q${n1(x + 8)},${n1(yy - 6)} ${n1(x + 24)},${n1(yy - a)}`} stroke={c} strokeWidth={5.5} fill="none" strokeLinecap="round" />; })}</g>
);
const Mata: React.FC<{x: number; y: number; h: number; f: number; c: string; i: number; gros?: number}> = ({x, y, h, f, c, i, gros = 5}) => {
  const v = Math.sin(f / 14 + i) * h * 0.09;
  return <path d={`M${n1(x - h * 0.2)},${n1(y)} Q${n1(x - h * 0.22)},${n1(y - h * 0.5)} ${n1(x - h * 0.36 + v)},${n1(y - h * 0.86)} M${n1(x)},${n1(y)} Q${n1(x)},${n1(y - h * 0.6)} ${n1(x + 2 + v)},${n1(y - h)} M${n1(x + h * 0.2)},${n1(y)} Q${n1(x + h * 0.24)},${n1(y - h * 0.5)} ${n1(x + h * 0.4 + v)},${n1(y - h * 0.78)}`} stroke={c} strokeWidth={gros} fill="none" strokeLinecap="round" />;
};

// ------------------------------------------------------------------ 5 · novecientos años: las estaciones pasan y la iglesia sigue
const PlanoEstaciones: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'es', s = lim(f / dur, 0, 0.9999) * 4, i = Math.floor(s), u = s - i, k = tramo(u, 0.74, 1);
  const c = (...q: string[]) => tinte(q[i], q[Math.min(3, i + 1)], k);
  const v = (...q: number[]) => mez(q[i], q[Math.min(3, i + 1)], k);
  const sx = 60 + u * 960, sy = 640 - Math.sin(Math.PI * u) * 330, nieve = v(0, 0, 0, 1), hoja = v(1, 1, 1, 0);
  const prado = c('#8FC657', '#D6B848', '#B98545', '#EEF3FA'), prado2 = c('#4E9A48', '#A98A34', '#7E5330', '#C4D2E6');
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} clara={[0.90, 0.82, 0.62]} sombra={[0.17, 0.17, 0.32]} />
      <Cielo p={p} c={[c('#5FB2E8', '#3A98E0', '#C77F5E', '#93A9C8'), c('#A6D8EE', '#8CCBEE', '#EDB277', '#C3D0E2'), c('#EAF3DE', '#FFEBB6', '#FFE0AE', '#EDF1F7')]} sol={[sx, sy]} r={620} />
      <circle cx={n1(sx)} cy={n1(sy)} r={50} fill="#FFFDF0" />
      {[0, 1, 2].map((q) => <Cumulo key={q} p={p} x={((q * 520 + f * 15) % 1700) - 300} y={300 + q * 110} esc={0.6 + q * 0.12} semilla={q * 4 + 3} />)}
      <Risco p={p} id="r1" y={900} h={230} semilla={5} c={[c('#D9B79A', '#DDB288', '#C98F6A', '#D9E0EA'), c('#B9B8AE', '#C7B58E', '#B08262', '#BFCBDB')]} bosque={[c('#93BC84', '#A3B36A', '#C77F3E', '#D6E0EC'), c('#77A968', '#88A152', '#A95F32', '#B7C6DA')]} base={1180} estratos={0.6} />
      <g transform={`translate(0 ${n1(mez(26, 0, f / dur))})`}>
        <path d="M-140,1270 Q260,1150 620,1200 T1240,1180 V2000 H-140 Z" fill={prado} filter={`url(#${p}-brocha)`} />
        <ellipse cx={n1(560 - (sx - 540) * 0.45)} cy={1424} rx={470} ry={34} fill="#2A2550" opacity={0.34} filter={`url(#${p}-d10)`} />
        <g transform="translate(566 1420) scale(0.84)"><Iglesia p={p} teja nieve={nieve} /></g>
        <path d="M-140,1450 Q300,1400 560,1430 T1240,1400 V2000 H-140 Z" fill={tinte(prado, prado2, 0.45)} filter={`url(#${p}-brocha)`} />
        {/* camino hasta la puerta */}
        <path d="M378,1430 Q384,1560 300,1960 L670,1960 Q486,1600 452,1430 Z" fill={c('#F0D6A2', '#F2D79C', '#D9B480', '#F8FAFF')} filter={`url(#${p}-brocha)`} opacity={0.95} />
        {Array.from({length: 84}, (_, q) => {
          const z = rnd(q * 3), y = 1470 + z * 440, x = rnd(q + 17) * 1180 - 50;
          if (Math.abs(x - 432 - (y - 1430) * 0.10) < 60 + (y - 1430) * 0.28) return null;
          return <g key={q} opacity={1 - nieve * 0.75}><Mata x={x} y={y} h={(26 + z * 52) * v(1, 1.9, 1.2, 0.7)} f={f} i={q} gros={3 + z * 3} c={q % 3 ? prado2 : c('#D3E07E', '#F7DC74', '#E3A24C', '#FFFFFF')} />
            {q % 3 === 0 && <circle cx={n1(x)} cy={n1(y - 34 - z * 40)} r={n1((6 + z * 7) * v(1, 0, 0, 0))} fill={['#FFF3D6', '#F5C542', '#EE6A5B'][(q / 3) % 3]} />}</g>;
        })}
        {/* el árbol de la entrada: en flor, verde, rojo y desnudo */}
        <g transform="translate(948 1500) scale(1.3)">
          <path d="M-12,4 Q-8,-90 -24,-160 L-88,-250 L-78,-256 L-14,-190 L-6,-300 L6,-300 L10,-186 L74,-262 L84,-254 L24,-160 Q8,-90 16,4 Z" fill="#5E3E30" filter={`url(#${p}-vs)`} />
          <g opacity={hoja}><g transform="translate(0 0)"><Arbol p={p} x={0} y={0} esc={1} c={[c('#F7B6C8', '#4F9A45', '#D9632E', '#C25A2C'), c('#FFDCE6', '#78B450', '#F0A03A', '#E08B34')]} semilla={21} f={f} /></g></g>
          {nieve > 0 && <g opacity={nieve} stroke="#fff" strokeWidth={9} strokeLinecap="round"><path d="M-86,-258 L-20,-196 M80,-264 L14,-194" /></g>}
        </g>
      </g>
      {/* pétalos, polvo de la siega, hojas y copos */}
      {Array.from({length: 46}, (_, q) => {
        const vy = 5 + rnd(q) * 6, y = ((rnd(q * 3) * 2000 + f * vy) % 2000) - 40, x = ((rnd(q * 7) * 1200 + f * (3 + rnd(q + 1) * 4) + Math.sin(f / 9 + q) * 30) % 1200) - 60, r = 7 + rnd(q + 4) * 9;
        return <ellipse key={q} cx={n1(x)} cy={n1(y)} rx={n1(r)} ry={n1(r * v(0.6, 0.3, 0.55, 1))} transform={`rotate(${n1(f * 9 + q * 40)} ${n1(x)} ${n1(y)})`} fill={c('#FFC4D4', '#FFE9A0', ['#D9632E', '#F0A03A', '#B8472A'][q % 3], '#FFFFFF')} opacity={v(0.9, 0.35, 0.95, 0.95)} />;
      })}
      <Acabado p={p} f={f} lx={sx / 1080} ly={0.22} opLuz={0.6} vineta={0.34} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 6a · la ciudad tiene sed
const PlanoGrifo: React.FC<PropsPlano> = ({f}) => {
  const p = 'gr';
  const ciclo = (a: number) => { const g = f - a; return g < 0 ? {gota: suave((g + 16) / 16), cae: 0} : {gota: 1, cae: 1.5 * g * g * 2.6}; };
  const q1 = ciclo(10), fin = 470, q = q1.cae < fin ? q1 : ciclo(36);
  const golpe = [10 + Math.sqrt(fin / 3.9), 36 + Math.sqrt(fin / 3.9)].map((a) => f - a).filter((a) => a >= 0).pop();
  return (
    <Pintado>
      <FiltrosPintura p={p} az={228} clara={[0.93, 0.82, 0.58]} sombra={[0.20, 0.15, 0.30]} />
      <defs>
        <linearGradient id="gr-zn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7E8CA0" /><stop offset="0.3" stopColor="#E9F1F4" /><stop offset="0.6" stopColor="#9CABBB" /><stop offset="1" stopColor="#4E5870" /></linearGradient>
      </defs>
      <g transform={`translate(540 960) scale(${(1.02 + f * 0.0012).toFixed(4)}) translate(-540 -960)`}>
        <g filter="url(#gr-d4)">
          <Cielo p={p} c={['#E8B27A', '#F6CE92', '#FFE9BF']} sol={[850, 330]} r={620} />
          {/* bloques de pisos con toldos, antenas y ropa tendida */}
          {Array.from({length: 8}, (_, i) => {
            const w = 170 + rnd(i) * 70, x = -60 + i * 156, h = 640 + rnd(i * 3) * 420, y = 1560, c = ['#C9805A', '#D9A066', '#A9706A', '#C7926A', '#8E6474'][i % 5];
            return <g key={i}><rect x={x} y={y - h} width={w} height={h} fill={c} /><rect x={x + w * 0.72} y={y - h} width={w * 0.28} height={h} fill="#3A2750" opacity={0.28} />
              {Array.from({length: 24}, (_, j) => { const cx = x + 18 + (j % 3) * w * 0.29, cy = y - h + 46 + Math.floor(j / 3) * 92; return cy > y - 40 ? null : <g key={j}><rect x={cx} y={cy} width={w * 0.17} height={46} fill={rnd(i * 20 + j) > 0.75 ? '#FFE9A8' : '#4B3A5E'} />{rnd(i * 9 + j) > 0.6 && <path d={`M${cx - 5},${cy} h${w * 0.17 + 10} l8,24 h${-w * 0.17 - 26} Z`} fill={['#3E8E7E', '#D9583E', '#F2C14E'][j % 3]} />}</g>; })}
              <path d={`M${x + w * 0.4},${y - h} v-70 M${x + w * 0.4 - 26},${y - h - 58} h52 M${x + w * 0.4 - 18},${y - h - 40} h36`} stroke="#3A2A48" strokeWidth={5} /></g>;
          })}
          <rect x={-100} y={1540} width={1300} height={480} fill="#D9A878" /><path d="M-100,1560 H1200 M-100,1640 H1200 M-100,1750 H1200" stroke="#A87652" strokeWidth={7} opacity={0.6} />
          {/* cubos de la cola, detrás */}
          {[[130, 1520, 0.42], [840, 1540, 0.5], [1010, 1600, 0.62]].map(([x, y, e], i) => <g key={i} transform={`translate(${x} ${y}) scale(${e})`}><path d="M-150,-230 L-112,40 Q0,70 112,40 L150,-230 Z" fill={['#5F8FB0', '#D9583E', '#5E9A62'][i]} /><ellipse cx={0} cy={-230} rx={150} ry={40} fill="#33264A" /></g>)}
        </g>
        {/* cubo vacío */}
        <g transform={`translate(505 1610) rotate(${golpe !== undefined && golpe < 8 ? n1(Math.sin(golpe * 2) * (8 - golpe) * 0.12) : 0})`}>
          <ellipse cx={26} cy={66} rx={250} ry={34} fill="#2A1B2E" opacity={0.5} filter="url(#gr-d10)" />
          <ellipse cx={0} cy={-300} rx={236} ry={64} fill="#3E4760" /><ellipse cx={0} cy={-292} rx={214} ry={52} fill="#232A40" />
          <ellipse cx={0} cy={-274} rx={150} ry={24} fill="#55617C" opacity={0.7} />
          {golpe !== undefined && golpe < 16 && <g fill="none" stroke="#CFF4FF"><ellipse cx={0} cy={-280} rx={n1(20 + golpe * 11)} ry={n1(5 + golpe * 2.8)} strokeWidth={5} opacity={1 - golpe / 16} />{[-60, -28, 24, 58].map((a, i) => <circle key={i} cx={n1(a * (1 + golpe * 0.09))} cy={n1(-290 - Math.sin(Math.min(1, golpe / 11) * Math.PI) * (60 + i * 16))} r={8} fill="#CFF4FF" stroke="none" opacity={1 - golpe / 14} />)}</g>}
          <path d="M-236,-300 Q0,-172 236,-300 L184,36 Q0,96 -184,36 Z" fill="url(#gr-zn)" filter="url(#gr-vm)" />
          <path d="M-222,-206 Q0,-86 222,-206 M-196,-50 Q0,62 196,-50" stroke="#55607A" strokeWidth={9} fill="none" opacity={0.65} /><path d="M-236,-300 Q0,-172 236,-300" stroke="#F4FAFC" strokeWidth={13} fill="none" />
          <path d="M-232,-290 Q-300,-90 -120,-40" stroke="#4A4358" strokeWidth={13} fill="none" strokeLinecap="round" />
        </g>
        <Grifo p={p} x={436} y={640} esc={1.2} gota={q.cae > fin ? 0 : q.gota} cae={q.cae} giro={mez(60, 0, tramo(f, 0, 12))} />
      </g>
      <Motas f={f} n={34} color="#FFF0C8" r={5} op={0.6} />
      <Acabado p={p} f={f} lx={0.8} ly={0.18} opLuz={0.75} vineta={0.45} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 6b · la presa crece bloque a bloque y su sombra cae sobre el pueblo
const PlanoPresa: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'pr', FIL = 12, AL = 56, Y0 = 1236, k = lim(f / dur);
  const bl: {x: number; y: number; w: number; o: number; r: number}[] = [];
  for (let r = 0; r < FIL; r++) {
    const q = r / (FIL - 1), xl = mez(372, 196, q), xr = mez(730, 880, q), n = Math.round((xr - xl) / 78), w = (xr - xl) / n;
    for (let i = 0; i < n; i++) bl.push({x: xl + i * w, y: Y0 - (r + 1) * AL, w, o: r + rnd(r * 20 + i) * 0.9, r});
  }
  const hecho = mez(1.2, FIL + 1.2, Math.pow(lim(f / (dur * 0.86)), 0.85)), alt = Math.min(FIL, hecho);
  const grua = (x: number, y: number, e: number, fa: number) => {
    const g = Math.sin(f / 22 + fa) * 5, car = 150 + 90 * Math.sin(f / 15 + fa), cab = 130 + 60 * Math.sin(f / 11 + fa * 2);
    return <g transform={`translate(${x} ${y}) scale(${e})`} stroke="#D9762B" fill="none" strokeLinecap="round">
      <path d="M-14,0 V-420 M14,0 V-420" strokeWidth={9} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M-14,${-i * 46} L14,${-(i + 1) * 46} M14,${-i * 46} L-14,${-(i + 1) * 46}`} strokeWidth={4} />)}
      <g transform={`translate(0 -420) skewY(${n1(g * 0.4)})`}><path d="M-120,0 H330 M0,-70 L330,0 M0,-70 L-120,0 M0,0 V-70" strokeWidth={8} /><rect x={-132} y={-4} width={56} height={42} fill="#6B5A66" stroke="none" />
        <path d={`M${n1(car)},4 V${n1(cab)}`} stroke="#3A2A48" strokeWidth={4} /><rect x={n1(car - 36)} y={n1(cab)} width={72} height={46} fill="#D9D3CC" stroke="#8E8794" strokeWidth={4} /></g></g>;
  };
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} />
      <defs>
        <linearGradient id="pr-pa" x1="0" y1="400" x2="0" y2="1300" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#C99B7E" /><stop offset="0.6" stopColor="#8E6B66" /><stop offset="1" stopColor="#4F5A4C" /></linearGradient>
        <linearGradient id="pr-pr" x1="0" y1="1180" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#9DBE5E" /><stop offset="1" stopColor="#33693E" /></linearGradient>
        <linearGradient id="pr-smb" x1="0" y1="1180" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#141236" stopOpacity={0.85} /><stop offset="1" stopColor="#141236" stopOpacity={0.1} /></linearGradient>
      </defs>
      <g transform={`translate(540 1100) scale(${mez(1.12, 1.0, suave(k)).toFixed(4)}) translate(-540 -1100)`}>
        <Cielo p={p} c={['#6C9BC4', '#B4C4C8', '#F4D9B2']} sol={[540, 620]} r={560} />
        <g transform={`translate(${n1(f * 0.8)} 0)`}><Cumulo p={p} x={210} y={330} esc={0.8} semilla={3} /><Cumulo p={p} x={830} y={250} esc={0.65} semilla={9} /></g>
        <Risco p={p} id="r1" y={860} h={170} semilla={6} c={['#CDB3A6', '#D3C5B4']} bosque={['#A9BBA2', '#8FA98C']} base={1160} estratos={0.4} />
        {grua(330, 1160, 1.1, 0)}{grua(770, 1160, 1.0, 2.4)}
        {/* bloques */}
        <g filter="url(#pr-vs)">
          {bl.map((b, i) => { const a = lim((hecho - b.o) / 0.55); if (a <= 0) return null; const cae = (1 - a) * (1 - a) * -110;
            return <rect key={i} x={n1(b.x + 1)} y={n1(b.y + cae)} width={n1(b.w - 2.5)} height={AL - 2.5} rx={3} fill={['#D9D3C8', '#CBC5BC', '#E2DCD0', '#C2BDB8'][Math.floor(rnd(i * 3) * 4)]} />; })}
        </g>
        {alt >= FIL && <rect x={170} y={Y0 - FIL * AL - 18} width={738} height={22} rx={5} fill="#EFE9DC" filter="url(#pr-vs)" />}
        {/* polvo en la hilada que se está poniendo */}
        <g filter="url(#pr-d24)">{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={n1(260 + i * 92 + Math.sin(f / 4 + i) * 12)} cy={n1(Y0 - Math.min(FIL, hecho) * AL + 20)} rx={74} ry={26} fill="#FFF1DA" opacity={0.42 + 0.2 * Math.sin(f / 3 + i)} />)}</g>
        {/* las dos paredes del valle */}
        <g filter="url(#pr-brocha)">
          <path d="M-200,300 L40,360 L96,470 L190,540 L212,700 L300,880 L330,1040 L400,1250 L-200,1400 Z" fill="url(#pr-pa)" /><path d="M1280,260 L1030,330 L980,470 L890,530 L872,720 L790,900 L760,1060 L700,1250 L1280,1400 Z" fill="url(#pr-pa)" />
          {Array.from({length: 26}, (_, i) => { const iz = i % 2 === 0, y = 420 + rnd(i * 3) * 760, lim0 = iz ? mez(120, 360, (y - 420) / 760) : mez(960, 730, (y - 420) / 760), w = 50 + rnd(i) * 110; return <path key={i} d={`M${n1(iz ? lim0 - w - rnd(i + 3) * 70 : lim0 + rnd(i + 3) * 70)},${n1(y)} q${n1(w / 2)},${n1((rnd(i + 9) - 0.5) * 16)} ${n1(w)},0`} stroke={i % 3 ? '#FFE3BE' : '#3A2C48'} strokeWidth={n1(5 + rnd(i) * 7)} opacity={0.35} fill="none" strokeLinecap="round" />; })}
          {Array.from({length: 34}, (_, i) => <circle key={`b${i}`} cx={n1(i % 2 ? -20 + rnd(i) * 380 : 740 + rnd(i) * 380)} cy={n1(1230 + rnd(i + 3) * 60)} r={n1(26 + rnd(i + 8) * 30)} fill={['#55784A', '#6F9150'][i % 2 ? 0 : 1]} />)}
        </g>
        {/* el valle y el pueblo, abajo */}
        <path d="M-200,1290 Q300,1220 560,1246 T1280,1280 V2050 H-200 Z" fill="url(#pr-pr)" filter="url(#pr-brocha)" />
        <path d="M540,1246 Q470,1380 640,1520 T560,1960 H820 Q900,1640 760,1500 T600,1246 Z" fill="#7FC4CF" filter="url(#pr-brocha)" />
        {Array.from({length: 18}, (_, i) => { const q = ((f / 40 + i / 18) % 1); return <path key={i} d={`M${n1(mez(560, 690, q) + rnd(i) * 40 - 20)},${n1(mez(1260, 1930, q))} q14,-5 ${n1(20 + q * 40)},0`} stroke="#E9FBFF" strokeWidth={n1(2 + q * 5)} fill="none" opacity={0.7} strokeLinecap="round" />; })}
        <g transform="translate(300 1560) scale(0.44)"><Iglesia p={p} teja lejos /></g>
        <Casa p={p} x={18} y={1690} w={170} h={150} semilla={3} f={f} humo /><Casa p={p} x={300} y={1720} w={140} h={130} semilla={9} f={f + 40} /><Casa p={p} x={850} y={1660} w={160} h={150} semilla={15} f={f + 20} humo />
        <Arbol p={p} x={520} y={1700} esc={0.42} c={['#4F8F45', '#6EAA4E']} semilla={4} f={f} /><Arbol p={p} x={1040} y={1560} esc={0.46} c={['#5B9A49', '#78AE52']} semilla={11} f={f} />
        {/* la sombra de la presa avanza hacia el pueblo */}
        <path d={`M330,1246 H760 L${n1(mez(790, 1240, k))},${n1(mez(1270, 1930, k))} H${n1(mez(300, -160, k))} Z`} fill="url(#pr-smb)" opacity={0.66} style={{mixBlendMode: 'multiply'}} filter="url(#pr-d24)" />
      </g>
      <Motas f={f} n={30} color="#FFF1D6" r={4.5} op={0.55} />
      <Acabado p={p} f={f} lx={0.5} ly={0.3} opLuz={0.6} vineta={mez(0.36, 0.62, k)} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 7 · Topo ante la casa con las maletas en la puerta
const PlanoTopo: React.FC<PropsPlano> = ({f, voz}) => {
  const p = 'to', cam = 1 + f * 0.0014;
  const camara = `translate(540 1300) scale(${cam.toFixed(4)}) translate(-540 -1300)`;
  return (
    <>
      <Pintado>
        <FiltrosPintura p={p} az={222} clara={[0.93, 0.80, 0.56]} sombra={[0.19, 0.15, 0.32]} />
        <g transform={camara}>
          <g filter="url(#to-d4)">
            <Cielo p={p} c={['#7FA9CF', '#EBC79E', '#FFE2B4']} sol={[120, 420]} r={640} />
            <Risco p={p} id="r1" y={820} h={230} semilla={5} c={['#D3A98E', '#B9A598']} bosque={['#8FA98A', '#6F9170']} base={1180} estratos={0.6} />
          </g>
          <path d="M-100,1200 Q400,1150 1200,1180 V2000 H-100 Z" fill="#C9A06C" filter="url(#to-brocha)" />
          <Casa p={p} x={392} y={1470} w={620} h={700} semilla={5} f={f} pared={['#E9D3AC', '#DCC199', '#F0DFBE', '#D2B68C']} />
          {/* puerta abierta: dentro ya no queda nada */}
          <path d="M516,1470 V1300 A62,62 0 0 1 640,1300 V1470 Z" fill="#1D1430" /><path d="M516,1470 V1312 L470,1296 V1492 Z" fill="#7A4B2E" filter="url(#to-vs)" />
          <path d="M-100,1470 Q500,1440 1200,1476 V2000 H-100 Z" fill="#DDB682" filter="url(#to-brocha)" />
          {Array.from({length: 30}, (_, i) => { const z = rnd(i * 3); return <ellipse key={i} cx={n1(rnd(i + 7) * 1160 - 40)} cy={n1(1500 + z * 420)} rx={n1(10 + z * 24)} ry={n1(4 + z * 8)} fill={i % 2 ? '#B98D5C' : '#F0D3A4'} opacity={0.8} />; })}
          <ellipse cx={800} cy={1716} rx={280} ry={30} fill="#2A1B40" opacity={0.42} filter="url(#to-d10)" />
          <Maleta p={p} x={690} y={1700} w={230} h={170} c="#A5562F" /><Maleta p={p} x={910} y={1712} w={250} h={196} c="#3F7E78" /><Maleta p={p} x={700} y={1524} w={200} h={130} c="#D0913E" gir={-3} />
          {/* jaula con canario */}
          <g transform="translate(914 1518)"><path d="M-54,0 V-88 Q-54,-140 0,-146 Q54,-140 54,-88 V0 Z" fill="#F7E7C0" opacity={0.25} />{[-54, -36, -18, 0, 18, 36, 54].map((x) => <path key={x} d={`M${x},0 V${-88 - Math.sqrt(Math.max(0, 54 * 54 - x * x)) * 1.05}`} stroke="#D9A83E" strokeWidth={5} />)}
            <path d="M-60,0 H60 M-54,-88 H54" stroke="#B9852A" strokeWidth={9} strokeLinecap="round" /><circle cx={0} cy={-156} r={11} fill="none" stroke="#B9852A" strokeWidth={6} />
            <g transform={`translate(-2 ${n1(-44 + (f % 22 < 5 ? -5 : 0))})`}><ellipse rx={21} ry={16} fill="#FFD23E" /><circle cx={16} cy={-15} r={12} fill="#FFD23E" /><path d="M27,-17 l12,4 l-12,5 Z" fill="#E8742E" /><circle cx={19} cy={-18} r={2.6} fill="#1B1530" /><path d="M-18,0 l-24,10 l18,4 Z" fill="#E0AE2A" /></g></g>
        </g>
        <Acabado p={p} f={f} lx={0.12} ly={0.22} opLuz={0.8} vineta={0.42} />
      </Pintado>
      <AbsoluteFill style={{transformOrigin: '540px 1300px', transform: `scale(${cam.toFixed(4)})`}}>
        <Mascota ade={18} diseno={DISENOS.topo} id="to-topo" x={296} y={1756} escala={1.24} acciones={[{f: 0, accion: 'reposo', mira: [1, 0.2]}, {f: 5, accion: 'senala', mira: [0.5, 0]}, {f: 38, accion: 'triste', mira: [0.8, 0.3]}]} {...(voz.topo ?? {})} />
      </AbsoluteFill>
      <Pintado><Motas f={f} n={30} color="#FFF0C8" r={5} op={0.6} /></Pintado>
    </>
  );
};

// ------------------------------------------------------------------ 8a · todos se van
const PlanoMudanza: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'mu', k = f / dur;
  return (
    <Pintado>
      <FiltrosPintura p={p} az={205} clara={[0.96, 0.78, 0.50]} sombra={[0.20, 0.12, 0.32]} />
      <defs>
        <linearGradient id="mu-pr" x1="0" y1="1240" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#B9A24E" /><stop offset="1" stopColor="#4A5A34" /></linearGradient>
        <linearGradient id="mu-ca" x1="0" y1="1480" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#EDC18A" /><stop offset="1" stopColor="#9E6844" /></linearGradient>
      </defs>
      <Cielo p={p} c={['#5C6FA8', '#D98A78', '#FFC27E', '#FFE3A6']} sol={[250, 830]} r={640} />
      <circle cx={250} cy={n1(820 + f * 0.6)} r={74} fill="#FFF6D6" />
      <g transform={`translate(${n1(-20 * k)} 0)`}><Cumulo p={p} x={760} y={400} esc={0.9} semilla={5} /><Cumulo p={p} x={300} y={270} esc={0.6} semilla={12} /></g>
      <g transform={`translate(${n1(-30 * k)} 0)`}><Risco p={p} id="r1" y={930} h={200} semilla={5} c={['#A9707E', '#B98A86']} bosque={['#7F6A6A', '#5F5A58']} base={1230} estratos={0.5} /></g>
      <g transform={`translate(${n1(-60 * k)} 0)`}>
        <path d="M-200,1290 Q340,1220 700,1250 T1400,1240 V1700 H-200 Z" fill="#8E9A4C" filter="url(#mu-brocha)" />
        <g transform="translate(760 1330) scale(0.62)"><Iglesia p={p} teja lejos /></g>
        <Casa p={p} x={90} y={1360} w={190} h={180} semilla={3} f={f} /><Casa p={p} x={1040} y={1370} w={180} h={170} semilla={13} f={f} />
        <Arbol p={p} x={370} y={1360} esc={0.5} c={['#7A7A3A', '#A08A40']} semilla={6} f={f} />
      </g>
      <path d="M-200,1400 Q400,1360 1280,1392 V2050 H-200 Z" fill="url(#mu-pr)" filter="url(#mu-brocha)" />
      <path d="M-200,1520 Q500,1488 1280,1512 V1724 Q500,1700 -200,1740 Z" fill="url(#mu-ca)" filter="url(#mu-brocha)" />
      {[1560, 1650].map((y) => <path key={y} d={`M-200,${y} Q500,${y - 26} 1280,${y - 4}`} stroke="#8A5A3C" strokeWidth={12} opacity={0.4} fill="none" strokeDasharray="90 26" />)}
      <CamionMudanza p={p} x={640 + f * 5} y={1600} esc={1.0} d={f * 5} />
      {/* polvo que levanta */}
      <g filter="url(#mu-d24)">{Array.from({length: 12}, (_, i) => { const q = ((f / 26 + i / 12) % 1); return <circle key={i} cx={n1(330 + f * 5 - q * 330 + rnd(i) * 30)} cy={n1(1590 - q * 60 + rnd(i + 4) * 20)} r={n1(20 + q * 60)} fill="#FFDCA6" opacity={0.5 * (1 - q)} />; })}</g>
      <Nino p={p} x={262 + f * 3} y={1668} esc={1.06} f={f} d={f * 3} animo={-0.5} />
      <Mujer p={p} x={92 + f * 3} y={1712} esc={1.18} f={f + 8} d={f * 3} animo={-0.55} />
      {Array.from({length: 26}, (_, i) => <Mata key={i} x={rnd(i) * 1180 - 50} y={1800 + rnd(i + 6) * 160} h={60 + rnd(i + 3) * 70} f={f} i={i} gros={7} c={['#3E4A2C', '#6B6A34', '#D9A84C'][i % 3]} />)}
      <Haces p={p} x={250} y={760} f={f} n={6} abre={900} dir={0.5} largo={1200} op={0.3} color="#FFD890" />
      <Motas f={f} n={44} color="#FFE7B0" r={5} vx={-0.8} op={0.7} />
      <Acabado p={p} f={f} luz="#FFC27A" lx={0.22} ly={0.42} opLuz={0.9} sombra="#1B0F38" vineta={0.52} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 8b · 1962: el agua lo cubre todo
const PlanoInunda: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'iu', nivel = mez(1650, 800, suave(lim(f / (dur * 0.9)) * 0.96 + 0.02));
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} clara={[0.86, 0.84, 0.66]} sombra={[0.12, 0.16, 0.32]} />
      <g transform={`translate(540 1000) scale(${(1.06 - f * 0.0006).toFixed(4)}) translate(-540 -1000)`}>
        <Cielo p={p} c={['#8AA0B8', '#B9C2C6', '#E9DCC4']} sol={[220, 420]} r={520} />
        <Nubarrones p={p} f={f} y={190} c={['#7C8AA2', '#94A0B4']} n={2} op={0.8} semilla={4} />
        <Risco p={p} id="r1" y={880} h={210} semilla={5} c={['#A99A98', '#A3A6A0']} bosque={['#7E9A86', '#64856F']} base={1240} estratos={0.5} />
        <path d="M-100,1330 Q400,1270 1200,1310 V2000 H-100 Z" fill="#7E9F54" filter="url(#iu-brocha)" />
        <g transform="translate(640 1530) scale(0.88)"><Iglesia p={p} teja /></g>
        <Casa p={p} x={-70} y={1560} w={270} h={300} semilla={3} f={f} /><Casa p={p} x={900} y={1590} w={250} h={270} semilla={14} f={f} pared={['#F0E2C8', '#E6D4B4', '#F6EBD6']} />
        <path d="M-100,1560 Q300,1530 700,1556 T1200,1580 V2050 H-100 Z" fill="#B99A68" filter="url(#iu-brocha)" />
        {Array.from({length: 22}, (_, i) => <Mata key={i} x={rnd(i) * 1160 - 40} y={1640 + rnd(i + 3) * 240} h={36 + rnd(i + 9) * 50} f={f * 1.6} i={i} c={['#4F7A42', '#83A050'][i % 2]} />)}
        {/* cosas que se quedaron: silla y rueda */}
        <g transform="translate(330 1720) rotate(-8)"><path d="M-44,0 V-140 M44,0 V-70 M-44,-70 H44 M-44,-110 H-44" stroke="#8A5230" strokeWidth={13} strokeLinecap="round" /><rect x={-52} y={-80} width={106} height={16} rx={6} fill="#C98B4B" /><path d="M-44,-136 v-44 M40,-76 v0 M-44,-176 h0" stroke="#8A5230" strokeWidth={13} strokeLinecap="round" /></g>
      </g>
      <AguaCorte p={p} f={f} nivel={nivel} mueve={1.7} />
      <Burbujas f={f} x={470} y={1520} hasta={nivel} ancho={70} /><Burbujas f={f + 9} x={90} y={1480} hasta={nivel} ancho={120} semilla={7} /><Burbujas f={f + 17} x={1000} y={1500} hasta={nivel} ancho={120} semilla={13} />
      {/* lo que flota: un sombrero de paja y un cajón */}
      <g transform={`translate(${n1(250 + f * 1.3)} ${n1(nivel - 6 + Math.sin(f / 6) * 8)}) rotate(${n1(Math.sin(f / 7) * 9)})`}><ellipse rx={86} ry={19} fill="#E7C06A" filter="url(#iu-vs)" /><path d="M-44,-6 Q-40,-56 0,-58 Q40,-56 44,-6 Z" fill="#F2D384" filter="url(#iu-vs)" /><path d="M-44,-14 Q0,0 44,-14" stroke="#B93B2C" strokeWidth={11} fill="none" /></g>
      <g transform={`translate(${n1(880 - f * 0.9)} ${n1(nivel + 6 + Math.sin(f / 7 + 2) * 9)}) rotate(${n1(-8 + Math.sin(f / 9) * 7)})`}><rect x={-62} y={-62} width={124} height={84} rx={5} fill="#B4703C" filter="url(#iu-vs)" /><path d="M-62,-34 H62 M-62,-6 H62" stroke="#6B3B24" strokeWidth={6} /></g>
      <Acabado p={p} f={f} luz="#E9F2E0" lx={0.25} ly={0.2} opLuz={0.5} sombra="#04182E" vineta={0.5} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 9 · pasan los años: el nivel sube y baja y el campanario asoma
const PlanoVaiven: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'va', NIV = 1090, t = lim(f / dur);
  const hitos: [number, number][] = [[0, 178], [0.17, -40], [0.36, 190], [0.52, -90], [0.63, -20], [0.84, -300], [1, -318]];
  let sube = hitos[hitos.length - 1][1];
  for (let i = 0; i < hitos.length - 1; i++) if (t <= hitos[i + 1][0]) { sube = mez(hitos[i][1], hitos[i + 1][1], suave((t - hitos[i][0]) / (hitos[i + 1][0] - hitos[i][0]))); break; }
  const seco = lim((190 - sube) / 500);
  // tres días enteros en el plano: día → ocaso → noche → alba
  const d = (t * 3.25) % 1, c = (q: string[]) => { const j = d * 4, i = Math.floor(j) % 4; return tinte(q[i], q[(i + 1) % 4], suave(j - Math.floor(j))); };
  const arriba = c(['#5FA6DC', '#5B5AA0', '#101B44', '#6E7FB4']), medio = c(['#A9D2E4', '#E58B72', '#223266', '#E7A48E']), abajo = c(['#FBEACB', '#FFCB86', '#3E5088', '#FFE0B2']);
  const noche = lim(1 - Math.abs(d - 0.5) / 0.2), sol = d < 0.37 ? d / 0.37 : d > 0.75 ? (d - 0.75) / 0.25 * 0.3 - 0.0 : -1;
  const torre = <g transform={`translate(560 ${n1(NIV + 575 + sube)}) scale(1.06)`}><Torre p={p} pisos={3} agua={0.5} /></g>;
  const luz = mez(1, 0.42, noche);
  return (
    <Pintado>
      <FiltrosPintura p={p} az={215} />
      <g transform={`translate(540 1000) scale(${(1 + f * 0.0006).toFixed(4)}) translate(-540 -1000)`}>
        <Cielo p={p} c={[arriba, medio, abajo]} sol={sol >= 0 ? [120 + sol * 840, 700 - Math.sin(Math.PI * sol) * 380] : [-900, 400]} r={420} />
        {noche > 0 && <g opacity={noche}>{Array.from({length: 60}, (_, i) => <circle key={i} cx={n1(rnd(i) * 1080)} cy={n1(rnd(i + 70) * 640)} r={n1(1.6 + rnd(i + 5) * 3)} fill="#FFF8E0" opacity={0.5 + 0.5 * Math.sin(f / 2 + i)} />)}<circle cx={n1(260 + (d - 0.3) * 1500)} cy={360} r={46} fill="#FFF6DA" /></g>}
        {[0, 1, 2].map((q) => <g key={q} opacity={mez(0.95, 0.25, noche)}><Cumulo p={p} x={((q * 560 + f * 24) % 1700) - 320} y={330 + q * 120} esc={0.55 + q * 0.12} semilla={q * 5 + 2} /></g>)}
        <g style={{filter: `brightness(${luz.toFixed(2)})`}}>
          <PaisajeLago p={p} />
          {/* la orilla que el agua deja al aire */}
          <path d={`M-200,${NIV - 34 - 46 * seco} Q200,${NIV - 34 - 30 * seco} 1280,${NIV - 30 - 52 * seco} V${NIV + 30} H-200 Z`} fill="#D9B88A" filter="url(#va-brocha)" />
          {[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M-200,${n1(NIV - 4 - (30 + 46 * q) * seco)} Q300,${n1(NIV - 2 - (26 + 30 * q) * seco)} 1280,${n1(NIV - 2 - (28 + 50 * q) * seco)}`} stroke="#A88460" strokeWidth={4} fill="none" opacity={0.6 * seco} />)}
          <clipPath id="va-sup"><rect x={-200} y={-200} width={1480} height={NIV + 200} /></clipPath>
          <g clipPath="url(#va-sup)">{torre}</g>
        </g>
        <defs><linearGradient id="va-ag" x1="0" y1={NIV} x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={abajo} /><stop offset="0.3" stopColor={tinte(medio, '#5E98A6', 0.55)} /><stop offset="0.65" stopColor={tinte(arriba, '#2C6A7C', 0.6)} /><stop offset="1" stopColor={tinte(arriba, '#0E3044', 0.8)} /></linearGradient></defs>
        <rect x={-200} y={NIV} width={1480} height={1000} fill="url(#va-ag)" />
        <Reflejo p={p} nivel={NIV} f={f * 2} op={0.55 * luz}><PaisajeLago p={p} />{torre}</Reflejo>
        <rect x={-200} y={NIV} width={1480} height={1000} fill="url(#va-ag)" opacity={0.34} />
        {/* bancos de barro que asoman delante */}
        {[[-60, 1330, 420, 0], [1080, 1450, 470, 0.25], [240, 1800, 560, 0.45]].map(([x, y, w, en], i) => { const a = lim((seco - 0.35 - en * 0.6) / 0.45); return a <= 0 ? null : <g key={i}><ellipse cx={x} cy={y + 8} rx={n1(w * a + 16)} ry={n1(62 * a + 7)} fill="#F4FFFB" opacity={0.6} /><ellipse cx={x} cy={y} rx={n1(w * a)} ry={n1(60 * a)} fill="#C79E70" filter="url(#va-vm)" /></g>; })}
        <g style={{mixBlendMode: 'screen'}}>{Array.from({length: 46}, (_, i) => { const q = rnd(i * 5), y = NIV + 8 + q * q * 760; return <ellipse key={i} cx={n1(rnd(i + 11) * 1080)} cy={n1(y)} rx={n1((24 + rnd(i + 3) * 90) * (0.5 + q))} ry={n1(2 + q * 5)} fill={noche > 0.5 ? '#C9D9FF' : '#FFE7B8'} opacity={0.65 * Math.abs(Math.sin(f / 4 + i * 2.1)) * luz} />; })}</g>
        {Array.from({length: 4}, (_, i) => { const q = ((f / 30 + i / 4) % 1); return <ellipse key={i} cx={560} cy={NIV + 12} rx={n1(210 + q * 380)} ry={n1(14 + q * 66)} fill="none" stroke="#FFFFFF" strokeWidth={n1(7 * (1 - q) + 1)} opacity={0.6 * (1 - q)} />; })}
      </g>
      <Acabado p={p} f={f} lx={0.3} ly={0.28} opLuz={0.55 * luz} vineta={mez(0.38, 0.6, noche)} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 10a · la gran sequía: el agua se retira y el fondo se abre
const CIELO_SECO = ['#5FA8D6', '#B9D3D2', '#F6E0B0', '#FFEFC8'];
const PlanoGrietas: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'gt', k = lim(f / dur), Y0 = 1130, seca = suave(lim(k / 0.62));
  const rx = mez(1500, 250, seca), ry = mez(880, 40, seca), cx = 720, cy = mez(1420, 1205, seca);
  const flota = 1 - tramo(seca, 0.35, 0.62);
  return (
    <Pintado>
      <FiltrosPintura p={p} az={225} clara={[0.94, 0.82, 0.56]} sombra={[0.22, 0.14, 0.28]} brocha={0.6} />
      <g transform={`translate(540 1400) scale(${(1.0 + f * 0.0012).toFixed(4)}) translate(-540 -1400)`}>
        <Cielo p={p} c={CIELO_SECO} sol={[300, 430]} r={780} /><circle cx={300} cy={430} r={n1(84 + Math.sin(f / 5) * 5)} fill="#FFFEF4" />
        <Risco p={p} id="r1" y={900} h={220} semilla={8} c={['#CFA68A', '#CDB08E']} bosque={['#A59A62', '#8F8450']} base={1150} estratos={0.65} />
        {/* marca de donde llegaba el agua */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-200,${1100 + i * 11} Q400,${1080 + i * 12} 1280,${1096 + i * 11} V1160 H-200 Z`} fill={['#EBD3A6', '#D9BB8A', '#E3C796', '#CFAE7E'][i]} />)}
        <SueloSeco p={p} y0={Y0} semilla={3} ox={380} oy={1960} abre={(d) => tramo(k * 2300 - d, 40, 520)} />
        {/* lo último que queda de agua */}
        <defs><linearGradient id="gt-ag" x1="0" y1={cy - ry} x2="0" y2={cy + ry} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#F6E6C0" /><stop offset="0.35" stopColor="#8FC0C0" /><stop offset="1" stopColor="#3E8494" /></linearGradient><clipPath id="gt-su"><rect x={-300} y={Y0 - 6} width={1700} height={1000} /></clipPath></defs>
        <g clipPath="url(#gt-su)">
          <ellipse cx={cx} cy={cy + 10} rx={n1(rx * 1.05 + 20)} ry={n1(ry * 1.05 + 12)} fill="#6B4A34" opacity={0.75} filter="url(#gt-d10)" />
          <ellipse cx={cx} cy={cy} rx={n1(rx)} ry={n1(ry)} fill="url(#gt-ag)" /><ellipse cx={cx} cy={cy} rx={n1(rx)} ry={n1(ry)} fill="none" stroke="#FFFBEA" strokeWidth={5} opacity={0.8} />
          <g style={{mixBlendMode: 'screen'}}>{Array.from({length: 34}, (_, i) => { const a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 9)) * 0.86; return <ellipse key={i} cx={n1(cx + Math.cos(a) * rx * r)} cy={n1(cy + Math.sin(a) * ry * r)} rx={n1(14 + rnd(i + 2) * 54)} ry={3.5} fill="#FFF3C8" opacity={0.8 * Math.abs(Math.sin(f / 6 + i * 2))} />; })}</g>
        </g>
        <Barca p={p} x={470} y={1590 + Math.sin(f / 7) * 8 * flota} esc={0.92} gir={mez(-11, Math.sin(f / 9) * 2, flota)} />
        {/* pez que se queda en espina */}
        <g opacity={tramo(seca, 0.7, 1)} transform="translate(800 1690) rotate(12) scale(1.1)" stroke="#FFF7E2" strokeWidth={9} strokeLinecap="round" fill="none"><path d="M-90,0 H70 M-60,-26 V26 M-30,-32 V32 M0,-32 V32 M30,-24 V24 M-90,0 l-34,-30 M-90,0 l-34,30" /><path d="M70,-26 Q124,-20 128,0 Q124,20 70,26 Z" fill="#FFF7E2" /><circle cx={98} cy={-5} r={6} fill="#4A3228" stroke="none" /></g>
      </g>
      {/* calima */}
      <g filter="url(#gt-d24)" opacity={0.5}>{Array.from({length: 5}, (_, i) => <ellipse key={i} cx={n1(140 + i * 210 + Math.sin(f / 11 + i) * 40)} cy={n1(1110 + Math.sin(f / 7 + i * 2) * 12)} rx={210} ry={22} fill="#FFF3CF" />)}</g>
      <Motas f={f} n={40} color="#FFEFC2" r={5} vx={1.2} op={0.65} />
      <Acabado p={p} f={f} luz="#FFD98C" lx={0.28} ly={0.22} opLuz={0.95} sombra="#3A1626" vineta={0.4} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 10b y 15b · el pantano cortado por la mitad, con su regla
const yNivel = (v: number) => 1720 - 1220 * Math.pow(v, 0.67);
const PlanoNivel: React.FC<PropsPlano & {de: number; a: number; lluvia?: boolean; numero?: boolean; t0?: number; t1?: number}> = ({f, dur, de, a, lluvia = false, numero = false, t0 = 0.1, t1 = 0.72}) => {
  const p = lluvia ? 'nl' : 'ns', k = suave(lim((f / dur - t0) / (t1 - t0))), v = mez(de, a, k), y = yNivel(v), DX = 826;
  const cuenco = `M-200,470 L-30,480 L34,760 L74,1080 L92,1440 L128,1466 L604,1466 L650,1580 L700,1728 L${DX},1728 L${DX},440 L-200,440 Z`;
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} clara={lluvia ? [0.78, 0.82, 0.86] : [0.94, 0.82, 0.58]} sombra={lluvia ? [0.10, 0.13, 0.30] : [0.20, 0.14, 0.28]} />
      <defs>
        <linearGradient id={`${p}-ti`} x1="0" y1="440" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#B98558" /><stop offset="0.5" stopColor="#8A5A42" /><stop offset="1" stopColor="#432A32" /></linearGradient>
        <linearGradient id={`${p}-ho`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#EDE6D8" /><stop offset="0.55" stopColor="#C9C2BC" /><stop offset="1" stopColor="#8E8792" /></linearGradient>
        <linearGradient id={`${p}-aa`} x1="0" y1={n1(y)} x2="0" y2="1730" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={lluvia ? '#7FC3BE' : '#8EDCD2'} /><stop offset="0.5" stopColor={lluvia ? '#2F8494' : '#2F9AA8'} /><stop offset="1" stopColor="#0C435C" /></linearGradient>
        <clipPath id={`${p}-cu`}><path d={cuenco} /></clipPath>
      </defs>
      <g transform={`translate(540 1100) scale(${(1.0 + f * 0.0005).toFixed(4)}) translate(-540 -1100)`}>
        <Cielo p={p} c={lluvia ? ['#4C5C7E', '#7C8CA6', '#B4BEC8'] : CIELO_SECO} sol={lluvia ? [-900, 300] : [230, 330]} r={620} />
        {!lluvia && <circle cx={230} cy={330} r={70} fill="#FFFEF4" />}
        {lluvia && <Nubarrones p={p} f={f} y={150} n={3} semilla={2} />}
        <Risco p={p} id="r1" y={680} h={170} semilla={8} c={lluvia ? ['#7F8494', '#8E94A0'] : ['#CFA68A', '#CDB08E']} bosque={lluvia ? ['#5E7672', '#4A6460'] : ['#A59A62', '#8F8450']} base={900} estratos={0.5} />
        {/* pared del fondo del valle, dentro del corte */}
        <g clipPath={`url(#${p}-cu)`}>
          <rect x={-200} y={800} width={1100} height={1000} fill={lluvia ? '#7E6A62' : '#C79C70'} />
          {Array.from({length: 13}, (_, i) => <path key={i} d={`M-200,${830 + i * 72} Q300,${812 + i * 72} 900,${834 + i * 72}`} stroke={i % 2 ? '#E9C796' : '#8A6246'} strokeWidth={i % 2 ? 9 : 6} opacity={0.45} fill="none" />)}
          <g transform="translate(396 1468) scale(0.62)"><Iglesia p={p} barro={0.8} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} /></g>
          {/* agua */}
          <rect x={-200} y={n1(y)} width={1100} height={1400} fill={`url(#${p}-aa)`} opacity={0.78} style={{mixBlendMode: 'multiply'}} /><rect x={-200} y={n1(y)} width={1100} height={1400} fill={`url(#${p}-aa)`} opacity={0.52} />
          <g clipPath={`url(#${p}-cu)`}><rect x={-200} y={n1(y)} width={1100} height={1300} filter={`url(#${p}-causticas)`} opacity={0.2} style={{mixBlendMode: 'screen'}} /></g>
          <path d={`M${Array.from({length: 36}, (_, i) => `${-200 + i * 31},${n1(y + Math.sin(i * 0.9 + f / 5) * (lluvia ? 7 : 3))}`).join(' L')}`} stroke="#F4FFFB" strokeWidth={8} fill="none" />
          {lluvia && <><Burbujas f={f} x={306} y={1460} hasta={y} ancho={60} n={10} />
            {/* torrentera que entra por la ladera */}
            {Array.from({length: 26}, (_, i) => { const q = ((f / 13 + i / 26) % 1), yy = mez(480, y + 20, q); return <path key={i} d={`M${n1(mez(-30, 60, lim((yy - 480) / 700)) + rnd(i) * 46)},${n1(yy)} v${n1(40 + rnd(i + 3) * 50)}`} stroke={i % 2 ? '#F0FBFF' : '#A9D6DC'} strokeWidth={n1(7 + rnd(i) * 9)} strokeLinecap="round" opacity={0.85} />; })}
            <g filter={`url(#${p}-d10)`}>{Array.from({length: 8}, (_, i) => <circle key={i} cx={n1(70 + rnd(i) * 80)} cy={n1(y - 6 - Math.abs(Math.sin(f / 3 + i)) * 26)} r={24} fill="#fff" opacity={0.6} />)}</g></>}
        </g>
        {/* tierra cortada */}
        <g filter={`url(#${p}-brocha)`}>
          <path d="M-200,470 L-30,480 L34,760 L74,1080 L92,1440 L128,1466 L604,1466 L650,1580 L700,1728 L826,1728 L826,1760 L1280,1760 V2100 H-200 Z" fill={`url(#${p}-ti)`} />
          {Array.from({length: 40}, (_, i) => { const x = rnd(i) * 1240 - 80, yy = 1520 + rnd(i + 3) * 420; return (x > 560 && yy < 1770) ? null : <ellipse key={i} cx={n1(x)} cy={n1(yy)} rx={n1(12 + rnd(i + 8) * 30)} ry={n1(9 + rnd(i + 5) * 15)} fill={['#C99A72', '#6B4540', '#A97A58'][i % 3]} opacity={0.8} />; })}
          {[1560, 1650, 1790, 1870].map((q, i) => <path key={q} d={`M-200,${q} Q200,${q - 16} ${i < 2 ? 600 : 1280},${q + 8}`} stroke="#E3B587" strokeWidth={7} opacity={0.3} fill="none" />)}
          <path d="M-200,462 L-26,474 L4,560 L-200,540 Z" fill="#7FA24C" />
        </g>
        {/* presa con su regla */}
        <g filter={`url(#${p}-vm)`}><path d={`M${DX},446 H966 L1010,900 L1096,1770 H${DX} Z`} fill={`url(#${p}-ho)`} /><rect x={DX - 14} y={424} width={170} height={34} rx={6} fill="#F6F0E2" /></g>
        {[620, 800, 980, 1160, 1340, 1520].map((q) => <path key={q} d={`M${DX + 92},${q} H${n1(966 + (q - 446) * 0.097)}`} stroke="#7E7886" strokeWidth={4} opacity={0.6} />)}
        <rect x={DX + 8} y={yNivel(1) - 8} width={82} height={yNivel(0) - yNivel(1) + 16} rx={8} fill="#FFFDF4" /><rect x={DX + 8} y={n1(y)} width={82} height={n1(yNivel(0) - y + 8)} rx={6} fill={v < 0.2 ? '#E8452F' : '#2F9AA8'} opacity={0.92} />
        {Array.from({length: 21}, (_, i) => <path key={i} d={`M${DX + 8},${n1(yNivel(i / 20))} h${i % 5 ? 26 : 54}`} stroke="#1B1530" strokeWidth={i % 5 ? 4 : 7} />)}
        <g transform={`translate(${DX + 4} ${n1(y)})`}><path d="M0,0 L-44,-30 V30 Z" fill="#FFD23E" stroke="#1B1530" strokeWidth={7} strokeLinejoin="round" />
          {numero && <g transform="translate(-150 0)"><rect x={-116} y={-56} width={228} height={112} rx={20} fill="#1B1530" /><text x={-2} y={30} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={84} fill="#FFD23E">{Math.round(v * 100)} %</text></g>}</g>
      </g>
      {lluvia ? <Lluvia f={f} n={90} op={0.8} /> : <Motas f={f} n={30} color="#FFEFC2" r={5} vx={1} op={0.6} />}
      <Acabado p={p} f={f} luz={lluvia ? '#CFE3F2' : '#FFD98C'} lx={0.25} ly={0.2} opLuz={lluvia ? 0.35 : 0.8} sombra={lluvia ? '#0A1230' : '#3A1626'} vineta={0.42} />
    </Pintado>
  );
};
const PlanoNivelBaja: React.FC<PropsPlano> = (q) => <PlanoNivel {...q} de={0.62} a={0.067} t0={0.02} t1={0.74} />;
const PlanoNivelSube: React.FC<PropsPlano> = (q) => <PlanoNivel {...q} de={0.05} a={0.68} lluvia numero t0={0.26} t1={0.70} />;

// ------------------------------------------------------------------ fondo seco con la iglesia (compartido por varios planos)
const FondoSeco: React.FC<{p: string; f: number; tormenta?: number; y0?: number}> = ({p, f, tormenta = 0, y0 = 1130}) => (
  <g>
    <Cielo p={p} c={CIELO_SECO.map((q, i) => tinte(q, ['#46567A', '#7686A0', '#A9B2BC', '#C6CAC8'][i], tormenta))} sol={tormenta > 0.6 ? [-900, 300] : [230, 380]} r={mez(700, 300, tormenta)} />
    {tormenta < 0.3 && <circle cx={230} cy={380} r={72} fill="#FFFEF4" opacity={1 - tormenta * 3} />}
    <Risco p={p} id="r1" y={y0 - 230} h={210} semilla={8} c={[tinte('#CFA68A', '#7F8494', tormenta), tinte('#CDB08E', '#8E94A0', tormenta)]} bosque={[tinte('#A59A62', '#5E7672', tormenta), tinte('#8F8450', '#4A6460', tormenta)]} base={y0 + 20} estratos={0.6} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-300,${y0 - 34 + i * 12} Q400,${y0 - 56 + i * 13} 1380,${y0 - 38 + i * 12} V${y0 + 40} H-300 Z`} fill={tinte(['#EBD3A6', '#D9BB8A', '#E3C796', '#CFAE7E'][i], '#6E625E', tormenta * 0.7)} />)}
    {tormenta < 0.5 && <Pajaros f={f} n={4} y={430} semilla={3} />}
  </g>
);

// ------------------------------------------------------------------ 11 · Chispa en el barro: «¿Y la iglesia?»
const PlanoChispa: React.FC<PropsPlano> = ({f, voz}) => {
  const p = 'ch', cam = 1.02 + f * 0.0022, camara = `translate(540 1300) scale(${cam.toFixed(4)}) translate(-540 -1300)`;
  return (
    <>
      <Pintado>
        <FiltrosPintura p={p} az={225} clara={[0.94, 0.82, 0.56]} sombra={[0.22, 0.14, 0.28]} />
        <g transform={camara}>
          <FondoSeco p={p} f={f} y0={1180} />
          <SueloSeco p={p} y0={1180} semilla={6} />
          {/* un muro enorme, desenfocado, que se sale del cuadro */}
          <g filter="url(#ch-d10)" transform="translate(1000 1520) scale(1.9)"><Iglesia p={p} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} barro={0.7} lejos /></g>
          <ellipse cx={350} cy={1770} rx={230} ry={30} fill="#3A1C2A" opacity={0.5} filter="url(#ch-d10)" />
        </g>
        <Acabado p={p} f={f} luz="#FFD98C" lx={0.2} ly={0.2} opLuz={0.85} sombra="#3A1626" vineta={0.42} />
      </Pintado>
      <AbsoluteFill style={{transformOrigin: '540px 1300px', transform: `scale(${cam.toFixed(4)})`}}>
        <Mascota ade={16} diseno={DISENOS.chispa} id="ch-chispa" x={340} y={1766} escala={1.28} acciones={[{f: 0, accion: 'piensa', mira: [0.9, -0.6]}, {f: 6, accion: 'senala', mira: [0.8, -0.7]}]} {...(voz.chispa ?? {})} />
      </AbsoluteFill>
      <Pintado><Motas f={f} n={30} color="#FFEFC2" r={5} vx={1} op={0.6} /></Pintado>
    </>
  );
};

// ------------------------------------------------------------------ 12 · entera: de la puerta al campanario
const PlanoEntera: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'en', BX = 560, BY = 1500;
  // cámara: puerta → sube por la torre → se aleja y aparece entera
  const a = tramo(f, 24, 62), b = tramo(f, 60, dur - 8);
  const z = mez(mez(2.75, 2.1, a), 0.93, b) + f * 0.0005, cx = mez(mez(BX - 180, BX + 170, a), 478, b), cy = mez(mez(BY - 118, BY - 690, a), 1010, b);
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} clara={[0.95, 0.84, 0.60]} sombra={[0.18, 0.14, 0.32]} />
      <g transform={`translate(540 960) scale(${z.toFixed(4)}) translate(${n1(-cx)} ${n1(-cy)})`}>
        <FondoSeco p={p} f={f} y0={1330} />
        <SueloSeco p={p} y0={1330} semilla={9} filas={16} />
        <ellipse cx={BX + 90} cy={BY + 8} rx={520} ry={40} fill="#3A1C2A" opacity={0.55} filter="url(#en-d10)" />
        <path d={`M${BX + 250},${BY + 4} L${BX + 900},${BY + 120} L${BX + 700},${BY + 190} L${BX - 60},${BY + 24} Z`} fill="#3A1C2A" opacity={0.34} filter="url(#en-d10)" />
        <g transform={`translate(${BX} ${BY})`}><Iglesia p={p} barro={0.85} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} /></g>
        {/* barro y conchas al pie; algas secas en la puerta */}
        <g filter="url(#en-vs)">{Array.from({length: 26}, (_, i) => <ellipse key={i} cx={n1(BX - 590 + i * 36 + rnd(i) * 20)} cy={n1(BY + 10 + rnd(i + 3) * 14)} rx={n1(26 + rnd(i + 6) * 26)} ry={n1(9 + rnd(i + 9) * 9)} fill={['#C9A070', '#B98F62', '#D9B484'][i % 3]} />)}</g>
        {Array.from({length: 11}, (_, i) => { const x = BX - 250 + rnd(i) * 150, y = BY - 196 + rnd(i + 5) * 40, l = 20 + rnd(i + 3) * 44; return <path key={i} d={`M${n1(x)},${n1(y)} q${n1(Math.sin(f / 13 + i) * 5)},${n1(l * 0.6)} ${n1((rnd(i) - 0.5) * 8)},${n1(l)}`} stroke={['#8C8A50', '#6E7444', '#A89A5C'][i % 3]} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
        {[[BX - 60, BY + 40], [BX - 320, BY + 52], [BX - 128, BY + 62], [BX + 120, BY + 74]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50})`}><path d="M-13,6 Q-14,-12 0,-13 Q14,-12 13,6 Q0,12 -13,6 Z" fill="#F7EBD6" /><path d="M0,7 V-11 M-6,7 L-8,-8 M6,7 L8,-8" stroke="#B99A7C" strokeWidth={2} /></g>)}
      </g>
      <Haces p={p} x={120} y={-60} f={f} n={5} abre={700} dir={0.42} largo={1600} op={0.28} color="#FFF0C4" />
      <Motas f={f} n={40} color="#FFF3CF" r={5} vx={0.9} op={0.7} />
      <Acabado p={p} f={f} luz="#FFDF9C" lx={0.2} ly={0.18} opLuz={0.8} sombra="#2A1236" vineta={0.42} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 13a · todos con el móvil
const Gentio: React.FC<{p: string; f: number; n: number; y0: number; y1: number; esc: number; semilla?: number; hueco?: [number, number]}> = ({p, f, n, y0, y1, esc, semilla = 1, hueco}) => (
  <g>{Array.from({length: n}, (_, i) => ({i, u: rnd(i * 7 + semilla)})).sort((a, b) => a.u - b.u).map(({i, u}) => {
    const x = rnd(i * 3 + semilla) * 1120 - 20, y = mez(y0, y1, u), e = esc * mez(0.7, 1.1, u), v = Math.sin(f / 8 + i * 2) * 2;
    if (hueco && x > hueco[0] && x < hueco[1]) return null;
    const ropa = ['#E4572E', '#2F8F9D', '#F2C14E', '#7A5AA6', '#4F9A5A', '#F6EBD6', '#D94F70', '#3C5A9A'][i % 8], brazo = i % 3 !== 0;
    return <g key={i} transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(e * 100) as unknown as number}) scale(0.01)`}>
      <ellipse cx={8} cy={2} rx={26} ry={5} fill="#3A1C2A" opacity={0.4} />
      <path d="M-11,0 V-44 H-2 V0 Z M2,0 V-44 H11 V0 Z" fill="#3A3150" /><g transform={`translate(0 ${n1(v)})`}><path d="M-17,-40 Q-20,-86 0,-88 Q20,-86 17,-40 Z" fill={ropa} />{brazo && <><path d="M12,-78 L26,-112" stroke={ropa} strokeWidth={9} strokeLinecap="round" /><rect x={20} y={-130} width={13} height={20} rx={3} fill="#17131F" /></>}
        <circle cx={0} cy={-102} r={14} fill={['#4A2A20', '#2A1C24', '#B9793A', '#6E4024'][i % 4]} /></g></g>;
  })}</g>
);
const MiniIglesia: React.FC<{p: string}> = ({p}) => (
  <g><rect width={100} height={172} fill="#9FD3EA" /><rect y={128} width={100} height={50} fill="#D9B484" /><g transform="translate(54 132) scale(0.115)"><Iglesia p={p} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} lejos /></g></g>
);
const PlanoMoviles: React.FC<PropsPlano> = ({f}) => {
  const p = 'mo';
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} clara={[0.95, 0.84, 0.60]} sombra={[0.18, 0.14, 0.32]} />
      <g transform={`translate(540 1100) scale(${(1.05 - f * 0.0007).toFixed(4)}) translate(-540 -1100)`}>
        <FondoSeco p={p} f={f} y0={1090} />
        <SueloSeco p={p} y0={1090} semilla={12} />
        <ellipse cx={640} cy={1196} rx={360} ry={26} fill="#3A1C2A" opacity={0.5} filter="url(#mo-d10)" />
        <g transform="translate(600 1190) scale(0.76)"><Iglesia p={p} barro={0.85} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} /></g>
        <Gentio p={p} f={f} n={34} y0={1200} y1={1330} esc={0.95} semilla={4} />
      </g>
      <DeEspaldas p={p} id="c" x={880} y={1990} esc={1.02} f={f} pelo="#7A4526" ropa="#D94F70" tipo="coleta" piel="#F0BC94" sube={lim((f - 4) / 14)} zurdo><MiniIglesia p={p} /></DeEspaldas>
      <DeEspaldas p={p} id="a" x={196} y={1980} esc={1.06} f={f + 11} pelo="#2A1C24" ropa="#2F8F9D" tipo="corto" piel="#C98B62" sube={lim((f - 0) / 14)}><MiniIglesia p={p} /></DeEspaldas>
      <DeEspaldas p={p} id="b" x={528} y={2070} esc={1.12} f={f + 23} pelo="#4A2A20" ropa="#F2C14E" tipo="gorra" sube={lim((f - 9) / 14)}><MiniIglesia p={p} /></DeEspaldas>
      {/* destellos de las fotos */}
      {[[250, 1230, 18], [820, 1200, 27], [660, 1260, 36]].map(([x, y, en], i) => { const g = f - en; return g < 0 || g > 6 ? null : <g key={i} style={{mixBlendMode: 'screen'}} opacity={1 - g / 6}><circle cx={x} cy={y} r={n1(60 + g * 34)} fill="#FFFDF0" filter="url(#mo-d24)" /></g>; })}
      <Motas f={f} n={30} color="#FFF3CF" r={5} op={0.6} />
      <Acabado p={p} f={f} luz="#FFDF9C" lx={0.2} ly={0.2} opLuz={0.75} sombra="#2A1236" vineta={0.4} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 13b · y la carretera, colapsada
const VIA: [number, number, number][] = [[430, 2080, 1.62], [640, 1720, 1.12], [800, 1500, 0.8], [690, 1350, 0.58], [430, 1262, 0.43], [330, 1196, 0.32], [450, 1150, 0.24], [600, 1122, 0.17]];
const enVia = (u: number): [number, number, number] => {
  const t = lim(u) * (VIA.length - 1), i = Math.min(VIA.length - 2, Math.floor(t)), k = t - i, P = (j: number) => VIA[Math.max(0, Math.min(VIA.length - 1, j))];
  return [0, 1, 2].map((q) => { const a = P(i - 1)[q], b = P(i)[q], c = P(i + 1)[q], d = P(i + 2)[q]; return 0.5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); }) as [number, number, number];
};
const PlanoAtasco: React.FC<PropsPlano> = ({f}) => {
  const p = 'at', N = 60, borde = (s: number, w: number) => Array.from({length: N + 1}, (_, i) => { const [x, y, e] = enVia(i / N); return `${n1(x + s * w * e)},${n1(y)}`; });
  const cinta = (w: number) => `M${borde(-1, w).join(' L')} L${borde(1, w).reverse().join(' L')} Z`;
  const coches: {u: number; i: number}[] = [];
  for (let u = 0.045, i = 0; u < 0.97; i++) { coches.push({u, i}); u += 0.052 + 0.006 * rnd(i) - 0.012 * u; }
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} clara={[0.93, 0.84, 0.60]} sombra={[0.16, 0.15, 0.32]} />
      <g transform={`translate(540 1200) scale(${(1.0 + f * 0.0011).toFixed(4)}) translate(-540 -1200)`}>
        <FondoSeco p={p} f={f} y0={1080} />
        <path d="M-300,1082 Q500,1050 1380,1078 V2100 H-300 Z" fill="#C9A06C" filter="url(#at-brocha)" />
        <g transform="translate(700 1130) scale(0.36)"><Iglesia p={p} barro={0.7} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} lejos /></g>
        <Gentio p={p} f={f} n={26} y0={1132} y1={1150} esc={0.32} semilla={9} />
        <path d="M-300,1190 Q60,1150 300,1300 T760,1660 Q900,1800 1380,1500 V2100 H-300 Z" fill="#9FA656" opacity={0.9} filter="url(#at-brocha)" /><path d="M1380,1120 Q900,1180 940,1400 T1380,1640 Z" fill="#8E9A4C" filter="url(#at-brocha)" />
        <path d={cinta(250)} fill="#E3C594" filter="url(#at-brocha)" /><path d={cinta(205)} fill="#5A5468" filter="url(#at-fina)" />
        {Array.from({length: 30}, (_, i) => { const [x, y, e] = enVia(i / 30), [x2, y2, e2] = enVia((i + 0.45) / 30); return <path key={i} d={`M${n1(x - 5 * e)},${n1(y)} L${n1(x2 - 5 * e2)},${n1(y2)} L${n1(x2 + 5 * e2)},${n1(y2)} L${n1(x + 5 * e)},${n1(y)} Z`} fill="#FFF3D0" opacity={0.9} />; })}
        {[[110, 1420, 0.5], [230, 1640, 0.8], [980, 1380, 0.5], [1010, 1760, 0.95], [60, 1230, 0.3], [900, 1190, 0.3]].map(([x, y, e], i) => <Arbol key={i} p={p} x={x} y={y} esc={e} c={['#6E8A42', '#92A24C']} semilla={i * 3 + 2} f={f} />)}
        {coches.slice().reverse().map(({u, i}) => {
          // avanzan a tirones y vuelven a frenar
          const g = (f + rnd(i) * 40) % 40, da = 0.006 * tramo(g, 6, 22), [x, y, e] = enVia(Math.min(1, u + da)), fr = g > 6 && g < 18 ? 0.1 : 1;
          return <CocheAtras key={i} p={p} x={x + 96 * e} y={y} esc={e * 0.82} color={['#D9503A', '#F2F0E6', '#3F7FA6', '#F2C14E', '#4F9A5A', '#8E8794', '#D9843A', '#5E4A8A'][i % 8]} freno={fr} tipo={i % 3 === 1 ? 1 : 0} bote={fr < 1 ? Math.sin(f * 1.3) * 1.6 : 0} />;
        })}
        {/* bocinazos */}
        {[[0, 4], [2, 20], [4, 34]].map(([q, en], j) => { const g = f - en, [x, y, e] = enVia(coches[q].u); if (g < 0 || g > 14) return null; return <g key={j} transform={`translate(${n1(x + 96 * e)} ${n1(y - 220 * e)}) scale(${e})`} stroke="#FFD23E" strokeWidth={15} strokeLinecap="round" fill="none" opacity={1 - g / 16}>{[-42, 0, 42].map((a) => <path key={a} d={`M0,${-30 - g * 3} v-52`} transform={`rotate(${a})`} />)}</g>; })}
      </g>
      <Motas f={f} n={30} color="#FFF3CF" r={5} op={0.55} />
      <Acabado p={p} f={f} luz="#FFDF9C" lx={0.2} ly={0.2} opLuz={0.75} sombra="#2A1236" vineta={0.4} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 14 · la primera gota, en el casco de Topo
const PlanoGota: React.FC<PropsPlano> = ({f, voz}) => {
  const p = 'go', GOLPE = 31, g = f - GOLPE, osc = tramo(f, 2, 34), cam = 1 + f * 0.0014, camara = `translate(540 1300) scale(${cam.toFixed(4)}) translate(-540 -1300)`, YC = 1024;
  const yg = f < 21 ? -200 : mez(-120, YC, Math.pow((f - 21) / (GOLPE - 21), 1.7));
  return (
    <>
      <Pintado>
        <FiltrosPintura p={p} az={222} clara={[0.90, 0.82, 0.64]} sombra={[0.15, 0.14, 0.32]} />
        <g transform={camara}>
          <FondoSeco p={p} f={f} y0={1150} tormenta={osc} />
          <g opacity={osc}><Nubarrones p={p} f={f} y={mez(-260, 250, osc)} n={3} semilla={6} /></g>
          <SueloSeco p={p} y0={1150} semilla={15} c={['#D9B98A', '#CFAC7C', '#E2C598', '#C7A272', '#D3B283'].map((q) => tinte(q, '#9A8272', osc * 0.6))} />
          <g filter="url(#go-d4)" transform="translate(800 1330) scale(0.7)"><Iglesia p={p} barro={0.8} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} lejos /></g>
          <ellipse cx={400} cy={1780} rx={270} ry={32} fill="#241236" opacity={0.5} filter="url(#go-d10)" />
        </g>
        <Acabado p={p} f={f} luz={tinte('#FFDF9C', '#BFD3EA', osc)} lx={0.22} ly={0.2} opLuz={0.6} sombra="#141032" vineta={mez(0.4, 0.62, osc)} />
      </Pintado>
      <AbsoluteFill style={{transformOrigin: '540px 1300px', transform: `scale(${cam.toFixed(4)})`}}>
        <Mascota ade={22} diseno={DISENOS.topo} id="go-topo" x={390} y={1770} escala={1.3} acciones={[{f: 0, accion: 'reposo', mira: [0.8, -0.3]}, {f: 4, accion: 'senala', mira: [0.1, 0]}, {f: GOLPE + 1, accion: 'sorpresa', mira: [0, -1]}]} {...(voz.topo ?? {})} />
      </AbsoluteFill>
      <Pintado>
        <g transform={camara}>
          {f >= 21 && g < 0 && <path transform={`translate(392 ${n1(yg)}) scale(1.15)`} d="M0,-54 Q30,-2 22,20 Q14,40 0,40 Q-14,40 -22,20 Q-30,-2 0,-54 Z" fill="#8FD8F0" stroke="#EFFCFF" strokeWidth={6} />}
          {g >= 0 && g < 13 && <g fill="#A9E4F6" stroke="#EFFCFF" strokeWidth={4}>{[-70, -44, -18, 12, 40, 68].map((a, i) => { const r = 24 + g * 13, w = (a * Math.PI) / 180; return <circle key={i} cx={n1(392 + Math.sin(w) * r * 1.35)} cy={n1(YC - Math.cos(w) * r + g * g * 1.5)} r={n1(Math.max(1, 15 - g))} opacity={1 - g / 13} />; })}</g>}
          {g >= 2 && <g opacity={lim(g / 6)}><Lluvia f={f} n={Math.round(mez(10, 46, lim(g / 12)))} op={0.9} semilla={3} /></g>}
        </g>
      </Pintado>
    </>
  );
};

// ------------------------------------------------------------------ 15a · la tormenta
const PlanoLluvia: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'll', k = lim(f / dur), Y0 = 1210, lleno = suave(k * 1.02);
  const rayo = Math.max(...[9, 13, 58, 61].map((a) => (f >= a && f < a + 4 ? 1 - (f - a) / 4 : 0)));
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} clara={[0.76, 0.80, 0.86]} sombra={[0.08, 0.11, 0.28]} />
      <defs><linearGradient id="ll-ag" x1="0" y1={Y0} x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#B4C2C6" /><stop offset="0.4" stopColor="#5E8A94" /><stop offset="1" stopColor="#1E4658" /></linearGradient>
        <clipPath id="ll-su"><rect x={-300} y={Y0 + 8} width={1700} height={1000} /></clipPath></defs>
      <g transform={`translate(540 1200) scale(${(1.02 + f * 0.0009).toFixed(4)}) translate(-540 -1200)`}>
        <FondoSeco p={p} f={f} y0={Y0} tormenta={1} />
        <Nubarrones p={p} f={f} y={330} n={3} semilla={2} />
        {rayo > 0 && <path d={f < 30 ? 'M250,330 L300,470 L262,480 L340,640 L306,650 L380,840' : 'M900,340 L850,480 L888,490 L800,660 L836,668 L780,840'} stroke="#FFFBE0" strokeWidth={13} fill="none" strokeLinejoin="round" opacity={rayo} />}
        <SueloSeco p={p} y0={Y0} semilla={9} c={['#A98D72', '#9C8068', '#B4987C', '#917660', '#A3876C']} fondo={['#5E4A44', '#2A1E2A']} abre={() => 1 - lleno * 0.8} />
        {/* charcos que crecen hasta juntarse */}
        <g clipPath="url(#ll-su)">
          {Array.from({length: 22}, (_, i) => { const u = rnd(i * 3 + 1), y = mez(Y0 + 40, 1900, u), z = mez(0.3, 1.3, u), a = lim((lleno * 1.7 - rnd(i + 5) * 0.55)) , rx = 560 * z * a; return a <= 0 ? null : <g key={i}><ellipse cx={n1(rnd(i * 7) * 1160 - 40)} cy={n1(y)} rx={n1(rx)} ry={n1(rx * 0.21)} fill="url(#ll-ag)" /></g>; })}
          <rect x={-300} y={Y0} width={1700} height={900} fill="url(#ll-ag)" opacity={tramo(k, 0.55, 0.95)} />
          <g opacity={0.5 * tramo(k, 0.4, 0.9)}><Reflejo p={p} nivel={1424} f={f * 2} op={0.8}><g transform="translate(540 1424) scale(0.9)"><Iglesia p={p} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} lejos /></g></Reflejo></g>
        </g>
        <g transform="translate(540 1430) scale(0.9)"><Iglesia p={p} barro={0.7} tonos={PIEDRA_SECA.map((q) => tinte(q, '#8E8A92', 0.35))} sombra={PIEDRA_SECA_SOMBRA} /></g>
        <g filter="url(#ll-d4)"><path d={`M-20,1440 Q300,${n1(1430 + Math.sin(f / 4) * 4)} 860,1438 V1458 H-20 Z`} fill="#DCEBEE" opacity={0.6 * lleno} /></g>
        <Salpicaduras f={f} y0={Y0 + 40} y1={1900} n={44} />
        {/* agua que chorrea de los aleros */}
        {Array.from({length: 22}, (_, i) => { const per = 9 + rnd(i) * 6, q = ((f + rnd(i * 3) * per) % per) / per, nave = i < 14, x = nave ? 150 + i * 33 : 560 + (i - 14) * 30, y0 = nave ? 1166 : 762; return <path key={i} d={`M${n1(x)},${n1(y0 + q * q * 250)} v${n1(26 + q * 60)}`} stroke="#E9F7FC" strokeWidth={4.5} strokeLinecap="round" opacity={0.8 * (1 - q * 0.6)} />; })}
      </g>
      <Lluvia f={f} n={140} />
      <rect width={1080} height={1920} fill="#EAF2FF" opacity={0.55 * rayo} style={{mixBlendMode: 'screen'}} />
      <Acabado p={p} f={f} luz="#BFD3EA" lx={0.3} ly={0.2} opLuz={0.35} sombra="#070C26" vineta={0.62} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 16 · y el agua volvió a taparla
const PlanoTapa: React.FC<PropsPlano> = ({f, dur}) => {
  const p = 'ta', nivel = mez(1600, 470, suave(lim(f / (dur * 0.88)) * 0.97 + 0.03));
  return (
    <Pintado>
      <FiltrosPintura p={p} az={222} clara={[0.82, 0.86, 0.80]} sombra={[0.08, 0.14, 0.30]} />
      <g transform={`translate(540 1100) scale(${(1.0 + f * 0.0012).toFixed(4)}) translate(-540 -1100)`}>
        <FondoSeco p={p} f={f} y0={1330} tormenta={0.8} />
        <Nubarrones p={p} f={f} y={210} n={2} semilla={2} c={['#5E6E8C', '#7C8AA4']} />
        <SueloSeco p={p} y0={1330} semilla={9} c={['#A98D72', '#9C8068', '#B4987C', '#917660', '#A3876C']} abre={() => 0.4} />
        <g transform="translate(596 1600) scale(0.98)"><Iglesia p={p} barro={0.6} tonos={PIEDRA_SECA} sombra={PIEDRA_SECA_SOMBRA} /></g>
        {Array.from({length: 13}, (_, i) => <Alga key={i} x={-20 + i * 92 + rnd(i) * 30} y={1960} h={(140 + rnd(i) * 200) * tramo(f, 8, 40)} f={f} c={['#2E6A54', '#3F7E58'][i % 2]} an={13} i={i} />)}
      </g>
      <AguaCorte p={p} f={f} nivel={nivel} mueve={1.5} luz={0.8} />
      <Burbujas f={f} x={420} y={1570} hasta={nivel} ancho={90} n={18} /><Burbujas f={f + 11} x={780} y={1250} hasta={nivel} ancho={120} semilla={5} />
      {/* el pez vuelve a casa */}
      {f > 16 && <Pez p={p} id="pz" x={mez(-60, 860, (f - 16) / (dur - 16))} y={1330 - (f - 16) * 3.2 + Math.sin(f / 9) * 14} esc={0.62} f={f} />}
      {f > 26 && [0, 1, 2].map((i) => <Pez key={i} p={p} id={`q${i}`} x={mez(1180, 560, (f - 26) / 60) + i * 70} y={1500 + i * 64 + Math.sin(f / 8 + i) * 10} esc={-0.2} f={f + i * 8} c={['#1C6F78', '#4FB4AE', '#A9E9DC']} />)}
      <g><clipPath id="ta-ai"><rect width={1080} height={n1(nivel)} /></clipPath><g clipPath="url(#ta-ai)"><Lluvia f={f} n={80} op={0.8} /></g></g>
      <Motas f={f} n={50} color="#EFFFF5" r={4.5} vy={-0.5} y0={nivel + 60} y1={1920} op={0.6} />
      <Acabado p={p} f={f} luz="#D8F5EA" lx={0.3} ly={0.2} opLuz={0.45} sombra="#02182B" vineta={0.55} />
    </Pintado>
  );
};

// ------------------------------------------------------------------ 17 · otra vez solo la punta: el fotograma 0, al revés (bucle)
const PlanoFinal: React.FC<PropsPlano> = ({f, dur}) => <PlanoNiebla f={Math.max(0, dur - 1 - f)} lento={dur} />;

// ------------------------------------------------------------------ fondo de la portada: media iglesia fuera, media dentro (el texto lo pone portada.py)
const PlanoPortada: React.FC<PropsPlano> = () => {
  const p = 'po', f = 22, nivel = 960;
  return (
    <>
      <Pintado>
        <FiltrosPintura p={p} az={222} clara={[0.96, 0.84, 0.58]} sombra={[0.10, 0.14, 0.34]} />
        <Cielo p={p} c={['#123A6E', '#2E6EA6', '#F2A65E', '#FFD98A']} sol={[760, 850]} r={620} />
        <Risco p={p} id="r1" y={800} h={150} semilla={8} c={['#B4766A', '#C99078']} bosque={['#5E7A5A', '#48664C']} base={1000} estratos={0.6} />
        <rect x={-60} y={nivel} width={1260} height={1100} fill="#5E8E86" />
        <SueloSeco p={p} y0={1640} semilla={9} c={['#8FA08A', '#7E927E', '#9DAE94', '#74887A', '#88997F']} fondo={['#2E5A5A', '#16323E']} abre={() => 0.35} />
        <g transform="translate(470 1800) scale(-1.15 1.15)"><Iglesia p={p} barro={0.2} /></g>
        {Array.from({length: 13}, (_, i) => <Alga key={i} x={-20 + i * 92 + rnd(i) * 30} y={1960} h={120 + rnd(i) * 170} f={f} c={['#1E6A54', '#2F8E5E'][i % 2]} an={14} i={i} />)}
        <AguaCorte p={p} f={f} nivel={nivel} mueve={1.6} luz={1} op={0.72} capa={0.2} c={['#A6F0E0', '#35A9B4', '#0B4A68']} />
        <Burbujas f={f} x={676} y={1660} hasta={nivel} ancho={110} n={16} /><Burbujas f={f + 11} x={120} y={1300} hasta={nivel} ancho={110} semilla={5} />
        <Pez p={p} id="pz" x={560} y={1290} esc={0.62} f={f} />
      </Pintado>
      <AbsoluteFill><Mascota ade={30} diseno={DISENOS.chispa} id="po-chispa" x={872} y={1700} escala={1.0} acciones={[{f: 0, accion: 'sorpresa', mira: [-1, -0.7]}]} /></AbsoluteFill>
    </>
  );
};

export const PLANOS_SAU: Record<string, React.FC<PropsPlano>> = {
  sau_niebla: PlanoNiebla, sau_ventana: PlanoVentana, sau_barca: PlanoBarca, sau_pueblo: PlanoPueblo,
  sau_estaciones: PlanoEstaciones, sau_grifo: PlanoGrifo, sau_presa: PlanoPresa, sau_topo: PlanoTopo, sau_mudanza: PlanoMudanza, sau_inunda: PlanoInunda, sau_vaiven: PlanoVaiven,
  sau_grietas: PlanoGrietas, sau_nivel_baja: PlanoNivelBaja, sau_chispa: PlanoChispa, sau_entera: PlanoEntera, sau_moviles: PlanoMoviles, sau_atasco: PlanoAtasco,
  sau_gota: PlanoGota, sau_lluvia: PlanoLluvia, sau_nivel_sube: PlanoNivelSube, sau_tapa: PlanoTapa, sau_final: PlanoFinal, sau_portada: PlanoPortada,
};
