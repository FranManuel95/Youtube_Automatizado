// Anclas de tiempo de la plantilla de escenas (escenas.json). Misma semántica que herramientas/anclas.py.
//   {"t": 3.2}                     → segundo absoluto
//   {"f": 7}                       → inicio de la frase 7     {"f": 7, "fin": true} → su final
//   {"f": 7, "p": "revienta"}      → inicio de la 1.ª palabra de la frase 7 que case con la regex (sin tildes, minúsculas)
//   {"f": 7, "p": "...", "fin": true} → final de esa palabra
//   {"total": true}                → final del vídeo (duración de la voz + cola)
//   "s": desplazamiento en segundos (puede ser negativo); "k": fotogramas extra
import type {PalabrasShort} from './Subtitulos';

export type Ancla = {t?: number; f?: number; p?: string; fin?: boolean; total?: boolean; s?: number; k?: number};
export type FraseLT = {i: number; texto: string; inicio: number; fin: number};

export const esAncla = (x: unknown): x is Ancla =>
  !!x && typeof x === 'object' && !Array.isArray(x) && ('t' in x || 'f' in x || 'total' in x);

const normal = (w: string) => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const segundos = (a: Ancla, frases: FraseLT[], palabras: PalabrasShort | undefined, total: number): number => {
  let t = 0;
  if (a.total) t = total;
  else if (a.t !== undefined) t = a.t;
  else if (a.f !== undefined) {
    const fr = frases[a.f];
    if (!fr) throw new Error(`ancla: no existe la frase ${a.f}`);
    t = a.fin ? fr.fin : fr.inicio;
    if (a.p) {
      const re = new RegExp(a.p, 'i');
      const w = palabras?.frases.find((x) => x.i === a.f)?.palabras.find((x) => re.test(normal(x.w)));
      if (!w) throw new Error(`ancla: «${a.p}» no está en la frase ${a.f}`);
      t = a.fin ? w.fin : w.ini;
    }
  }
  return t + (a.s ?? 0);
};

export const fotograma = (a: Ancla, frases: FraseLT[], palabras: PalabrasShort | undefined, total: number, fps: number) =>
  Math.round(segundos(a, frases, palabras, total) * fps) + (a.k ?? 0);
