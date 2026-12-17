// Desplazamientos con locomoción e interacciones entre mascotas (lógica pura; la usa EpisodioMascotas.tsx).
//
// movimientos (en «reparto»): {"t": "3", "x": 820}                      → muelle de siempre (desliza; retrocompatible)
//                             {"t": "3", "x": 820, "accion": "anda"}    → camina hasta x; los pies siguen la distancia
//   accion: anda · corre · gatea · nada · vuela · trepa · resbala · arrastrado · salta (arco) · cae (gravedad)
//   y: altura sobre el suelo en px al acabar (trepar a 400, volar a 600, caer a 0) · dur: fotogramas (por defecto, por
//   velocidad) · alto: altura del arco de «salta» (px, 220) · gira: false = no mirar hacia donde va
// interacciones (elemento): {"tipo": "interaccion", "clase": "choca", "quien": "chispa", "con": "topo", "desde": "4"}
//   clase: choca · abrazo · empujon · carga · hombros · pelea · esconde · tira_mano
import type {Accion, Extra, Loco} from '../short/Muneco';
import {VELOCIDAD} from '../short/locomocion';

export type Mov = {t: string; x: number; y?: number; brusco?: boolean; accion?: string; dur?: number; alto?: number; gira?: boolean; objeto?: string};
export type ClaseInteraccion = 'choca' | 'abrazo' | 'empujon' | 'carga' | 'hombros' | 'pelea' | 'esconde' | 'tira_mano';

type R = (m: string) => number;
const FPS = 30;
const RP = 0.15; // rampa de aceleración (fracción del trayecto)
const rampa = (t: number) => t <= 0 ? 0 : t >= 1 ? 1 : t < RP ? (t * t) / (2 * RP * (1 - RP)) : t > 1 - RP ? 1 - ((1 - t) * (1 - t)) / (2 * RP * (1 - RP))
  : (t - RP / 2) / (1 - RP);
const suave = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
const muelleSpring = (fr: number, brusco?: boolean) => {
  // misma curva que spring() de Remotion para los movimientos sin acción (se calcula fuera para no depender del hook)
  const {damping: c, stiffness: k} = brusco ? {damping: 9, stiffness: 260} : {damping: 16, stiffness: 90};
  if (fr <= 0) return 0;
  const m = 1, w0 = Math.sqrt(k / m), z = c / (2 * Math.sqrt(k * m)), t = fr / FPS;
  if (z < 1) { const wd = w0 * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t)); }
  return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
};
export type EstadoMov = {x: number; y: number; loco?: Loco; mira?: boolean; extra: Extra};
const LOCO_DE: Record<string, string> = {salta: 'brinco', cae: 'cae'};

export const durMov = (m: Mov, dist: number) => m.dur ?? Math.max(8, Math.round((dist / (VELOCIDAD[m.accion ?? 'anda'] ?? 320)) * FPS)) +
  (m.accion === 'salta' ? 10 : 0);

// estado de una mascota en el fotograma f; spring = función de muelle de Remotion (para clavar los movimientos antiguos)
export const estadoMov = (base: number, movs: Mov[], Rm: R, f: number, spring: (fr: number, brusco?: boolean) => number = muelleSpring): EstadoMov => {
  let x = base, y = 0;
  const st: EstadoMov = {x, y, extra: {}};
  for (let i = 0; i < movs.length; i++) {
    const m = movs[i];
    const t0 = Rm(m.t);
    if (f < t0) break;
    if (!m.accion) {
      const s = spring(f - t0, m.brusco);
      x = x + (m.x - x) * s;
      if (m.y !== undefined) y = y + (m.y - y) * s;
      continue;
    }
    const prev = i ? estadoMov(base, movs.slice(0, i), Rm, t0, spring) : {x: base, y: 0};
    const fx = prev.x, fy = prev.y, tx = m.x, ty = m.y ?? (m.accion === 'cae' ? 0 : prev.y);
    const dist = Math.hypot(tx - fx, ty - fy);
    const dur = durMov(m, dist);
    const a = f - t0;
    const dirX = tx - fx;
    if (m.accion === 'salta') {
      const ant = 5, h = m.alto ?? 220;
      const tf = Math.min(1, Math.max(0, (a - ant) / (dur - ant)));
      x = fx + (tx - fx) * tf; y = fy + (ty - fy) * tf + 4 * h * tf * (1 - tf);
      if (a < ant) st.extra = {sq: 0.24 * Math.sin((a / ant) * (Math.PI / 2))};
      else if (a < dur) st.extra = {sq: -0.12 * (1 - Math.abs(2 * tf - 1))};
      else if (a < dur + 14) st.extra = {sq: 0.28 * Math.exp(-(a - dur) / 4) * Math.cos((a - dur) * 0.65)};
      else st.extra = {};
    } else if (m.accion === 'cae') {
      const t = Math.min(1, a / dur);
      x = fx + (tx - fx) * t; y = fy + (ty - fy) * t * t;
      st.extra = a >= dur && a < dur + 14 ? {sq: 0.34 * Math.exp(-(a - dur) / 4) * Math.cos((a - dur) * 0.65)} : {};
    } else {
      const t = Math.min(1, a / dur);
      const ee = m.accion === 'resbala' || m.accion === 'vuela' ? suave(t) : rampa(t); // arranca y frena sin tirones
      x = fx + (tx - fx) * ee; y = fy + (ty - fy) * ee;
      st.extra = {};
    }
    if (a < dur) {
      st.loco = {accion: LOCO_DE[m.accion] ?? m.accion, a, resto: dur - a, paso: Math.hypot(x - fx, y - fy), objeto: m.objeto};
      st.mira = m.gira === false || Math.abs(dirX) < 2 ? undefined : dirX < 0;
    } else { st.loco = undefined; st.mira = undefined; }
  }
  st.x = x; st.y = y;
  return st;
};

// --- interacciones ---
export type Interaccion = {clase: ClaseInteraccion; quien: string; con: string; en: number; fin: number};
export type Ajuste = {x?: number; alto?: number; accion?: Accion; espejo?: boolean; oculto?: boolean; z?: number; extra?: Extra};
type Pos0 = {x: number; esc: number; mira: boolean}; // mira = espejo (mira a la izquierda)

// ajustes de cada mascota por las interacciones activas en f (k: entrada/salida suaves de 8 fotogramas)
export const ajustes = (ints: Interaccion[], f: number, p: (q: string) => Pos0): Record<string, Ajuste> => {
  const r: Record<string, Ajuste> = {};
  const pon = (q: string, a: Ajuste) => { r[q] = {...r[q], ...a, extra: {...r[q]?.extra, ...a.extra}}; };
  for (const it of ints) {
    if (f < it.en || f >= it.fin + 8) continue;
    const k = suave((f - it.en) / 8) * (f < it.fin ? 1 : 1 - suave((f - it.fin) / 8));
    const vivo = f < it.fin;
    const A = p(it.quien), B = p(it.con);
    const dir = B.x >= A.x ? 1 : -1, mid = (A.x + B.x) / 2;
    const lerp = (a: number, b: number) => a + (b - a) * k;
    switch (it.clase) {
      case 'choca': case 'abrazo': {
        const sep = (it.clase === 'choca' ? 330 : 240) * (A.esc + B.esc) / 2;
        pon(it.quien, {x: lerp(A.x, mid - (dir * sep) / 2), espejo: vivo ? dir < 0 : undefined, accion: vivo ? (it.clase === 'choca' ? 'choca' : 'abraza') : undefined});
        pon(it.con, {x: lerp(B.x, mid + (dir * sep) / 2), espejo: vivo ? dir > 0 : undefined, accion: vivo ? (it.clase === 'choca' ? 'choca' : 'abraza') : undefined});
        break;
      }
      case 'empujon': {
        const golpe = it.en + 7;
        const ap = Math.abs(B.x - A.x) > 300 * A.esc ? B.x - dir * 300 * A.esc : A.x;
        const s = f < golpe ? 0 : Math.min(1, (f - golpe) / 6) ** 0.5;
        pon(it.quien, {x: lerp(A.x, ap), espejo: vivo ? dir < 0 : undefined, accion: vivo ? 'empuja' : undefined});
        pon(it.con, {x: B.x + dir * 280 * B.esc * s * (f < it.fin ? 1 : 1 - suave((f - it.fin) / 8)), espejo: vivo ? dir > 0 : undefined,
          accion: vivo && f >= golpe ? 'arrastrado' : undefined, extra: f >= golpe && f < golpe + 10 ? {sq: 0.2 * Math.exp(-(f - golpe) / 3)} : undefined});
        break;
      }
      case 'carga': case 'hombros': {
        const alto = it.clase === 'carga' ? 600 * A.esc : 470 * A.esc;
        pon(it.quien, {accion: vivo ? 'sostiene' : undefined, z: 0});
        pon(it.con, {x: lerp(B.x, A.x + (it.clase === 'hombros' ? -dir * 10 : 0)), alto: alto * k + (it.clase === 'hombros' ? 60 * B.esc * k : 0),
          accion: vivo ? (it.clase === 'carga' ? 'cargado' : 'sienta') : undefined, z: 1});
        break;
      }
      case 'pelea': {
        pon(it.quien, {x: lerp(A.x, mid - dir * 60), oculto: f >= it.en + 6 && vivo});
        pon(it.con, {x: lerp(B.x, mid + dir * 60), oculto: f >= it.en + 6 && vivo});
        break;
      }
      case 'esconde': {
        const asoma = Math.sin((f - it.en) * 0.12) > 0.4 ? 1 : 0;
        pon(it.con, {x: lerp(B.x, A.x + dir * 40 * A.esc), z: -1, accion: vivo ? 'asustado' : undefined, espejo: vivo ? dir > 0 : undefined,
          extra: {incl: -14 * asoma * k, dx: -dir * 110 * A.esc * asoma * k}});
        break;
      }
      case 'tira_mano': {
        const fa = A.mira ? -1 : 1; // hacia donde mira quien tira
        pon(it.con, {x: lerp(B.x, A.x - fa * 270 * A.esc), espejo: vivo ? fa < 0 : undefined, accion: vivo ? 'arrastrado' : undefined});
        break;
      }
    }
  }
  return r;
};
