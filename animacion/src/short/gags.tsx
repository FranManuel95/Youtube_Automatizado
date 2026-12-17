// Biblioteca de gags de reacción para las mascotas (Chispa, Topo, Bit): deformaciones del cuerpo, cambios de color y
// piezas dibujadas pegadas al personaje. Cada gag es una función del fotograma dentro del gag (a) y de su duración.
// Uso en episodio.json: {"tipo": "gag", "gag": "tortita", "quien": "topo", "desde": "4+48", "hasta": "5" (opcional),
//   "objeto": "chatarra" (solo incrustado), "propio": true (gag exclusivo de la historia: lo cuenta el auditor)}
// Sonido propio de cada gag: animacion/herramientas/sonido_mascotas.py (sonido_gag). Muestra: composición GagsMuestra.
import React from 'react';
import {interpolate, interpolateColors} from 'remotion';

export type Gag =
  // Topo (y cualquiera, salvo los que necesitan casco)
  | 'tortita'        // aplastado como una tortita y se recupera con «boing»
  | 'carbonizado'    // tiznado de negro, humeando, solo le parpadean los ojos
  | 'congelado'      // bloque de hielo; al final estalla en trozos
  | 'chicle'         // pegado al suelo: se estira hacia arriba con hebras de chicle y vuelve de golpe
  | 'disparado'      // sale disparado hacia arriba, desaparece y cae en plano
  | 'flan'           // tiembla como un flan
  | 'globo'          // se deshincha como un globo, revolotea y se vuelve a hinchar
  | 'alma'           // el alma (translúcida) sale del cuerpo y vuelve de golpe
  | 'sin_casco'      // pierde el casco (sale volando y rebota en el suelo) y se tapa la calva (casco)
  | 'incrustado'     // un objeto se le queda clavado en la cabeza (objeto: chatarra | ladrillo | tornillo)
  | 'mandibula'      // mandíbula al suelo y lengua desenrollada como una alfombra
  | 'escondido'      // se mete dentro de su casco; solo asoman los ojos (casco)
  | 'abollado'       // el casco se le abolla y se le hunde hasta las gafas (casco)
  | 'hundido'        // cae por un agujero/grieta del suelo; solo asoma la mano; luego sale de un salto
  | 'vuela_paraguas' // un paraguas se lo lleva el viento colgado; al final se da la vuelta y cae
  | 'enredado'       // enredado en cables (con un enchufe y un auricular colgando)
  | 'pegado'         // aplastado contra una pared (objeto: "derecha" para la pared a la derecha) y se despega
  // Bit
  | 'error404'       // pantalla con ERROR 404 y glitch; tiembla y se reinicia
  | 'antena_chispas' // la antena echa chispas (también Chispa)
  // Chispa
  | 'erizada'        // se eriza entera (pinchos alrededor del cuerpo)
  | 'ojos_tapados'   // se tapa los ojos y mira entre los dedos
  // --- ampliación (cualquiera salvo los marcados) ---
  | 'corazones'      // ojos de corazón que laten y corazoncitos que suben (enamorado)
  | 'bombilla'       // ¡idea!: se enciende una bombilla sobre la cabeza y levanta el dedo
  | 'derretida'      // se derrite en un charco y vuelve a formarse
  | 'mareo'          // mareado: ojos en espiral, pajaritos/estrellas girando, se bambolea en círculo
  | 'vapor'          // furia: se pone rojo y le sale vapor a chorro por la cabeza (silbato de olla)
  | 'revolcon'       // se tira al suelo muerto de risa y rueda
  | 'ojos_estrella'  // deslumbrado: ojos de estrella brillantes con destellos
  | 'sonrojo'        // vergüenza: mejillas rojas que brillan, se encoge y se balancea
  // --- Bit (pantalla) ---
  | 'pantallazo_azul' // pantalla azul «:(» con porcentaje; se queda colgado
  | 'cortocircuito'   // chispas por todo el cuerpo, humo y tornillos que saltan
  | 'escaneo'         // rayo láser que barre hacia delante («ESCANEANDO…»)
  | 'descargando';    // barra de progreso en la pantalla hasta «¡LISTO!»

export type GagActivo = {gag: Gag; a: number; dur: number; objeto?: string};

// duración por defecto en fotogramas (si el elemento no trae «hasta»)
export const DUR_GAG: Record<Gag, number> = {
  tortita: 34, carbonizado: 70, congelado: 70, chicle: 50, disparado: 56, flan: 40, globo: 56, alma: 54, sin_casco: 64,
  incrustado: 90, mandibula: 40, escondido: 60, abollado: 60, hundido: 70, vuela_paraguas: 80, enredado: 70, pegado: 56,
  error404: 46, antena_chispas: 40, erizada: 40, ojos_tapados: 54,
  corazones: 60, bombilla: 50, derretida: 70, mareo: 60, vapor: 54, revolcon: 70, ojos_estrella: 50, sonrojo: 54,
  pantallazo_azul: 70, cortocircuito: 56, escaneo: 60, descargando: 76,
};
// gags que solo tienen sentido en Bit (dibujan en su pantalla)
export const SOLO_BIT = new Set<Gag>(['pantallazo_azul', 'escaneo', 'descargando']);

type P2 = [number, number];
export type PoseGag = Partial<{mi: P2; md: P2; dedoI: number; dedoD: number; incl: number; cejas: number; cejaD: number; ojos: number;
  bocaO: number; mira: P2; ojosT: 0 | 1 | 2 | 3}>;
export type ModGag = {
  k: number;               // intensidad (0-1) para mezclar la pose
  sx: number; sy: number;  // multiplicadores de escala del cuerpo (pies fijos)
  alto: number; dx: number; incl: number;
  pose?: PoseGag;
  colores?: Record<string, string>; mezcla?: number; // colores del diseño a los que se mezcla (0-1)
  ocultaCasco?: boolean; ocultaCuerpo?: boolean; sinSombra?: boolean;
  hundir?: number;         // el cuerpo baja bajo el suelo (y se recorta)
};

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TINTA = '#1B1530';
const L = 9;
export const rnd = (n: number) => { const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const muelle = (t: number, tau = 4, w = 0.9) => Math.exp(-t / tau) * Math.cos(t * w); // 1 → oscila → 0

export const NEGRO_CARBON: Record<string, string> = {color: '#2B2629', sombra: '#1C181B', extremidades: '#2B2629', casco: '#3B3436',
  orejas: '#2B2629', nariz: '#3B3436', mejillas: '#2B2629', guantes: '#4A4446', zapatos: '#1C181B', antena: '#4A4446'};
const HIELO: Record<string, string> = {color: '#BDE6F5', sombra: '#93CDE6', extremidades: '#BDE6F5', casco: '#D6F1FA', orejas: '#BDE6F5',
  nariz: '#A9DDF0', mejillas: '#A9DDF0', guantes: '#E8F8FF', zapatos: '#8EC3D9', antena: '#E8F8FF'};

export const modGag = (G: GagActivo): ModGag => {
  const {a, dur} = G;
  const k = interpolate(a, [0, 3, dur - 6, dur], [0, 1, 1, 0], cl);
  const m: ModGag = {k, sx: 1, sy: 1, alto: 0, dx: 0, incl: 0};
  switch (G.gag) {
    case 'tortita': {
      const t0 = dur - 16;
      if (a < 2) { m.sx = 1 + 0.35 * a; m.sy = 1 - 0.35 * a; }
      else if (a < t0) { m.sx = 1.7 + 0.03 * Math.sin(a * 0.8); m.sy = 0.3; }
      else { const o = muelle(a - t0, 4.5, 0.85); m.sx = 1 + 0.7 * o; m.sy = 1 - 0.7 * o; m.alto = Math.max(0, -140 * o); }
      m.pose = {ojos: 1.25, cejas: -16, bocaO: 0.2, mi: [-170, 60], md: [170, 60], mira: [0, 0]};
      break;
    }
    case 'carbonizado':
      m.mezcla = interpolate(a, [0, 2, dur - 14, dur], [0, 1, 1, 0], cl); m.colores = NEGRO_CARBON;
      m.pose = {ojos: 1.15, cejas: -6, bocaO: 0.25, mira: [0, 0], mi: [-60, 175], md: [60, 175]};
      m.sy = 1 - 0.03 * Math.sin(a * 0.3); m.incl = -3;
      break;
    case 'congelado': {
      m.mezcla = 0.7 * interpolate(a, [0, 3, dur - 10, dur - 8], [0, 1, 1, 0], cl); m.colores = HIELO;
      m.pose = {ojos: 1.15, cejas: -18, bocaO: 0.35, mi: [-110, -60], md: [110, -60]};
      if (a > dur - 10) m.alto = 30 * Math.max(0, Math.sin(((a - dur + 10) / 10) * Math.PI));
      break;
    }
    case 'chicle': {
      const sube = dur * 0.62;
      if (a < sube) {
        const t = a / sube;
        m.alto = 320 * (1 - (1 - t) ** 2) + 12 * Math.sin(a * 0.9);
        m.sy = 1 + 0.28 * t; m.sx = 1 - 0.14 * t;
      } else {
        const t = a - sube;
        m.alto = Math.max(0, 320 * (1 - t / 5));
        if (t >= 5) { const o = muelle(t - 5, 4, 0.9); m.sx = 1 + 0.35 * o; m.sy = 1 - 0.32 * o; }
      }
      m.pose = {mi: [-100, -230], md: [100, -230], cejas: 16, bocaO: 0.45, ojos: 0.95, mira: [0, -0.8]};
      break;
    }
    case 'disparado': {
      const F = dur - 22;
      if (a < 5) { m.sx = 1.2; m.sy = 0.78; }
      else if (a < 5 + F) { const t = (a - 5) / F; m.alto = 4 * 3000 * t * (1 - t); m.sy = 1.3; m.sx = 0.78; }
      else { const o = muelle(a - 5 - F, 4, 0.9); m.sx = 1 + 0.75 * o; m.sy = 1 - 0.7 * o; }
      m.pose = a < 5 + F ? {mi: [-90, -240], md: [90, -240], bocaO: 1, ojos: 1.3, cejas: -26} : {ojosT: 3, bocaO: 0.4, cejas: -14};
      break;
    }
    case 'flan': {
      const d = Math.exp(-a / (dur * 0.7)) * interpolate(a, [dur - 6, dur], [1, 0], cl);
      m.sx = 1 + 0.17 * Math.sin(a * 1.7) * d; m.sy = 1 - 0.15 * Math.sin(a * 1.7) * d;
      m.incl = 8 * Math.sin(a * 1.7 + 1.3) * d;
      m.pose = {cejas: -20, ojos: 1.15, bocaO: 0.3, mira: [0.3 * Math.sin(a * 1.1), 0], mi: [-60, 120], md: [60, 120]};
      break;
    }
    case 'globo': {
      const fin = dur * 0.7;
      if (a < fin) {
        const t = a / fin, r = Math.min(1, a / 6);
        const s = 1 - 0.55 * (1 - (1 - t) ** 2);
        m.sx = s * (1 + 0.06 * Math.sin(a * 1.9)); m.sy = s;
        m.dx = 110 * Math.sin(a * 0.55) * r; m.alto = 260 * Math.abs(Math.sin(a * 0.3)) * r; m.incl = 35 * Math.sin(a * 0.8) * r;
      } else {
        const t = a - fin, o = muelle(t, 3.5, 1.1);
        const s = Math.min(1, 0.45 + t * 0.2);
        m.sx = s + 0.18 * o * (s >= 1 ? 1 : 0); m.sy = s - 0.12 * o * (s >= 1 ? 1 : 0);
      }
      m.pose = {bocaO: 0.8, ojos: 1.2, cejas: -22, mi: [-140, -20 + 60 * Math.sin(a * 1.4)], md: [140, -20 - 60 * Math.sin(a * 1.4)]};
      break;
    }
    case 'alma':
      m.pose = {ojosT: 2, bocaO: 0.55, mi: [-25, 195], md: [25, 195], cejas: -6};
      m.sy = 0.96; m.incl = -7;
      break;
    case 'sin_casco': {
      m.ocultaCasco = a >= 3 && a < dur - 6;
      m.pose = a < 22 ? {ojos: 1.25, cejas: -22, mira: [0.6, -1], bocaO: 0.5} : {ojos: 1.15, cejas: -12, mira: [0.8, 0.4], md: [-110, -220], bocaO: 0.2};
      if (a < 6) { m.sy = 1 - 0.1 * Math.sin((a / 6) * Math.PI); }
      break;
    }
    case 'incrustado':
      m.pose = {cejas: -16, ojos: 1.1, mira: [0.15, -1], bocaO: 0.25};
      if (a < 6) { m.sy = 1 - 0.18 * Math.sin((a / 6) * Math.PI); m.sx = 1 + 0.1 * Math.sin((a / 6) * Math.PI); }
      break;
    case 'mandibula':
      m.pose = {ojos: 1.35, cejas: -30, bocaO: 0, mi: [-60, 150], md: [60, 150]};
      m.sy = 1 + 0.05 * k;
      break;
    case 'escondido': {
      const ent = 6, sal = dur - 8;
      if (a < ent) { const t = a / ent; m.sx = 1 - 0.65 * t; m.sy = 1 - 0.65 * t; }
      else if (a < sal) { m.ocultaCuerpo = true; m.sinSombra = false; }
      else { const o = muelle(a - sal, 3, 1); const s = Math.min(1, 0.35 + (a - sal) * 0.25); m.sx = s + 0.15 * o; m.sy = s - 0.1 * o; }
      m.pose = {ojos: 1.2, cejas: -16};
      break;
    }
    case 'abollado':
      m.ocultaCasco = true;
      m.pose = {cejas: 14, ojos: 0.9, mira: [0, -0.7], bocaO: 0.2, mi: [-120, 0], md: [120, 0]};
      if (a < 8) { const o = Math.sin((a / 8) * Math.PI); m.sy = 1 - 0.22 * o; m.sx = 1 + 0.12 * o; }
      m.incl = 4 * Math.sin(a * 0.25) * Math.exp(-a / 30);
      break;
    case 'hundido': {
      const sal = dur - 14;
      if (a < 8) m.hundir = 900 * (a / 8) ** 2;
      else if (a < sal) m.hundir = 900;
      else { const t = (a - sal) / 8; m.hundir = t < 1 ? 900 * (1 - t) : 0; if (t >= 1) m.alto = Math.max(0, 160 * Math.sin(((a - sal - 8) / 6) * Math.PI)); }
      m.pose = {mi: [-80, -220], md: [80, -220], ojos: 1.3, bocaO: 0.9, cejas: -26};
      m.sinSombra = a >= 4 && a < sal + 8;
      break;
    }
    case 'vuela_paraguas': {
      const sube = dur - 18;
      if (a < sube) {
        const t = interpolate(a, [4, sube], [0, 1], cl);
        m.alto = 700 * t * t + 30 * Math.sin(a * 0.35) * t;
        m.dx = (G.objeto === 'izquierda' ? -1 : 1) * 420 * t * t;
        m.incl = 9 * Math.sin(a * 0.3) * t;
      } else {
        const t = (a - sube) / 9;
        m.alto = t < 1 ? 700 * (1 - t * t) : 0;
        m.dx = (G.objeto === 'izquierda' ? -1 : 1) * 420 * Math.max(0, 1 - Math.max(0, t) * 0.4);
        if (t >= 1) { const o = muelle(a - sube - 9, 3.5, 0.9); m.sx = 1 + 0.6 * o; m.sy = 1 - 0.55 * o; }
      }
      m.pose = {mi: [150, -378], md: [-150, -378], ojos: 1.2, cejas: -20, bocaO: 0.7, mira: [0, -1]};
      break;
    }
    case 'enredado':
      m.pose = {mi: [-10, 150], md: [10, 150], cejas: 12, ojos: 1.0, bocaO: 0.3, mira: [0.6 * Math.sin(a * 0.4), 0.2]};
      m.sx = 0.93; m.incl = 5 * Math.sin(a * 0.45) * k;
      break;
    case 'pegado': {
      const lado = G.objeto === 'derecha' ? 1 : -1, sal = dur - 14;
      const p = a < 3 ? a / 3 : a < sal ? 1 : Math.max(0, 1 - (a - sal) / 10);
      m.sx = 1 - 0.66 * p; m.dx = lado * 165 * p;
      if (a >= sal && a < sal + 10) m.alto = 0;
      m.pose = {mi: [-130, -150], md: [130, -150], ojos: 1.15, cejas: -14, bocaO: 0.35, mira: [lado * 0.8, 0]};
      break;
    }
    case 'error404': {
      const jit = a < dur - 8 ? 1 : 0;
      m.dx = (rnd(a) - 0.5) * 18 * jit; m.incl = (rnd(a + 99) - 0.5) * 5 * jit;
      m.pose = {mi: [-50, 175], md: [50, 175], bocaO: 0};
      break;
    }
    case 'antena_chispas':
      m.incl = (rnd(a) - 0.5) * 8 * k; m.sy = 1 + 0.04 * (rnd(a + 5) - 0.5);
      m.pose = {cejas: -26, ojos: 1.3, bocaO: 0.65, mi: [-110, -200], md: [110, -200]};
      break;
    case 'erizada':
      if (a < 10) m.alto = 110 * Math.sin((a / 10) * Math.PI);
      m.sy = 1 + 0.06 * k;
      m.pose = {ojos: 1.3, cejas: -28, bocaO: 0.7, mi: [-115, -205], md: [115, -205]};
      break;
    case 'ojos_tapados': {
      const asoma = interpolate(a, [dur * 0.4, dur * 0.48, dur * 0.8, dur * 0.88], [0, 1, 1, 0], cl);
      m.pose = {mi: [86, -112], md: [-86, -112 + 58 * asoma], cejas: -14, bocaO: 0.25, mira: [0.3, 0.1]};
      m.sx = 1 + 0.015 * Math.sin(a * 2.4); m.incl = -3;
      break;
    }
    case 'corazones':
      m.incl = 6 * Math.sin(a * 0.18) * k; m.alto = 12 * Math.abs(Math.sin(a * 0.18)) * k;
      m.sx = 1 + 0.03 * Math.max(0, Math.sin(a * 0.6)); m.sy = m.sx;
      m.pose = {mi: [140, -110], md: [-140, -110], bocaO: 0.25, cejas: -14, ojosT: 1};
      break;
    case 'bombilla':
      if (a < 8) m.alto = 60 * Math.sin((a / 8) * Math.PI);
      m.pose = {md: [30, -250], dedoD: 1, cejas: -20, ojos: 1.2, bocaO: 0.6, mira: [0.2, -1]};
      break;
    case 'derretida': {
      const baja = dur * 0.35, sube = dur - 14;
      const t = a < baja ? (a / baja) ** 1.5 : a < sube ? 1 : Math.max(0, 1 - (a - sube) / 9);
      m.sy = 1 - 0.78 * t; m.sx = 1 + 0.55 * t;
      if (a >= sube + 9) { const o = muelle(a - sube - 9, 3.5, 1); m.sy = 1 - 0.25 * o; m.sx = 1 + 0.25 * o; }
      m.pose = {ojos: 1.1, cejas: -12, cejaD: 10, bocaO: 0.35, mi: [-140, 120], md: [140, 120], mira: [0, 0.6]};
      break;
    }
    case 'mareo':
      m.incl = 14 * Math.sin(a * 0.35) * k; m.dx = 30 * Math.cos(a * 0.35) * k;
      m.pose = {ojosT: 3, bocaO: 0.45, cejas: -10, mi: [-150, 40], md: [150, 40]};
      break;
    case 'vapor':
      m.mezcla = 0.75 * interpolate(a, [0, 6, dur - 8, dur], [0, 1, 1, 0], cl);
      m.colores = {color: '#E8393A', sombra: '#B8262A', extremidades: '#E8393A', orejas: '#E8393A', nariz: '#B8262A'};
      m.dx = (rnd(a) - 0.5) * 10 * k; m.sy = 1 + 0.04 * k;
      m.pose = {cejas: 30, ojos: 0.88, bocaO: 0.35, mi: [-70, 60], md: [70, 60], mira: [0.2, 0.1]};
      break;
    case 'revolcon': {
      const t = interpolate(a, [0, 8, dur - 10, dur], [0, 1, 1, 0], cl);
      m.incl = (82 + 16 * Math.sin(a * 0.5)) * t; m.alto = 8 * Math.abs(Math.sin(a * 0.5)) * t;
      m.pose = {ojosT: 1, bocaO: 1, cejas: -14, mi: [60, 120], md: [-60, 120]};
      break;
    }
    case 'ojos_estrella':
      if (a < 6) m.alto = 50 * Math.sin((a / 6) * Math.PI);
      m.pose = {ojos: 1.2, bocaO: 0.8, cejas: -24, mi: [-90, -40], md: [90, -40]};
      break;
    case 'sonrojo':
      m.sy = 1 - 0.05 * k; m.incl = 7 * Math.sin(a * 0.25) * k;
      m.pose = {mi: [100, -90], md: [-100, -90], ojosT: 1, bocaO: 0.1, cejas: -10, mira: [0.6, 0.5]};
      break;
    case 'pantallazo_azul':
      m.pose = {mi: [-25, 195], md: [25, 195], bocaO: 0, incl: 4};
      m.sy = 1 - 0.06 * k;
      break;
    case 'cortocircuito':
      m.dx = (rnd(a * 3) - 0.5) * 26 * k; m.incl = (rnd(a * 5) - 0.5) * 14 * k;
      if (a % 7 < 2) m.alto = 30 * k;
      m.pose = {ojosT: 3, bocaO: 0.7, mi: [-150 + 60 * rnd(a), -150], md: [150 - 60 * rnd(a + 3), -180]};
      m.mezcla = 0.35 * k; m.colores = NEGRO_CARBON;
      break;
    case 'escaneo':
      m.pose = {mi: [-40, 170], md: [40, 170], incl: 2, bocaO: 0};
      break;
    case 'descargando': {
      const fin = dur - 14;
      if (a > fin && a < fin + 10) m.alto = 70 * Math.sin(((a - fin) / 10) * Math.PI);
      m.pose = a > fin ? {mi: [-110, -200], md: [110, -200], bocaO: 0.6} : {mi: [-30, 185], md: [30, 185], bocaO: 0};
      break;
    }
  }
  return m;
};

export const colorear = <T extends Record<string, unknown>>(D: T, m?: ModGag): T => {
  if (!m?.colores || !m.mezcla) return D;
  const r: Record<string, unknown> = {...D};
  for (const [c, v] of Object.entries(m.colores)) {
    const o = D[c];
    if (typeof o === 'string') r[c] = interpolateColors(m.mezcla, [0, 1], [o, v]);
  }
  return r as T;
};

// casco de Topo con el borde en y = 0 (para dibujarlo suelto)
const Casco: React.FC<{color: string; abollado?: boolean}> = ({color, abollado}) => (
  <g transform="translate(0 438)">
    <path d={abollado ? 'M -150 -440 Q -152 -520 -60 -536 L -20 -505 L 15 -540 Q 150 -530 150 -440 Z' : 'M -150 -440 Q -150 -560 0 -565 Q 150 -560 150 -440 Z'}
      fill={color} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
    <rect x={-180} y={-452} width={360} height={30} rx={15} fill={color} stroke={TINTA} strokeWidth={L} />
    {!abollado && <circle cx={0} cy={-520} r={20} fill="#FFE58A" stroke={TINTA} strokeWidth={7} />}
    {abollado && <path d="M -20 -505 L -10 -480 L -30 -462 M 15 -540 L 30 -500" stroke={TINTA} strokeWidth={5} fill="none" />}
  </g>
);

const Guante: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    {[-28, 0, 28].map((d) => <ellipse key={d} cx={d} cy={-34} rx={13} ry={22} fill="#fff" stroke={TINTA} strokeWidth={L} />)}
    <circle r={34} fill="#fff" stroke={TINTA} strokeWidth={L} />
  </g>
);

const Humo: React.FC<{a: number; x: number; y: number; n?: number; color?: string; sube?: number}> = ({a, x, y, n = 5, color = '#6E6A70', sube = 320}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const t = ((a + i * (40 / n)) % 40) / 40;
      return <circle key={i} cx={x + 40 * Math.sin(t * 6 + i) + (rnd(i) - 0.5) * 60} cy={y - t * sube} r={20 + 46 * t}
        fill={color} opacity={0.55 * (1 - t)} />;
    })}
  </g>
);

const Chispazos: React.FC<{a: number; x: number; y: number; n?: number; largo?: number}> = ({a, x, y, n = 5, largo = 120}) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <circle cx={x} cy={y} r={40 + 18 * rnd(a)} fill="#FFF7B0" opacity={0.75} />
    {Array.from({length: n}, (_, i) => {
      const ang = (i / n) * Math.PI * 2 + rnd(a * 7 + i) * 1.2;
      const pts = Array.from({length: 4}, (__, j) => {
        const r = 30 + (largo * (j + 1)) / 4, desv = (rnd(a * 3 + i * 11 + j) - 0.5) * 0.6;
        return `${(x + r * Math.cos(ang + desv)).toFixed(1)} ${(y + r * Math.sin(ang + desv)).toFixed(1)}`;
      });
      const d = `M ${x} ${y} L ${pts.join(' L ')}`;
      return (
        <g key={i}>
          <path d={d} stroke={TINTA} strokeWidth={16} />
          <path d={d} stroke="#FFE14D" strokeWidth={8} />
        </g>);
    })}
  </g>
);

// capa 'detras' (dentro del cuerpo, antes de dibujarlo), 'cuerpo' (delante, en coordenadas del cuerpo) y 'suelo'
// (coordenadas con los pies del personaje en (0,0), sin la deformación del cuerpo)
export const CapaGag: React.FC<{capa: 'detras' | 'cuerpo' | 'suelo'; G: GagActivo; m: ModGag; g: number; espejo: boolean;
  cuerpo: string; casco?: string; color: string; traje?: boolean}> = ({capa, G, m, g, espejo, cuerpo, casco, color, traje}) => {
  const {a, dur} = G;
  const flip = espejo ? -1 : 1;
  if (capa === 'detras') {
    if (G.gag === 'erizada') {
      const s = interpolate(a, [0, 4, 6, dur - 10, dur], [0, 1.15, 1, 1, 0], cl);
      const n = 26;
      const pts = Array.from({length: n * 2}, (_, i) => {
        const ang = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 1 : 1 + 0.42 * s;
        return `${(225 * r * Math.cos(ang)).toFixed(1)} ${(-300 + 245 * r * Math.sin(ang)).toFixed(1)}`;
      });
      return <path d={`M ${pts.join(' L ')} Z`} fill={color} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />;
    }
    return null;
  }
  if (capa === 'cuerpo') switch (G.gag) {
    case 'carbonizado': {
      const op = interpolate(a, [0, 4, dur - 14, dur], [0, 1, 1, 0], cl);
      return (
        <g opacity={op}>
          <Humo a={a} x={-60} y={-540} />
          <Humo a={a + 17} x={70} y={-560} n={4} />
          {[-40, 0, 40].map((x, i) => <path key={x} d={`M ${x} -560 q ${10 - i * 10} -40 ${-5 + i * 5} -70`} stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" />)}
          {(a % 28) < 9 && <circle cx={0} cy={-200 - (a % 28) * 6} r={18 + (a % 28) * 4} fill="#3E393C" opacity={0.6} />}
        </g>);
    }
    case 'congelado': {
      const rompe = dur - 10;
      if (a >= rompe) {
        const t = (a - rompe) / 10;
        return (
          <g opacity={1 - t}>
            {Array.from({length: 10}, (_, i) => {
              const ang = (i / 10) * Math.PI * 2 + 0.3, r = 80 + 420 * t;
              return <path key={i} transform={`translate(${r * Math.cos(ang)} ${-320 + r * Math.sin(ang) + 300 * t * t}) rotate(${i * 47 + 400 * t})`}
                d="M -40 -30 L 45 -20 L 20 40 L -35 25 Z" fill="#DDF6FF" stroke="#5FB8DA" strokeWidth={6} opacity={0.85} />;
            })}
          </g>);
      }
      const s = interpolate(a, [0, 4], [0.6, 1], cl);
      return (
        <g transform={`translate(0 -310) scale(${s}) translate(0 310)`}>
          <rect x={-240} y={-660} width={480} height={672} rx={34} fill="#CFF3FF" opacity={0.5} stroke="#5FB8DA" strokeWidth={10} />
          <path d="M -200 -600 L -120 -660 M -210 -470 L -60 -650 M 150 -120 L 220 -200" stroke="#fff" strokeWidth={14} opacity={0.75} strokeLinecap="round" />
          <path d="M -240 -300 L -180 -310 L -150 -260 M 240 -450 L 190 -430 L 175 -470" stroke="#5FB8DA" strokeWidth={5} fill="none" />
          {[-170, -60, 70, 180].map((x, i) => <path key={x} d={`M ${x - 18} 12 L ${x} ${60 + 20 * (i % 2)} L ${x + 18} 12 Z`} fill="#DDF6FF" stroke="#5FB8DA" strokeWidth={5} />)}
        </g>);
    }
    case 'disparado': {
      const F = dur - 22;
      if (a < 5 || a >= 5 + F) return null;
      const t = (a - 5) / F;
      if (t > 0.5) return null;
      return <g stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.85}>
        {[-130, -40, 50, 140].map((x, i) => <path key={x} d={`M ${x} ${40 + i * 30} L ${x} ${260 + i * 50}`} />)}
      </g>;
    }
    case 'flan':
      return (
        <g stroke={TINTA} strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.exp(-a / (dur * 0.7))}>
          {[-1, 1].map((s) => <g key={s}>
            <path d={`M ${s * 235} -380 Q ${s * 265} -300 ${s * 235} -220`} />
            <path d={`M ${s * 275} -400 Q ${s * 310} -300 ${s * 275} -200`} />
          </g>)}
        </g>);
    case 'globo': {
      if (a >= dur * 0.7) return null;
      return (
        <g stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.9}>
          {[0, 1, 2].map((i) => {
            const d = 60 + ((a * 9 + i * 40) % 120);
            return <path key={i} d={`M ${-30 + i * 30} -90 L ${-50 + i * 50} ${-90 + d}`} opacity={1 - d / 200} />;
          })}
        </g>);
    }
    case 'alma': {
      const salida = dur - 10;
      const sube = a < salida ? interpolate(a, [2, salida], [0, -360], {...cl, easing: (t) => 1 - (1 - t) ** 2}) : interpolate(a, [salida, salida + 5], [-360, 0], cl);
      const op = a < salida + 5 ? interpolate(a, [0, 6], [0, 0.62], cl) : 0;
      const balan = 30 * Math.sin(a * 0.25);
      return (
        <g transform={`translate(${balan} ${sube}) scale(0.92)`} opacity={op}>
          <path d={cuerpo} fill="#FFFFFF" stroke="#BFD9FF" strokeWidth={10} />
          <path d="M -150 -150 Q -100 -60 -40 -140 Q 20 -40 80 -140 Q 130 -60 170 -150" fill="none" stroke="#BFD9FF" strokeWidth={10} />
          {[-1, 1].map((s) => <ellipse key={s} cx={s * 60} cy={-360} rx={18} ry={26} fill={TINTA} opacity={0.7} />)}
          <ellipse cx={0} cy={-270} rx={22} ry={28} fill={TINTA} opacity={0.6} />
          <ellipse cx={0} cy={-560} rx={110} ry={22} fill="none" stroke="#FFE58A" strokeWidth={10} opacity={0.9} />
        </g>);
    }
    case 'sin_casco':
      if (!m.ocultaCasco || traje) return null;
      return (
        <g>
          <path d="M -150 -440 Q -150 -515 0 -520 Q 150 -515 150 -440" fill={color} />
          <path d="M -10 -500 q -10 -60 20 -80 M 10 -500 q 20 -50 50 -50 M -25 -497 q -40 -40 -20 -80" stroke={TINTA} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>);
    case 'incrustado': {
      const vib = a < 16 ? 12 * Math.sin(a * 2.2) * Math.exp(-a / 5) : 0;
      const obj = G.objeto ?? 'chatarra';
      const en = interpolate(a, [0, 2], [-260, 0], cl);
      return (
        <g>
          <path d="M 10 -560 L -20 -600 M 40 -556 L 70 -590 M 0 -548 L -50 -545" stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />
          <g transform={`translate(${30 + en * -0.4} ${-505 + en}) rotate(${22 + vib})`}>
            {obj === 'ladrillo' ? (
              <g>
                <rect x={-90} y={-130} width={180} height={88} rx={6} fill="#C1502E" stroke={TINTA} strokeWidth={L} />
                <path d="M -90 -86 L 90 -86 M -30 -130 L -30 -86 M 40 -86 L 40 -42" stroke="#E9D3B5" strokeWidth={6} />
              </g>
            ) : obj === 'tornillo' ? (
              <g>
                <rect x={-22} y={-170} width={44} height={150} fill="#B8C0C8" stroke={TINTA} strokeWidth={L} />
                {[-150, -120, -90, -60].map((y) => <path key={y} d={`M -22 ${y} L 22 ${y + 14}`} stroke={TINTA} strokeWidth={5} />)}
                <path d="M -60 -170 L 60 -170 L 50 -215 L -50 -215 Z" fill="#9AA4AE" stroke={TINTA} strokeWidth={L} />
              </g>
            ) : (
              <g>
                <path d="M -95 -20 L -80 -150 L 20 -190 L 105 -120 L 80 -30 Z" fill="#A9B2BC" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
                <path d="M -60 -50 L -50 -140 L 15 -165 L 70 -115" fill="none" stroke="#7E8892" strokeWidth={8} />
                {[[-50, -110], [30, -150], [60, -70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={8} fill="#5E6670" />)}
                <path d="M -80 -150 L 20 -190 L 105 -120" fill="none" stroke="#E2661A" strokeWidth={10} opacity={0.8} />
              </g>
            )}
          </g>
          {obj === 'chatarra' && a < 50 && <Humo a={a} x={60} y={-700} n={3} sube={200} />}
        </g>);
    }
    case 'mandibula': {
      const sal = dur - 6;
      const c = a < sal ? interpolate(a, [0, 5], [0, 1], {...cl, easing: (t) => 1 - (1 - t) ** 3}) + 0.06 * muelle(Math.max(0, a - 5), 3, 1.2)
        : interpolate(a, [sal, dur], [1, 0], cl);
      const fondo = -275 + 270 * c;
      const lengua = a < sal ? interpolate(a, [6, 16], [0, 1], cl) : 0;
      return (
        <g>
          <path d={`M -62 -275 L 62 -275 L ${62 + 40 * c} ${fondo - 20} Q 0 ${fondo + 30} ${-62 - 40 * c} ${fondo - 20} Z`} fill="#5A1530" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
          <rect x={-46} y={-276} width={92} height={22} rx={5} fill="#fff" stroke={TINTA} strokeWidth={5} />
          <path d={`M ${-70 - 40 * c} ${fondo - 22} Q 0 ${fondo + 44} ${70 + 40 * c} ${fondo - 22}`} stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d={`M ${-70 - 40 * c} ${fondo - 22} Q 0 ${fondo + 44} ${70 + 40 * c} ${fondo - 22}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" transform="translate(0 14)" />
          {lengua > 0 && (
            <g>
              <path d={`M -10 ${fondo - 5} L ${20 + 300 * lengua} ${fondo - 5} L ${20 + 300 * lengua} ${fondo + 25} L -10 ${fondo + 25} Z`} fill="#F27A8C" stroke={TINTA} strokeWidth={7} />
              <ellipse cx={20 + 300 * lengua} cy={fondo + 10} rx={18} ry={28 * (1 - lengua) + 14} fill="#F27A8C" stroke={TINTA} strokeWidth={7} />
            </g>)}
        </g>);
    }
    case 'abollado':
      if (traje) return null;
      return <g transform={`translate(0 ${-438 + 62}) rotate(-7)`}><Casco color={casco ?? '#FFC21A'} abollado /></g>;
    case 'vuela_paraguas': {
      const sube = dur - 18;
      const volteado = a >= sube - 2;
      const ab = interpolate(a, [0, 4], [0.2, 1], cl), ond = Math.sin(a * 0.7) * 6;
      return (
        <g transform="translate(0 -640)">
          <path d="M 0 0 L 0 -300" stroke={TINTA} strokeWidth={12} />
          <path d="M 0 0 q 0 40 -30 40" stroke={TINTA} strokeWidth={12} fill="none" strokeLinecap="round" />
          <g transform={`translate(0 -300) scale(${ab} ${volteado ? -1 : 1})`}>
            <path d={`M -270 0 Q -240 ${-190 + ond} 0 -205 Q 240 ${-190 - ond} 270 0 Q 225 -30 180 0 Q 135 -30 90 0 Q 45 -30 0 0 Q -45 -30 -90 0 Q -135 -30 -180 0 Q -225 -30 -270 0 Z`}
              fill="#E63946" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
            <path d="M -90 0 Q -80 -120 0 -205 M 90 0 Q 80 -120 0 -205" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.7} />
          </g>
          {!volteado && <g stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75}>
            {[0, 1, 2].map((i) => { const d = (a * 14 + i * 60) % 180; return <path key={i} d={`M ${-420 + d} ${-200 + i * 120} l 120 0`} opacity={1 - d / 180} />; })}
          </g>}
        </g>);
    }
    case 'enredado': {
      const w = interpolate(a, [0, 12], [0, 1], cl);
      const cables: [number, string, number][] = [[-170, '#222', 8], [-255, '#D62828', -10], [-340, '#F4C430', 12], [-415, '#2A9D8F', -6]];
      return (
        <g fill="none" strokeLinecap="round">
          {cables.map(([y, c, t], i) => {
            const d = `M -215 ${y + t} Q 0 ${y + 55} 215 ${y - t}`;
            return <g key={i} opacity={w > i / 5 ? 1 : 0}>
              <path d={d} stroke={TINTA} strokeWidth={24} /><path d={d} stroke={c} strokeWidth={12} />
            </g>;
          })}
          <g opacity={w}>
            <path d="M 215 -255 Q 280 -160 250 -40" stroke={TINTA} strokeWidth={20} /><path d="M 215 -255 Q 280 -160 250 -40" stroke="#D62828" strokeWidth={9} />
            <g transform={`translate(250 -30) rotate(${8 * Math.sin(a * 0.3)})`}>
              <rect x={-26} y={0} width={52} height={60} rx={8} fill="#EEE" stroke={TINTA} strokeWidth={7} />
              <path d="M -12 60 L -12 90 M 12 60 L 12 90" stroke={TINTA} strokeWidth={9} />
            </g>
            <path d="M -215 -170 Q -290 -90 -250 10" stroke={TINTA} strokeWidth={20} /><path d="M -215 -170 Q -290 -90 -250 10" stroke="#222" strokeWidth={9} />
            <g transform={`translate(-250 20) rotate(${-25 + 10 * Math.sin(a * 0.35)})`}>
              <path d="M -60 -10 Q -60 -40 -30 -36 L 30 -36 Q 60 -40 60 -10 L 40 0 L 25 -16 L -25 -16 L -40 0 Z" fill="#2B2B2B" stroke={TINTA} strokeWidth={7} />
            </g>
          </g>
        </g>);
    }
    case 'error404': {
      const fin = dur - 8;
      const op = a < fin ? 1 : interpolate(a, [fin, dur], [1, 0], cl);
      const ruido = a % 9 === 4;
      const colapso = a >= fin ? interpolate(a, [fin, dur], [1, 0.04], cl) : 1;
      return (
        <g opacity={op} transform={`translate(0 -382) scale(1 ${colapso}) translate(0 382)`}>
          <rect x={-128} y={-472} width={256} height={180} rx={40} fill="#0B0F14" stroke={TINTA} strokeWidth={4} />
          {Array.from({length: 6}, (_, i) => (
            <rect key={i} x={-125 + rnd(a * 3 + i) * 60} y={-465 + rnd(a + i * 7) * 165} width={100 + rnd(i + a) * 120} height={6 + rnd(a * 2 + i) * 14}
              fill={i % 2 ? '#FF2D55' : '#2DE1FC'} opacity={ruido ? 0.9 : 0.45} />))}
          <g transform={`scale(${flip} 1)`} fontFamily="monospace" fontWeight={900} textAnchor="middle">
            {[['#FF2D55', -4], ['#2DE1FC', 4], ['#F4FFF8', 0]].map(([c, o]) => (
              <g key={String(c)} fill={String(c)} transform={`translate(${Number(o) + (rnd(a) - 0.5) * 8} 0)`}>
                <text x={0} y={-398} fontSize={50}>ERROR</text>
                <text x={0} y={-320} fontSize={74}>404</text>
              </g>))}
          </g>
        </g>);
    }
    case 'antena_chispas':
      if (a > dur - 4) return null;
      return <Chispazos a={a} x={Math.sin(g / 6) * 35} y={traje ? -655 : -615} n={6} largo={130} />;
    case 'corazones': {
      const lat = 1 + 0.18 * Math.max(0, Math.sin(a * 0.6));
      const corazon = (x: number, y: number, r: number, c = '#FF3B6B') => (
        <path transform={`translate(${x} ${y}) scale(${r / 50})`} d="M 0 18 C -60 -20 -40 -70 0 -40 C 40 -70 60 -20 0 18 Z" fill={c} stroke={TINTA} strokeWidth={7} />);
      return (
        <g>
          {[-64, 64].map((x) => <g key={x}>{corazon(x, -362, 70 * lat)}</g>)}
          {[0, 1, 2, 3].map((j) => { const t = ((a + j * 14) % 56) / 56; return <g key={j} opacity={1 - t}>{corazon(-160 + j * 110 + 30 * Math.sin(t * 7), -540 - t * 260, 26 + 10 * t, '#FF7A9C')}</g>; })}
        </g>);
    }
    case 'bombilla': {
      const on = a > 6;
      const y0 = traje ? -800 : casco ? -760 : -720;
      const s = interpolate(a, [0, 5, 7], [0, 1.2, 1], cl);
      return (
        <g transform={`translate(0 ${y0}) scale(${s})`}>
          {on && <circle r={120 + 10 * Math.sin(a * 0.8)} fill="#FFF3A0" opacity={0.45} />}
          {on && Array.from({length: 8}, (_, i) => { const ang = (i / 8) * Math.PI * 2; return (
            <path key={i} d={`M ${Math.cos(ang) * 95} ${Math.sin(ang) * 95 - 10} L ${Math.cos(ang) * 140} ${Math.sin(ang) * 140 - 10}`} stroke="#FFC21A" strokeWidth={12} strokeLinecap="round" />); })}
          <path d="M -50 0 C -95 -40 -80 -120 0 -125 C 80 -120 95 -40 50 0 Z" fill={on ? '#FFE14D' : '#E8E8E8'} stroke={TINTA} strokeWidth={L} />
          <rect x={-38} y={-4} width={76} height={42} rx={8} fill="#9AA6B8" stroke={TINTA} strokeWidth={7} />
          <path d="M -38 14 L 38 14 M -38 28 L 38 28" stroke={TINTA} strokeWidth={4} />
          <path d="M -20 -10 L -10 -60 L 10 -40 L 20 -70" stroke={TINTA} strokeWidth={6} fill="none" />
        </g>);
    }
    case 'derretida': {
      const baja = dur * 0.35, sube = dur - 14;
      const op = a < sube ? 1 : Math.max(0, 1 - (a - sube) / 6);
      return (
        <g opacity={op}>
          {[-120, -40, 50, 130].map((x, i) => { const l = Math.min(1, a / baja) * (60 + 40 * rnd(i)); return (
            <path key={x} d={`M ${x - 18} -130 Q ${x - 14} ${-130 + l} ${x} ${-110 + l} Q ${x + 14} ${-130 + l} ${x + 18} -130 Z`} fill={color} stroke={TINTA} strokeWidth={5} />); })}
        </g>);
    }
    case 'mareo': return (
      <g>
        {Array.from({length: 4}, (_, i) => {
          const ang = a * 0.25 + (i / 4) * Math.PI * 2, x = 190 * Math.cos(ang), y = (casco ? -600 : -560) + 40 * Math.sin(ang);
          return i % 2 ? (
            <path key={i} transform={`translate(${x} ${y}) scale(1.6)`} fill="#FFD23F" stroke={TINTA} strokeWidth={3}
              d="M 0 -14 L 4 -4 L 14 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -14 -4 L -4 -4 Z" />
          ) : (
            <g key={i} transform={`translate(${x} ${y})`}>
              <ellipse rx={22} ry={16} fill="#7CC6F0" stroke={TINTA} strokeWidth={5} />
              <path d={`M -6 -8 Q -20 ${-30 + 10 * Math.sin(a)} -34 -12`} stroke={TINTA} strokeWidth={5} fill="#7CC6F0" />
              <path d="M 20 0 l 14 -4 l -12 8" fill="#FFB020" stroke={TINTA} strokeWidth={3} />
            </g>);
        })}
      </g>);
    case 'vapor': {
      const op = interpolate(a, [0, 5, dur - 6, dur], [0, 1, 1, 0], cl);
      const chorro = (x: number, dir: number) => Array.from({length: 5}, (_, i) => {
        const t = ((a * 1.6 + i * 9) % 45) / 45;
        return <circle key={i} cx={x + dir * (30 + 200 * t)} cy={-520 - 160 * t} r={22 + 40 * t} fill="#F4F4F4" stroke="#C9C9D0" strokeWidth={4} opacity={0.9 * (1 - t)} />;
      });
      return <g opacity={op}>{chorro(-110, -1)}{chorro(110, 1)}</g>;
    }
    case 'revolcon': return (
      <g>
        {[-1, 1].map((s) => <path key={s} d={`M ${s * 100} -350 q ${s * 30} 20 ${s * 10} 60`} stroke="#6FC3E8" strokeWidth={14} fill="none" strokeLinecap="round" />)}
        <text x={0} y={-640} fontSize={80} fontWeight={900} fill="#fff" stroke={TINTA} strokeWidth={8} paintOrder="stroke" textAnchor="middle"
          fontFamily="sans-serif" transform={`scale(${flip} 1) rotate(${-80})`}>¡JA JA!</text>
      </g>);
    case 'ojos_estrella': return (
      <g>
        {[-64, 64].map((x, i) => (
          <path key={x} transform={`translate(${x} -372) scale(${3.6 + 0.4 * Math.sin(a * 0.7 + i)}) rotate(${a * 3})`} fill="#FFE14D" stroke={TINTA} strokeWidth={2.4}
            d="M 0 -14 L 4 -4 L 14 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -14 -4 L -4 -4 Z" />))}
        {Array.from({length: 6}, (_, i) => { const t = ((a + i * 8) % 30) / 30, ang = i; return (
          <path key={i} transform={`translate(${Math.cos(ang) * (220 + 60 * t)} ${-380 + Math.sin(ang) * (200 + 60 * t)}) scale(${1.4 * (1 - t)})`} fill="#fff"
            d="M 0 -20 Q 3 -3 20 0 Q 3 3 0 20 Q -3 3 -20 0 Q -3 -3 0 -20 Z" />); })}
      </g>);
    case 'sonrojo': {
      const r = 1 + 0.12 * Math.sin(a * 0.5);
      return (
        <g>
          {[-1, 1].map((s) => <ellipse key={s} cx={s * 118} cy={-292} rx={58 * r} ry={32 * r} fill="#FF3B6B" opacity={0.75} />)}
          {[-1, 1].map((s) => <path key={`l${s}`} d={`M ${s * 95} -300 l ${s * 20} -20 M ${s * 125} -300 l ${s * 20} -20 M ${s * 155} -300 l ${s * 20} -20`} stroke="#B8262A" strokeWidth={5} />)}
        </g>);
    }
    case 'pantallazo_azul': {
      const pct = Math.min(100, Math.floor((a / dur) * 140));
      return (
        <g>
          <rect x={-128} y={-472} width={256} height={180} rx={40} fill="#1464C8" stroke={TINTA} strokeWidth={4} />
          <g transform={`scale(${flip} 1)`} fontFamily="sans-serif" fill="#fff" fontWeight={700}>
            <text x={-100} y={-405} fontSize={64}>:(</text>
            <text x={-100} y={-362} fontSize={18}>Tu robot se ha encontrado</text>
            <text x={-100} y={-340} fontSize={18}>con un problema.</text>
            <text x={-100} y={-310} fontSize={22}>{pct}% completado</text>
          </g>
        </g>);
    }
    case 'cortocircuito': return (
      <g>
        {a < dur - 6 && [0, 1, 2].map((i) => <Chispazos key={i} a={a + i * 13} x={(rnd(Math.floor(a / 4) + i) - 0.5) * 300} y={-150 - rnd(Math.floor(a / 4) * 3 + i) * 320} n={4} largo={80} />)}
        <Humo a={a} x={0} y={-520} n={4} color="#4A4446" />
        {Array.from({length: 4}, (_, i) => { const t0 = i * 8, t = (a - t0) / 22; if (t < 0 || t > 1) return null; const vx = (i % 2 ? 1 : -1) * (160 + 60 * i);
          return <g key={i} transform={`translate(${vx * t} ${-380 - 420 * t + 700 * t * t}) rotate(${a * 30})`}>
            <rect x={-10} y={-18} width={20} height={36} rx={4} fill="#C9CED6" stroke={TINTA} strokeWidth={4} /><rect x={-16} y={-22} width={32} height={10} fill="#9AA6B8" stroke={TINTA} strokeWidth={3} /></g>; })}
      </g>);
    case 'escaneo': {
      const ang = 18 * Math.sin(a * 0.15);
      const op = interpolate(a, [0, 4, dur - 6, dur], [0, 1, 1, 0], cl);
      return (
        <g opacity={op}>
          <g transform={`rotate(${ang} 90 -382)`}>
            <path d="M 90 -382 L 900 -560 L 900 -200 Z" fill="#3DFF8A" opacity={0.22} />
            <path d="M 90 -382 L 900 -380" stroke="#3DFF8A" strokeWidth={6} opacity={0.9} />
          </g>
          <rect x={-128} y={-472} width={256} height={180} rx={40} fill="#062A16" stroke={TINTA} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-110} y={-455 + ((a * 6 + i * 34) % 160)} width={220} height={4} fill="#3DFF8A" opacity={0.5} />)}
          <g transform={`scale(${flip} 1)`}><text x={0} y={-370} fontSize={30} fontFamily="monospace" fontWeight={900} fill="#3DFF8A" textAnchor="middle">
            {'ESCANEANDO' + '.'.repeat(Math.floor(a / 6) % 4)}</text></g>
        </g>);
    }
    case 'descargando': {
      const fin = dur - 14, p = Math.min(1, (a / fin) ** 0.8);
      return (
        <g>
          <rect x={-128} y={-472} width={256} height={180} rx={40} fill="#0E2A3A" stroke={TINTA} strokeWidth={4} />
          <g transform={`scale(${flip} 1)`} fontFamily="monospace" fontWeight={900} textAnchor="middle">
            {a <= fin ? <>
              <text x={0} y={-410} fontSize={26} fill="#7CF5C8">DESCARGANDO</text>
              <rect x={-100} y={-388} width={200} height={34} rx={8} fill="#062030" stroke="#7CF5C8" strokeWidth={4} />
              <rect x={-96} y={-384} width={192 * p} height={26} rx={6} fill="#7CF5C8" />
              <text x={0} y={-318} fontSize={28} fill="#fff">{Math.round(p * 100)}%</text>
            </> : <text x={0} y={-360} fontSize={44} fill="#FFD23F">¡LISTO!</text>}
          </g>
        </g>);
    }
    default: return null;
  }
  // --- suelo ---
  switch (G.gag) {
    case 'chicle': {
      const sube = dur * 0.62;
      const t = a < sube ? 1 : Math.max(0, 1 - (a - sube) / 5);
      const h = m.alto * t;
      return (
        <g>
          <ellipse cx={0} cy={4} rx={150} ry={22} fill="#FF8FC7" stroke={TINTA} strokeWidth={7} />
          {h > 6 && [-62, 62].map((x) => (
            <path key={x} d={`M ${x - 40} 0 Q ${x - 6} ${-h / 2} ${x - 18} ${-h + 24} L ${x + 18} ${-h + 24} Q ${x + 6} ${-h / 2} ${x + 40} 0 Z`}
              fill="#FF8FC7" stroke={TINTA} strokeWidth={6} />))}
        </g>);
    }
    case 'disparado': {
      const F = dur - 22;
      const polvo = (t0: number) => {
        const t = (a - t0) / 14;
        if (t < 0 || t > 1) return null;
        return <g opacity={1 - t}>{[-1, 1].map((s) => [0, 1, 2].map((i) => (
          <circle key={`${s}${i}`} cx={s * (90 + 200 * t + i * 50)} cy={-20 - 40 * t - i * 20} r={30 + 30 * t} fill="#E8DCC8" />)))}</g>;
      };
      return <g>{polvo(5)}{polvo(5 + F)}</g>;
    }
    case 'sin_casco': {
      if (!m.ocultaCasco || traje) return null;
      const vuelo = 18, vuelta = dur - 6;
      let px = 0, py = -438, rot = 0;
      if (a < vuelo) {
        const t = a / vuelo;
        px = 330 * t; py = -438 * (1 - t) - 520 * Math.sin(Math.PI * t); rot = 540 * t;
      } else if (a < vuelta - 4) {
        const t = a - vuelo;
        px = 330 + 20 * Math.min(1, t / 20); py = -Math.abs(110 * Math.sin(t * 0.55)) * Math.exp(-t / 7); rot = 540 + 16 * Math.sin(t * 0.6) * Math.exp(-t / 10);
      } else {
        const t = interpolate(a, [vuelta - 4, vuelta], [0, 1], cl);
        px = 350 * (1 - t); py = -438 * t - 120 * Math.sin(Math.PI * t); rot = 540 - 180 * t;
      }
      return <g transform={`translate(${px * flip} ${py}) rotate(${rot})`}><Casco color={casco ?? '#FFC21A'} /></g>;
    }
    case 'escondido': {
      if (!m.ocultaCuerpo) return null;
      const tiembla = 5 * Math.sin(a * 2.6);
      const mira = 22 * Math.sin(a * 0.12);
      const parp = (a % 50) < 3;
      return (
        <g transform={`translate(${tiembla} 0)`}>
          <ellipse cx={0} cy={-28} rx={150} ry={44} fill="#120E1E" />
          {[-1, 1].map((s) => (
            <g key={s}>
              <ellipse cx={s * 45} cy={-30} rx={28} ry={parp ? 3 : 22} fill="#fff" />
              {!parp && <circle cx={s * 45 + mira * 0.5} cy={-27} r={11} fill={TINTA} />}
            </g>))}
          <g transform={`translate(0 ${-66 + 3 * Math.sin(a * 3.1)})`}><Casco color={casco ?? '#FFC21A'} /></g>
        </g>);
    }
    case 'hundido': {
      const sal = dur - 14;
      const abierto = interpolate(a, [0, 3, sal + 8, sal + 14], [0, 1, 1, 0], cl);
      const mano = a >= 14 && a < sal;
      const ola = Math.sin(a * 0.6);
      const asoma = interpolate(a, [14, 20], [0, 1], cl);
      return (
        <g>
          {abierto > 0 && <g>
            <path d={`M ${-230 * abierto} 8 L ${-140 * abierto} -18 L ${-40 * abierto} 10 L ${60 * abierto} -16 L ${160 * abierto} 6 L ${230 * abierto} -10 L ${200 * abierto} 30 L ${-200 * abierto} 32 Z`}
              fill="#0E0A16" stroke={TINTA} strokeWidth={6} />
            {[-170, -60, 110, 190].map((x, i) => <path key={x} d={`M ${x * abierto} ${-16 - (i % 2) * 8} l 22 -14 l 18 12 z`} fill="#8A7B66" stroke={TINTA} strokeWidth={4} />)}
          </g>}
          {mano && <g transform={`translate(${20} ${10 - 210 * asoma})`}>
            <path d={`M 0 220 Q ${10 + 20 * ola} 120 ${30 * ola} 0`} stroke={TINTA} strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d={`M 0 220 Q ${10 + 20 * ola} 120 ${30 * ola} 0`} stroke={color} strokeWidth={28} fill="none" strokeLinecap="round" />
            <Guante x={30 * ola} y={-10} r={20 * ola} />
          </g>}
          {mano && <rect x={-60} y={2} width={140} height={60} fill="none" />}
        </g>);
    }
    case 'pegado': {
      const lado = G.objeto === 'derecha' ? 1 : -1, sal = dur - 14;
      const op = interpolate(a, [0, 2, sal + 8, dur], [0, 1, 1, 0], cl);
      const x = lado * 270;
      return (
        <g opacity={op}>
          <rect x={x - 34} y={-900} width={68} height={904} fill="#C9B79C" stroke={TINTA} strokeWidth={L} />
          {[-760, -560, -360, -160].map((y) => <path key={y} d={`M ${x - 34} ${y} L ${x + 34} ${y + 20}`} stroke="#9C8A70" strokeWidth={6} />)}
          {a < 8 && <g opacity={1 - a / 8}>{[-300, -200, -100].map((y, i) => (
            <path key={y} d={`M ${x - lado * 40} ${y} l ${-lado * (50 + i * 15)} ${-20 + i * 20}`} stroke={TINTA} strokeWidth={10} strokeLinecap="round" />))}</g>}
        </g>);
    }
    case 'derretida': {
      const baja = dur * 0.35, sube = dur - 14;
      const t = a < baja ? (a / baja) ** 1.5 : a < sube ? 1 : Math.max(0, 1 - (a - sube) / 9);
      return <ellipse cx={0} cy={4} rx={160 + 140 * t} ry={18 + 16 * t} fill={color} stroke={TINTA} strokeWidth={7} opacity={Math.min(1, t * 3)} />;
    }
    default: return null;
  }
};
