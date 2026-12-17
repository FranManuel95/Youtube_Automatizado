// Catálogo de la biblioteca de animación: acciones, locomoción, interacciones y gags de las mascotas (y elementos genéricos
// en CatalogoElementos). Composiciones:
//   «Catalogo»            1080×1920 animado: páginas de 6 celdas, 90 fotogramas cada una (para ojear en Studio)
//   «CatalogoPersonajes»  hoja grande para still (output/biblioteca_personajes.png)
// Still: npx remotion still <bundle> CatalogoPersonajes out.png --frame=40
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Accion, DISENOS, Muneco} from '../short/Muneco';
import {DUR_GAG, Gag} from '../short/gags';
import {ajustes, ClaseInteraccion} from './movimiento';
import {EfectoInteraccion} from './biblioteca';
import {ELEMENTOS_CATALOGO, CeldaElemento} from './biblioteca_elementos';

type Q = 'chispa' | 'topo' | 'bit';
export type ItemCat =
  | {k: 'accion'; nombre: string; q: Q; accion: Accion; objeto?: string}
  | {k: 'gag'; nombre: string; q: Q; gag: Gag; show: number; objeto?: string}
  | {k: 'int'; nombre: string; clase: ClaseInteraccion; a: Q; b: Q};

const A = (q: Q, accion: Accion, objeto?: string, nombre?: string): ItemCat => ({k: 'accion', nombre: nombre ?? accion, q, accion, objeto});
const G = (q: Q, gag: Gag, show: number, objeto?: string): ItemCat => ({k: 'gag', nombre: `gag ${gag}`, q, gag, show, objeto});
const I = (clase: ClaseInteraccion, a: Q, b: Q): ItemCat => ({k: 'int', nombre: `⇄ ${clase}`, clase, a, b});

export const ITEMS_PERSONAJES: ItemCat[] = [
  // locomoción
  A('chispa', 'anda'), A('topo', 'corre'), A('bit', 'gatea'), A('chispa', 'nada'), A('bit', 'vuela'), A('chispa', 'vuela', undefined, 'vuela (sin motor)'),
  A('topo', 'trepa', 'cuerda'), A('chispa', 'resbala'), A('topo', 'cae'), A('bit', 'brinco'), A('topo', 'arrastrado'),
  // cuerpo
  A('topo', 'agacha'), A('chispa', 'sienta'), A('bit', 'tropieza'), A('topo', 'tira'), A('bit', 'carga', 'caja'), A('topo', 'carga', 'cofre', 'carga cofre'),
  A('chispa', 'montado'), A('topo', 'espalda'), A('bit', 'espalda', undefined, 'espalda (Bit)'),
  // actuación
  A('chispa', 'explica'), A('topo', 'discute'), A('bit', 'llora'), A('chispa', 'asustado'), A('topo', 'celebra'), A('bit', 'encoge'),
  A('chispa', 'cruza'), A('topo', 'aplaude'), A('bit', 'facepalm'), A('chispa', 'susurra'), A('topo', 'duerme'), A('chispa', 'come', 'muslo'),
  A('bit', 'come', 'pizza', 'come pizza'), A('topo', 'mapa'), A('chispa', 'prismaticos'), A('topo', 'lupa'),
  // interacciones
  I('choca', 'chispa', 'topo'), I('abrazo', 'topo', 'bit'), I('empujon', 'bit', 'topo'), I('carga', 'topo', 'chispa'), I('hombros', 'topo', 'bit'),
  I('pelea', 'chispa', 'bit'), I('esconde', 'topo', 'chispa'), I('tira_mano', 'chispa', 'topo'),
  // gags nuevos
  G('chispa', 'corazones', 20), G('topo', 'bombilla', 20), G('chispa', 'derretida', 30), G('topo', 'mareo', 20), G('bit', 'vapor', 20),
  G('chispa', 'revolcon', 30), G('chispa', 'ojos_estrella', 20), G('chispa', 'sonrojo', 20), G('bit', 'pantallazo_azul', 40),
  G('bit', 'cortocircuito', 14), G('bit', 'escaneo', 20), G('bit', 'descargando', 40),
];

const FONDO: Record<Q, string> = {chispa: '#FFD23F', topo: '#FF9F43', bit: '#1FD1A5'};

// una celda de 1080×1920 (se escala fuera); t = fotograma dentro de la celda
export const CeldaPersonaje: React.FC<{it: ItemCat; t: number; i: number}> = ({it, t, i}) => {
  if (it.k === 'int') {
    const ax = 330, bx = 750, esc = 0.85, suelo = 1650;
    const p = (q: string) => ({x: q === it.a ? ax : bx, esc, mira: q !== it.a});
    const en = 0, fin = 70;
    const aj = ajustes([{clase: it.clase, quien: it.a, con: it.b, en, fin}], t, p);
    const orden = [it.a, it.b].sort((x, y) => (aj[x]?.z ?? 0) - (aj[y]?.z ?? 0)) as Q[];
    const posDe = (q: Q) => ({x: aj[q]?.x ?? p(q).x, cab: suelo - (aj[q]?.alto ?? 0) - 380 * esc, esc});
    // la acción de la interacción la toma de su primer fotograma con acción
    const accionDe = (q: Q): {f: number; accion: Accion}[] => {
      for (let fr = en; fr <= en + 10; fr++) { const ac = ajustes([{clase: it.clase, quien: it.a, con: it.b, en, fin}], fr, p)[q]?.accion; if (ac) return [{f: fr, accion: ac}]; }
      return [];
    };
    return (
      <AbsoluteFill style={{background: '#BDE3F5'}}>
        {orden.map((q) => aj[q]?.oculto ? null : (
          <Muneco key={q} diseno={DISENOS[q]} id={`ci${i}${q}`} x={posDe(q).x} y={suelo} escala={esc} espejo={aj[q]?.espejo ?? p(q).mira}
            acciones={accionDe(q)} extra={{alto: aj[q]?.alto ?? 0, ...aj[q]?.extra}} />))}
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <EfectoInteraccion clase={it.clase} a={posDe(it.a)} b={posDe(it.b)} f={t} en={en} fin={fin} />
        </svg>
      </AbsoluteFill>);
  }
  const q = it.q;
  if (it.k === 'gag') {
    const a = t - 40 + it.show;
    return (
      <AbsoluteFill style={{background: FONDO[q]}}>
        <Muneco diseno={DISENOS[q]} id={`cg${i}`} x={540} y={1650} escala={1} espejo={q === 'bit'}
          gag={a >= 0 && a < DUR_GAG[it.gag] ? {gag: it.gag, a, dur: DUR_GAG[it.gag], objeto: it.objeto} : undefined} />
      </AbsoluteFill>);
  }
  return (
    <AbsoluteFill style={{background: FONDO[q]}}>
      <Muneco diseno={DISENOS[q]} id={`ca${i}`} x={540} y={it.accion === 'vuela' || it.accion === 'cae' || it.accion === 'trepa' ? 1500 : 1650} escala={1}
        acciones={[{f: 0, accion: it.accion, objeto: it.objeto}]} />
    </AbsoluteFill>);
};

const Etiqueta: React.FC<{t: string; size?: number}> = ({t, size = 30}) => (
  <div style={{position: 'absolute', left: 10, top: 8, font: `800 ${size}px sans-serif`, color: '#fff', textShadow: '0 0 6px #000, 0 0 3px #000'}}>{t}</div>);

// rejilla de celdas escaladas
export const Rejilla: React.FC<{n: number; cols: number; w: number; h: number; recorteY?: number; celda: (i: number) => React.ReactNode; etiqueta: (i: number) => string}> = (
  {n, cols, w, h, recorteY = 420, celda, etiqueta}) => (
  <>
    {Array.from({length: n}, (_, i) => {
      const col = i % cols, fila = Math.floor(i / cols), s = w / 1080;
      return (
        <div key={i} style={{position: 'absolute', left: col * w, top: fila * h, width: w, height: h, overflow: 'hidden', outline: '4px solid #20183A'}}>
          <div style={{position: 'absolute', left: 0, top: -recorteY * s, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: '0 0'}}>{celda(i)}</div>
          <Etiqueta t={etiqueta(i)} />
        </div>);
    })}
  </>);

export const CAT_COLS = 8, CAT_W = 378, CAT_H = 520;
export const altoHoja = (n: number) => Math.ceil(n / CAT_COLS) * CAT_H;

export const CatalogoPersonajes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#20183A'}}>
      <Rejilla n={ITEMS_PERSONAJES.length} cols={CAT_COLS} w={CAT_W} h={CAT_H} recorteY={430} celda={(i) => <CeldaPersonaje it={ITEMS_PERSONAJES[i]} t={f} i={i} />}
        etiqueta={(i) => ITEMS_PERSONAJES[i].nombre} />
    </AbsoluteFill>);
};

// catálogo animado para Studio: personajes y luego elementos, 6 por página
const POR_PAG = 6, DUR_PAG = 90;
export const durCatalogo = () => Math.ceil((ITEMS_PERSONAJES.length + ELEMENTOS_CATALOGO.length) / POR_PAG) * DUR_PAG;
export const Catalogo: React.FC = () => {
  const f = useCurrentFrame();
  const pag = Math.floor(f / DUR_PAG), t = f % DUR_PAG;
  const todos = ITEMS_PERSONAJES.length + ELEMENTOS_CATALOGO.length;
  const ids = Array.from({length: POR_PAG}, (_, k) => pag * POR_PAG + k).filter((k) => k < todos);
  return (
    <AbsoluteFill style={{background: '#20183A'}}>
      <Rejilla n={ids.length} cols={2} w={540} h={640} recorteY={500}
        celda={(k) => { const id = ids[k]; return id < ITEMS_PERSONAJES.length ? <CeldaPersonaje it={ITEMS_PERSONAJES[id]} t={t} i={id} />
          : <CeldaElemento e={ELEMENTOS_CATALOGO[id - ITEMS_PERSONAJES.length]} t={t} />; }}
        etiqueta={(k) => { const id = ids[k]; return id < ITEMS_PERSONAJES.length ? ITEMS_PERSONAJES[id].nombre : ELEMENTOS_CATALOGO[id - ITEMS_PERSONAJES.length].nombre; }} />
    </AbsoluteFill>);
};

// hoja de elementos: cada celda es el fotograma entero (1080×1920) reducido
export const ELE_COLS = 10, ELE_W = 324, ELE_H = 576;
export const altoHojaElementos = () => Math.ceil(ELEMENTOS_CATALOGO.length / ELE_COLS) * ELE_H;
export const CatalogoElementos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#20183A'}}>
      <Rejilla n={ELEMENTOS_CATALOGO.length} cols={ELE_COLS} w={ELE_W} h={ELE_H} recorteY={0} celda={(i) => <CeldaElemento e={ELEMENTOS_CATALOGO[i]} t={f} />}
        etiqueta={(i) => ELEMENTOS_CATALOGO[i].nombre} />
    </AbsoluteFill>);
};
