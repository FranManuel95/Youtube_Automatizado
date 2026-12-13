import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const out = process.argv[2];
const frac = Number(process.argv[3] ?? 0.6);
const B = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const lt = JSON.parse(fs.readFileSync(path.join(root, 'public/piloto-01/linea_tiempo.json')));
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts')});
const comp = await selectComposition({serveUrl, id: 'Piloto01', browserExecutable: B});
const ids = process.argv[4] ? process.argv[4].split(',').map(Number) : lt.escenas.map((e) => e.id);
for (const e of lt.escenas.filter((e) => ids.includes(e.id))) {
  const frame = Math.round((e.inicio + (e.fin - e.inicio) * frac) * 30);
  await renderStill({composition: comp, serveUrl, frame, output: path.join(out, `e${String(e.id).padStart(2, '0')}.png`), browserExecutable: B, scale: 0.5});
  console.log('ok', e.id, frame);
}
