// Biblioteca de MOVIMIENTO de las mascotas (Chispa, Topo, Bit): ciclos de locomoción articulados y poses de actuación.
// Todo es función pura del fotograma: piernas, brazos, bote del cuerpo, inclinación y aplastamiento (squash & stretch).
//
// Coordenadas locales del personaje (las de Muneco.tsx): pies en (0,0), arriba es y negativo, hombros en (±150, -262),
// caderas en (±70, -130), mira hacia +x (el espejo lo da la vuelta). Unidades locales = píxeles / escala.
//
// - Las acciones de LOCOMOCIÓN (anda, corre, gatea, nada, vuela, trepa, resbala, cae, brinco, arrastrado) tienen un ciclo
//   de paso. Si el episodio las usa en un desplazamiento ("movimientos": [{"t": "3", "x": 800, "accion": "anda"}]) la fase
//   del ciclo sale de la DISTANCIA recorrida (los pies no patinan); usadas como acción suelta van con el reloj (en el sitio).
// - Las de ACTUACIÓN (explica, discute, llora…) son una pose con un pequeño bucle de vida.
// - Las de INTERACCIÓN (choca, abraza, sostiene, cargado) las pone el motor cuando hay un elemento «interaccion».
// Catálogo visual: composición «Catalogo» (src/mascotas/Catalogo.tsx). Documentación: references/mascotas.md.

export type AccionNueva =
  // locomoción
  | 'anda' | 'gatea' | 'nada' | 'vuela' | 'trepa' | 'resbala' | 'cae' | 'brinco' | 'arrastrado'
  // cuerpo
  | 'agacha' | 'sienta' | 'tropieza' | 'tira' | 'carga' | 'montado' | 'espalda'
  // actuación
  | 'explica' | 'discute' | 'llora' | 'asustado' | 'celebra' | 'encoge' | 'cruza' | 'aplaude' | 'facepalm' | 'susurra'
  | 'duerme' | 'come' | 'mapa' | 'prismaticos' | 'lupa'
  // interacción (las usa el motor; también valen sueltas)
  | 'choca' | 'abraza' | 'sostiene' | 'cargado';

type P2 = [number, number];
// pose parcial (mismos campos que Pose en Muneco.tsx); mi/md = mano relativa a su hombro
export type PoseParcial = Partial<{mi: P2; md: P2; dedoI: number; dedoD: number; incl: number; cejas: number; cejaD: number;
  ojos: number; bocaO: number; mira: P2; ojosT: 0 | 1 | 2 | 3}>;

export const POSES_NUEVAS: Record<AccionNueva, PoseParcial> = {
  anda: {incl: 3, mira: [1, 0]},
  gatea: {incl: 0, mira: [1, 0.3], cejas: 4},
  nada: {incl: 6, mira: [1, -0.3], cejas: -6, bocaO: 0.2},
  vuela: {incl: 10, mira: [1, 0], cejas: -10, bocaO: 0.35},
  trepa: {mira: [0, -1], cejas: 8},
  resbala: {ojos: 1.3, cejas: -24, bocaO: 0.8, mira: [0.4, -0.6]},
  cae: {ojos: 1.35, cejas: -28, bocaO: 1, mira: [0, 1]},
  brinco: {mi: [-120, -210], md: [120, -210], cejas: -18, ojos: 1.1, bocaO: 0.6},
  arrastrado: {ojos: 1.25, cejas: -20, bocaO: 0.7, mira: [1, 0]},
  agacha: {mi: [40, 190], md: [-40, 190], mira: [0.4, 0.3], cejas: -4},
  sienta: {mi: [-20, 170], md: [20, 170], incl: -2},
  tropieza: {ojos: 1.3, cejas: -24, bocaO: 0.75, mira: [1, 0.6]},
  tira: {cejas: 18, ojos: 0.9, bocaO: 0.15, mira: [1, 0]},
  carga: {cejas: 14, ojos: 0.95, bocaO: 0.2, mira: [0, -0.8]},
  montado: {mira: [1, 0], cejas: -6, bocaO: 0.1},
  espalda: {},
  explica: {cejas: -8, ojos: 1.05, mira: [0.6, -0.1]},
  discute: {incl: 9, cejas: 22, ojos: 0.92, mira: [1, 0]},
  llora: {ojosT: 2, cejas: -14, cejaD: 18, bocaO: 0.55, mi: [-60, 150], md: [60, 150]},
  asustado: {ojos: 1.35, cejas: -26, bocaO: 0.45, mira: [0.8, 0]},
  celebra: {ojosT: 1, bocaO: 0.9, cejas: -12},
  encoge: {mi: [-150, -40], md: [150, -40], cejas: -16, cejaD: 14, bocaO: 0.08, incl: 4, mira: [0.3, 0]},
  cruza: {mi: [240, 125], md: [-240, 105], cejas: 12, incl: -5, mira: [0.5, -0.1]},
  aplaude: {ojosT: 1, bocaO: 0.6, cejas: -10},
  facepalm: {md: [-150, -110], mi: [-30, 170], incl: 8, cejas: 6, ojosT: 2, bocaO: 0.1},
  susurra: {md: [-60, 12], incl: 10, mira: [1, 0], ojos: 0.85, cejas: 6, bocaO: 0.2},
  duerme: {ojosT: 2, bocaO: 0.25, incl: -9, cejas: -4, mi: [-30, 175], md: [30, 175]},
  come: {mi: [-40, 160], cejas: -10, ojosT: 1},
  mapa: {mi: [-20, 72], md: [20, 72], mira: [0, 0.9], cejas: -6, incl: 4},
  prismaticos: {mi: [100, -98], md: [-100, -98], mira: [1, 0], cejas: -4},
  lupa: {md: [-50, -40], mira: [0.8, 0], cejas: -6, cejaD: -12},
  choca: {md: [110, -240], cejas: -14, ojos: 1.1, bocaO: 0.7, mira: [1, -0.3]},
  abraza: {mi: [360, -10], md: [170, -30], ojosT: 1, bocaO: 0.35, incl: 6},
  sostiene: {mi: [70, -300], md: [-70, -300], cejas: 16, bocaO: 0.25, mira: [0, -1]},
  cargado: {mi: [-170, -150], md: [170, -150], ojos: 1.2, cejas: -20, bocaO: 0.6, mira: [0, 0.6]},
};

// acciones con ciclo de paso (las piernas y el bote salen del ciclo)
export const LOCO = new Set<string>(['anda', 'corre', 'gatea', 'nada', 'vuela', 'trepa', 'resbala', 'cae', 'brinco', 'arrastrado']);
// longitud de un ciclo completo (dos pasos) en unidades locales: distancia que avanza el cuerpo sin que patinen los pies
export const ZANCADA: Record<string, number> = {anda: 260, corre: 300, gatea: 170, nada: 320, vuela: 900, trepa: 150, resbala: 600,
  cae: 900, brinco: 900, arrastrado: 600};
// velocidad por defecto de un desplazamiento (px/s) si no trae «dur»
export const VELOCIDAD: Record<string, number> = {anda: 320, corre: 760, gatea: 170, nada: 230, vuela: 560, trepa: 190, resbala: 620,
  cae: 1100, brinco: 600, arrastrado: 420, sale: 900};

// resultado de un ciclo o de una acción con cuerpo propio: lo que no venga se queda como en reposo
export type Ciclo = {
  pieI?: P2; pieD?: P2;      // pies (absolutos, locales)
  manoI?: P2; manoD?: P2;    // manos (absolutas, locales); si no vienen, mandan las de la pose
  alto?: number;             // altura del cuerpo sobre los pies
  sq?: number;               // >0 aplasta · <0 estira
  incl?: number;             // inclinación extra (grados)
  dx?: number;               // desplazamiento lateral extra
  sinPiernas?: boolean;      // no dibujar piernas (montado en un vehículo)
  brazosDetras?: boolean;    // brazos por detrás del cuerpo (de espaldas)
};

const S = Math.sin, C = Math.cos, A = Math.abs, mx = Math.max;
const suave = (t: number) => { const u = Math.min(1, mx(0, t)); return u * u * (3 - 2 * u); };

// fase φ (radianes) del ciclo; a = fotogramas en la acción; g = fotograma global (para vida)
export const ciclo = (acc: string, phi: number, a: number, g: number): Ciclo | undefined => {
  const s = S(phi), c = C(phi);
  switch (acc) {
    case 'anda': return {
      pieI: [-45 + 65 * s, -mx(0, c) * 50], pieD: [45 - 65 * s, -mx(0, -c) * 50],
      manoI: [-195 - 55 * s, -100 - 14 * A(s)], manoD: [195 + 55 * s, -100 - 14 * A(s)],
      alto: 16 * (1 - A(s)), sq: 0.05 * A(s) - 0.02, incl: 3 + 2 * S(2 * phi)};
    case 'corre': return {
      pieI: [-50 + 75 * s, -mx(0, c) * 70], pieD: [50 - 75 * s, -mx(0, -c) * 70],
      manoI: [-190 + 70 * s, -142 - 40 * c], manoD: [190 - 70 * s, -142 + 40 * c],
      alto: A(s) * 22, incl: 10};
    case 'gatea': return {
      pieI: [-90 + 40 * s, -mx(0, c) * 28], pieD: [-30 - 40 * s, -mx(0, -c) * 28],
      manoI: [150 - 45 * s, -30 - mx(0, -c) * 40], manoD: [230 + 45 * s, -30 - mx(0, c) * 40],
      sq: 0.3, incl: 16 + 2 * S(2 * phi), alto: 6 * A(S(2 * phi))};
    case 'nada': return {
      pieI: [-60, -20 + 34 * S(2 * phi)], pieD: [60, -20 - 34 * S(2 * phi)],
      manoI: [-20 + 90 * c, -200 + 80 * s], manoD: [40 - 90 * c, -200 - 80 * s],
      alto: 30 + 14 * S(2 * phi), incl: 6};
    case 'vuela': return {
      pieI: [-110 + 18 * s, 30], pieD: [-20 + 18 * S(phi + 1.3), 38],
      manoI: [-350, -300 + 40 * S(phi * 2)], manoD: [330, -300 - 40 * S(phi * 2)],
      alto: 150 + 22 * S(g * 0.18), incl: 12};
    case 'trepa': return {
      pieI: [-60, -30 - 70 * mx(0, -s)], pieD: [60, -30 - 70 * mx(0, s)],
      manoI: [-110, -470 + 95 * s], manoD: [110, -470 - 95 * s], incl: 0};
    case 'resbala': return {
      pieI: [-60, 0], pieD: [190, -70 - 40 * S(a * 0.7)],
      manoI: [-150 + 170 * C(a * 0.9), -262 + 170 * S(a * 0.9)], manoD: [150 + 170 * C(a * 0.9 + Math.PI), -262 + 170 * S(a * 0.9 + Math.PI)],
      incl: -14 + 10 * S(a * 0.7)};
    case 'cae': return {
      pieI: [-100, -70 + 25 * S(a * 0.9)], pieD: [100, -60 - 25 * S(a * 0.9)],
      manoI: [-290 + 30 * S(a), -470 + 45 * C(a * 1.3)], manoD: [290 - 30 * S(a + 1), -470 + 45 * C(a * 1.3 + 2)],
      incl: 8 * S(a * 0.5)};
    case 'brinco': return {pieI: [-60, -50], pieD: [60, -50]};
    case 'arrastrado': return {
      pieI: [-60, 0], pieD: [40, -6], manoI: [190, -210], manoD: [300, -230],
      incl: -24 + 3 * S(a * 1.7), dx: 0};
    default: return undefined;
  }
};

// acciones de cuerpo propio (no locomoción): t0 = suavizado de entrada (0-1)
export const cuerpoAccion = (acc: string, a: number, g: number): Ciclo | undefined => {
  const e = suave(a / 8);
  switch (acc) {
    case 'agacha': return {sq: 0.28 * e, pieI: [-70 - 40 * e, 0], pieD: [70 + 40 * e, 0]};
    case 'sienta': return {alto: -98 * e, pieI: [-70 + 140 * e, -98 * e], pieD: [70 + 130 * e, -92 * e], sq: 0.04 * e};
    case 'tropieza': {
      if (a < 6) return {incl: 30 * (a / 6), pieD: [-120, -90 * (a / 6)], manoI: [120, -260], manoD: [240, -280]};
      if (a < 16) return {incl: 30, alto: 40 * S(((a - 6) / 10) * Math.PI), pieD: [-60, -40],
        manoI: [-150 + 150 * C(a * 1.2), -262 + 150 * S(a * 1.2)], manoD: [150 + 150 * C(a * 1.2 + 3), -262 + 150 * S(a * 1.2 + 3)]};
      const o = Math.exp(-(a - 16) / 5) * C((a - 16) * 0.7);
      return {incl: 30 * o, sq: 0.15 * o};
    }
    case 'tira': return {incl: -16, pieI: [-115, 0], pieD: [95, 0], manoI: [175, -150 + 6 * S(a * 2.1)], manoD: [225, -140 + 6 * S(a * 2.3)],
      sq: 0.03 * S(a * 2)};
    case 'carga': return {manoI: [-95, -575 + 8 * S(a * 1.3)], manoD: [95, -575 + 8 * S(a * 1.3)], pieI: [-110, 0], pieD: [110, 0],
      sq: 0.07 + 0.02 * S(a * 1.3)};
    case 'montado': return {sinPiernas: true, manoI: [140, -150 + 6 * S(a * 0.8)], manoD: [230, -165 + 6 * S(a * 0.8)]};
    case 'espalda': return {brazosDetras: true};
    case 'explica': return {manoI: [-300 + 40 * S(a * 0.21), -290 + 50 * S(a * 0.29)], manoD: [300 + 40 * S(a * 0.23 + 1), -320 + 60 * S(a * 0.19 + 2)]};
    case 'discute': return {manoD: [360, -390 + 50 * S(a * 0.95)], manoI: [-140, -150], incl: 9 + 2 * S(a * 0.95), sq: 0.03 * S(a * 0.95)};
    case 'llora': return {sq: 0.035 * S(a * 1.6), manoI: [-130 + 20 * S(a * 0.4), -380], manoD: [130 - 20 * S(a * 0.4 + 1), -380]};
    case 'asustado': return {dx: 5 * S(a * 2.9), pieI: [-30 + 10 * S(a * 2.4), 0], pieD: [30 - 10 * S(a * 2.4), 0],
      manoI: [-80, -285 + 6 * S(a * 3)], manoD: [80, -285 + 6 * S(a * 3.1)], sq: 0.05};
    case 'celebra': return {manoI: [-250, -540 + 70 * mx(0, S(a * 0.5))], manoD: [250, -540 + 70 * mx(0, -S(a * 0.5))],
      alto: 55 * A(S(a * 0.25)), pieI: [-80, A(S(a * 0.25)) > 0.3 ? -25 : 0], pieD: [80, A(S(a * 0.25)) > 0.3 ? -25 : 0]};
    case 'encoge': return {sq: -0.05 * e, alto: 8 * e};
    case 'aplaude': { const k = A(S(a * 0.7)); return {manoI: [-25 - 115 * k, -170], manoD: [25 + 115 * k, -170], alto: 6 * k}; }
    case 'duerme': return {sq: 0.05 * S(g * 0.09), incl: -9 + 2 * S(g * 0.09)};
    case 'come': {
      const b = mx(0, S(a * 0.18)) ** 2; // acerca la comida a la boca de vez en cuando
      return {manoD: [200 - 120 * b, -150 - 100 * b]};
    }
    case 'prismaticos': return {incl: 5 * S(a * 0.08)};
    case 'cargado': return {pieI: [-80, -20 + 25 * S(a * 1.1)], pieD: [80, -20 - 25 * S(a * 1.1)]};
    case 'sostiene': return {pieI: [-110, 0], pieD: [110, 0], sq: 0.05 + 0.02 * S(a * 1.4)};
    case 'choca': return a > 8 ? {sq: 0.06 * Math.exp(-(a - 8) / 4) * C((a - 8) * 0.8)} : undefined;
    case 'abraza': return {sq: 0.04 * S(a * 0.5)};
    default: return undefined;
  }
};

// mezcla de dos ciclos (para entrar y salir de una acción sin saltos)
const P0: Required<Pick<Ciclo, 'pieI' | 'pieD'>> = {pieI: [-82, 0], pieD: [82, 0]};
const l2 = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const mezclaCiclo = (a: Ciclo | undefined, b: Ciclo | undefined, t: number, manosA: [P2, P2], manosB: [P2, P2]): Ciclo => {
  const x = a ?? {}, y = b ?? {};
  return {
    pieI: l2(x.pieI ?? P0.pieI, y.pieI ?? P0.pieI, t), pieD: l2(x.pieD ?? P0.pieD, y.pieD ?? P0.pieD, t),
    manoI: l2(x.manoI ?? manosA[0], y.manoI ?? manosB[0], t), manoD: l2(x.manoD ?? manosA[1], y.manoD ?? manosB[1], t),
    alto: (x.alto ?? 0) + ((y.alto ?? 0) - (x.alto ?? 0)) * t, sq: (x.sq ?? 0) + ((y.sq ?? 0) - (x.sq ?? 0)) * t,
    incl: (x.incl ?? 0) + ((y.incl ?? 0) - (x.incl ?? 0)) * t, dx: (x.dx ?? 0) + ((y.dx ?? 0) - (x.dx ?? 0)) * t,
    sinPiernas: t > 0.5 ? y.sinPiernas : x.sinPiernas, brazosDetras: t > 0.5 ? y.brazosDetras : x.brazosDetras,
  };
};
