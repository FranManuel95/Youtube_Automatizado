// Biblioteca GENÉRICA de elementos de animación (no ligada a ninguna historia), declarativa desde episodio.json:
//   fx          efectos: humo · polvo · fuego · salpicadura · explosion · chispas · nieve · lluvia · viento · onda · velocidad ·
//               impacto · brillos · burbujas · confeti · rayo · temblor (sacude la cámara)
//   prop        objetos parametrizables (color, escala, giro, espejo, movimientos, «lleva» mascotas en vehículos):
//               vehículos coche · bici · barco · avion · cohete · globo | herramientas martillo · llave · pala · escalera |
//               comida pizza · manzana · tarta | animales perro · gato · pajaro · vaca · pez | edificios casa · bloque |
//               naturaleza arbol · pino · roca · arbusto | muebles mesa · silla · sofa · cama · estanteria |
//               cotidianos cartel · farol · movil · portatil · reloj_pared · paraguas · maleta · libro · bombilla · tele · caja · cofre
//   transicion  barrido · iris · zoom · papel · glitch (cubre a mitad de «dur»: cambia el decorado en ese fotograma)
//   dato · linea_tiempo · mapa_pin · flecha · comparativa · cronometro · barras   (infografías)
// Decorados genéricos con parallax y luz (mundos): campo · playa · montana · casa · laboratorio · espacio · desierto · mar ·
//   urbe · arboleda  → EscenarioGenerico. Documentación y ejemplos: .claude/skills/short-animado-pro/references/mascotas.md
import React from 'react';
import {AbsoluteFill, interpolate, interpolateColors} from 'remotion';
import type {Luz} from './cine';
import type {Marca, Quien} from './tipos';
import {Estallido, rnd} from './biblioteca';
import {Carga, Comida} from '../short/utileria';

const TINTA = '#1B1530';
const L = 8;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FUENTE = "'Arial Black', 'Arial', sans-serif";

export type TipoFx = 'humo' | 'polvo' | 'fuego' | 'salpicadura' | 'explosion' | 'chispas' | 'nieve' | 'lluvia' | 'viento' | 'onda' | 'velocidad'
  | 'impacto' | 'brillos' | 'burbujas' | 'confeti' | 'rayo' | 'temblor';
export type TipoProp = 'coche' | 'bici' | 'barco' | 'avion' | 'cohete' | 'globo' | 'martillo' | 'llave' | 'pala' | 'escalera' | 'pizza' | 'manzana'
  | 'tarta' | 'perro' | 'gato' | 'pajaro' | 'vaca' | 'pez' | 'casa' | 'bloque' | 'arbol' | 'pino' | 'roca' | 'arbusto' | 'mesa' | 'silla' | 'sofa'
  | 'cama' | 'estanteria' | 'cartel' | 'farol' | 'movil' | 'portatil' | 'reloj_pared' | 'paraguas' | 'maleta' | 'libro' | 'bombilla' | 'tele'
  | 'caja' | 'cofre';
export type ClaseTransicion = 'barrido' | 'iris' | 'zoom' | 'papel' | 'glitch';
export type ObjetoComparativa = 'autobus' | 'persona' | 'coche' | 'campo' | 'piso' | 'elefante' | 'ballena' | 'torre';
export type MundoGenerico = 'campo' | 'playa' | 'montana' | 'casa' | 'laboratorio' | 'espacio' | 'desierto' | 'mar' | 'urbe' | 'arboleda';

export type ElementoBiblioteca =
  // efecto: en (x, y) del mundo o pegado a una mascota (quien; dy desplaza desde la cabeza; x suma). n = cantidad, ancho = zona,
  // fuerza = intensidad de «temblor», delante = por delante de las mascotas. velocidad/impacto/nieve/lluvia van fijos en pantalla
  | {tipo: 'fx'; fx: TipoFx; x?: number; y?: number; quien?: Quien; dy?: number; esc?: number; color?: string; n?: number; ancho?: number; fuerza?: number; delante?: boolean}
  // objeto: y = base (por defecto, el suelo). movimientos = trayectos lineales (dur en fotogramas, por defecto 40).
  // lleva = mascotas montadas (coche, bici, barco, avion, globo): siguen al vehículo con la acción «montado»
  | {tipo: 'prop'; prop: TipoProp; x: number; y?: number; esc?: number; color?: string; rot?: number; espejo?: boolean; texto?: string;
      anima?: boolean; movimientos?: {t: Marca; x: number; y?: number; dur?: number}[]; lleva?: {quien: Quien; dx?: number}[]; delante?: boolean}
  | {tipo: 'transicion'; clase: ClaseTransicion; color?: string; dur?: number; x?: number; y?: number}
  // tarjeta de cifra grande: «9,5» + etiqueta
  | {tipo: 'dato'; valor: string; etiqueta?: string; y?: number; color?: string; rot?: number}
  | {tipo: 'linea_tiempo'; hitos: {t: Marca; anio: string; texto?: string}[]; y?: number}
  // mapa estilizado (no es un mapa real) con chincheta en (px, py) relativos 0-1 de la tarjeta
  | {tipo: 'mapa_pin'; lugar: string; px?: number; py?: number; y?: number; sub?: string}
  | {tipo: 'flecha'; x: number; y: number; a_x: number; a_y: number; texto?: string; color?: string}
  // «esto mide como 3 autobuses»: n iconos del objeto en fila
  | {tipo: 'comparativa'; objeto: ObjetoComparativa; n: number; etiqueta?: string; y?: number; color?: string}
  | {tipo: 'cronometro'; segundos?: number; etiqueta?: string; x?: number; y?: number; cuenta_atras?: boolean}
  | {tipo: 'barras'; datos: {etiqueta: string; valor: number; color?: string}[]; titulo?: string; y?: number};

export const TIPOS_BIB = new Set(['fx', 'prop', 'transicion', 'dato', 'linea_tiempo', 'mapa_pin', 'flecha', 'comparativa', 'cronometro', 'barras']);
export const MUNDO_BIB = new Set(['fx', 'prop', 'flecha']);
export const FX_PANTALLA = new Set(['velocidad', 'impacto', 'nieve', 'lluvia']);
export const MUNDOS_GENERICOS = new Set<string>(['campo', 'playa', 'montana', 'casa', 'laboratorio', 'espacio', 'desierto', 'mar', 'urbe', 'arboleda']);

const Texto: React.FC<{t: string; x: number; y: number; size: number; color?: string; rot?: number; anchor?: 'middle' | 'start' | 'end'}> = (
  {t, x, y, size, color = '#fff', rot = 0, anchor = 'middle'}) => (
  <text x={x} y={y} fontSize={size} fontWeight={900} fontFamily={FUENTE} fill={color} stroke={TINTA} strokeWidth={Math.max(4, size / 7)}
    paintOrder="stroke" textAnchor={anchor} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{t}</text>);
const Estrella: React.FC<{x: number; y: number; s: number; color?: string; rot?: number}> = ({x, y, s, color = '#FFD23F', rot = 0}) => (
  <path transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} fill={color} stroke={TINTA} strokeWidth={3 / Math.max(0.3, s) + 1}
    d="M 0 -14 L 4 -4 L 14 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -14 -4 L -4 -4 Z" />);
const pop = (t: number, d = 8) => interpolate(t, [0, d * 0.6, d], [0, 1.15, 1], cl);

// ============================ EFECTOS ============================
export const Fx: React.FC<{fx: TipoFx; x: number; y: number; t: number; esc?: number; color?: string; n?: number; ancho?: number}> = (
  {fx, x, y, t, esc = 1, color, n, ancho = 1080}) => {
  const s = esc;
  switch (fx) {
    case 'humo': return (
      <g>{Array.from({length: n ?? 7}, (_, i) => {
        const u = ((t + i * 9) % 60) / 60;
        return <circle key={i} cx={x + (40 * Math.sin(u * 5 + i) + (rnd(i) - 0.5) * 80) * s} cy={y - u * 420 * s} r={(30 + 70 * u) * s}
          fill={color ?? '#8C8790'} opacity={0.6 * (1 - u)} />;
      })}</g>);
    case 'polvo': return (
      <g>{Array.from({length: n ?? 10}, (_, i) => {
        const u = Math.min(1, t / 26), dir = i % 2 ? 1 : -1, k = (i >> 1) / ((n ?? 10) / 2);
        return <circle key={i} cx={x + dir * (40 + 260 * u * (0.5 + k)) * s} cy={y - (20 + 60 * u * k) * s} r={(30 + 50 * u) * s * (1 - 0.3 * k)}
          fill={color ?? '#D8C9A8'} stroke={TINTA} strokeWidth={5} opacity={1 - u} />;
      })}</g>);
    case 'fuego': {
      const lenguas = n ?? 5;
      return (
        <g>
          <ellipse cx={x} cy={y} rx={150 * s} ry={30 * s} fill="#FFB020" opacity={0.35} />
          {Array.from({length: lenguas}, (_, i) => {
            const off = (i - (lenguas - 1) / 2) * 60 * s, h = (180 + 90 * Math.sin(t * 0.5 + i * 1.7)) * s * (1 - Math.abs(off) / (200 * s));
            const w = 70 * s;
            const d = (hh: number, ww: number) => `M ${x + off - ww} ${y} Q ${x + off - ww} ${y - hh * 0.5} ${x + off + 10 * Math.sin(t * 0.7 + i) * s} ${y - hh} Q ${x + off + ww} ${y - hh * 0.5} ${x + off + ww} ${y} Z`;
            return (
              <g key={i}>
                <path d={d(h, w)} fill="#FF5A1F" stroke={TINTA} strokeWidth={6} />
                <path d={d(h * 0.65, w * 0.6)} fill="#FFB020" />
                <path d={d(h * 0.35, w * 0.3)} fill="#FFF3B0" />
              </g>);
          })}
        </g>);
    }
    case 'salpicadura': {
      const u = Math.min(1, t / 24);
      return (
        <g opacity={1 - interpolate(t, [18, 26], [0, 1], cl)}>
          <path d={`M ${x - 160 * s} ${y} Q ${x - 120 * s} ${y - 200 * s * Math.sin(u * Math.PI)} ${x - 60 * s} ${y - 40 * s} Q ${x} ${y - 260 * s * Math.sin(u * Math.PI)} ${x + 60 * s} ${y - 40 * s} Q ${x + 120 * s} ${y - 200 * s * Math.sin(u * Math.PI)} ${x + 160 * s} ${y} Z`}
            fill={color ?? '#6FC3E8'} stroke={TINTA} strokeWidth={6} />
          {Array.from({length: n ?? 8}, (_, i) => {
            const ang = -Math.PI / 2 + (i / ((n ?? 8) - 1) - 0.5) * 2.2, v = (300 + 120 * rnd(i)) * s;
            return <circle key={i} cx={x + Math.cos(ang) * v * u} cy={y + Math.sin(ang) * v * u + 500 * s * u * u} r={(16 - 8 * u) * s} fill={color ?? '#A9E0FA'} stroke={TINTA} strokeWidth={4} />;
          })}
        </g>);
    }
    case 'explosion': {
      const u = Math.min(1, t / 30), sc = interpolate(t, [0, 5, 30], [0.2, 1.1, 1.25], cl), op = interpolate(t, [20, 32], [1, 0], cl);
      return (
        <g opacity={op}>
          {Array.from({length: 8}, (_, i) => { const ang = (i / 8) * Math.PI * 2; return (
            <circle key={i} cx={x + Math.cos(ang) * 220 * s * u} cy={y + Math.sin(ang) * 160 * s * u - 80 * s * u} r={(70 + 40 * u) * s} fill="#8C8790" opacity={0.7} />); })}
          <Estallido x={x} y={y} r={300 * s * sc} color="#FF5A1F" puntas={14} />
          <Estallido x={x} y={y} r={210 * s * sc} color="#FFB020" puntas={12} giro={0.3} />
          <Estallido x={x} y={y} r={120 * s * sc} color="#FFF3B0" puntas={10} giro={0.6} />
          {t < 4 && <circle cx={x} cy={y} r={600 * s} fill="#fff" opacity={0.7 * (1 - t / 4)} />}
        </g>);
    }
    case 'chispas': return (
      <g strokeLinecap="round">{Array.from({length: n ?? 10}, (_, i) => {
        const u = ((t * 1.3 + i * 5) % 20) / 20, ang = rnd(i + Math.floor((t * 1.3 + i * 5) / 20) * 13) * Math.PI * 2, r0 = 30 * s, r1 = (60 + 220 * u) * s;
        return <path key={i} d={`M ${x + Math.cos(ang) * (r0 + r1 * 0.7)} ${y + Math.sin(ang) * (r0 + r1 * 0.7) + 120 * u * u * s} L ${x + Math.cos(ang) * (r0 + r1)} ${y + Math.sin(ang) * (r0 + r1) + 140 * u * u * s}`}
          stroke={color ?? '#FFE14D'} strokeWidth={10 * s * (1 - u) + 2} opacity={1 - u} />;
      })}</g>);
    case 'nieve': return (
      <g>{Array.from({length: n ?? 60}, (_, i) => {
        const vx = (rnd(i) - 0.5) * 2, vy = 3 + 3 * rnd(i + 7), py = ((rnd(i + 3) * 2100 + t * vy) % 2100) - 100;
        return <circle key={i} cx={x - ancho / 2 + ((rnd(i + 11) * ancho + t * vx + 30 * Math.sin(t / 20 + i)) % ancho + ancho) % ancho} cy={py} r={4 + 7 * rnd(i + 5)} fill={color ?? '#fff'} opacity={0.9} />;
      })}</g>);
    case 'lluvia': return (
      <g stroke={color ?? '#A9D8F5'} strokeWidth={4} strokeLinecap="round" opacity={0.75}>{Array.from({length: n ?? 80}, (_, i) => {
        const py = ((rnd(i + 3) * 2100 + t * (40 + 15 * rnd(i))) % 2100) - 100, px = x - ancho / 2 + rnd(i + 11) * ancho;
        return <path key={i} d={`M ${px} ${py} l -10 46`} />;
      })}</g>);
    case 'viento': return (
      <g>
        {Array.from({length: 6}, (_, i) => {
          const u = ((t * 1.2 + i * 17) % 50) / 50, py = y - 300 + i * 110;
          return <path key={i} d={`M ${x - ancho / 2 + u * ancho * 1.4 - 200} ${py} q 120 -30 240 0 t 200 -10`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8 * Math.sin(u * Math.PI)} />;
        })}
        {Array.from({length: n ?? 8}, (_, i) => {
          const u = ((t * 0.9 + i * 13) % 70) / 70, px = x - ancho / 2 + u * (ancho + 300) - 150, py = y - 350 + rnd(i) * 600 + 60 * Math.sin(u * 8 + i);
          return <path key={`h${i}`} transform={`translate(${px} ${py}) rotate(${t * 12 + i * 40})`} d="M 0 -22 Q 20 0 0 22 Q -20 0 0 -22 Z"
            fill={['#5BBE4A', '#E9A23B', '#D9442B'][i % 3]} stroke={TINTA} strokeWidth={3} />;
        })}
      </g>);
    case 'onda': return (
      <g>{[0, 1, 2].map((k) => {
        const u = ((t + k * 10) % 30) / 30;
        return <ellipse key={k} cx={x} cy={y} rx={(60 + 520 * u) * s} ry={(20 + 150 * u) * s} fill="none" stroke={color ?? '#fff'} strokeWidth={18 * (1 - u) + 2} opacity={1 - u} />;
      })}</g>);
    case 'velocidad': return (
      <g stroke={color ?? '#fff'} strokeLinecap="round">{Array.from({length: n ?? 22}, (_, i) => {
        const ang = (i / (n ?? 22)) * Math.PI * 2 + rnd(i + Math.floor(t / 2)) * 0.2, r0 = 520 + 200 * rnd(i + t), r1 = 1300;
        return <path key={i} d={`M ${x + Math.cos(ang) * r0} ${y + Math.sin(ang) * r0 * 1.6} L ${x + Math.cos(ang) * r1} ${y + Math.sin(ang) * r1 * 1.6}`} strokeWidth={6 + 10 * rnd(i)} opacity={0.75} />;
      })}</g>);
    case 'impacto': {
      if (t > 6) return null;
      const neg = t < 3;
      return (
        <g>
          <rect x={-200} y={-200} width={1480} height={2320} fill={neg ? '#000' : '#fff'} opacity={neg ? 0.85 : 0.6} />
          {Array.from({length: 18}, (_, i) => { const ang = (i / 18) * Math.PI * 2; return (
            <path key={i} d={`M ${x + Math.cos(ang) * 120} ${y + Math.sin(ang) * 120} L ${x + Math.cos(ang + 0.05) * 1400} ${y + Math.sin(ang + 0.05) * 1400} L ${x + Math.cos(ang - 0.05) * 1400} ${y + Math.sin(ang - 0.05) * 1400} Z`}
              fill={neg ? '#fff' : '#000'} opacity={0.9} />); })}
        </g>);
    }
    case 'brillos': return (
      <g>{Array.from({length: n ?? 7}, (_, i) => {
        const u = ((t + i * 6) % 24) / 24, sc = Math.sin(u * Math.PI);
        return <path key={i} transform={`translate(${x + (rnd(i) - 0.5) * 300 * s} ${y + (rnd(i + 4) - 0.5) * 300 * s}) scale(${2.2 * sc * s})`} fill={color ?? '#fff'}
          d="M 0 -20 Q 3 -3 20 0 Q 3 3 0 20 Q -3 3 -20 0 Q -3 -3 0 -20 Z" />;
      })}</g>);
    case 'burbujas': return (
      <g>{Array.from({length: n ?? 10}, (_, i) => {
        const u = ((t + i * 8) % 70) / 70;
        return <g key={i} opacity={1 - u * 0.6}>
          <circle cx={x + (rnd(i) - 0.5) * 240 * s + 20 * Math.sin(u * 10 + i)} cy={y - u * 600 * s} r={(10 + 20 * rnd(i + 2)) * s} fill="#CFEFFF" fillOpacity={0.35} stroke="#fff" strokeWidth={4} />
        </g>;
      })}</g>);
    case 'confeti': return (
      <g>{Array.from({length: n ?? 50}, (_, i) => {
        const py = ((rnd(i + 3) * 2000 + t * (6 + 4 * rnd(i))) % 2100) - 100, px = x - ancho / 2 + rnd(i + 11) * ancho + 40 * Math.sin(t / 10 + i);
        return <rect key={i} x={px} y={py} width={18} height={10} fill={['#FF4D6D', '#FFD23F', '#2EC4F1', '#5BBE4A', '#B06CF0'][i % 5]}
          transform={`rotate(${t * 8 + i * 37} ${px} ${py})`} />;
      })}</g>);
    case 'rayo': {
      if (t > 14) return null;
      const pts = Array.from({length: 8}, (_, k) => `${x + (k ? (rnd(k + Math.floor(t / 3)) - 0.5) * 160 * s : 0)} ${y - (8 - k) * 160 * s}`);
      const d = `M ${pts.join(' L ')} L ${x} ${y}`;
      return (
        <g opacity={t % 4 < 2 ? 1 : 0.6}>
          {t < 3 && <rect x={-200} y={-200} width={1480} height={2320} fill="#fff" opacity={0.6} />}
          <path d={d} stroke="#FFF3B0" strokeWidth={46 * s} fill="none" opacity={0.5} strokeLinejoin="round" />
          <path d={d} stroke={TINTA} strokeWidth={24 * s} fill="none" strokeLinejoin="round" />
          <path d={d} stroke="#FFE14D" strokeWidth={14 * s} fill="none" strokeLinejoin="round" />
        </g>);
    }
    default: return null;
  }
};

// ============================ OBJETOS ============================
// cada objeto se dibuja con la base en (0,0); cerca = solo la parte delantera (para que las mascotas queden «dentro»)
const Rueda: React.FC<{x: number; y: number; r: number; giro: number}> = ({x, y, r, giro}) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <circle r={r} fill="#2B2B33" stroke={TINTA} strokeWidth={L} />
    <circle r={r * 0.5} fill="#C9CED6" stroke={TINTA} strokeWidth={6} />
    {[0, 60, 120].map((a) => <path key={a} d={`M ${-r * 0.48} 0 L ${r * 0.48} 0`} transform={`rotate(${a})`} stroke={TINTA} strokeWidth={5} />)}
  </g>);
// altura del asiento (px locales) de los vehículos que llevan mascotas
export const ASIENTO: Partial<Record<TipoProp, number>> = {coche: 150, bici: 170, barco: 90, avion: 330, globo: 60};

export const Prop: React.FC<{p: TipoProp; t: number; color?: string; texto?: string; anima?: boolean; cerca?: boolean}> = ({p, t, color, texto, anima = true, cerca}) => {
  const a = anima ? t : 0;
  switch (p) {
    case 'coche': {
      const c = color ?? '#E8393A';
      const panel = <path d="M -300 -60 L -300 -170 Q -290 -200 -240 -205 L 250 -205 Q 300 -200 305 -160 L 305 -60 Z" fill={c} stroke={TINTA} strokeWidth={L} />;
      if (cerca) return <g>{panel}<Rueda x={-190} y={-55} r={62} giro={a * 12} /><Rueda x={200} y={-55} r={62} giro={a * 12} />
        <rect x={250} y={-180} width={44} height={30} rx={8} fill="#FFF3B0" stroke={TINTA} strokeWidth={5} /></g>;
      return (
        <g>
          <path d="M -200 -200 Q -170 -340 -60 -345 L 120 -345 Q 200 -340 230 -200 Z" fill={c} stroke={TINTA} strokeWidth={L} />
          <path d="M -165 -210 Q -145 -315 -60 -318 L 30 -318 L 30 -210 Z" fill="#BDE6F5" stroke={TINTA} strokeWidth={6} />
          <path d="M 55 -210 L 55 -318 L 115 -318 Q 175 -312 198 -210 Z" fill="#BDE6F5" stroke={TINTA} strokeWidth={6} />
          {panel}
          <Rueda x={-190} y={-55} r={62} giro={a * 12} /><Rueda x={200} y={-55} r={62} giro={a * 12} />
        </g>);
    }
    case 'bici': {
      const c = color ?? '#2EC4F1';
      return (
        <g>
          <Rueda x={-160} y={-90} r={90} giro={a * 10} /><Rueda x={160} y={-90} r={90} giro={a * 10} />
          <path d="M -160 -90 L -40 -90 L 40 -230 L -70 -230 Z M -40 -90 L -90 -250 M 40 -230 L 160 -90 M 40 -230 L 60 -290" stroke={TINTA} strokeWidth={22} fill="none" strokeLinejoin="round" />
          <path d="M -160 -90 L -40 -90 L 40 -230 L -70 -230 Z M -40 -90 L -90 -250 M 40 -230 L 160 -90 M 40 -230 L 60 -290" stroke={c} strokeWidth={10} fill="none" strokeLinejoin="round" />
          <rect x={-140} y={-268} width={100} height={26} rx={13} fill="#2B2B33" stroke={TINTA} strokeWidth={5} />
          <path d="M 30 -296 L 100 -300" stroke={TINTA} strokeWidth={14} strokeLinecap="round" />
        </g>);
    }
    case 'barco': {
      const c = color ?? '#C9752E', bob = 8 * Math.sin(a * 0.12);
      const casco = <path d={`M -340 ${-150 + bob} L 340 ${-150 + bob} L 260 ${20 + bob} L -260 ${20 + bob} Z`} fill={c} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />;
      if (cerca) return <g transform={`rotate(${2 * Math.sin(a * 0.1)})`}>{casco}<path d={`M -320 ${-120 + bob} L 320 ${-120 + bob}`} stroke="#fff" strokeWidth={10} /></g>;
      return (
        <g transform={`rotate(${2 * Math.sin(a * 0.1)})`}>
          <path d={`M 20 ${-150 + bob} L 20 ${-620 + bob}`} stroke={TINTA} strokeWidth={18} />
          <path d={`M 34 ${-600 + bob} Q ${240 + 20 * Math.sin(a * 0.2)} ${-420 + bob} 34 ${-180 + bob} Z`} fill="#F4F4F4" stroke={TINTA} strokeWidth={L} />
          <path d={`M 20 ${-620 + bob} l 80 18 l -80 18 Z`} fill="#E8393A" stroke={TINTA} strokeWidth={5} />
          {casco}
        </g>);
    }
    case 'avion': {
      const c = color ?? '#F4F4F4';
      const fus = <path d="M -360 -300 Q -360 -390 -200 -390 L 260 -380 Q 380 -360 380 -300 Q 380 -240 260 -225 L -200 -215 Q -360 -215 -360 -300 Z" fill={c} stroke={TINTA} strokeWidth={L} />;
      if (cerca) return <g><path d="M -360 -300 Q -360 -215 -200 -215 L 260 -225 Q 380 -240 380 -300 Z" fill={c} stroke={TINTA} strokeWidth={L} />
        <path d="M -60 -260 L 140 -260 L 60 -120 L -20 -120 Z" fill="#D9442B" stroke={TINTA} strokeWidth={L} /></g>;
      return (
        <g>
          <path d="M -300 -320 L -380 -470 L -300 -470 L -220 -330 Z" fill="#D9442B" stroke={TINTA} strokeWidth={L} />
          {fus}
          {[-120, 20, 160].map((x) => <circle key={x} cx={x} cy={-330} r={24} fill="#BDE6F5" stroke={TINTA} strokeWidth={5} />)}
          <path d="M -60 -260 L 140 -260 L 60 -120 L -20 -120 Z" fill="#D9442B" stroke={TINTA} strokeWidth={L} />
          <ellipse cx={392} cy={-300} rx={14} ry={110 * Math.abs(Math.cos(a * 0.9))} fill="#8C8790" opacity={0.8} />
          <circle cx={386} cy={-300} r={16} fill="#2B2B33" />
        </g>);
    }
    case 'cohete': {
      const c = color ?? '#F4F4F4';
      return (
        <g>
          {anima && <g>
            <path d={`M -60 -40 Q 0 ${120 + 40 * Math.sin(a * 0.9)} 60 -40 Z`} fill="#FF5A1F" stroke={TINTA} strokeWidth={6} />
            <path d={`M -32 -40 Q 0 ${60 + 25 * Math.sin(a * 1.3)} 32 -40 Z`} fill="#FFF3B0" />
          </g>}
          <path d="M -110 -60 L -170 30 L -170 -120 Z M 110 -60 L 170 30 L 170 -120 Z" fill="#D9442B" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
          <path d="M -110 -40 L -110 -460 Q -110 -620 0 -700 Q 110 -620 110 -460 L 110 -40 Z" fill={c} stroke={TINTA} strokeWidth={L} />
          <path d="M -80 -590 Q 0 -560 80 -590 Q 50 -660 0 -700 Q -50 -660 -80 -590 Z" fill="#D9442B" stroke={TINTA} strokeWidth={6} />
          <circle cx={0} cy={-400} r={56} fill="#BDE6F5" stroke={TINTA} strokeWidth={L} /><circle cx={0} cy={-400} r={38} fill="none" stroke="#9AA6B8" strokeWidth={6} />
          <rect x={-60} y={-60} width={120} height={22} fill="#9AA6B8" stroke={TINTA} strokeWidth={5} />
        </g>);
    }
    case 'globo': {
      const c = color ?? '#FF4D6D', bob = 10 * Math.sin(a * 0.08);
      const cesta = <g><rect x={-95} y={-110 + bob} width={190} height={110} rx={10} fill="#C9A56A" stroke={TINTA} strokeWidth={L} />
        {[-50, 0, 50].map((x) => <path key={x} d={`M ${x} ${-110 + bob} L ${x} ${bob}`} stroke="#9C7A42" strokeWidth={5} />)}</g>;
      if (cerca) return cesta;
      return (
        <g>
          <path d={`M -95 ${-110 + bob} L -150 ${-470 + bob} M 95 ${-110 + bob} L 150 ${-470 + bob}`} stroke={TINTA} strokeWidth={6} />
          <path d={`M -120 ${-450 + bob} Q -320 ${-700 + bob} -200 ${-900 + bob} Q 0 ${-1080 + bob} 200 ${-900 + bob} Q 320 ${-700 + bob} 120 ${-450 + bob} Z`} fill={c} stroke={TINTA} strokeWidth={L} />
          <path d={`M -40 ${-450 + bob} Q -140 ${-700 + bob} -60 ${-1000 + bob} M 40 ${-450 + bob} Q 140 ${-700 + bob} 60 ${-1000 + bob}`} stroke={TINTA} strokeWidth={5} fill="none" />
          <path d={`M -40 ${-450 + bob} Q -140 ${-700 + bob} -60 ${-1000 + bob} L 60 ${-1000 + bob} Q 140 ${-700 + bob} 40 ${-450 + bob} Z`} fill="#FFD23F" opacity={0.9} />
          {cesta}
        </g>);
    }
    case 'martillo': return (
      <g transform="rotate(-20)">
        <rect x={-14} y={-300} width={28} height={300} rx={10} fill="#A86B32" stroke={TINTA} strokeWidth={L} />
        <rect x={-90} y={-360} width={180} height={80} rx={12} fill={color ?? '#9AA6B8'} stroke={TINTA} strokeWidth={L} />
      </g>);
    case 'llave': return (
      <g transform="rotate(-30)">
        <rect x={-18} y={-300} width={36} height={300} rx={14} fill={color ?? '#C9CED6'} stroke={TINTA} strokeWidth={L} />
        <path d="M -70 -300 Q -70 -400 0 -400 Q 70 -400 70 -300 L 30 -300 L 30 -350 L -30 -350 L -30 -300 Z" fill={color ?? '#C9CED6'} stroke={TINTA} strokeWidth={L} />
      </g>);
    case 'pala': return (
      <g transform="rotate(15)">
        <rect x={-12} y={-420} width={24} height={300} rx={10} fill="#A86B32" stroke={TINTA} strokeWidth={L} />
        <rect x={-50} y={-450} width={100} height={36} rx={14} fill="#2B2B33" stroke={TINTA} strokeWidth={6} />
        <path d="M -80 -130 L 80 -130 L 70 -20 Q 0 30 -70 -20 Z" fill={color ?? '#9AA6B8'} stroke={TINTA} strokeWidth={L} />
      </g>);
    case 'escalera': return (
      <g>
        <path d="M -90 0 L -70 -900 M 90 0 L 70 -900" stroke={TINTA} strokeWidth={34} strokeLinecap="round" />
        <path d="M -90 0 L -70 -900 M 90 0 L 70 -900" stroke={color ?? '#C9752E'} strokeWidth={20} strokeLinecap="round" />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${-86 + i * 2} ${-80 - i * 110} L ${86 - i * 2} ${-80 - i * 110}`} stroke={TINTA} strokeWidth={16} />)}
      </g>);
    case 'pizza': return <g transform="translate(0 -90) scale(2)"><Comida objeto="pizza" /></g>;
    case 'manzana': return <g transform="translate(0 -70) scale(1.8)"><Comida objeto="manzana" /></g>;
    case 'tarta': return (
      <g>
        <rect x={-170} y={-150} width={340} height={150} rx={20} fill="#F6D6A0" stroke={TINTA} strokeWidth={L} />
        <path d="M -170 -110 Q -130 -70 -90 -110 Q -50 -70 -10 -110 Q 30 -70 70 -110 Q 110 -70 170 -110 L 170 -150 L -170 -150 Z" fill={color ?? '#FF9EC4'} stroke={TINTA} strokeWidth={6} />
        {[-80, 0, 80].map((x, i) => <g key={x}><rect x={x - 10} y={-230} width={20} height={80} fill={['#2EC4F1', '#FFD23F', '#5BBE4A'][i]} stroke={TINTA} strokeWidth={5} />
          <path d={`M ${x} ${-232} q ${-14} ${-20} 0 ${-44 - 6 * Math.sin(a * 0.8 + i)} q 14 24 0 44 Z`} fill="#FFB020" stroke={TINTA} strokeWidth={4} /></g>)}
      </g>);
    case 'perro': case 'gato': {
      const c = color ?? (p === 'perro' ? '#C9894A' : '#9AA0A8'), cola = 25 * Math.sin(a * (p === 'perro' ? 0.8 : 0.2));
      return (
        <g>
          <path d={`M 120 -150 Q 200 ${-220 - cola} ${170 + cola} -300`} stroke={TINTA} strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d={`M 120 -150 Q 200 ${-220 - cola} ${170 + cola} -300`} stroke={c} strokeWidth={20} fill="none" strokeLinecap="round" />
          {[-90, -40, 50, 100].map((x) => <rect key={x} x={x - 14} y={-110} width={28} height={110} rx={12} fill={c} stroke={TINTA} strokeWidth={6} />)}
          <ellipse cx={0} cy={-150} rx={150} ry={75} fill={c} stroke={TINTA} strokeWidth={L} />
          <circle cx={-150} cy={-250} r={80} fill={c} stroke={TINTA} strokeWidth={L} />
          {p === 'perro' ? <ellipse cx={-110} cy={-250} rx={30} ry={60} fill="#7A4E26" stroke={TINTA} strokeWidth={6} transform="rotate(20 -110 -250)" />
            : <path d="M -210 -300 L -200 -360 L -160 -320 Z M -120 -320 L -90 -365 L -80 -300 Z" fill={c} stroke={TINTA} strokeWidth={6} />}
          <circle cx={-175} cy={-265} r={12} fill={TINTA} /><ellipse cx={-226} cy={-235} rx={16} ry={12} fill={TINTA} />
          {p === 'gato' && <path d="M -240 -230 l -50 -10 M -240 -222 l -50 6" stroke={TINTA} strokeWidth={4} />}
        </g>);
    }
    case 'pajaro': {
      const ala = 40 * Math.sin(a * 0.9);
      return (
        <g transform="translate(0 -120)">
          <ellipse cx={0} cy={0} rx={70} ry={52} fill={color ?? '#2EC4F1'} stroke={TINTA} strokeWidth={L} />
          <path d={`M -10 -10 Q 30 ${-70 - ala} 70 ${-40 - ala} Q 40 -10 -10 -10 Z`} fill={color ?? '#2EC4F1'} stroke={TINTA} strokeWidth={6} />
          <circle cx={-48} cy={-14} r={9} fill={TINTA} />
          <path d="M -70 -6 L -105 4 L -70 14 Z" fill="#FFB020" stroke={TINTA} strokeWidth={5} />
          <path d="M 64 4 L 110 -10 L 110 22 Z" fill={color ?? '#2EC4F1'} stroke={TINTA} strokeWidth={5} />
        </g>);
    }
    case 'vaca': return (
      <g>
        {[-120, -60, 70, 130].map((x) => <rect key={x} x={x - 18} y={-140} width={36} height={140} rx={12} fill="#F4F4F4" stroke={TINTA} strokeWidth={6} />)}
        <ellipse cx={0} cy={-200} rx={200} ry={100} fill="#F4F4F4" stroke={TINTA} strokeWidth={L} />
        <path d="M -60 -260 Q -20 -220 -70 -170 Q -120 -200 -60 -260 Z M 60 -230 Q 120 -250 110 -180 Q 60 -160 60 -230 Z" fill={TINTA} />
        <ellipse cx={-210} cy={-260} rx={80} ry={90} fill="#F4F4F4" stroke={TINTA} strokeWidth={L} />
        <ellipse cx={-230} cy={-200} rx={60} ry={38} fill="#FFB3C7" stroke={TINTA} strokeWidth={6} />
        <path d="M -260 -340 l -20 -40 M -170 -340 l 20 -40" stroke="#E9DCC0" strokeWidth={16} strokeLinecap="round" />
        <circle cx={-235} cy={-280} r={11} fill={TINTA} />
        <path d={`M 195 -210 Q 240 ${-150 + 20 * Math.sin(a * 0.3)} 220 -100`} stroke={TINTA} strokeWidth={8} fill="none" />
      </g>);
    case 'pez': {
      const c = color ?? '#FF8A1F', col = 20 * Math.sin(a * 0.6);
      return (
        <g transform="translate(0 -80)">
          <path d={`M 80 0 L 150 ${-50 + col} L 150 ${50 + col} Z`} fill={c} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
          <ellipse cx={0} cy={0} rx={110} ry={62} fill={c} stroke={TINTA} strokeWidth={L} />
          <circle cx={-60} cy={-12} r={14} fill="#fff" stroke={TINTA} strokeWidth={4} /><circle cx={-62} cy={-12} r={7} fill={TINTA} />
          <path d="M -20 -50 Q 20 -90 50 -50" fill={c} stroke={TINTA} strokeWidth={6} />
        </g>);
    }
    case 'casa': {
      const c = color ?? '#F2D4A0';
      return (
        <g>
          <rect x={-220} y={-300} width={440} height={300} fill={c} stroke={TINTA} strokeWidth={L} />
          <path d="M -260 -290 L 0 -480 L 260 -290 Z" fill="#D9442B" stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />
          <rect x={130} y={-470} width={50} height={110} fill="#B8523A" stroke={TINTA} strokeWidth={6} />
          <rect x={-50} y={-160} width={100} height={160} rx={8} fill="#8A5A2B" stroke={TINTA} strokeWidth={6} />
          {[-150, 150].map((x) => <g key={x}><rect x={x - 50} y={-230} width={100} height={90} fill="#BDE6F5" stroke={TINTA} strokeWidth={6} />
            <path d={`M ${x} -230 L ${x} -140 M ${x - 50} -185 L ${x + 50} -185`} stroke={TINTA} strokeWidth={5} /></g>)}
        </g>);
    }
    case 'bloque': {
      const pisos = 8;
      return (
        <g>
          <rect x={-170} y={-pisos * 110 - 30} width={340} height={pisos * 110 + 30} fill={color ?? '#9AA6C8'} stroke={TINTA} strokeWidth={L} />
          {Array.from({length: pisos}, (_, i) => [-110, 0, 110].map((x) => (
            <rect key={`${i}${x}`} x={x - 34} y={-i * 110 - 120} width={68} height={70} fill={rnd(i * 3 + x) > 0.6 ? '#FFE58A' : '#5A6A8A'} stroke={TINTA} strokeWidth={4} />)))}
        </g>);
    }
    case 'arbol': return (
      <g transform={`rotate(${anima ? 1.5 * Math.sin(a * 0.05) : 0})`}>
        <path d="M -40 0 L -26 -300 L 26 -300 L 40 0 Z" fill="#8A5A2B" stroke={TINTA} strokeWidth={L} />
        {[[-120, -380, 130], [110, -390, 130], [0, -500, 160], [-40, -330, 110], [70, -320, 100]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={color ?? '#4FAE4A'} stroke={TINTA} strokeWidth={L} />))}
        {[[-120, -380, 120], [110, -390, 120], [0, -500, 150], [-40, -330, 100], [70, -320, 90]].map(([x, y, r], i) => (
          <circle key={`i${i}`} cx={x} cy={y} r={r} fill={color ?? '#4FAE4A'} />))}
      </g>);
    case 'pino': return (
      <g>
        <rect x={-26} y={-120} width={52} height={120} fill="#8A5A2B" stroke={TINTA} strokeWidth={L} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${-200 + k * 40} ${-100 - k * 170} L 0 ${-360 - k * 170} L ${200 - k * 40} ${-100 - k * 170} Z`} fill={color ?? '#2F8A4A'} stroke={TINTA} strokeWidth={L} strokeLinejoin="round" />)}
      </g>);
    case 'roca': return <path d="M -200 0 Q -230 -120 -120 -180 Q -20 -240 90 -190 Q 210 -130 200 0 Z" fill={color ?? '#9A93A0'} stroke={TINTA} strokeWidth={L} />;
    case 'arbusto': return (
      <g>{[[-100, -80, 90], [0, -120, 110], [100, -80, 90]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={color ?? '#5BBE4A'} stroke={TINTA} strokeWidth={L} />)}
        {[[-100, -80, 82], [0, -120, 102], [100, -80, 82]].map(([x, y, r], i) => <circle key={`i${i}`} cx={x} cy={y} r={r} fill={color ?? '#5BBE4A'} />)}
        <rect x={-190} y={-10} width={380} height={12} fill={color ?? '#5BBE4A'} /></g>);
    case 'mesa': return (
      <g>
        <rect x={-260} y={-230} width={520} height={40} rx={8} fill={color ?? '#C9894A'} stroke={TINTA} strokeWidth={L} />
        {[-220, 200].map((x) => <rect key={x} x={x} y={-190} width={24} height={190} fill={color ?? '#A86B32'} stroke={TINTA} strokeWidth={6} />)}
      </g>);
    case 'silla': return (
      <g>
        <rect x={-90} y={-430} width={24} height={430} fill={color ?? '#A86B32'} stroke={TINTA} strokeWidth={6} />
        <rect x={66} y={-200} width={24} height={200} fill={color ?? '#A86B32'} stroke={TINTA} strokeWidth={6} />
        <rect x={-100} y={-220} width={200} height={34} rx={8} fill={color ?? '#C9894A'} stroke={TINTA} strokeWidth={L} />
        <rect x={-96} y={-430} width={36} height={200} rx={8} fill={color ?? '#C9894A'} stroke={TINTA} strokeWidth={6} />
      </g>);
    case 'sofa': return (
      <g>
        <rect x={-300} y={-330} width={600} height={180} rx={50} fill={color ?? '#6C7FD8'} stroke={TINTA} strokeWidth={L} />
        <rect x={-300} y={-200} width={600} height={150} rx={30} fill={color ?? '#6C7FD8'} stroke={TINTA} strokeWidth={L} />
        {[-340, 260].map((x) => <rect key={x} x={x} y={-260} width={80} height={220} rx={36} fill={color ?? '#6C7FD8'} stroke={TINTA} strokeWidth={L} />)}
        <path d="M 0 -195 L 0 -60" stroke={TINTA} strokeWidth={5} />
        {[-260, 240].map((x) => <rect key={x} x={x} y={-50} width={20} height={50} fill={TINTA} />)}
      </g>);
    case 'cama': return (
      <g>
        <rect x={-340} y={-200} width={680} height={140} rx={16} fill={color ?? '#E9EEF5'} stroke={TINTA} strokeWidth={L} />
        <rect x={-360} y={-380} width={40} height={380} rx={10} fill="#A86B32" stroke={TINTA} strokeWidth={6} />
        <rect x={320} y={-260} width={40} height={260} rx={10} fill="#A86B32" stroke={TINTA} strokeWidth={6} />
        <rect x={-300} y={-260} width={170} height={70} rx={30} fill="#fff" stroke={TINTA} strokeWidth={6} />
        <path d="M -120 -200 L 320 -200 L 320 -120 L -120 -120 Z" fill="#FF9EC4" stroke={TINTA} strokeWidth={6} />
      </g>);
    case 'estanteria': return (
      <g>
        <rect x={-200} y={-700} width={400} height={700} fill={color ?? '#A86B32'} stroke={TINTA} strokeWidth={L} />
        {[0, 1, 2, 3].map((k) => <g key={k}>
          <rect x={-180} y={-680 + k * 170} width={360} height={150} fill="#7A4E26" />
          {Array.from({length: 6}, (_, j) => <rect key={j} x={-170 + j * 56} y={-650 + k * 170 + 10 * rnd(j + k)} width={44} height={120 - 10 * rnd(j + k)}
            fill={['#E8393A', '#2EC4F1', '#FFD23F', '#5BBE4A', '#B06CF0', '#FF8A1F'][(j + k) % 6]} stroke={TINTA} strokeWidth={4} />)}
        </g>)}
      </g>);
    case 'cartel': return (
      <g>
        <rect x={-14} y={-420} width={28} height={420} fill="#8A5A2B" stroke={TINTA} strokeWidth={6} />
        <rect x={-210} y={-560} width={420} height={170} rx={14} fill={color ?? '#F5E6C0'} stroke={TINTA} strokeWidth={L} />
        <text x={0} y={-455} fontSize={texto && texto.length > 10 ? 44 : 64} fontWeight={900} fontFamily={FUENTE} fill={TINTA} textAnchor="middle">{texto ?? '¡AQUÍ!'}</text>
      </g>);
    case 'farol': return (
      <g>
        {anima && <circle cx={60} cy={-690} r={140} fill="#FFF3B0" opacity={0.35} />}
        <rect x={-14} y={-700} width={28} height={700} fill={color ?? '#3B3F4A'} stroke={TINTA} strokeWidth={6} />
        <path d="M 0 -700 Q 0 -740 60 -740 L 60 -720" stroke={color ?? '#3B3F4A'} strokeWidth={22} fill="none" />
        <path d="M 20 -720 L 100 -720 L 80 -660 L 40 -660 Z" fill="#FFE58A" stroke={TINTA} strokeWidth={6} />
      </g>);
    case 'movil': return (
      <g transform="translate(0 -170)">
        <rect x={-80} y={-150} width={160} height={300} rx={24} fill="#2B2B33" stroke={TINTA} strokeWidth={L} />
        <rect x={-64} y={-125} width={128} height={240} rx={10} fill={color ?? '#6FC3E8'} />
        {[-80, -30, 20].map((y) => <rect key={y} x={-48} y={y} width={96} height={30} rx={8} fill="#fff" opacity={0.7} />)}
      </g>);
    case 'portatil': return (
      <g>
        <path d="M -230 -40 L 230 -40 L 270 0 L -270 0 Z" fill="#9AA6B8" stroke={TINTA} strokeWidth={L} />
        <rect x={-200} y={-320} width={400} height={280} rx={14} fill="#3B3F4A" stroke={TINTA} strokeWidth={L} />
        <rect x={-180} y={-300} width={360} height={230} rx={6} fill={color ?? '#2EC4F1'} />
        {[0, 1, 2].map((k) => <rect key={k} x={-150} y={-270 + k * 60} width={200 + 60 * Math.sin(a * 0.1 + k)} height={26} rx={8} fill="#fff" opacity={0.7} />)}
      </g>);
    case 'reloj_pared': return (
      <g transform="translate(0 -170)">
        <circle r={150} fill="#fff" stroke={TINTA} strokeWidth={14} />
        {Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -130 L 0 -110" stroke={TINTA} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
        <path d="M 0 0 L 0 -70" stroke={TINTA} strokeWidth={14} strokeLinecap="round" transform={`rotate(${a * 1})`} />
        <path d="M 0 0 L 0 -110" stroke="#E8393A" strokeWidth={8} strokeLinecap="round" transform={`rotate(${a * 12})`} />
        <circle r={12} fill={TINTA} />
      </g>);
    case 'paraguas': return (
      <g transform="translate(0 -40)">
        <path d="M 0 -420 L 0 -40 Q 0 0 40 0" stroke={TINTA} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M -260 -380 Q 0 -620 260 -380 Q 200 -420 130 -380 Q 65 -420 0 -380 Q -65 -420 -130 -380 Q -200 -420 -260 -380 Z" fill={color ?? '#B06CF0'} stroke={TINTA} strokeWidth={L} />
      </g>);
    case 'maleta': return (
      <g>
        <rect x={-180} y={-260} width={360} height={260} rx={24} fill={color ?? '#C9752E'} stroke={TINTA} strokeWidth={L} />
        <path d="M -60 -260 L -60 -310 L 60 -310 L 60 -260" stroke={TINTA} strokeWidth={16} fill="none" />
        {[-100, 100].map((x) => <rect key={x} x={x - 12} y={-260} width={24} height={260} fill="#8A4E1E" />)}
        <rect x={-40} y={-200} width={80} height={60} rx={6} fill="#FFD23F" stroke={TINTA} strokeWidth={5} />
      </g>);
    case 'libro': return (
      <g transform="translate(0 -110)">
        <path d="M 0 -80 Q -120 -120 -230 -80 L -230 100 Q -120 60 0 100 Q 120 60 230 100 L 230 -80 Q 120 -120 0 -80 Z" fill="#fff" stroke={TINTA} strokeWidth={L} />
        <path d="M 0 -80 L 0 100" stroke={TINTA} strokeWidth={6} />
        {[-40, 0, 40].map((y) => <g key={y}><path d={`M -200 ${y - 20} Q -110 ${y - 45} -30 ${y - 20}`} stroke="#9AA6B8" strokeWidth={6} fill="none" />
          <path d={`M 30 ${y - 20} Q 110 ${y - 45} 200 ${y - 20}`} stroke="#9AA6B8" strokeWidth={6} fill="none" /></g>)}
        <path d="M -230 100 Q -120 70 0 110 Q 120 70 230 100 L 230 120 Q 120 90 0 130 Q -120 90 -230 120 Z" fill={color ?? '#E8393A'} stroke={TINTA} strokeWidth={6} />
      </g>);
    case 'bombilla': return (
      <g transform="translate(0 -60)">
        {anima && <circle cy={-150} r={190} fill="#FFF3A0" opacity={0.4 + 0.1 * Math.sin(a * 0.5)} />}
        <path d="M -80 -60 C -160 -130 -140 -300 0 -310 C 140 -300 160 -130 80 -60 Z" fill={anima ? '#FFE14D' : '#EDEDED'} stroke={TINTA} strokeWidth={L} />
        <rect x={-62} y={-66} width={124} height={70} rx={12} fill="#9AA6B8" stroke={TINTA} strokeWidth={7} />
        <path d="M -30 -80 L -15 -180 L 15 -140 L 30 -200" stroke={TINTA} strokeWidth={8} fill="none" />
      </g>);
    case 'tele': return (
      <g>
        <path d="M -60 -40 L -110 0 M 60 -40 L 110 0" stroke={TINTA} strokeWidth={14} />
        <rect x={-260} y={-380} width={520} height={340} rx={30} fill="#3B3F4A" stroke={TINTA} strokeWidth={L} />
        <rect x={-230} y={-350} width={460} height={280} rx={16} fill={color ?? '#2EC4F1'} />
        {anima && Array.from({length: 7}, (_, i) => <rect key={i} x={-230} y={-350 + i * 40} width={460} height={20} fill="#fff" opacity={0.05 + 0.05 * Math.sin(a + i)} />)}
        <path d="M -60 -380 L -130 -470 M 60 -380 L 130 -470" stroke={TINTA} strokeWidth={8} />
      </g>);
    case 'caja': return <g transform="translate(0 -30) scale(1.1)"><Carga objeto="caja" /></g>;
    case 'cofre': return <g transform="translate(0 -30) scale(1.2)"><Carga objeto="cofre" /></g>;
    default: return null;
  }
};

// posición de un objeto con movimientos lineales en f (fotograma)
export const posProp = (e: {x: number; y?: number; movimientos?: {t: Marca; x: number; y?: number; dur?: number}[]}, f: number, R: (m: string) => number, suelo: number) => {
  let x = e.x, y = e.y ?? suelo, mov = false;
  for (const m of e.movimientos ?? []) {
    const t0 = R(m.t);
    if (f < t0) break;
    const d = m.dur ?? 40, u = Math.min(1, (f - t0) / d), ee = u * u * (3 - 2 * u);
    const x0 = x, y0 = y;
    x = x0 + (m.x - x0) * ee; y = y0 + ((m.y ?? y0) - y0) * ee;
    mov = u < 1;
  }
  return {x, y, mov};
};

// ============================ TRANSICIONES ============================
export const Transicion: React.FC<{clase: ClaseTransicion; t: number; dur: number; color?: string; x?: number; y?: number}> = ({clase, t, dur, color, x = 540, y = 960}) => {
  const u = t / dur; // 0 → 1; cubre del todo en 0.5
  const k = u < 0.5 ? u * 2 : (1 - u) * 2; // 0 → 1 → 0
  const ease = (v: number) => v * v * (3 - 2 * v);
  switch (clase) {
    case 'barrido': {
      const p = ease(Math.min(1, Math.max(0, u)));
      const xx = -1400 + p * 3000;
      return (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <path d={`M ${xx - 300} -100 L ${xx + 1100} -100 L ${xx + 700} 2020 L ${xx - 700} 2020 Z`} fill={color ?? '#FFD23F'} stroke={TINTA} strokeWidth={14} />
          <path d={`M ${xx - 620} -100 L ${xx - 380} -100 L ${xx - 780} 2020 L ${xx - 1020} 2020 Z`} fill="#FF4D6D" stroke={TINTA} strokeWidth={14} />
        </svg>);
    }
    case 'iris': {
      const r = u < 0.5 ? 1300 * (1 - ease(u * 2)) : 1300 * ease((u - 0.5) * 2);
      return (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <defs><mask id="iris"><rect width={1080} height={1920} fill="#fff" /><circle cx={x} cy={y} r={Math.max(0, r)} fill="#000" /></mask></defs>
          <rect width={1080} height={1920} fill={color ?? TINTA} mask="url(#iris)" />
          {r > 0 && <circle cx={x} cy={y} r={r} fill="none" stroke="#FFD23F" strokeWidth={14} />}
        </svg>);
    }
    case 'zoom': return (
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <rect width={1080} height={1920} fill="#fff" opacity={k * 0.85} />
        {Array.from({length: 26}, (_, i) => {
          const ang = (i / 26) * Math.PI * 2, r0 = 900 * (1 - k) + 120;
          return <path key={i} d={`M ${x + Math.cos(ang) * r0} ${y + Math.sin(ang) * r0} L ${x + Math.cos(ang) * 1500} ${y + Math.sin(ang) * 1500}`} stroke={TINTA} strokeWidth={10 + 14 * rnd(i)} opacity={k} />;
        })}
      </svg>);
    case 'papel': {
      const yy = u < 0.5 ? -1950 + ease(u * 2) * 1950 : -ease((u - 0.5) * 2) * 2100;
      const borde = Array.from({length: 28}, (_, i) => `${(i / 27) * 1080} ${1920 + (i % 2 ? 30 : -10) + 25 * rnd(i)}`).join(' L ');
      return (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <g transform={`translate(0 ${yy})`}>
            <path d={`M 0 -200 L 1080 -200 L ${borde.split(' L ').reverse().join(' L ')} Z`} fill={color ?? '#F5E6C0'} stroke={TINTA} strokeWidth={10} />
            {Array.from({length: 12}, (_, i) => <path key={i} d={`M 60 ${i * 160 + 40} L 1020 ${i * 160 + 40}`} stroke="#E2CFA0" strokeWidth={6} />)}
          </g>
        </svg>);
    }
    case 'glitch': return (
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {k > 0.85 && <rect width={1080} height={1920} fill="#0B0F14" />}
        {Array.from({length: Math.round(30 * k)}, (_, i) => {
          const s = Math.floor(t / 2) * 31 + i;
          return <rect key={i} x={(rnd(s) - 0.3) * 1080} y={rnd(s + 1) * 1920} width={200 + rnd(s + 2) * 900} height={10 + rnd(s + 3) * 90}
            fill={['#FF2D55', '#2DE1FC', '#7CF5C8', '#F4FFF8', '#0B0F14'][i % 5]} opacity={0.9} />;
        })}
        {k > 0.6 && <text x={540} y={980} fontSize={110} fontFamily="monospace" fontWeight={900} fill="#7CF5C8" textAnchor="middle">{'>>> CARGANDO'}</text>}
      </svg>);
    default: return null;
  }
};

// ============================ INFOGRAFÍAS ============================
const Tarjeta: React.FC<{y: number; w: number; h: number; s: number; children: React.ReactNode; rot?: number; fondo?: string}> = ({y, w, h, s, children, rot = 0, fondo = '#FFFDF5'}) => (
  <g transform={`translate(540 ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={34} fill={TINTA} opacity={0.35} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={fondo} stroke={TINTA} strokeWidth={10} />
    {children}
  </g>);

export const Dato: React.FC<{valor: string; etiqueta?: string; y: number; t: number; color?: string; rot?: number}> = ({valor, etiqueta, y, t, color = '#FF4D6D', rot = -3}) => (
  <Tarjeta y={y} w={860} h={etiqueta ? 420 : 300} s={pop(t)} rot={rot}>
    <Texto t={valor} x={0} y={etiqueta ? 40 : 60} size={Math.min(230, 1500 / Math.max(3, valor.length))} color={color} />
    {etiqueta && <text x={0} y={150} fontSize={56} fontWeight={900} fontFamily={FUENTE} fill={TINTA} textAnchor="middle">{etiqueta}</text>}
  </Tarjeta>);

export const LineaTiempo: React.FC<{hitos: {f: number; anio: string; texto?: string}[]; y: number; f: number; en: number}> = ({hitos, y, f, en}) => {
  const n = hitos.length, x0 = 110, x1 = 970;
  const visto = hitos.filter((h) => f >= h.f).length;
  const prog = n > 1 ? interpolate(f, hitos.map((h) => h.f), hitos.map((_, i) => i / (n - 1)), cl) : 1;
  return (
    <g opacity={interpolate(f - en, [0, 6], [0, 1], cl)}>
      <rect x={60} y={y - 150} width={960} height={330} rx={30} fill="#FFFDF5" stroke={TINTA} strokeWidth={10} />
      <path d={`M ${x0} ${y} L ${x1} ${y}`} stroke="#D8D2C2" strokeWidth={18} strokeLinecap="round" />
      <path d={`M ${x0} ${y} L ${x0 + (x1 - x0) * prog} ${y}`} stroke="#FF4D6D" strokeWidth={18} strokeLinecap="round" />
      {hitos.map((h, i) => {
        const x = n > 1 ? x0 + ((x1 - x0) * i) / (n - 1) : 540, on = i < visto, s = on ? pop(f - h.f) : 0.6;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={30 * s} fill={on ? '#FFD23F' : '#fff'} stroke={TINTA} strokeWidth={8} />
            {on && <Texto t={h.anio} x={x} y={y - 60} size={58 * Math.min(1, s)} color="#FF4D6D" />}
            {on && h.texto && <text x={x} y={y + 90} fontSize={34} fontWeight={800} fontFamily="sans-serif" fill={TINTA} textAnchor="middle">{h.texto}</text>}
          </g>);
      })}
    </g>);
};

export const MapaPin: React.FC<{lugar: string; sub?: string; px: number; py: number; y: number; t: number}> = ({lugar, sub, px, py, y, t}) => {
  const W = 900, H = 640, x0 = -W / 2, y0 = -H / 2;
  const caida = interpolate(t, [6, 16], [-400, 0], {...cl, easing: (v) => v * v});
  const rebote = t > 16 ? 0.25 * Math.exp(-(t - 16) / 4) * Math.cos((t - 16) * 0.8) : 0;
  const islas = [[0.22, 0.32, 0.17, 0.14], [0.5, 0.55, 0.22, 0.2], [0.78, 0.3, 0.14, 0.12], [0.3, 0.75, 0.12, 0.09], [0.8, 0.72, 0.1, 0.08]];
  return (
    <Tarjeta y={y} w={W} h={H} s={pop(t)} fondo="#8FD3F0">
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M ${x0 + 30} ${y0 + 60 + i * 100} q 30 -14 60 0 t 60 0`} stroke="#B9E6F7" strokeWidth={6} fill="none" />)}
      {islas.map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={x0 + cx * W} cy={y0 + cy * H} rx={rx * W} ry={ry * H} fill="#9FD27A" stroke={TINTA} strokeWidth={7}
        transform={`rotate(${(rnd(i) - 0.5) * 40} ${x0 + cx * W} ${y0 + cy * H})`} />)}
      {t > 16 && [0, 1].map((k) => { const u = (((t - 16) + k * 15) % 30) / 30; return (
        <ellipse key={k} cx={x0 + px * W} cy={y0 + py * H} rx={20 + 90 * u} ry={8 + 36 * u} fill="none" stroke="#FF4D6D" strokeWidth={6} opacity={1 - u} />); })}
      <g transform={`translate(${x0 + px * W} ${y0 + py * H + caida}) scale(${1 + rebote} ${1 - rebote})`}>
        <path d="M 0 0 C -20 -40 -55 -60 -55 -100 A 55 55 0 1 1 55 -100 C 55 -60 20 -40 0 0 Z" fill="#FF4D6D" stroke={TINTA} strokeWidth={8} />
        <circle cx={0} cy={-102} r={20} fill="#fff" stroke={TINTA} strokeWidth={5} />
      </g>
      <g transform={`translate(0 ${H / 2 + 10})`}>
        <rect x={-Math.min(420, lugar.length * 26 + 60)} y={-40} width={Math.min(840, lugar.length * 52 + 120)} height={100} rx={20} fill="#FFD23F" stroke={TINTA} strokeWidth={8} />
        <text x={0} y={30} fontSize={56} fontWeight={900} fontFamily={FUENTE} fill={TINTA} textAnchor="middle">{lugar}</text>
        {sub && <text x={0} y={110} fontSize={38} fontWeight={800} fontFamily="sans-serif" fill="#fff" stroke={TINTA} strokeWidth={6} paintOrder="stroke" textAnchor="middle">{sub}</text>}
      </g>
    </Tarjeta>);
};

export const Flecha: React.FC<{x: number; y: number; ax: number; ay: number; t: number; texto?: string; color?: string}> = ({x, y, ax, ay, t, texto, color = '#FF4D6D'}) => {
  const u = interpolate(t, [0, 10], [0, 1], {...cl, easing: (v) => 1 - (1 - v) ** 2});
  const bx = x + (ax - x) * u, by = y + (ay - y) * u, ang = Math.atan2(ay - y, ax - x);
  const ondula = 8 * Math.sin(t * 0.4);
  const d = `M ${x} ${y} Q ${(x + bx) / 2 + ondula} ${(y + by) / 2 - 60} ${bx} ${by}`;
  return (
    <g>
      <path d={d} stroke={TINTA} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path transform={`translate(${bx} ${by}) rotate(${(ang * 180) / Math.PI})`} d="M 10 0 L -50 -40 L -36 0 L -50 40 Z" fill={color} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
      {texto && u > 0.6 && <Texto t={texto} x={x} y={y - 40} size={60} color="#fff" />}
    </g>);
};

const IconoComp: React.FC<{o: ObjetoComparativa; color?: string}> = ({o, color}) => {
  switch (o) {
    case 'autobus': return (
      <g><rect x={-110} y={-110} width={220} height={100} rx={16} fill={color ?? '#FFC21A'} stroke={TINTA} strokeWidth={7} />
        {[-80, -30, 20].map((x) => <rect key={x} x={x} y={-95} width={40} height={36} fill="#BDE6F5" stroke={TINTA} strokeWidth={4} />)}
        <rect x={70} y={-95} width={28} height={70} fill="#BDE6F5" stroke={TINTA} strokeWidth={4} />
        {[-60, 60].map((x) => <circle key={x} cx={x} cy={-10} r={22} fill="#2B2B33" stroke={TINTA} strokeWidth={5} />)}</g>);
    case 'persona': return (
      <g fill={color ?? '#7D7AA6'} stroke={TINTA} strokeWidth={6}><circle cx={0} cy={-150} r={30} /><path d="M -40 -110 L 40 -110 L 30 -40 L 18 0 L -18 0 L -30 -40 Z" /></g>);
    case 'coche': return (
      <g><path d="M -100 -20 L -100 -60 Q -90 -80 -60 -82 L -40 -120 L 50 -120 L 80 -82 Q 100 -78 104 -55 L 104 -20 Z" fill={color ?? '#E8393A'} stroke={TINTA} strokeWidth={6} />
        {[-55, 60].map((x) => <circle key={x} cx={x} cy={-18} r={20} fill="#2B2B33" stroke={TINTA} strokeWidth={5} />)}</g>);
    case 'campo': return (
      <g><rect x={-140} y={-100} width={280} height={180} fill={color ?? '#5BBE4A'} stroke={TINTA} strokeWidth={6} />
        <path d="M 0 -100 L 0 80 M -140 -40 L -100 -40 L -100 20 L -140 20 M 140 -40 L 100 -40 L 100 20 L 140 20" stroke="#fff" strokeWidth={5} fill="none" />
        <circle cx={0} cy={-10} r={28} fill="none" stroke="#fff" strokeWidth={5} /></g>);
    case 'piso': return (
      <g><rect x={-80} y={-150} width={160} height={150} fill={color ?? '#9AA6C8'} stroke={TINTA} strokeWidth={6} />
        {[-45, 15].map((x) => <rect key={x} x={x} y={-120} width={30} height={40} fill="#FFE58A" stroke={TINTA} strokeWidth={4} />)}
        <rect x={-20} y={-60} width={40} height={60} fill="#8A5A2B" stroke={TINTA} strokeWidth={4} /></g>);
    case 'elefante': return (
      <g fill={color ?? '#9AA0A8'} stroke={TINTA} strokeWidth={6}>
        {[-60, -20, 30, 70].map((x) => <rect key={x} x={x - 14} y={-70} width={28} height={70} rx={8} />)}
        <ellipse cx={10} cy={-100} rx={100} ry={60} /><circle cx={-90} cy={-120} r={46} /><ellipse cx={-70} cy={-120} rx={30} ry={40} fill="#B8BCC4" />
        <path d="M -128 -110 Q -150 -60 -130 -20" fill="none" strokeWidth={18} /><circle cx={-105} cy={-130} r={6} fill={TINTA} /></g>);
    case 'ballena': return (
      <g><path d="M -150 -60 Q -150 -150 -20 -150 Q 120 -150 140 -70 L 190 -120 L 190 -10 L 140 -50 Q 120 0 -20 0 Q -150 0 -150 -60 Z" fill={color ?? '#4A7CC2'} stroke={TINTA} strokeWidth={6} />
        <path d="M -150 -50 Q -40 -20 120 -55" stroke="#fff" strokeWidth={6} fill="none" /><circle cx={-100} cy={-90} r={8} fill={TINTA} />
        <path d="M -60 -150 q -10 -40 -30 -50 M -60 -150 q 10 -40 30 -50" stroke="#6FC3E8" strokeWidth={6} fill="none" /></g>);
    case 'torre': return (
      <g fill="none" stroke={TINTA} strokeWidth={7}>
        <path d="M -90 0 Q -40 -100 -16 -300 L 0 -360 L 16 -300 Q 40 -100 90 0" fill={color ?? '#A07A48'} />
        <path d="M -60 -60 L 60 -60 M -30 -180 L 30 -180 M -40 0 Q 0 -60 40 0" stroke="#FFFDF5" strokeWidth={10} /></g>);
    default: return null;
  }
};
const ALTO_ICONO: Record<ObjetoComparativa, number> = {autobus: 130, persona: 190, coche: 130, campo: 190, piso: 160, elefante: 180, ballena: 210, torre: 370};

export const Comparativa: React.FC<{objeto: ObjetoComparativa; n: number; etiqueta?: string; y: number; t: number; color?: string}> = ({objeto, n, etiqueta, y, t, color}) => {
  const fila = Math.min(n, 6), esc = Math.min(1.3, 880 / (fila * 250)), filas = Math.ceil(n / 6);
  const h = ALTO_ICONO[objeto] * esc * filas + 220;
  return (
    <Tarjeta y={y} w={960} h={h} s={pop(t)}>
      {Array.from({length: n}, (_, i) => {
        const fi = Math.floor(i / 6), ci = i % 6, enF = Math.min(6, n - fi * 6);
        const x = (ci - (enF - 1) / 2) * 250 * esc, yy = -h / 2 + 40 + (fi + 1) * ALTO_ICONO[objeto] * esc;
        const s = pop(t - 4 - i * 3, 6);
        return <g key={i} transform={`translate(${x} ${yy}) scale(${esc * s})`}><IconoComp o={objeto} color={color} /></g>;
      })}
      <text x={0} y={h / 2 - 50} fontSize={58} fontWeight={900} fontFamily={FUENTE} fill={TINTA} textAnchor="middle">{etiqueta ?? `= ${n} × ${objeto}`}</text>
    </Tarjeta>);
};

export const Cronometro: React.FC<{t: number; segundos?: number; etiqueta?: string; x: number; y: number; atras?: boolean}> = ({t, segundos, etiqueta, x, y, atras}) => {
  const seg = t / 30, tot = segundos ?? 60, v = atras ? Math.max(0, tot - seg) : Math.min(tot, seg);
  const ang = (v / 60) * 360;
  const mm = Math.floor(v / 60), ss = Math.floor(v % 60);
  return (
    <g transform={`translate(${x} ${y}) scale(${pop(t)})`}>
      <rect x={-30} y={-260} width={60} height={50} rx={10} fill="#9AA6B8" stroke={TINTA} strokeWidth={7} />
      <circle r={210} fill="#fff" stroke={TINTA} strokeWidth={14} />
      <path d={`M 0 0 L 0 -190 A 190 190 0 ${ang > 180 ? 1 : 0} 1 ${190 * Math.sin((ang * Math.PI) / 180)} ${-190 * Math.cos((ang * Math.PI) / 180)} Z`} fill="#FFD23F" opacity={0.6} />
      {Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -190 L 0 -165" stroke={TINTA} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
      <path d="M 0 20 L 0 -170" stroke="#E8393A" strokeWidth={10} strokeLinecap="round" transform={`rotate(${ang})`} />
      <circle r={16} fill={TINTA} />
      <Texto t={`${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`} x={0} y={110} size={70} color={TINTA} />
      {etiqueta && <Texto t={etiqueta} x={0} y={300} size={60} />}
    </g>);
};

export const Barras: React.FC<{datos: {etiqueta: string; valor: number; color?: string}[]; titulo?: string; y: number; t: number}> = ({datos, titulo, y, t}) => {
  const max = Math.max(...datos.map((d) => d.valor), 1), H = 520, n = datos.length, w = Math.min(180, 760 / n);
  return (
    <Tarjeta y={y} w={960} h={H + (titulo ? 260 : 180)} s={pop(t)}>
      {titulo && <text x={0} y={-H / 2 - 40} fontSize={54} fontWeight={900} fontFamily={FUENTE} fill={TINTA} textAnchor="middle">{titulo}</text>}
      <path d={`M -420 ${H / 2} L 420 ${H / 2}`} stroke={TINTA} strokeWidth={8} />
      {datos.map((d, i) => {
        const x = (i - (n - 1) / 2) * (w + 40), h = (d.valor / max) * (H - 60) * interpolate(t - 6 - i * 4, [0, 14], [0, 1], {...cl, easing: (v) => 1 - (1 - v) ** 3});
        return (
          <g key={i}>
            <rect x={x - w / 2} y={H / 2 - h} width={w} height={h} rx={12} fill={d.color ?? ['#FF4D6D', '#2EC4F1', '#FFD23F', '#5BBE4A', '#B06CF0'][i % 5]} stroke={TINTA} strokeWidth={7} />
            {h > 40 && <text x={x} y={H / 2 - h - 16} fontSize={44} fontWeight={900} fontFamily={FUENTE} fill={TINTA} textAnchor="middle">{d.valor.toLocaleString('es-ES')}</text>}
            <text x={x} y={H / 2 + 56} fontSize={36} fontWeight={800} fontFamily="sans-serif" fill={TINTA} textAnchor="middle">{d.etiqueta}</text>
          </g>);
      })}
    </Tarjeta>);
};

// ============================ DECORADOS GENÉRICOS ============================
type Paleta = {cielo: [string, string, string]; lejos: string; medio: string; cerca: string; suelo: string; sueloOscuro: string};
const PAL: Record<string, Paleta> = {
  campo: {cielo: ['#7CC6F0', '#B8E2F7', '#E8F6FC'], lejos: '#9FC7A8', medio: '#7DBE6A', cerca: '#5BA64A', suelo: '#6DB34F', sueloOscuro: '#4E8F38'},
  playa: {cielo: ['#5DB8EE', '#9CD7F5', '#D9F1FB'], lejos: '#2E8BC9', medio: '#45A8DA', cerca: '#F3DCA0', suelo: '#F2D48E', sueloOscuro: '#D9B66A'},
  montana: {cielo: ['#6FB0E8', '#A8D2F2', '#E2F1FB'], lejos: '#A9B7D0', medio: '#7F93B5', cerca: '#5E7A5A', suelo: '#7A9A5E', sueloOscuro: '#5C7A44'},
  desierto: {cielo: ['#F2B66C', '#F7D49A', '#FBEACB'], lejos: '#E5A86A', medio: '#D99558', cerca: '#E8B877', suelo: '#EEC387', sueloOscuro: '#D4A262'},
  mar: {cielo: ['#5DB8EE', '#9CD7F5', '#D9F1FB'], lejos: '#2E7FC0', medio: '#2E8BC9', cerca: '#3FA0D8', suelo: '#3596D0', sueloOscuro: '#1E6FA8'},
  urbe: {cielo: ['#7CB6E8', '#B6D7F2', '#E6F2FB'], lejos: '#A7B3CC', medio: '#8592B0', cerca: '#6C7894', suelo: '#8A8F9A', sueloOscuro: '#6A6F7A'},
  arboleda: {cielo: ['#8CCBEA', '#C1E5F2', '#E8F6FA'], lejos: '#6FA87E', medio: '#4E8F5E', cerca: '#3C7A4A', suelo: '#5E9A48', sueloOscuro: '#457A34'},
  espacio: {cielo: ['#0B0A24', '#1B1846', '#2E2462'], lejos: '#3B3478', medio: '#5A4E9A', cerca: '#8E86A8', suelo: '#B4ADC4', sueloOscuro: '#8E86A8'},
  casa: {cielo: ['#F3E3C8', '#F3E3C8', '#F3E3C8'], lejos: '#E9D2AE', medio: '#D9BE95', cerca: '#C9A57A', suelo: '#C98E5A', sueloOscuro: '#A8723E'},
  laboratorio: {cielo: ['#DDEFF5', '#DDEFF5', '#DDEFF5'], lejos: '#C5DCE6', medio: '#AFC9D6', cerca: '#9AB6C4', suelo: '#C9D3DB', sueloOscuro: '#A5B2BD'},
};
const tintaLuz = (c: string, luz: Luz) => luz === 'noche' ? interpolateColors(0.6, [0, 1], [c, '#141A3A'])
  : luz === 'atardecer' ? interpolateColors(0.3, [0, 1], [c, '#F08A4B']) : luz === 'amanecer' ? interpolateColors(0.22, [0, 1], [c, '#F7B0C0']) : c;

export const EscenarioGenerico: React.FC<{tipo: MundoGenerico; luz: Luz; scroll: number; cx: number; f: number; suelo: number}> = ({tipo, luz, scroll, cx, f, suelo}) => {
  const P = PAL[tipo];
  const c = (k: keyof Paleta) => tintaLuz(P[k] as string, luz);
  const capa = (k: number) => (1 - k) * (cx - 540) - scroll * k;
  const mod = (v: number, M: number) => ((v % M) + M) % M;
  const hor = suelo - 380;
  const interior = tipo === 'casa' || tipo === 'laboratorio';
  const noche = luz === 'noche';
  const cielo = tipo === 'espacio' ? P.cielo : P.cielo.map((x) => tintaLuz(x, luz));
  // repite una capa de motivo cada M px
  const repite = (k: number, M: number, motivo: (x: number, i: number) => React.ReactNode) => {
    const off = mod(capa(k), M);
    return Array.from({length: Math.ceil(1500 / M) + 2}, (_, i) => <g key={i}>{motivo(off + (i - 1) * M - 200, i + Math.floor(-capa(k) / M))}</g>);
  };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${cielo[0]} 0%, ${cielo[1]} 50%, ${cielo[2]} 80%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {/* astros */}
        {!interior && tipo !== 'espacio' && (noche
          ? <g transform={`translate(${capa(0.03)} 0)`}><circle cx={820} cy={300} r={80} fill="#FFF3B0" /><circle cx={855} cy={275} r={78} fill={cielo[0]} />
            {Array.from({length: 30}, (_, k) => <circle key={k} cx={rnd(k) * 1080} cy={rnd(k + 50) * (hor - 300)} r={2 + rnd(k + 9) * 3} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 9 + k))} />)}</g>
          : <g transform={`translate(${capa(0.03)} 0)`}>
            {[0, 1, 2].map((k) => <g key={k} transform={`translate(${mod(200 + k * 380 + f * 0.3 * (k + 1), 1500) - 200} ${260 + k * 150})`}>
              {[[-50, 0, 50], [0, -25, 60], [55, 0, 45]].map(([x, y, r], j) => <circle key={j} cx={x} cy={y} r={r} fill="#fff" opacity={0.85} />)}</g>)}
            <circle cx={820} cy={luz === 'atardecer' ? hor - 140 : 240} r={95} fill={luz === 'atardecer' ? '#FFB347' : '#FFF6D0'} /></g>)}
        {tipo === 'espacio' && <g>
          {Array.from({length: 90}, (_, k) => <circle key={k} cx={mod(rnd(k) * 1300 + capa(0.05 + 0.1 * rnd(k + 3)), 1300) - 110} cy={rnd(k + 50) * 1700} r={1.5 + rnd(k + 9) * 3.5} fill="#fff"
            opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 11 + k))} />)}
          <g transform={`translate(${capa(0.08)} 0)`}><circle cx={780} cy={460} r={170} fill="#F2A65A" stroke={TINTA} strokeWidth={8} />
            <ellipse cx={780} cy={460} rx={290} ry={52} fill="none" stroke="#F6D6A0" strokeWidth={18} transform="rotate(-18 780 460)" />
            <circle cx={720} cy={420} r={30} fill="#D9853A" /><circle cx={830} cy={520} r={20} fill="#D9853A" /></g>
          <g transform={`translate(${capa(0.15)} 0)`}><circle cx={200} cy={850} r={70} fill="#7CC6F0" stroke={TINTA} strokeWidth={6} />
            <path d="M 160 820 q 30 -20 60 10 q 10 30 -30 40 Z" fill="#5BBE4A" /></g>
        </g>}
        {/* fondo lejano */}
        {tipo === 'campo' && repite(0.15, 700, (x) => <path d={`M ${x - 100} ${hor} Q ${x + 250} ${hor - 260} ${x + 600} ${hor} Z`} fill={c('lejos')} />)}
        {tipo === 'montana' && repite(0.12, 640, (x, i) => <g>
          <path d={`M ${x - 120} ${hor} L ${x + 200} ${hor - 520 - 80 * rnd(i)} L ${x + 520} ${hor} Z`} fill={c('lejos')} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M ${x + 120} ${hor - 400 - 80 * rnd(i)} L ${x + 200} ${hor - 520 - 80 * rnd(i)} L ${x + 280} ${hor - 400 - 80 * rnd(i)} L ${x + 240} ${hor - 380 - 80 * rnd(i)} L ${x + 200} ${hor - 410 - 80 * rnd(i)} L ${x + 160} ${hor - 380 - 80 * rnd(i)} Z`} fill="#fff" /></g>)}
        {tipo === 'montana' && repite(0.3, 500, (x, i) => <path d={`M ${x - 80} ${hor + 40} L ${x + 170} ${hor - 260 - 60 * rnd(i + 5)} L ${x + 420} ${hor + 40} Z`} fill={c('medio')} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />)}
        {tipo === 'desierto' && repite(0.15, 800, (x) => <path d={`M ${x - 100} ${hor} Q ${x + 300} ${hor - 200} ${x + 700} ${hor} Z`} fill={c('lejos')} />)}
        {tipo === 'desierto' && repite(0.35, 900, (x, i) => i % 2 ? <g>
          <path d={`M ${x + 200} ${hor + 10} L ${x + 200} ${hor - 230}`} stroke={TINTA} strokeWidth={52} strokeLinecap="round" />
          <path d={`M ${x + 200} ${hor + 10} L ${x + 200} ${hor - 230} M ${x + 200} ${hor - 110} Q ${x + 270} ${hor - 110} ${x + 270} ${hor - 180} M ${x + 200} ${hor - 80} Q ${x + 130} ${hor - 80} ${x + 130} ${hor - 150}`}
            stroke="#5BA64A" strokeWidth={36} strokeLinecap="round" fill="none" /></g> : <path d={`M ${x} ${hor + 20} L ${x + 180} ${hor - 260} L ${x + 360} ${hor + 20} Z`} fill={c('medio')} stroke={TINTA} strokeWidth={6} />)}
        {(tipo === 'playa' || tipo === 'mar') && <rect x={-200} y={hor - 60} width={1480} height={tipo === 'mar' ? 2000 : 200} fill={c('lejos')} />}
        {(tipo === 'playa' || tipo === 'mar') && repite(0.25, 260, (x) => <path d={`M ${x} ${hor - 20} q 65 -30 130 0 t 130 0`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} />)}
        {tipo === 'mar' && repite(0.2, 1100, (x) => <g transform={`translate(${x + 400} ${hor - 70})`}>
          <path d="M -90 0 L 90 0 L 70 40 L -70 40 Z" fill="#C9752E" stroke={TINTA} strokeWidth={5} /><path d="M 0 0 L 0 -120 L 60 -10 Z" fill="#fff" stroke={TINTA} strokeWidth={5} /></g>)}
        {tipo === 'urbe' && repite(0.15, 520, (x, i) => <g>{[0, 1, 2].map((j) => { const h = 300 + 300 * rnd(i * 3 + j), w = 150; return (
          <rect key={j} x={x + j * 170} y={hor - h} width={w} height={h + 20} fill={c('lejos')} />); })}</g>)}
        {tipo === 'urbe' && repite(0.35, 600, (x, i) => <g>{[0, 1].map((j) => { const h = 380 + 260 * rnd(i * 5 + j), w = 230; return (
          <g key={j}><rect x={x + j * 290} y={hor + 40 - h} width={w} height={h} fill={c('medio')} stroke={TINTA} strokeWidth={6} />
            {Array.from({length: Math.floor(h / 90)}, (_, r) => [0, 1, 2].map((q) => <rect key={`${r}${q}`} x={x + j * 290 + 25 + q * 70} y={hor + 40 - h + 30 + r * 90} width={40} height={50}
              fill={noche ? (rnd(i * 17 + j * 5 + r * 3 + q) > 0.5 ? '#FFE58A' : '#2A3050') : '#CFE6F5'} />))}</g>); })}</g>)}
        {tipo === 'arboleda' && repite(0.2, 300, (x, i) => <g transform={`translate(${x} ${hor + 20}) scale(${0.8 + 0.3 * rnd(i)})`}>
          {[0, 1, 2].map((k) => <path key={k} d={`M ${-120 + k * 25} ${-60 - k * 120} L 0 ${-260 - k * 120} L ${120 - k * 25} ${-60 - k * 120} Z`} fill={c('lejos')} />)}</g>)}
        {tipo === 'arboleda' && repite(0.45, 420, (x, i) => <g transform={`translate(${x} ${hor + 60}) scale(${1 + 0.3 * rnd(i + 9)})`}>
          <rect x={-22} y={-110} width={44} height={110} fill="#7A4E26" />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${-150 + k * 30} ${-90 - k * 130} L 0 ${-300 - k * 130} L ${150 - k * 30} ${-90 - k * 130} Z`} fill={c('medio')} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />)}</g>)}
        {tipo === 'campo' && repite(0.4, 560, (x, i) => i % 3 === 0 ? <g transform={`translate(${x} ${hor + 60})`}>
          <rect x={-120} y={-160} width={240} height={160} fill="#D9442B" stroke={TINTA} strokeWidth={6} /><path d="M -140 -150 L 0 -260 L 140 -150 Z" fill="#8A3A2A" stroke={TINTA} strokeWidth={6} />
          <rect x={-40} y={-100} width={80} height={100} fill="#fff" stroke={TINTA} strokeWidth={5} /></g>
          : <g transform={`translate(${x} ${hor + 60})`}><rect x={-14} y={-140} width={28} height={140} fill="#7A4E26" /><circle cx={0} cy={-190} r={80} fill={c('medio')} stroke={TINTA} strokeWidth={6} /></g>)}
        {tipo === 'campo' && repite(0.6, 180, (x) => <g><path d={`M ${x} ${hor + 140} L ${x} ${hor + 60} M ${x - 90} ${hor + 80} L ${x + 90} ${hor + 80} M ${x - 90} ${hor + 115} L ${x + 90} ${hor + 115}`} stroke="#A07A48" strokeWidth={12} /></g>)}
        {tipo === 'casa' && <g transform={`translate(${capa(0.25)} 0)`}>
          <rect x={-300} y={0} width={1680} height={suelo + 10} fill={c('lejos')} />
          {Array.from({length: 16}, (_, i) => <rect key={i} x={-300 + i * 110} y={0} width={55} height={suelo} fill={c('medio')} opacity={0.35} />)}
          <rect x={120} y={420} width={330} height={420} fill={noche ? '#1B2450' : '#9CD7F5'} stroke={TINTA} strokeWidth={14} />
          <path d="M 285 420 L 285 840 M 120 630 L 450 630" stroke={TINTA} strokeWidth={10} />
          <rect x={620} y={520} width={240} height={170} fill="#F5E6C0" stroke={TINTA} strokeWidth={10} />
          <path d="M 640 670 L 700 580 L 750 640 L 790 600 L 840 670 Z" fill="#5BBE4A" /><circle cx={800} cy={570} r={20} fill="#FFD23F" />
          <rect x={-300} y={suelo - 120} width={1680} height={30} fill={c('cerca')} />
        </g>}
        {tipo === 'laboratorio' && <g transform={`translate(${capa(0.25)} 0)`}>
          {Array.from({length: 14}, (_, r) => Array.from({length: 12}, (_, q) => <rect key={`${r}${q}`} x={-300 + q * 140} y={r * 110} width={136} height={106} fill={c('lejos')} stroke={c('medio')} strokeWidth={4} />))}
          <rect x={-200} y={suelo - 330} width={1480} height={60} fill="#9AA6B8" stroke={TINTA} strokeWidth={8} />
          {[80, 240, 420, 700, 880].map((x, i) => (
            <g key={x} transform={`translate(${x} ${suelo - 330})`}>
              {i % 2 ? <g><path d="M -40 0 L -40 -80 L -70 -200 L 70 -200 L 40 -80 L 40 0" fill="none" /><path d="M -60 0 Q -60 -60 -20 -120 L -20 -220 L 20 -220 L 20 -120 Q 60 -60 60 0 Z"
                fill="#BDF5D8" stroke={TINTA} strokeWidth={7} /><path d={`M -50 -20 Q -50 -50 -30 -80 L 30 -80 Q 50 -50 50 -20 Z`} fill="#3DFF8A" opacity={0.8} />
                {[0, 1].map((k) => { const u = ((f + k * 15 + i * 7) % 30) / 30; return <circle key={k} cx={8 * Math.sin(u * 9)} cy={-90 - u * 160} r={9 + 6 * u} fill="#BDF5D8" stroke={TINTA} strokeWidth={3} opacity={1 - u} />; })}</g>
                : <g><rect x={-60} y={-120} width={120} height={120} rx={10} fill="#E9EEF5" stroke={TINTA} strokeWidth={7} />
                  {[0, 1, 2].map((k) => <circle key={k} cx={-30 + k * 30} cy={-80} r={10} fill={(Math.floor(f / 8) + k + i) % 3 === 0 ? '#FF4D6D' : '#3DFF8A'} />)}
                  <rect x={-40} y={-50} width={80} height={30} fill="#0B0F14" /></g>}
            </g>))}
        </g>}
        {/* suelo */}
        {tipo !== 'mar' && <rect x={-300} y={tipo === 'casa' || tipo === 'laboratorio' ? suelo - 90 : hor + 40} width={1680} height={2000} fill={c('suelo')} />}
        {tipo !== 'mar' && !interior && <rect x={-300} y={hor + 40} width={1680} height={14} fill={c('sueloOscuro')} opacity={0.6} />}
        {tipo === 'playa' && repite(0.9, 300, (x, i) => <g>{i % 2 ? <path transform={`translate(${x} ${suelo + 120})`} d="M -30 0 Q 0 -40 30 0 Z" fill="#F7B0C0" stroke={TINTA} strokeWidth={5} />
          : <circle cx={x} cy={suelo + 200} r={8} fill={c('sueloOscuro')} />}</g>)}
        {tipo === 'espacio' && repite(0.9, 380, (x, i) => <ellipse cx={x} cy={suelo + 80 + 60 * rnd(i)} rx={70 + 40 * rnd(i + 3)} ry={22} fill={c('sueloOscuro')} stroke={TINTA} strokeWidth={5} />)}
        {(tipo === 'campo' || tipo === 'arboleda' || tipo === 'montana') && repite(0.9, 160, (x, i) => (
          <path d={`M ${x} ${suelo + 60 + 80 * rnd(i)} l 10 -30 l 10 30 l 10 -24 l 10 24`} stroke={c('sueloOscuro')} strokeWidth={6} fill="none" />))}
        {tipo === 'urbe' && <g><rect x={-300} y={suelo - 20} width={1680} height={50} fill="#B9BDC6" stroke={TINTA} strokeWidth={6} />
          {repite(0.9, 260, (x) => <rect x={x} y={suelo + 160} width={140} height={20} fill="#fff" opacity={0.8} />)}</g>}
        {tipo === 'mar' && <g>
          <rect x={-300} y={suelo - 160} width={1680} height={2000} fill={c('cerca')} />
          {repite(0.95, 240, (x) => <path d={`M ${x} ${suelo - 160 + 12 * Math.sin(f * 0.12 + x)} q 60 -40 120 0 t 120 0 L ${x + 240} ${suelo + 600} L ${x} ${suelo + 600} Z`} fill={c('cerca')} stroke="#fff" strokeWidth={10} />)}
          <rect x={-300} y={suelo + 60} width={1680} height={2000} fill={c('sueloOscuro')} opacity={0.5} />
        </g>}
        {noche && !interior && tipo !== 'espacio' && <rect x={-300} y={0} width={1680} height={1920} fill="#0B1030" opacity={0.25} />}
      </svg>
    </AbsoluteFill>);
};

// ============================ CATÁLOGO ============================
export type ItemElemento = {nombre: string; render: (t: number) => React.ReactNode};
const S = (n: React.ReactNode) => <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{n}</svg>;
const FX_CAT: [TipoFx, number?][] = [['humo'], ['polvo', 14], ['fuego'], ['salpicadura', 10], ['explosion', 8], ['chispas'], ['nieve'], ['lluvia'], ['viento'],
  ['onda'], ['velocidad'], ['impacto', 1], ['brillos'], ['burbujas'], ['confeti'], ['rayo', 2]];
const PROPS_CAT: TipoProp[] = ['coche', 'bici', 'barco', 'avion', 'cohete', 'globo', 'martillo', 'llave', 'pala', 'escalera', 'pizza', 'manzana', 'tarta',
  'perro', 'gato', 'pajaro', 'vaca', 'pez', 'casa', 'bloque', 'arbol', 'pino', 'roca', 'arbusto', 'mesa', 'silla', 'sofa', 'cama', 'estanteria', 'cartel',
  'farol', 'movil', 'portatil', 'reloj_pared', 'paraguas', 'maleta', 'libro', 'bombilla', 'tele', 'caja', 'cofre'];
const ESCALA_CAT: Partial<Record<TipoProp, number>> = {globo: 0.8, bloque: 0.85, escalera: 0.9, cohete: 1, avion: 1.1, barco: 1.1};
const MUNDOS_CAT: MundoGenerico[] = ['campo', 'playa', 'montana', 'casa', 'laboratorio', 'espacio', 'desierto', 'mar', 'urbe', 'arboleda'];

export const ELEMENTOS_CATALOGO: ItemElemento[] = [
  ...MUNDOS_CAT.map((m): ItemElemento => ({nombre: `mundo ${m}`, render: (t) => <EscenarioGenerico tipo={m} luz="dia" scroll={t * 6} cx={540} f={t} suelo={1555} />})),
  {nombre: 'mundo urbe · noche', render: (t) => <EscenarioGenerico tipo="urbe" luz="noche" scroll={t * 6} cx={540} f={t} suelo={1555} />},
  {nombre: 'mundo desierto · atardecer', render: (t) => <EscenarioGenerico tipo="desierto" luz="atardecer" scroll={t * 6} cx={540} f={t} suelo={1555} />},
  ...FX_CAT.map(([fx, show]): ItemElemento => ({nombre: `fx ${fx}`, render: (t) => <AbsoluteFill style={{background: '#3B4A7A'}}>{S(<Fx fx={fx} x={540} y={fx === 'polvo' || fx === 'fuego' || fx === 'salpicadura' || fx === 'rayo' ? 1300 : 1000}
    t={show !== undefined ? Math.max(0, t - 40 + show) : t} ancho={1080} esc={FX_PANTALLA.has(fx) || fx === 'impacto' ? 1 : 1.8} />)}</AbsoluteFill>})),
  ...PROPS_CAT.map((p): ItemElemento => ({nombre: `prop ${p}`, render: (t) => <AbsoluteFill style={{background: '#CFE8F5'}}>{S(<g>
    <rect x={0} y={1400} width={1080} height={520} fill="#9FD27A" />
    <g transform={`translate(540 ${p === 'avion' || p === 'pajaro' ? 1500 : 1420}) scale(${ESCALA_CAT[p] ?? 1.2})`}><Prop p={p} t={t} texto={p === 'cartel' ? 'PELIGRO' : undefined} /></g></g>)}</AbsoluteFill>})),
  ...(['barrido', 'iris', 'zoom', 'papel', 'glitch'] as ClaseTransicion[]).map((c): ItemElemento => ({nombre: `transición ${c}`,
    render: (t) => <AbsoluteFill style={{background: '#5BBE4A'}}><Transicion clase={c} t={c === 'barrido' ? 9 : 6} dur={16} /></AbsoluteFill>})),
  {nombre: 'dato', render: (t) => <AbsoluteFill style={{background: '#2EC4F1'}}>{S(<Dato valor="9,5" etiqueta="EN LA ESCALA RICHTER" y={900} t={t} />)}</AbsoluteFill>},
  {nombre: 'linea_tiempo', render: (t) => <AbsoluteFill style={{background: '#2EC4F1'}}>{S(<LineaTiempo hitos={[{f: 0, anio: '1960', texto: 'terremoto'}, {f: 10, anio: '1961', texto: 'tsunami'}, {f: 20, anio: '2010', texto: 'otro'}]} y={900} f={t} en={0} />)}</AbsoluteFill>},
  {nombre: 'mapa_pin', render: (t) => <AbsoluteFill style={{background: '#2EC4F1'}}>{S(<MapaPin lugar="VALDIVIA, CHILE" sub="22 de mayo de 1960" px={0.42} py={0.62} y={860} t={t} />)}</AbsoluteFill>},
  {nombre: 'flecha', render: (t) => <AbsoluteFill style={{background: '#2EC4F1'}}>{S(<Flecha x={250} y={700} ax={760} ay={1150} t={t} texto="¡AQUÍ!" />)}</AbsoluteFill>},
  {nombre: 'comparativa', render: (t) => <AbsoluteFill style={{background: '#2EC4F1'}}>{S(<Comparativa objeto="autobus" n={3} etiqueta="= 3 AUTOBUSES" y={900} t={t} />)}</AbsoluteFill>},
  {nombre: 'comparativa ballena', render: (t) => <AbsoluteFill style={{background: '#2EC4F1'}}>{S(<Comparativa objeto="ballena" n={2} etiqueta="= 2 BALLENAS AZULES" y={900} t={t} />)}</AbsoluteFill>},
  {nombre: 'cronometro', render: (t) => <AbsoluteFill style={{background: '#2EC4F1'}}>{S(<Cronometro t={t + 400} etiqueta="¡7 MINUTOS!" x={540} y={900} />)}</AbsoluteFill>},
  {nombre: 'barras', render: (t) => <AbsoluteFill style={{background: '#2EC4F1'}}>{S(<Barras titulo="TONELADAS" datos={[{etiqueta: 'Skylab', valor: 77}, {etiqueta: 'ISS', valor: 420}, {etiqueta: 'Mir', valor: 130}]} y={900} t={t} />)}</AbsoluteFill>},
];
export const CeldaElemento: React.FC<{e: ItemElemento; t: number}> = ({e, t}) => <AbsoluteFill>{e.render(t)}</AbsoluteFill>;

// ============================ PIEZA (episodio.json) ============================
type CtxBib = {R: (m: string) => number; pos: (q: Quien) => {x: number; cab: number; esc: number}; suelo: number; filtro?: 'lejos' | 'cerca'};
export const PiezaBiblioteca: React.FC<{e: ElementoBiblioteca; f: number; en: number; fin: number; c: CtxBib}> = ({e, f, en, fin, c}) => {
  const t = f - en;
  const svg = (n: React.ReactNode) => <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{n}</svg>;
  switch (e.tipo) {
    case 'fx': {
      if (e.fx === 'temblor') return null; // lo aplica la cámara (golpes)
      let x = e.x ?? 540, y = e.y ?? (FX_PANTALLA.has(e.fx) ? 960 : c.suelo);
      if (e.quien) { const p = c.pos(e.quien); x = p.x + (e.x ?? 0); y = p.cab + (e.dy ?? 0); }
      const op = interpolate(f, [fin - 6, fin], [1, 0], cl);
      return svg(<g opacity={op}><Fx fx={e.fx} x={x} y={y} t={t} esc={e.esc} color={e.color} n={e.n} ancho={e.ancho} /></g>);
    }
    case 'prop': {
      const {x, y, mov} = posProp(e, f, c.R, c.suelo);
      const s = e.esc ?? 1;
      const cerca = c.filtro === 'cerca';
      const sale = interpolate(t, [0, 8], [0, 1], cl);
      const pinta = !e.movimientos?.length && !e.lleva?.length ? 0.4 + 0.6 * sale : 1;
      return svg(
        <g transform={`translate(${x} ${y}) rotate(${e.rot ?? 0}) scale(${(e.espejo ? -1 : 1) * s * pinta} ${s * pinta})`}>
          <Prop p={e.prop} t={t} color={e.color} texto={e.texto} anima={e.anima ?? (mov || !!e.lleva?.length || ['cohete', 'globo', 'bombilla', 'farol', 'tele', 'reloj_pared', 'perro', 'gato', 'pajaro', 'pez', 'barco', 'avion'].includes(e.prop))} cerca={cerca} />
        </g>);
    }
    case 'transicion': return <Transicion clase={e.clase} t={t} dur={e.dur ?? 16} color={e.color} x={e.x} y={e.y} />;
    case 'dato': return svg(<Dato valor={e.valor} etiqueta={e.etiqueta} y={e.y ?? 560} t={t} color={e.color} rot={e.rot} />);
    case 'linea_tiempo': return svg(<LineaTiempo hitos={e.hitos.map((h) => ({f: c.R(h.t), anio: h.anio, texto: h.texto}))} y={e.y ?? 560} f={f} en={en} />);
    case 'mapa_pin': return svg(<MapaPin lugar={e.lugar} sub={e.sub} px={e.px ?? 0.5} py={e.py ?? 0.5} y={e.y ?? 560} t={t} />);
    case 'flecha': return svg(<Flecha x={e.x} y={e.y} ax={e.a_x} ay={e.a_y} t={t} texto={e.texto} color={e.color} />);
    case 'comparativa': return svg(<Comparativa objeto={e.objeto} n={e.n} etiqueta={e.etiqueta} y={e.y ?? 560} t={t} color={e.color} />);
    case 'cronometro': return svg(<Cronometro t={t} segundos={e.segundos} etiqueta={e.etiqueta} x={e.x ?? 540} y={e.y ?? 520} atras={e.cuenta_atras} />);
    case 'barras': return svg(<Barras datos={e.datos} titulo={e.titulo} y={e.y ?? 600} t={t} />);
    default: return null;
  }
};

// mascotas montadas en vehículos («lleva»): posición y altura del asiento en el fotograma f
export const montadoEn = (els: {e: ElementoBiblioteca; en: number; fin: number}[], q: Quien, f: number, R: (m: string) => number, suelo: number) => {
  for (const x of els) {
    if (x.e.tipo !== 'prop' || f < x.en || f >= x.fin) continue;
    const l = x.e.lleva?.find((v) => v.quien === q);
    if (!l) continue;
    const p = posProp(x.e, f, R, suelo), s = x.e.esc ?? 1;
    return {x: p.x + (l.dx ?? 0) * s * (x.e.espejo ? -1 : 1), alto: suelo - p.y + (ASIENTO[x.e.prop] ?? 120) * s, en: x.en, fin: x.fin};
  }
  return undefined;
};
