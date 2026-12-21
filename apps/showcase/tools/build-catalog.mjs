import { nova } from '@semantic-components/styles/nova';
import { createHash } from 'node:crypto';
import {
  mkdirSync,
  readFileSync,
  readdirSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

// Index the exported components, including their reviewed names and actual defaults.
// Only the small name index is needed to search. Load SVGs in batches on demand.
const output = 'apps/showcase/public/catalog';
const chunkSize = 128;
const read = (file) => readFileSync(file, 'utf8');
const entries = [];
const files = new Set(['index.json']);
// Keep the first gallery page in one request. The rest follow the export order.
const featured =
  'house search heart star user settings bell camera mail calendar clock cloud download folder image music bookmark check circle-check globe map-pin lock key message-circle send share-2 link trash-2 pencil plus-circle sun moon zap flame sparkles layers box gift shopping-cart coffee apple flower-2 feather mountain compass plane bike car smile rocket palette headphones mic phone laptop watch award book-open briefcase code-xml'.split(
    ' ',
  );
mkdirSync(output, { recursive: true });

// Give Tailwind just the Semantic Components variants that the explorer uses.
// Scanning the whole preset would also ship styles for editors, charts, etc.
const classes = [
  nova.input,
  nova.kbd,
  nova.backdrop,
  ...Object.values(nova.nativeSelect),
  ...Object.values(nova.dialog),
  ...Object.values(nova.slider),
  ...['default', 'outline', 'ghost'].flatMap((variant) =>
    ['default', 'icon', 'icon-sm'].map((size) =>
      nova.button({ variant, size }),
    ),
  ),
];
writeFileSync(join(output, 'semantic.txt'), classes.join('\n'));

function preview(file) {
  const code = read(file);
  const name = code.match(/export class Si(\w+)Icon\b/)?.[1];
  const template = code.match(/template:\s*\x60([^\x60]+)\x60/)?.[1];
  if (!name || !template || !code.includes('svg[si' + name + 'Icon]')) {
    throw new Error('Unrecognized icon component in ' + file);
  }
  const attributes = {};
  for (const [, key, value] of code.matchAll(
    /readonly (viewBox|fill|stroke|strokeWidth|strokeLinejoin|strokeLinecap)\s*=\s*input<[^>]+>\(\s*'([^']+)'/g,
  )) {
    attributes[
      key.replace(/^stroke([A-Z])/, (_, c) => 'stroke-' + c.toLowerCase())
    ] = value;
  }
  if (!attributes.viewBox) throw new Error('No viewBox in ' + file);
  const body = template
    .replace(/<(\/?)svg:/g, '<$1')
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replaceAll('xlink:href=', 'href=')
    .trim()
    .replace(/\s*\r?\n\s*/g, ' ');
  if (
    !body ||
    /<(script|foreignObject)\b|\son\w+=|(?:href|src)="(?!#)/i.test(body)
  ) {
    throw new Error('Unexpected artwork in ' + file);
  }
  return { name, art: { attributes, body } };
}

for (const lib of readdirSync('libs')) {
  if (lib === 'nx-generators') continue;
  const root = join('libs', lib);
  const pkg = JSON.parse(read(join(root, 'package.json')));
  const version = pkg.description.split(' v').at(-1);
  function visit(folder, variant) {
    for (const dir of readdirSync(folder, { withFileTypes: true })) {
      if (!dir.isDirectory()) continue;
      if (dir.name !== 'src') {
        visit(
          join(folder, dir.name),
          [variant, dir.name].filter(Boolean).join('/'),
        );
        continue;
      }
      const src = join(folder, 'src');
      const exports = [
        ...read(join(src, 'index.ts')).matchAll(
          /export \* from '\.\/icons\/([^']+)'/g,
        ),
      ];
      if (!exports.length) continue;
      if (lib === 'lucide-icons') {
        const rank = new Map(featured.map((name, i) => [name + '-icon', i]));
        exports.sort(
          (a, b) => (rank.get(a[1]) ?? Infinity) - (rank.get(b[1]) ?? Infinity),
        );
      }
      const names = [],
        chunks = [];
      for (let i = 0; i < exports.length; i += chunkSize) {
        const art = exports.slice(i, i + chunkSize).map(([, file]) => {
          const icon = preview(join(src, 'icons', file + '.ts'));
          names.push(icon.name);
          return icon.art;
        });
        const json = JSON.stringify(art);
        const id = createHash('sha256').update(json).digest('hex').slice(0, 20);
        files.add(id + '.json');
        writeFileSync(join(output, id + '.json'), json);
        chunks.push(id);
      }
      entries.push({ lib, variant, version, names, chunks });
    }
  }
  visit(root, '');
}
writeFileSync(
  join(output, 'index.json'),
  JSON.stringify({ entries, chunkSize }),
);
for (const file of readdirSync(output)) {
  if (/^[a-f0-9]{20}\.json$/.test(file) && !files.has(file))
    unlinkSync(join(output, file));
}
console.log(
  'Indexed',
  entries.reduce((sum, e) => sum + e.names.length, 0),
  'components across',
  entries.length,
  'entry points.',
);
