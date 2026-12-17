// Vestuario y estados de las mascotas (Chispa, Topo, Bit): trajes completos por capas, accesorios de mano, estados
// visuales que cambian con el tiempo (tiznado, barro, mojado…) y pantallas temáticas de Bit.
//
// Coordenadas locales de Muneco.tsx: pies en (0,0), coronilla en y ≈ -500, ojos en (±64, -372), boca en y ≈ -262,
// hombros en (±150, -262), base del cuerpo en y ≈ -108. Capas (orden de pintado dentro de Muneco):
//   espalda  → detrás del cuerpo (mochilas, bombonas, capas)
//   cuerpo   → recortado por la silueta, ANTES de ojos y boca (ropa: el traje nunca tapa la boca al hablar)
//   cabeza   → sombreros y cascos (sustituyen al casco de Topo)
//   frente   → delante de la cara (escafandra, máscara de buceo, antifaz, gafas de sol)
//   colores  → mangas/perneras (extremidades), guantes y zapatos
// Todo es determinista (función del fotograma g).
import React from 'react';
import type {Diseno} from './Muneco';

const TINTA = '#1B1530';
const L = 9;

export type TrajeCompleto = 'astronauta' | 'minero' | 'explorador' | 'chubasquero' | 'buzo' | 'piloto' | 'azafata' | 'bombero'
  | 'medico' | 'cientifico' | 'cocinero' | 'granjero' | 'invierno' | 'playa' | 'policia' | 'detective' | 'pirata' | 'rey'
  | 'obrero' | 'deportista' | 'superheroe' | 'mago';
export const TRAJES_COMPLETOS: TrajeCompleto[] = ['astronauta', 'minero', 'explorador', 'chubasquero', 'buzo', 'piloto', 'azafata',
  'bombero', 'medico', 'cientifico', 'cocinero', 'granjero', 'invierno', 'playa', 'policia', 'detective', 'pirata', 'rey', 'obrero',
  'deportista', 'superheroe', 'mago'];
export type AccesorioMano = 'linterna' | 'mapa' | 'brujula' | 'cinta' | 'calcetin' | 'walkie' | 'cuerda' | 'paraguas' | 'baston'
  | 'lupa' | 'llave' | 'antorcha' | 'bandera' | 'nota';
export const ACCESORIOS: AccesorioMano[] = ['linterna', 'mapa', 'brujula', 'cinta', 'calcetin', 'walkie', 'cuerda', 'paraguas',
  'baston', 'lupa', 'llave', 'antorcha', 'bandera', 'nota'];
export type Estado = 'barro' | 'tiznado' | 'mojado' | 'roto' | 'cansado' | 'barba' | 'hojas' | 'despeinado' | 'sudor' | 'frio' | 'quemado';
export const ESTADOS: Estado[] = ['barro', 'tiznado', 'mojado', 'roto', 'cansado', 'barba', 'hojas', 'despeinado', 'sudor', 'frio', 'quemado'];
export type Estados = Partial<Record<Estado, number>>; // 0-1
export type ModoPantalla = 'gps' | 'brujula' | 'radar' | 'co2' | 'dias' | 'senal' | 'fenix' | 'texto' | 'bateria';
export const MODOS_PANTALLA: ModoPantalla[] = ['gps', 'brujula', 'radar', 'co2', 'dias', 'senal', 'fenix', 'texto', 'bateria'];
export type PantallaActiva = {modo: ModoPantalla; valor?: number; texto?: string; a: number; dur: number};

// lo que Muneco recibe en cada fotograma (lo calcula EpisodioMascotas a partir de «vestuario», «estados» y «pantallas»)
export type VestActivo = {
  traje?: string;          // traje completo o sombrero antiguo (general, soldado, salacot, gorra, paja, guardabosques)
  mano?: AccesorioMano;    // mano derecha
  manoI?: AccesorioMano;   // mano izquierda
  estados?: Estados;
  cambio?: number;         // fotogramas desde el último cambio de traje (nube de humo los primeros 14)
  lampara?: boolean;       // lámpara del casco encendida (minero; también cualquier traje con casco si se pide)
  pantalla?: PantallaActiva;
};

// focos de luz en coordenadas del lienzo: Muneco los apunta al pintarse (mismo fotograma) y la oscuridad del episodio los lee
export type Foco = {x: number; y: number; ang: number; tipo: 'linterna' | 'lampara' | 'antorcha'};
export const FOCOS = new Map<string, {f: number; focos: Foco[]}>();

type Ctx = {g: number; forma: Diseno['forma']; id: string; color: string};
type Capa = (c: Ctx) => React.ReactNode;
export type DefTraje = {
  espalda?: Capa; cuerpo?: Capa; cabeza?: Capa; frente?: Capa;
  sombrero?: 'general' | 'soldado' | 'salacot' | 'gorra' | 'paja' | 'guardabosques'; // reutiliza el sombrero antiguo
  colores?: {extremidades?: string; guantes?: string; zapatos?: string};
  tapaCasco?: boolean;     // oculta el casco amarillo de Topo (por defecto, si hay cabeza o sombrero)
  antena?: number;         // y de la punta de la antena (por defecto -650 con cabeza, -610 sin ella)
  lampara?: [number, number]; // posición local de la lámpara del casco
};

// ---------- piezas de ropa (dentro del recorte del cuerpo) ----------
const COSTURA = -205; // altura del cuello de la ropa (la boca abierta llega hasta ≈ -165 y se pinta encima)
const Prenda: React.FC<{color: string; y?: number; sombra?: string}> = ({color, y = COSTURA, sombra}) => (
  <g>
    <rect x={-280} y={y} width={560} height={260} fill={color} />
    {sombra && <ellipse cx={90} cy={-110} rx={240} ry={70} fill={sombra} opacity={0.55} />}
    <path d={`M -280 ${y} Q 0 ${y + 22} 280 ${y}`} stroke={TINTA} strokeWidth={7} fill="none" />
  </g>
);
const Botones: React.FC<{x?: number; y0?: number; n?: number; color?: string}> = ({x = 0, y0 = -180, n = 3, color = '#F4E9C8'}) => (
  <g>{Array.from({length: n}, (_, k) => <circle key={k} cx={x} cy={y0 + k * 26} r={8} fill={color} stroke={TINTA} strokeWidth={4} />)}</g>
);
const Bolsillo: React.FC<{x: number; y: number; color: string; w?: number}> = ({x, y, color, w = 62}) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={w * 0.72} rx={6} fill={color} stroke={TINTA} strokeWidth={5} />
    <path d={`M ${x - w / 2} ${y + 14} L ${x + w / 2} ${y + 14}`} stroke={TINTA} strokeWidth={4} />
  </g>
);
const Reflectante: React.FC<{ys: number[]}> = ({ys}) => (
  <g>{ys.map((y) => (
    <g key={y}>
      <rect x={-280} y={y} width={560} height={16} fill="#E9F0F2" />
      <rect x={-280} y={y + 4} width={560} height={8} fill="#C9D3D6" />
      <path d={`M -280 ${y} L 280 ${y} M -280 ${y + 16} L 280 ${y + 16}`} stroke={TINTA} strokeWidth={3} />
    </g>))}
  </g>
);
const Panuelo: React.FC<{color: string; y?: number}> = ({color, y = COSTURA - 4}) => (
  <path d={`M -70 ${y} L 70 ${y} L 0 ${y + 70} Z`} fill={color} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
);
const Corbata: React.FC<{color: string}> = ({color}) => (
  <g>
    <path d={`M -16 ${COSTURA} L 16 ${COSTURA} L 10 ${COSTURA + 18} L -10 ${COSTURA + 18} Z`} fill={color} stroke={TINTA} strokeWidth={5} />
    <path d={`M -10 ${COSTURA + 18} L 10 ${COSTURA + 18} L 22 ${COSTURA + 92} L 0 ${COSTURA + 112} L -22 ${COSTURA + 92} Z`}
      fill={color} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const Solapas: React.FC<{color: string; abierta?: number}> = ({color, abierta = 46}) => (
  <g fill={color} stroke={TINTA} strokeWidth={6} strokeLinejoin="round">
    <path d={`M -280 ${COSTURA} L -${abierta} ${COSTURA} L -${abierta} 60 L -280 60 Z`} />
    <path d={`M 280 ${COSTURA} L ${abierta} ${COSTURA} L ${abierta} 60 L 280 60 Z`} />
    <path d={`M -${abierta} ${COSTURA} L -${abierta + 52} ${COSTURA + 66} L -${abierta + 8} ${COSTURA + 58} Z`} />
    <path d={`M ${abierta} ${COSTURA} L ${abierta + 52} ${COSTURA + 66} L ${abierta + 8} ${COSTURA + 58} Z`} />
  </g>
);
const Parche: React.FC<{x: number; y: number}> = ({x, y}) => ( // parche de misión genérico (sin logotipos reales)
  <g transform={`translate(${x} ${y})`}>
    <circle r={26} fill="#1F4E9E" stroke={TINTA} strokeWidth={5} />
    <circle r={17} fill="none" stroke="#F2C14E" strokeWidth={4} />
    <path d="M 0 -12 L 4 -3 L 13 -3 L 6 3 L 9 12 L 0 6 L -9 12 L -6 3 L -13 -3 L -4 -3 Z" fill="#fff" />
  </g>
);
const Numero: React.FC<{n: string; color: string}> = ({n, color}) => (
  <text x={0} y={-118} textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight={900} fontSize={70}
    fill={color} stroke={TINTA} strokeWidth={4} paintOrder="stroke">{n}</text>
);

// ---------- cabezas (fuera del recorte; coronilla en y ≈ -500) ----------
const CascoMinero: Capa = () => (
  <g>
    <path d="M -158 -444 Q -160 -590 0 -596 Q 160 -590 158 -444 Z" fill="#F4F1E6" stroke={TINTA} strokeWidth={L} />
    <path d="M -40 -592 Q 0 -606 40 -592 L 34 -470 L -34 -470 Z" fill="#E6E1CF" />
    <rect x={-190} y={-456} width={380} height={28} rx={14} fill="#F4F1E6" stroke={TINTA} strokeWidth={L} />
    <rect x={-30} y={-540} width={60} height={56} rx={12} fill="#3A3A42" stroke={TINTA} strokeWidth={6} />
    <circle cx={0} cy={-512} r={24} fill="#FFE58A" stroke={TINTA} strokeWidth={6} />
    <circle cx={-8} cy={-520} r={7} fill="#fff" />
  </g>
);
const CascoBombero: Capa = () => (
  <g>
    <path d="M -230 -446 Q -150 -430 0 -436 Q 150 -430 230 -446 Q 210 -470 150 -470 L -150 -470 Q -210 -470 -230 -446 Z" fill="#B3261E" stroke={TINTA} strokeWidth={L} />
    <path d="M -150 -462 Q -152 -600 0 -606 Q 152 -600 150 -462 Z" fill="#D63A2F" stroke={TINTA} strokeWidth={L} />
    <path d="M 0 -606 L 0 -470" stroke={TINTA} strokeWidth={6} />
    <path d="M -46 -560 L 46 -560 L 40 -500 Q 0 -478 -40 -500 Z" fill="#F2C14E" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
    <text x={0} y={-512} textAnchor="middle" fontFamily="Arial Black, Arial" fontWeight={900} fontSize={34} fill="#B3261E">1</text>
  </g>
);
const CascoObra: Capa = () => (
  <g>
    <path d="M -156 -450 Q -158 -592 0 -598 Q 158 -592 156 -450 Z" fill="#F7F7F2" stroke={TINTA} strokeWidth={L} />
    <path d="M -22 -594 L -22 -452 M 22 -594 L 22 -452" stroke="#D9D9D0" strokeWidth={10} />
    <path d="M -200 -452 Q 0 -432 200 -452 L 196 -430 Q 0 -414 -196 -430 Z" fill="#F7F7F2" stroke={TINTA} strokeWidth={L} />
  </g>
);
const GorraPlato: (fondo: string, banda: string, emblema: string) => Capa = (fondo, banda, emblema) => () => (
  <g>
    <ellipse cx={0} cy={-560} rx={190} ry={52} fill={fondo} stroke={TINTA} strokeWidth={L} />
    <path d="M -150 -556 L -138 -470 L 138 -470 L 150 -556 Z" fill={fondo} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
    <rect x={-140} y={-500} width={280} height={30} fill={banda} stroke={TINTA} strokeWidth={6} />
    <path d="M -120 -470 Q 0 -420 120 -470 Q 0 -448 -120 -470 Z" fill="#111" stroke={TINTA} strokeWidth={6} />
    <circle cx={0} cy={-528} r={22} fill={emblema} stroke={TINTA} strokeWidth={5} />
  </g>
);
const GorroQuirofano: Capa = () => (
  <g>
    <path d="M -160 -452 Q -172 -600 0 -606 Q 172 -600 160 -452 Q 0 -470 -160 -452 Z" fill="#6CC5AE" stroke={TINTA} strokeWidth={L} />
    <path d="M -100 -580 Q -40 -560 -20 -590 M 40 -588 Q 80 -560 120 -572" stroke="#4FA690" strokeWidth={6} fill="none" />
  </g>
);
const GorroChef: Capa = () => (
  <g>
    {[-95, 0, 95].map((x) => <circle key={x} cx={x} cy={-640} r={78} fill="#FFFFFF" stroke={TINTA} strokeWidth={L} />)}
    <rect x={-140} y={-610} width={280} height={150} rx={10} fill="#FFFFFF" stroke={TINTA} strokeWidth={L} />
    <path d="M -140 -500 L 140 -500" stroke="#DDD" strokeWidth={8} />
    {[-80, -20, 40, 100].map((x) => <path key={x} d={`M ${x} -600 L ${x - 6} -500`} stroke="#E4E4E4" strokeWidth={6} />)}
  </g>
);
const GorroLana: Capa = ({g}) => (
  <g>
    <path d="M -158 -452 Q -160 -610 0 -616 Q 160 -610 158 -452 Z" fill="#D9443A" stroke={TINTA} strokeWidth={L} />
    {[-110, -55, 0, 55, 110].map((x) => <path key={x} d={`M ${x} -604 Q ${x * 1.06} -530 ${x * 1.08} -470`} stroke="#B8332B" strokeWidth={8} fill="none" />)}
    <rect x={-166} y={-490} width={332} height={44} rx={16} fill="#F3EBDD" stroke={TINTA} strokeWidth={L} />
    <circle cx={Math.sin(g / 8) * 6} cy={-640} r={40} fill="#F3EBDD" stroke={TINTA} strokeWidth={L} />
  </g>
);
const Capucha: (color: string) => Capa = (color) => () => (
  <g>
    <path d="M -214 -300 Q -226 -590 0 -604 Q 226 -590 214 -300 L 176 -300 Q 182 -530 0 -540 Q -182 -530 -176 -300 Z"
      fill={color} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
    <path d="M -176 -300 L -150 -230 M 176 -300 L 150 -230" stroke={TINTA} strokeWidth={5} />
    <circle cx={-150} cy={-226} r={9} fill="#fff" stroke={TINTA} strokeWidth={4} />
    <circle cx={150} cy={-226} r={9} fill="#fff" stroke={TINTA} strokeWidth={4} />
  </g>
);
const Pillbox: Capa = () => (
  <g transform="rotate(-10 40 -520)">
    <rect x={-40} y={-560} width={150} height={70} rx={14} fill="#C8323A" stroke={TINTA} strokeWidth={L} />
    <ellipse cx={35} cy={-560} rx={75} ry={16} fill="#E04A50" stroke={TINTA} strokeWidth={6} />
    <rect x={-40} y={-516} width={150} height={12} fill="#F2C14E" />
  </g>
);
const Fedora: Capa = () => (
  <g>
    <path d="M -230 -470 Q 0 -420 230 -470 Q 200 -440 0 -438 Q -200 -440 -230 -470 Z" fill="#6B5843" stroke={TINTA} strokeWidth={L} />
    <path d="M -140 -462 Q -150 -600 -40 -606 Q 0 -578 40 -606 Q 150 -600 140 -462 Z" fill="#7E6A52" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
    <rect x={-142} y={-500} width={284} height={30} fill="#2E2620" stroke={TINTA} strokeWidth={5} />
  </g>
);
const Bicornio: Capa = () => (
  <g>
    <path d="M -260 -470 Q -200 -640 0 -620 Q 200 -640 260 -470 Q 0 -520 -260 -470 Z" fill="#23202A" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
    <path d="M -230 -480 Q 0 -526 230 -480" stroke="#F2C14E" strokeWidth={8} fill="none" />
    <g transform="translate(0 -574)">
      <circle r={30} fill="#F4F1E6" stroke={TINTA} strokeWidth={5} />
      <circle cx={-10} cy={-6} r={6} fill={TINTA} /><circle cx={10} cy={-6} r={6} fill={TINTA} />
      <path d="M -26 30 L 26 46 M 26 30 L -26 46" stroke="#F4F1E6" strokeWidth={9} strokeLinecap="round" />
    </g>
  </g>
);
const Corona: Capa = ({g}) => (
  <g>
    <path d="M -130 -470 L -150 -610 L -80 -540 L 0 -630 L 80 -540 L 150 -610 L 130 -470 Z" fill="#F2C14E" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
    <rect x={-134} y={-500} width={268} height={32} fill="#E0A92E" stroke={TINTA} strokeWidth={6} />
    {[-80, 0, 80].map((x, k) => <circle key={x} cx={x} cy={-484} r={11} fill={['#D63A2F', '#2E8BC0', '#3BA55D'][k]} stroke={TINTA} strokeWidth={4} />)}
    <circle cx={0} cy={-630} r={12} fill="#fff" opacity={0.6 + 0.4 * Math.sin(g / 5)} />
  </g>
);
const SombreroMago: Capa = ({g}) => (
  <g>
    <ellipse cx={0} cy={-470} rx={215} ry={32} fill="#3A2D7A" stroke={TINTA} strokeWidth={L} />
    <path d={`M -130 -476 Q -60 -620 ${30 + Math.sin(g / 12) * 10} -760 Q 40 -640 130 -476 Z`} fill="#4A3A99" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
    {[[-40, -560], [30, -640], [60, -520]].map(([x, y], k) => (
      <path key={k} transform={`translate(${x} ${y}) scale(1.2)`} fill="#FFD23F" d="M 0 -12 L 4 -4 L 12 -4 L 6 2 L 8 11 L 0 6 L -8 11 L -6 2 L -12 -4 L -4 -4 Z" />))}
  </g>
);

// ---------- frente (delante de la cara) ----------
const Escafandra: Capa = ({g}) => (
  <g>
    <circle cx={0} cy={-340} r={292} fill="#BFE6FF" opacity={0.16} />
    <circle cx={0} cy={-340} r={292} fill="none" stroke="#9AA6B8" strokeWidth={16} />
    <circle cx={0} cy={-340} r={292} fill="none" stroke={TINTA} strokeWidth={5} />
    <path d="M -210 -490 Q -150 -590 -40 -615" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.75} />
    <path d="M -238 -420 Q -236 -440 -228 -458" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
    <path d={`M 150 ${-170 + Math.sin(g / 15) * 4} Q 210 -230 235 -300`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />
    <path d="M -250 -110 Q 0 -40 250 -110" stroke="#9AA6B8" strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M -250 -110 Q 0 -40 250 -110" stroke={TINTA} strokeWidth={5} fill="none" />
  </g>
);
const MascaraBuceo: Capa = () => (
  <g>
    <path d="M -190 -380 L 190 -380" stroke="#2B2B33" strokeWidth={26} />
    <rect x={-150} y={-450} width={300} height={150} rx={60} fill="#7FD3F5" opacity={0.35} stroke="#2E5D8C" strokeWidth={16} />
    <rect x={-150} y={-450} width={300} height={150} rx={60} fill="none" stroke={TINTA} strokeWidth={5} />
    <path d="M -110 -430 Q -60 -444 -20 -430" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M 170 -420 L 200 -420 Q 214 -420 214 -440 L 214 -610 Q 214 -630 236 -630" stroke="#F28A1F" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M 170 -420 L 200 -420 Q 214 -420 214 -440 L 214 -610 Q 214 -630 236 -630" stroke={TINTA} strokeWidth={4} fill="none" />
  </g>
);
const GafasSol: Capa = () => (
  <g>
    <path d="M -30 -384 Q 0 -400 30 -384" stroke={TINTA} strokeWidth={10} fill="none" />
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M ${s * 26} -410 L ${s * 140} -410 Q ${s * 140} -330 ${s * 84} -330 Q ${s * 26} -330 ${s * 26} -410 Z`} fill="#1A1A24" stroke={TINTA} strokeWidth={6} />
        <path d={`M ${s * 50} -398 L ${s * 80} -398`} stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
      </g>))}
  </g>
);
const Antifaz: (color: string) => Capa = (color) => () => (
  <path fillRule="evenodd" fill={color} stroke={TINTA} strokeWidth={6}
    d="M -190 -400 Q -120 -450 0 -420 Q 120 -450 190 -400 Q 175 -330 110 -320 Q 40 -330 0 -350 Q -40 -330 -110 -320 Q -175 -330 -190 -400 Z
       M -110 -400 a 38 30 0 1 0 0.1 0 Z M 18 -400 a 38 30 0 1 0 0.1 0 Z" />
);
const ParchePirata: Capa = () => (
  <g>
    <path d="M -190 -470 L 180 -330" stroke={TINTA} strokeWidth={8} />
    <ellipse cx={64} cy={-372} rx={58} ry={64} fill="#1A1A24" stroke={TINTA} strokeWidth={6} />
  </g>
);
const GafasLab: Capa = () => (
  <g>
    <path d="M -170 -478 L 170 -478" stroke="#3A6F8F" strokeWidth={18} />
    <rect x={-140} y={-512} width={280} height={66} rx={24} fill="#BFE6FF" opacity={0.6} stroke="#3A6F8F" strokeWidth={10} />
  </g>
);

// ---------- espalda (detrás del cuerpo) ----------
const MochilaEspacial: Capa = () => (
  <g>
    <rect x={-222} y={-480} width={444} height={330} rx={40} fill="#E9ECF1" stroke={TINTA} strokeWidth={L} />
    <rect x={-222} y={-200} width={444} height={40} fill="#C9CED8" stroke={TINTA} strokeWidth={6} />
    <circle cx={-200} cy={-430} r={16} fill="#D63A2F" stroke={TINTA} strokeWidth={5} />
    <circle cx={200} cy={-430} r={16} fill="#3BA55D" stroke={TINTA} strokeWidth={5} />
  </g>
);
const Bombonas: (color: string) => Capa = (color) => () => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s}>
        <rect x={s * 150 - 52} y={-560} width={104} height={420} rx={52} fill={color} stroke={TINTA} strokeWidth={L} />
        <rect x={s * 150 - 20} y={-590} width={40} height={40} rx={8} fill="#6B6F7A" stroke={TINTA} strokeWidth={6} />
        <path d={`M ${s * 150 - 34} -520 L ${s * 150 - 34} -200`} stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
      </g>))}
  </g>
);
const MochilaExplorador: Capa = () => (
  <g>
    <rect x={-215} y={-470} width={430} height={320} rx={50} fill="#4F6B3A" stroke={TINTA} strokeWidth={L} />
    <rect x={-170} y={-575} width={340} height={92} rx={46} fill="#B9633A" stroke={TINTA} strokeWidth={L} />
    <path d="M -110 -575 L -110 -483 M 110 -575 L 110 -483" stroke="#5A3420" strokeWidth={12} />
    <path d="M -110 -575 L -110 -483 M 110 -575 L 110 -483" stroke={TINTA} strokeWidth={3} />
  </g>
);
const Capa_: (color: string, forro: string) => Capa = (color, forro) => ({g}) => {
  const v = Math.sin(g / 9) * 22;
  return (
    <g>
      <path d={`M -150 -262 Q -250 -120 ${-280 + v} 0 L ${280 + v} 0 Q 250 -120 150 -262 Z`} fill={forro} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
      <path d={`M -150 -262 Q -235 -120 ${-260 + v} -10 Q 0 ${10 + v * 0.4} ${260 + v} -10 Q 235 -120 150 -262 Z`} fill={color} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
    </g>);
};

// ---------- catálogo de trajes ----------
export const TRAJES: Record<TrajeCompleto, DefTraje> = {
  astronauta: {
    espalda: MochilaEspacial, frente: Escafandra, antena: -610, tapaCasco: true,
    cuerpo: () => (<g><Prenda color="#EEF1F5" sombra="#D5DAE3" /><Parche x={-100} y={-160} />
      <rect x={40} y={-185} width={110} height={60} rx={10} fill="#C9CED8" stroke={TINTA} strokeWidth={5} />
      {[0, 1, 2].map((k) => <circle key={k} cx={62 + k * 33} cy={-155} r={9} fill={['#D63A2F', '#F2C14E', '#3BA55D'][k]} />)}</g>),
    colores: {extremidades: '#EEF1F5', guantes: '#C9CED8', zapatos: '#9AA6B8'},
  },
  minero: {
    cabeza: CascoMinero, lampara: [0, -512],
    cuerpo: () => (<g><Prenda color="#E8742A" sombra="#C95E1C" /><Reflectante ys={[-165, -128]} /><Panuelo color="#C8323A" /></g>),
    colores: {extremidades: '#E8742A', guantes: '#F2C14E', zapatos: '#3A2A1A'},
  },
  explorador: {
    sombrero: 'salacot', espalda: MochilaExplorador,
    cuerpo: () => (<g><Prenda color="#A88D5C" sombra="#8E7449" /><path d="M -46 -205 L -46 60 M 46 -205 L 46 60" stroke="#6B5530" strokeWidth={8} />
      <Bolsillo x={-120} y={-180} color="#B89D6C" /><Bolsillo x={120} y={-180} color="#B89D6C" /><Panuelo color="#3F7F5A" /></g>),
    colores: {extremidades: '#A88D5C', zapatos: '#5A3A20'},
  },
  chubasquero: {
    cabeza: Capucha('#F7C824'), antena: -650,
    cuerpo: () => (<g><Prenda color="#F7C824" sombra="#DDAE12" /><Botones x={-20} y0={-180} n={3} color="#1F1F28" /><Bolsillo x={110} y={-160} color="#F2BE1A" /></g>),
    colores: {extremidades: '#F7C824', guantes: '#F7C824', zapatos: '#3E7D3A'},
  },
  buzo: {
    frente: MascaraBuceo, espalda: Bombonas('#F2C14E'),
    cuerpo: () => (<g><Prenda color="#23262E" y={-215} /><path d="M -280 -150 L 280 -150" stroke="#2E9CCA" strokeWidth={14} /></g>),
    colores: {extremidades: '#23262E', guantes: '#23262E', zapatos: '#F2C14E'},
  },
  piloto: {
    cabeza: GorraPlato('#1F2A44', '#111827', '#F2C14E'),
    cuerpo: () => (<g><Prenda color="#F7F7F2" /><Solapas color="#1F2A44" /><Corbata color="#111827" />
      <path d="M -190 -150 L -110 -150 M 110 -150 L 190 -150" stroke="#F2C14E" strokeWidth={10} /></g>),
    colores: {extremidades: '#1F2A44', zapatos: '#111'},
  },
  azafata: {
    cabeza: Pillbox,
    cuerpo: () => (<g><Prenda color="#F7F7F2" /><Solapas color="#C8323A" abierta={30} /><Panuelo color="#2E8BC0" /></g>),
    colores: {extremidades: '#C8323A', zapatos: '#1F1F28'},
  },
  bombero: {
    cabeza: CascoBombero, espalda: Bombonas('#C9CED8'),
    cuerpo: () => (<g><Prenda color="#C9A227" sombra="#A8861A" /><Reflectante ys={[-160, -120]} /><path d="M 0 -205 L 0 60" stroke="#6B5A12" strokeWidth={8} /></g>),
    colores: {extremidades: '#C9A227', guantes: '#3A3A42', zapatos: '#1F1F28'},
  },
  medico: {
    cabeza: GorroQuirofano,
    cuerpo: () => (<g><Prenda color="#6CC5AE" sombra="#4FA690" />
      <path d="M -60 -205 L 0 -150 L 60 -205" stroke={TINTA} strokeWidth={6} fill="none" />
      <path d="M -120 -205 Q -140 -110 -40 -100" stroke="#3A3A42" strokeWidth={9} fill="none" />
      <circle cx={-34} cy={-100} r={16} fill="#C9CED8" stroke={TINTA} strokeWidth={5} /></g>),
    colores: {extremidades: '#6CC5AE', guantes: '#BFE6FF', zapatos: '#F7F7F2'},
  },
  cientifico: {
    frente: GafasLab,
    cuerpo: () => (<g><Prenda color="#6FA8DC" /><Solapas color="#FAFAF7" abierta={40} />
      <Bolsillo x={150} y={-165} color="#F0F0EA" w={56} />
      {[0, 1, 2].map((k) => <rect key={k} x={134 + k * 14} y={-190} width={7} height={34} rx={3} fill={['#D63A2F', '#2E8BC0', '#3BA55D'][k]} />)}</g>),
    colores: {extremidades: '#FAFAF7', zapatos: '#3A3A42'},
  },
  cocinero: {
    cabeza: GorroChef, antena: -760,
    cuerpo: () => (<g><Prenda color="#FAFAF7" sombra="#E4E4DC" /><Botones x={-50} y0={-185} n={3} color="#3A3A42" /><Botones x={50} y0={-185} n={3} color="#3A3A42" />
      <Panuelo color="#D63A2F" /></g>),
    colores: {extremidades: '#FAFAF7', zapatos: '#1F1F28'},
  },
  granjero: {
    sombrero: 'paja',
    cuerpo: ({id}) => (<g>
      <defs><pattern id={`cuadros-${id}`} width={40} height={40} patternUnits="userSpaceOnUse">
        <rect width={40} height={40} fill="#C8323A" /><rect width={20} height={40} fill="#A3262D" opacity={0.6} /><rect width={40} height={20} fill="#A3262D" opacity={0.6} />
      </pattern></defs>
      <rect x={-280} y={COSTURA} width={560} height={260} fill={`url(#cuadros-${id})`} />
      <path d="M -110 -205 L -110 60 L 110 60 L 110 -205 Z" fill="#3F6FA8" stroke={TINTA} strokeWidth={6} />
      <path d="M -110 -205 L -150 -280 M 110 -205 L 150 -280" stroke="#3F6FA8" strokeWidth={20} />
      <circle cx={-90} cy={-190} r={9} fill="#F2C14E" /><circle cx={90} cy={-190} r={9} fill="#F2C14E" />
      <Bolsillo x={0} y={-170} color="#4A7EBA" /></g>),
    colores: {extremidades: '#3F6FA8', zapatos: '#5A3A20'},
  },
  invierno: {
    cabeza: GorroLana, antena: -680,
    cuerpo: ({g}) => (<g><Prenda color="#2E5D8C" sombra="#234A70" /><Botones x={0} y0={-170} n={3} color="#F3EBDD" />
      <path d="M -190 -215 Q 0 -170 190 -215 L 190 -180 Q 0 -140 -190 -180 Z" fill="#D9443A" stroke={TINTA} strokeWidth={6} />
      <path d={`M 90 -180 Q ${110 + Math.sin(g / 7) * 14} -110 ${100 + Math.sin(g / 7) * 26} -40 L ${140 + Math.sin(g / 7) * 26} -46 Q ${150 + Math.sin(g / 7) * 14} -120 130 -184 Z`}
        fill="#D9443A" stroke={TINTA} strokeWidth={6} /></g>),
    colores: {extremidades: '#2E5D8C', guantes: '#D9443A', zapatos: '#4A3020'},
  },
  playa: {
    frente: GafasSol,
    cuerpo: () => (<g><Prenda color="#2EB5A0" />
      {[[-150, -150], [-60, -110], [40, -170], [130, -120], [-20, -60], [170, -70]].map(([x, y], k) => (
        <g key={k} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={14 * Math.cos(a * Math.PI / 180)} cy={14 * Math.sin(a * Math.PI / 180)} r={10} fill="#FFD23F" />)}<circle r={7} fill="#FF7A9C" /></g>))}
      <path d="M -50 -205 L 0 -150 L 50 -205" stroke={TINTA} strokeWidth={6} fill="#F7F7F2" /></g>),
    colores: {zapatos: '#FF7A9C'},
  },
  policia: {
    cabeza: GorraPlato('#1F3A6E', '#111827', '#F2C14E'),
    cuerpo: () => (<g><Prenda color="#2D4F8C" /><Corbata color="#111827" />
      <path d="M -130 -170 L -100 -180 L -70 -170 L -76 -130 L -100 -116 L -124 -130 Z" fill="#F2C14E" stroke={TINTA} strokeWidth={5} /></g>),
    colores: {extremidades: '#2D4F8C', zapatos: '#111'},
  },
  detective: {
    cabeza: Fedora,
    cuerpo: () => (<g><Prenda color="#2E2620" /><Solapas color="#C9A86A" abierta={60} /><Botones x={-90} y0={-150} n={2} color="#5A4A30" /><Botones x={90} y0={-150} n={2} color="#5A4A30" /></g>),
    colores: {extremidades: '#C9A86A', guantes: '#5A4A30', zapatos: '#3A2A1A'},
  },
  pirata: {
    cabeza: Bicornio, frente: ParchePirata,
    cuerpo: () => (<g><Prenda color="#F4EEDC" /><Solapas color="#A3262D" abierta={56} />
      {[-160, -130].map((y) => <path key={y} d={`M -56 ${y} L 56 ${y}`} stroke="#3A2A1A" strokeWidth={6} />)}</g>),
    colores: {extremidades: '#A3262D', zapatos: '#2E2620'},
  },
  rey: {
    cabeza: Corona, espalda: Capa_('#B3261E', '#7A1A14'),
    cuerpo: () => (<g><Prenda color="#B3261E" /><path d="M -280 -205 L 280 -205 L 280 -180 L -280 -180 Z" fill="#F7F7F2" />
      {[-200, -120, -40, 40, 120, 200].map((x) => <circle key={x} cx={x} cy={-193} r={5} fill={TINTA} />)}</g>),
    colores: {extremidades: '#B3261E', zapatos: '#F2C14E'},
  },
  obrero: {
    cabeza: CascoObra,
    cuerpo: () => (<g><Prenda color="#4A6FA5" /><path d="M -280 -205 L -60 -205 L -60 60 L -280 60 Z M 280 -205 L 60 -205 L 60 60 L 280 60 Z" fill="#FF7A1A" />
      <Reflectante ys={[-150]} /></g>),
    colores: {extremidades: '#4A6FA5', guantes: '#F2C14E', zapatos: '#5A3A20'},
  },
  deportista: {
    cuerpo: () => (<g><Prenda color="#2EB55A" /><Numero n="10" color="#fff" />
      <rect x={-190} y={-498} width={380} height={32} fill="#F7F7F2" /><path d="M -190 -482 L 190 -482" stroke="#D63A2F" strokeWidth={8} /></g>),
    colores: {extremidades: '#2EB55A', zapatos: '#F7F7F2'},
  },
  superheroe: {
    espalda: Capa_('#D63A2F', '#8E2018'), frente: Antifaz('#1F3A6E'),
    cuerpo: () => (<g><Prenda color="#1F4E9E" />
      <path d="M -60 -180 L 60 -180 L 0 -100 Z" fill="#F2C14E" stroke={TINTA} strokeWidth={6} />
      <rect x={-280} y={-118} width={560} height={22} fill="#F2C14E" /></g>),
    colores: {extremidades: '#1F4E9E', guantes: '#D63A2F', zapatos: '#D63A2F'},
  },
  mago: {
    cabeza: SombreroMago, antena: -700, espalda: Capa_('#4A3A99', '#2A1F5C'),
    cuerpo: () => (<g><Prenda color="#4A3A99" />
      {[[-140, -150], [100, -170], [20, -110]].map(([x, y], k) => <path key={k} transform={`translate(${x} ${y})`} fill="#FFD23F" d="M 0 -10 L 3 -3 L 10 -3 L 5 2 L 7 10 L 0 5 L -7 10 L -5 2 L -10 -3 L -3 -3 Z" />)}</g>),
    colores: {extremidades: '#4A3A99', zapatos: '#2A1F5C'},
  },
};
export const esTrajeCompleto = (t?: string): t is TrajeCompleto => !!t && t in TRAJES;

// ---------- accesorios de mano (en la posición del guante, girados con el brazo) ----------
export const Accesorio: React.FC<{tipo: AccesorioMano; x: number; y: number; ang: number; g: number; lado: 1 | -1}> = ({tipo, x, y, ang, g, lado}) => {
  // la mayoría se pintan «hacia delante» desde la mano; paraguas y bastón son verticales (no giran con el brazo)
  if (tipo === 'paraguas') return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M 0 30 L 0 -330" stroke="#3A2A1A" strokeWidth={10} />
      <path d="M 0 30 Q 0 54 -22 50" stroke="#3A2A1A" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M -230 -300 Q 0 -470 230 -300 Q 190 -320 153 -300 Q 115 -322 77 -300 Q 38 -322 0 -300 Q -38 -322 -77 -300 Q -115 -322 -153 -300 Q -190 -320 -230 -300 Z"
        fill="#D63A2F" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
      <path d="M 0 -300 Q 10 -380 0 -420 M -115 -310 Q -90 -390 -40 -415 M 115 -310 Q 90 -390 40 -415" stroke="#A3262D" strokeWidth={6} fill="none" />
    </g>);
  if (tipo === 'baston') return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M 0 -30 L ${lado * 18} ${-y + 4}`} stroke="#6B4A2A" strokeWidth={18} strokeLinecap="round" />
      <path d={`M 0 -30 L ${lado * 18} ${-y + 4}`} stroke={TINTA} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
      <path d="M -6 -40 Q 0 -70 26 -66" stroke="#6B4A2A" strokeWidth={18} fill="none" strokeLinecap="round" />
    </g>);
  if (tipo === 'bandera') return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M 0 40 L 0 -300" stroke="#3A3A42" strokeWidth={10} strokeLinecap="round" />
      <path d={`M 0 -300 Q ${lado * 70} ${-320 + Math.sin(g / 5) * 14} ${lado * 150} -300 L ${lado * 150} -200 Q ${lado * 70} ${-220 + Math.sin(g / 5 + 1) * 14} 0 -200 Z`}
        fill="#F7F7F2" stroke={TINTA} strokeWidth={6} />
      <circle cx={lado * 75} cy={-250} r={22} fill="#D63A2F" />
    </g>);
  const pieza = (() => {
    switch (tipo) {
      case 'linterna': return (
        <g>
          <rect x={10} y={-17} width={92} height={34} rx={10} fill="#3A3A42" stroke={TINTA} strokeWidth={6} />
          <path d="M 98 -26 L 132 -34 L 132 34 L 98 26 Z" fill="#5A5A66" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={132} cy={0} rx={9} ry={32} fill="#FFF3B0" stroke={TINTA} strokeWidth={4} />
          <rect x={40} y={-24} width={18} height={10} rx={3} fill="#D63A2F" />
        </g>);
      case 'mapa': return (
        <g transform="rotate(-80)">
          <path d="M -70 -110 L -24 -96 L 24 -110 L 70 -96 L 70 40 L 24 26 L -24 40 L -70 26 Z" fill="#F4E9C8" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -24 -96 L -24 40 M 24 -110 L 24 26" stroke="#C9B88E" strokeWidth={4} />
          <path d="M -52 10 Q -20 -40 10 -20 T 46 -70" stroke="#D63A2F" strokeWidth={5} fill="none" strokeDasharray="10 8" />
          <path d="M 38 -80 L 54 -64 M 54 -80 L 38 -64" stroke="#D63A2F" strokeWidth={6} strokeLinecap="round" />
        </g>);
      case 'brujula': return (
        <g transform="translate(40 0)">
          <circle r={40} fill="#C9A227" stroke={TINTA} strokeWidth={6} />
          <circle r={30} fill="#F7F7F2" stroke={TINTA} strokeWidth={4} />
          <g transform={`rotate(${-ang + Math.sin(g / 6) * 18})`}>
            <path d="M 0 -24 L 7 0 L -7 0 Z" fill="#D63A2F" /><path d="M 0 24 L 7 0 L -7 0 Z" fill="#3A3A42" />
          </g>
        </g>);
      case 'cinta': return (
        <g transform="translate(46 0)">
          <circle r={44} fill="#B8BEC8" stroke={TINTA} strokeWidth={6} />
          <circle r={20} fill="#8A6A4A" stroke={TINTA} strokeWidth={5} />
          <path d="M 30 32 L 90 52 L 80 70 L 24 46 Z" fill="#B8BEC8" stroke={TINTA} strokeWidth={5} />
        </g>);
      case 'calcetin': return (
        <g transform={`rotate(${90 - ang + Math.sin(g / 7) * 10})`}>
          <path d="M -18 20 L -18 110 Q -18 150 26 150 L 60 150 Q 80 150 80 130 Q 80 112 60 112 L 20 112 L 20 20 Z" fill="#9AA6B8" stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
          <rect x={-22} y={12} width={46} height={22} fill="#D63A2F" stroke={TINTA} strokeWidth={5} />
        </g>);
      case 'walkie': return (
        <g transform="rotate(-80)">
          <rect x={-28} y={-120} width={56} height={110} rx={10} fill="#2B2B33" stroke={TINTA} strokeWidth={6} />
          <path d="M 14 -120 L 14 -180" stroke="#2B2B33" strokeWidth={12} strokeLinecap="round" />
          <rect x={-18} y={-104} width={36} height={26} rx={4} fill="#7CF5C8" />
          <circle cx={0} cy={-48} r={6} fill={g % 20 < 10 ? '#D63A2F' : '#5A1A1A'} />
        </g>);
      case 'cuerda': return (
        <g transform="translate(36 10)">
          {[34, 26, 18].map((r) => <ellipse key={r} rx={r + 12} ry={r} fill="none" stroke="#C9A86A" strokeWidth={10} />)}
          <path d={`M 30 20 Q 50 ${90 + Math.sin(g / 6) * 10} 20 150`} stroke="#C9A86A" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>);
      case 'lupa': return (
        <g>
          <path d="M 10 0 L 70 0" stroke="#6B4A2A" strokeWidth={18} strokeLinecap="round" />
          <circle cx={118} cy={0} r={50} fill="#BFE6FF" opacity={0.45} stroke="#3A3A42" strokeWidth={12} />
          <path d="M 96 -24 Q 108 -34 124 -32" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>);
      case 'llave': return (
        <g>
          <path d="M 10 0 L 110 0" stroke="#9AA6B8" strokeWidth={22} strokeLinecap="round" />
          <path d="M 110 0 m -6 -34 a 34 34 0 1 1 0 68 L 128 10 L 128 -10 Z" fill="#9AA6B8" stroke={TINTA} strokeWidth={5} />
        </g>);
      case 'antorcha': return (
        <g>
          <path d="M 0 10 L 110 -10" stroke="#6B4A2A" strokeWidth={20} strokeLinecap="round" />
          <path d={`M 120 -14 Q ${150 + Math.sin(g / 2) * 10} -60 ${130 + Math.sin(g / 3) * 8} -120 Q 110 -60 96 -40 Q 92 -20 120 -14 Z`} fill="#FF8A1F" stroke={TINTA} strokeWidth={5} />
          <path d={`M 118 -22 Q ${132 + Math.sin(g / 2) * 6} -50 ${122 + Math.sin(g / 3) * 5} -84 Q 108 -50 106 -36 Z`} fill="#FFE58A" />
        </g>);
      case 'nota': return (
        <g transform={`rotate(${-ang - 8 + Math.sin(g / 9) * 4}) translate(30 -60)`}>
          <rect x={-60} y={-80} width={120} height={150} rx={4} fill="#FFFDF2" stroke={TINTA} strokeWidth={6} />
          {[-50, -28, -6, 16, 38].map((yy) => <path key={yy} d={`M -42 ${yy} Q -10 ${yy - 5} 12 ${yy} T 42 ${yy}`} stroke="#D63A2F" strokeWidth={5} fill="none" />)}
        </g>);
      default: return null;
    }
  })();
  return <g transform={`translate(${x} ${y}) rotate(${ang})`}>{pieza}</g>;
};

// ---------- estados ----------
const sem = (k: number) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// manchas pseudoaleatorias fijas dentro del cuerpo
const MANCHAS = Array.from({length: 18}, (_, k) => ({x: -150 + sem(k) * 300, y: -470 + sem(k + 40) * 340, r: 16 + sem(k + 80) * 30}));

// color mezclado (hex) para teñir extremidades y cuerpo con los estados
export const mezclaHex = (a: string, b: string, t: number) => {
  const p = (h: string) => { const v = h.replace('#', ''); const n = v.length === 3 ? v.split('').map((c) => c + c).join('') : v; return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)); };
  const [x, y] = [p(a), p(b)];
  if (x.some(isNaN) || y.some(isNaN)) return a;
  return '#' + x.map((c, i) => Math.round(c + (y[i] - c) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join('');
};
// el diseño teñido por estados y traje
export const vestirDiseno = (D: Diseno, v?: VestActivo): Diseno => {
  if (!v) return D;
  const def = esTrajeCompleto(v.traje) ? TRAJES[v.traje] : undefined;
  let out: Diseno = def?.colores ? {...D, ...def.colores} : D;
  const e = v.estados ?? {};
  const tz = e.tiznado ?? 0, ba = e.barro ?? 0, fr = e.frio ?? 0, qu = e.quemado ?? 0, mo = e.mojado ?? 0;
  if (tz || ba || fr || qu || mo) {
    const tinte = (c: string) => {
      let r = c;
      if (tz) r = mezclaHex(r, '#3A3640', 0.38 * tz);
      if (ba) r = mezclaHex(r, '#6B4A2A', 0.22 * ba);
      if (fr) r = mezclaHex(r, '#9FD3F0', 0.25 * fr);
      if (qu) r = mezclaHex(r, '#E2553F', 0.22 * qu);
      if (mo) r = mezclaHex(r, '#1B1530', 0.12 * mo);
      return r;
    };
    out = {...out, color: tinte(out.color), sombra: tinte(out.sombra), extremidades: tinte(out.extremidades),
      zapatos: ba ? mezclaHex(tinte(out.zapatos), '#5A3A1A', 0.5 * ba) : tinte(out.zapatos)};
  }
  return out;
};

// capa de estados dentro del recorte del cuerpo (después de la ropa, antes de ojos y boca)
export const EstadosCuerpo: React.FC<{e: Estados; g: number}> = ({e, g}) => {
  const tz = e.tiznado ?? 0, ba = e.barro ?? 0, ro = e.roto ?? 0, qu = e.quemado ?? 0, mo = e.mojado ?? 0, bb = e.barba ?? 0;
  return (
    <g>
      {tz > 0 && MANCHAS.map((m, k) => (k / MANCHAS.length < tz + 0.15 ? <circle key={k} cx={m.x} cy={m.y} r={m.r} fill="#2A2630" opacity={0.42 * tz} /> : null))}
      {ba > 0 && MANCHAS.slice(0, 12).map((m, k) => (
        <ellipse key={`b${k}`} cx={m.x * 1.1} cy={-200 + sem(k + 7) * 120} rx={m.r * 1.4} ry={m.r} fill="#6B4A2A" opacity={Math.min(1, ba * 1.2) * (k / 12 < ba + 0.2 ? 0.75 : 0)} />))}
      {qu > 0 && <>
        <ellipse cx={-118} cy={-300} rx={60} ry={34} fill="#FF4A3A" opacity={0.45 * qu} />
        <ellipse cx={118} cy={-300} rx={60} ry={34} fill="#FF4A3A" opacity={0.45 * qu} />
        <ellipse cx={0} cy={-470} rx={130} ry={40} fill="#FF6A4A" opacity={0.3 * qu} />
      </>}
      {mo > 0 && <>
        <rect x={-300} y={-600} width={600} height={620} fill="#3A5A8C" opacity={0.12 * mo} />
        {[-110, -40, 60, 130].map((x, k) => <path key={x} d={`M ${x} ${-460 + k * 20} Q ${x + 6} ${-380 + k * 10} ${x} -320`} stroke="#fff" strokeWidth={7} opacity={0.45 * mo} fill="none" strokeLinecap="round" />)}
      </>}
      {ro > 0 && [[-140, -170, 0.3], [110, -130, 0.55], [-30, -120, 0.8]].map(([x, y, umbral], k) => (ro >= (umbral as number) - 0.25 ? (
        <path key={k} transform={`translate(${x} ${y})`} fill="#1B1530" opacity={0.85}
          d="M -34 -6 L -18 -22 L -4 -8 L 10 -26 L 30 -6 L 18 10 L 32 24 L 4 18 L -14 30 L -22 12 Z" />) : null))}
      {bb > 0 && Array.from({length: Math.round(46 * bb)}, (_, k) => {
        const an = Math.PI * (0.15 + 0.7 * sem(k + 3)), r = 70 + sem(k + 9) * 60;
        return <circle key={`p${k}`} cx={Math.cos(an) * r * 1.35} cy={-262 + Math.sin(an) * r * 0.75 + 10} r={4.5} fill="#2A2630" opacity={0.75} />;
      })}
    </g>
  );
};

// capa de estados fuera del recorte (hojas, pelos, sudor, vaho, gotas que caen); antena = punta de la antena si la hay
export const EstadosFuera: React.FC<{e: Estados; g: number; boca: [number, number]}> = ({e, g, boca}) => {
  const ho = e.hojas ?? 0, de = e.despeinado ?? 0, su = e.sudor ?? 0, fr = e.frio ?? 0, mo = e.mojado ?? 0;
  const hoja = (x: number, y: number, r: number, c: string) => (
    <path transform={`translate(${x} ${y}) rotate(${r})`} d="M 0 0 Q 30 -26 64 0 Q 30 26 0 0 Z M 0 0 L 64 0" fill={c} stroke={TINTA} strokeWidth={5} />);
  return (
    <g>
      {de > 0 && [-70, -20, 30, 80].slice(0, Math.max(1, Math.round(4 * de))).map((x, k) => (
        <path key={x} d={`M ${x} -492 q ${-14 + k * 10} -40 ${10 + Math.sin(g / 6 + k) * 8} -60 q -8 24 6 30`} stroke={TINTA} strokeWidth={9} fill="none" strokeLinecap="round" />))}
      {ho > 0 && <g>
        {hoja(-110, -490, -40, '#4F9A3A')}
        {ho > 0.3 && hoja(30, -505, -150, '#6CB34A')}
        {ho > 0.6 && hoja(90, -470, -10, '#3F7F2E')}
        {ho > 0.8 && <path d="M -40 -500 L -10 -570 L 10 -540 M -10 -570 L -30 -600" stroke="#6B4A2A" strokeWidth={8} fill="none" strokeLinecap="round" />}
      </g>}
      {su > 0 && [0, 1, 2].map((k) => {
        const c = (g + k * 11) % 30, t = c / 30, s = k % 2 ? 1 : -1;
        return t < su + 0.2 ? <path key={k} transform={`translate(${s * (170 + t * 70)} ${-440 + t * t * 160 - k * 20}) scale(${1 - t * 0.4})`}
          d="M 0 -18 Q 12 0 0 10 Q -12 0 0 -18 Z" fill="#9FE0FF" stroke={TINTA} strokeWidth={4} opacity={1 - t} /> : null;
      })}
      {mo > 0 && [-120, 10, 130].map((x, k) => {
        const t = ((g + k * 13) % 26) / 26;
        return <ellipse key={x} cx={x} cy={-110 + t * 120} rx={7} ry={11} fill="#7FD3F5" stroke={TINTA} strokeWidth={3} opacity={mo * (1 - t)} />;
      })}
      {fr > 0 && (() => {
        const c = g % 44, t = c / 44;
        return t < 0.6 ? <g opacity={fr * (1 - t / 0.6)}>
          {[0, 1, 2].map((k) => <circle key={k} cx={boca[0] + 30 + t * 140 + k * 26} cy={boca[1] - 10 - t * 50 - k * 8} r={16 + t * 30 + k * 6} fill="#FFFFFF" opacity={0.7} />)}
        </g> : null;
      })()}
    </g>
  );
};

// ojeras (cansado): se pintan sobre la cara, bajo los ojos
export const Ojeras: React.FC<{v: number}> = ({v}) => (
  <g opacity={Math.min(1, v * 1.2)}>
    {[-1, 1].map((s) => <path key={s} d={`M ${s * 64 - 40} -300 Q ${s * 64} -284 ${s * 64 + 40} -300`} stroke="#6A4A8A" strokeWidth={8} fill="none" strokeLinecap="round" />)}
  </g>
);

// nube de cambio de traje (los primeros 14 fotogramas)
export const NubeCambio: React.FC<{a: number}> = ({a}) => {
  if (a > 14) return null;
  const t = a / 14;
  return (
    <g opacity={1 - t * t}>
      {Array.from({length: 9}, (_, k) => {
        const an = (k / 9) * Math.PI * 2 + t;
        const r = 140 + 140 * t;
        return <circle key={k} cx={Math.cos(an) * r} cy={-300 + Math.sin(an) * r * 0.9} r={70 * (1 - t * 0.5)} fill="#F4F1EA" stroke={TINTA} strokeWidth={6} />;
      })}
      {a < 6 && <path d="M -40 -560 L 0 -620 L 40 -560 M 160 -420 L 230 -440 M -160 -420 L -230 -440" stroke="#FFD23F" strokeWidth={12} strokeLinecap="round" />}
    </g>
  );
};

// ---------- pantallas de Bit (sustituyen a los ojos; la boca sigue hablando) ----------
// zona de pantalla del robot: x -125..125, y -470..-295
export const PantallaBit: React.FC<{p: PantallaActiva; g: number}> = ({p, g}) => {
  const VERDE = '#7CF5C8', ROJO = '#FF4A4A', AMBAR = '#FFC94A';
  const t = Math.min(1, p.a / Math.max(1, p.dur));
  const cx = 0, cy = -382;
  const txt = (s: string, y: number, size = 34, c = VERDE) => (
    <text x={cx} y={y} textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight={900} fontSize={size} fill={c}>{s}</text>);
  let cont: React.ReactNode = null;
  switch (p.modo) {
    case 'gps': {
      const px = -70 + t * 120, py = 20 - Math.sin(t * 3) * 30;
      cont = (<g>
        {[-90, -45, 0, 45, 90].map((x) => <path key={x} d={`M ${cx + x} -460 L ${cx + x} -305`} stroke={VERDE} strokeWidth={2} opacity={0.35} />)}
        {[-440, -400, -360, -320].map((y) => <path key={y} d={`M -120 ${y} L 120 ${y}`} stroke={VERDE} strokeWidth={2} opacity={0.35} />)}
        <path d="M -100 -330 Q -40 -360 -10 -410 T 90 -440" stroke={AMBAR} strokeWidth={5} fill="none" strokeDasharray="10 8" />
        <circle cx={px} cy={cy + py} r={10 + Math.sin(g / 3) * 3} fill={ROJO} />
        <circle cx={px} cy={cy + py} r={22 + (g % 20)} fill="none" stroke={ROJO} strokeWidth={3} opacity={1 - (g % 20) / 20} />
        {p.texto && txt(p.texto, -312, 22, VERDE)}
      </g>);
      break;
    }
    case 'brujula': {
      const ang = (p.valor ?? 0) + Math.sin(g / 5) * 10 * (1 - t);
      cont = (<g>
        <circle cx={cx} cy={cy} r={72} fill="none" stroke={VERDE} strokeWidth={5} />
        {['N', 'E', 'S', 'O'].map((c, k) => <text key={c} x={cx + Math.sin(k * Math.PI / 2) * 56} y={cy - Math.cos(k * Math.PI / 2) * 56 + 9} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={24} fill={VERDE}>{c}</text>)}
        <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
          <path d="M 0 -48 L 10 0 L -10 0 Z" fill={ROJO} /><path d="M 0 48 L 10 0 L -10 0 Z" fill={VERDE} />
        </g>
      </g>);
      break;
    }
    case 'radar': {
      const an = (g * 9) % 360;
      cont = (<g>
        {[30, 55, 80].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={VERDE} strokeWidth={2} opacity={0.5} />)}
        <path d={`M ${cx} ${cy} L ${cx + 80 * Math.cos(an * Math.PI / 180)} ${cy + 80 * Math.sin(an * Math.PI / 180)}`} stroke={VERDE} strokeWidth={5} />
        {[[40, -30], [-50, 20], [20, 55]].map(([x, y], k) => {
          const b = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
          const d = (an - b + 360) % 360;
          return <circle key={k} cx={cx + x} cy={cy + y} r={8} fill={k === 0 ? ROJO : VERDE} opacity={Math.max(0.15, 1 - d / 200)} />;
        })}
        {p.texto && txt(p.texto, -312, 22, VERDE)}
      </g>);
      break;
    }
    case 'co2': {
      const v = (p.valor ?? 100) * t; // % del máximo
      const alarma = v >= 70;
      const parpadeo = alarma && g % 12 < 6;
      cont = (<g>
        {txt('CO₂', -425, 34, alarma ? ROJO : VERDE)}
        <rect x={-100} y={-400} width={200} height={34} rx={8} fill="none" stroke={alarma ? ROJO : VERDE} strokeWidth={4} />
        <rect x={-96} y={-396} width={192 * Math.min(1, v / 100)} height={26} rx={5} fill={v < 40 ? VERDE : v < 70 ? AMBAR : ROJO} />
        {txt(`${Math.round(v)}%`, -322, 40, parpadeo ? '#fff' : alarma ? ROJO : VERDE)}
        {parpadeo && <rect x={-125} y={-470} width={250} height={175} rx={40} fill={ROJO} opacity={0.22} />}
      </g>);
      break;
    }
    case 'dias': {
      const n = Math.round((p.valor ?? 1) * Math.min(1, t * 1.15));
      cont = (<g>{txt('DÍA', -420, 30, AMBAR)}{txt(String(n), -325, 92, VERDE)}</g>);
      break;
    }
    case 'senal': {
      const barras = Math.min(4, Math.floor((p.valor ?? 4) * t + 0.5));
      cont = (<g>
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-90 + k * 36} y={-340 - k * 26} width={26} height={30 + k * 26} rx={4} fill={k < barras ? VERDE : '#1F4A3A'} />)}
        <path d={Array.from({length: 24}, (_, k) => `${k ? 'L' : 'M'} ${40 + k * 3.6} ${-380 + Math.sin(k * 0.9 + g / 2) * 14 * (barras / 4)}`).join(' ')} stroke={AMBAR} strokeWidth={4} fill="none" />
        {p.texto && txt(p.texto, -428, 24, AMBAR)}
      </g>);
      break;
    }
    case 'fenix': { // cápsula que sube por un pozo
      const y = -320 - t * 120;
      cont = (<g>
        <rect x={-26} y={-465} width={52} height={168} fill="#0A1A22" stroke={VERDE} strokeWidth={3} />
        <rect x={-18} y={y - 40} width={36} height={60} rx={14} fill={ROJO} stroke="#fff" strokeWidth={3} />
        <path d={`M 0 -465 L 0 ${y - 40}`} stroke={AMBAR} strokeWidth={3} />
        <text x={-70} y={-372} textAnchor="middle" fontFamily="Arial Black, Arial" fontSize={20} fill={VERDE}>{Math.round(t * 100)}%</text>
        {txt(p.texto ?? 'FÉNIX', -308, 20, AMBAR)}
      </g>);
      break;
    }
    case 'bateria': {
      const v = Math.max(0, (p.valor ?? 100) * (1 - t * 0.9));
      cont = (<g>
        <rect x={-80} y={-420} width={150} height={74} rx={10} fill="none" stroke={v < 20 ? ROJO : VERDE} strokeWidth={6} />
        <rect x={70} y={-396} width={14} height={26} fill={v < 20 ? ROJO : VERDE} />
        <rect x={-72} y={-412} width={134 * v / 100} height={58} rx={5} fill={v < 20 ? (g % 10 < 5 ? ROJO : 'transparent') : VERDE} />
        {txt(`${Math.round(v)}%`, -312, 28, v < 20 ? ROJO : VERDE)}
      </g>);
      break;
    }
    default:
      cont = txt(p.texto ?? '', -365, p.texto && p.texto.length > 6 ? 34 : 54, VERDE);
  }
  return <g>{cont}<rect x={-125} y={-470} width={250} height={175} rx={40} fill="none" stroke={VERDE} strokeWidth={3} opacity={0.4} /></g>;
};
