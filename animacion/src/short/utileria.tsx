// Utilería de mano y extras de las acciones de las mascotas (se dibuja dentro del cuerpo, coordenadas locales de Muneco):
// mapa, prismáticos, lupa, comida, caja/roca/saco sobre la cabeza, cuerda, lágrimas, «Zzz», propulsores de Bit…
// objeto: lo que lleva la acción (MarcaAccion.objeto): come → muslo|manzana|pizza|helado|bocata · carga → caja|roca|saco|cofre|sandia
import React from 'react';

const TINTA = '#1B1530';
const L = 9;
type P2 = [number, number];

const Muslo: React.FC = () => (
  <g>
    <rect x={-8} y={10} width={16} height={46} rx={8} fill="#FFF4E0" stroke={TINTA} strokeWidth={6} />
    <circle cx={-10} cy={60} r={11} fill="#FFF4E0" stroke={TINTA} strokeWidth={6} />
    <circle cx={10} cy={60} r={11} fill="#FFF4E0" stroke={TINTA} strokeWidth={6} />
    <ellipse cx={0} cy={-22} rx={42} ry={48} fill="#C9752E" stroke={TINTA} strokeWidth={L} />
    <ellipse cx={-14} cy={-38} rx={12} ry={8} fill="#F0B070" opacity={0.8} />
  </g>);
export const Comida: React.FC<{objeto?: string; mordiscos?: number}> = ({objeto = 'muslo', mordiscos = 0}) => {
  const bocado = mordiscos > 0 ? <circle cx={34} cy={-40} r={22 + 6 * Math.min(3, mordiscos)} fill="#00000000" /> : null;
  if (objeto === 'manzana') return (
    <g>
      <path d="M 0 -40 C 50 -70 70 0 30 30 C 15 40 -15 40 -30 30 C -70 0 -50 -70 0 -40 Z" fill="#E8393A" stroke={TINTA} strokeWidth={L} />
      <path d="M 0 -42 Q 4 -62 12 -70" stroke={TINTA} strokeWidth={6} fill="none" />
      <path d="M 10 -60 Q 34 -76 44 -56 Q 26 -50 10 -60 Z" fill="#5BBE4A" stroke={TINTA} strokeWidth={5} />
      {bocado}
    </g>);
  if (objeto === 'pizza') return (
    <g transform="rotate(-20)">
      <path d="M -50 -50 L 50 -50 L 0 60 Z" fill="#F6C344" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
      <path d="M -54 -56 L 54 -56" stroke="#C9752E" strokeWidth={18} strokeLinecap="round" />
      {[[-18, -30], [16, -24], [0, 10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="#D9442B" />)}
    </g>);
  if (objeto === 'helado') return (
    <g>
      <path d="M -30 -10 L 30 -10 L 0 70 Z" fill="#E7B36A" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
      <circle cx={0} cy={-34} r={36} fill="#FF9EC4" stroke={TINTA} strokeWidth={L} />
      <circle cx={-6} cy={-78} r={28} fill="#FFF3D6" stroke={TINTA} strokeWidth={L} />
      <circle cx={-8} cy={-110} r={8} fill="#E8393A" stroke={TINTA} strokeWidth={4} />
    </g>);
  if (objeto === 'bocata') return (
    <g transform="rotate(-10)">
      <rect x={-70} y={-26} width={140} height={52} rx={26} fill="#E3A857" stroke={TINTA} strokeWidth={L} />
      <path d="M -66 0 Q -40 10 -20 0 Q 0 10 20 0 Q 40 10 66 0" stroke="#5BBE4A" strokeWidth={10} fill="none" />
      <path d="M -60 8 L 60 8" stroke="#E8393A" strokeWidth={8} />
    </g>);
  return <Muslo />;
};

export const Carga: React.FC<{objeto?: string}> = ({objeto = 'caja'}) => {
  if (objeto === 'roca') return <path d="M -150 30 Q -170 -60 -90 -110 Q 0 -150 90 -100 Q 170 -50 150 30 Z" fill="#9A93A0" stroke={TINTA} strokeWidth={L} />;
  if (objeto === 'saco') return (
    <g>
      <path d="M -140 30 Q -170 -80 -60 -110 L 60 -110 Q 170 -80 140 30 Z" fill="#C9A56A" stroke={TINTA} strokeWidth={L} />
      <path d="M -60 -110 Q 0 -150 60 -110" stroke={TINTA} strokeWidth={8} fill="none" />
      <text x={0} y={-20} fontSize={60} fontWeight={900} textAnchor="middle" fill="#7A5A2A" fontFamily="sans-serif">$</text>
    </g>);
  if (objeto === 'cofre') return (
    <g>
      <rect x={-140} y={-80} width={280} height={110} rx={10} fill="#8A5A2B" stroke={TINTA} strokeWidth={L} />
      <path d="M -140 -80 Q 0 -170 140 -80 Z" fill="#A86B32" stroke={TINTA} strokeWidth={L} />
      <rect x={-20} y={-90} width={40} height={50} rx={6} fill="#FFD23F" stroke={TINTA} strokeWidth={6} />
    </g>);
  if (objeto === 'sandia') return (
    <g>
      <ellipse cx={0} cy={-40} rx={150} ry={95} fill="#3FA34D" stroke={TINTA} strokeWidth={L} />
      {[-90, -30, 30, 90].map((x) => <path key={x} d={`M ${x} -128 Q ${x + 10} -40 ${x} 48`} stroke="#22702E" strokeWidth={10} fill="none" />)}
    </g>);
  return (
    <g>
      <rect x={-150} y={-120} width={300} height={150} rx={8} fill="#D9A86C" stroke={TINTA} strokeWidth={L} />
      <path d="M -150 -80 L 150 -80" stroke="#B5844A" strokeWidth={8} />
      <rect x={-30} y={-120} width={60} height={150} fill="#E9C089" stroke={TINTA} strokeWidth={5} />
      <text x={0} y={-10} fontSize={44} textAnchor="middle" fontWeight={900} fill="#8A5A2B" fontFamily="sans-serif">FRÁGIL</text>
    </g>);
};

// extras de acción delante del cuerpo (debajo de los brazos); manos ya calculadas
export const UtileriaAccion: React.FC<{acc: string; a: number; g: number; manoI: P2; manoD: P2; objeto?: string; forma: string}> = (
  {acc, a, g, manoI, manoD, objeto, forma}) => {
  switch (acc) {
    case 'mapa': {
      const cx = (manoI[0] + manoD[0]) / 2, cy = (manoI[1] + manoD[1]) / 2 + 20, w = Math.abs(manoD[0] - manoI[0]) + 40;
      return (
        <g transform={`rotate(${2 * Math.sin(a * 0.1)} ${cx} ${cy})`}>
          <path d={`M ${cx - w / 2} ${cy - 85} L ${cx - w / 6} ${cy - 70} L ${cx + w / 6} ${cy - 85} L ${cx + w / 2} ${cy - 70} L ${cx + w / 2} ${cy + 85} L ${cx + w / 6} ${cy + 70} L ${cx - w / 6} ${cy + 85} L ${cx - w / 2} ${cy + 70} Z`}
            fill="#F5E6C0" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
          <path d={`M ${cx - w / 2 + 30} ${cy + 40} Q ${cx - 40} ${cy - 50} ${cx + 10} ${cy} T ${cx + w / 2 - 40} ${cy - 40}`} stroke="#D9442B" strokeWidth={6} strokeDasharray="14 10" fill="none" />
          <path d={`M ${cx + w / 2 - 55} ${cy - 55} l 24 24 m 0 -24 l -24 24`} stroke="#D9442B" strokeWidth={8} />
          <path d={`M ${cx - w / 6} ${cy - 70} L ${cx - w / 6} ${cy + 85} M ${cx + w / 6} ${cy - 85} L ${cx + w / 6} ${cy + 70}`} stroke="#CDB98A" strokeWidth={5} />
        </g>);
    }
    case 'prismaticos': return (
      <g>
        {[-64, 64].map((x) => (
          <g key={x}>
            <rect x={x - 46} y={-430} width={92} height={110} rx={22} fill="#2B2B33" stroke={TINTA} strokeWidth={L} />
            <circle cx={x} cy={-372} r={34} fill="#6FC3E8" stroke={TINTA} strokeWidth={7} />
            <circle cx={x - 10} cy={-384} r={9} fill="#fff" opacity={0.8} />
          </g>))}
        <rect x={-20} y={-395} width={40} height={40} fill="#2B2B33" stroke={TINTA} strokeWidth={6} />
      </g>);
    case 'lupa': return (
      <g>
        <path d={`M ${manoD[0]} ${manoD[1]} L 100 -320`} stroke="#8A5A2B" strokeWidth={22} strokeLinecap="round" />
        <circle cx={64} cy={-372} r={92} fill="#CFEFFF" opacity={0.35} stroke="#3B3436" strokeWidth={14} />
        <ellipse cx={64} cy={-372} rx={70} ry={82} fill="#fff" stroke={TINTA} strokeWidth={6} />
        <circle cx={80} cy={-372} r={38} fill={TINTA} />
        <circle cx={94} cy={-388} r={12} fill="#fff" />
      </g>);
    case 'come': return <g transform={`translate(${manoD[0] + 10} ${manoD[1] - 50}) scale(1.45)`}><Comida objeto={objeto} /></g>;
    case 'nada': return (
      <g>
        {[0, 1, 2].map((k) => { const t = ((g + k * 12) % 36) / 36; return (
          <ellipse key={k} cx={0} cy={-170} rx={200 + 160 * t} ry={30 + 22 * t} fill="none" stroke="#fff" strokeWidth={10 * (1 - t) + 2} opacity={0.85 * (1 - t)} />); })}
        {[-1, 1].map((s) => <circle key={s} cx={s * (190 + 40 * Math.sin(g * 0.4))} cy={-230 - 40 * Math.abs(Math.sin(g * 0.4 + s))} r={14} fill="#CFEFFF" stroke={TINTA} strokeWidth={4} />)}
      </g>);
    case 'trepa': return objeto === 'cuerda' ? (
      <path d={`M ${8 * Math.sin(g * 0.1)} -1300 Q ${-10} -500 ${6 * Math.sin(g * 0.1 + 1)} 60`} stroke="#A07A48" strokeWidth={26} fill="none" strokeLinecap="round"
        strokeDasharray="22 6" />) : null;
    case 'carga': return <g transform={`translate(${(manoI[0] + manoD[0]) / 2} ${(manoI[1] + manoD[1]) / 2 - 10})`}><Carga objeto={objeto} /></g>;
    case 'tira': {
      const x0 = (manoI[0] + manoD[0]) / 2, y0 = (manoI[1] + manoD[1]) / 2;
      return <path d={`M ${x0 - 60} ${y0} Q ${x0 + 200} ${y0 + 10 + 8 * Math.sin(a * 2)} ${x0 + 520} ${y0 - 20}`} stroke="#A07A48" strokeWidth={16} fill="none" strokeLinecap="round" />;
    }
    case 'llora': return (
      <g>
        {[-1, 1].map((s) => {
          const ph = (a % 12) / 12;
          return (
            <g key={s}>
              <path d={`M ${s * 64} -330 Q ${s * 180} -420 ${s * 260} -260`} stroke="#6FC3E8" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.9} />
              {[0, 0.33, 0.66].map((o) => { const t = (ph + o) % 1; return <circle key={o} cx={s * (64 + 200 * t)} cy={-330 - 90 * Math.sin(t * Math.PI) + 70 * t} r={14} fill="#A9E0FA" />; })}
            </g>);
        })}
      </g>);
    case 'duerme': return (
      <g fontFamily="sans-serif" fontWeight={900} fill="#fff" stroke={TINTA} strokeWidth={5} paintOrder="stroke">
        {[0, 1, 2].map((k) => { const t = ((g + k * 20) % 60) / 60; return <text key={k} x={120 + 90 * t} y={-520 - 180 * t} fontSize={50 + 40 * t} opacity={1 - t}>Z</text>; })}
      </g>);
    case 'vuela': return forma === 'robot' ? (
      <g>
        {[-60, 60].map((x) => (
          <g key={x}>
            <path d={`M ${x - 26} 10 L ${x + 26} 10 L ${x} ${70 + 30 * Math.abs(Math.sin(g * 0.9 + x))} Z`} fill="#FFB020" />
            <path d={`M ${x - 14} 10 L ${x + 14} 10 L ${x} ${44 + 16 * Math.abs(Math.sin(g * 1.3 + x))} Z`} fill="#FFF3B0" />
          </g>))}
      </g>) : (
      <g stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8}>
        {[-380, -300, -220].map((y, k) => <path key={y} d={`M ${-260 - 40 * k} ${y} l ${-160 - 40 * Math.sin(g * 0.5 + k)} 0`} />)}
      </g>);
    case 'asustado': return (
      <g stroke={TINTA} strokeWidth={7} strokeLinecap="round">
        {[-1, 1].map((s) => <path key={s} d={`M ${s * 200} -480 l ${s * 30} -30 M ${s * 215} -420 l ${s * 40} -6`} />)}
      </g>);
    case 'celebra': return (
      <g>
        {Array.from({length: 8}, (_, k) => {
          const t = ((g + k * 7) % 40) / 40, ang = k * 0.8;
          return <rect key={k} x={Math.cos(ang) * (200 + 160 * t)} y={-560 - 200 * t + 260 * t * t} width={20} height={12}
            fill={['#FF4D6D', '#FFD23F', '#2EC4F1', '#5BBE4A'][k % 4]} transform={`rotate(${g * 9 + k * 40} ${Math.cos(ang) * (200 + 160 * t)} ${-560 - 200 * t})`} opacity={1 - t} />;
        })}
      </g>);
    case 'susurra': return (
      <g stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7}>
        {[0, 1, 2].map((k) => <path key={k} d={`M ${180 + k * 30} ${-300 - k * 4} q 14 30 0 60`} opacity={((g + k * 4) % 18) < 12 ? 1 : 0} />)}
      </g>);
    default: return null;
  }
};
