// Piezas del Short 17 (el edificio de teléfonos que se movió con la gente dentro, Indianápolis, 1930),
// reutilizables para episodios de oficinas, obras y edificios:
//   oficina      · decorado de oficina dentro del estudio (ventana, reloj, cuadro, mesa con teléfono antiguo,
//                  archivador) que se desliza y se inclina según `pasos`; cambia = la vista de la ventana cambia
//   bell         · edificio de oficinas de 8 pisos de piedra; seccion = se ve por dentro (gente trabajando);
//                  pasos = se desplaza despacio sobre rodillos; rodillos = troncos bajo la base
//   caja         · oficina de cartón con ventanita dibujada; aplasta = queda chafada
//   plano_calle  · vista cenital con brújula: 16 m al sur, giro de 90°, 30 m al oeste; al final, el hueco = SEDE NUEVA (pantalla)
//   sede         · contorno de plano (azul, discontinuo) de la sede nueva, más grande, sobre el mismo solar (mundo);
//                  solida = ya construida (fachada con ventanas) creciendo desde el suelo
//   red_telefonos· la central con líneas a toda la ciudad; corta = las líneas se apagan: «SIN LÍNEA» (pantalla)
//   conductos    · agua, luz, gas y teléfono con tramos flexibles que se estiran al moverse el edificio (pantalla)
//   rodillos     · primer plano bajo el edificio: rodillos que giran y gatos que empujan (pantalla)
//   centralita   · central de teléfonos: clavijas y cables que se estiran como chicle sin soltarse (pantalla)
//   pasarela     · pasarela de madera que se mueve con el edificio (gente = siluetas cruzándola)
//   bell.derribo · el edificio se desploma sobre su base entre una nube de polvo
// Todo vectorial y determinista.
import React from 'react';
import {Easing, interpolate, spring} from 'remotion';
import {azar} from './cine';
import {TINTA, cl} from './piezas';
import {FPS} from './tipos';
import type {Marca} from './tipos';

const lienzo = {position: 'absolute', inset: 0, overflow: 'visible'} as const;
const fuente = {fontFamily: 'Inter', fontWeight: 900} as const;
const muelle = (f: number, t0: number, d = 14, s = 120) => (f < t0 ? 0 : spring({frame: f - t0, fps: FPS, config: {damping: d, stiffness: s}}));

type Paso = {t: Marca; x?: number; rot?: number};

export type ElementoIndiana =
  | {tipo: 'oficina'; pasos?: Paso[]; cambia?: Marca}
  | {tipo: 'bell'; x: number; y?: number; esc?: number; seccion?: Marca; pasos?: {t: Marca; x: number}[]; rodillos?: boolean; lento?: boolean; derribo?: Marca}
  | {tipo: 'sede'; x: number; y?: number; esc?: number; solida?: boolean}
  | {tipo: 'red_telefonos'; y?: number; corta?: Marca}
  | {tipo: 'conductos'; y?: number; marcas?: Marca[]; zoom?: Marca}
  | {tipo: 'caja'; x: number; y?: number; esc?: number; aplasta?: Marca}
  | {tipo: 'plano_calle'; y?: number; dur?: number}
  | {tipo: 'rodillos'; y?: number}
  | {tipo: 'centralita'; y?: number}
  | {tipo: 'pasarela'; x: number; y?: number; ancho?: number; pasos?: {t: Marca; x: number}[]; gente?: boolean};

export const TIPOS_INDIANA = new Set(['oficina', 'bell', 'caja', 'plano_calle', 'rodillos', 'centralita', 'pasarela', 'sede', 'red_telefonos', 'conductos']);
export const MUNDO_INDIANA = new Set(['oficina', 'bell', 'caja', 'pasarela', 'sede']);

export type CtxIndiana = {R: (m: string) => number; suelo: number};

// recorre pasos con muelle (como los movimientos de las mascotas); lento = muelle blando (edificios)
const recorre = (f: number, R: (m: string) => number, pasos: Paso[] | undefined, x0: number, r0: number, lento = false) => {
  let x = x0, rot = r0;
  for (const p of pasos ?? []) {
    const t0 = R(p.t);
    if (f < t0) break;
    const s = lento ? spring({frame: f - t0, fps: FPS, config: {damping: 30, stiffness: 14}})
      : spring({frame: f - t0, fps: FPS, config: {damping: 9, stiffness: 70}});
    if (p.x !== undefined) x += (p.x - x) * s;
    if (p.rot !== undefined) rot += (p.rot - rot) * s;
  }
  return {x, rot};
};

// --- teléfono de candelero (años 30) ---
const Telefono: React.FC<{suena?: number}> = ({suena = 0}) => (
  <g transform={`rotate(${Math.sin(suena * 2.2) * (suena ? 8 : 0)})`}>
    <ellipse cx={0} cy={0} rx={46} ry={12} fill="#2B2A33" stroke={TINTA} strokeWidth={5} />
    <rect x={-9} y={-120} width={18} height={120} fill="#2B2A33" stroke={TINTA} strokeWidth={5} />
    <path d="M -26 -120 L 26 -120 L 18 -150 L -18 -150 Z" fill="#2B2A33" stroke={TINTA} strokeWidth={5} />
    <path d="M 12 -90 L 48 -90 L 48 -40" stroke={TINTA} strokeWidth={5} fill="none" />
    <rect x={38} y={-44} width={22} height={40} rx={8} fill="#2B2A33" stroke={TINTA} strokeWidth={5} />
  </g>
);

// --- edificio de oficinas de 8 pisos (pies en (0,0)): fachada de piedra o vista en sección ---
const PISO = 92, ANCHO = 560;
const Bell: React.FC<{f: number; seccion: number; rodillos: boolean; giro: number}> = ({f, seccion, rodillos, giro}) => {
  const alto = 8 * PISO + 40;
  return (
    <g>
      {/* interior (sección): plantas con gente trabajando */}
      {seccion > 0 && (
        <g opacity={seccion}>
          <rect x={-ANCHO / 2} y={-alto} width={ANCHO} height={alto} fill="#FFF3D6" stroke={TINTA} strokeWidth={7} />
          {Array.from({length: 8}, (_, p) => {
            const y = -alto + 40 + p * PISO;
            return (
              <g key={p}>
                <path d={`M ${-ANCHO / 2} ${y + PISO} L ${ANCHO / 2} ${y + PISO}`} stroke="#8F7B6A" strokeWidth={8} />
                {[-190, -70, 50, 170].map((wx, k) => {
                  const i = p * 4 + k, bob = Math.sin((f + i * 7) / 4) * 3;
                  const tel = azar(i + 3) > 0.55;
                  return (
                    <g key={k} transform={`translate(${wx} ${y + PISO})`}>
                      <rect x={-34} y={-34} width={68} height={8} fill="#8A5A3B" />
                      <rect x={-30} y={-26} width={6} height={26} fill="#8A5A3B" />
                      <rect x={24} y={-26} width={6} height={26} fill="#8A5A3B" />
                      <g transform={`translate(${-6} ${bob})`}>
                        <rect x={-12} y={-58} width={24} height={30} rx={8} fill={['#3C6E9E', '#7A4E8C', '#2F7D5B', '#9E4A3C'][i % 4]} />
                        <circle cx={0} cy={-68} r={11} fill="#F2C9A0" stroke={TINTA} strokeWidth={2} />
                        {tel && <path d="M 10 -74 L 16 -60" stroke={TINTA} strokeWidth={5} strokeLinecap="round" />}
                      </g>
                      {!tel && <rect x={8} y={-46 + (f + i) % 6 / 3} width={22} height={12} fill="#555" />}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>
      )}
      {/* fachada de piedra */}
      {seccion < 1 && (
        <g opacity={1 - seccion}>
          <rect x={-ANCHO / 2} y={-alto} width={ANCHO} height={alto} fill="#E4D3B0" stroke={TINTA} strokeWidth={7} />
          <rect x={-ANCHO / 2 - 18} y={-alto - 22} width={ANCHO + 36} height={30} fill="#C9B48C" stroke={TINTA} strokeWidth={6} />
          <rect x={-ANCHO / 2} y={-PISO - 20} width={ANCHO} height={PISO + 20} fill="#CDBB93" stroke={TINTA} strokeWidth={6} />
          {Array.from({length: 7 * 6}, (_, i) => {
            const c = i % 6, r = Math.floor(i / 6);
            const x = -ANCHO / 2 + 30 + c * ((ANCHO - 60) / 6), y = -alto + 44 + r * PISO;
            const luz = azar(i + 11) > 0.6;
            return <rect key={i} x={x + 8} y={y} width={(ANCHO - 60) / 6 - 16} height={56} fill={luz ? '#FFE9A0' : '#6E8FB0'} stroke={TINTA} strokeWidth={3} />;
          })}
          {[-200, -120, 120, 200].map((cx) => <rect key={cx} x={cx - 14} y={-PISO - 20} width={28} height={PISO + 20} fill="#EDE0C2" stroke={TINTA} strokeWidth={4} />)}
          <path d="M -54 0 L -54 -86 Q 0 -126 54 -86 L 54 0 Z" fill="#4A3426" stroke={TINTA} strokeWidth={6} />
          <rect x={-130} y={-PISO - 8} width={260} height={30} rx={6} fill="#2B2A33" />
          <text x={0} y={-PISO + 14} textAnchor="middle" fontSize={24} fill="#F4E7C8" style={{...fuente, letterSpacing: 4}}>TELÉFONOS</text>
          <path d={`M ${ANCHO / 2 - 40} ${-alto - 22} L ${ANCHO / 2 - 40} ${-alto - 140}`} stroke={TINTA} strokeWidth={6} />
          <path d={`M ${ANCHO / 2 - 40} ${-alto - 140} l 60 16 l -60 16 Z`} fill="#E5484D" stroke={TINTA} strokeWidth={4} />
        </g>
      )}
      {/* rodillos bajo la base */}
      {rodillos && (
        <g>
          <rect x={-ANCHO / 2 - 20} y={-6} width={ANCHO + 40} height={22} fill="#7A5A3C" stroke={TINTA} strokeWidth={5} />
          {Array.from({length: 7}, (_, k) => {
            const cx = -ANCHO / 2 + 20 + k * ((ANCHO - 40) / 6);
            return (
              <g key={k} transform={`translate(${cx} 38) rotate(${giro})`}>
                <circle r={22} fill="#B58552" stroke={TINTA} strokeWidth={5} />
                <circle r={10} fill="none" stroke="#7A5A3C" strokeWidth={3} />
                <path d="M -18 0 L 18 0" stroke={TINTA} strokeWidth={4} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

// --- vista de la calle desde la ventana: ciudad (antes) o campo (después) ---
const Vista: React.FC<{campo: boolean}> = ({campo}) => (
  <g>
    <rect x={-150} y={-180} width={300} height={360} fill={campo ? '#9ED8F5' : '#BFE6FA'} />
    {campo ? (
      <g>
        <path d="M -150 60 Q -40 20 60 50 Q 120 30 150 50 L 150 180 L -150 180 Z" fill="#8CCB5E" stroke={TINTA} strokeWidth={4} />
        <rect x={50} y={-10} width={14} height={60} fill="#7A5A3C" />
        <circle cx={57} cy={-30} r={40} fill="#5FAF4A" stroke={TINTA} strokeWidth={4} />
        <circle cx={-80} cy={-110} r={28} fill="#FFF3A8" stroke={TINTA} strokeWidth={4} />
      </g>
    ) : (
      <g>
        {[[-130, 40, 120], [-60, 50, 190], [20, 44, 150], [90, 56, 230]].map(([x, w, h], k) => (
          <g key={k}>
            <rect x={x} y={180 - h} width={w} height={h} fill={['#E8B07A', '#C9A27E', '#D98C6A', '#E6C3A0'][k]} stroke={TINTA} strokeWidth={4} />
            {Array.from({length: Math.floor(h / 40)}, (_, r) => <rect key={r} x={x + 10} y={180 - h + 14 + r * 40} width={w - 20} height={16} fill="#6E8FB0" />)}
          </g>
        ))}
      </g>
    )}
  </g>
);

// --- decorado de oficina dentro del estudio ---
const Oficina: React.FC<{suelo: number; campo: boolean; f: number; suena: number}> = ({suelo, campo, f, suena}) => (
  <g>
    {/* zócalo de madera y suelo de baldosas */}
    <rect x={-400} y={suelo - 230} width={1880} height={60} fill="#B98A5E" stroke={TINTA} strokeWidth={6} />
    <path d={`M -400 ${suelo - 10} L 1480 ${suelo - 10}`} stroke={TINTA} strokeWidth={8} />
    {/* ventana */}
    <g transform="translate(800 560)">
      <Vista campo={campo} />
      <rect x={-150} y={-180} width={300} height={360} fill="none" stroke="#6B4A32" strokeWidth={18} />
      <path d="M 0 -180 L 0 180 M -150 0 L 150 0" stroke="#6B4A32" strokeWidth={12} />
      <rect x={-170} y={176} width={340} height={22} fill="#8A5A3B" stroke={TINTA} strokeWidth={5} />
    </g>
    {/* reloj de pared */}
    <g transform="translate(470 360)">
      <circle r={70} fill="#FBF7EE" stroke={TINTA} strokeWidth={8} />
      {Array.from({length: 12}, (_, k) => <circle key={k} cx={Math.cos(k * Math.PI / 6) * 54} cy={Math.sin(k * Math.PI / 6) * 54} r={5} fill={TINTA} />)}
      <path d={`M 0 0 L ${Math.cos(f / 30 - 1.6) * 44} ${Math.sin(f / 30 - 1.6) * 44}`} stroke={TINTA} strokeWidth={7} strokeLinecap="round" />
      <path d="M 0 0 L 0 -30" stroke={TINTA} strokeWidth={9} strokeLinecap="round" />
    </g>
    {/* cuadro torcido */}
    <g transform="translate(180 520) rotate(-4)">
      <rect x={-110} y={-80} width={220} height={160} fill="#F4E7C8" stroke="#C9A227" strokeWidth={14} />
      <path d="M -80 50 L -30 -20 L 10 30 L 40 0 L 80 50 Z" fill="#7FB3D5" stroke={TINTA} strokeWidth={4} />
    </g>
    {/* archivador */}
    <g transform={`translate(1010 ${suelo - 10})`}>
      <rect x={-70} y={-300} width={140} height={300} fill="#7D8B99" stroke={TINTA} strokeWidth={6} />
      {[0, 1, 2].map((k) => <g key={k}><rect x={-56} y={-286 + k * 96} width={112} height={82} fill="#93A1AE" stroke={TINTA} strokeWidth={4} />
        <rect x={-18} y={-256 + k * 96} width={36} height={10} rx={4} fill={TINTA} /></g>)}
    </g>
    {/* mesa con teléfono antiguo */}
    <g transform={`translate(110 ${suelo - 10})`}>
      <rect x={-150} y={-190} width={300} height={24} fill="#8A5A3B" stroke={TINTA} strokeWidth={6} />
      <rect x={-136} y={-166} width={22} height={166} fill="#8A5A3B" stroke={TINTA} strokeWidth={5} />
      <rect x={114} y={-166} width={22} height={166} fill="#8A5A3B" stroke={TINTA} strokeWidth={5} />
      <g transform="translate(-60 -190)"><Telefono suena={suena} /></g>
      <rect x={20} y={-222} width={90} height={32} fill="#FBF7EE" stroke={TINTA} strokeWidth={4} />
    </g>
  </g>
);

// --- caja de cartón ---
const Caja: React.FC<{chafa: number}> = ({chafa}) => (
  <g transform={`scale(${1 + chafa * 0.6} ${1 - chafa * 0.82})`}>
    <rect x={-80} y={-130} width={160} height={130} fill="#C99A5B" stroke={TINTA} strokeWidth={6} />
    <path d="M -80 -130 L -100 -160 L 60 -160 L 80 -130" fill="#D9AD6E" stroke={TINTA} strokeWidth={5} />
    <rect x={-40} y={-100} width={46} height={40} fill="#BFE6FA" stroke={TINTA} strokeWidth={4} />
    <path d="M -17 -100 L -17 -60 M -40 -80 L 6 -80" stroke={TINTA} strokeWidth={3} />
    <text x={0} y={-22} textAnchor="middle" fontSize={22} fill={TINTA} style={fuente}>OFICINA</text>
  </g>
);

// --- la central con líneas a la ciudad; corta = las líneas se apagan una a una ---
const RedTelefonos: React.FC<{f: number; en: number; y: number; corta?: number}> = ({f, en, y, corta}) => {
  const t = f - en, entra = muelle(f, en);
  const tc = corta === undefined ? -1 : f - corta;
  const N = 12;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <g transform={`translate(540 ${y}) scale(${0.85 + 0.15 * entra})`}>
        <rect x={-440} y={-380} width={880} height={760} rx={30} fill="#1B2233" stroke={TINTA} strokeWidth={8} />
        {Array.from({length: N}, (_, k) => {
          const ang = (k / N) * Math.PI * 2 - Math.PI / 2, rx = 330, ry = 270;
          const hx = Math.cos(ang) * rx, hy = Math.sin(ang) * ry - 10;
          const vivo = tc < 0 || tc < k * 2;                       // se apagan en cadena
          const crece = interpolate(t, [k * 1.5, k * 1.5 + 10], [0, 1], cl);
          const pulso = ((t * 0.035 + azar(k + 5)) % 1);
          return (
            <g key={k}>
              <path d={`M 0 -10 L ${hx * crece} ${hy * crece}`} stroke={vivo ? '#FFE27A' : '#4A4F5C'} strokeWidth={6} opacity={vivo ? 0.9 : 0.6} />
              {vivo && crece >= 1 && <circle cx={hx * pulso} cy={-10 + (hy + 10) * pulso} r={8} fill="#FFF6C8" />}
              <g transform={`translate(${hx} ${hy}) scale(${crece})`}>
                <path d="M -30 0 L -30 -34 L 0 -58 L 30 -34 L 30 0 Z" fill={vivo ? '#E8B07A' : '#6B6F78'} stroke={TINTA} strokeWidth={4} />
                <rect x={-10} y={-30} width={20} height={18} fill={vivo ? '#FFE27A' : '#2B2A33'} />
              </g>
            </g>
          );
        })}
        {/* la central, en el centro */}
        <g transform="translate(0 50)">
          <rect x={-70} y={-150} width={140} height={150} fill="#E4D3B0" stroke={TINTA} strokeWidth={6} />
          {Array.from({length: 6}, (_, k) => <rect key={k} x={-52 + (k % 3) * 38} y={-134 + Math.floor(k / 3) * 46} width={26} height={30} fill={tc < 0 ? '#FFE9A0' : '#6E8FB0'} />)}
          <rect x={-74} y={-20} width={148} height={20} fill="#2B2A33" />
        </g>
        <text x={0} y={340} textAnchor="middle" fontSize={44} fill="#FBF7EE" style={fuente}>{tc < 0 ? 'LA CENTRAL DE LA CIUDAD' : ''}</text>
        {tc >= 0 && (
          <g transform={`translate(0 330) scale(${muelle(f, (corta ?? 0) + 14, 9, 160)})`}>
            <rect x={-230} y={-56} width={460} height={92} rx={18} fill="#E5484D" stroke={TINTA} strokeWidth={6} />
            <text x={0} y={18} textAnchor="middle" fontSize={60} fill="#FBF7EE" style={fuente}>SIN LÍNEA</text>
          </g>
        )}
      </g>
    </svg>
  );
};

// --- agua, luz, gas y teléfono: tramos flexibles (acordeón) que se estiran cuando el edificio se mueve ---
const CONDUCTOS = [
  {nombre: 'AGUA', color: '#2E86DE', y: -250},
  {nombre: 'LUZ', color: '#F5C518', y: -130},
  {nombre: 'GAS', color: '#F28C28', y: -10},
  {nombre: 'TELÉFONO', color: '#2B2A33', y: 110},
];
const Conductos: React.FC<{f: number; en: number; y: number; marcas: number[]; zoom?: number}> = ({f, en, y, marcas, zoom}) => {
  const t = f - en, entra = muelle(f, en);
  const deriva = Math.sin(t / 16) * 80;                          // el edificio va y viene
  const z = zoom === undefined ? 1 : interpolate(f - zoom, [0, 8], [1, 1.3], {...cl, easing: Easing.out(Easing.cubic)});
  const pared = -150 + deriva;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
      <defs><clipPath id="clipConductos"><rect x={-440} y={-380} width={880} height={760} rx={30} /></clipPath></defs>
      <g transform={`translate(540 ${y}) scale(${0.85 + 0.15 * entra})`}>
        <rect x={-440} y={-380} width={880} height={760} rx={30} fill="#F4EBDA" stroke={TINTA} strokeWidth={8} />
        <g clipPath="url(#clipConductos)">
          <g transform={`translate(${300 * (1 - z)} ${-70 * (1 - z)}) scale(${z})`}>
            {/* edificio (base de piedra) sobre rodillos */}
            <rect x={-700 + deriva} y={-380} width={550} height={570} fill="#E4D3B0" stroke={TINTA} strokeWidth={7} />
            {Array.from({length: 8}, (_, k) => <path key={k} d={`M ${-700 + deriva} ${-320 + k * 64} L ${pared} ${-320 + k * 64}`} stroke="#C9B48C" strokeWidth={5} />)}
            {Array.from({length: 5}, (_, k) => (
              <g key={k} transform={`translate(${-640 + deriva + k * 110} 220) rotate(${deriva * 3})`}>
                <circle r={30} fill="#B58552" stroke={TINTA} strokeWidth={5} /><path d="M -26 0 L 26 0" stroke={TINTA} strokeWidth={4} />
              </g>
            ))}
            <rect x={-440} y={252} width={1400} height={140} fill="#8E7048" />
            {/* conductos: tramo rígido desde la pared + acordeón + tramo rígido hasta la calle */}
            {CONDUCTOS.map((cd, k) => {
              const a = pared + 70, b = 300, n = 9;
              const pts = Array.from({length: n + 1}, (_, i) => `${a + ((b - a) * i) / n} ${cd.y + (i % 2 ? -24 : 24) * (i === 0 || i === n ? 0 : 1)}`).join(' L ');
              const ve = marcas[k] === undefined || f >= marcas[k];
              const pop = marcas[k] === undefined ? 1 : muelle(f, marcas[k], 9, 170);
              return (
                <g key={k} opacity={ve ? 1 : 0.35}>
                  <path d={`M ${pared} ${cd.y} L ${a} ${cd.y}`} stroke={cd.color} strokeWidth={22} strokeLinecap="round" />
                  <path d={`M ${pts}`} stroke={cd.color} strokeWidth={14} fill="none" strokeLinejoin="round" />
                  <path d={`M ${b} ${cd.y} L 520 ${cd.y}`} stroke={cd.color} strokeWidth={22} strokeLinecap="round" />
                  <circle cx={a} cy={cd.y} r={16} fill="#FBF7EE" stroke={TINTA} strokeWidth={4} />
                  <circle cx={b} cy={cd.y} r={16} fill="#FBF7EE" stroke={TINTA} strokeWidth={4} />
                  {ve && (
                    <g transform={`translate(300 ${cd.y - 60}) scale(${pop})`}>
                      <rect x={-96} y={-30} width={192} height={52} rx={12} fill={cd.color} stroke={TINTA} strokeWidth={4} />
                      <text x={0} y={10} textAnchor="middle" fontSize={k === 3 ? 30 : 36} fill={k === 1 ? TINTA : '#FBF7EE'} style={fuente}>{cd.nombre}</text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        </g>
        <text x={0} y={340} textAnchor="middle" fontSize={44} fill={TINTA} style={fuente}>TODO SIGUIÓ CONECTADO</text>
      </g>
    </svg>
  );
};

export const PiezaIndiana: React.FC<{e: ElementoIndiana; f: number; en: number; fin: number; c: CtxIndiana}> = ({e, f, en, c}) => {
  const entra = muelle(f, en);
  switch (e.tipo) {
    case 'oficina': {
      const {x, rot} = recorre(f, c.R, e.pasos, 0, 0);
      const campo = !!e.cambia && f >= c.R(e.cambia);
      // el teléfono suena mientras el decorado se mueve (velocidad de inclinación)
      const prev = recorre(f - 1, c.R, e.pasos, 0, 0);
      const suena = Math.abs(rot - prev.rot) + Math.abs(x - prev.x) > 0.6 ? f : 0;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} 0) rotate(${rot} 540 ${c.suelo})`}>
            <Oficina suelo={c.suelo} campo={campo} f={f} suena={suena} />
          </g>
        </svg>
      );
    }
    case 'bell': {
      const y = e.y ?? c.suelo - 170;
      const {x} = recorre(f, c.R, e.pasos, e.x, 0, e.lento ?? true);
      const sec = e.seccion ? interpolate(f - c.R(e.seccion), [0, 12], [0, 1], cl) : 0;
      const giro = (x - e.x) * 2.6;
      const esc = e.esc ?? 1;
      const td = e.derribo ? f - c.R(e.derribo) : -1;
      const cae = td < 0 ? 0 : interpolate(td, [0, 26], [0, 1], {...cl, easing: Easing.in(Easing.cubic)});
      const polvo = td < 0 ? 0 : interpolate(td, [0, 8, 45, 80], [0, 1, 0.8, 0], cl);
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          {cae < 1 && (
            <g transform={`translate(${x} ${y}) scale(${esc} ${esc * (1 - cae)}) rotate(${cae * 3})`} opacity={1 - cae * 0.5}>
              <Bell f={f} seccion={sec} rodillos={!!e.rodillos} giro={giro} />
            </g>
          )}
          {polvo > 0 && (
            <g transform={`translate(${x} ${y})`} opacity={polvo}>
              {Array.from({length: 9}, (_, k) => {
                const r = (90 + azar(k + 40) * 90) * (0.5 + Math.min(1, Math.max(0, td) / 30) * esc);
                const dx = (k - 4) * 110 * esc * (0.6 + Math.min(1, Math.max(0, td) / 40) * 0.5);
                return <circle key={k} cx={dx} cy={-r * 0.55 - azar(k + 7) * 120 * cae} r={r} fill={['#D8C7A6', '#C9B48C', '#E8DCC2'][k % 3]} />;
              })}
            </g>
          )}
        </svg>
      );
    }
    case 'sede': {
      // contorno de plano: más ancho y más alto que el edificio viejo; crece desde la base
      const y = e.y ?? c.suelo - 170, esc = e.esc ?? 1.3;
      const s = muelle(f, en, 16, 80);
      const W = ANCHO * 1.45, H = (8 * PISO + 40) * 1.15;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${y}) scale(${esc} ${esc * s})`} opacity={Math.min(1, s * 1.4)}>
            {e.solida ? (
              <g>
                {/* la sede ya construida: fachada clara, más ancha y más alta que el edificio viejo */}
                <rect x={-W / 2} y={-H} width={W} height={H} fill="#EADFC6" stroke={TINTA} strokeWidth={7} />
                <rect x={-W / 2 - 16} y={-H - 20} width={W + 32} height={28} fill="#CDBB93" stroke={TINTA} strokeWidth={6} />
                {Array.from({length: 9 * 8}, (_, i) => {
                  const cc = i % 8, r = Math.floor(i / 8);
                  return <rect key={i} x={-W / 2 + 24 + cc * ((W - 48) / 8) + 6} y={-H + 30 + r * ((H - 130) / 9)} width={(W - 48) / 8 - 12}
                    height={(H - 130) / 9 - 22} fill={azar(i + 23) > 0.6 ? '#FFE9A0' : '#6E8FB0'} stroke={TINTA} strokeWidth={3} />;
                })}
                <rect x={-70} y={-96} width={140} height={96} fill="#4A3426" stroke={TINTA} strokeWidth={6} />
              </g>
            ) : (
              <g>
                <rect x={-W / 2} y={-H} width={W} height={H} fill="#2E86DE" fillOpacity={0.16} stroke="#2E86DE" strokeWidth={9} strokeDasharray="30 16" />
                {Array.from({length: 9}, (_, k) => <path key={k} d={`M ${-W / 2} ${-H + (k + 1) * (H / 10)} L ${W / 2} ${-H + (k + 1) * (H / 10)}`} stroke="#2E86DE" strokeWidth={3} opacity={0.5} />)}
                {[-0.25, 0, 0.25].map((k) => <path key={k} d={`M ${k * W} ${-H} L ${k * W} 0`} stroke="#2E86DE" strokeWidth={3} opacity={0.5} />)}
              </g>
            )}
          </g>
          <g transform={`translate(${e.x} ${y - H * esc * s - 70})`} opacity={interpolate(f - en, [10, 18], [0, 1], cl)}>
            <rect x={-230} y={-50} width={460} height={92} rx={18} fill="#2E86DE" stroke={TINTA} strokeWidth={6} />
            <text x={0} y={22} textAnchor="middle" fontSize={60} fill="#FBF7EE" style={fuente}>SEDE NUEVA</text>
          </g>
        </svg>
      );
    }
    case 'red_telefonos': return <RedTelefonos f={f} en={en} y={e.y ?? 640} corta={e.corta ? c.R(e.corta) : undefined} />;
    case 'conductos': return <Conductos f={f} en={en} y={e.y ?? 640} marcas={(e.marcas ?? []).map((m) => c.R(m))} zoom={e.zoom ? c.R(e.zoom) : undefined} />;
    case 'caja': {
      const y = e.y ?? c.suelo;
      const chafa = e.aplasta ? interpolate(f - c.R(e.aplasta), [0, 4], [0, 1], cl) : 0;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${e.x} ${y}) scale(${(e.esc ?? 1) * (0.6 + 0.4 * entra)})`}><Caja chafa={chafa} /></g>
        </svg>
      );
    }
    case 'pasarela': {
      const y = e.y ?? c.suelo - 40;
      const {x} = recorre(f, c.R, e.pasos, e.x, 0, true);
      const w = e.ancho ?? 300;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(${x} ${y})`}>
            <rect x={-w / 2} y={-10} width={w} height={26} fill="#B98A5E" stroke={TINTA} strokeWidth={5} />
            {Array.from({length: Math.floor(w / 40)}, (_, k) => <path key={k} d={`M ${-w / 2 + 20 + k * 40} -10 L ${-w / 2 + 20 + k * 40} 16`} stroke="#7A5A3C" strokeWidth={4} />)}
            <path d={`M ${-w / 2} -70 L ${w / 2} -70 M ${-w / 2} -10 L ${-w / 2} -70 M ${w / 2} -10 L ${w / 2} -70 M 0 -10 L 0 -70`} stroke="#7A5A3C" strokeWidth={8} strokeLinecap="round" />
            <circle cx={-w / 2 + 30} cy={30} r={14} fill="#B58552" stroke={TINTA} strokeWidth={4} />
            <circle cx={w / 2 - 30} cy={30} r={14} fill="#B58552" stroke={TINTA} strokeWidth={4} />
            {e.gente && [0, 1].map((k) => {
              const px = -w / 2 + 20 + (((f - en) * 2.2 + k * w * 0.5) % (w - 40));
              const paso = Math.sin((f + k * 9) / 3) * 6;
              return (
                <g key={k} transform={`translate(${px} -10)`}>
                  <path d={`M -6 0 L ${-6 + paso} -34 M 6 0 L ${6 - paso} -34`} stroke={TINTA} strokeWidth={7} strokeLinecap="round" />
                  <rect x={-14} y={-82} width={28} height={50} rx={10} fill={['#3C6E9E', '#9E4A3C'][k]} stroke={TINTA} strokeWidth={4} />
                  <circle cx={0} cy={-96} r={14} fill="#F2C9A0" stroke={TINTA} strokeWidth={4} />
                  <path d="M -16 -104 L 16 -104 L 10 -116 L -10 -116 Z" fill="#2B2A33" />
                </g>
              );
            })}
          </g>
        </svg>
      );
    }
    case 'plano_calle': {
      // vista cenital (norte arriba): 16 m al sur, giro de 90°, 30 m al oeste; el hueco queda para la SEDE NUEVA
      const y = e.y ?? 640, dur = e.dur ?? 110, t = f - en;
      const ease = {...cl, easing: Easing.inOut(Easing.cubic)};
      const a = interpolate(t, [6, dur * 0.3], [0, 1], ease);
      const g = interpolate(t, [dur * 0.36, dur * 0.64], [0, 1], ease);
      const b = interpolate(t, [dur * 0.7, dur * 0.97], [0, 1], ease);
      const ox = 80, oy = -110, cx = ox - 250 * b, cy = oy + 140 * a;
      const sede = interpolate(t, [dur * 0.9, dur * 1.05], [0, 1], cl);
      const rot = (txt: string, sub: string, x: number, yy: number, op: number, col: string) => (
        <g transform={`translate(${x} ${yy})`} opacity={op}>
          <text x={0} y={0} textAnchor="middle" fontSize={70} fill={col} stroke={TINTA} strokeWidth={4} style={fuente}>{txt}</text>
          <text x={0} y={44} textAnchor="middle" fontSize={36} fill={TINTA} style={fuente}>{sub}</text>
        </g>
      );
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(540 ${y}) scale(${0.85 + 0.15 * entra})`}>
            <rect x={-440} y={-380} width={880} height={760} rx={30} fill="#F4EBDA" stroke={TINTA} strokeWidth={8} />
            {/* calle de arriba y aceras */}
            <rect x={-440} y={-372} width={880} height={96} fill="#9AA3AD" />
            {[-360, -200, -40, 120, 280].map((x) => <rect key={x} x={x} y={-330} width={70} height={10} fill="#FBF7EE" />)}
            <rect x={-440} y={-276} width={880} height={14} fill="#CFC6B4" />
            {/* solar original: al final, la sede nueva */}
            <rect x={ox - 120} y={oy - 130} width={240} height={260} fill="#2E86DE" fillOpacity={0.22 * sede} stroke={sede > 0 ? '#2E86DE' : TINTA}
              strokeWidth={6} strokeDasharray="18 12" opacity={0.5 + 0.5 * sede} />
            {sede > 0 && <text x={ox} y={oy + 16} textAnchor="middle" fontSize={44} fill="#2E86DE" stroke="#FBF7EE" strokeWidth={8} paintOrder="stroke" style={fuente} opacity={sede}>SEDE NUEVA</text>}
            {/* flechas del recorrido */}
            {a > 0 && <path d={`M ${ox + 150} ${oy} L ${ox + 150} ${oy + 140 * a}`} stroke="#2E86DE" strokeWidth={14} strokeLinecap="round" />}
            {b > 0 && <path d={`M ${ox} ${oy + 290} L ${cx} ${oy + 290}`} stroke="#2E86DE" strokeWidth={14} strokeLinecap="round" />}
            {/* el edificio */}
            <g transform={`translate(${cx} ${cy}) rotate(${90 * g})`}>
              <rect x={-110} y={-120} width={220} height={240} fill="#E4D3B0" stroke={TINTA} strokeWidth={7} />
              <path d="M -110 -120 L 110 120 M 110 -120 L -110 120" stroke="#C9B48C" strokeWidth={6} />
              <rect x={-28} y={-120} width={56} height={22} fill="#4A3426" />
            </g>
            {g > 0 && g < 1 && <path d={`M ${cx + 150} ${cy - 60} A 160 160 0 0 1 ${cx + 150 * Math.cos(g * Math.PI / 2)} ${cy - 60 + 160 * Math.sin(g * Math.PI / 2)}`}
              stroke="#E5484D" strokeWidth={12} fill="none" strokeLinecap="round" />}
            {/* cotas: se quedan al aparecer */}
            {rot('16 m', 'AL SUR', ox + 270, oy + 70, interpolate(a, [0.2, 0.5], [0, 1], cl), '#2E86DE')}
            {rot('90°', 'GIRO', -250, -190, interpolate(g, [0.1, 0.4], [0, 1], cl), '#E5484D')}
            {rot('30 m', 'AL OESTE', (ox + cx) / 2, oy + 370, interpolate(b, [0.2, 0.5], [0, 1], cl), '#2E86DE')}
            {/* brújula */}
            <g transform="translate(370 -200)">
              <circle r={44} fill="#FBF7EE" stroke={TINTA} strokeWidth={5} />
              <path d="M 0 -34 L 14 8 L 0 0 L -14 8 Z" fill="#E5484D" stroke={TINTA} strokeWidth={3} />
              <text x={0} y={34} textAnchor="middle" fontSize={26} fill={TINTA} style={fuente}>N</text>
            </g>
            <text x={0} y={-300} textAnchor="middle" fontSize={34} fill="#FBF7EE" style={fuente}>VISTO DESDE ARRIBA</text>
          </g>
        </svg>
      );
    }
    case 'rodillos': {
      const y = e.y ?? 640, t = f - en;
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(540 ${y}) scale(${0.85 + 0.15 * entra})`}>
            <rect x={-460} y={-380} width={920} height={760} rx={30} fill="#3A3440" stroke={TINTA} strokeWidth={8} />
            {/* base de piedra del edificio */}
            <rect x={-460} y={-380} width={920} height={330} fill="#E4D3B0" stroke={TINTA} strokeWidth={6} />
            {Array.from({length: 5}, (_, k) => <path key={k} d={`M -460 ${-320 + k * 60} L 460 ${-320 + k * 60}`} stroke="#C9B48C" strokeWidth={5} />)}
            <rect x={-460} y={-60} width={920} height={40} fill="#6B6F78" stroke={TINTA} strokeWidth={6} />
            {/* rodillos */}
            {Array.from({length: 6}, (_, k) => (
              <g key={k} transform={`translate(${-375 + k * 150} 40) rotate(${t * 9})`}>
                <circle r={58} fill="#B58552" stroke={TINTA} strokeWidth={7} />
                <circle r={34} fill="none" stroke="#7A5A3C" strokeWidth={5} />
                <circle r={12} fill="#7A5A3C" />
                <path d="M -50 0 L 50 0" stroke={TINTA} strokeWidth={5} />
              </g>
            ))}
            {/* suelo que pasa */}
            <rect x={-460} y={100} width={920} height={60} fill="#8E7048" stroke={TINTA} strokeWidth={5} />
            {Array.from({length: 10}, (_, k) => {
              const xx = ((k * 110 - t * 4) % 1100 + 1100) % 1100 - 550;
              return <rect key={k} x={xx} y={118} width={50} height={10} fill="#6E5636" />;
            })}
            {/* gatos (husillos) que empujan, con manivela */}
            {[-300, 280].map((gx, k) => (
              <g key={k} transform={`translate(${gx} 270)`}>
                <rect x={-34} y={-90} width={68} height={100} fill="#6B6F78" stroke={TINTA} strokeWidth={6} />
                <rect x={-14} y={-150} width={28} height={64} fill="#9AA3AD" stroke={TINTA} strokeWidth={5} />
                <path d={`M 0 -60 L ${Math.cos(t / 4 + k) * 70} ${-60 + Math.sin(t / 4 + k) * 22}`} stroke={TINTA} strokeWidth={10} strokeLinecap="round" />
              </g>
            ))}
            <text x={0} y={350} textAnchor="middle" fontSize={44} fill="#FBF7EE" style={fuente}>RODILLOS Y GATOS</text>
          </g>
        </svg>
      );
    }
    case 'centralita': {
      const y = e.y ?? 640, t = f - en;
      const deriva = Math.sin(t / 22) * 90;   // el panel se desplaza; los cables se estiran sin soltarse
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={lienzo}>
          <g transform={`translate(540 ${y}) scale(${0.85 + 0.15 * entra})`}>
            <rect x={-460} y={-380} width={920} height={760} rx={30} fill="#2E2A36" stroke={TINTA} strokeWidth={8} />
            <g transform={`translate(${deriva} 0)`}>
              <rect x={-380} y={-340} width={760} height={420} rx={14} fill="#8A5A3B" stroke={TINTA} strokeWidth={7} />
              {Array.from({length: 6 * 10}, (_, i) => {
                const cc = i % 10, r = Math.floor(i / 10);
                const on = azar(i + Math.floor(t / 8)) > 0.8;
                return (
                  <g key={i}>
                    <circle cx={-330 + cc * 73} cy={-300 + r * 62} r={9} fill={on ? '#FFE27A' : '#4A3B30'} />
                    <circle cx={-330 + cc * 73} cy={-280 + r * 62} r={11} fill="#1B1530" stroke="#C9A227" strokeWidth={3} />
                  </g>
                );
              })}
            </g>
            {/* mesa con clavijas (fija) y cables elásticos hasta el panel (que se mueve) */}
            <rect x={-440} y={110} width={880} height={50} fill="#6B4A32" stroke={TINTA} strokeWidth={6} />
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const bx = -300 + k * 120, hx = -330 + ((k * 3 + 1) % 10) * 73 + deriva, hy = -280 + ((k * 2) % 6) * 62;
              const comba = 70 + Math.abs(deriva) * 0.4;
              return <path key={k} d={`M ${bx} 110 Q ${(bx + hx) / 2} ${110 + comba} ${hx} ${hy}`} stroke={['#E5484D', '#2E86DE', '#F5A623', '#2EC4B6', '#E5484D', '#F5A623'][k]}
                strokeWidth={9} fill="none" strokeLinecap="round" />;
            })}
            {/* operadora (silueta con auriculares) */}
            <g transform="translate(-300 360)">
              <path d="M -80 0 Q -80 -150 0 -150 Q 80 -150 80 0 Z" fill="#1B1530" />
              <circle cx={0} cy={-200} r={56} fill="#1B1530" />
              <path d="M -60 -210 Q 0 -290 60 -210" stroke="#9AA3AD" strokeWidth={10} fill="none" />
              <path d="M 56 -196 Q 90 -160 40 -150" stroke="#9AA3AD" strokeWidth={8} fill="none" />
            </g>
            <text x={130} y={340} textAnchor="middle" fontSize={40} fill="#FBF7EE" style={fuente}>LA CENTRAL NO SE CORTA</text>
          </g>
        </svg>
      );
    }
  }
};
