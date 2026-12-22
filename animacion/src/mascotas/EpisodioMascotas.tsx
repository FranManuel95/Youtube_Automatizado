// Plantilla de episodio con mascotas: todo sale de public/<episodio>/{episodio.json, linea_tiempo.json, envolventes.json}.
// Render: npx remotion render <bundle> Mascotas out.mp4 --props='{"episodio":"short-04"}'
import React from 'react';
import {PlanoPintado} from './planos_pintados';
import {AbsoluteFill, Audio, CalculateMetadataFunction, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {DISENOS, MarcaAccion, Muneco, Traje} from '../short/Muneco';
import {DUR_GAG, GagActivo} from '../short/gags';
import {LottieArchivo} from '../short/LottieArchivo';
import {Bocadillo, Cartel, Contador, Cuadro, Efecto, Fondo, HojaTaco, Mes, Reloj, Rotulo, Sello, Subtitulo, Taco, Tarjeta, TipoEscenario, Zzz, cl, golpe} from './piezas';
import {DatosEpisodio, Elemento, FPS, Linea, PropsMascotas, Quien, finPorDefecto, resolver} from './tipos';
import {Ametralladora, Bandada, Bandas, Camion, Cartela, Siguenos, Decorado, Destello, Emu, Luz, Onomatopeya, Particulas, Portal, TipoMundo,
  botesCamion, Volcan, Edificio, Torre, Jinete, Tanque, Ola, Elevado, Termometro, Bomba} from './cine';
import {PiezaVolcan2} from './volcan2';
import {Bosque, PiezaRayo, TIPOS_RAYO} from './rayo';
import type {ElementoRayo} from './rayo';
import {PiezaHipo, Rio, TIPOS_HIPO} from './hipo';
import type {ElementoHipo} from './hipo';
import {Estepa, MUNDO_PUEBLO, PiezaPueblo, Pueblo, TIPOS_PUEBLO} from './pueblo';
import {Ciudad, MUNDO_CIUDAD, PiezaCiudad, TIPOS_CIUDAD} from './ciudad';
import type {ElementoCiudad} from './ciudad';
import {MUNDO_SAU, Pantano, PiezaSau, TIPOS_SAU} from './sau';
import type {ElementoSau} from './sau';
import {MUNDO_VALDIVIA, PiezaValdivia, TIPOS_VALDIVIA, Valdivia} from './valdivia';
import type {ElementoValdivia} from './valdivia';
import {MUNDO_SKYLAB, PiezaSkylab, TIPOS_SKYLAB} from './skylab';
import type {ElementoSkylab} from './skylab';
import {MUNDO_INDIANA, PiezaIndiana, TIPOS_INDIANA} from './indiana';
import type {ElementoIndiana} from './indiana';
import {MUNDO_ESCENA, PiezaEscena, TIPOS_ESCENA} from './escenas';
import {MUNDO_RECURSOS, PiezaRecursos, TIPOS_RECURSOS} from './recursos';
import type {ElementoRecursos} from './recursos';
import type {ElementoEscena} from './escenas';
import type {ElementoPueblo} from './pueblo';
import type {ElementoVolcan2} from './volcan2';
import {Interaccion, ajustes, estadoMov} from './movimiento';
import {EfectoInteraccion} from './biblioteca';
import {EscenarioGenerico, FX_PANTALLA, MUNDO_BIB, MUNDOS_GENERICOS, PiezaBiblioteca, TIPOS_BIB, montadoEn} from './biblioteca_elementos';
import type {ElementoBiblioteca, MundoGenerico} from './biblioteca_elementos';
import {AtmosferaDelante, AtmosferaFondo, Borroso, CapaGrado, CapaLuz, CapaRelampago, ORIGEN_ANGULO, PrecargaCine, PrimerTermino, SombrasProyectadas,
  atmosferaEn, camaraEnMano, camaraTomas, elevacionProfundidad, escalaProfundidad, filtroGrado, filtroProfundidad, filtroRim, gradoEn, luzEn,
  pausasEn, profundidadDe, relampagoEn, ritmoPausa, texturasUsadas, tomaEn, tomasDe, transformAngulo} from './camara_cine';
import type {Cam} from './camara_cine';
import {CieloTormenta, MUNDO_SELVA, PiezaSelva, SelvaAmazonica, TIPOS_SELVA} from './selva';
import {BarrioBrasil, CasaBrasil, MUNDO_BRASIL, PiezaBrasil, TIPOS_BRASIL, fuentesBrasil} from './brasil';
import {MUNDO_RJUKAN, PiezaRjukan, TIPOS_RJUKAN} from './rjukan';
import {MUNDO_OKENE, PiezaOkene, TIPOS_OKENE} from './okene';
import type {ElementoOkene} from './okene';
import {MUNDO_APOLO, PiezaApolo, TIPOS_APOLO} from './apolo';
import {MUNDO_ALVARENGA, PiezaAlvarenga, TIPOS_ALVARENGA} from './alvarenga';
import type {ElementoAlvarenga} from './alvarenga';
import type {ElementoApolo} from './apolo';
import {MUNDO_LOS33, PiezaLos33, TIPOS_LOS33} from './los33';
import type {ElementoLos33} from './los33';
import type {ElementoRjukan} from './rjukan';
import type {ElementoBrasil} from './brasil';
import type {ElementoSelva} from './selva';
import {Alarma, EstudioVestido, FuenteLuz, LuzAgua, LuzSelva, OscuridadFocos, TemaEstudio, VestEp, lucesDe, opLuz, vestuarioDe} from './vestuario_episodio';

// tipos que por defecto viven «en el mundo» (se acercan con la cámara); el resto es grafismo fijo en pantalla
const MUNDO = new Set(['interaccion', 'cartel', 'bocadillo', 'zzz', 'efecto', 'emu', 'bandada', 'portal', 'camion', 'ametralladora', 'particulas', 'volcan', 'edificio', 'torre', 'jinete', 'tanque', 'ola', 'elevado', 'rascacielos', 'torre_vigia', 'silueta', 'rayo', 'chamusca', 'hipopotamo', 'manada', 'verja', 'sedal', 'bicho', ...MUNDO_PUEBLO, ...MUNDO_CIUDAD, ...MUNDO_SAU, ...MUNDO_VALDIVIA, ...MUNDO_SKYLAB, ...MUNDO_INDIANA, ...MUNDO_ESCENA, ...MUNDO_RECURSOS, ...MUNDO_BIB, ...MUNDO_SELVA, ...MUNDO_BRASIL, ...MUNDO_RJUKAN, ...MUNDO_OKENE, ...MUNDO_LOS33, ...MUNDO_APOLO, ...MUNDO_ALVARENGA]);
const DELANTE = new Set(['efecto', 'camion', 'ametralladora', 'chamusca', 'interaccion']); // se pintan delante de las mascotas
type Pos = {x: number; cab: number; esc: number};

const COLOR_FONDO: Record<Quien, string> = {chispa: '#FFD23F', topo: '#FF9F43', bit: '#1FD1A5'};
const COLOR_NOMBRE: Record<Quien, string> = {chispa: '#2EC4F1', topo: '#7D7AA6', bit: '#FF8A1F'};

export const duracionMascotas = (d: DatosEpisodio, l: Linea[]) => Math.ceil(l[l.length - 1].fin * FPS) + (d.cola ?? 15);

export const metadatosMascotas: CalculateMetadataFunction<PropsMascotas> = async ({props}) => {
  const leer = (n: string) => fetch(staticFile(`${props.episodio}/${n}`)).then((r) => {
    if (!r.ok) throw new Error(`Falta public/${props.episodio}/${n}`);
    return r.json();
  });
  const [datos, lineas, envolventes] = await Promise.all([leer('episodio.json'), leer('linea_tiempo.json'), leer('envolventes.json')]);
  const visemas = await leer('visemas.json').catch(() => undefined); // opcional
  return {durationInFrames: duracionMascotas(datos, lineas), props: {...props, datos, lineas, envolventes, visemas}};
};

type Ctx = {R: (m: string) => number; datos: DatosEpisodio; pos: (q: Quien) => Pos; tm: (fr: number) => number; suelo: number;
  filtro?: 'lejos' | 'cerca'; cam?: Cam; quienes?: Quien[]};
const Pieza: React.FC<{e: Elemento; f: number; en: number; fin: number; c: Ctx}> = ({e, f, en, fin, c}) => {
  const {R, pos, tm, suelo} = c;
  switch (e.tipo) {
    case 'emu': {
      let x = e.x, y = e.y ?? suelo;
      for (const m of e.movimientos ?? []) {
        const t0 = R(m.t);
        if (f < t0) break;
        const s = spring({frame: f - t0, fps: FPS, config: {damping: 16, stiffness: 90}});
        x += (m.x - x) * s; if (m.y !== undefined) y += (m.y - y) * s;
      }
      return (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <Emu x={x} y={y} esc={e.esc ?? 1} tm={tm(f)} corre={e.corre} espejo={e.espejo} jefe={e.jefe} mira={e.mira} picotea={!e.jefe} soloCabeza={e.soloCabeza} />
        </svg>);
    }
    case 'bandada': return <Bandada b={{n: e.n, deX: e.de_x, aX: e.a_x, y: e.y ?? suelo, prof: e.prof, semilla: e.semilla, dur: e.dur ?? 90,
      quietos: e.quietos}} tm={tm(f)} tmEn={tm(en)} tmDispersa={e.dispersa ? tm(R(e.dispersa)) : undefined} filtro={c.filtro} />;
    case 'portal': return <Portal x={e.x} y={e.y} r={e.r ?? 170} f={f} en={en} fin={fin} id={`p${en}`} />;
    case 'camion': return <Camion x={e.x} y={e.y ?? suelo + 145} tm={tm(f)} />;
    case 'ametralladora': return <Ametralladora x={e.x} y={e.y ?? suelo} esc={e.esc} f={f} espejo={e.espejo}
      dispara={e.dispara ? R(e.dispara) : undefined} atasca={e.atasca ? R(e.atasca) : undefined} />;
    case 'onomatopeya': return <Onomatopeya t={e.texto} x={e.x} y={e.y} f={f} en={en} size={e.size} color={e.color} rot={e.rot} />;
    case 'particulas': return <Particulas clase={e.clase} x={e.x} y={e.y} ancho={e.ancho} n={e.n} tm={tm(f)} tmEn={tm(en)} />;
    case 'tanque': case 'volcan': {
      let fase = 0;
      for (const v of [...e.fases].map((x) => ({...x, f0: R(x.t)})).sort((a, b) => a.f0 - b.f0)) {
        if (f < v.f0) break;
        fase += (v.fase - fase) * interpolate(f - v.f0, [0, Math.max(1, v.dur ?? 30)], [0, 1], {...cl, easing: (t) => 1 - (1 - t) ** 2});
      }
      return e.tipo === 'tanque' ? <Tanque x={e.x} y={e.y ?? suelo - 330} esc={e.esc} fase={fase} tm={tm(f)} />
        : <Volcan x={e.x} y={e.y ?? suelo - 330} esc={e.esc} fase={fase} tm={tm(f)} />;
    }
    case 'ola': return <Ola deX={e.de_x} aX={e.a_x} y={e.y ?? suelo + 40} alto={e.alto ?? 420} dur={e.dur ?? 60} f={f} en={en}
      espesa={e.espesa ? R(e.espesa) : undefined} />;
    case 'elevado': return <Elevado x={e.x} y={e.y} ancho={e.ancho ?? 900} f={f} dobla={e.dobla ? R(e.dobla) : undefined} />;
    case 'termometro': return <Termometro x={e.x ?? 540} y={e.y ?? 560} f={f} en={en} de={e.de} a={e.a} dur={e.dur} etiqueta={e.etiqueta} />;
    case 'bomba': return <Bomba x={e.x ?? 540} y={e.y ?? 520} f={f} en={en} tacha={e.tacha ? R(e.tacha) : undefined} texto={e.texto} />;
    case 'edificio': return <Edificio x={e.x} y={e.y ?? suelo - 330} pisos={e.pisos} esc={e.esc} />;
    case 'torre': return <Torre x={e.x} y={e.y ?? suelo - 300} esc={e.esc} tm={tm(f)} />;
    case 'jinete': return <Jinete deX={e.de_x} aX={e.a_x} y={e.y ?? suelo - 330} esc={e.esc} dur={e.dur ?? 90} f={f} en={en} bueyes={e.bueyes} />;
    case 'cartela': return <Cartela t={e.texto} sub={e.sub} f={f} en={en} y={e.y} />;
    case 'siguenos': return <Siguenos t={e.texto} boton={e.boton} f={f} en={en} fin={fin} y={e.y} />;
    case 'rotulo': return <Rotulo t={e.texto} f={f} en={en} y={e.y} size={e.size} rot={e.rot} fondo={e.fondo} color={e.color} />;
    case 'sello': return <Sello t={e.texto} f={f} en={en} x={e.x} y={e.y} size={e.size} rot={e.rot} color={e.color} />;
    case 'contador': return <Contador f={f} en={en} dur={e.dur ?? 40} hasta={e.hasta_valor} etiqueta={e.etiqueta} y={e.y} color={e.color} />;
    case 'reloj': return <Reloj f={f} en={en} texto={e.texto} minutos={e.minutos} y={e.y} />;
    case 'mes': return <Mes f={f} en={en} titulo={e.titulo} dias={e.dias} tachar={e.tachar} resaltar={e.resaltar} y={e.y}
      tachaDesde={e.tacha_desde ? R(e.tacha_desde) : en + 40} />;
    case 'tarjeta': return <Tarjeta f={f} en={en} titulo={e.titulo} y={e.y} filas={e.filas.map((r) => ({t: r.texto, en: R(r.t), color: r.color}))} />;
    case 'cartel': return <Cartel t={e.texto} x={e.x} y={e.y} f={f} en={en} rot={e.rot} cae={e.cae ? R(e.cae) : undefined} />;
    case 'bocadillo': return <Bocadillo t={e.texto} x={pos(e.quien).x} y={e.y ?? 870} f={f} en={en} color={e.color} />;
    case 'gag': return null; // lo dibuja la propia mascota (Muneco)
    case 'interaccion': return <EfectoInteraccion clase={e.clase} a={pos(e.quien)} b={pos(e.con)} f={f} en={en} fin={fin} />;
    case 'efecto': { const p = pos(e.quien); return <Efecto tipo={e.efecto} f={f} en={en} x={p.x} cab={p.cab} esc={p.esc} texto={e.texto} color={e.color} />; }
    case 'cuadro': return <Cuadro src={e.src} credito={e.credito} f={f} en={en} x={e.x ?? 540} y={e.y} ancho={e.ancho} alto={e.alto}
      rot={e.rot} marco={e.marco} titulo={e.titulo} />;
    case 'zzz': return <Zzz f={f} en={en} x={e.x} y={e.y} color={e.color} />;
    case 'lottie': return (
      <Sequence from={en} layout="none">
        <div style={{position: 'absolute', left: e.x - e.ancho / 2, top: e.y - e.ancho / 2, width: e.ancho, height: e.ancho}}>
          <LottieArchivo src={e.src} loop={e.loop ?? true} style={{width: '100%', height: '100%'}} />
        </div>
      </Sequence>);
    case 'taco': {
      const hojas: HojaTaco[] = e.hojas.map((h) => ({f: R(h.t), dia: h.dia, nombre: h.nombre}));
      if (e.rafaga) {
        const r = e.rafaga, t0 = R(r.t), cada = r.cada ?? 4;
        for (let d = r.de; d <= r.a; d++) hojas.push({f: t0 + (d - r.de) * cada, dia: d, nombre: r.nombre});
        if (r.final) hojas.push({f: t0 + (r.a - r.de + 1) * cada, dia: r.final.dia, nombre: r.final.nombre});
      }
      hojas.sort((a, b) => a.f - b.f);
      const esc = e.escala ? interpolate(f - en, [0, 12], e.escala, cl) : 1;
      return <Taco f={f} cabecera={e.cabecera} hojas={hojas} y={e.y} escala={esc} />;
    }
    default:
      if (TIPOS_SELVA.has(e.tipo)) return <PiezaSelva e={e as ElementoSelva} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_LOS33.has(e.tipo)) return <PiezaLos33 e={e as ElementoLos33} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_OKENE.has(e.tipo)) return <PiezaOkene e={e as ElementoOkene} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_APOLO.has(e.tipo)) return <PiezaApolo e={e as ElementoApolo} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_ALVARENGA.has(e.tipo)) return <PiezaAlvarenga e={e as ElementoAlvarenga} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_RJUKAN.has(e.tipo)) return <PiezaRjukan e={e as ElementoRjukan} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_BRASIL.has(e.tipo)) return <PiezaBrasil e={e as ElementoBrasil} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_BIB.has(e.tipo)) return <PiezaBiblioteca e={e as ElementoBiblioteca} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_VALDIVIA.has(e.tipo)) return <PiezaValdivia e={e as ElementoValdivia} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_SKYLAB.has(e.tipo)) return <PiezaSkylab e={e as ElementoSkylab} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_INDIANA.has(e.tipo)) return <PiezaIndiana e={e as ElementoIndiana} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_RECURSOS.has(e.tipo)) return <PiezaRecursos e={e as ElementoRecursos} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_ESCENA.has(e.tipo)) return <PiezaEscena e={e as ElementoEscena} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_SAU.has(e.tipo)) return <PiezaSau e={e as ElementoSau} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_CIUDAD.has(e.tipo)) return <PiezaCiudad e={e as ElementoCiudad} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_PUEBLO.has(e.tipo)) return <PiezaPueblo e={e as ElementoPueblo} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_HIPO.has(e.tipo)) return <PiezaHipo e={e as ElementoHipo} f={f} en={en} fin={fin} c={c} />;
      if (TIPOS_RAYO.has(e.tipo)) return <PiezaRayo e={e as ElementoRayo} f={f} en={en} fin={fin} c={c} />;
      return <PiezaVolcan2 e={e as ElementoVolcan2} f={f} en={en} fin={fin} c={c} />;
  }
};

export const EpisodioMascotas: React.FC<PropsMascotas> = ({datos, lineas, envolventes, visemas}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  if (!datos || !lineas || !envolventes) return null;
  const R = (m: string) => resolver(m, lineas);
  const L = lineas.map((l) => ({...l, f0: Math.round(l.ini * FPS), f1: Math.round(l.fin * FPS)}));
  let k = 0;
  L.forEach((l, j) => { if (l.f0 - 3 <= f) k = j; });
  const l = L[k];
  // tiempo del mundo (cámara lenta) y travelling: se integran fotograma a fotograma
  const pausas = pausasEn(datos.pausas, R);
  const ritmo = (fr: number) => {
    let r = pausas.length ? ritmoPausa(pausas, fr) : 1;
    for (const [a, b, fac] of datos.lento ?? []) {
      const fa = R(a), fb = R(b);
      r = Math.min(r, interpolate(fr, [fa - 4, fa, fb, fb + 4], [1, fac ?? 0.3, fac ?? 0.3, 1], cl));
    }
    return r;
  };
  const mundos = (datos.mundos ?? []).map((m) => ({...m, f0: R(m.t)})).sort((a, b) => a.f0 - b.f0);
  const TM: number[] = [0], SC: number[] = [0];
  for (let fr = 0; fr < durationInFrames + 2; fr++) {
    const r = ritmo(fr);
    let v = 0;
    for (const m of mundos) if (m.f0 <= fr) v = m.viaje ?? 0;
    TM.push(TM[fr] + r); SC.push(SC[fr] + (v / FPS) * r);
  }
  const tm = (fr: number) => TM[Math.max(0, Math.min(TM.length - 1, Math.round(fr)))];
  const scroll = SC[Math.max(0, Math.min(SC.length - 1, f))];
  let bandas = 0;
  for (const [a, b] of datos.bandas ?? []) bandas = Math.max(bandas, interpolate(f, [R(a), R(a) + 8, R(b) - 8, R(b)], [0, 1, 1, 0], cl));

  const reparto = Object.entries(datos.reparto) as [Quien, NonNullable<DatosEpisodio['reparto'][Quien]>][];
  const colorDe = (q: Quien) => datos.reparto[q]?.color ?? COLOR_FONDO[q];
  const suelo = datos.suelo ?? 1555;
  const esc = datos.escala ?? {base: 0.62, crece: 0.08};

  // noche
  let noche = 0;
  for (const [a, b] of datos.noche ?? []) {
    const fa = R(a), fb = R(b);
    noche = Math.max(noche, interpolate(f, [fa - 3, fa + 11, fb - 8, fb], [0, 1, 1, 0], cl));
  }
  // motor de cine (camara_cine.tsx): toma activa y profundidad de cada mascota (sin «tomas»/«profundidad» no cambia nada)
  const tomas = tomasDe(datos.tomas, R, durationInFrames);
  const toma = tomas[tomaEn(tomas, f)];
  const profs: Partial<Record<Quien, ReturnType<typeof profundidadDe>>> = {};
  if (tomas.length || datos.profundidad?.length) for (const [q] of reparto) profs[q] = profundidadDe(datos.profundidad, R, q, f, toma);
  const lift = (q: Quien) => elevacionProfundidad(profs[q]?.p ?? 0);
  // posición de cada mascota (con sus desplazamientos) y escala (crece la que habla)
  const tEsc = spring({frame: f - l.f0 + 3, fps, config: {damping: 12, stiffness: 160}});
  const escDe = (q: Quien) => {
    const antes = k > 0 && L[k - 1].quien === q ? 1 : 0, ahora = l.quien === q ? 1 : 0;
    const e0 = esc.base + esc.crece * (antes + (ahora - antes) * tEsc);
    return profs[q] ? e0 * escalaProfundidad(profs[q]!.p) : e0;
  };
  // desplazamientos (movimiento.ts): muelle de siempre o locomoción con «accion»; luego, interacciones entre mascotas
  const sprR = (fr: number, brusco?: boolean) => spring({frame: fr, fps, config: brusco ? {damping: 9, stiffness: 260} : {damping: 16, stiffness: 90}});
  const movDe = (q: Quien, fr: number) => {
    const p = datos.reparto[q];
    return p ? estadoMov(p.x, p.movimientos ?? [], R, fr, sprR) : {x: 540, y: 0, extra: {}, loco: undefined, mira: undefined};
  };
  const espejoBase = (q: Quien, fr: number) => {
    const p = datos.reparto[q];
    return !!(p?.espejos ?? []).reduce((v, m) => (fr >= R(m.t) ? m.espejo : v), p?.espejo);
  };
  const ints: Interaccion[] = datos.elementos.flatMap((e) => (e.tipo === 'interaccion'
    ? [{clase: e.clase, quien: e.quien, con: e.con, en: R(e.desde), fin: e.hasta ? R(e.hasta) : finPorDefecto(e.desde, lineas, durationInFrames)}] : []));
  const ajusteEn = (fr: number) => (ints.length ? ajustes(ints, fr, (q) => {
    const m = movDe(q as Quien, fr);
    return {x: m.x, esc: escDe(q as Quien), mira: m.mira ?? espejoBase(q as Quien, fr)};
  }) : {});
  const AJ = ajusteEn(f);
  const espejoEn = (q: Quien, fr: number, aj = fr === f ? AJ : ajusteEn(fr)) => aj[q]?.espejo ?? movDe(q, fr).mira ?? espejoBase(q, fr);
  // giro: al darse la vuelta por un desplazamiento o una interacción, el cuerpo se estrecha y se abre (6 fotogramas)
  const giroDe = (q: Quien) => {
    if (!ints.length && !(datos.reparto[q]?.movimientos ?? []).some((m) => m.accion)) return 1;
    const e0 = espejoEn(q, f);
    for (let k = 1; k <= 6; k++) {
      if (espejoEn(q, f - k) !== e0) return espejoBase(q, f - k) !== espejoBase(q, f) ? 1 : 0.25 + 0.75 * ((k - 1) / 6) ** 0.7;
    }
    return 1;
  };
  // vehículos de la biblioteca que llevan mascotas («prop» con «lleva»)
  const bib = datos.elementos.flatMap((e) => (e.tipo === 'prop' && e.lleva?.length
    ? [{e: e as ElementoBiblioteca, en: R(e.desde), fin: e.hasta ? R(e.hasta) : finPorDefecto(e.desde, lineas, durationInFrames)}] : []));
  const montado = (q: Quien) => (bib.length ? montadoEn(bib, q, f, R, suelo) : undefined);
  const xDe = (q: Quien) => profs[q]?.x ?? montado(q)?.x ?? AJ[q]?.x ?? movDe(q, f).x;
  const altoDe = (q: Quien) => montado(q)?.alto ?? movDe(q, f).y + (AJ[q]?.alto ?? 0);
  const marcasMontado = (q: Quien) => bib.flatMap((b) => (b.e.tipo === 'prop' && b.e.lleva?.some((v) => v.quien === q) ? (() => {
    const decl = [...(datos.acciones[q] ?? [])].map((a) => ({...a, f0: R(a.t)})).filter((a) => a.f0 <= b.fin).sort((a, c) => a.f0 - c.f0).pop();
    return [{f: b.en, accion: 'montado' as const}, {f: b.fin, accion: decl?.accion ?? ('reposo' as const)}];
  })() : []));
  const pos = (q: Quien): Pos => { const e = escDe(q); return {x: xDe(q), cab: suelo - lift(q) - altoDe(q) - 380 * e, esc: e}; };
  // acciones que imponen las interacciones (se insertan como marcas, con vuelta a la declarada al acabar)
  const marcasInteraccion = (q: Quien) => ints.flatMap((it) => {
    if (it.quien !== q && it.con !== q) return [];
    for (let fr = it.en; fr <= it.en + 10; fr++) {
      const ac = ajusteEn(fr)[q]?.accion;
      if (ac) {
        const decl = [...(datos.acciones[q] ?? [])].map((a) => ({...a, f0: R(a.t)})).filter((a) => a.f0 <= it.fin).sort((a, b) => a.f0 - b.f0).pop();
        return [{f: fr, accion: ac}, {f: it.fin, accion: decl?.accion ?? ('reposo' as const)}];
      }
    }
    return [];
  });

  // cámara: planos (zoom y encuadre) + golpes declarados + golpe suave en cada cambio de turno
  const golpes = (datos.golpes ?? []).map((g) => ({f: R(g.t), fuerza: g.fuerza ?? 1}));
  for (const e of datos.elementos) if (e.tipo === 'fx' && e.fx === 'temblor') golpes.push({f: R(e.desde), fuerza: e.fuerza ?? 1.4});
  if (datos.golpe_cada_turno) L.slice(1).forEach((x) => {
    if (!golpes.some((g) => Math.abs(g.f - x.f0) < 8)) golpes.push({f: x.f0, fuerza: datos.golpe_cada_turno!});
  });
  let sacudida = {s: 1, x: 0, y: 0};
  for (const g of golpes) { const c = golpe(f, g.f, g.fuerza); sacudida = {s: sacudida.s * c.s, x: sacudida.x + c.x, y: sacudida.y + c.y}; }
  const encuadre = (pl: {zoom: number; quien?: Quien; x?: number; y?: number}) => {
    const z = Math.max(1, pl.zoom);
    let cx = pl.x ?? 540, cy = pl.y ?? 960;
    // la cara queda en el tercio bajo (≈ y 1290 en pantalla) para que el subtítulo (y ≈ 880) no la tape
    if (pl.quien) { const p = pos(pl.quien); cx = p.x; cy = p.cab - 330 / z; }
    cx = Math.min(Math.max(cx, 540 / z), 1080 - 540 / z);
    cy = Math.min(Math.max(cy, 960 / z), 1920 - 960 / z);
    return {z, cx, cy};
  };
  let cam = {z: 1, cx: 540, cy: 960};
  let latigo = {x: 0, blur: 0};
  for (const pl of (datos.planos ?? []).map((p) => ({...p, f0: R(p.t)})).sort((a, b) => a.f0 - b.f0)) {
    if (f < pl.f0) break;
    const destino = encuadre(pl);
    const t = pl.corte || pl.latigo ? 1 : spring({frame: f - pl.f0, fps, config: {damping: 18, stiffness: 70}});
    if (pl.latigo) {
      const a = f - pl.f0, q = Math.max(0, 1 - a / 9) ** 2, dir = destino.cx >= cam.cx ? 1 : -1;
      latigo = {x: dir * 420 * q, blur: 26 * q};
    }
    cam = {z: cam.z + (destino.z - cam.z) * t, cx: cam.cx + (destino.cx - cam.cx) * t, cy: cam.cy + (destino.cy - cam.cy) * t};
    if (pl.a) { // paneo / dolly: viaje lineal (suavizado) del encuadre al de «a»
      const fin = encuadre({zoom: pl.a.zoom ?? pl.zoom, quien: pl.a.quien, x: pl.a.x ?? (pl.a.quien ? undefined : destino.cx), y: pl.a.y ?? (pl.a.quien ? undefined : destino.cy)});
      const u = interpolate(f - pl.f0, [0, pl.a.dur ?? 60], [0, 1], {...cl, easing: (v) => v * v * (3 - 2 * v)});
      cam = {z: cam.z + (fin.z - cam.z) * u, cx: cam.cx + (fin.cx - cam.cx) * u, cy: cam.cy + (fin.cy - cam.cy) * u};
    }
  }
  let mano = {x: 0, y: 0, r: 0};
  if (tomas.length) {
    cam = camaraTomas(tomas, f, (q) => pos(q), fps).cam;
    const mv = toma ? (Array.isArray(toma.mov) ? toma.mov : toma.mov ? [toma.mov] : []) : [];
    if (mv.includes('mano') || toma?.angulo === 'subjetivo' || toma?.angulo === 'hombro') mano = camaraEnMano(f, toma?.amplitud ?? 1);
  }
  const camara = `translate(${540 - cam.z * cam.cx}px, ${960 - cam.z * cam.cy}px) scale(${cam.z})`;
  const temblor = `translate(${sacudida.x + latigo.x + mano.x}px, ${sacudida.y + mano.y}px) scale(${sacudida.s * (mano.x || mano.y ? 1 + 0.03 * (toma?.amplitud ?? 1) : 1)})${mano.r ? ` rotate(${mano.r}deg)` : ''}`;
  // luz, atmósfera, etalonaje y relámpagos (solo si el episodio los declara)
  const grado = gradoEn(datos.grado, R, f);
  const relampago = relampagoEn(datos.relampagos, R, f);
  const luzC = luzEn(datos.luz_cine, R, f);
  const atm = atmosferaEn(datos.atmosfera, R, f);
  const filtroMundo = filtroGrado(grado, 1 + 0.9 * relampago);
  const angulo = toma?.angulo && toma.angulo !== 'normal' ? transformAngulo(toma.angulo) : '';
  const texturas = texturasUsadas(datos);

  const visibles = datos.elementos.map((e, j) => {
    const en = R(e.desde);
    const fin = e.hasta ? R(e.hasta) : finPorDefecto(e.desde, lineas, durationInFrames);
    return {e, j, en, fin, vivo: f >= en && f < fin, mundo: (e.capa ?? (MUNDO.has(e.tipo) && !(e.tipo === 'fx' && FX_PANTALLA.has(e.fx)) ? 'mundo' : 'pantalla')) === 'mundo'};
  }).filter((x) => x.vivo);
  const ctx: Ctx = {R, datos, pos, tm, suelo, cam, quienes: reparto.map(([q]) => q)};
  const pinta = (x: typeof visibles[number], filtro?: 'lejos' | 'cerca') => (
    <Pieza key={`${x.j}${filtro ?? ''}`} e={x.e} f={f} en={x.en} fin={x.fin} c={filtro ? {...ctx, filtro} : ctx} />);
  const delante = (x: typeof visibles[number]) => DELANTE.has(x.e.tipo) || ((x.e.tipo === 'emu' || x.e.tipo === 'ola' || x.e.tipo === 'rayo' || x.e.tipo === 'hipopotamo') && !!x.e.delante)
    || !!(x.e as {delante?: boolean}).delante;
  const enCamion = visibles.some((x) => x.e.tipo === 'camion');

  // portales: absorben a las mascotas (encogen y giran hacia el centro) y las escupen después (vuelven a caer)
  const portales = datos.elementos.flatMap((e) => (e.tipo === 'portal' ? [e] : []));
  const sucesos = portales.flatMap((e) => [
    ...(e.absorbe ? [{f: R(e.absorbe), tipo: 'absorbe' as const, x: e.x, y: e.y}] : []),
    ...(e.escupe ? [{f: R(e.escupe), tipo: 'escupe' as const, x: e.x, y: e.y}] : []),
  ]).sort((a, b) => a.f - b.f);
  const ultimo = [...sucesos].reverse().find((s) => s.f <= f);
  const destellos = sucesos.map((s) => (s.tipo === 'absorbe' ? s.f + 14 : s.f));
  // gags de reacción: el último que esté en curso para cada mascota
  const gags = datos.elementos.flatMap((e) => (e.tipo === 'gag' ? [{...e, en: R(e.desde), fin: e.hasta ? R(e.hasta) : R(e.desde) + DUR_GAG[e.gag]}] : []));
  const gagDe = (q: Quien): GagActivo | undefined => {
    let g: GagActivo | undefined;
    for (const x of gags) if (x.quien === q && f >= x.en && f < x.fin) g = {gag: x.gag, a: f - x.en, dur: x.fin - x.en, objeto: x.objeto};
    return g;
  };
  const trajeDe = (q: Quien) => {
    let t: string | undefined;
    for (const x of (datos.reparto[q]?.trajes ?? []).map((v) => ({...v, f0: R(v.t)})).sort((a, b) => a.f0 - b.f0)) if (x.f0 <= f) t = x.traje;
    return t && t !== 'ninguno' ? (t as Traje) : undefined;
  };

  // decorados: el último mundo que haya empezado (fundido de 6 fotogramas); «estudio» es el fondo de color de siempre
  const capasMundo = (mundos.length ? mundos : [{tipo: 'estudio' as TipoMundo, f0: 0, luz: undefined as Luz | undefined}]).map((m, j, arr) => {
    const sig = arr[j + 1];
    const op = (j === 0 ? 1 : interpolate(f, [m.f0, m.f0 + 6], [0, 1], cl)) * (sig ? interpolate(f, [sig.f0, sig.f0 + 6], [1, 0], cl) : 1);
    return {m, op};
  }).filter((x) => x.op > 0);

  // escenarios: el último que haya empezado, con fundido de 12 fotogramas desde el anterior
  const escs = (datos.escenarios ?? []).map((e) => ({tipo: e.tipo, f0: R(e.t)})).sort((a, b) => a.f0 - b.f0);
  const capasEsc: {tipo: TipoEscenario; op: number}[] = [];
  escs.forEach((e, j) => {
    const sig = escs[j + 1];
    const op = interpolate(f, [e.f0, e.f0 + 12], [0, 1], cl) * (sig ? interpolate(f, [sig.f0, sig.f0 + 12], [1, 0], cl) : 1);
    if (op > 0 && e.tipo !== 'ninguno') capasEsc.push({tipo: e.tipo as TipoEscenario, op});
  });
  const color = f < L[0].f0 ? colorDe(L[0].quien) : colorDe(l.quien);
  // vestuario y luz (vestuario_episodio.tsx): solo si el episodio declara las claves nuevas
  const vest: Partial<Record<Quien, VestEp | undefined>> = {};
  for (const [q] of reparto) vest[q] = vestuarioDe(datos, R, q, f);
  const luces = lucesDe(datos).map((x) => ({x, op: opLuz(x, R, f, durationInFrames)})).filter((x) => x.op > 0);
  const oscuro = luces.find((x) => x.x.tipo === 'oscuro');
  const fuentes: FuenteLuz[] = oscuro ? fuentesBrasil(visibles, R, f, pos) : [];
  const mascotasLuz: {x: number; y: number; r: number}[] = [];
  if (oscuro) for (const [q] of reparto) {
    const p = pos(q), e = p.esc;
    mascotasLuz.push({x: p.x, y: p.cab + 120 * e, r: 330 * e});
  }
  const mirada = (q: Quien): boolean | undefined => {
    if (!toma) return undefined;
    if (toma.hacia && toma.quien === q) return xDe(toma.hacia) < xDe(q);
    if (toma.miran && toma.miran !== q) return xDe(toma.miran) < xDe(q);
    return undefined;
  };
  // tomas 3D (Blender): cada una dura hasta la siguiente
  const planos3d = (datos.planos3d ?? []).map((p) => ({...p, f0: R(p.t)})).sort((a, b) => a.f0 - b.f0)
    .map((p, k, arr) => ({...p, f1: arr[k + 1]?.f0 ?? durationInFrames}));
  // planos pintados (2D «pintura»): igual que los 3D, pero dibujados aquí por código; las mascotas de dentro hablan con su voz
  const pintados = (datos.pintados ?? []).map((p) => ({...p, f0: R(p.t)})).sort((a, b) => a.f0 - b.f0)
    .map((p, k, arr) => ({...p, f1: arr[k + 1]?.f0 ?? durationInFrames}));
  const en3d = [...planos3d, ...pintados].some((p) => f >= p.f0 && f < p.f1);
  const temas = (datos.estudio ?? []).map((x) => ({tema: x.tema, f0: R(String(x.t)), f1: x.hasta ? R(String(x.hasta)) : Infinity}))
    .filter((x) => x.tema !== 'ninguno' && f >= x.f0 && f < x.f1);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: temblor, filter: latigo.blur > 0.5 ? `blur(${latigo.blur}px)` : undefined}}>
        {planos3d.map((p, k) => (
          <Sequence key={k} from={p.f0} durationInFrames={p.f1 - p.f0} name={`3D ${p.archivo}`}>
            <OffthreadVideo src={staticFile(p.archivo)} trimBefore={Math.round((p.ini ?? 0) * fps)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>))}
        {pintados.map((p, k) => (
          <Sequence key={`p${k}`} from={p.f0} durationInFrames={p.f1 - p.f0} name={`2D ${p.plano}`}>
            <PlanoPintado plano={p.plano} dur={p.f1 - p.f0} voz={Object.fromEntries((['chispa', 'topo', 'bit'] as const).map((q) =>
              [q, {visemas: visemas?.[q]?.slice(p.f0, p.f1), envolvente: (envolventes[q] ?? []).slice(p.f0, p.f1)}]))} />
          </Sequence>))}
        {!en3d && <AbsoluteFill style={angulo ? {transform: angulo, transformOrigin: ORIGEN_ANGULO[toma!.angulo!] ?? '50% 50%'} : undefined}>
        <AbsoluteFill style={{transformOrigin: '0 0', transform: camara, filter: filtroMundo}}>
          {capasMundo.map(({m, op}, j) => (
            <AbsoluteFill key={j} style={{opacity: op}}>
              {m.tipo === 'estudio'
                ? <><Fondo color={color} noche={noche} suelo={suelo} escenarios={capasEsc} />
                  {temas.map((x) => <EstudioVestido key={x.tema} tema={x.tema as TemaEstudio} f={f} suelo={suelo} op={x.f0 <= 0 ? 1 : interpolate(f, [x.f0, x.f0 + 8], [0, 1], cl)} />)}</>
                : m.tipo === 'selva_amazonica'
                ? <SelvaAmazonica cam={cam} f={f} tm={tm(f)} suelo={suelo} scroll={scroll} agua={'agua' in m ? m.agua : undefined} campamento={'campamento' in m ? m.campamento : false} />
                : m.tipo === 'barrio_brasil'
                ? <BarrioBrasil cam={cam} f={f} tm={tm(f)} suelo={suelo} luz={m.luz ?? 'dia'} apagon={'apagon' in m ? !!m.apagon : false} />
                : m.tipo === 'casa_brasil'
                ? <CasaBrasil cam={cam} f={f} tm={tm(f)} suelo={suelo} luz={m.luz ?? 'dia'} />
                : m.tipo === 'cielo_tormenta'
                ? <CieloTormenta cam={cam} f={f} tm={tm(f)} scroll={scroll} />
                : m.tipo === 'valdivia'
                ? <Valdivia luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} />
                : m.tipo === 'pantano'
                ? <Pantano luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} />
                : m.tipo === 'ciudad'
                ? <Ciudad luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} apagon={'apagon' in m ? m.apagon : false} nieve={'nieve' in m ? m.nieve : false} />
                : m.tipo === 'pueblo'
                ? <Pueblo luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} />
                : m.tipo === 'estepa'
                ? <Estepa luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} />
                : m.tipo === 'rio'
                ? <Rio luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} />
                : m.tipo === 'bosque'
                ? <Bosque luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} />
                : MUNDOS_GENERICOS.has(m.tipo)
                ? <EscenarioGenerico tipo={m.tipo as MundoGenerico} luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} />
                : <Decorado tipo={m.tipo as TipoMundo} luz={m.luz ?? 'dia'} scroll={scroll} cx={cam.cx} f={f} suelo={suelo} />}
            </AbsoluteFill>
          ))}
          {atm && <AtmosferaFondo a={atm} cam={cam} tm={tm(f)} suelo={suelo} />}
          {luzC && luzC.sombra > 0 && <SombrasProyectadas luz={luzC} pies={reparto.filter(([q]) => !profs[q]?.oculto && f >= (datos.reparto[q]?.aparece ? R(datos.reparto[q]!.aparece!) : 0))
            .map(([q]) => ({x: xDe(q), y: suelo - lift(q), esc: escDe(q)}))} />}
          {visibles.filter((x) => x.mundo && !delante(x)).map((x) => pinta(x, x.e.tipo === 'bandada' || (x.e.tipo === 'prop' && x.e.lleva?.length) ? 'lejos' : undefined))}
          {[...reparto].sort((a, b) => (AJ[a[0]]?.z ?? 0) - (AJ[b[0]]?.z ?? 0)).map(([q, p]) => {
            if (AJ[q]?.oculto || profs[q]?.oculto || toma?.hombro === q || (toma?.angulo === 'subjetivo' && toma.quien === q)) return null;
            const primera = L.find((x) => x.quien === q);
            const aparece = p.aparece ? R(p.aparece) : (primera ? primera.f0 - 8 : 0);
            if (f < aparece) return null;
            const acciones: MarcaAccion[] = [{f: aparece, accion: 'entra'},
              ...sucesos.filter((s) => s.tipo === 'escupe' && s.f > aparece).map((s) => ({f: s.f, accion: 'entra' as const})),
              ...(datos.acciones[q] ?? []).map((a) => ({f: R(a.t), accion: a.accion, mira: a.mira, objeto: a.objeto})), ...marcasInteraccion(q), ...marcasMontado(q)];
            const habla = l.quien === q && f <= l.f1 + 6;
            const x = xDe(q), e = escDe(q);
            let tr = '';
            if (ultimo?.tipo === 'absorbe') {
              const t = interpolate(f - ultimo.f, [0, 14], [0, 1], {...cl, easing: (v) => v * v});
              if (t >= 1) return null;
              const cy = suelo - 200 * e;
              tr = `translate(${(ultimo.x - x) * t}px, ${(ultimo.y - cy) * t}px) rotate(${t * 540}deg) scale(${1 - t})`;
              tr = `translate(${x}px, ${cy}px) ${tr} translate(${-x}px, ${-cy}px)`;
            }
            const bote = enCamion ? botesCamion(tm(f)) : 0;
            const mv = movDe(q, f), aj = AJ[q];
            const alto = altoDe(q), giro = giroDe(q);
            const extra = alto || giro !== 1 || aj?.extra || Object.keys(mv.extra).length
              ? {...mv.extra, alto, sx: giro * (aj?.extra?.sx ?? 1), incl: (mv.extra.incl ?? 0) + (aj?.extra?.incl ?? 0),
                sq: (mv.extra.sq ?? 0) + (aj?.extra?.sq ?? 0), dx: (mv.extra.dx ?? 0) + (aj?.extra?.dx ?? 0)} : undefined;
            const m = (
              <Muneco key={q} diseno={DISENOS[q]} id={`ep${q}`} acciones={acciones} envolvente={envolventes[q] ?? []} visemas={visemas?.[q]}
                x={x} y={suelo - lift(q) + (habla ? 20 : 0) + bote} escala={e} espejo={mirada(q) ?? espejoEn(q, f)} traje={vest[q] ? undefined : trajeDe(q)} gag={gagDe(q)}
                loco={aj?.accion ? undefined : mv.loco} extra={extra} vestuario={vest[q]} />
            );
            const fil = [filtroProfundidad(profs[q]?.p ?? 0), filtroRim(luzC, cam.z)].filter(Boolean).join(' ');
            const mf = fil ? <AbsoluteFill key={q} style={{filter: fil}}>{m}</AbsoluteFill> : m;
            return tr ? <AbsoluteFill key={q} style={{transformOrigin: '0 0', transform: tr}}>{mf}</AbsoluteFill> : mf;
          })}
          {visibles.filter((x) => x.mundo && delante(x)).map((x) => pinta(x))}
          {visibles.filter((x) => x.mundo && (x.e.tipo === 'bandada' || (x.e.tipo === 'prop' && x.e.lleva?.length))).map((x) => pinta(x, 'cerca'))}
          {oscuro && <OscuridadFocos f={f} op={oscuro.op} nivel={oscuro.x.nivel} ver={oscuro.x.ver} ids={reparto.map(([q]) => `ep${q}`)}
            escala={Object.fromEntries(reparto.map(([q]) => [`ep${q}`, escDe(q)]))} apunta={Object.fromEntries(reparto.map(([q]) => [`ep${q}`, vest[q]?.apunta]))}
            mascotas={mascotasLuz} extra={fuentes} />}
        </AbsoluteFill>
        </AbsoluteFill>}
        {toma?.borroso && <Borroso f={f} en={toma.f0} />}
        {atm && <AtmosferaDelante a={atm} cam={cam} tm={tm(f)} suelo={suelo} />}
        <PrimerTermino ms={datos.primer_termino} r={R} f={f} tm={tm(f)} cam={cam} />
        {toma?.hombro && datos.reparto[toma.hombro] && (() => {
          const h = toma.hombro!, izq = toma.quien ? pos(toma.quien).x * cam.z - (cam.cx * cam.z - 540) >= 540 : true;
          return <AbsoluteFill style={{filter: 'brightness(0.32) saturate(0.6)'}}>
            <Muneco diseno={DISENOS[h]} id={`hombro${h}`} acciones={[{f: 0, accion: 'reposo'}]} envolvente={[]} x={izq ? 130 : 950} y={2330}
              escala={1.55} espejo={!izq} vestuario={vest[h]} />
          </AbsoluteFill>;
        })()}
        {luzC && <CapaLuz luz={luzC} />}
        {grado && <CapaGrado g={grado} f={f} />}
        <CapaRelampago v={relampago} />
        {luces.map(({x, op}, k) => (x.tipo === 'alarma' ? <Alarma key={k} f={f + (x.fase ?? 0)} op={op} nivel={x.nivel} />
          : x.tipo === 'selva' ? <LuzSelva key={k} f={f} op={op} nivel={x.nivel} /> : x.tipo === 'agua' ? <LuzAgua key={k} f={f} op={op} nivel={x.nivel} /> : null))}
        {visibles.filter((x) => !x.mundo && x.e.tipo !== 'transicion').map((x) => pinta(x))}
        <Bandas t={bandas} />
        {f <= l.f1 + 8 && f >= l.f0 - 3 && (
          <Subtitulo f={f} texto={l.texto} quien={datos.nombres === false ? '' : l.quien} color={COLOR_NOMBRE[l.quien]} f0={l.f0} f1={l.f1} y={datos.subtitulos_y ?? 880}
            palabras={l.palabras} sombra={datos.subtitulos_sombra} corte={datos.subtitulos_corte} />
        )}
      </AbsoluteFill>
      {visibles.filter((x) => x.e.tipo === 'transicion').map((x) => pinta(x))}
      {destellos.map((d) => <Destello key={d} f={f} en={d} />)}
      {texturas.length > 0 && <PrecargaCine texturas={texturas} />}
      <Audio src={staticFile(datos.voz)} />
    </AbsoluteFill>
  );
};
