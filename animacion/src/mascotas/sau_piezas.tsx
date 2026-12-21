// Piezas grandes del Short 14 pintado: la iglesia entera, el suelo agrietado, coches, camión, gente de espaldas, grifo y maletas.
// Todas usan los filtros del plano (`p` = prefijo de <FiltrosPintura>), así que toman la luz de cada escena.
import React from 'react';
import {Miembro, Sillares, lim, mez, n1, rnd, suave, tinte, tramo} from './pintura';
import {PIEDRA, PIEDRA_SOMBRA, Torre, arco} from './sau_pintura';

export const PIEDRA_SECA = ['#D8CCB4', '#C9BBA2', '#BEB09A', '#E1D6C0', '#B3A690', '#CFC3AC'];
export const PIEDRA_SECA_SOMBRA = ['#8E8490', '#9A8F98', '#847A8A', '#A1969C', '#7B7284'];

/** iglesia románica entera. Suelo en y = 0; la nave va de x = -430 a 60, el ábside a la izquierda y el campanario a la derecha (hasta y ≈ -885).
 *  `teja` = tejas rojas (antes del pantano) o losas grises; `nieve` y `barro` 0..1; `lejos` quita detalle en planos generales */
export const Iglesia: React.FC<{p: string; teja?: boolean; nieve?: number; barro?: number; tonos?: string[]; sombra?: string[]; lejos?: boolean}> = (
  {p, teja = false, nieve = 0, barro = 0, tonos = PIEDRA, sombra = PIEDRA_SOMBRA, lejos = false}) => {
  const tejado = teja ? ['#B4553A', '#7E3328', '#E58A5C'] : ['#A08E84', '#5E5262', '#D8C6B2'];
  const alto = lejos ? 44 : 34;
  return (
    <g>
      <defs>
        <linearGradient id={`${p}-abs`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2B2142" stopOpacity={0.05} /><stop offset="0.35" stopColor="#FFF2D4" stopOpacity={0.35} /><stop offset="1" stopColor="#2B2142" stopOpacity={0.62} /></linearGradient>
        <linearGradient id={`${p}-bar`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8C7450" stopOpacity={0} /><stop offset="0.7" stopColor="#7D6544" stopOpacity={0.55} /><stop offset="1" stopColor="#5E4A33" stopOpacity={0.9} /></linearGradient>
        <clipPath id={`${p}-absc`}><path d="M-570,6 V-226 Q-496,-262 -422,-226 V6 Z" /></clipPath>
      </defs>
      {/* ábside: medio cilindro con su tejado cónico */}
      <g filter={`url(#${p}-brocha)`}>
        <g clipPath={`url(#${p}-absc)`}>
          <Sillares x={-572} y={-262} w={152} h={270} tonos={tonos} alto={alto} semilla={31} />
          <rect x={-572} y={-262} width={152} height={270} fill={`url(#${p}-abs)`} />
        </g>
        <path d={arco(-506, -66, 14, 62)} fill="#1D1528" />
        <path d="M-584,-222 Q-496,-262 -412,-222 L-420,-318 Z" fill={tejado[0]} />
        {[0.2, 0.4, 0.6, 0.8].map((k) => <path key={k} d={`M${mez(-584, -412, k)},${-222 - 38 * Math.sin(k * Math.PI)} L-420,-318`} stroke={tejado[1]} strokeWidth={5} opacity={0.5} />)}
      </g>
      {/* nave */}
      <g filter={`url(#${p}-brocha)`}>
        <Sillares x={-430} y={-300} w={500} h={306} tonos={tonos} alto={alto} semilla={12} />
        {/* arquillos bajo el alero y pilastras */}
        <path d={`M-414,-6 V-236 ${Array.from({length: 13}, () => 'a18,18 0 0 1 36,0').join(' ')} V-6 Z`} fill="#3A2B48" opacity={0.10} />
        <path d={`M-414,-236 ${Array.from({length: 13}, () => 'a18,18 0 0 1 36,0').join(' ')}`} fill="none" stroke="#3A2D46" strokeWidth={6} opacity={0.5} />
        {[-430, -296, -66].map((q) => <g key={q}><rect x={q} y={-262} width={24} height={266} fill="#F3E5C6" opacity={0.65} /><rect x={q + 24} y={-240} width={12} height={244} fill="#2A2040" opacity={0.28} /></g>)}
        <rect x={-440} y={-306} width={510} height={18} rx={4} fill="#EADBBB" /><rect x={-430} y={-288} width={500} height={20} fill="#2A2040" opacity={0.36} />
        {[-352, -10].map((q) => <g key={q}><path d={arco(q, -104, 16, 74)} fill="#1D1528" /><path d={`M${q + 6},-104 V-178 A16,16 0 0 1 ${q + 16},-178 V-104 Z`} fill="#E8D2A6" opacity={0.7} /><path d={`M${q - 24},-178 A24,24 0 0 1 ${q + 24},-178`} fill="none" stroke="#EFE1C2" strokeWidth={13} strokeDasharray="11 2" /></g>)}
        {/* portada: tres arcos que se hunden, puerta de madera y dos escalones */}
        <path d={arco(-180, 0, 86, 122)} fill="#EADBBB" /><path d={arco(-180, 0, 74, 118)} fill="#8E7B6C" />
        <path d="M-260,-122 A80,80 0 0 1 -100,-122" fill="none" stroke="#F3E6C8" strokeWidth={17} strokeDasharray="20 3" />
        <path d={arco(-180, 0, 62, 114)} fill="#D7C39E" /><path d={arco(-180, 0, 50, 110)} fill="#3B2638" />
        <path d={arco(-180, 0, 44, 106)} fill="#7A4B2E" />
        {[-206, -193, -167, -154].map((q) => <path key={q} d={`M${q},0 V-128`} stroke="#4A2A1E" strokeWidth={3.5} opacity={0.75} />)}
        <path d="M-180,0 V-150" stroke="#2C1620" strokeWidth={5} />
        {[-118, -34].map((q) => <path key={q} d={`M-222,${q} H-190 M-138,${q} H-170`} stroke="#2A2230" strokeWidth={8} strokeLinecap="round" />)}
        <circle cx={-168} cy={-70} r={7} fill="none" stroke="#E0B24A" strokeWidth={4} />
        <rect x={-278} y={-10} width={196} height={18} rx={4} fill="#E7D8B8" /><rect x={-296} y={4} width={232} height={18} rx={4} fill="#CDBB98" />
        {/* tejado de la nave */}
        <path d="M-456,-296 L-388,-424 L84,-424 L84,-296 Z" fill={tejado[0]} />
        {Array.from({length: 21}, (_, i) => <path key={i} d={`M${-380 + i * 23},-424 L${-446 + i * 26},-297`} stroke={i % 2 ? tejado[1] : tejado[2]} strokeWidth={6} opacity={0.55} />)}
        {[0.35, 0.7].map((k) => <path key={k} d={`M${mez(-388, -456, k)},${mez(-424, -296, k)} H84`} stroke={tejado[1]} strokeWidth={5} opacity={0.4} strokeDasharray="22 4" />)}
        <path d="M-392,-426 H84" stroke={tejado[2]} strokeWidth={11} />
      </g>
      <g transform="translate(196 0) scale(0.78)"><Torre p={p} pisos={3} tonos={tonos} semilla={7} /></g>
      {barro > 0 && (
        <g opacity={barro} style={{mixBlendMode: 'multiply'}}>
          <rect x={-430} y={-150} width={500} height={156} fill={`url(#${p}-bar)`} /><path d="M-570,6 V-150 H-422 V6 Z" fill={`url(#${p}-bar)`} /><rect x={48} y={-170} width={234} height={176} fill={`url(#${p}-bar)`} />
        </g>
      )}
      {nieve > 0 && (
        <g opacity={nieve} fill="#FBFDFF" filter={`url(#${p}-vs)`}>
          <path d="M-462,-292 L-394,-436 Q-150,-446 90,-434 L90,-318 Q60,-282 20,-302 T-90,-300 T-210,-296 T-330,-300 T-462,-286 Z" />
          <path d="M-590,-218 Q-496,-262 -406,-222 L-420,-326 Z" />
          <path d="M30,-748 L208,-892 L300,-748 Q240,-728 170,-746 T30,-742 Z" />
          {[0, 1, 2].map((k) => <rect key={k} x={36} y={-757 + k * 250} width={256} height={17} rx={8} />)}
          <path d="M-300,8 h240 v-12 q-120,-18 -240,0 Z" />
        </g>
      )}
    </g>
  );
};

/** suelo de barro seco en perspectiva: placas que se separan. `abre(d)` 0..1 según la distancia (en px) al punto donde empieza la grieta */
export const SueloSeco: React.FC<{p: string; y0: number; y1?: number; semilla?: number; abre?: (d: number) => number; c?: string[]; fondo?: [string, string]; filas?: number; ox?: number; oy?: number}> = (
  {p, y0, y1 = 2000, semilla = 1, abre = () => 1, c = ['#D9B98A', '#CFAC7C', '#E2C598', '#C7A272', '#D3B283'], fondo = ['#8A6446', '#3E2720'], filas = 15, ox = 540, oy = 1700}) => {
  const Y = (r: number) => y0 + (y1 - y0) * Math.pow(r / filas, 1.75), Z = (r: number) => 0.13 + 1.15 * Math.pow(r / filas, 1.5);
  const V = (r: number, j: number): [number, number] => {
    const s = semilla * 1000 + r * 97 + j * 13, z = Z(r), dy = Y(Math.min(filas, r + 1)) - Y(Math.max(0, r - 1));
    return [540 + (j * 92 + (rnd(s) - 0.5) * 74) * z, Y(r) + ((rnd(s + 5) - 0.5) * 0.44 + ((j + r) % 2 ? 0.13 : -0.13)) * dy * (r === 0 ? 0.2 : 1)];
  };
  const lej: React.ReactNode[] = [], cer: React.ReactNode[] = [];
  for (let r = 0; r < filas; r++) {
    const m = Math.ceil(640 / (92 * Z(r)));
    for (let k = -m; k <= m; k += 2) {
      const j = k + (r % 2);
      const pts = [V(r, j), V(r, j + 1), V(r, j + 2), V(r + 1, j + 2), V(r + 1, j + 1), V(r + 1, j)];
      const gx = pts.reduce((a, q) => a + q[0], 0) / 6, gy = pts.reduce((a, q) => a + q[1], 0) / 6;
      if (gx < -260 || gx > 1340) continue;
      const a = abre(Math.hypot((gx - ox) * 0.9, (gy - oy) * 1.5)), e = mez(1.05, 0.885 - rnd(r * 7 + j) * 0.05, a), z = Z(r);
      const q = pts.map(([x, y]) => `${n1(gx + (x - gx) * e)},${n1(gy + (y - gy) * e)}`).join(' ');
      const nodo = <polygon key={`${r}-${j}`} points={q} fill={tinte(c[Math.floor(rnd(r * 31 + j + semilla) * c.length)], '#7A5B40', (1 - a) * 0.55)} stroke={c[1]} strokeWidth={n1(5 * z * a)} strokeLinejoin="round" />;
      (r < 6 ? lej : cer).push(nodo);
    }
  }
  return (
    <g>
      <defs><linearGradient id={`${p}-ss`} x1="0" y1={y0} x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={fondo[0]} /><stop offset="1" stopColor={fondo[1]} /></linearGradient></defs>
      <rect x={-300} y={y0} width={1700} height={y1 - y0 + 60} fill={`url(#${p}-ss)`} />
      <g filter={`url(#${p}-brocha)`}>{lej}</g>
      <g filter={`url(#${p}-vs)`}>{cer}</g>
    </g>
  );
};

/** barca de remos varada (mismo casco que la de las mascotas) */
export const Barca: React.FC<{p: string; x: number; y: number; esc: number; gir?: number}> = ({p, x, y, esc, gir = -7}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${esc})`}>
    <ellipse cx={20} cy={8} rx={330} ry={34} fill="#2A1B2E" opacity={0.5} filter={`url(#${p}-d10)`} />
    <g transform={`rotate(${n1(gir)})`}>
      <path d="M-300,-120 Q0,-66 300,-128 Q250,-86 0,-74 Q-250,-80 -300,-120 Z" fill="#4A2520" />
      <path d="M-300,-120 Q0,-66 300,-128 Q262,4 170,14 H-160 Q-262,4 -300,-120 Z" fill="#B0633A" filter={`url(#${p}-vm)`} />
      <path d="M-294,-104 Q0,-48 292,-112 L282,-78 Q0,-14 -284,-70 Z" fill="#2FA79B" filter={`url(#${p}-brocha)`} />
      <path d="M-282,-62 Q0,-6 280,-70" stroke="#F7EBD2" strokeWidth={9} fill="none" opacity={0.9} />
      <path d="M-256,-28 Q0,20 252,-36" stroke="#5C2A22" strokeWidth={6} fill="none" opacity={0.6} />
      <path d="M-302,-122 Q0,-68 302,-130" stroke="#F0B373" strokeWidth={18} fill="none" strokeLinecap="round" filter={`url(#${p}-vs)`} />
    </g>
    <path d="M150,-96 L360,-8" stroke="#D9A061" strokeWidth={15} strokeLinecap="round" filter={`url(#${p}-vs)`} /><path d="M340,-26 l66,22 q8,18 -14,18 l-66,-22 Z" fill="#E7B678" filter={`url(#${p}-vs)`} />
  </g>
);

/** coche visto por detrás; `freno` 0..1 enciende las luces */
export const CocheAtras: React.FC<{p: string; x: number; y: number; esc: number; color: string; freno?: number; tipo?: number; bote?: number}> = ({p, x, y, esc, color, freno = 1, tipo = 0, bote = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${esc.toFixed(3)})`}>
    <ellipse cx={8} cy={2} rx={120} ry={13} fill="#1C1A35" opacity={0.5} filter={`url(#${p}-d4)`} />
    {[-78, 78].map((q) => <rect key={q} x={q - 17} y={-36} width={34} height={38} rx={9} fill="#211C2C" />)}
    <g transform={`translate(0 ${n1(bote)})`}>
      <g filter={`url(#${p}-vs)`}>
        <path d={tipo ? 'M-82,-96 L-74,-196 Q-70,-210 -54,-211 H54 Q70,-210 74,-196 L82,-96 Z' : 'M-82,-92 L-60,-158 Q-54,-172 -38,-173 H38 Q54,-172 60,-158 L82,-92 Z'} fill={color} />
        <path d="M-104,-26 V-78 Q-102,-100 -80,-102 H80 Q102,-100 104,-78 V-26 Q102,-18 90,-18 H-90 Q-102,-18 -104,-26 Z" fill={color} />
      </g>
      <path d={tipo ? 'M-66,-112 L-60,-192 H60 L66,-112 Z' : 'M-66,-102 L-49,-156 H49 L66,-102 Z'} fill="#2B3A55" /><path d={tipo ? 'M-60,-116 L-55,-188 H-14 L-34,-116 Z' : 'M-58,-105 L-44,-153 H-8 L-26,-105 Z'} fill="#BFE3EE" opacity={0.55} />
      <rect x={-104} y={-38} width={208} height={16} rx={7} fill="#2A2436" opacity={0.75} /><rect x={-29} y={-66} width={58} height={20} rx={3} fill="#F6F3E6" /><rect x={-22} y={-60} width={44} height={8} rx={2} fill="#3C3650" opacity={0.7} />
      {[-86, 86].map((q) => <g key={q}><rect x={q - 14} y={-86} width={28} height={24} rx={7} fill={tinte('#8E1F22', '#FF4A32', freno)} />{freno > 0.3 && <ellipse cx={q} cy={-74} rx={34} ry={26} fill="#FF5A3C" opacity={0.42 * freno} filter={`url(#${p}-d10)`} />}</g>)}
    </g>
  </g>
);

/** camión de los años sesenta cargado con la casa entera; `d` = px recorridos (giran las ruedas) */
export const CamionMudanza: React.FC<{p: string; x: number; y: number; esc: number; d: number}> = ({p, x, y, esc, d}) => {
  const bote = Math.sin(d / 11) * 2.2 + Math.sin(d / 5.3) * 1.1, g = (d / esc / 46) * (180 / Math.PI);
  const rueda = (cx: number) => (
    <g key={cx} transform={`translate(${cx} -46)`}>
      <circle r={46} fill="#241E2E" filter={`url(#${p}-vs)`} /><g transform={`rotate(${n1(g)})`}><circle r={25} fill="#D9CDB6" />{[0, 60, 120].map((a) => <rect key={a} x={-25} y={-4} width={50} height={8} fill="#8E8172" transform={`rotate(${a})`} />)}<circle r={9} fill="#6B6056" /></g>
    </g>);
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${esc})`}>
      <ellipse cx={0} cy={4} rx={360} ry={22} fill="#241F40" opacity={0.5} filter={`url(#${p}-d10)`} />
      <g transform={`translate(0 ${n1(bote)})`}>
        {/* carga: colchón, armario, sillas, baúl, lámpara y un colchón enrollado */}
        <g filter={`url(#${p}-vs)`}>
          <rect x={-300} y={-404} width={118} height={236} rx={6} fill="#8A5230" /><rect x={-290} y={-392} width={46} height={150} rx={4} fill="#A76A3E" /><rect x={-238} y={-392} width={46} height={150} rx={4} fill="#A76A3E" />
          <g transform="rotate(-9 -80 -250)"><rect x={-176} y={-392} width={74} height={226} rx={22} fill="#F1E4CC" /><path d="M-176,-350 h74 M-176,-300 h74 M-176,-250 h74 M-176,-200 h74" stroke="#C5627A" strokeWidth={9} /></g>
          <rect x={-86} y={-262} width={150} height={96} rx={10} fill="#5F7F56" /><path d="M-86,-226 h150" stroke="#38513A" strokeWidth={7} /><rect x={-24} y={-236} width={26} height={24} rx={4} fill="#E0B24A" />
          <g transform="translate(18 -262) rotate(176)"><path d="M-40,0 V-62 M34,0 V-62 M-40,0 V74 M34,0 V74" stroke="#B4703C" strokeWidth={11} strokeLinecap="round" /><rect x={-46} y={-8} width={86} height={14} rx={5} fill="#D9A061" /><path d="M-40,34 H34 M-40,60 H34" stroke="#B4703C" strokeWidth={9} /></g>
        </g>
        <path d="M-310,-300 Q-120,-452 70,-300" stroke="#D8C08C" strokeWidth={6} fill="none" /><path d="M-310,-240 Q-90,-330 76,-236" stroke="#D8C08C" strokeWidth={6} fill="none" />
        {/* caja de tablas */}
        <g filter={`url(#${p}-vm)`}><rect x={-324} y={-176} width={412} height={92} rx={5} fill="#A5673A" /></g>
        {[-152, -122].map((q) => <path key={q} d={`M-324,${q} H88`} stroke="#5E3320" strokeWidth={5} opacity={0.65} />)}{[-296, -190, -84, 24].map((q) => <rect key={q} x={q} y={-180} width={15} height={98} fill="#7C4426" />)}
        {/* cabina */}
        <g filter={`url(#${p}-vm)`}><path d="M100,-84 V-268 Q104,-296 134,-298 H214 Q238,-296 250,-266 L268,-196 L334,-176 Q350,-168 350,-146 V-84 Z" fill="#3F7FA6" /></g>
        <path d="M128,-274 H204 Q220,-272 228,-252 L242,-200 H128 Z" fill="#23304C" /><path d="M136,-268 H176 L160,-204 H136 Z" fill="#CDE9EE" opacity={0.6} />
        <path d="M122,-84 V-190 H232 V-84" stroke="#28587A" strokeWidth={5} fill="none" /><rect x={208} y={-164} width={20} height={7} rx={3} fill="#E8E2D2" />
        <circle cx={336} cy={-132} r={15} fill="#FFE9A6" /><circle cx={336} cy={-132} r={30} fill="#FFE9A6" opacity={0.35} filter={`url(#${p}-d10)`} /><rect x={318} y={-98} width={46} height={16} rx={6} fill="#E8E2D2" /><rect x={-330} y={-88} width={680} height={14} rx={5} fill="#2C2536" />
      </g>
      {[-222, 252].map(rueda)}
    </g>
  );
};

/** persona de espaldas (busto) que levanta el móvil; en la pantalla se ve lo que graba (`children`, en un cuadro de 100 × 170) */
export const DeEspaldas: React.FC<{p: string; id: string; x: number; y: number; esc: number; f: number; pelo: string; ropa: string; piel?: string; tipo?: 'corto' | 'coleta' | 'gorra' | 'melena'; zurdo?: boolean; sube?: number; children?: React.ReactNode}> = (
  {p, id, x, y, esc, f, pelo, ropa, piel = '#E3AE86', tipo = 'corto', zurdo = false, sube = 1, children}) => {
  const v = Math.sin(f / 13 + x) * 4, s = zurdo ? -1 : 1, my = mez(-120, -560, suave(sube)) + v;
  const mano: [number, number] = [118, my];
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(esc * 100) as unknown as number}) scale(0.01)`}>
      <g transform={`scale(${s} 1)`}>
        <g filter={`url(#${p}-vm)`}>
          <path d="M-190,60 Q-200,-190 -128,-226 Q-60,-252 0,-252 Q60,-252 128,-226 Q200,-190 190,60 Z" fill={ropa} />
        </g>
        <path d="M-120,-218 Q-20,-176 120,-214" stroke="#1D1630" strokeWidth={8} fill="none" opacity={0.25} />
        <rect x={-36} y={-300} width={72} height={76} rx={28} fill={tinte(piel, '#5A3040', 0.25)} />
        {/* cabeza por detrás */}
        <g transform={`translate(0 -372) rotate(${n1(Math.sin(f / 23 + x) * 3)})`}>
          <ellipse cx={-80} cy={12} rx={15} ry={24} fill={piel} /><ellipse cx={80} cy={12} rx={15} ry={24} fill={piel} />
          <g filter={`url(#${p}-vm)`}>
            <path d="M-80,20 Q-92,-92 0,-96 Q92,-92 80,20 Q70,84 0,88 Q-70,84 -80,20 Z" fill={pelo} />
            {tipo === 'melena' && <path d="M-86,0 Q-118,140 -70,176 Q0,196 70,176 Q118,140 86,0 Z" fill={pelo} />}
            {tipo === 'coleta' && <path d="M-22,-20 Q-40,110 -10,190 Q18,206 26,180 Q46,90 22,-20 Z" fill={tinte(pelo, '#FFFFFF', 0.08)} />}
            {tipo === 'gorra' && <><path d="M-86,-4 Q-90,-104 0,-108 Q90,-104 86,-4 Q0,24 -86,-4 Z" fill="#E4572E" /><path d="M-34,-2 Q0,-34 34,-2 Z" fill={pelo} /></>}
          </g>
          {tipo === 'coleta' && <rect x={-26} y={-26} width={52} height={20} rx={9} fill="#F5C542" />}
        </g>
        {/* brazo y móvil */}
        <g filter={`url(#${p}-vs)`}><Miembro a={[148, -170]} b={mano} codo={-54 * (my < -300 ? 1 : 0.4)} g0={46} g1={27} fill={tinte(ropa, '#FFFFFF', 0.10)} /></g>
        <g transform={`translate(${mano[0]} ${n1(my - 78)}) scale(${s} 1) rotate(${n1(Math.sin(f / 17 + x) * 1.6)})`}>
          <rect x={-60} y={-102} width={120} height={200} rx={16} fill="#17131F" filter={`url(#${p}-vs)`} />
          <clipPath id={`${p}-${id}`}><rect x={-50} y={-90} width={100} height={172} rx={6} /></clipPath>
          <g clipPath={`url(#${p}-${id})`}><rect x={-50} y={-90} width={100} height={172} fill="#9ED0E8" /><g transform="translate(-50 -90)">{children}</g></g>
          <circle cx={-34} cy={-76} r={5} fill={f % 20 < 11 ? '#FF3B30' : '#7A1B18'} />
          <path d="M-50,-90 L10,-90 L-30,82 L-50,82 Z" fill="#fff" opacity={0.10} />
        </g>
        <g filter={`url(#${p}-vs)`}><circle cx={mano[0]} cy={my + 14} r={34} fill={piel} />{[-30, -8, 14].map((q) => <ellipse key={q} cx={mano[0] - 52} cy={my + q - 26} rx={18} ry={11} fill={piel} />)}</g>
      </g>
    </g>
  );
};

/** grifo de latón con su gota; `gota` = 0..1 lo que ha crecido, `cae` = px que ha caído (0 = colgando) */
export const Grifo: React.FC<{p: string; x: number; y: number; esc: number; gota: number; cae: number; giro?: number}> = ({p, x, y, esc, gota, cae, giro = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${esc})`}>
    <g filter={`url(#${p}-vm)`}>
      <rect x={-460} y={-46} width={340} height={92} rx={12} fill="#C98F2E" /><rect x={-178} y={-74} width={56} height={148} rx={18} fill="#E5B24A" />
      <path d="M-126,-54 H0 Q96,-52 100,54 V120 H14 V72 Q12,48 -18,48 H-126 Z" fill="#E0A83E" /><rect x={-4} y={108} width={122} height={44} rx={14} fill="#F0C25E" />
      <rect x={-66} y={-128} width={44} height={84} rx={10} fill="#C98F2E" />
      <g transform={`translate(-44 -140) scale(${n1(Math.cos((giro * Math.PI) / 180) * 100) as unknown as number}  100) scale(0.01)`}><rect x={-112} y={-20} width={224} height={40} rx={20} fill="#D9503A" /><circle r={34} fill="#B93B2C" /></g>
    </g>
    <path d="M-110,-38 H-6 Q70,-34 82,30" stroke="#FFF3C8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75} /><path d="M-440,-24 H-196" stroke="#FFF3C8" strokeWidth={11} strokeLinecap="round" opacity={0.6} />
    {gota > 0 && (
      <g transform={`translate(57 ${n1(150 + cae)}) scale(${gota.toFixed(3)} ${(gota * (cae > 2 ? 1.12 : 1)).toFixed(3)})`}>
        <path d="M0,-6 Q34,46 26,70 Q16,96 0,96 Q-16,96 -26,70 Q-34,46 0,-6 Z" fill="#8FD8F0" stroke="#E9FBFF" strokeWidth={5} /><ellipse cx={-9} cy={66} rx={6} ry={13} fill="#fff" opacity={0.9} />
      </g>
    )}
  </g>
);

export const Maleta: React.FC<{p: string; x: number; y: number; w: number; h: number; c: string; gir?: number}> = ({p, x, y, w, h, c, gir = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${gir})`}>
    <path d={`M${-w * 0.16},${-h} v${-h * 0.14} q0,${-h * 0.07} ${w * 0.07},${-h * 0.07} h${w * 0.18} q${w * 0.07},0 ${w * 0.07},${h * 0.07} v${h * 0.14}`} stroke="#3A2230" strokeWidth={h * 0.07} fill="none" />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={h * 0.11} fill={c} filter={`url(#${p}-vm)`} />
    {[-0.3, 0.3].map((k) => <g key={k}><rect x={w * k - w * 0.04} y={-h} width={w * 0.08} height={h} fill="#4A2A22" opacity={0.75} /><rect x={w * k - w * 0.055} y={-h * 0.62} width={w * 0.11} height={h * 0.13} rx={3} fill="#E8BE58" /></g>)}
    {[[-1, -1], [1, -1], [-1, 0], [1, 0]].map(([a, b]) => <circle key={`${a}${b}`} cx={a * (w / 2 - h * 0.08)} cy={b * h + (b ? 1 : -1) * h * 0.08} r={h * 0.07} fill="#3A2230" opacity={0.8} />)}
  </g>
);

/** lluvia de verdad: trazos en tres profundidades con el viento a favor de `vx` */
export const Lluvia: React.FC<{f: number; n?: number; op?: number; vx?: number; color?: string; semilla?: number}> = ({f, n = 110, op = 1, vx = -0.16, color = '#DDF1FF', semilla = 1}) => (
  <g opacity={op} stroke={color} strokeLinecap="round">
    {Array.from({length: n}, (_, i) => {
      const z = 0.45 + rnd(i + semilla) * 1.1, v = 62 * z, l = 60 * z, y = ((rnd(i * 3 + semilla) * 2200 + f * v) % 2200) - 140, x = ((rnd(i * 7 + semilla) * 1500 + y * vx) % 1500 + 1500) % 1500 - 200;
      return <line key={i} x1={n1(x)} y1={n1(y)} x2={n1(x + vx * l)} y2={n1(y + l)} strokeWidth={n1(1.6 + z * 2.2)} opacity={n1(0.22 + 0.36 * z) as unknown as number} />;
    })}
  </g>
);
/** coronas donde caen las gotas, sobre un plano en perspectiva entre y0 e y1 */
export const Salpicaduras: React.FC<{f: number; n?: number; y0: number; y1: number; op?: number; semilla?: number}> = ({f, n = 34, y0, y1, op = 1, semilla = 3}) => (
  <g opacity={op} fill="none" stroke="#F2FBFF">
    {Array.from({length: n}, (_, i) => {
      const per = 11 + rnd(i) * 9, t = f + rnd(i + 5) * per, q = (t % per) / per, k = Math.floor(t / per), u = rnd(i * 13 + k * 7 + semilla), y = mez(y0, y1, u * u), z = 0.25 + 0.85 * u * u, x = rnd(i * 5 + k * 3 + semilla) * 1160 - 40;
      return <g key={i} opacity={n1(1 - q) as unknown as number}><ellipse cx={n1(x)} cy={n1(y)} rx={n1(8 + 52 * q * z)} ry={n1((8 + 52 * q * z) * 0.28)} strokeWidth={n1(1.5 + 3.5 * z)} />
        <path d={`M${n1(x - 9 * z)},${n1(y)} q${n1(-10 * z)},${n1(-34 * z * Math.sin(Math.PI * q))} ${n1(-18 * z)},${n1(-14 * z)} M${n1(x + 9 * z)},${n1(y)} q${n1(10 * z)},${n1(-34 * z * Math.sin(Math.PI * q))} ${n1(18 * z)},${n1(-14 * z)}`} strokeWidth={n1(3 * z)} /></g>;
    })}
  </g>
);
/** nubarrones de tormenta que ruedan despacio */
export const Nubarrones: React.FC<{p: string; f: number; y: number; c?: string[]; semilla?: number; op?: number; n?: number}> = ({p, f, y, c = ['#3B4666', '#4C5A7C', '#6A7896'], semilla = 1, op = 1, n = 3}) => (
  <g opacity={op}>
    {Array.from({length: n}, (_, k) => (
      <g key={k} filter={`url(#${p}-vg)`} transform={`translate(${n1(((f * (1.2 + k * 0.5) + rnd(semilla + k) * 300) % 260) - 130)} ${n1(y + (n - 1 - k) * -92)})`} fill={c[k % c.length]}>
        {Array.from({length: 13}, (_, i) => <circle key={i} cx={n1(-220 + i * 124)} cy={n1(-20 + rnd(semilla * 9 + i + k * 20) * 74)} r={n1(96 + rnd(i + k * 7 + semilla) * 66)} />)}
        <rect x={-400} y={-900} width={1900} height={900} />
      </g>
    )).reverse()}
  </g>
);
export const corre = (f: number, a: number, b: number) => tramo(f, a, b);
export const entre = (f: number, a: number, b: number) => lim((f - a) / (b - a));
