// Rewrites the '/__P__' base marker into relative paths after the build.
import fs from 'node:fs';
import path from 'node:path';
const D = new URL('./dist/', import.meta.url).pathname;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(D).filter((f) => /\.(html|css|js|mjs)$/.test(f))) {
  let s = fs.readFileSync(f, 'utf8');
  if (!s.includes('/__P__')) continue;
  s = f.endsWith('.css') ? s.replaceAll('/__P__/a/', './').replaceAll('/__P__/', '../').replaceAll('/__P__', '..') : s.replaceAll('/__P__/', './').replaceAll('/__P__', '.');
  fs.writeFileSync(f, s);
}
console.log('relinked');
