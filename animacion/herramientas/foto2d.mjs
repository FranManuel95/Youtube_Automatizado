// Fotogramas sueltos de una composición, muy rápido: empaqueta sin copiar public/ (sirve para planos que no usan archivos).
// Uso: node herramientas/foto2d.mjs COMPOSICION "f1,f2" CARPETA_SALIDA [escala=0.5] [props-json]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {navegador} from './navegador.mjs';
const [id, lista, salida, escala = '0.5', props = '{}'] = process.argv.slice(2);
const vacia = fs.mkdtempSync(path.join(os.tmpdir(), 'pub-')), paquete = fs.mkdtempSync(path.join(os.tmpdir(), 'paq-'));
const B = navegador() ?? undefined, inputProps = JSON.parse(props);
const serveUrl = await bundle({entryPoint: path.join(process.cwd(), 'src/index.ts'), publicDir: vacia, outDir: paquete});
const comp = await selectComposition({serveUrl, id, browserExecutable: B, inputProps});
fs.mkdirSync(salida, {recursive: true});
for (const f of lista.split(',').map(Number)) {
  const t = Date.now();
  await renderStill({composition: comp, serveUrl, frame: f, inputProps, output: path.join(salida, `${String(f).padStart(4, '0')}.png`), browserExecutable: B, scale: Number(escala), timeoutInMilliseconds: 120000});
  console.log(f, `${((Date.now() - t) / 1000).toFixed(1)} s`);
}
for (const d of [vacia, paquete]) fs.rmSync(d, {recursive: true});
