// Personas «de verdad» para las historias (sustituyen a las siluetas de palitos): cuerpo con volumen, manos, pies,
// ropa, pelo por capas, cara genérica con expresiones y parpadeo, sombreado cel (sombra y brillo de borde según la luz)
// y sombra en el suelo. Todo vectorial y determinista, sin IA. Las caras son genéricas (puntos y trazos), sin parecido
// con nadie: sirven igual para personas reales.
//
// Esqueleto (Pose): origen en el suelo entre los pies; y negativa hacia arriba. Por defecto la persona MIRA A LA
// IZQUIERDA (como las poses de andar y sentarse); `espejo` la gira.
//   cad = cadera · hom = centro de los hombros · cab = centro de la cabeza · bI/bD = [codo, mano] del brazo de delante
//   / de atrás · pI/pD = [rodilla, pie] de la pierna de delante / de atrás.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {TINTA} from './piezas';

export type P2 = [number, number];
export type Pose = {cad: P2; hom: P2; cab: P2; bI: [P2, P2]; bD: [P2, P2]; pI: [P2, P2]; pD: [P2, P2]};

// ---------- poses ----------
export const POSE_PIE: Pose = {cad: [0, -122], hom: [0, -212], cab: [-2, -248], bI: [[-10, -166], [-12, -122]], bD: [[12, -166], [14, -122]],
  pI: [[-6, -62], [-8, 0]], pD: [[8, -62], [10, 0]]};
export const poseAnda = (fase: number, amp = 1, inclina = 0): Pose => {
  const s = Math.sin(fase), c = Math.cos(fase);
  const bote = Math.abs(Math.cos(fase)) * 5 * amp;
  return {cad: [0, -120 - bote], hom: [-inclina, -210 - bote], cab: [-inclina * 1.4 - 2, -246 - bote],
    bI: [[-4 + s * 14 * amp - inclina, -166 - bote], [-6 + s * 34 * amp - inclina * 0.6, -124 - bote + Math.abs(s) * 6]],
    bD: [[6 - s * 14 * amp - inclina, -166 - bote], [8 - s * 34 * amp - inclina * 0.6, -124 - bote + Math.abs(s) * 6]],
    pI: [[-6 - s * 18 * amp, -62 - bote * 0.5 - Math.max(0, c) * 8 * amp], [-6 - s * 34 * amp, Math.min(0, -c * 16 * amp)]],
    pD: [[6 + s * 18 * amp, -62 - bote * 0.5 - Math.max(0, -c) * 8 * amp], [6 + s * 34 * amp, Math.min(0, c * 16 * amp)]]};
};
export const POSE_SENTADO: Pose = {cad: [0, -40], hom: [-4, -128], cab: [-8, -164], bI: [[-22, -86], [-46, -66]], bD: [[14, -88], [-10, -68]],
  pI: [[-50, -52], [-70, 0]], pD: [[-40, -48], [-60, 0]]};
export const POSE_CABIZBAJO: Pose = {cad: [0, -40], hom: [-14, -122], cab: [-34, -148], bI: [[-34, -80], [-52, -58]], bD: [[10, -82], [-18, -60]],
  pI: [[-50, -52], [-70, 0]], pD: [[-40, -48], [-60, 0]]};
export const POSE_TUMBADO: Pose = {cad: [40, -22], hom: [-52, -26], cab: [-90, -32], bI: [[-20, -14], [14, -12]], bD: [[-14, -22], [20, -20]],
  pI: [[90, -24], [138, -18]], pD: [[92, -18], [140, -12]]};
// sostenido por dos personas (brazos abiertos sobre sus hombros), piernas flojas
export const POSE_SUJETADO: Pose = {cad: [0, -116], hom: [-4, -206], cab: [-12, -240], bI: [[-46, -200], [-86, -214]], bD: [[42, -200], [82, -212]],
  pI: [[-4, -58], [-16, 0]], pD: [[10, -58], [22, 0]]};
// abrazo: los dos brazos hacia delante (hacia la izquierda), a la altura del pecho
export const POSE_ABRAZA: Pose = {cad: [0, -122], hom: [-6, -212], cab: [-10, -248], bI: [[-34, -184], [-64, -196]], bD: [[-20, -182], [-52, -200]],
  pI: [[-6, -62], [-8, 0]], pD: [[8, -62], [10, 0]]};
// brazos en alto (saluda o llama)
export const POSE_LLAMA: Pose = {...POSE_PIE, bI: [[-24, -230], [-30, -288]], bD: [[14, -168], [16, -124]]};

// ---------- utilidades ----------
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mid = (a: P2, b: P2, t = 0.5): P2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const f1 = (n: number) => n.toFixed(1);
/** cápsula afilada de a (radio ra) a b (radio rb) */
const capsula = (a: P2, b: P2, ra: number, rb: number) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return `M${f1(a[0] + nx * ra)},${f1(a[1] + ny * ra)} L${f1(b[0] + nx * rb)},${f1(b[1] + ny * rb)}`
    + ` A${f1(rb)},${f1(rb)} 0 0 0 ${f1(b[0] - nx * rb)},${f1(b[1] - ny * rb)} L${f1(a[0] - nx * ra)},${f1(a[1] - ny * ra)}`
    + ` A${f1(ra)},${f1(ra)} 0 0 0 ${f1(a[0] + nx * ra)},${f1(a[1] + ny * ra)} Z`;
};
const oscurece = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, '0');
  return `#${c(n >> 16)}${c((n >> 8) & 255)}${c(n & 255)}`;
};

type Forma = {d: string; fill: string};
/** un grupo de formas con contorno único (todas las tintas primero, luego los rellenos), sombra cel y brillo de borde */
const Bloque: React.FC<{id: string; formas: Forma[]; luz: P2; tinta?: number; sombra?: number; brillo?: number}> = (
  {id, formas, luz, tinta = 5.5, sombra = 0.24, brillo = 0.22}) => {
  const [lx, ly] = luz;
  const k = 7;
  const caja = {maskUnits: 'userSpaceOnUse' as const, x: -500, y: -700, width: 1000, height: 1000};
  return (
    <g>
      <defs>
        <mask id={`${id}-s`} {...caja}>
          {formas.map((s, i) => <path key={i} d={s.d} fill="#FFFFFF" />)}
          <g transform={`translate(${lx * k} ${ly * k})`}>{formas.map((s, i) => <path key={i} d={s.d} fill="#000000" />)}</g>
        </mask>
        <mask id={`${id}-b`} {...caja}>
          {formas.map((s, i) => <path key={i} d={s.d} fill="#FFFFFF" />)}
          <g transform={`translate(${-lx * 4} ${-ly * 4})`}>{formas.map((s, i) => <path key={i} d={s.d} fill="#000000" />)}</g>
        </mask>
      </defs>
      {formas.map((s, i) => <path key={`t${i}`} d={s.d} fill={TINTA} stroke={TINTA} strokeWidth={tinta * 2} strokeLinejoin="round" />)}
      {formas.map((s, i) => <path key={`r${i}`} d={s.d} fill={s.fill} />)}
      <rect x={-500} y={-700} width={1000} height={1000} fill="#1B1030" opacity={sombra} mask={`url(#${id}-s)`} />
      <rect x={-500} y={-700} width={1000} height={1000} fill="#FFF4DC" opacity={brillo} mask={`url(#${id}-b)`} />
    </g>
  );
};

// ---------- tipos públicos ----------
export type PeloPersona = 'corto' | 'rizado' | 'naufrago' | 'gorra' | 'mono' | 'largo' | 'calvo' | 'moño';
export type CaraPersona = 'neutra' | 'triste' | 'alegre' | 'cansada' | 'sorpresa' | 'cerrados' | 'ninguna';
export type PropsPersona = {
  x: number; y: number; esc?: number; pose: Pose; f?: number; semilla?: number;
  piel?: string; pelo?: PeloPersona; colorPelo?: string; largo?: number;   // largo 0-1: pelo y barba de náufrago
  barba?: boolean; camisa?: string | null; manga?: 'corta' | 'larga' | 'tirantes'; pantalon?: string;
  pantalonLargo?: boolean; vestido?: string; zapatos?: string | null; gorra?: string;
  cara?: CaraPersona; op?: number; rot?: number; espejo?: boolean; cabezaEsc?: number;
  luz?: P2;            // de dónde viene la luz, en pantalla (por defecto arriba a la derecha)
  sombraSuelo?: boolean;
};

export const PIEL_TONOS = {morena: '#8A5A3C', clara: '#E0AC85', media: '#B47A54', oscura: '#5E3A26'};

// ---------- la persona ----------
export const Persona: React.FC<PropsPersona> = ({
  x, y, esc = 1, pose: p, f: fFijo, semilla = 1, piel = PIEL_TONOS.morena, pelo = 'corto', colorPelo = '#2A1E17', largo: L = 0,
  barba, camisa = '#D9DDE3', manga = 'corta', pantalon = '#5B4A3A', pantalonLargo = false, vestido, zapatos = '#3A2E26', gorra = '#C8423A',
  cara = 'neutra', op = 1, rot = 0, espejo = false, luz, sombraSuelo = true, cabezaEsc = 1.18,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const fActual = useCurrentFrame();
  const f = fFijo ?? fActual;
  // la luz se da en pantalla; dentro del dibujo, si está en espejo, se invierte la x
  const lz0: P2 = luz ?? [0.75, -0.65];
  const lz: P2 = [espejo ? -lz0[0] : lz0[0], lz0[1]];
  const dir = -1; // mira a la izquierda
  const pielS = oscurece(piel, 0.86);
  const respira = Math.sin((f + semilla * 17) / 22) * 1.2;
  // brazos y piernas
  const hI: P2 = [p.cad[0] - 9, p.cad[1] + 4], hD: P2 = [p.cad[0] + 9, p.cad[1] + 4];
  const ua = (p.hom[0] - p.cad[0]), ub = (p.hom[1] - p.cad[1]); const ul = Math.hypot(ua, ub) || 1;
  const u: P2 = [ua / ul, ub / ul], s: P2 = [-u[1], u[0]];   // u: de la cadera a los hombros · s: lateral
  const sI: P2 = [p.hom[0] + s[0] * 15 - u[0] * 8, p.hom[1] + s[1] * 15 - u[1] * 8 + respira];
  const sD: P2 = [p.hom[0] - s[0] * 15 - u[0] * 8, p.hom[1] - s[1] * 15 - u[1] * 8 + respira];
  const ropaArriba = vestido ?? camisa;
  const pierna = (h: P2, rod: P2, pie: P2, color: string, atras: boolean): Forma[] => {
    const c = atras ? oscurece(color, 0.88) : color;
    const pc = atras ? oscurece(piel, 0.88) : piel;
    const out: Forma[] = [{d: capsula(h, rod, 12, 9.5), fill: vestido ? pc : (pantalonLargo ? c : c)}, {d: capsula(rod, pie, 9.5, 7.5), fill: pantalonLargo && !vestido ? c : pc}];
    if (!vestido && !pantalonLargo) out[0] = {d: capsula(h, rod, 12, 9.5), fill: pc};
    // pie / zapato hacia donde mira
    const zc = zapatos ? (atras ? oscurece(zapatos, 0.85) : zapatos) : pc;
    out.push({d: `M${f1(pie[0] + 8)},${f1(pie[1] - 9)} Q${f1(pie[0] + 10)},${f1(pie[1] + 3)} ${f1(pie[0] + 4)},${f1(pie[1] + 3)} L${f1(pie[0] + dir * 22)},${f1(pie[1] + 3)}`
      + ` Q${f1(pie[0] + dir * 28)},${f1(pie[1] - 2)} ${f1(pie[0] + dir * 16)},${f1(pie[1] - 9)} Z`, fill: zc});
    return out;
  };
  const shorts = (h: P2, rod: P2, color: string, atras: boolean): Forma => ({d: capsula(h, mid(h, rod, 0.72), 14, 12.5), fill: atras ? oscurece(color, 0.88) : color});
  const brazo = (hom: P2, codo: P2, mano: P2, atras: boolean): Forma[] => {
    const pc = atras ? oscurece(piel, 0.88) : piel;
    const rc = ropaArriba ? (atras ? oscurece(ropaArriba, 0.88) : ropaArriba) : pc;
    const out: Forma[] = [{d: capsula(hom, codo, 9, 7.5), fill: pc}, {d: capsula(codo, mano, 7.5, 6.5), fill: pc}];
    if (ropaArriba && manga !== 'tirantes') out.push({d: capsula(hom, manga === 'larga' ? codo : mid(hom, codo, 0.55), 10.5, 9.5), fill: rc});
    if (ropaArriba && manga === 'larga') out.push({d: capsula(codo, mid(codo, mano, 0.82), 9, 8), fill: rc});
    // mano (manopla con pulgar)
    const dx = mano[0] - codo[0], dy = mano[1] - codo[1], l = Math.hypot(dx, dy) || 1;
    const m: P2 = [mano[0] + (dx / l) * 6, mano[1] + (dy / l) * 6];
    out.push({d: `M${f1(m[0] - 8)},${f1(m[1])} a8,9 0 1,0 16,0 a8,9 0 1,0 -16,0 Z`, fill: pc});
    out.push({d: capsula(m, [m[0] + dir * 8, m[1] - 6], 3.4, 3), fill: pc});
    return out;
  };
  // torso
  const torso = (): Forma[] => {
    const T = (a: number, b: number): string => `${f1(p.cad[0] + u[0] * a + s[0] * b)},${f1(p.cad[1] + u[1] * a + s[1] * b + (a > ul * 0.5 ? respira : 0))}`;
    const H = ul;
    const ancho = 25, cintura = 19, cadera = 21;
    const d = `M${T(H - 6, ancho)} Q${T(H + 10, ancho * 0.2)} ${T(H + 8, 0)} Q${T(H + 10, -ancho * 0.2)} ${T(H - 6, -ancho)}`
      + ` Q${T(H * 0.55, -cintura - 4)} ${T(H * 0.3, -cintura)} L${T(-6, -cadera)} Q${T(-14, 0)} ${T(-6, cadera)} L${T(H * 0.3, cintura)}`
      + ` Q${T(H * 0.55, cintura + 4)} ${T(H - 6, ancho)} Z`;
    const out: Forma[] = [{d, fill: ropaArriba ?? piel}];
    if (vestido) {
      // falda hasta la rodilla
      const rod = mid(p.pI[0], p.pD[0]);
      out.push({d: `M${T(H * 0.3, -cintura)} L${f1(rod[0] - 30)},${f1(rod[1] + 6)} Q${f1(rod[0])},${f1(rod[1] + 14)} ${f1(rod[0] + 30)},${f1(rod[1] + 6)} L${T(H * 0.3, cintura)} Z`,
        fill: vestido});
    } else {
      out.push({d: `M${T(8, -cadera - 1)} L${T(-8, -cadera - 1)} Q${T(-16, 0)} ${T(-8, cadera + 1)} L${T(8, cadera + 1)} Z`, fill: pantalon});
    }
    if (ropaArriba && manga === 'tirantes') {
      // escote de camiseta de tirantes: piel en los hombros
      out.push({d: `M${T(H - 4, ancho - 2)} Q${T(H + 6, ancho * 0.4)} ${T(H - 14, 7)} L${T(H - 12, ancho - 3)} Z`, fill: piel});
      out.push({d: `M${T(H - 4, -ancho + 2)} Q${T(H + 6, -ancho * 0.4)} ${T(H - 14, -7)} L${T(H - 12, -ancho + 3)} Z`, fill: piel});
    }
    return out;
  };
  // cabeza
  const [cx, cy] = p.cab;
  const incl = Math.atan2(p.cab[0] - p.hom[0], -(p.cab[1] - p.hom[1])) * 57.3;
  const cuello: Forma = {d: capsula(p.hom, [lerp(p.hom[0], cx, 0.7), lerp(p.hom[1], cy, 0.7)], 8.5, 8), fill: pielS};
  const parpadea = ((f + semilla * 53) % 113) < 4;
  const cabeza = `M${f1(cx - 22)},${f1(cy - 4)} C${f1(cx - 23)},${f1(cy - 32)} ${f1(cx + 23)},${f1(cy - 32)} ${f1(cx + 22)},${f1(cy - 4)}`
    + ` C${f1(cx + 22)},${f1(cy + 16)} ${f1(cx + 10)},${f1(cy + 27)} ${f1(cx + dir * 4)},${f1(cy + 27)} C${f1(cx - 12)},${f1(cy + 27)} ${f1(cx - 22)},${f1(cy + 16)} ${f1(cx - 22)},${f1(cy - 4)} Z`;
  const oreja: Forma = {d: `M${f1(cx - dir * 13 - 5)},${f1(cy + 2)} a5,7 0 1,0 10,0 a5,7 0 1,0 -10,0 Z`, fill: piel};
  // pelo: capa de atrás (antes de la cabeza) y de delante (después)
  const cp = colorPelo;
  const peloAtras: Forma[] = [];
  const peloDelante: Forma[] = [];
  const sway = Math.sin((f + semilla * 11) / 18) * 3;
  if (pelo === 'naufrago' || pelo === 'largo') {
    const l = pelo === 'largo' ? 0.7 : L;
    peloAtras.push({d: `M${f1(cx - 22)},${f1(cy - 8)} Q${f1(cx - 14 + sway)},${f1(cy + 24 + 40 * l)} ${f1(cx + 2 + sway)},${f1(cy + 34 + 60 * l)}`
      + ` L${f1(cx + 26 + sway)},${f1(cy + 30 + 56 * l)} Q${f1(cx + 34)},${f1(cy + 16 + 36 * l)} ${f1(cx + 25)},${f1(cy - 8)} Z`, fill: cp});
  }
  if (pelo === 'moño') peloAtras.push({d: `M${f1(cx - dir * 18 - 13)},${f1(cy - 24)} a13,13 0 1,0 26,0 a13,13 0 1,0 -26,0 Z`, fill: cp});
  const casquete = (bajo: number) => `M${f1(cx - 24)},${f1(cy + bajo)} C${f1(cx - 27)},${f1(cy - 36)} ${f1(cx + 27)},${f1(cy - 36)} ${f1(cx + 24)},${f1(cy + bajo)}`
    + ` Q${f1(cx + 14)},${f1(cy - 14)} ${f1(cx + dir * 4)},${f1(cy - 16)} Q${f1(cx - 14)},${f1(cy - 18)} ${f1(cx - 24)},${f1(cy + bajo)} Z`;
  if (pelo === 'corto' || pelo === 'largo' || pelo === 'moño') peloDelante.push({d: casquete(-2), fill: cp});
  if (pelo === 'naufrago') {
    peloDelante.push({d: casquete(2 + L * 4), fill: cp});
    // mechones que caen por la frente y por detrás de la oreja
    peloDelante.push({d: `M${f1(cx - dir * 12)},${f1(cy - 18)} Q${f1(cx - dir * 30 + sway)},${f1(cy + 10)} ${f1(cx - dir * 22 + sway)},${f1(cy + 30 + 40 * L)} Q${f1(cx - dir * 12)},${f1(cy + 10)} ${f1(cx - dir * 6)},${f1(cy - 8)} Z`, fill: cp});
  }
  if (pelo === 'rizado') {
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1.05 + i * 0.15);
      peloDelante.push({d: `M${f1(cx + Math.cos(a) * 20 - 10)},${f1(cy - 6 + Math.sin(a) * 22)} a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0 Z`, fill: cp});
    }
  }
  if (pelo === 'calvo') {
    peloDelante.push({d: `M${f1(cx - dir * 22)},${f1(cy - 4)} Q${f1(cx - dir * 24)},${f1(cy + 10)} ${f1(cx - dir * 16)},${f1(cy + 12)} L${f1(cx - dir * 14)},${f1(cy - 6)} Z`, fill: cp});
  }
  if (pelo === 'gorra') {
    peloDelante.push({d: `M${f1(cx - 24)},${f1(cy - 2)} C${f1(cx - 26)},${f1(cy - 38)} ${f1(cx + 26)},${f1(cy - 38)} ${f1(cx + 24)},${f1(cy - 2)} Z`, fill: gorra});
    peloDelante.push({d: capsula([cx + dir * 14, cy - 4], [cx + dir * 44, cy - 2], 5, 4), fill: oscurece(gorra, 0.8)});
  }
  if (pelo === 'mono') {
    peloDelante.push({d: casquete(2), fill: cp});
    peloDelante.push({d: `M${f1(cx - dir * 20 - 11)},${f1(cy - 24)} a11,11 0 1,0 22,0 a11,11 0 1,0 -22,0 Z`, fill: cp});
  }
  const conBarba = barba || (pelo === 'naufrago' && L > 0.15);
  const lb = pelo === 'naufrago' ? L : 0.25;
  const barbaF: Forma | null = conBarba ? {d: `M${f1(cx - 21)},${f1(cy + 2)} Q${f1(cx - 20)},${f1(cy + 24 + 22 * lb)} ${f1(cx + dir * 4 + sway * 0.6)},${f1(cy + 30 + 30 * lb)}`
    + ` Q${f1(cx + 20)},${f1(cy + 22 + 20 * lb)} ${f1(cx + 21)},${f1(cy + 2)} Q${f1(cx + 10)},${f1(cy + 16)} ${f1(cx + dir * 4)},${f1(cy + 16)} Q${f1(cx - 10)},${f1(cy + 16)} ${f1(cx - 21)},${f1(cy + 2)} Z`, fill: cp} : null;
  // rasgos (genéricos): ojo cercano y lejano, cejas, nariz, boca
  const ex1 = cx + dir * 13, ex2 = cx + dir * -1, ey = cy - 2;
  const ojos = () => {
    if (cara === 'ninguna') return null;
    const cerrados = parpadea || cara === 'cerrados';
    const col = '#20160F';
    const ojo = (ex: number, r: number) => {
      if (cerrados) return <path d={`M${f1(ex - r - 1)},${f1(ey)} Q${f1(ex)},${f1(ey + r * 0.9)} ${f1(ex + r + 1)},${f1(ey)}`} stroke={col} strokeWidth={2.6} fill="none" strokeLinecap="round" />;
      if (cara === 'alegre') return <path d={`M${f1(ex - r - 1)},${f1(ey + 1)} Q${f1(ex)},${f1(ey - r * 1.3)} ${f1(ex + r + 1)},${f1(ey + 1)}`} stroke={col} strokeWidth={2.8} fill="none" strokeLinecap="round" />;
      const ry = cara === 'sorpresa' ? r * 1.35 : cara === 'cansada' ? r * 0.55 : r * 1.1;
      return (
        <g>
          <ellipse cx={ex} cy={ey} rx={r * (cara === 'sorpresa' ? 1.15 : 0.9)} ry={ry} fill={col} />
          <circle cx={ex + dir * -1} cy={ey - ry * 0.4} r={r * 0.32} fill="#FFFFFF" opacity={0.85} />
          {cara === 'cansada' ? <path d={`M${f1(ex - r - 1.5)},${f1(ey - ry - 0.5)} L${f1(ex + r + 1.5)},${f1(ey - ry - 0.5)}`} stroke={col} strokeWidth={2.2} /> : null}
        </g>
      );
    };
    const ceja = (ex: number, interior: number) => {
      const yb = ey - 9;
      const sube = cara === 'triste' ? -4 : cara === 'sorpresa' ? -4 : cara === 'cansada' ? 1 : 0;
      const inc = cara === 'triste' ? -3 : 0; // el lado interior sube en tristeza
      const xi = ex + interior * 5, xo = ex - interior * 5;
      return <path d={`M${f1(xo)},${f1(yb + sube)} L${f1(xi)},${f1(yb + sube + inc)}`} stroke={col} strokeWidth={2.6} strokeLinecap="round" opacity={0.85} />;
    };
    return (
      <g>
        {ojo(ex1, 3.4)}
        {ojo(ex2, 2.9)}
        {ceja(ex1, 1)}
        {ceja(ex2, -1)}
      </g>
    );
  };
  const nariz = <path d={`M${f1(cx + dir * 20)},${f1(cy - 4)} Q${f1(cx + dir * 27)},${f1(cy + 6)} ${f1(cx + dir * 19)},${f1(cy + 8)}`} fill={piel} stroke={TINTA} strokeWidth={2.6} strokeLinejoin="round" />;
  const boca = () => {
    if (cara === 'ninguna') return null;
    const bx = cx + dir * 9, by = cy + 14;
    const col = '#3A1E16';
    if (conBarba && lb > 0.6) return null;
    if (cara === 'alegre') return <path d={`M${f1(bx - 6)},${f1(by - 1)} Q${f1(bx)},${f1(by + 6)} ${f1(bx + 6)},${f1(by - 1)}`} stroke={col} strokeWidth={2.4} fill="none" strokeLinecap="round" />;
    if (cara === 'triste') return <path d={`M${f1(bx - 5)},${f1(by + 3)} Q${f1(bx)},${f1(by - 2)} ${f1(bx + 5)},${f1(by + 3)}`} stroke={col} strokeWidth={2.4} fill="none" strokeLinecap="round" />;
    if (cara === 'sorpresa') return <ellipse cx={bx} cy={by + 1} rx={3.2} ry={4.2} fill={col} />;
    return <path d={`M${f1(bx - 4)},${f1(by)} L${f1(bx + 4)},${f1(by + 0.5)}`} stroke={col} strokeWidth={2.4} strokeLinecap="round" />;
  };
  const delante = !vestido && !pantalonLargo;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(espejo ? -1 : 1) * esc} ${esc})`} opacity={op}>
      {sombraSuelo ? <ellipse cx={-lz[0] * 24} cy={2} rx={46} ry={8} fill="#1B1030" opacity={0.22} /> : null}
      {/* brazo y pierna de atrás */}
      <Bloque id={`${uid}a`} luz={lz} formas={brazo(sD, p.bD[0], p.bD[1], true)} />
      <Bloque id={`${uid}b`} luz={lz} formas={[...pierna(hD, p.pD[0], p.pD[1], pantalon, true), ...(delante ? [shorts(hD, p.pD[0], pantalon, true)] : [])]} />
      {/* pierna de delante */}
      <Bloque id={`${uid}c`} luz={lz} formas={[...pierna(hI, p.pI[0], p.pI[1], pantalon, false), ...(delante ? [shorts(hI, p.pI[0], pantalon, false)] : [])]} />
      {/* torso, cuello, pelo de atrás y cabeza */}
      <Bloque id={`${uid}d`} luz={lz} formas={[...peloAtras, cuello, ...torso()]} />
      <g transform={`rotate(${f1(incl * 0.4)} ${f1(cx)} ${f1(cy + 20)}) translate(${f1(cx)} ${f1(cy + 24)}) scale(${cabezaEsc}) translate(${f1(-cx)} ${f1(-cy - 24)})`}>
        <Bloque id={`${uid}e`} luz={lz} formas={[oreja, {d: cabeza, fill: piel}]} />
        <ellipse cx={cx + dir * 12} cy={cy + 8} rx={6} ry={3.5} fill="#E0705A" opacity={0.25} />
        {ojos()}
        {nariz}
        {boca()}
        {peloDelante.length || barbaF ? <Bloque id={`${uid}f`} luz={lz} tinta={4} formas={[...peloDelante, ...(barbaF ? [barbaF] : [])]} /> : null}
        {/* mechones: trazos de textura en el pelo */}
        {pelo === 'naufrago' && L > 0.3 ? [0, 1, 2].map((i) => (
          <path key={i} d={`M${f1(cx - dir * (4 + i * 8))},${f1(cy - 22)} Q${f1(cx - dir * (10 + i * 8) + sway)},${f1(cy + 10)} ${f1(cx - dir * (6 + i * 9) + sway)},${f1(cy + 26 + 30 * L)}`}
            stroke="#4A382C" strokeWidth={2.2} fill="none" opacity={0.7} strokeLinecap="round" />
        )) : null}
      </g>
      {/* brazo de delante */}
      <Bloque id={`${uid}g`} luz={lz} formas={brazo(sI, p.bI[0], p.bI[1], false)} />
    </g>
  );
};
