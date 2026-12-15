// Subtítulos palabra a palabra para Shorts.
// - Tiempos reales por palabra (palabras.json de alinear_palabras.py); sin él, reparto proporcional.
// - Bloques cortados en pausas y signos de puntuación (máx. 4 palabras / ~18 letras).
// - Palabra activa con rebote; palabras clave ya dichas, sobre caja ámbar.
// - Dentro de la zona segura de Shorts: ni la franja inferior (título/canal) ni la columna de botones.
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {FUENTE_TITULO} from '../estilo';
import {AMBAR, TINTA} from './comun';

export type Palabra = {w: string; ini: number; fin: number};
export type PalabrasShort = {frases: {i: number; palabras: Palabra[]}[]};
type FraseLT = {i: number; texto: string; inicio: number; fin: number};

const normal = (w: string) => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

const CLAVE = new Set(['diecinueve', 'veintiuna', 'agua', 'quince', 'nueve', 'millones', 'melaza', 'deprisa', 'probarlo',
  'marron', 'enero', 'remaches', 'disparos', 'ola', 'espeso', 'bomba', 'anarquista', 'cinco', 'mal', 'construido',
  'ingenieros', 'arquitectos', 'calculos', 'parque', 'placa']);

// zona segura (px de 1080x1920): los subtítulos viven entre y=1170 y y=1480, x de 80 a 940
export const ZONA_SUBS = {top: 1170, left: 80, right: 140};

const proporcional = (fr: FraseLT): Palabra[] => {
  const ws = fr.texto.split(/\s+/);
  const pesos = ws.map((p) => p.length + 2);
  const total = pesos.reduce((a, b) => a + b, 0);
  let acc = 0;
  return ws.map((w, k) => {
    const ini = fr.inicio + (acc / total) * (fr.fin - fr.inicio);
    acc += pesos[k];
    return {w, ini, fin: fr.inicio + (acc / total) * (fr.fin - fr.inicio)};
  });
};

const bloques = (ps: Palabra[]): Palabra[][] => {
  const out: Palabra[][] = [];
  let b: Palabra[] = [];
  ps.forEach((p, k) => {
    b.push(p);
    const letras = b.reduce((a, x) => a + x.w.length, 0);
    const sig = ps[k + 1];
    const pausa = sig ? sig.ini - p.fin > 0.25 : true;
    if (/[,.:;!?]$/.test(p.w) || pausa || b.length >= 4 || letras >= 18) {
      out.push(b);
      b = [];
    }
  });
  if (b.length) out.push(b);
  return out;
};

export const SubtitulosPalabra: React.FC<{frases: FraseLT[]; palabras?: PalabrasShort; claves?: string[]}> = ({frases, palabras, claves}) => {
  const CLAVES = claves ? new Set(claves) : CLAVE;
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const fr = frases.find((x) => t >= x.inicio - 0.05 && t <= x.fin + 0.3);
  if (!fr) return null;
  const ps = palabras?.frases.find((x) => x.i === fr.i)?.palabras ?? proporcional(fr);
  const bs = bloques(ps);
  let actual = 0;
  ps.forEach((p, k) => {if (t >= p.ini - 0.03) actual = k;});
  let base = 0;
  const bloque = bs.find((b) => {const dentro = actual < base + b.length; if (!dentro) base += b.length; return dentro;}) ?? bs[bs.length - 1];
  return (
    <div style={{position: 'absolute', left: ZONA_SUBS.left, right: ZONA_SUBS.right, top: ZONA_SUBS.top, display: 'flex',
      flexWrap: 'wrap', justifyContent: 'center', gap: '6px 26px'}}>
      {bloque.map((p, k) => {
        const idx = base + k;
        const activa = idx === actual;
        const dicha = t >= p.ini - 0.03;
        const clave = CLAVES.has(normal(p.w));
        const rebote = activa ? 1 + 0.16 * Math.max(0, 1 - (t - p.ini) / 0.14) : 1;
        return (
          <span key={idx} style={{position: 'relative', display: 'inline-block', padding: '0 10px',
            transform: `scale(${rebote})`, opacity: dicha ? 1 : 0.55}}>
            {clave && dicha && (
              <span style={{position: 'absolute', inset: '8px 0 6px 0', background: AMBAR, border: `5px solid ${TINTA}`,
                borderRadius: 8, transform: 'rotate(-2deg)'}} />
            )}
            <span style={{position: 'relative', fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 82, lineHeight: 1.12,
              color: activa && !clave ? '#F7C873' : '#FFF8E8', WebkitTextStroke: `10px ${TINTA}`, paintOrder: 'stroke fill',
              textTransform: 'uppercase'}}>{p.w}</span>
          </span>
        );
      })}
    </div>
  );
};

// guía de zonas que tapa la interfaz de Shorts (solo para revisar en stills: --props='{"guias":true}')
export const GuiasZonaSegura: React.FC = () => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <rect x={0} y={0} width={1080} height={150} fill="red" opacity={0.25} />
    <rect x={0} y={1500} width={1080} height={420} fill="red" opacity={0.25} />
    <rect x={950} y={1000} width={130} height={500} fill="red" opacity={0.25} />
  </svg>
);
