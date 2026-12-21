// Muestra de acabado 2D «pintura» con el arranque del Short 14 (la iglesia de Sau): cuatro planos, todo SVG por código.
//   1 niebla   el campanario sale del agua            2 ventana  bajo el agua, un pez sale por la ventana del campanario
//   3 barca    Chispa: «¿Y sigue en pie?»              4 pueblo   el valle antes del pantano, con sus vecinos
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Acabado, FiltrosPintura, Haces, Miembro, Motas, Reflejo, Sillares, lim, mez, n1, rebote, rnd, suave, tramo} from './pintura';

const PIEDRA = ['#DCCBA8', '#CFBA97', '#C4AE8B', '#E4D6B8', '#BBA585', '#D5C09C', '#C9B79C'];
const PIEDRA_SOMBRA = ['#8D8298', '#988B99', '#837890', '#9F919B', '#7A7088', '#8A7D8E'];
const PIEDRA_AGUA = ['#8FA893', '#7E9A8C', '#9DB39A', '#6F8D86', '#88A08A', '#A9B99C'];

const arco = (x: number, y: number, r: number, h: number) => `M${x - r},${y} V${y - h} A${r},${r} 0 0 1 ${x + r},${y - h} V${y} Z`;

// ------------------------------------------------------------------ campanario románico (tres pisos, ventanas pareadas, arquillos lombardos)
const Torre: React.FC<{p: string; pisos?: number; agua?: number; tonos?: string[]; semilla?: number}> = ({p, pisos = 3, agua = 0, tonos = PIEDRA, semilla = 2}) => {
  const H = 320, top = -pisos * H;
  return (
    <g>
      <defs>
        <linearGradient id={`${p}-hueco`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#120E1E" /><stop offset="1" stopColor="#4A3B4C" /></linearGradient>
        <linearGradient id={`${p}-verdin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5E7A4A" stopOpacity={0.05} /><stop offset="0.5" stopColor="#47643F" stopOpacity={0.45} /><stop offset="1" stopColor="#2F4A35" stopOpacity={0.8} />
        </linearGradient>
      </defs>
      {/* cara lateral, en sombra */}
      <g transform="translate(110 0) skewY(5)">
        <g filter={`url(#${p}-brocha)`}><Sillares x={0} y={top} w={112} h={pisos * H + 40} tonos={PIEDRA_SOMBRA} junta="#544A63" semilla={semilla + 4} /></g>
        {Array.from({length: pisos}, (_, k) => (
          <g key={k} transform={`translate(0 ${top + k * H})`}>
            <path d={arco(58, 250, 20, 96)} fill="#1A1526" />
            <rect x={-6} y={0} width={126} height={24} rx={5} fill="#A3949C" /><rect x={-2} y={24} width={116} height={16} fill="#241C38" opacity={0.42} />
            <rect x={90} y={36} width={22} height={H - 36} fill="#A799A0" opacity={0.5} />
          </g>
        ))}
      </g>
      {/* cara principal */}
      <g filter={`url(#${p}-brocha)`}>
        <Sillares x={-190} y={top} w={300} h={pisos * H + 40} tonos={tonos} semilla={semilla} />
        {Array.from({length: pisos}, (_, k) => {
          const y0 = top + k * H, x0 = -160, r = 20, n = 6;
          const banda = `M${x0},${y0 + H} V${y0 + 74} ${Array.from({length: n}, () => `a${r},${r} 0 0 1 ${2 * r},0`).join(' ')} V${y0 + H} Z`;
          return (
            <g key={k}>
              <path d={banda} fill="#4A3A52" opacity={0.17} />
              <path d={`M${x0},${y0 + 74} ${Array.from({length: n}, () => `a${r},${r} 0 0 1 ${2 * r},0`).join(' ')}`} fill="none" stroke="#3A2D46" strokeWidth={7} opacity={0.5} />
              <rect x={x0} y={y0 + 74} width={16} height={H - 74} fill="#2E2440" opacity={0.30} />
              {/* cornisa y su sombra */}
              <rect x={-204} y={y0 - 4} width={326} height={28} rx={6} fill="#EADBBB" />
              <rect x={-200} y={y0 - 2} width={318} height={7} rx={3} fill="#FFF6E0" opacity={0.8} />
              <rect x={-190} y={y0 + 24} width={300} height={20} fill="#2A2040" opacity={0.38} />
              {/* ventana pareada */}
              {[-84, 4].map((cx) => (
                <g key={cx}>
                  <path d={arco(cx, y0 + 268, 36, 104)} fill={`url(#${p}-hueco)`} />
                  <path d={`M${cx + 20},${y0 + 268} V${y0 + 164} A36,36 0 0 0 ${cx + 8},${y0 + 134} A36,36 0 0 1 ${cx + 36},${y0 + 164} V${y0 + 268} Z`} fill="#E8D2A6" opacity={0.75} />
                  <path d={`M${cx - 46},${y0 + 166} A46,46 0 0 1 ${cx + 46},${y0 + 166}`} fill="none" stroke="#E6D7B6" strokeWidth={19} strokeDasharray="17 3" />
                  <path d={`M${cx - 37},${y0 + 166} A37,37 0 0 1 ${cx + 37},${y0 + 166}`} fill="none" stroke="#2A2038" strokeWidth={4} opacity={0.5} />
                </g>
              ))}
              <rect x={-50} y={y0 + 176} width={19} height={92} rx={8} fill="#F0E2C4" /><rect x={-37} y={y0 + 176} width={7} height={92} fill="#6B5A66" opacity={0.6} />
              <path d={`M-62,${y0 + 160} h43 l-9,20 h-25 Z`} fill="#F3E7CC" /><rect x={-60} y={y0 + 266} width={39} height={12} rx={4} fill="#EADBBB" />
              <rect x={-132} y={y0 + 268} width={184} height={13} rx={4} fill="#EBDDBE" /><rect x={-128} y={y0 + 281} width={176} height={10} fill="#2A2040" opacity={0.3} />
            </g>
          );
        })}
      </g>
      {/* tejado de losas */}
      <g filter={`url(#${p}-brocha)`}>
        <path d={`M126,${top + 2} L240,${top + 14} L16,${top - 172} Z`} fill="#5D5470" />
        <path d={`M-212,${top + 2} L128,${top + 2} L16,${top - 172} Z`} fill="#B49C84" />
        {Array.from({length: 7}, (_, i) => {
          const k = (i + 1) / 8, y = top + 2 - 172 * k * 1.01;
          return <g key={i}><path d={`M${mez(-212, 16, k)},${y} L${mez(128, 16, k)},${y}`} stroke="#4A3A4C" strokeWidth={5} opacity={0.5} strokeDasharray="38 5" />
            <path d={`M${mez(-212, 16, k)},${y + 5} L${mez(128, 16, k)},${y + 5}`} stroke="#F3E0C0" strokeWidth={3} opacity={0.5} />
            <path d={`M${mez(128, 16, k)},${y} L${mez(240, 16, k)},${y + 12 * (1 - k)}`} stroke="#2C2440" strokeWidth={5} opacity={0.6} /></g>;
        })}
        <path d={`M-212,${top + 2} L16,${top - 172}`} stroke="#FFEFD0" strokeWidth={6} opacity={0.75} />
      </g>
      {agua > 0 && (
        <g opacity={agua}>
          <rect x={-192} y={top + 20} width={304} height={pisos * H + 20} fill={`url(#${p}-verdin)`} style={{mixBlendMode: 'multiply'}} />
          {Array.from({length: 26}, (_, i) => {
            const k = Math.floor(rnd(i) * pisos), x = -188 + rnd(i + 40) * 292, l = 34 + rnd(i + 9) * 110, y = top + k * H + 22;
            return <path key={i} d={`M${n1(x - 6)},${y} Q${n1(x + 5)},${n1(y + l * 0.6)} ${n1(x + (rnd(i + 2) - 0.5) * 12)},${n1(y + l)} Q${n1(x + 12)},${n1(y + l * 0.5)} ${n1(x + 7)},${y} Z`}
              fill={['#4E7A44', '#6B9150', '#3B6242'][i % 3]} opacity={0.85} />;
          })}
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ riscos de Tavertet: mesetas con estratos y bosque al pie
const Risco: React.FC<{p: string; id: string; y: number; h: number; semilla: number; c: [string, string]; bosque: [string, string]; base: number; estratos?: number}> = (
  {p, id, y, h, semilla, c, bosque, base, estratos = 0.5}) => {
  const pts: [number, number][] = [];
  let x = -120, k = semilla * 31;
  while (x < 1240) {
    const an = 110 + rnd(k) * 190, al = y - h * (0.35 + rnd(k + 1) * 0.65);
    pts.push([x, al + 10], [x + an, al + rnd(k + 2) * 14]);
    x += an + 18 + rnd(k + 3) * 40;
    k += 5;
  }
  const techo = (qx: number) => { for (let i = 0; i < pts.length - 1; i++) if (qx <= pts[i + 1][0]) { const t = (qx - pts[i][0]) / (pts[i + 1][0] - pts[i][0] || 1); return mez(pts[i][1], pts[i + 1][1], lim(t)); } return y; };
  return (
    <g filter={`url(#${p}-brocha)`}>
      <defs>
        <linearGradient id={`${p}-${id}`} x1="0" y1={y - h} x2="0" y2={base} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
        <clipPath id={`${p}-${id}c`}><path d={`M-120,${base} L${pts.map((q) => `${n1(q[0])},${n1(q[1])}`).join(' L')} L1240,${base} Z`} /></clipPath>
      </defs>
      <path d={`M-120,${base} L${pts.map((q) => `${n1(q[0])},${n1(q[1])}`).join(' L')} L1240,${base} Z`} fill={`url(#${p}-${id})`} strokeLinejoin="round" />
      <g clipPath={`url(#${p}-${id}c)`} opacity={estratos}>
        {Array.from({length: 46}, (_, i) => {
          const qx = rnd(semilla + i * 3) * 1240 - 60, qy = techo(qx) + 10 + rnd(semilla * 7 + i) * h * 0.7, w = 60 + rnd(i + 5) * 190;
          return <path key={i} d={`M${n1(qx)},${n1(qy)} q${n1(w / 2)},${n1((rnd(i) - 0.5) * 12)} ${n1(w)},0`} stroke={i % 3 ? '#FFF1D6' : '#3C3A58'} strokeWidth={3 + rnd(i + 8) * 7} fill="none" opacity={i % 3 ? 0.5 : 0.35} strokeLinecap="round" />;
        })}
        {pts.filter((_, i) => i % 2).map(([qx, qy], i) => <path key={`s${i}`} d={`M${n1(qx - 3)},${n1(qy + 4)} l${n1(9 + rnd(i) * 10)},${n1(h * (0.4 + rnd(i + 3) * 0.4))} h${n1(-24 - rnd(i) * 16)} Z`} fill="#2E3158" opacity={0.2} />)}
      </g>
      {[0, 1].map((capa) => (
        <g key={capa} fill={bosque[capa]}>
          {Array.from({length: 40}, (_, i) => {
            const r = 20 + rnd(semilla * 3 + i + capa * 50) * 28;
            return <circle key={i} cx={n1(-60 + i * 31 + rnd(i + capa) * 20)} cy={n1(base - 44 + capa * 30 - rnd(i * 3 + semilla) * 44)} r={n1(r)} />;
          })}
          <rect x={-100} y={base - 40 + capa * 24} width={1300} height={80} />
        </g>
      ))}
    </g>
  );
};

const PaisajeLago: React.FC<{p: string}> = ({p}) => (
  <g>
    <Risco p={p} id="r1" y={720} h={210} semilla={3} c={['#C9A9A6', '#D8C6BE']} bosque={['#9FB2BC', '#8FA6B2']} base={1000} estratos={0.42} />
    <Risco p={p} id="r2" y={880} h={210} semilla={8} c={['#8E7F96', '#8D97A6']} bosque={['#55757F', '#41616E']} base={1050} estratos={0.55} />
  </g>
);

const Cielo: React.FC<{p: string; c: string[]; sol: [number, number]; r?: number}> = ({p, c, sol, r = 520}) => (
  <g>
    <defs>
      <linearGradient id={`${p}-ci`} x1="0" y1="0" x2="0" y2="1100" gradientUnits="userSpaceOnUse">{c.map((q, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={q} />)}</linearGradient>
      <radialGradient id={`${p}-so`} cx={sol[0]} cy={sol[1]} r={r} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FFFBEA" /><stop offset="0.12" stopColor="#FFEFC6" stopOpacity={0.95} /><stop offset="0.45" stopColor="#FFD59A" stopOpacity={0.42} /><stop offset="1" stopColor="#FFC98C" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-200} y={-200} width={1480} height={2400} fill={`url(#${p}-ci)`} />
    <rect x={-200} y={-200} width={1480} height={2000} fill={`url(#${p}-so)`} />
  </g>
);

const Bancos: React.FC<{p: string; f: number; y: number; n?: number; op?: number; color?: string; semilla?: number; vel?: number}> = ({p, f, y, n = 6, op = 0.7, color = '#FFF3E2', semilla = 1, vel = 0.9}) => (
  <g filter={`url(#${p}-d24)`} opacity={op}>
    {Array.from({length: n}, (_, i) => (
      <ellipse key={i} cx={n1((((rnd(semilla + i) * 1500 + f * vel * (0.6 + rnd(i))) % 1500) + 1500) % 1500 - 200)} cy={n1(y + (rnd(semilla * 3 + i) - 0.5) * 90)} rx={n1(230 + rnd(i + 2) * 240)} ry={n1(22 + rnd(i + 6) * 34)} fill={color} opacity={0.55 + rnd(i) * 0.45} />
    ))}
  </g>
);

// ------------------------------------------------------------------ 1 · niebla
const PlanoNiebla: React.FC<{f: number}> = ({f}) => {
  const p = 'nb', NIV = 1090;
  const k = suave(f / 46);
  const sube = mez(175, 0, k);
  const torre = <g transform={`translate(560 ${n1(NIV + 255 + sube)}) scale(1.06)`}><Torre p={p} pisos={2} agua={0.55} /></g>;
  const cam = 1 + f * 0.0011;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <FiltrosPintura p={p} az={215} />
      <g transform={`translate(540 1000) scale(${cam.toFixed(4)}) translate(-540 -1000)`}>
        <Cielo p={p} c={['#7FA6C6', '#B9CAD2', '#F7DDBE', '#FFE9CC']} sol={[240, 640]} />
        <PaisajeLago p={p} />
        <Bancos p={p} f={f} y={985} semilla={2} op={0.9} />
        <clipPath id="nb-sup"><rect x={-200} y={-200} width={1480} height={NIV + 200} /></clipPath>
        <g clipPath="url(#nb-sup)">{torre}
          {/* agua que chorrea de las cornisas al salir */}
          {Array.from({length: 20}, (_, i) => {
            const x = 352 + rnd(i) * 330, per = 15 + rnd(i + 5) * 12, q = ((f + rnd(i * 3) * per) % per) / per;
            const y0 = NIV + 255 + sube - 678 + 24 + (i % 2) * 6, l = 40 + rnd(i + 2) * 80, vive = 1 - 0.55 * k;
            return <path key={i} d={`M${n1(x)},${n1(y0 + q * q * 330)} v${n1(l * (0.4 + q))}`} stroke="#F2FBFF" strokeWidth={2.5 + rnd(i) * 3} strokeLinecap="round" opacity={vive * 0.85 * (1 - q * 0.6)} />;
          })}
        </g>
        {/* agua */}
        <defs><linearGradient id="nb-ag" x1="0" y1={NIV} x2="0" y2="1920" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#E9D5BE" /><stop offset="0.25" stopColor="#9FB6BE" /><stop offset="0.6" stopColor="#3F7484" /><stop offset="1" stopColor="#12384C" /></linearGradient></defs>
        <rect x={-200} y={NIV} width={1480} height={1000} fill="url(#nb-ag)" />
        <Reflejo p={p} nivel={NIV} f={f} op={0.62}><PaisajeLago p={p} />{torre}</Reflejo>
        <rect x={-200} y={NIV} width={1480} height={1000} fill="url(#nb-ag)" opacity={0.34} />
        {/* reguero de sol y ondas alrededor de la torre */}
        <g style={{mixBlendMode: 'screen'}}>
          {Array.from({length: 46}, (_, i) => {
            const q = rnd(i * 5), y = NIV + 8 + q * q * 700, w = (24 + rnd(i + 3) * 90) * (0.5 + q), a = Math.abs(Math.sin(f / 9 + i * 2.1));
            return <ellipse key={i} cx={n1(240 + (rnd(i + 11) - 0.5) * (120 + q * 300))} cy={n1(y)} rx={n1(w)} ry={n1(2 + q * 5)} fill="#FFE7B8" opacity={0.75 * a} />;
          })}
        </g>
        {Array.from({length: 5}, (_, i) => {
          const q = ((f / 46 + i / 5) % 1);
          return <ellipse key={i} cx={560} cy={NIV + 12} rx={n1(200 + q * 420)} ry={n1(14 + q * 74)} fill="none" stroke="#FFFFFF" strokeWidth={n1(7 * (1 - q) + 1)} opacity={0.7 * (1 - q)} />;
        })}
        <g filter="url(#nb-d4)" fill="#FFFFFF">{Array.from({length: 16}, (_, i) => (
          <circle key={i} cx={n1(360 + i * 25 + Math.sin(f / 5 + i) * 6)} cy={n1(NIV + 6 + Math.sin(i * 4) * 6)} r={n1(9 + 9 * Math.abs(Math.sin(f / 6 + i * 1.9)))} opacity={0.75 * (1 - k * 0.5)} />))}</g>
        <Bancos p={p} f={f + 90} y={1200} n={5} semilla={9} op={0.6} vel={1.8} />
        <Bancos p={p} f={f + 30} y={1780} n={5} semilla={5} op={0.35} vel={3} />
        <Motas f={f} n={36} color="#FFF4DA" r={5} op={0.6} />
      </g>
      <Acabado p={p} f={f} lx={0.22} ly={0.32} opLuz={0.75} vineta={0.42} />
    </svg>
  );
};

// ------------------------------------------------------------------ pez con lomo que ondula (contorno calculado a partir de la espina)
const Pez: React.FC<{p: string; id: string; x: number; y: number; esc: number; f: number; c?: string[]}> = ({p, id, x, y, esc, f, c = ['#6E5A2C', '#D59A3C', '#FBE3A4']}) => {
  const L = 420, an = (u: number) => 78 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.09)), 0.8) * (1 - 0.35 * u) + 6;
  const eje = (u: number) => Math.sin(u * 4.2 - f / 3.6) * 26 * u * u;
  const us = Array.from({length: 19}, (_, i) => i / 18);
  const P = (u: number, s: number) => `${n1(-u * L)},${n1(eje(u) + s * an(u))}`;
  const cx = -L, cy = eje(1), giro = Math.cos(4.2 - f / 3.6) * 24;
  const cuerpo = `M${us.map((u) => P(u, -1)).join(' L')} L${us.slice().reverse().map((u) => P(u, 0.86)).join(' L')} Z`;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${esc})`}>
      <defs>
        <linearGradient id={`${p}-${id}`} x1="0" y1="-80" x2="0" y2="80" gradientUnits="userSpaceOnUse">{c.map((q, i) => <stop key={i} offset={[0, 0.5, 1][i]} stopColor={q} />)}</linearGradient>
        <clipPath id={`${p}-${id}c`}><path d={cuerpo} /></clipPath>
      </defs>
      <g filter={`url(#${p}-vm)`}>
        <path d={`M${n1(cx + 24)},${n1(cy - 12)} q-50,-30 -104,${n1(-84 + giro)} q26,58 18,${n1(92 - giro * 0.3)} q10,44 -16,${n1(82 + giro)} q56,-26 102,-64 Z`} fill={c[1]} transform={`rotate(${n1(giro * 0.5)} ${cx} ${n1(cy)})`} />
        <path d={`M${P(0.24, -0.9)} q-40,-74 -118,-70 q-22,30 -46,66 Z`} fill={c[0]} />
        <path d={`M${P(0.62, 0.8)} q-26,48 -70,44 l22,-48 Z`} fill={c[1]} />
        <path d={cuerpo} fill={`url(#${p}-${id})`} />
      </g>
      <g clipPath={`url(#${p}-${id}c)`}>
        {Array.from({length: 66}, (_, i) => {
          const u = 0.26 + (Math.floor(i / 6) / 11) * 0.66, s = -0.72 + (i % 6) * 0.29 + (Math.floor(i / 6) % 2) * 0.14;
          return <path key={i} d={`M${n1(-u * L + 15)},${n1(eje(u) + s * an(u) - 11)} q-19,11 0,24`} fill="none" stroke="#5B3D14" strokeWidth={3} opacity={0.38} />;
        })}
        <path d={`M${us.map((u) => P(u, -0.86)).join(' L')}`} fill="none" stroke="#FFF3C6" strokeWidth={12} opacity={0.45} filter={`url(#${p}-d4)`} />
      </g>
      <path d={`M${P(0.2, -0.75)} q-26,${n1(an(0.2) * 0.75)} 0,${n1(an(0.2) * 1.45)}`} fill="none" stroke="#6B4716" strokeWidth={7} opacity={0.65} />
      <g transform={`translate(${n1(-0.23 * L)} ${n1(eje(0.23) + 26)}) rotate(${n1(24 + Math.sin(f / 4) * 20)})`}><path d="M0,-8 q-60,-2 -96,40 q46,14 92,-16 Z" fill={c[1]} stroke="#8A5E1E" strokeWidth={3} filter={`url(#${p}-vs)`} /></g>
      <circle cx={-0.088 * L} cy={n1(eje(0.09) - 12)} r={16} fill="#FFF7DC" /><circle cx={-0.083 * L} cy={n1(eje(0.09) - 12)} r={10} fill="#17121E" /><circle cx={-0.075 * L} cy={n1(eje(0.09) - 17)} r={3.6} fill="#fff" />
      <path d={`M4,${n1(eje(0) + 12)} q-22,12 -34,4`} fill="none" stroke="#6B3F12" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

const Alga: React.FC<{x: number; y: number; h: number; f: number; c: string; an?: number; i?: number}> = ({x, y, h, f, c, an = 20, i = 0}) => {
  const v = (u: number) => Math.sin(u * 3.4 + f / 17 + i) * 44 * u;
  const us = [0, 0.2, 0.4, 0.6, 0.8, 1];
  return <path d={`M${us.map((u) => `${n1(x + v(u) - an * (1 - u))},${n1(y - u * h)}`).join(' L')} L${us.slice().reverse().map((u) => `${n1(x + v(u) + an * (1 - u) + 2)},${n1(y - u * h)}`).join(' L')} Z`} fill={c} strokeLinejoin="round" stroke={c} strokeWidth={6} />;
};

// ------------------------------------------------------------------ 2 · bajo el agua
const PlanoVentana: React.FC<{f: number}> = ({f}) => {
  const p = 'ag', E = 3.05, X = 660, Y = 1130;
  const cam = 1.04 + f * 0.0014;
  const nado = mez(-140, 1080, lim(f / 60));
  const pasa = X + (4 - 36) * E; // canto izquierdo del hueco derecho: lo que queda detrás aún está dentro de la torre
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <FiltrosPintura p={p} az={235} clara={[0.80, 0.92, 0.78]} sombra={[0.05, 0.14, 0.28]} />
      <defs>
        <linearGradient id="ag-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A7F0DC" /><stop offset="0.3" stopColor="#3FB4B0" /><stop offset="0.7" stopColor="#0F6379" /><stop offset="1" stopColor="#052B42" /></linearGradient>
        <linearGradient id="ag-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7BE0CF" stopOpacity={0.35} /><stop offset="0.45" stopColor="#1E8596" stopOpacity={0.55} /><stop offset="1" stopColor="#042840" stopOpacity={0.88} /></linearGradient>
        <clipPath id="ag-pasa"><rect x={n1(pasa)} y={-200} width={1400} height={2300} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#ag-f)" />
      <g transform={`translate(540 760) scale(${cam.toFixed(4)}) translate(-540 -760)`}>
        <g filter="url(#ag-d10)" opacity={0.55}>
          {Array.from({length: 9}, (_, i) => <Pez key={i} p={p} id={`l${i}`} x={mez(-60, 420, rnd(i)) + f * 1.6} y={220 + rnd(i + 4) * 420} esc={0.22 + rnd(i + 2) * 0.12} f={f + i * 9} c={['#1C6F78', '#2F9293', '#5BBDB2']} />)}
        </g>
        <g transform={`translate(${X} ${Y}) scale(${E}) translate(0 320)`}><Torre p={p} pisos={2} agua={0.9} tonos={PIEDRA_AGUA} semilla={5} /></g>
        <rect x={X - 192 * E} y={-200} width={620 * E} height={2400} filter="url(#ag-causticas)" opacity={0.6} style={{mixBlendMode: 'screen'}} transform={`translate(${n1(Math.sin(f / 22) * 16)} ${n1(f * 0.9 - 60)})`} />
        {/* el pez: sombra sobre la piedra y luego el cuerpo, que sale por el hueco */}
        <g clipPath="url(#ag-pasa)">
          <g opacity={0.42} style={{mixBlendMode: 'multiply'}} filter="url(#ag-d10)" transform="translate(-34 70)"><Pez p={p} id="so" x={X - 40 + nado} y={755 + Math.sin(f / 12) * 12} esc={0.92 + f * 0.005} f={f} c={['#0A2E40', '#0A2E40', '#0A2E40']} /></g>
          <Pez p={p} id="pz" x={X - 40 + nado} y={700 + Math.sin(f / 12) * 12} esc={0.92 + f * 0.005} f={f} />
        </g>
      </g>
      <rect width={1080} height={1920} fill="url(#ag-t)" style={{mixBlendMode: 'multiply'}} opacity={0.66} />
      <Haces p={p} x={330} y={-120} f={f} op={0.85} dir={0.30} largo={1900} />
      {Array.from({length: 16}, (_, i) => {
        const per = 70 + rnd(i) * 50, q = ((f + rnd(i + 3) * per) % per) / per, r = 6 + rnd(i + 6) * 15;
        return <g key={i} transform={`translate(${n1(120 + (i % 4) * 26 + (i > 8 ? 660 : 0) + Math.sin(f / 6 + i) * 14)} ${n1(1720 - q * 1750)})`} opacity={0.85 * (1 - q * 0.4)}>
          <circle r={n1(r)} fill="#CFFFF4" opacity={0.18} /><circle r={n1(r)} fill="none" stroke="#E9FFFA" strokeWidth={2.6} opacity={0.75} /><circle cx={n1(-r * 0.35)} cy={n1(-r * 0.35)} r={n1(r * 0.24)} fill="#fff" /></g>;
      })}
      <Motas f={f} n={80} color="#EFFFF5" r={4.5} vy={-0.5} op={0.75} />
      {/* primer término desenfocado: da profundidad */}
      <g filter="url(#ag-d10)">
        {Array.from({length: 7}, (_, i) => <Alga key={i} x={-10 + i * 40} y={1990} h={560 + rnd(i) * 420} f={f} c={['#06303A', '#0B4045'][i % 2]} an={30} i={i} />)}
        {Array.from({length: 6}, (_, i) => <Alga key={`d${i}`} x={930 + i * 44} y={1990} h={360 + rnd(i + 9) * 380} f={f} c={['#06303A', '#0A3A44'][i % 2]} an={28} i={i + 4} />)}
      </g>
      <Acabado p={p} f={f} luz="#D8FFE6" lx={0.3} ly={0.05} opLuz={0.6} sombra="#02182B" vineta={0.62} />
    </svg>
  );
};

// ------------------------------------------------------------------ Chispa pintada
type Boca = {ap: number; an: number; son: number}; // apertura 0..1, anchura 0..1, sonrisa −1..1
const ChispaPintada: React.FC<{p: string; f: number; mira: [number, number]; boca: Boca; parpado: number; cejas: number; aplasta?: number}> = ({p, f, mira, boca, parpado, cejas, aplasta = 0}) => {
  const vib = Math.sin(f / 7) * 4;
  const w = 46 + boca.an * 44, h = boca.ap * 82, s = boca.son * 26;
  const labio = `M${-w},${112 - s} Q0,${n1(112 + s * 0.5 - h * 0.12)} ${w},${112 - s} Q${n1(w * 0.86)},${n1(118 + h)} 0,${n1(122 + h * 1.12)} Q${n1(-w * 0.86)},${n1(118 + h)} ${-w},${112 - s} Z`;
  return (
    <g transform={`scale(${n1(1 + aplasta * 0.5)} ${(1 - aplasta).toFixed(3)})`}>
      <defs>
        <radialGradient id={`${p}-cu`} cx={0.33} cy={0.27} r={0.86}><stop offset="0" stopColor="#B4F3FF" /><stop offset="0.28" stopColor="#53C9F2" /><stop offset="0.66" stopColor="#1F8ACB" /><stop offset="1" stopColor="#114C8F" /></radialGradient>
        <radialGradient id={`${p}-oj`} cx={0.42} cy={0.62} r={0.72}><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.62" stopColor="#F4F6FF" /><stop offset="1" stopColor="#A9B8DE" /></radialGradient>
        <radialGradient id={`${p}-ir`} cx={0.5} cy={0.72} r={0.62}><stop offset="0" stopColor="#59B7F2" /><stop offset="0.6" stopColor="#1E5FA8" /><stop offset="1" stopColor="#0E2A57" /></radialGradient>
        <radialGradient id={`${p}-bo`} cx={0.35} cy={0.3} r={0.8}><stop offset="0" stopColor="#FFF9D0" /><stop offset="0.5" stopColor="#FFD23E" /><stop offset="1" stopColor="#D98A12" /></radialGradient>
        <linearGradient id={`${p}-pa`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1F86C6" /><stop offset="1" stopColor="#6BD0F5" /></linearGradient>
        <clipPath id={`${p}-cc`}><ellipse rx={236} ry={232} /></clipPath>
        {[-1, 1].map((l) => <clipPath key={l} id={`${p}-o${l}`}><ellipse cx={l * 84} cy={-42} rx={74} ry={90} /></clipPath>)}
        <clipPath id={`${p}-bc`}><path d={labio} /></clipPath>
      </defs>
      {/* antena */}
      <circle cx={42 + vib * 2.2} cy={-362} r={78} fill="#FFE27A" opacity={0.38} filter={`url(#${p}-d24)`} />
      <path d={`M10,-222 Q${n1(-6 - vib)},-292 ${n1(42 + vib * 2.2)},-352`} stroke="#1A5F9E" strokeWidth={17} fill="none" strokeLinecap="round" />
      <path d={`M6,-226 Q${n1(-10 - vib)},-292 ${n1(38 + vib * 2.2)},-352`} stroke="#8EE2FF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
      <circle cx={n1(42 + vib * 2.2)} cy={-362} r={33} fill={`url(#${p}-bo)`} /><ellipse cx={n1(32 + vib * 2.2)} cy={-374} rx={9} ry={6} fill="#fff" opacity={0.9} />
      {/* cuerpo */}
      <g filter={`url(#${p}-fina)`}><ellipse rx={236} ry={232} fill={`url(#${p}-cu)`} /></g>
      <g clipPath={`url(#${p}-cc)`}>
        {Array.from({length: 46}, (_, i) => { const a = rnd(i) * 6.28, r = 60 + rnd(i + 4) * 170; return <circle key={i} cx={n1(Math.cos(a) * r)} cy={n1(Math.sin(a) * r)} r={n1(2 + rnd(i + 7) * 5)} fill={i % 2 ? '#DFFAFF' : '#0E4C8C'} opacity={0.20} />; })}
        <path d="M-60,250 A236,232 0 0 0 238,-60 L262,120 L120,260 Z" fill="#0B2F6B" opacity={0.42} filter={`url(#${p}-d24)`} />
        <path d="M40,226 A236,232 0 0 0 230,56" stroke="#7FF3E4" strokeWidth={20} fill="none" opacity={0.75} filter={`url(#${p}-d4)`} />
        <path d="M-214,-104 A236,232 0 0 1 -60,-226" stroke="#FFF6D8" strokeWidth={24} fill="none" opacity={0.85} filter={`url(#${p}-d4)`} />
        <ellipse cx={-118} cy={-150} rx={48} ry={24} fill="#fff" opacity={0.6} transform="rotate(-38 -118 -150)" filter={`url(#${p}-d4)`} />
      </g>
      {[-1, 1].map((l) => <ellipse key={l} cx={l * 158} cy={62} rx={42} ry={27} fill="#FF7FA0" opacity={0.62} filter={`url(#${p}-d10)`} />)}
      {/* ojos */}
      {[-1, 1].map((l) => {
        const ex = l * 84 + mira[0] * 30, ey = -42 + mira[1] * 34;
        return (
          <g key={l}>
            <ellipse cx={l * 84} cy={-36} rx={80} ry={95} fill="#0A2C63" opacity={0.38} filter={`url(#${p}-d4)`} />
            <ellipse cx={l * 84} cy={-42} rx={74} ry={90} fill={`url(#${p}-oj)`} />
            <g clipPath={`url(#${p}-o${l})`}>
              <circle cx={n1(ex)} cy={n1(ey)} r={45} fill={`url(#${p}-ir)`} />
              {Array.from({length: 14}, (_, i) => <path key={i} d={`M${n1(ex + Math.cos(i * 0.449) * 27)},${n1(ey + Math.sin(i * 0.449) * 27)} L${n1(ex + Math.cos(i * 0.449) * 42)},${n1(ey + Math.sin(i * 0.449) * 42)}`} stroke="#9ADBFF" strokeWidth={2.4} opacity={0.4} />)}
              <circle cx={n1(ex)} cy={n1(ey)} r={27} fill="#0B0A1A" />
              <circle cx={n1(ex - 14)} cy={n1(ey - 18)} r={12} fill="#fff" /><circle cx={n1(ex + 15)} cy={n1(ey + 17)} r={6} fill="#D9F3FF" opacity={0.9} />
              <ellipse cx={l * 84} cy={-128} rx={86} ry={36} fill="#2B3F78" opacity={0.42} filter={`url(#${p}-d10)`} />
{parpado > 0.8
                ? <g><ellipse cx={l * 84} cy={-42} rx={76} ry={92} fill={`url(#${p}-pa)`} /><path d={`M${l * 84 - 62},-4 Q${l * 84},34 ${l * 84 + 62},-4`} stroke="#0C2F66" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
                : parpado > 0.04 && <path d={`M${l * 84 - 90},-150 h180 V${n1(mez(-134, 20, parpado))} Q${l * 84},${n1(mez(-160, 40, parpado))} ${l * 84 - 90},${n1(mez(-134, 20, parpado))} Z`} fill={`url(#${p}-pa)`} stroke="#0C2F66" strokeWidth={11} />}
            </g>
            <path d={`M${l * 84 - 58},${n1(-158 - (l > 0 ? cejas : cejas * 0.4) * 24 - (l < 0 ? -8 : 0))} Q${l * 84},${n1(-196 - cejas * 26)} ${l * 84 + 58},${n1(-158 - (l < 0 ? cejas : cejas * 0.4) * 24)}`} stroke="#0C2F66" strokeWidth={18} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      {/* boca */}
      {boca.ap > 0.06 ? (
        <g><path d={labio} fill="#4A0D22" /><g clipPath={`url(#${p}-bc)`}>
          <ellipse cx={0} cy={n1(124 + h * 1.05)} rx={w * 0.74} ry={n1(h * 0.55)} fill="#F2637E" /><ellipse cx={-10} cy={n1(118 + h * 0.86)} rx={w * 0.3} ry={n1(h * 0.14)} fill="#FFB3BF" opacity={0.7} />
          <rect x={-w * 0.8} y={90 - s} width={w * 1.6} height={n1(24 + h * 0.18 + s)} rx={12} fill="#FFFDF4" /></g>
          <path d={labio} fill="none" stroke="#0E3A76" strokeWidth={7} strokeLinejoin="round" opacity={0.8} /></g>
      ) : <path d={`M${-w},${112 - s} Q0,${n1(112 + s * 1.4)} ${w},${112 - s}`} stroke="#0E3A76" strokeWidth={13} fill="none" strokeLinecap="round" />}
    </g>
  );
};

/** guante agarrado a un borde, con cuatro dedos por delante */
const Guante: React.FC<{p: string; x: number; y: number; giro?: number; esp?: number}> = ({p, x, y, giro = 0, esp = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${esp} 1)`} filter={`url(#${p}-vs)`}>
    <ellipse cx={0} cy={-22} rx={56} ry={38} fill="#FFFFFF" />
    {[-39, -13, 13, 38].map((dx, i) => <rect key={i} x={dx - 14} y={-26 + Math.abs(dx) * 0.10} width={28} height={74 - Math.abs(i - 1.4) * 9} rx={14} fill="#FFFFFF" stroke="#C9D3EA" strokeWidth={2.5} />)}
    <rect x={-44} y={-62} width={88} height={24} rx={12} fill="#EAF0FF" />
  </g>
);

// ------------------------------------------------------------------ 3 · Chispa en la barca
const VOZ3 = [0.1, 0.7, 0.3, 0.9, 0.5, 0.2, 0.8, 0.35, 0.95, 0.4, 0.15, 0.7, 0.9, 0.5, 0.1];
const PlanoBarca: React.FC<{f: number}> = ({f}) => {
  const p = 'ba', NIV = 1010;
  const bal = Math.sin(f / 15) * 9, gir = Math.sin(f / 19 + 1) * 1.5;
  const f2 = Math.floor(f / 2) * 2; // la mascota, a 15 poses por segundo (dibujos animados «a doses»)
  const habla = f2 > 6 && f2 < 36 ? VOZ3[Math.floor(f2 / 2.3) % VOZ3.length] : 0;
  const mira: [number, number] = f2 < 12 ? [0.95, -0.75] : [mez(0.95, 0.05, tramo(f2, 12, 17)), mez(-0.75, 0.05, tramo(f2, 12, 17))];
  const guino = f2 >= 12 && f2 <= 15 ? 0.9 : f2 >= 44 && f2 <= 46 ? 1 : 0;
  const cam = 1 + f * 0.0016;
  const fondo = (
    <g><PaisajeLago p={p} /><g transform={`translate(842 ${NIV + 110}) scale(0.62)`}><Torre p={p} pisos={2} agua={0.5} /></g></g>
  );
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <FiltrosPintura p={p} az={215} />
      <defs>
        <linearGradient id="ba-ag" x1="0" y1={NIV} x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#F3DCBC" /><stop offset="0.3" stopColor="#7FB4BB" /><stop offset="1" stopColor="#1B5468" /></linearGradient>
        <linearGradient id="ba-mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" /><stop offset="0.7" stopColor="#fff" /></linearGradient>
        <linearGradient id="ba-ma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D98B4A" /><stop offset="0.5" stopColor="#A85B30" /><stop offset="1" stopColor="#5E2C24" /></linearGradient>
      </defs>
      <g transform={`translate(540 900) scale(${cam.toFixed(4)}) translate(-540 -900)`}>
        <g filter="url(#ba-d4)">
          <Cielo p={p} c={['#6FA8D2', '#A9C9D8', '#F9DFBC', '#FFE8C6']} sol={[170, 520]} />
          <clipPath id="ba-sup"><rect x={-200} y={-200} width={1480} height={NIV + 200} /></clipPath>
          <g clipPath="url(#ba-sup)">{fondo}</g>
          <rect x={-200} y={NIV} width={1480} height={1100} fill="url(#ba-ag)" />
          <Reflejo p={p} nivel={NIV} f={f} op={0.55}>{fondo}</Reflejo>
        </g>
        <Bancos p={p} f={f + 60} y={985} semilla={4} op={0.6} />
        {/* luces desenfocadas del sol en el agua */}
        <g style={{mixBlendMode: 'screen'}} filter="url(#ba-d4)">
          {Array.from({length: 44}, (_, i) => { const q = rnd(i * 3 + 2); return <circle key={i} cx={n1(190 + (rnd(i + 5) - 0.42) * (260 + q * 900))} cy={n1(NIV + 20 + q * 560)} r={n1(5 + q * 20)} fill="#FFE9BE" opacity={0.75 * Math.pow(Math.abs(Math.sin(f / 11 + i * 1.7)), 2)} />; })}
        </g>
        <g transform={`translate(540 ${n1(1180 + bal)}) rotate(${n1(gir)})`}>
          {/* banda del fondo de la barca */}
          <path d="M-640,196 Q0,128 700,150 L720,330 L-660,360 Z" fill="#6B3326" filter="url(#ba-brocha)" />
          <path d="M-640,196 Q0,128 700,150" stroke="#E9A868" strokeWidth={20} fill="none" filter="url(#ba-vs)" />
          <ellipse cx={30} cy={250} rx={260} ry={60} fill="#1C0E1C" opacity={0.5} filter="url(#ba-d24)" />
          <g transform={`translate(-20 ${n1(-6 - 26 * Math.sin(Math.PI * lim((f2 - 10) / 10)))}) rotate(${n1(Math.sin(f2 / 9) * 2.4 - 4 * tramo(f2, 12, 18))})`}>
            <Miembro a={[-196, 96]} b={[-322, 250]} codo={26} g0={26} g1={21} fill="#2A97D6" />
            <Miembro a={[196, 96]} b={[312, 236]} codo={-26} g0={26} g1={21} fill="#1B6FB4" />
            <ChispaPintada p={p} f={f2} mira={mira} parpado={guino} cejas={0.4 + 0.6 * tramo(f2, 12, 17)} aplasta={0.05 * Math.sin(Math.PI * lim((f2 - 7) / 6)) - 0.035 * Math.sin(Math.PI * lim((f2 - 13) / 7))}
              boca={{ap: habla, an: 0.35 + habla * 0.4, son: habla ? 0.25 : 0.35}} />
            <mask id="ba-mc"><rect x={-240} y={20} width={480} height={220} fill="url(#ba-mg)" /></mask>
            <g mask="url(#ba-mc)" style={{mixBlendMode: 'screen'}} opacity={0.42}><g clipPath={`url(#${p}-cc)`}><rect x={-240} y={-20} width={480} height={330} filter="url(#ba-causticas)" transform={`translate(0 ${n1(-f * 0.5)})`} /></g></g>
          </g>
          {/* borde de delante */}
          <path d="M-760,320 Q-60,226 760,262 L780,900 L-780,900 Z" fill="url(#ba-ma)" filter="url(#ba-brocha)" />
          <path d="M-760,344 Q-60,250 760,286 V372 Q-40,336 -760,430 Z" fill="#2FA79B" filter="url(#ba-brocha)" />
          <path d="M-760,398 Q-40,304 760,340 V356 Q-40,320 -760,414 Z" fill="#F7EBD2" opacity={0.9} filter="url(#ba-fina)" />
          {[0, 1, 2].map((i) => <path key={i} d={`M-760,${430 + i * 120} Q-40,${336 + i * 122} 760,${372 + i * 122}`} stroke="#3E1A1C" strokeWidth={9} fill="none" opacity={0.6} />)}
          {[0, 1, 2].map((i) => <path key={`l${i}`} d={`M-760,${440 + i * 120} Q-40,${346 + i * 122} 760,${382 + i * 122}`} stroke="#FFC98A" strokeWidth={5} fill="none" opacity={0.4} />)}
          <path d="M-760,318 Q-60,224 760,260" stroke="#F0B373" strokeWidth={42} fill="none" filter="url(#ba-vm)" />
          <path d="M-760,346 Q-60,252 760,288" stroke="#2C1220" strokeWidth={20} fill="none" opacity={0.45} filter="url(#ba-d10)" />
          <Guante p={p} x={-336} y={264} giro={-7} /><Guante p={p} x={296} y={248} giro={3} esp={-1} />
        </g>
        <Motas f={f} n={34} color="#FFF1CF" r={6} op={0.6} />
      </g>
      <Acabado p={p} f={f} lx={0.16} ly={0.28} opLuz={0.8} vineta={0.45} />
    </svg>
  );
};

// ------------------------------------------------------------------ vecinos
const Cara: React.FC<{p: string; piel: string; f: number; alegre?: number; ojos?: string}> = ({p, piel, f, alegre = 1, ojos = '#3A2418'}) => {
  const cierra = f % 74 < 5;
  return (
    <g>
      <path d="M-50,-8 Q-52,-64 2,-66 Q56,-64 55,-10 Q54,22 38,42 Q22,60 2,60 Q-22,60 -38,40 Q-50,22 -50,-8 Z" fill={piel} filter={`url(#${p}-vm)`} />
      {[-34, 38].map((x) => <ellipse key={x} cx={x} cy={18} rx={14} ry={9} fill="#F0705A" opacity={0.5} filter={`url(#${p}-d4)`} />)}
      {[-16, 30].map((x, i) => (cierra
        ? <path key={x} d={`M${x - 10},-6 q10,9 20,0`} stroke={ojos} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        : <g key={x}><ellipse cx={x} cy={-7} rx={10} ry={12.5} fill="#FFFDF6" /><ellipse cx={x + 3} cy={-6} rx={6.6} ry={8.6} fill={ojos} /><circle cx={x + 0.5} cy={-10} r={2.4} fill="#fff" />
          <path d={`M${x - 11},-14 q11,-9 22,-1`} stroke="#4A2C1E" strokeWidth={4} fill="none" strokeLinecap="round" /><path d={`M${x - 11},${-31 + i * -1} q11,-8 23,0`} stroke="#5A3524" strokeWidth={5} fill="none" strokeLinecap="round" /></g>))}
      <path d="M12,-4 q14,17 3,22 q-8,3 -13,-1" stroke="#A85A3A" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.75} />
      <path d={`M-10,${30 - alegre * 3} Q8,${30 + alegre * 17} 30,${28 - alegre * 4}`} stroke="#7A2F28" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

const Mujer: React.FC<{p: string; x: number; y: number; esc: number; f: number}> = ({p, x, y, esc, f}) => {
  const a = Math.sin(f / 5), b = Math.abs(Math.cos(f / 5)) * 7;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${esc})`}>
      <ellipse cx={46} cy={4} rx={150} ry={17} fill="#2C2A55" opacity={0.42} filter={`url(#${p}-d10)`} />
      {[1, -1].map((l) => <g key={l} filter={`url(#${p}-vs)`}><Miembro a={[l * 14, -90]} b={[l * a * 48, -16 - Math.max(0, l * Math.cos(f / 5)) * 16]} g0={15} g1={11} fill="#5B4038" /><ellipse cx={l * a * 48 + 13} cy={-9 - Math.max(0, l * Math.cos(f / 5)) * 16} rx={30} ry={12} fill="#3B2430" /></g>)}
      <g transform={`translate(0 ${n1(-b)})`}>
        <g filter={`url(#${p}-vm)`}><Miembro a={[-40, -300]} b={[-86 - a * 34, -196]} codo={-14} g0={20} g1={13} fill="#C9D8E6" /><circle cx={-88 - a * 34} cy={-186} r={15} fill="#E8B08A" /></g>
        <path d={`M-48,-232 Q-70,-130 ${n1(-104 - a * 12)},-46 Q${n1(-8 + a * 8)},-26 ${n1(108 - a * 10)},-48 Q74,-140 50,-232 Z`} fill="#9B3346" filter={`url(#${p}-vg)`} />
        {[-52, -18, 24, 62].map((q, i) => <path key={q} d={`M${n1(q * 0.5)},-214 Q${n1(q * 0.8)},-130 ${n1(q * 1.15 - a * 10)},-${50 - (i % 2) * 4}`} stroke="#5E1B33" strokeWidth={7} fill="none" opacity={0.45} strokeLinecap="round" />)}
        <path d={`M-4,-236 Q-16,-150 ${n1(-14 - a * 8)},-78 Q${n1(36 - a * 6)},-62 ${n1(82 - a * 8)},-84 Q62,-160 48,-236 Z`} fill="#F6EBD6" filter={`url(#${p}-vm)`} />
        <path d="M-56,-226 Q-66,-296 -44,-330 Q0,-350 44,-330 Q66,-296 56,-226 Q0,-212 -56,-226 Z" fill="#D9E6F1" filter={`url(#${p}-vm)`} />
        <path d="M-48,-330 Q-6,-262 40,-250 L52,-318 Q30,-344 0,-346 Q-30,-346 -48,-330 Z" fill="#E0A93E" filter={`url(#${p}-vs)`} />
        {/* cesto con pan y verduras */}
        <g transform="translate(74 -238)"><g filter={`url(#${p}-vs)`}><ellipse cx={-22} cy={-24} rx={34} ry={17} fill="#D98F45" transform="rotate(-16 -22 -24)" /><circle cx={24} cy={-26} r={19} fill="#D8452F" /><circle cx={44} cy={-18} r={15} fill="#E8623A" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${2 + i * 5},-18 q${-10 + i * 8},-34 ${-14 + i * 11},-46`} stroke="#5C9A45" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>
          <path d="M-62,-18 H66 Q60,42 34,48 H-30 Q-56,42 -62,-18 Z" fill="#C98B4B" filter={`url(#${p}-vm)`} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 4},${-2 + i * 16} H${64 - i * 4}`} stroke="#7A4A24" strokeWidth={5} strokeDasharray="13 7" opacity={0.65} />)}<rect x={-66} y={-25} width={136} height={14} rx={7} fill="#E3AC6A" /></g>
        <g filter={`url(#${p}-vm)`}><Miembro a={[42, -300]} b={[104, -214]} codo={26} g0={21} g1={14} fill="#D9E6F1" /><ellipse cx={108} cy={-206} rx={17} ry={14} fill="#E8B08A" /></g>
        {/* cabeza y pañuelo */}
        <g transform={`translate(4 -398) rotate(${n1(a * 2.2)})`}>
          <rect x={-16} y={36} width={34} height={36} rx={14} fill="#D99C76" />
          <path d={`M-40,20 Q-92,${n1(56 + a * 10)} -78,${n1(92 + a * 14)} Q-42,84 -18,58 Z`} fill="#B23A48" filter={`url(#${p}-vs)`} />
          <Cara p={p} piel="#EDB68F" f={f + 20} />
          <path d="M-58,18 Q-72,-84 4,-88 Q74,-84 62,2 Q56,-34 34,-46 Q-10,-58 -34,-22 Q-44,-4 -46,34 Z" fill="#CF4756" filter={`url(#${p}-vm)`} />
          <path d="M-38,-18 Q-14,-56 34,-46 Q10,-40 -10,-28 Q-26,-18 -38,-2 Z" fill="#4A2A20" />
          {[[-30, -52], [2, -72], [34, -58], [-52, -18], [50, -34]].map(([q, w], i) => <circle key={i} cx={q} cy={w} r={5} fill="#FFE9D2" opacity={0.9} />)}
        </g>
      </g>
    </g>
  );
};

const Nino: React.FC<{p: string; x: number; y: number; esc: number; f: number}> = ({p, x, y, esc, f}) => {
  const t = f / 3, a = Math.sin(t), b = Math.abs(Math.cos(t)) * 20;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${esc})`}>
      <ellipse cx={34} cy={3} rx={96} ry={12} fill="#2C2A55" opacity={0.42} filter={`url(#${p}-d10)`} />
      <g transform={`translate(0 ${n1(-b)})`}>
        <g filter={`url(#${p}-vs)`}><Miembro a={[-24, -196]} b={[-24 - a * 66, -156 - Math.abs(a) * 26]} codo={18} g0={15} g1={11} fill="#3E7C8E" /><circle cx={-24 - a * 70} cy={-160 - Math.abs(a) * 26} r={13} fill="#F0BC94" /></g>
        {[-1, 1].map((l) => {
          const px = l * a * 70 + 4, py = -8 - Math.max(0, -l * Math.cos(t)) * 46 + b;
          return <g key={l} filter={`url(#${p}-vs)`}><Miembro a={[l * 8, -112]} b={[px, py - 8]} codo={l * a > 0 ? -16 : -34} g0={20} g1={11} fill={l > 0 ? '#F0BC94' : '#DBA37D'} /><Miembro a={[l * 8, -114]} b={[l * a * 30 + 6, -70]} g0={26} g1={24} fill={l > 0 ? '#6B4A34' : '#573A2B'} /><ellipse cx={px + 11} cy={py - 2} rx={25} ry={11} fill="#4A2A26" /></g>;
        })}
        <path d="M-38,-112 Q-46,-190 -26,-214 Q8,-226 34,-212 Q46,-180 38,-110 Q0,-98 -38,-112 Z" fill="#4B95A8" filter={`url(#${p}-vm)`} />
        <path d="M-22,-214 L-14,-112 M22,-214 L18,-110" stroke="#6B4A34" strokeWidth={9} />
        <g filter={`url(#${p}-vs)`}><Miembro a={[26, -196]} b={[34 + a * 62, -152 - Math.abs(a) * 34]} codo={-20} g0={15} g1={11} fill="#59A6B8" /><circle cx={34 + a * 66} cy={-156 - Math.abs(a) * 34} r={13} fill="#F0BC94" /></g>
        <g transform={`translate(6 -272) rotate(${n1(-a * 4)})`}>
          <Cara p={p} piel="#F4C39C" f={f} alegre={1.5} />
          <path d="M-50,8 Q-60,-34 -40,-50 L-30,-30 Q-42,-10 -40,16 Z" fill="#6E4024" />
          <path d="M-56,-26 Q-58,-84 6,-86 Q62,-82 60,-30 Q8,-52 -56,-26 Z" fill="#8A7A5E" filter={`url(#${p}-vm)`} /><path d="M10,-40 Q66,-44 92,-20 Q60,-16 20,-26 Z" fill="#73644B" filter={`url(#${p}-vs)`} />
        </g>
      </g>
    </g>
  );
};

const Gallina: React.FC<{p: string; x: number; y: number; f: number; i: number; c?: string}> = ({p, x, y, f, i, c = '#F7EAD2'}) => {
  const pica = Math.max(0, Math.sin(f / 9 + i * 2)) ** 3;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${i % 2 ? -1 : 1} 1)`}>
      <ellipse cx={6} cy={2} rx={46} ry={7} fill="#2C2A55" opacity={0.35} filter={`url(#${p}-d4)`} />
      <path d="M-6,-22 v22 M10,-22 v22" stroke="#D98A2B" strokeWidth={5} strokeLinecap="round" />
      <g filter={`url(#${p}-vs)`}><path d="M-46,-66 Q-60,-92 -40,-90 Q-28,-62 2,-62 Q40,-60 36,-34 Q24,-14 -8,-16 Q-40,-22 -46,-66 Z" fill={c} />
        <g transform={`rotate(${n1(pica * 62)} 24 -48)`}><path d="M14,-50 Q18,-92 38,-94 Q56,-88 46,-66 Q42,-46 30,-36 Z" fill={c} /><path d="M30,-94 q4,-14 10,-4 q6,-12 10,2 q8,-4 4,8 Z" fill="#D93B34" /><path d="M52,-80 l18,6 l-18,6 Z" fill="#E8A02E" /><circle cx={44} cy={-80} r={3.4} fill="#1C1420" /></g></g>
    </g>
  );
};

const Casa: React.FC<{p: string; x: number; y: number; w: number; h: number; semilla: number; pared?: string[]; f: number; humo?: boolean}> = ({p, x, y, w, h, semilla, pared, f, humo}) => {
  const lat = w * 0.42, al = w * 0.30;
  const tono = pared ?? ['#E2CBA4', '#D6BC94', '#EBD9B6', '#CDB189'];
  return (
    <g transform={`translate(${x} ${y})`}>
      <g filter={`url(#${p}-brocha)`}>
        <g transform={`translate(${w} 0) skewY(-5)`}><Sillares x={0} y={-h} w={lat} h={h} tonos={PIEDRA_SOMBRA} junta="#5D5268" alto={26} semilla={semilla + 3} /></g>
        <Sillares x={0} y={-h} w={w} h={h} tonos={tono} junta="#A08A6C" alto={26} semilla={semilla} />
        <path d={`M0,${-h + 1} L${w / 2},${-h - al} L${w},${-h + 1} Z`} fill={tono[0]} />
        {/* tejas */}
        <path d={`M${w / 2 - 10},${-h - al - 14} L${w / 2 + lat + 8},${-h - al - 14 - lat * 0.09} L${w + lat + 18},${-h - lat * 0.09 + 14} L${w + 14},${-h + 16} Z`} fill="#B4553A" />
        {Array.from({length: 9}, (_, i) => { const k = i / 9; return <path key={i} d={`M${n1(w / 2 - 4 + k * (lat + 6))},${n1(-h - al - 12 - k * lat * 0.09)} L${n1(w + 16 + k * (lat + 2))},${n1(-h + 14 - k * lat * 0.09)}`} stroke={i % 2 ? '#7E3328' : '#E58A5C'} strokeWidth={5} opacity={0.65} />; })}
        <path d={`M-16,${-h + 16} L${w / 2 - 4},${-h - al - 16} L${w + 14},${-h + 16}`} stroke="#8E3E2E" strokeWidth={17} fill="none" strokeLinejoin="round" /><path d={`M-16,${-h + 10} L${w / 2 - 4},${-h - al - 22}`} stroke="#F0A06E" strokeWidth={6} fill="none" />
        <path d={`M0,${-h + 24} L${w / 2 - 4},${-h - al + 6} L${w},${-h + 24} V${-h + 44} L${w / 2 - 4},${-h - al + 26} L0,${-h + 44} Z`} fill="#33264A" opacity={0.28} />
        {/* huecos */}
        <path d={arco(w * 0.30, 0, w * 0.10, h * 0.30)} fill="#6A3E2C" /><path d={`M${w * 0.30},0 V${-h * 0.40}`} stroke="#3C2020" strokeWidth={4} />
        {[[0.70, 0.36], [0.70, 0.78], [0.30, 0.80]].map(([u, v], i) => (
          <g key={i} transform={`translate(${n1(w * u)} ${n1(-h * v)})`}><rect x={-w * 0.07} y={-w * 0.09} width={w * 0.14} height={w * 0.20} rx={4} fill="#2B2440" /><rect x={-w * 0.13} y={-w * 0.09} width={w * 0.06} height={w * 0.20} rx={2} fill="#4E8A78" /><rect x={w * 0.07} y={-w * 0.09} width={w * 0.06} height={w * 0.20} rx={2} fill="#3F7468" />
            <rect x={-w * 0.12} y={w * 0.11} width={w * 0.24} height={7} rx={3} fill="#F3E4C4" />{[-1, 0, 1].map((q) => <circle key={q} cx={q * w * 0.05} cy={w * 0.10} r={w * 0.026} fill={['#E8475A', '#FF8A5C', '#E8475A'][q + 1]} />)}</g>
        ))}
        <rect x={w * 0.82} y={-h - al * 0.72 - 40} width={34} height={64} rx={4} fill="#C9A987" /><rect x={w * 0.82 - 5} y={-h - al * 0.72 - 48} width={44} height={13} rx={4} fill="#E6CDA8" />
      </g>
      {humo && <g filter={`url(#${p}-d10)`}>{Array.from({length: 8}, (_, i) => { const q = ((f / 90 + i / 8) % 1); return <circle key={i} cx={n1(w * 0.82 + 17 + q * 120 + Math.sin(q * 9 + i) * 16)} cy={n1(-h - al * 0.72 - 60 - q * 260)} r={n1(12 + q * 46)} fill="#FFF6E8" opacity={0.6 * (1 - q)} />; })}</g>}
    </g>
  );
};

const Arbol: React.FC<{p: string; x: number; y: number; esc: number; c: [string, string]; semilla: number; f?: number}> = ({p, x, y, esc, c, semilla, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${esc})`}>
    <ellipse cx={40} cy={4} rx={120} ry={14} fill="#26305A" opacity={0.35} filter={`url(#${p}-d10)`} />
    <path d="M-12,4 Q-8,-90 -26,-160 L26,-160 Q8,-90 16,4 Z" fill="#6B4632" filter={`url(#${p}-vs)`} />
    <g filter={`url(#${p}-vg)`} transform={`rotate(${n1(Math.sin(f / 28 + semilla) * 1.2)})`}>
      {Array.from({length: 13}, (_, i) => { const a = rnd(semilla + i) * 6.28, r = rnd(semilla * 3 + i) * 84; return <circle key={i} cx={n1(Math.cos(a) * r * 1.15)} cy={n1(-236 + Math.sin(a) * r)} r={n1(46 + rnd(i + semilla) * 30)} fill={c[i % 2]} />; })}
    </g>
  </g>
);

const Cumulo: React.FC<{p: string; x: number; y: number; esc: number; semilla: number}> = ({p, x, y, esc, semilla}) => (
  <g transform={`translate(${n1(x)} ${y}) scale(${esc})`} filter={`url(#${p}-vg)`} opacity={0.96}>
    {Array.from({length: 11}, (_, i) => { const u = i / 10 - 0.5; return <circle key={i} cx={n1(u * 420)} cy={n1(-70 * Math.cos(u * 3) - rnd(semilla + i) * 46)} r={n1(44 + 46 * Math.cos(u * 2.6) * (0.6 + rnd(semilla * 5 + i) * 0.7))} fill="#FFFFFF" />; })}
    <rect x={-240} y={-54} width={480} height={56} rx={28} fill="#FFFFFF" />
  </g>
);

// ------------------------------------------------------------------ 4 · el pueblo antes del pantano
const PlanoPueblo: React.FC<{f: number}> = ({f}) => {
  const p = 'pu', k = suave(f / 120);
  const pan = mez(40, -40, k); // la cámara se desliza: cada capa a su velocidad
  const capa = (v: number, dy = 0) => `translate(${n1(pan * v)} ${n1(dy * (1 - k))})`;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <FiltrosPintura p={p} az={222} clara={[0.90, 0.82, 0.60]} sombra={[0.17, 0.17, 0.32]} />
      <defs>
        <linearGradient id="pu-pr" x1="0" y1="1000" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#B9CC6B" /><stop offset="0.35" stopColor="#84AE4E" /><stop offset="1" stopColor="#2F6A3E" /></linearGradient>
        <linearGradient id="pu-ca" x1="0" y1="1100" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#F5DDAE" /><stop offset="1" stopColor="#C08E5C" /></linearGradient>
      </defs>
      <Cielo p={p} c={['#4FA3DE', '#86C6EA', '#D9E9DC', '#FFEBC2']} sol={[130, 330]} r={760} />
      <g transform={capa(0.25)}><Cumulo p={p} x={300 + f * 0.25} y={250} esc={1.0} semilla={3} /><Cumulo p={p} x={900 + f * 0.2} y={420} esc={0.72} semilla={8} /></g>
      <g transform={capa(0.45, 14)}>
        <Risco p={p} id="r1" y={700} h={240} semilla={5} c={['#D9B79A', '#B9B8AE']} bosque={['#9DBB96', '#8DB088']} base={960} estratos={0.7} />
        <Bancos p={p} f={f} y={900} n={4} op={0.55} semilla={3} />
      </g>
      <g transform={capa(0.75, 26)}>
        <path d="M-140,1000 Q200,880 560,940 T1240,900 V1400 H-140 Z" fill="#9CC065" filter="url(#pu-brocha)" />
        {/* huertos en bancales */}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-60 + i * 34},${1066 - i * 5} Q${70 + i * 32},${1000 - i * 4} ${250 + i * 26},${978 - i * 3}`} stroke={i % 2 ? '#6E9A44' : '#C9D878'} strokeWidth={11} fill="none" opacity={0.75} strokeLinecap="round" />)}
        {Array.from({length: 12}, (_, i) => <Arbol key={i} p={p} x={30 + i * 98} y={1010 - rnd(i) * 40} esc={0.28 + rnd(i + 3) * 0.14} c={['#5F9A4B', '#79AE55']} semilla={i + 2} />)}
      </g>
      <g transform={capa(1, 40)}>
        {/* iglesia: nave a dos aguas y campanario */}
        <g transform="translate(640 1168)">
          <g filter="url(#pu-brocha)">
            <Sillares x={-250} y={-214} w={300} h={220} tonos={PIEDRA} alto={26} semilla={12} />
            <path d="M-276,-204 L-196,-310 L70,-310 L70,-204 Z" fill="#B4553A" />
            {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-190 + i * 20},-310 L${-270 + i * 26},-204`} stroke={i % 2 ? '#7E3328' : '#E58A5C'} strokeWidth={6} opacity={0.6} />)}
            <rect x={-250} y={-204} width={300} height={16} fill="#2A2040" opacity={0.35} />
            {[-190, -110, -30].map((q) => <g key={q}><path d={arco(q, -70, 15, 62)} fill="#251C33" /><path d={`M${q - 22},-132 A22,22 0 0 1 ${q + 22},-132`} fill="none" stroke="#EFE1C2" strokeWidth={11} strokeDasharray="10 2" /></g>)}
          </g>
          <g transform="translate(128 0) scale(0.60)"><Torre p={p} pisos={3} semilla={7} /></g>
        </g>
        <Casa p={p} x={40} y={1190} w={220} h={250} semilla={3} f={f} humo />
        <Casa p={p} x={290} y={1172} w={150} h={170} semilla={9} f={f + 40} pared={['#F0E2C8', '#E6D4B4', '#F6EBD6']} />
        <Casa p={p} x={925} y={1206} w={210} h={230} semilla={14} f={f + 20} humo />
        <Arbol p={p} x={505} y={1190} esc={0.62} c={['#4F8F45', '#6EAA4E']} semilla={21} f={f} />
      </g>
      <g transform={capa(1.5, 60)}>
        <path d="M-200,1190 Q300,1130 640,1172 T1300,1160 V2000 H-200 Z" fill="url(#pu-pr)" filter="url(#pu-brocha)" />
        <path d="M610,1168 Q560,1230 610,1320 Q640,1470 330,1960 L1000,1960 Q860,1500 722,1320 Q668,1235 676,1168 Z" fill="url(#pu-ca)" filter="url(#pu-brocha)" />
        {Array.from({length: 90}, (_, i) => {
          const q = rnd(i * 3), y = 1220 + q * 640, x = rnd(i + 17) * 1180 - 50, cam = 560 + (y - 1300) * 0.18;
          if (Math.abs(x - cam) < 110 + (y - 1200) * 0.34) return null;
          const h = 14 + q * 40, v = Math.sin(f / 14 + i) * 4;
          return <g key={i}><path d={`M${n1(x - 7)},${n1(y)} Q${n1(x - 8)},${n1(y - h * 0.5)} ${n1(x - 14 + v)},${n1(y - h)} M${n1(x)},${n1(y)} Q${n1(x)},${n1(y - h * 0.6)} ${n1(x + 2 + v)},${n1(y - h * 1.2)} M${n1(x + 7)},${n1(y)} Q${n1(x + 9)},${n1(y - h * 0.5)} ${n1(x + 16 + v)},${n1(y - h * 0.9)}`} stroke={i % 3 ? '#4C8A40' : '#D3E07E'} strokeWidth={n1(3 + q * 3)} fill="none" strokeLinecap="round" opacity={0.8} />
            {i % 4 === 0 && <circle cx={n1(x + v)} cy={n1(y - h * 1.2)} r={n1(5 + q * 7)} fill={['#FFF3D6', '#F5C542', '#EE6A5B'][i % 3]} />}</g>;
        })}
        <Gallina p={p} x={820} y={1420} f={f} i={0} /><Gallina p={p} x={930} y={1470} f={f + 14} i={1} c="#C9743E" /><Gallina p={p} x={170} y={1400} f={f + 30} i={2} c="#E8D2AE" />
        <Nino p={p} x={560 + f * 2.5} y={1540} esc={1.02} f={f} />
        <Mujer p={p} x={290 + f * 0.75} y={1610} esc={1.18} f={f} />
      </g>
      {/* vencejos y primer término desenfocado */}
      {Array.from({length: 7}, (_, i) => { const x = ((rnd(i) * 1200 + f * (5 + rnd(i + 2) * 4)) % 1300) - 100, y = 470 + rnd(i + 5) * 240 + Math.sin(f / 9 + i) * 26, a = Math.sin(f / 2.2 + i * 2) * 12; return <path key={i} d={`M${n1(x - 26)},${n1(y - a)} Q${n1(x - 8)},${n1(y - 7)} ${n1(x)},${n1(y)} Q${n1(x + 8)},${n1(y - 7)} ${n1(x + 26)},${n1(y - a)}`} stroke="#2E2A48" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      <g transform={capa(3.2, 110)} filter="url(#pu-d10)">
        {Array.from({length: 13}, (_, i) => <Alga key={i} x={-110 + i * 34 + (i > 6 ? 760 : 0)} y={1990} h={250 + rnd(i) * 230} f={f} c={['#1F5233', '#2C6B3A'][i % 2]} an={17} i={i} />)}
        {[[40, 1740, '#F26B5E'], [150, 1690, '#F5C542'], [980, 1730, '#F26B5E'], [1060, 1660, '#FFF1D6']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`} fill={c as string}>{[0, 1, 2, 3, 4].map((q) => <ellipse key={q} cx={0} cy={-24} rx={15} ry={25} transform={`rotate(${q * 72 + i * 20})`} />)}<circle r={12} fill="#7A4A1E" /></g>)}
      </g>
      <Motas f={f} n={46} color="#FFF6CF" r={5} vx={0.6} vy={-0.2} y0={600} y1={1800} op={0.7} />
      <Haces p={p} x={60} y={60} f={f} n={5} abre={500} dir={0.42} largo={1500} op={0.32} color="#FFF0C4" />
      <Acabado p={p} f={f} lx={0.14} ly={0.18} opLuz={0.7} vineta={0.36} />
    </svg>
  );
};

// ------------------------------------------------------------------ rótulos (mismo estilo del canal) y montaje
const Sub: React.FC<{f: number; texto: string; fin: number}> = ({f, texto, fin}) => {
  const pal = texto.split(' '), act = Math.min(pal.length - 1, Math.floor((f / fin) * pal.length));
  return (
    <div style={{position: 'absolute', top: 874, left: 70, right: 70, textAlign: 'center', fontFamily: 'Inter', fontWeight: 900, fontSize: 60, lineHeight: 1.18, color: '#fff', WebkitTextStroke: '12px #1B1530', paintOrder: 'stroke fill'}}>
      {pal.map((w, i) => <span key={i} style={{color: i === act ? '#FFD23E' : '#fff', opacity: i <= act ? 1 : 0}}>{w}{' '}</span>)}
    </div>
  );
};
const Cifra: React.FC<{f: number; en: number; t: string; sub: string; size?: number}> = ({f, en, t, sub, size = 190}) => {
  const k = rebote(f, en, en + 9);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 130, left: 0, right: 0, textAlign: 'center', transform: `scale(${k.toFixed(3)}) rotate(-3deg)`, fontFamily: 'Inter', fontWeight: 900}}>
      <div style={{fontSize: size, lineHeight: 1, color: '#FFD23E', WebkitTextStroke: '22px #1B1530', paintOrder: 'stroke fill'}}>{t}</div>
      <div style={{display: 'inline-block', marginTop: 8, padding: '6px 28px', background: '#1B1530', borderRadius: 14, color: '#fff', fontSize: 54}}>{sub}</div>
    </div>
  );
};

export const PLANOS_PINTURA = [{n: 46, C: PlanoNiebla}, {n: 52, C: PlanoVentana}, {n: 50, C: PlanoBarca}, {n: 112, C: PlanoPueblo}];
export const DUR_PINTURA = PLANOS_PINTURA.reduce((a, q) => a + q.n, 0);

const Plano: React.FC<{i: number; limpio?: boolean}> = ({i, limpio}) => {
  const f = useCurrentFrame();
  const {C} = PLANOS_PINTURA[i];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'saturate(1.22) contrast(1.06)'}}><C f={f} /></AbsoluteFill>
      {!limpio && i === 0 && <><Cifra f={f} en={14} t="60 AÑOS" sub="BAJO EL AGUA" /><Sub f={f} texto="Esta iglesia pasó sesenta años" fin={46} /></>}
      {!limpio && i === 1 && <><Cifra f={f + 60} en={14} t="60 AÑOS" sub="BAJO EL AGUA" /><Sub f={f} texto="bajo el agua." fin={26} /></>}
      {!limpio && i === 2 && <Sub f={f - 5} texto="¿Y sigue en pie?" fin={30} />}
      {!limpio && i === 3 && <><Cifra f={f} en={6} t="SAU · CATALUÑA" sub="antes del pantano" size={112} /><Sub f={f} texto="Antes del pantano, aquí había un pueblo." fin={90} /></>}
    </AbsoluteFill>
  );
};

export const MuestraPintura: React.FC<{limpio?: boolean}> = ({limpio}) => {
  let t = 0;
  return (
    <AbsoluteFill style={{background: '#0B1838'}}>
      {PLANOS_PINTURA.map((q, i) => { const de = t; t += q.n; return <Sequence key={i} from={de} durationInFrames={q.n}><Plano i={i} limpio={limpio} /></Sequence>; })}
    </AbsoluteFill>
  );
};
