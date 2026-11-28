// Writes the icon browser's data into public/data, read by the page in the browser:
//   icons.json           every icon: export name, tag, set and variant, without its SVG
//   svg/<route>.json     the SVGs of one route by tag, fetched when the route is first shown
//   samples/<set>.json   48 icons of a set for its page
// and src/generated/set-stats.json, the icon count of each set and variant.
// Built from @fluixi-icons/elements, whose route modules hold each icon's tag and SVG.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
// The package root resolves to dist/index.js: its folder holds the route modules.
const dist = path.dirname(require.resolve('@fluixi-icons/elements'));
const out = path.join(here, '..', 'public', 'data');
const sets = JSON.parse(fs.readFileSync(path.join(here, '..', 'src', 'lib', 'sets.json'), 'utf8'));

/** Route folders holding definitions, not the barrels that re-export a set's variants. */
function leafRoutes(dir, prefix = '') {
  const routes = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const route = prefix ? `${prefix}/${entry.name}` : entry.name;
    const index = path.join(dir, entry.name, 'index.js');
    if (fs.existsSync(index) && !fs.readFileSync(index, 'utf8').startsWith('export *')) routes.push(route);
    routes.push(...leafRoutes(path.join(dir, entry.name), route));
  }
  return routes;
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'svg'), { recursive: true });

const routes = leafRoutes(dist).sort();
const icons = [];
for (const [r, route] of routes.entries()) {
  const definitions = await import(pathToFileURL(path.join(dist, route, 'index.js')).href);
  const byTag = {};
  for (const [name, { tag, svg }] of Object.entries(definitions)) {
    icons.push([name, tag, r]);
    byTag[tag] = svg;
  }
  fs.writeFileSync(path.join(out, 'svg', `${route.replace(/\//g, '__')}.json`), JSON.stringify(byTag));
}

const index = {
  sets: sets.map(({ id, name, license }) => ({ id, name, license })),
  routes: routes.map((route) => {
    const [set, ...variant] = route.split('/');
    return { route, set, variant: variant.join('/'), file: `${route.replace(/\//g, '__')}.json` };
  }),
  icons,
};
fs.writeFileSync(path.join(out, 'icons.json'), JSON.stringify(index));

// Per set, for its page: icons per variant, and a first screen of icons with their SVGs.
const stats = {};
fs.mkdirSync(path.join(out, 'samples'), { recursive: true });
for (const { id } of sets) {
  const own = index.routes.map((route, r) => ({ ...route, r })).filter((route) => route.set === id);
  const counts = own.map((route) => ({ variant: route.variant, count: icons.filter((icon) => icon[2] === route.r).length }));
  stats[id] = { total: counts.reduce((sum, { count }) => sum + count, 0), variants: counts };
  const first = own[0];
  if (!first) continue;
  const svgs = JSON.parse(fs.readFileSync(path.join(out, 'svg', first.file), 'utf8'));
  // Spread across the alphabet: the first icons of a set are often all digits or arrows.
  const all = Object.entries(svgs);
  const step = Math.max(1, Math.floor(all.length / 48));
  const sample = Object.fromEntries(all.filter((_, i) => i % step === 0).slice(0, 48));
  fs.writeFileSync(path.join(out, 'samples', `${id}.json`), JSON.stringify(sample));
}
fs.mkdirSync(path.join(here, '..', 'src', 'generated'), { recursive: true });
fs.writeFileSync(path.join(here, '..', 'src', 'generated', 'set-stats.json'), JSON.stringify(stats, null, 2) + '\n');
console.log(`icon data: ${icons.length} icons in ${routes.length} routes`);
