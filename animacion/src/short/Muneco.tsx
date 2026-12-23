// Mascota animada por código, estilo cartoon «rubber hose»: brazos y piernas son tubos curvos (nunca se cortan),
// estirar y encoger (squash & stretch), anticipación y rebote, ojos grandes con mirada y parpadeo, cejas y boca que
// habla con la envolvente de la voz. Todo es vectorial y determinista (función del fotograma).
//
// Coordenadas locales: pies en (0,0), arriba es y negativo. El cuerpo es también la cabeza (mascota «judía»).
import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {bocaDe} from './PresentadorPoses';
import {CapaGag, GagActivo, colorear, modGag} from './gags';
import {AccionNueva, Ciclo, LOCO, POSES_NUEVAS, ZANCADA, ciclo as cicloLoco, cuerpoAccion, mezclaCiclo} from './locomocion';
import {UtileriaAccion} from './utileria';
import {Accesorio, FOCOS, Foco, EstadosCuerpo, EstadosFuera, NubeCambio, Ojeras, PantallaBit, TRAJES, VestActivo, esTrajeCompleto, vestirDiseno} from './vestuario';

export type Accion = 'reposo' | 'entra' | 'saluda' | 'senala' | 'presenta' | 'levanta' | 'piensa' | 'sorpresa' | 'salta' | 'corre' | 'sale'
  | 'empuja' | 'golpeado' | 'rie' | 'bosteza' | 'orgulloso' | 'enfada' | 'triste' | AccionNueva;
export type MarcaAccion = {f: number; accion: Accion; mira?: [number, number]; objeto?: string};
// locomoción guiada por un desplazamiento del episodio: a = fotogramas desde que empezó, resto = los que faltan,
// paso = distancia recorrida en px de pantalla (la fase del ciclo sale de aquí: los pies no patinan)
export type Loco = {accion: string; a: number; resto: number; paso?: number; objeto?: string};
// empujones extra del motor (saltos con arco, interacciones, giro): alto/dx en px de pantalla, incl en grados, sx multiplicador
export type Extra = {alto?: number; sq?: number; incl?: number; dx?: number; sx?: number};
// vestuario para episodios «de viaje»: se dibuja sobre la cabeza y sustituye al casco del diseño
export type Traje = 'general' | 'soldado' | 'salacot' | 'gorra' | 'paja' | 'guardabosques';
export type Diseno = {
  forma: 'gota' | 'pera' | 'robot';
  color: string; sombra: string; mejillas?: string; extremidades: string; zapatos: string; guantes: string;
  gafas?: boolean; casco?: string; antena?: string; nariz?: string; orejas?: string; dientes?: boolean;
};
const TINTA = '#1B1530';
const L = 9; // grosor de línea

type Pose = {
  mi: [number, number]; md: [number, number]; // mano izquierda/derecha relativas a su hombro
  dedoI: number; dedoD: number; incl: number; cejas: number; cejaD: number; ojos: number; bocaO: number; mira: [number, number];
  ojosT: 0 | 1 | 2 | 3; // 0 normales · 1 felices (^ ^) · 2 cerrados · 3 mareados (espiral)
};
const P = (p: Partial<Pose>): Pose => ({mi: [-45, 165], md: [45, 165], dedoI: 0, dedoD: 0, incl: 0, cejas: 0, cejaD: 0, ojos: 1,
  bocaO: 0, mira: [0, 0], ojosT: 0, ...p});
const POSES_BASE = {
  reposo: P({}),
  entra: P({mi: [-120, -120], md: [120, -120], cejas: -14, ojos: 1.15, bocaO: 0.6}),
  saluda: P({md: [95, -185], mi: [-50, 150], cejas: -8, mira: [0.2, 0]}),
  senala: P({md: [205, -70], dedoD: 1, incl: 4, mira: [1, -0.2], cejaD: -10}),
  presenta: P({mi: [-190, -30], md: [190, -30], cejas: -10, ojos: 1.05}),
  levanta: P({md: [30, -250], dedoD: 1, cejas: -12, mira: [0.3, -1]}),
  piensa: P({md: [-95, 10], dedoD: 1, mi: [-40, 120], incl: -3, cejaD: -18, mira: [-0.6, -0.9]}),
  sorpresa: P({mi: [-110, -200], md: [110, -200], cejas: -26, ojos: 1.3, bocaO: 1}),
  salta: P({mi: [-120, -210], md: [120, -210], cejas: -18, ojos: 1.1, bocaO: 0.7}),
  corre: P({incl: 10, cejas: 8, mira: [1, 0]}),
  sale: P({incl: 12, cejas: 4, mira: [1, 0]}),
  empuja: P({mi: [330, -10], md: [250, -10], incl: 14, cejas: 14, mira: [1, 0]}),
  golpeado: P({mi: [-140, -40], md: [140, -40], incl: -10, cejas: -20, ojos: 0.9, bocaO: 0.55, ojosT: 3}),
  rie: P({mi: [95, 125], md: [-95, 125], cejas: -12, bocaO: 0.85, ojosT: 1}),
  bosteza: P({mi: [-40, -270], md: [40, -270], incl: -5, cejas: -6, bocaO: 1, ojosT: 2}),
  orgulloso: P({mi: [30, 95], md: [-30, 95], incl: -6, cejas: -10, mira: [0, -0.7]}),
  enfada: P({mi: [-70, 60], md: [70, 60], incl: 5, cejas: 24, ojos: 0.92, mira: [0.4, 0.15]}),
  triste: P({mi: [-25, 195], md: [25, 195], incl: 3, cejas: -10, cejaD: 14, ojos: 0.95, mira: [0, 0.9]}),
};
const POSES = {...POSES_BASE, ...Object.fromEntries(Object.entries(POSES_NUEVAS).map(([k, v]) => [k, P(v)]))} as Record<Accion, Pose>;
// velocidad angular del ciclo cuando la acción va con el reloj (sin desplazamiento): radianes por fotograma
const RITMO: Record<string, number> = {anda: 0.21, corre: 0.544, gatea: 0.26, nada: 0.2, vuela: 0.15, trepa: 0.2, resbala: 0.3,
  cae: 0.3, brinco: 0.2, arrastrado: 0.3};
const suave = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
const mezcla = (a: Pose, b: Pose, t: number): Pose => {
  const m = (x: number, y: number) => x + (y - x) * t;
  return {mi: [m(a.mi[0], b.mi[0]), m(a.mi[1], b.mi[1])], md: [m(a.md[0], b.md[0]), m(a.md[1], b.md[1])],
    dedoI: t > 0.5 ? b.dedoI : a.dedoI, dedoD: t > 0.5 ? b.dedoD : a.dedoD, incl: m(a.incl, b.incl), cejas: m(a.cejas, b.cejas),
    cejaD: m(a.cejaD, b.cejaD), ojos: m(a.ojos, b.ojos), bocaO: m(a.bocaO, b.bocaO), mira: [m(a.mira[0], b.mira[0]), m(a.mira[1], b.mira[1])],
    ojosT: t > 0.5 ? b.ojosT : a.ojosT};
};

// tubo de goma: curva cuadrática del hombro a la mano con el codo desplazado hacia fuera
const tubo = (a: [number, number], b: [number, number], curva: number) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const largo = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / largo) * curva, cy = my + (dx / largo) * curva;
  return `M ${a[0]} ${a[1]} Q ${cx} ${cy} ${b[0]} ${b[1]}`;
};

const Extremidad: React.FC<{d: string; color: string; ancho?: number}> = ({d, color, ancho = 30}) => (
  <>
    <path d={d} stroke={TINTA} strokeWidth={ancho + L * 2} fill="none" strokeLinecap="round" />
    <path d={d} stroke={color} strokeWidth={ancho} fill="none" strokeLinecap="round" />
  </>
);

const Guante: React.FC<{x: number; y: number; ang: number; dedo: number; color: string; lado: 1 | -1}> = ({x, y, ang, dedo, color, lado}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`}>
    {dedo > 0 ? (
      <>
        <rect x={10} y={-11} width={52} height={22} rx={11} fill={color} stroke={TINTA} strokeWidth={L} />
        <circle r={32} fill={color} stroke={TINTA} strokeWidth={L} />
        <path d={`M ${-4} ${-14 * lado} Q 14 ${-24 * lado} 22 ${-8 * lado}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        {[-30, 0, 30].map((a) => (
          <ellipse key={a} cx={34 * Math.cos((a * Math.PI) / 180)} cy={34 * Math.sin((a * Math.PI) / 180)} rx={16} ry={12}
            transform={`rotate(${a} ${34 * Math.cos((a * Math.PI) / 180)} ${34 * Math.sin((a * Math.PI) / 180)})`} fill={color} stroke={TINTA} strokeWidth={L} />
        ))}
        <circle r={32} fill={color} stroke={TINTA} strokeWidth={L} />
        <ellipse cx={-6} cy={-30 * lado} rx={12} ry={16} fill={color} stroke={TINTA} strokeWidth={L} />
      </>
    )}
  </g>
);

const cuerpoPath = (forma: Diseno['forma']) => {
  if (forma === 'robot') return 'M -165 -470 Q -165 -500 -135 -500 L 135 -500 Q 165 -500 165 -470 L 172 -150 Q 172 -112 135 -112 L -135 -112 Q -172 -112 -172 -150 Z';
  if (forma === 'pera') return 'M 0 -505 C 105 -505 128 -420 138 -350 C 150 -270 205 -230 195 -170 C 185 -112 110 -108 0 -108 C -110 -108 -185 -112 -195 -170 C -205 -230 -150 -270 -138 -350 C -128 -420 -105 -505 0 -505 Z';
  return 'M 0 -500 C 120 -500 182 -400 182 -300 C 182 -180 120 -108 0 -108 C -120 -108 -182 -180 -182 -300 C -182 -400 -120 -500 0 -500 Z';
};

export const Muneco: React.FC<{
  diseno: Diseno; acciones?: MarcaAccion[]; envolvente?: number[]; desde?: number; x?: number; y?: number; escala?: number;
  espejo?: boolean; id?: string;
  visemas?: string; // una letra por fotograma: A E I O U M F C o espacio (ver armar_dialogo.py)
  traje?: Traje;
  gag?: GagActivo; // gag de reacción en curso (gags.tsx)
  loco?: Loco;     // locomoción guiada por un desplazamiento (locomocion.ts)
  extra?: Extra;
  vestuario?: VestActivo; // traje completo, accesorios, estados y pantalla de Bit (vestuario.tsx)
}> = ({diseno: D0, acciones = [], envolvente = [], desde = 0, x = 540, y = 1700, escala = 1, espejo = false, id = 'm', visemas, traje: traje0, gag,
  loco, extra, vestuario: V}) => {
  // congelado: el tiempo del personaje se para (acciones, respiración, boca)
  const fReal = useCurrentFrame();
  const f = fReal - (gag?.gag === 'congelado' && gag.a < gag.dur - 8 ? Math.max(0, gag.a - 3) : 0);
  const M = gag ? modGag(gag) : undefined;
  const D = vestirDiseno(colorear(D0, M), V);
  // vestuario: un traje completo (vestuario.tsx) o un sombrero antiguo; sin «vestuario» todo queda como antes
  const defT = esTrajeCompleto(V?.traje) ? TRAJES[V!.traje as keyof typeof TRAJES] : undefined;
  const traje: Traje | undefined = traje0 ?? (defT ? defT.sombrero : (V?.traje && V.traje !== 'ninguno' ? V.traje as Traje : undefined));
  const conTraje = !!traje || !!defT;
  const est = V?.estados ?? {};
  const cansado = est.cansado ?? 0, frio = est.frio ?? 0;
  const {fps} = useVideoConfig();
  const g = desde + f;
  const marcas = [...acciones].sort((a, b) => a.f - b.f);
  let i = -1;
  marcas.forEach((m, k) => { if (m.f <= f) i = k; });
  const actual: MarcaAccion = i >= 0 ? marcas[i] : {f: 0, accion: 'reposo'};
  const previa = i > 0 ? marcas[i - 1].accion : 'reposo';
  const a = f - actual.f; // fotogramas dentro de la acción
  // transición con muelle (con rebasamiento: da vida) y manos que llegan un poco después que el cuerpo
  const tCuerpo = spring({frame: a, fps, config: {damping: 11, stiffness: 170}});
  const tManos = spring({frame: a - 2, fps, config: {damping: 9, stiffness: 120}});
  const pa = POSES[previa], pb = {...POSES[actual.accion], ...(actual.mira ? {mira: actual.mira} : {})};
  let pc = mezcla(pa, pb, tCuerpo);
  let pm = mezcla(pa, pb, tManos);
  if (M?.pose) { pc = mezcla(pc, {...pc, ...M.pose}, M.k); pm = mezcla(pm, {...pm, ...M.pose}, M.k); }

  // --- saltos, caídas y aplastamientos ---
  let alto = 0; // altura sobre el suelo
  let sq = 0;   // >0 aplasta (ancho), <0 estira (alto)
  let dx = 0;
  const acc = actual.accion;
  if (acc === 'entra') {
    const caida = interpolate(a, [0, 12], [1, 0], {extrapolateRight: 'clamp', easing: (t) => t * t});
    alto = 1500 * caida;
    sq = a < 12 ? -0.18 : 0.32 * Math.exp(-(a - 12) / 4) * Math.cos((a - 12) * 0.55);
  } else if (acc === 'salta' || acc === 'sorpresa') {
    const H = acc === 'salta' ? 260 : 120, t0 = 5, t1 = acc === 'salta' ? 25 : 17;
    if (a < t0) sq = 0.2 * Math.sin((a / t0) * Math.PI / 2); // anticipación: se agacha
    else if (a < t1) { const t = (a - t0) / (t1 - t0); alto = 4 * H * t * (1 - t); sq = -0.16 * (1 - Math.abs(2 * t - 1)); }
    else sq = 0.25 * Math.exp(-(a - t1) / 4) * Math.cos((a - t1) * 0.6);
    if (acc === 'salta' && a > t1 + 15) { // salta en bucle mientras dure
      const b = (a - t1 - 15) % 26;
      if (b < 18) { const t = b / 18; alto = 4 * 140 * t * (1 - t); } else sq = 0.15 * Math.sin(((b - 18) / 8) * Math.PI);
    }
  } else if (acc === 'golpeado') {
    // aplastado de golpe y tambaleo que se apaga
    sq = a < 3 ? 0.42 * (a / 3) : 0.42 * Math.exp(-(a - 3) / 5) * Math.cos((a - 3) * 0.7);
  } else if (acc === 'empuja') {
    sq = a < 5 ? 0.12 : -0.06 * Math.exp(-(a - 5) / 6);
  } else if (acc === 'rie') {
    sq = 0.07 * Math.abs(Math.sin(a * 0.55)); alto = 10 * Math.abs(Math.sin(a * 0.55));
  } else if (acc === 'bosteza') {
    sq = -0.1 * Math.sin(Math.min(1, a / 25) * Math.PI); // se estira
  } else if (acc === 'orgulloso') {
    sq = -0.06 + 0.1 * Math.exp(-a / 5) * Math.cos(a * 0.7); // saca pecho
  } else if (acc === 'enfada') {
    sq = 0.05 * Math.sin(a * 2.3) * Math.exp(-a / 40) + 0.04; // tiembla de rabia
  } else if (acc === 'triste') {
    sq = 0.08 * Math.min(1, a / 12); // se desinfla
  } else if (acc === 'sale') {
    dx = Math.pow(Math.max(0, a - 6), 1.8) * 3;
    sq = a < 6 ? 0.15 : -0.1;
  } else {
    // pequeño rebote al cambiar de acción
    sq = 0.1 * Math.exp(-a / 5) * Math.cos(a * 0.7);
  }
  if (M) { alto += M.alto - (M.hundir ?? 0); dx += M.dx * escala; } // dx del gag en unidades del personaje
  // --- biblioteca de movimiento (locomocion.ts): cuerpo de la acción + ciclo de locomoción ---
  const aPrev = i > 0 ? actual.f - marcas[i - 1].f : 0;
  const cA = cuerpoAccion(previa, aPrev, g), cB = cuerpoAccion(acc, a, g);
  const locoAcc = loco?.accion ?? (LOCO.has(acc) && acc !== 'corre' ? acc : undefined);
  const aLoco = loco ? loco.a : a;
  const phi = loco?.paso !== undefined ? (2 * Math.PI * loco.paso) / ((ZANCADA[loco.accion] ?? 260) * escala) : g * (RITMO[locoAcc ?? ''] ?? 0.2);
  const cL = locoAcc ? cicloLoco(locoAcc, phi, aLoco, g) : undefined;
  const pLoco = LOCO.has(previa) && previa !== 'corre' && !loco ? cicloLoco(previa, g * (RITMO[previa] ?? 0.2), aPrev, g) : undefined;
  let capaMov: Ciclo | undefined;
  const tB = suave(a / 7);
  const manosPose: [[number, number], [number, number]] = [[-150 + pm.mi[0], -262 + pm.mi[1]], [150 + pm.md[0], -262 + pm.md[1]]];
  if (cA || cB || pLoco) capaMov = mezclaCiclo(cA ?? (tB < 1 ? pLoco : undefined), cB, tB, manosPose, manosPose);
  if (cL) {
    const w = loco ? suave(Math.min(loco.a, loco.resto) / 5) : tB;
    const conPose = !!loco && acc !== 'reposo' && acc !== 'entra' && !LOCO.has(acc); // anda mientras explica: brazos de la pose
    const base = capaMov ?? {};
    const destino: Ciclo = conPose ? {...cL, manoI: base.manoI ?? manosPose[0], manoD: base.manoD ?? manosPose[1]} : cL;
    capaMov = mezclaCiclo(base, destino, w, manosPose, manosPose);
  }
  if (capaMov) { alto += capaMov.alto ?? 0; sq += capaMov.sq ?? 0; dx += (capaMov.dx ?? 0) * escala; }
  if (extra) { alto += (extra.alto ?? 0) / escala; sq += extra.sq ?? 0; dx += extra.dx ?? 0; }
  if (cansado) sq += 0.05 * cansado;                       // se desinfla un poco
  if (frio) dx += Math.sin(g * 2.7) * 4 * frio * escala;   // tiritona
  // vida en reposo: respiración y balanceo
  const resp = 0.012 * Math.sin((g / fps) * Math.PI * 1.1);
  const balanceo = 1.6 * Math.sin((g / fps) * Math.PI * 0.6);
  const corre = acc === 'corre' || (acc === 'sale' && a > 6);
  const fase = (g / fps) * Math.PI * 2 * 2.6;
  const enLoco = !!cL;
  const rebote = corre ? Math.abs(Math.sin(fase)) * 22 : 0;
  const sx = (1 + sq + resp * 0.5) * (M?.sx ?? 1) * (extra?.sx ?? 1), sy = (1 - sq * 0.9 - resp) * (M?.sy ?? 1);
  const tambaleo = acc === 'golpeado' ? 11 * Math.exp(-a / 14) * Math.sin(a * 0.8) : acc === 'rie' ? 3 * Math.sin(a * 1.1) : 0;

  // --- ojos, parpadeo, mirada ---
  const ciclo = (g + (id.charCodeAt(0) % 7) * 13) % 96;
  const parpado = Math.max(ciclo < 4 && gag?.gag !== 'congelado' ? Math.sin((ciclo / 4) * Math.PI) : 0, cansado * 0.45);
  const miraX = pc.mira[0] * 17 + Math.sin(g / 37) * 3, miraY = pc.mira[1] * 14;
  // --- boca ---
  const habla = envolvente.length > 0 && (envolvente[g] ?? 0) > 0.12;
  const b = bocaDe(envolvente, g);
  let abre = Math.max(pc.bocaO * 0.9, habla ? (b === 'abierta' ? 1 : b === 'media' ? 0.55 : 0.12) : 0);
  // visema: forma de la boca según el sonido (ancho y alto relativos); M = labios cerrados
  const vis = habla && visemas ? (visemas[g] ?? ' ') : ' ';
  const FORMA: Record<string, [number, number]> = {A: [1, 1], E: [1.25, 0.55], I: [1.35, 0.32], O: [0.72, 0.95], U: [0.5, 0.6],
    F: [1, 0.3], C: [0.9, 0.5]};
  const [vw, vh] = FORMA[vis] ?? [1, 1];
  if (vis === 'M') abre = Math.max(pc.bocaO * 0.9, 0);
  else if (vis !== ' ' && habla) abre = Math.max(abre, 0.35);
  const redonda = acc === 'triste' || (vis === 'O' || vis === 'U');

  // --- extremidades ---
  const hombroI: [number, number] = [-150, -262], hombroD: [number, number] = [150, -262];
  const sway = Math.sin(g / 9) * 6;
  let manoI: [number, number] = [hombroI[0] + pm.mi[0], hombroI[1] + pm.mi[1] + sway];
  let manoD: [number, number] = [hombroD[0] + pm.md[0], hombroD[1] + pm.md[1] - sway];
  if (acc === 'saluda') manoD = [manoD[0] + 34 * Math.sin(a * 0.45), manoD[1]];
  if (corre) {
    manoI = [hombroI[0] - 40 + 70 * Math.sin(fase), hombroI[1] + 120 - 40 * Math.cos(fase)];
    manoD = [hombroD[0] + 40 - 70 * Math.sin(fase), hombroD[1] + 120 + 40 * Math.cos(fase)];
  }
  const cadera = 70;
  let pieI: [number, number] = [-cadera - 12, 0], pieD: [number, number] = [cadera + 12, 0];
  if (corre) {
    pieI = [-50 + 75 * Math.sin(fase), -Math.max(0, Math.cos(fase)) * 70];
    pieD = [50 - 75 * Math.sin(fase), -Math.max(0, -Math.cos(fase)) * 70];
  } else if (alto > 20) { pieI = [-cadera + 10, 30]; pieD = [cadera - 10, 30]; } // piernas colgando en el aire
  if (capaMov) {
    if (capaMov.pieI) pieI = capaMov.pieI;
    if (capaMov.pieD) pieD = capaMov.pieD;
    if (capaMov.manoI) manoI = capaMov.manoI;
    if (capaMov.manoD) manoD = capaMov.manoD;
  }
  const deEspaldas = !!capaMov?.brazosDetras;
  const utilLoco = !!locoAcc && ['vuela', 'nada', 'trepa'].includes(locoAcc) && (acc === 'reposo' || acc === 'entra' || LOCO.has(acc));
  const angMano = (h: [number, number], m: [number, number]) => (Math.atan2(m[1] - h[1], m[0] - h[0]) * 180) / Math.PI;

  const cuerpo = cuerpoPath(D.forma);
  // focos (linterna, antorcha, lámpara del casco) en coordenadas del lienzo, para la oscuridad del episodio
  if (V) {
    const rot = ((pc.incl + tambaleo + (corre || enLoco ? 0 : balanceo) + (M?.incl ?? 0) + (capaMov?.incl ?? 0) + (extra?.incl ?? 0)) * Math.PI) / 180;
    const es = (espejo ? -1 : 1) * escala, X = x + dx, Y = y - (alto + rebote) * escala;
    const vec = (px: number, py: number): [number, number] => {
      const ax = px * sx, ay = py * sy;
      return [(ax * Math.cos(rot) - ay * Math.sin(rot)) * es, (ax * Math.sin(rot) + ay * Math.cos(rot)) * escala];
    };
    const pto = (px: number, py: number): [number, number] => { const [a, b] = vec(px, py); return [X + a, Y + b]; };
    const focos: Foco[] = [];
    const deMano = (tipo: string | undefined, h: [number, number], m: [number, number]) => {
      if (tipo !== 'linterna' && tipo !== 'antorcha') return;
      const an = Math.atan2(m[1] - h[1], m[0] - h[0]);
      const tip = tipo === 'linterna' ? 132 : 130;
      const [px, py] = pto(m[0] + Math.cos(an) * tip, m[1] + Math.sin(an) * tip - (tipo === 'antorcha' ? 60 : 0));
      const [vx, vy] = vec(Math.cos(an), Math.sin(an));
      focos.push({x: px, y: py, ang: (Math.atan2(vy, vx) * 180) / Math.PI, tipo});
    };
    deMano(V.mano, hombroD, manoD);
    deMano(V.manoI, hombroI, manoI);
    const lam = defT?.lampara ?? (D.casco && !conTraje ? [0, -520] as [number, number] : undefined);
    if (V.lampara && lam) {
      const [px, py] = pto(lam[0], lam[1]);
      const [vx, vy] = vec(Math.cos(0.3), Math.sin(0.3));
      focos.push({x: px, y: py, ang: (Math.atan2(vy, vx) * 180) / Math.PI, tipo: 'lampara'});
    }
    FOCOS.set(id, {f: fReal, focos});
  }
  const puntaAntena = defT ? -(defT.antena ?? (defT.cabeza || defT.sombrero ? -650 : -610)) : traje ? 650 : 610;
  const ctxT = {g, forma: D.forma, id, color: D.color};
  const pantalla = D.forma === 'robot' && V?.pantalla ? V.pantalla : undefined;
  const antena = D.antena ? (
    <g>
      <path d={`M 0 -500 Q ${10 + Math.sin(g / 6) * 25} -560 ${Math.sin(g / 6) * 35} ${-puntaAntena}`} stroke={TINTA} strokeWidth={10} fill="none" strokeLinecap="round" />
      <circle cx={Math.sin(g / 6) * 35} cy={-puntaAntena - 5} r={24} fill={D.antena} stroke={TINTA} strokeWidth={L} />
    </g>
  ) : null;
  const clip = `cuerpo-${id}`;
  const capa = (c: 'detras' | 'cuerpo' | 'suelo') => gag && M ? (
    <CapaGag capa={c} G={gag} m={M} g={g} espejo={espejo} cuerpo={cuerpo} casco={D.casco} color={D.color} traje={conTraje} />) : null;
  const hundido = (M?.hundir ?? 0) > 0;
  const ojosEsc = D.gafas || D.casco ? Math.min(pc.ojos, 1.08) : pc.ojos; // con gafas/casco no hay sitio para ojos enormes
  const ojoX = 64, ojoY = -372, ojoRx = 50 * ojosEsc, ojoRy = 60 * ojosEsc;
  const brazos = (
    <>
      <Extremidad d={tubo(hombroI, manoI, -38)} color={D.extremidades} />
      <Extremidad d={tubo(hombroD, manoD, 38)} color={D.extremidades} />
      <Guante x={manoI[0]} y={manoI[1]} ang={angMano(hombroI, manoI)} dedo={pm.dedoI} color={D.guantes} lado={-1} />
      <Guante x={manoD[0]} y={manoD[1]} ang={angMano(hombroD, manoD)} dedo={pm.dedoD} color={D.guantes} lado={1} />
    </>);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        <clipPath id={clip}><path d={cuerpo} /></clipPath>
        {hundido && <clipPath id={`suelo-${id}`}><rect x={-5000} y={-5000} width={10000} height={y + 5002} /></clipPath>}
      </defs>
      {/* sombra en el suelo (se encoge al subir) */}
      {!M?.sinSombra && !M?.ocultaCuerpo && (
        <ellipse cx={x + dx} cy={y + 6} rx={(190 * escala) / (1 + Math.max(0, alto) / 500)} ry={26 * escala} fill="#000" opacity={0.18 / (1 + Math.max(0, alto) / 400)} />)}
      {!M?.ocultaCuerpo && <g clipPath={hundido ? `url(#suelo-${id})` : undefined}>
      <g transform={`translate(${x + dx} ${y - (alto + rebote) * escala}) scale(${(espejo ? -1 : 1) * escala} ${escala})`}>
        <g transform={`rotate(${pc.incl + tambaleo + (corre || enLoco ? 0 : balanceo) + (M?.incl ?? 0) + (capaMov?.incl ?? 0) + (extra?.incl ?? 0)}) scale(${sx} ${sy})`}>
          {capa('detras')}
          {defT?.espalda?.(ctxT)}
          {/* piernas y zapatos */}
          {deEspaldas && brazos}
          {!capaMov?.sinPiernas && ([[-cadera, pieI], [cadera, pieD]] as [number, [number, number]][]).map(([hx, p], k) => (
            <g key={k}>
              <Extremidad d={tubo([hx, -130], p, k ? -10 : 10)} color={D.extremidades} ancho={28} />
              <ellipse cx={p[0] + (k ? 22 : -22)} cy={p[1] + 2} rx={46} ry={24} fill={D.zapatos} stroke={TINTA} strokeWidth={L} />
              <ellipse cx={p[0] + (k ? 30 : -30)} cy={p[1] - 6} rx={14} ry={6} fill="#fff" opacity={0.45} />
            </g>
          ))}
{!conTraje && antena}
          {D.orejas && [-1, 1].map((s) => (
            <ellipse key={s} cx={s * 150} cy={-440} rx={42} ry={50} transform={`rotate(${s * 25} ${s * 150} -440)`} fill={D.orejas} stroke={TINTA} strokeWidth={L} />
          ))}
          {/* cuerpo con sombra y brillo */}
          <path d={cuerpo} fill={D.color} />
          <g clipPath={`url(#${clip})`}>
            <ellipse cx={70} cy={-140} rx={260} ry={190} fill={D.sombra} />
            <ellipse cx={-95} cy={-440} rx={45} ry={26} transform="rotate(-30 -95 -440)" fill="#fff" opacity={0.55} />
            {D.forma === 'robot' && !deEspaldas && <rect x={-125} y={-470} width={250} height={175} rx={40} fill="#0E2A3A" opacity={0.9} />}
            {D.forma === 'robot' && deEspaldas && [-400, -360, -320].map((yy) => <rect key={yy} x={-90} y={yy} width={180} height={16} rx={8} fill="#B8520A" />)}
            {defT?.cuerpo?.(ctxT)}
            {V?.estados && <EstadosCuerpo e={V.estados} g={g} />}
          </g>
          <path d={cuerpo} fill="none" stroke={TINTA} strokeWidth={L + 2} strokeLinejoin="round" />
          {traje && <Sombrero traje={traje} />}
          {defT?.cabeza?.(ctxT)}
          {conTraje && antena}
          {V?.lampara && (defT?.lampara || (D.casco && !conTraje)) && (() => { const [lx, ly] = defT?.lampara ?? [0, -520]; return (
            <g><circle cx={lx} cy={ly} r={70} fill="#FFF3B0" opacity={0.35} /><circle cx={lx} cy={ly} r={22} fill="#FFFBE0" /></g>); })()}
          {D.casco && !conTraje && !M?.ocultaCasco && (
            <g>
              <path d="M -150 -440 Q -150 -560 0 -565 Q 150 -560 150 -440 Z" fill={D.casco} stroke={TINTA} strokeWidth={L} />
              <rect x={-180} y={-452} width={360} height={30} rx={15} fill={D.casco} stroke={TINTA} strokeWidth={L} />
              <circle cx={0} cy={-520} r={20} fill="#FFE58A" stroke={TINTA} strokeWidth={7} />
            </g>
          )}
          {/* ojos */}
          {!deEspaldas && <>
          {pantalla && <g transform={espejo ? 'scale(-1 1)' : undefined}><PantallaBit p={pantalla} g={g} /></g>}
          {!pantalla && [-1, 1].map((s) => (
            <g key={s}>
              {pc.ojosT === 1 || pc.ojosT === 2 ? (
                // felices (^) o cerrados (—): sin globo blanco
                <path d={pc.ojosT === 1 ? `M ${s * ojoX - 40} ${ojoY + 12} Q ${s * ojoX} ${ojoY - 40} ${s * ojoX + 40} ${ojoY + 12}`
                  : `M ${s * ojoX - 40} ${ojoY + 4} Q ${s * ojoX} ${ojoY + 18} ${s * ojoX + 40} ${ojoY + 4}`}
                  stroke={TINTA} strokeWidth={13} fill="none" strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={s * ojoX} cy={ojoY} rx={ojoRx} ry={ojoRy} fill="#fff" stroke={TINTA} strokeWidth={L} />
                  {pc.ojosT === 3 ? (
                    <path d={Array.from({length: 22}, (_, k) => {
                      const ang = k * 0.75 + g * 0.5 * s, r = 2 + k * 1.55;
                      return `${k ? 'L' : 'M'} ${(s * ojoX + r * Math.cos(ang)).toFixed(1)} ${(ojoY + r * Math.sin(ang)).toFixed(1)}`;
                    }).join(' ')} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />
                  ) : (
                    <>
                      <circle cx={s * ojoX + miraX} cy={ojoY + miraY + 4} r={22 * Math.min(1, 0.85 + 0.15 * pc.ojos)} fill={TINTA} />
                      <circle cx={s * ojoX + miraX + 8} cy={ojoY + miraY - 6} r={7} fill="#fff" />
                    </>
                  )}
                </>
              )}
              {/* párpado */}
              <clipPath id={`ojo-${id}-${s}`}><ellipse cx={s * ojoX} cy={ojoY} rx={ojoRx} ry={ojoRy} /></clipPath>
              <rect x={s * ojoX - 60} y={ojoY - 70} width={120} height={pc.ojosT ? 0 : 140 * parpado} fill={D.color} clipPath={`url(#ojo-${id}-${s})`} />
              {pc.ojosT === 0 && parpado > 0.5 && <path d={`M ${s * ojoX - 44} ${ojoY + 4} Q ${s * ojoX} ${ojoY + 16} ${s * ojoX + 44} ${ojoY + 4}`} stroke={TINTA} strokeWidth={L} fill="none" strokeLinecap="round" />}
              {/* ceja */}
              <path d={`M ${s * ojoX - 34} ${ojoY - ojoRy - 22 + pc.cejas * 0.6} Q ${s * ojoX} ${ojoY - ojoRy - 42 + pc.cejas} ${s * ojoX + 34} ${ojoY - ojoRy - 22 + pc.cejas * 0.6}`}
                transform={`rotate(${s * (pc.cejas * 0.4) + (s > 0 ? pc.cejaD : 0)} ${s * ojoX} ${ojoY - ojoRy - 30})`}
                stroke={TINTA} strokeWidth={14} fill="none" strokeLinecap="round" />
            </g>
          ))}
          {cansado > 0 && !pantalla && <Ojeras v={cansado} />}
          {D.gafas && !(defT?.frente && defT !== TRAJES.astronauta) && (
            <g fill="none" stroke={TINTA} strokeWidth={10}>
              <circle cx={-ojoX} cy={ojoY} r={72} />
              <circle cx={ojoX} cy={ojoY} r={72} />
              <path d={`M -8 ${ojoY - 8} Q 0 ${ojoY - 18} 8 ${ojoY - 8}`} />
            </g>
          )}
          {D.mejillas && [-1, 1].map((s) => <ellipse key={s} cx={s * 118} cy={-292} rx={30} ry={18} fill={D.mejillas} opacity={0.75} />)}
          {D.nariz && <ellipse cx={0} cy={-312} rx={34} ry={26} fill={D.nariz} stroke={TINTA} strokeWidth={L} />}
          {/* boca */}
          {abre < 0.2 ? (
            acc === 'triste'
              ? <path d="M -42 -240 Q 0 -274 42 -240" stroke={TINTA} strokeWidth={13} fill="none" strokeLinecap="round" />
              : vis === 'M'
              ? <path d="M -40 -262 Q 0 -250 40 -262" stroke={TINTA} strokeWidth={14} fill="none" strokeLinecap="round" />
              : <path d="M -48 -268 Q 0 -232 48 -268" stroke={TINTA} strokeWidth={12} fill="none" strokeLinecap="round" />
          ) : redonda ? (
            <g>
              <ellipse cx={0} cy={-250} rx={34 * vw + 8 * abre} ry={(26 + 34 * abre) * vh} fill="#5A1530" stroke={TINTA} strokeWidth={L} />
              <ellipse cx={0} cy={-250 + 14 * abre * vh} rx={18 * vw} ry={9 * vh + 3} fill="#F27A8C" />
            </g>
          ) : (
            <g>
              <path d={`M -${(46 + 10 * abre) * vw} -268 Q 0 ${-268 + (30 + 75 * abre) * vh} ${(46 + 10 * abre) * vw} -268 Q 0 ${-262 - 8 * abre} -${(46 + 10 * abre) * vw} -268 Z`}
                fill="#5A1530" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
              {vh > 0.45 && <ellipse cx={0} cy={-268 + (18 + 52 * abre) * vh} rx={(26 * abre + 6) * vw} ry={(12 * abre + 4) * vh} fill="#F27A8C" />}
              {(D.dientes || vis === 'F' || vis === 'I') && <rect x={-22 * vw} y={-270} width={44 * vw} height={16} rx={4} fill="#fff" stroke={TINTA} strokeWidth={5} />}
            </g>
          )}
          </>}
          {!deEspaldas && defT?.frente?.(ctxT)}
          {V?.estados && <EstadosFuera e={V.estados} g={g} boca={[0, -250]} />}
          <UtileriaAccion acc={utilLoco ? locoAcc! : acc} a={a} g={g} manoI={manoI} manoD={manoD} objeto={utilLoco ? loco?.objeto ?? actual.objeto : actual.objeto} forma={D.forma} />
          {/* brazos y guantes (delante del cuerpo) */}
          {V?.manoI && <Accesorio tipo={V.manoI} x={manoI[0]} y={manoI[1]} ang={angMano(hombroI, manoI)} g={g} lado={-1} />}
          {V?.mano && <Accesorio tipo={V.mano} x={manoD[0]} y={manoD[1]} ang={angMano(hombroD, manoD)} g={g} lado={1} />}
          {!deEspaldas && brazos}
          {capa('cuerpo')}
          {V?.cambio !== undefined && <NubeCambio a={V.cambio} />}
        </g>
      </g>
      </g>}
      {gag && <g transform={`translate(${x} ${y}) scale(${escala})`}>{capa('suelo')}</g>}
    </svg>
  );
};

// Sombreros de vestuario (coordenadas locales: la coronilla está en y ≈ -500)
const Sombrero: React.FC<{traje: Traje}> = ({traje}) => {
  if (traje === 'salacot') return (
    <g>
      <ellipse cx={0} cy={-470} rx={205} ry={30} fill="#D9C58E" stroke={TINTA} strokeWidth={L} />
      <path d="M -150 -470 Q -155 -600 0 -605 Q 155 -600 150 -470 Z" fill="#EADBA8" stroke={TINTA} strokeWidth={L} />
      <path d="M -148 -500 Q 0 -520 148 -500 L 150 -474 Q 0 -492 -150 -474 Z" fill="#8A6A3A" stroke={TINTA} strokeWidth={6} />
      <ellipse cx={-60} cy={-570} rx={30} ry={12} fill="#fff" opacity={0.5} transform="rotate(-20 -60 -570)" />
    </g>);
  if (traje === 'guardabosques') return ( // sombrero de campaña: ala plana y copa con cuatro hendiduras
    <g>
      <ellipse cx={0} cy={-474} rx={225} ry={30} fill="#A07A48" stroke={TINTA} strokeWidth={L} />
      <path d="M -120 -476 L -96 -600 L -40 -572 L 0 -640 L 40 -572 L 96 -600 L 120 -476 Z" fill="#B98C55" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
      <rect x={-122} y={-508} width={244} height={26} rx={6} fill="#4A3A26" stroke={TINTA} strokeWidth={6} />
      <path d="M 0 -640 L 0 -585" stroke={TINTA} strokeWidth={5} />
    </g>);
  if (traje === 'paja') return ( // sombrero de paja de campesino, ala ancha con cinta roja
    <g>
      <ellipse cx={0} cy={-472} rx={235} ry={34} fill="#E3C27A" stroke={TINTA} strokeWidth={L} />
      <path d="M -125 -474 Q -130 -590 0 -598 Q 130 -590 125 -474 Z" fill="#EDD08E" stroke={TINTA} strokeWidth={L} />
      <rect x={-127} y={-506} width={254} height={26} rx={6} fill="#D94A3A" stroke={TINTA} strokeWidth={6} />
      {[-180, -120, 120, 180].map((x) => <path key={x} d={`M ${x} -488 L ${x * 1.06} -458`} stroke="#B8954E" strokeWidth={4} />)}
    </g>);
  if (traje === 'gorra') return (
    <g>
      <path d="M -150 -478 Q -150 -585 0 -590 Q 150 -585 150 -478 Z" fill="#5E7340" stroke={TINTA} strokeWidth={L} />
      <rect x={-155} y={-500} width={310} height={28} rx={8} fill="#3E4D2A" stroke={TINTA} strokeWidth={6} />
      <path d="M 40 -478 Q 170 -480 225 -455 Q 160 -500 40 -496 Z" fill="#2B3320" stroke={TINTA} strokeWidth={7} />
      <circle cx={0} cy={-540} r={20} fill="#FFD23F" stroke={TINTA} strokeWidth={6} />
    </g>);
  // sombrero de ala ancha australiano con el ala izquierda recogida; «general» lleva tres estrellas doradas
  return (
    <g>
      <ellipse cx={20} cy={-478} rx={215} ry={30} fill="#7C6B45" stroke={TINTA} strokeWidth={L} />
      <path d="M -130 -480 Q -135 -600 0 -606 Q 135 -600 130 -480 Z" fill="#8F7C50" stroke={TINTA} strokeWidth={L} />
      <path d="M 0 -606 Q 8 -560 0 -520" stroke={TINTA} strokeWidth={6} fill="none" />
      <rect x={-132} y={-512} width={264} height={32} rx={6} fill="#3E3424" stroke={TINTA} strokeWidth={6} />
      <path d="M -200 -480 Q -250 -580 -165 -610 L -125 -492 Z" fill="#7C6B45" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
      <circle cx={-170} cy={-548} r={22} fill="#E9C46A" stroke={TINTA} strokeWidth={6} />
      {traje === 'general' && [-70, 0, 70].map((sx) => (
        <path key={sx} transform={`translate(${sx} -496) scale(0.9)`} fill="#FFD23F" stroke={TINTA} strokeWidth={3}
          d="M 0 -14 L 4 -4 L 14 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -14 -4 L -4 -4 Z" />
      ))}
    </g>);
};

// Diseños de prueba
export const DISENOS: Record<string, Diseno> = {
  chispa: {forma: 'gota', color: '#2EC4F1', sombra: '#1A9BD0', mejillas: '#FF7A9C', extremidades: '#2EC4F1', zapatos: '#FF4D6D',
    guantes: '#FFFFFF', antena: '#FFD23F', dientes: true},
  topo: {forma: 'pera', color: '#7D7AA6', sombra: '#625F8A', mejillas: '#F28AB0', extremidades: '#7D7AA6', zapatos: '#2B2350',
    guantes: '#FFFFFF', gafas: true, casco: '#FFC21A', nariz: '#FF7FA0', orejas: '#7D7AA6', dientes: true},
  bit: {forma: 'robot', color: '#FF8A1F', sombra: '#E0660A', extremidades: '#9AA6B8', zapatos: '#2B3A55', guantes: '#FFFFFF',
    antena: '#7CF5C8'},
};
