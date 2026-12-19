// MOTOR DE CINE (declarativo en episodio.json; si el episodio no usa estas claves, nada cambia):
//   tomas         plano a plano: tamaño (gran_general · general · medio · primer · detalle), ángulo (normal · picado ·
//                 contrapicado · cenital · subjetivo · hombro · holandes), movimiento (dolly_in · dolly_out · travelling ·
//                 grua · grua_baja · mano), encuadre por tercios, «match» (corte por forma), recolocación de personajes
//                 por toma («pos»: x, profundidad p, oculto) y miradas («hacia», «miran»)
//   profundidad   personaje en primer término / medio / fondo (p 0-1: más pequeño, más arriba y con aire entre medias)
//   atmosfera     niebla por capas, polvo, rayos de luz, lluvia por capas, bokeh (desenfoque PRECALCULADO en public/cine)
//   primer_termino hojas / ramas / gotas desenfocadas que cruzan el encuadre con más paralaje que la cámara
//   luz_cine      luz principal direccional (degradado + sombras proyectadas), contraluz (rim) y ambiente por escena
//   relampagos    destellos que iluminan la escena (el sonido añade el trueno)
//   grado         etalonaje por escena (preset tipo LUT: saturación, contraste, tinte), viñeta y grano
//   pausas        pausa dramática ≤ 0,8 s: el mundo casi se congela (y el sonido hace silencio antes del golpe)
// Texturas: herramientas/precalcular_cine.py → public/cine/*.png (sin blur por fotograma).
import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import type {Marca, Quien} from './tipos';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const suave = (v: number) => v * v * (3 - 2 * v);

// ---------- tipos ----------
export type TamToma = 'gran_general' | 'general' | 'medio' | 'primer' | 'detalle';
export type AnguloToma = 'normal' | 'picado' | 'contrapicado' | 'cenital' | 'subjetivo' | 'hombro' | 'holandes';
export type MovToma = 'fijo' | 'dolly_in' | 'dolly_out' | 'travelling' | 'grua' | 'grua_baja' | 'mano';
export type PosToma = {x?: number; p?: number; oculto?: boolean};
export type Toma = {
  t: Marca; tam: TamToma; angulo?: AnguloToma;
  quien?: Quien; x?: number; y?: number;         // a quién / a qué punto del mundo se encuadra
  tercio?: 'izq' | 'centro' | 'der';            // dónde cae el sujeto en pantalla (por defecto: deja aire hacia donde mira)
  mov?: MovToma | MovToma[]; dir?: 1 | -1; dur?: number; amplitud?: number; // movimiento de cámara durante la toma
  hombro?: Quien;                               // plano por encima del hombro de esta mascota (silueta en primer término)
  hacia?: Quien; miran?: Quien;                 // «quien» mira a «hacia»; todas miran a «miran» (raccord de miradas)
  match?: boolean;                              // corte por forma: el sujeto cae en el mismo punto de pantalla que en la toma anterior
  suave?: boolean;                              // transición encadenada (muelle) en vez de corte seco
  borroso?: boolean;                            // subjetivo de miope: imagen desenfocada precalculada
  pos?: Partial<Record<Quien, PosToma>>;        // recolocar personajes en esta toma (cine: se «engaña» la posición)
  nota?: string;                                // para la planificación (no se dibuja)
};
export type MarcaProfundidad = {t: Marca; quien: Quien; p: number; dur?: number};
export type MarcaAtmosfera = {t: Marca; hasta?: Marca; niebla?: number; polvo?: number; rayos?: number; lluvia?: number;
  bokeh?: number; viento?: number; color?: string; fundido?: number};
export type MarcaPrimerTermino = {t: Marca; hasta?: Marca; tipo: 'hojas' | 'ramas' | 'gotas'; lado?: 'izq' | 'der' | 'ambos';
  cruza?: boolean; op?: number};
export type MarcaLuzCine = {t: Marca; hasta?: Marca; dir?: number; principal?: string; ambiente?: string; rim?: string; sombra?: number; fundido?: number};
export type PresetGrado = 'estudio' | 'selva' | 'tormenta' | 'amanecer' | 'noche' | 'calido' | 'frio' | 'neutro' | 'nublado' | 'epoca';
export type MarcaGrado = {t: Marca; preset: PresetGrado; fundido?: number; grano?: number; vineta?: number};
export type MarcaPausa = {t: Marca; dur?: number};
export type DatosCine = {
  tomas?: Toma[]; profundidad?: MarcaProfundidad[]; atmosfera?: MarcaAtmosfera[]; primer_termino?: MarcaPrimerTermino[];
  luz_cine?: MarcaLuzCine[]; relampagos?: Marca[]; grado?: MarcaGrado[]; pausas?: MarcaPausa[];
};

export type Cam = {z: number; cx: number; cy: number};
type R = (m: string) => number;
type Sujeto = (q: Quien) => {x: number; cab: number};

export const usaCine = (d: DatosCine) => !!(d.tomas?.length || d.profundidad?.length || d.atmosfera?.length || d.primer_termino?.length
  || d.luz_cine?.length || d.relampagos?.length || d.grado?.length || d.pausas?.length);

// ---------- tomas → cámara ----------
export const ZOOM_TAM: Record<TamToma, number> = {gran_general: 1, general: 1, medio: 1.5, primer: 2.25, detalle: 3.3};
const movs = (t: Toma) => (Array.isArray(t.mov) ? t.mov : t.mov ? [t.mov] : []);
type TomaR = Toma & {f0: number; f1: number};
export const tomasDe = (tomas: Toma[] | undefined, r: R, total: number): TomaR[] => {
  const s = (tomas ?? []).map((t) => ({...t, f0: r(t.t)})).sort((a, b) => a.f0 - b.f0);
  return s.map((t, j) => ({...t, f1: s[j + 1]?.f0 ?? total}));
};
export const tomaEn = (ts: TomaR[], f: number) => {
  let k = -1;
  ts.forEach((t, j) => { if (t.f0 <= f) k = j; });
  return k;
};

// pantalla donde cae el sujeto: tercio horizontal y cara en la línea del tercio bajo (y 1290; el subtítulo va en y 880)
const encuadreToma = (t: TomaR, fr: number, sujeto: Sujeto, previa?: {sx: number; sy: number}) => {
  const ms = movs(t);
  let z = ZOOM_TAM[t.tam];
  if ((ms.includes('travelling') || ms.includes('grua') || ms.includes('grua_baja')) && z < 1.18) z = 1.18; // margen para moverse
  const u = suave(interpolate(fr - t.f0, [0, t.dur ?? Math.max(30, t.f1 - t.f0)], [0, 1], cl));
  const amp = t.amplitud ?? 1;
  if (ms.includes('dolly_in')) z *= 1 + 0.2 * amp * u;
  if (ms.includes('dolly_out')) z *= 1 + 0.2 * amp * (1 - u);
  // sin «quien»: el punto (x, y) va al centro, salvo el detalle, que baja para que el subtítulo (y 880) no lo tape
  let tx = t.x ?? 540, ty = t.y ?? 960, sy = t.tam === 'detalle' ? 1250 : 960;
  if (t.quien) { const p = sujeto(t.quien); tx = t.x ?? p.x; ty = p.cab; sy = t.tam === 'primer' ? 1080 : 1290; }
  let sx = 540;
  const tercio = t.tercio ?? (t.quien && t.hacia ? (sujeto(t.hacia).x > sujeto(t.quien).x ? 'izq' : 'der') : 'centro');
  if (tercio === 'izq') sx = 380; else if (tercio === 'der') sx = 700;
  if (t.match && previa) { sx = previa.sx; sy = previa.sy; }
  let cx = tx - (sx - 540) / z, cy = ty - (sy - 960) / z;
  if (ms.includes('travelling')) cx += (t.dir ?? 1) * (150 * amp / z) * (u - 0.5) * 2;
  if (ms.includes('grua')) cy += (-260 * amp / z) * (1 - u);
  if (ms.includes('grua_baja')) cy += (220 * amp / z) * (1 - u);
  cx = Math.min(Math.max(cx, 540 / z), 1080 - 540 / z);
  cy = Math.min(Math.max(cy, 960 / z), 1920 - 960 / z);
  return {cam: {z, cx, cy}, sx: 540 + z * (tx - cx), sy: 960 + z * (ty - cy)};
};

// mano: vaivén suave y determinista (suma de senos, sin azar por fotograma)
export const camaraEnMano = (f: number, a = 1) => ({
  x: a * (7 * Math.sin(f * 0.071) + 3.5 * Math.sin(f * 0.163 + 1.3) + 1.2 * Math.sin(f * 0.41 + 2)),
  y: a * (5 * Math.sin(f * 0.057 + 0.7) + 2.5 * Math.sin(f * 0.197 + 2.1)),
  r: a * (0.35 * Math.sin(f * 0.049 + 0.4) + 0.15 * Math.sin(f * 0.131)),
});

export const camaraTomas = (ts: TomaR[], f: number, sujeto: Sujeto, fps = 30) => {
  const k = tomaEn(ts, f);
  if (k < 0) return {cam: {z: 1, cx: 540, cy: 960}, toma: undefined as TomaR | undefined, k};
  const t = ts[k];
  let previa: {sx: number; sy: number} | undefined;
  if (t.match && k > 0) { const e = encuadreToma(ts[k - 1], t.f0 - 1, sujeto); previa = {sx: e.sx, sy: e.sy}; }
  let {cam} = encuadreToma(t, f, sujeto, previa);
  if (t.suave && k > 0) { // encadenado: muelle desde el encuadre final de la toma anterior
    const a = encuadreToma(ts[k - 1], t.f0 - 1, sujeto).cam;
    const s = 1 - Math.exp(-(f - t.f0) / (fps * 0.18));
    cam = {z: a.z + (cam.z - a.z) * s, cx: a.cx + (cam.cx - a.cx) * s, cy: a.cy + (cam.cy - a.cy) * s};
  }
  return {cam, toma: t, k};
};

// ángulo: «perspectiva» barata sobre la capa del mundo (trapecio + horizonte), escalado para no ver los bordes
export const transformAngulo = (a: AnguloToma | undefined, q = 1) => {
  switch (a) {
    case 'picado': return `perspective(2200px) rotateX(${-9 * q}deg) scale(1.1)`;
    case 'contrapicado': return `perspective(2200px) rotateX(${9 * q}deg) scale(1.1)`;
    case 'cenital': return `perspective(2600px) rotateX(${-14 * q}deg) scale(1.16)`;
    case 'holandes': return `rotate(${-5 * q}deg) scale(1.12)`;
    default: return '';
  }
};
export const ORIGEN_ANGULO: Partial<Record<AnguloToma, string>> = {picado: '50% 30%', contrapicado: '50% 75%', cenital: '50% 40%', holandes: '50% 50%'};

// ---------- profundidad por personaje ----------
export const profundidadDe = (marcas: MarcaProfundidad[] | undefined, r: R, q: Quien, f: number, toma?: Toma) => {
  const tp = toma?.pos?.[q];
  let p = toma?.tam === 'gran_general' ? 0.7 : 0;
  for (const m of [...(marcas ?? [])].filter((x) => x.quien === q).map((x) => ({...x, f0: r(x.t)})).sort((a, b) => a.f0 - b.f0)) {
    if (f < m.f0) break;
    p += (m.p - p) * interpolate(f - m.f0, [0, Math.max(1, m.dur ?? 1)], [0, 1], cl);
  }
  if (tp?.p !== undefined) p = tp.p;
  return {p, x: tp?.x, oculto: !!tp?.oculto};
};
export const escalaProfundidad = (p: number) => 1 - 0.55 * p;
export const elevacionProfundidad = (p: number) => 330 * p;
export const filtroProfundidad = (p: number) => (p > 0.02 ? `saturate(${1 - 0.5 * p}) contrast(${1 - 0.3 * p}) brightness(${1 + 0.06 * p})` : undefined);

// ---------- interpolación de marcas con fundido ----------
const fundidoMarcas = <T extends {t: Marca; hasta?: Marca; fundido?: number}>(ms: T[] | undefined, r: R, f: number) => {
  const out: {m: T; op: number}[] = [];
  const s = [...(ms ?? [])].map((m) => ({m, f0: r(m.t), f1: m.hasta ? r(m.hasta) : Infinity})).sort((a, b) => a.f0 - b.f0);
  s.forEach((x, j) => {
    const fu = Math.max(0, x.m.fundido ?? 12), sig = s[j + 1];
    const fin = Math.min(x.f1, sig ? sig.f0 : Infinity);
    const rampa = (a: number, b: number) => (fu === 0 ? (f >= a ? b : 1 - b) : interpolate(f, [a, a + fu], [1 - b, b], cl));
    const op = rampa(x.f0, 1) * (fin < Infinity ? rampa(fin, 0) : 1);
    if (op > 0.001) out.push({m: x.m, op});
  });
  return out;
};
const mezcla = <K extends string>(capas: {m: Partial<Record<K, unknown>>; op: number}[], clave: K) =>
  capas.reduce((v, c) => v + (typeof c.m[clave] === 'number' ? (c.m[clave] as number) * c.op : 0), 0);

// ---------- etalonaje ----------
const PRESETS: Record<PresetGrado, {sat: number; con: number; bri: number; tinte?: string; tOp: number; vin: number; grano: number}> = {
  estudio: {sat: 1.12, con: 1.04, bri: 1.0, tOp: 0, vin: 0.22, grano: 0.035},
  selva: {sat: 0.78, con: 1.08, bri: 0.95, tinte: '#0E4A34', tOp: 0.13, vin: 0.5, grano: 0.06},
  tormenta: {sat: 0.58, con: 1.14, bri: 0.86, tinte: '#22304E', tOp: 0.2, vin: 0.6, grano: 0.07},
  amanecer: {sat: 0.96, con: 1.03, bri: 1.03, tinte: '#FF9A4A', tOp: 0.12, vin: 0.36, grano: 0.045},
  noche: {sat: 0.6, con: 1.1, bri: 0.8, tinte: '#10204A', tOp: 0.25, vin: 0.6, grano: 0.07},
  calido: {sat: 1.0, con: 1.04, bri: 1.0, tinte: '#FFB060', tOp: 0.1, vin: 0.3, grano: 0.04},
  frio: {sat: 0.82, con: 1.06, bri: 0.97, tinte: '#3A6EA8', tOp: 0.12, vin: 0.35, grano: 0.045},
  neutro: {sat: 1, con: 1, bri: 1, tOp: 0, vin: 0, grano: 0},
  nublado: {sat: 0.7, con: 0.96, bri: 1.3, tinte: '#D2DCEC', tOp: 0.22, vin: 0.15, grano: 0.05}, // cielo encapotado claro (contraluz)
  epoca: {sat: 0.8, con: 1.06, bri: 1.01, tinte: '#C8975A', tOp: 0.15, vin: 0.4, grano: 0.075}, // pasado (años 20-50): sepia suave + grano de película
};
export const gradoEn = (ms: MarcaGrado[] | undefined, r: R, f: number) => {
  const capas = fundidoMarcas(ms, r, f);
  if (!capas.length) return undefined;
  const tot = capas.reduce((v, c) => v + c.op, 0) || 1;
  const w = (fn: (p: typeof PRESETS[PresetGrado], m: MarcaGrado) => number) => capas.reduce((v, c) => v + fn(PRESETS[c.m.preset], c.m) * c.op, 0) / tot;
  return {
    sat: w((p) => p.sat), con: w((p) => p.con), bri: w((p) => p.bri), vin: w((p, m) => m.vineta ?? p.vin), grano: w((p, m) => m.grano ?? p.grano),
    tintes: capas.filter((c) => PRESETS[c.m.preset].tinte).map((c) => ({color: PRESETS[c.m.preset].tinte!, op: PRESETS[c.m.preset].tOp * c.op / tot})),
  };
};
export type Grado = NonNullable<ReturnType<typeof gradoEn>>;
export const filtroGrado = (g: Grado | undefined, exposicion = 1) => {
  if (!g && exposicion === 1) return undefined;
  const s = g ?? {sat: 1, con: 1, bri: 1};
  return `saturate(${s.sat.toFixed(3)}) contrast(${s.con.toFixed(3)}) brightness(${(s.bri * exposicion).toFixed(3)})`;
};
// tinte + viñeta + grano (en pantalla, por encima del mundo y por debajo de rótulos y subtítulos)
export const CapaGrado: React.FC<{g: Grado; f: number}> = ({g, f}) => (
  <>
    {g.tintes.map((t, k) => <div key={k} style={{position: 'absolute', inset: 0, background: t.color, opacity: t.op}} />)}
    {g.vin > 0.01 && <div style={{position: 'absolute', inset: 0, opacity: g.vin,
      background: 'radial-gradient(ellipse 75% 62% at 50% 52%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 85%, rgba(0,0,0,0.85) 100%)'}} />}
    {g.grano > 0.005 && <div style={{position: 'absolute', inset: 0, opacity: g.grano * 2.2,
      backgroundImage: `url(${staticFile(`cine/grano_${f % 4}.png`)})`, backgroundSize: '256px 256px',
      backgroundPosition: `${(f * 97) % 256}px ${(f * 53) % 256}px`}} />}
  </>
);

// precarga: <Img> espera a que cargue (delayRender); los fondos CSS que reutilizan la textura salen así en todos los fotogramas
export const PrecargaCine: React.FC<{texturas: string[]}> = ({texturas}) => (
  <div style={{position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0}}>
    {texturas.map((s) => <Img key={s} src={staticFile(`cine/${s}`)} style={{width: 1, height: 1}} />)}
  </div>
);
export const texturasUsadas = (d: DatosCine) => {
  const t = new Set<string>();
  if (d.grado?.length) [0, 1, 2, 3].forEach((k) => t.add(`grano_${k}.png`));
  for (const a of d.atmosfera ?? []) {
    if (a.niebla) t.add('niebla.png');
    if (a.lluvia) ['lluvia_lejos.png', 'lluvia_medio.png', 'lluvia_cerca.png'].forEach((x) => t.add(x));
    if (a.bokeh) t.add('bokeh.png');
  }
  for (const p of d.primer_termino ?? []) if (p.tipo !== 'gotas') ['hojas_cerca_1.png', 'hojas_cerca_2.png', 'hojas_cerca_3.png'].forEach((x) => t.add(x));
  if (d.tomas?.some((x) => x.borroso)) t.add('selva_borrosa.jpg');
  return [...t];
};

// ---------- paralaje ----------
// Para un hijo de la capa de cámara: transforma para que se mueva con factor k (k<1 fondo lejano, k>1 primer término)
export const paralaje = (c: Cam, k: number) => {
  const zk = 1 + (c.z - 1) * k, cxk = 540 + (c.cx - 540) * k, cyk = 960 + (c.cy - 960) * k;
  return `scale(${1 / c.z}) translate(${-(540 - c.z * c.cx)}px, ${-(960 - c.z * c.cy)}px) translate(${540 - zk * cxk}px, ${960 - zk * cyk}px) scale(${zk})`;
};
// En pantalla (fuera de la capa de cámara): encuadre propio con factor k
export const encuadrePantalla = (c: Cam, k: number) => {
  const zk = 1 + (c.z - 1) * k, cxk = 540 + (c.cx - 540) * k, cyk = 960 + (c.cy - 960) * k;
  return `translate(${540 - zk * cxk}px, ${960 - zk * cyk}px) scale(${zk})`;
};

// ---------- atmósfera ----------
const Tesela: React.FC<{src: string; w: number; h: number; dx: number; dy: number; op: number; escala?: number}> = ({src, w, h, dx, dy, op, escala = 1}) => (
  <div style={{position: 'absolute', left: -200, top: -200, width: 1480, height: 2320, opacity: op,
    backgroundImage: `url(${staticFile(`cine/${src}`)})`, backgroundSize: `${w * escala}px ${h * escala}px`,
    backgroundPosition: `${dx % (w * escala)}px ${dy % (h * escala)}px`}} />
);
type ParamAtm = {niebla: number; polvo: number; rayos: number; lluvia: number; bokeh: number; viento: number; color?: string};
export const atmosferaEn = (ms: MarcaAtmosfera[] | undefined, r: R, f: number): ParamAtm | undefined => {
  const capas = fundidoMarcas(ms, r, f);
  if (!capas.length) return undefined;
  const k = (c: keyof MarcaAtmosfera) => mezcla(capas as {m: Partial<Record<string, unknown>>; op: number}[], c as string);
  return {niebla: k('niebla'), polvo: k('polvo'), rayos: k('rayos'), lluvia: k('lluvia'), bokeh: k('bokeh'), viento: k('viento'),
    color: capas[capas.length - 1].m.color};
};
// detrás de las mascotas (dentro de la capa de cámara): bokeh lejano, lluvia lejana, banco de niebla del fondo
export const AtmosferaFondo: React.FC<{a: ParamAtm; cam: Cam; tm: number; suelo: number}> = ({a, cam, tm, suelo}) => (
  <>
    {a.bokeh > 0 && <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: paralaje(cam, 0.25)}}>
      <Img src={staticFile('cine/bokeh.png')} style={{position: 'absolute', left: 0, top: 120 + 20 * Math.sin(tm / 90), width: 1080, opacity: 0.55 * a.bokeh}} />
    </div>}
    {a.lluvia > 0 && <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: paralaje(cam, 0.4), overflow: 'visible'}}>
      <Tesela src="lluvia_lejos.png" w={512} h={1024} dx={tm * (2 + 3 * a.viento)} dy={tm * 26} op={Math.min(1, a.lluvia) * 0.7} />
    </div>}
    {a.niebla > 0 && <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: paralaje(cam, 0.6)}}>
      <div style={{position: 'absolute', left: -400, top: suelo - 560, width: 1880, height: 520, opacity: 0.75 * Math.min(1, a.niebla),
        backgroundImage: `url(${staticFile('cine/niebla.png')})`, backgroundSize: '2048px 520px', backgroundRepeat: 'repeat-x',
        backgroundPosition: `${(tm * 0.8) % 2048}px 0px`}} />
    </div>}
  </>
);
// delante de las mascotas (en pantalla): niebla baja, lluvia media y cercana, rayos de luz, polvo
export const AtmosferaDelante: React.FC<{a: ParamAtm; cam: Cam; tm: number; suelo: number}> = ({a, cam, tm, suelo}) => {
  const dx = (k: number) => -(cam.cx - 540) * cam.z * k;
  const ySuelo = 960 + cam.z * (suelo - cam.cy);
  return (
    <>
      {a.niebla > 0 && <div style={{position: 'absolute', left: -400 + dx(1.2) % 400, top: ySuelo - 300 * cam.z, width: 1880, height: 520 * cam.z,
        opacity: 0.5 * Math.min(1, a.niebla), backgroundImage: `url(${staticFile('cine/niebla.png')})`, backgroundRepeat: 'repeat-x',
        backgroundSize: `${2048 * cam.z}px ${520 * cam.z}px`, backgroundPosition: `${(-tm * 1.6) % (2048 * cam.z)}px 0px`}} />}
      {a.rayos > 0 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <defs><linearGradient id="cine-rayo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFF4C4" stopOpacity={0.6} /><stop offset="0.7" stopColor="#FFF4C4" stopOpacity={0.12} /><stop offset="1" stopColor="#FFF4C4" stopOpacity={0} />
          </linearGradient></defs>
          {[[-80, 110], [220, 70], [430, 140], [760, 90], [960, 60]].map(([x, w], k) => {
            const s = dx(0.5) + 30 * Math.sin(tm / 70 + k), lat = 0.65 + 0.35 * Math.sin(tm / 37 + k * 1.7);
            return <path key={k} d={`M ${x + s} -40 L ${x + s + w} -40 L ${x + s + w + 520} 1960 L ${x + s + 300} 1960 Z`} fill="url(#cine-rayo)"
              opacity={Math.min(1, a.rayos) * 0.5 * lat} />;
          })}
        </svg>)}
      {a.polvo > 0 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {Array.from({length: 34}, (_, k) => {
            const sx = (k * 317) % 1080, sy = (k * 571) % 1920, v = 0.3 + (k % 5) * 0.12;
            const x = ((sx + dx(0.8) + tm * v * (1 + a.viento * 3) + 30 * Math.sin(tm / 40 + k)) % 1080 + 1080) % 1080;
            const y = ((sy + 25 * Math.sin(tm / 55 + k * 2) - tm * 0.2 * v) % 1920 + 1920) % 1920;
            return <circle key={k} cx={x} cy={y} r={2 + (k % 3) * 1.6} fill="#FFF8D8" opacity={Math.min(1, a.polvo) * (0.25 + 0.3 * ((k * 7) % 3) / 2)} />;
          })}
        </svg>)}
      {a.lluvia > 0 && <>
        <Tesela src="lluvia_medio.png" w={512} h={1024} dx={dx(1) + tm * (4 + 5 * a.viento)} dy={tm * 44} op={Math.min(1, a.lluvia) * 0.55} escala={1.3} />
        {a.lluvia > 0.5 && <Tesela src="lluvia_cerca.png" w={512} h={1024} dx={dx(1.6) + tm * (7 + 8 * a.viento)} dy={tm * 78}
          op={Math.min(1, (a.lluvia - 0.5) * 2) * 0.5} escala={2} />}
      </>}
      {a.color && <div style={{position: 'absolute', inset: 0, background: a.color, opacity: 0.12}} />}
    </>
  );
};

// ---------- primer término (hojas/ramas desenfocadas precalculadas que cruzan el plano) ----------
export const PrimerTermino: React.FC<{ms: MarcaPrimerTermino[] | undefined; r: R; f: number; tm: number; cam: Cam}> = ({ms, r, f, tm, cam}) => {
  const capas = fundidoMarcas(ms, r, f);
  if (!capas.length) return null;
  return (
    <>
      {capas.map(({m, op}, j) => {
        const f0 = r(m.t), a = f - f0;
        const lados = m.lado === 'ambos' || !m.lado ? [-1, 1] : [m.lado === 'izq' ? -1 : 1];
        if (m.tipo === 'gotas') return (
          <svg key={j} width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: op * (m.op ?? 1)}}>
            {Array.from({length: 7}, (_, k) => {
              const x = (k * 173 + 60) % 1080, y = ((k * 389 + a * (3 + k)) % 2300) - 200;
              return <ellipse key={k} cx={x} cy={y} rx={9 + (k % 3) * 4} ry={14 + (k % 3) * 6} fill="#D8F0FF" opacity={0.35} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />;
            })}
          </svg>);
        return lados.map((s) => {
          const desliz = m.cruza ? interpolate(a, [0, 75], [s * 900, -s * 900], cl) : 0; // barre el plano de lado a lado
          const px = -(cam.cx - 540) * cam.z * 1.7 + desliz + 18 * Math.sin(tm / 47 + s);
          const src = m.tipo === 'ramas' ? 'hojas_cerca_2.png' : s < 0 ? 'hojas_cerca_1.png' : 'hojas_cerca_3.png';
          const w = 900 * (1.15 + 0.25 * (cam.z - 1));
          return <Img key={`${j}${s}`} src={staticFile(`cine/${src}`)} style={{position: 'absolute', width: w, height: w,
            left: (s < 0 ? -w * 0.52 : 1080 - w * 0.48) + px, top: s < 0 ? 1920 - w * 0.62 : -w * 0.3 + 6 * Math.sin(tm / 31),
            opacity: op * (m.op ?? 0.95), transform: `rotate(${s * (8 + 3 * Math.sin(tm / 53))}deg)`}} />;
        });
      })}
    </>
  );
};

// ---------- luz ----------
export const luzEn = (ms: MarcaLuzCine[] | undefined, r: R, f: number) => {
  const capas = fundidoMarcas(ms, r, f);
  if (!capas.length) return undefined;
  const ult = capas[capas.length - 1];
  const tot = capas.reduce((v, c) => v + c.op, 0) || 1;
  return {dir: capas.reduce((v, c) => v + (c.m.dir ?? -35) * c.op, 0) / tot, principal: ult.m.principal ?? '#FFF2D0', ambiente: ult.m.ambiente,
    rim: ult.m.rim, sombra: capas.reduce((v, c) => v + (c.m.sombra ?? 0.5) * c.op, 0) / tot, op: Math.min(1, tot)};
};
export type LuzCine = NonNullable<ReturnType<typeof luzEn>>;
// sombras proyectadas en el suelo, alargadas en la dirección contraria a la luz (dentro de la capa de cámara)
export const SombrasProyectadas: React.FC<{luz: LuzCine; pies: {x: number; y: number; esc: number}[]}> = ({luz, pies}) => {
  const sk = Math.max(-60, Math.min(60, -luz.dir)); // luz desde la izquierda → sombra hacia la derecha
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {pies.map((p, k) => (
        <ellipse key={k} cx={p.x + sk * 3.2 * p.esc} cy={p.y + 4} rx={(200 + Math.abs(sk) * 4) * p.esc} ry={30 * p.esc}
          fill="#0B1420" opacity={0.28 * luz.sombra * luz.op} />))}
    </svg>
  );
};
// degradado direccional de la luz principal + ambiente (en pantalla, sobre el mundo)
export const CapaLuz: React.FC<{luz: LuzCine}> = ({luz}) => {
  const ang = 90 + luz.dir; // dir −35 → la luz entra por arriba a la izquierda
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: luz.op,
        background: `linear-gradient(${ang}deg, ${luz.principal}38 0%, ${luz.principal}00 45%, #05102000 60%, #051020${Math.round(64 * luz.sombra).toString(16).padStart(2, '0')} 100%)`}} />
      {luz.ambiente && <div style={{position: 'absolute', inset: 0, background: luz.ambiente, opacity: 0.14 * luz.op}} />}
    </>
  );
};
export const filtroRim = (luz: LuzCine | undefined, z: number) => {
  if (!luz?.rim) return undefined;
  const dx = (luz.dir < 0 ? -1 : 1) * 5 / Math.max(1, z * 0.7);
  return `drop-shadow(${dx.toFixed(1)}px ${(-3 / z).toFixed(1)}px 0 ${luz.rim})`;
};

// ---------- relámpagos ----------
const PATRON = [1, 0.25, 0.95, 0.55, 0.3, 0.6, 0.25, 0.12, 0.06, 0.03, 0];
export const relampagoEn = (ms: Marca[] | undefined, r: R, f: number) => {
  let v = 0;
  for (const m of ms ?? []) { const a = f - r(m); if (a >= 0 && a < PATRON.length) v = Math.max(v, PATRON[a]); }
  return v;
};
export const CapaRelampago: React.FC<{v: number}> = ({v}) => (v > 0.01
  ? <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 10%, #F4F8FF 0%, #BFD3FF 60%, #8AA6E8 100%)', opacity: 0.55 * v}} /> : null);

// ---------- pausas dramáticas ----------
export const pausasEn = (ms: MarcaPausa[] | undefined, r: R) => (ms ?? []).map((p) => {
  const f0 = r(p.t), dur = Math.min(24, p.dur ?? 18);
  return {f0, f1: f0 + dur};
});
export const ritmoPausa = (ps: {f0: number; f1: number}[], fr: number) =>
  ps.reduce((v, p) => Math.min(v, interpolate(fr, [p.f0 - 2, p.f0, p.f1, p.f1 + 3], [1, 0.08, 0.08, 1], cl)), 1);

// ---------- subjetivo borroso (miope) ----------
export const Borroso: React.FC<{f: number; en: number}> = ({f, en}) => (
  <div style={{position: 'absolute', inset: 0, opacity: interpolate(f - en, [0, 6], [0, 1], cl)}}>
    <Img src={staticFile('cine/selva_borrosa.jpg')} style={{position: 'absolute', left: -60, top: -60, width: 1200, height: 2040,
      transform: `translate(${10 * Math.sin(f / 13)}px, ${8 * Math.sin(f / 17)}px) scale(${1 + 0.03 * Math.sin(f / 23)})`}} />
  </div>
);
