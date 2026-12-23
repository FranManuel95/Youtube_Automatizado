// Fotos sueltas de varios planos pintados con UN solo empaquetado y 3 a la vez (≈ 1-2 s por foto).
// Uso (desde animacion/): node herramientas/fotos_planos.mjs CARPETA ESCALA plano:dur:f1,f2 [plano:dur:f1…]
//   node herramientas/fotos_planos.mjs /tmp/a 0.3 nia_f0:35:0,20 nia_cara:40:5,30
// Después: python3 herramientas/hoja_planos.py /tmp/a /tmp/a.png 4 nia_f0 nia_cara   (hoja para mirarlas juntas)
// `dur` = fotogramas que dura el plano en el vídeo (columna «Fotogramas» de planificacion.md). Máximo cómodo: 10-12 fotos por orden.
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {navegador} from './navegador.mjs';
const [salida, escala, ...planos] = process.argv.slice(2);
if (!planos.length) { console.error('Uso: node herramientas/fotos_planos.mjs CARPETA ESCALA plano:dur:f1,f2 …'); process.exit(2); }
const B = navegador() ?? undefined;
const vacia = fs.mkdtempSync(path.join(os.tmpdir(), 'pub-')), paquete = fs.mkdtempSync(path.join(os.tmpdir(), 'paq-'));
let fallos = 0;
try {
  const serveUrl = await bundle({entryPoint: path.join(process.cwd(), 'src/index.ts'), publicDir: vacia, outDir: paquete});
  fs.mkdirSync(salida, {recursive: true});
  const tareas = planos.flatMap((q) => { const [plano, dur, fs_] = q.split(':'); return fs_.split(',').map((f) => ({plano, dur: Number(dur), f: Number(f)})); });
  const uno = async () => {
    while (tareas.length) {
      const {plano, dur, f} = tareas.shift(), t = Date.now(), inputProps = {plano, dur};
      try {
        const composition = await selectComposition({serveUrl, id: 'PlanoPintado', browserExecutable: B, inputProps});
        await renderStill({composition, serveUrl, frame: f, inputProps, output: path.join(salida, `${plano}_${String(f).padStart(3, '0')}.png`), browserExecutable: B, scale: Number(escala), timeoutInMilliseconds: 120000});
        console.log(plano, f, `${((Date.now() - t) / 1000).toFixed(1)} s`);
      } catch (e) { fallos++; console.log('ERROR', plano, f, String(e).slice(0, 400)); }
    }
  };
  await Promise.all([uno(), uno(), uno()]);
} finally {
  for (const d of [vacia, paquete]) fs.rmSync(d, {recursive: true, force: true});
}
process.exit(fallos ? 1 : 0);
