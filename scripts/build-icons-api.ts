/**
 * build-icons-api.ts
 *
 * Assembles the @fluixi-icons/icons umbrella package from the individual
 * @fluixi-icons/icon-* packages. For each library it produces:
 *
 *   dist/{lib}/index.js     : named SVG string exports (tree-shakeable)
 *   dist/{lib}/index.d.ts   : TypeScript declarations
 *   dist/{lib}/sprite.svg   : SVG sprite sheet
 *   dist/{lib}/manifest.json: icon-id → viewBox map
 *   dist/{lib}/registry.js  : standalone CDN/IIFE bundle for this set
 *                              (the ./{lib}/cdn export aliases this same file)
 *
 * Plus:
 *   dist/index.js           : re-exports every set's barrel
 *   dist/all/manifest.json  : every set's manifest, keyed by set
 *
 * Usage:
 *   import { LuActivity }       from '@fluixi-icons/icons/lucide'
 *   import { TrAccessible }     from '@fluixi-icons/icons/tabler/filled'
 *   import spriteUrl            from '@fluixi-icons/icons/lucide/sprite.svg'
 *   import '@fluixi-icons/icons/lucide/registry'   // self-registers web components
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname  = path.dirname(fileURLToPath(import.meta.url));
const ROOT       = path.resolve(__dirname, "..");
const ICONS_DIR  = path.join(ROOT, "packages", "icons");
const SPRITES    = path.join(ROOT, "sprites");
const CDN        = path.join(ROOT, "cdn");
const API_DIR    = path.join(ROOT, "packages", "icons-api");
const API_DIST   = path.join(API_DIR, "dist");

interface Route { api: string; src: string }
interface SetDef {
  pkg: string;           // dir under packages/icons/
  spriteName: string;    // sprites/{spriteName}-sprite.svg
  routes: Route[];       // SVG string subpath routes
}

const SETS: SetDef[] = [
  {
    pkg: "icon-lucide", spriteName: "lucide",
    routes: [{ api: "lucide", src: "__default__" }],
  },
  {
    pkg: "icon-tabler", spriteName: "tabler",
    routes: [
      { api: "tabler",         src: "" },
      { api: "tabler/filled",  src: "filled" },
      { api: "tabler/outline", src: "outline" },
    ],
  },
  {
    pkg: "icon-heroicons", spriteName: "heroicons",
    routes: [
      { api: "heroicons",              src: "" },
      { api: "heroicons/24/outline",   src: "24/outline" },
      { api: "heroicons/24/solid",     src: "24/solid" },
      { api: "heroicons/16/solid",     src: "16/solid" },
      { api: "heroicons/20/solid",     src: "20/solid" },
    ],
  },
  {
    pkg: "icon-font-awesome", spriteName: "font-awesome",
    routes: [
      { api: "font-awesome",         src: "" },
      { api: "font-awesome/solid",   src: "solid" },
      { api: "font-awesome/regular", src: "regular" },
      { api: "font-awesome/brands",  src: "brands" },
    ],
  },
  {
    pkg: "icon-material-design", spriteName: "material-design",
    routes: [
      { api: "material-design",          src: "" },
      { api: "material-design/filled",   src: "filled" },
      { api: "material-design/outlined", src: "outlined" },
      { api: "material-design/round",    src: "round" },
      { api: "material-design/sharp",    src: "sharp" },
      { api: "material-design/two-tone", src: "two-tone" },
    ],
  },
  {
    pkg: "icon-remix", spriteName: "remix",
    routes: [{ api: "remix", src: "" }],
  },
  {
    pkg: "icon-phosphor", spriteName: "phosphor",
    routes: [
      { api: "phosphor",          src: "" },
      { api: "phosphor/regular",  src: "regular" },
      { api: "phosphor/fill",     src: "fill" },
      { api: "phosphor/bold",     src: "bold" },
      { api: "phosphor/light",    src: "light" },
      { api: "phosphor/thin",     src: "thin" },
      { api: "phosphor/duotone",  src: "duotone" },
    ],
  },
  {
    pkg: "icon-bootstrap", spriteName: "bootstrap",
    routes: [{ api: "bootstrap", src: "__default__" }],
  },
  {
    pkg: "icon-material-symbols", spriteName: "material-symbols",
    routes: [
      { api: "material-symbols", src: "" },
      { api: "material-symbols/outlined", src: "outlined" },
      { api: "material-symbols/outlined-filled", src: "outlined-filled" },
      { api: "material-symbols/rounded", src: "rounded" },
      { api: "material-symbols/rounded-filled", src: "rounded-filled" },
      { api: "material-symbols/sharp", src: "sharp" },
      { api: "material-symbols/sharp-filled", src: "sharp-filled" },
    ],
  },
  {
    pkg: "icon-simple-icons", spriteName: "simple-icons",
    routes: [{ api: "simple-icons", src: "__default__" }],
  },
  {
    pkg: "icon-flags", spriteName: "flags",
    routes: [
      { api: "flags",     src: "" },
      { api: "flags/4x3", src: "4x3" },
      { api: "flags/1x1", src: "1x1" },
    ],
  },
  {
    pkg: "icon-octicons", spriteName: "octicons",
    routes: [
      { api: "octicons",    src: "" },
      { api: "octicons/16", src: "16" },
      { api: "octicons/24", src: "24" },
    ],
  },
  {
    pkg: "icon-radix", spriteName: "radix",
    routes: [{ api: "radix", src: "__default__" }],
  },
  {
    pkg: "icon-iconoir", spriteName: "iconoir",
    routes: [
      { api: "iconoir",         src: "" },
      { api: "iconoir/regular", src: "regular" },
      { api: "iconoir/solid",   src: "solid" },
    ],
  },
];

// Respect ICON_SETS filter for quick local testing
const FILTER = process.env.ICON_SETS
  ? new Set(process.env.ICON_SETS.split(",").map((s) => s.trim()))
  : null;
const activeSets = FILTER
  ? SETS.filter((s) => FILTER.has(s.pkg.replace("icon-", "")))
  : SETS;

function write(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
}

/** The file `pnpm bundle` writes for a set: its package name with the scope flattened. */
function cdnFileName(pkgDir: string): string {
  const { name } = JSON.parse(fs.readFileSync(path.join(ICONS_DIR, pkgDir, "package.json"), "utf8"));
  return name.replace(/^@/, "").replace(/\//g, "_");
}

function copyFile(src: string, dest: string): void {
  if (!fs.existsSync(src)) {
    console.warn(`    [skip] not found: ${path.relative(ROOT, src)}`);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

interface IconEntry { name: string; slug: string; svg: string }

/** Collect named SVG-string exports from a flat src/icons/{subDir}/ folder. */
function collectExports(iconsDir: string, subDir: string): IconEntry[] {
  const flat = subDir === "" || subDir === "__default__";
  const scanDir = flat
    ? (fs.existsSync(path.join(iconsDir, "__default__"))
        ? path.join(iconsDir, "__default__")
        : iconsDir)
    : path.join(iconsDir, subDir);

  if (!fs.existsSync(scanDir)) return [];

  const results: IconEntry[] = [];
  for (const entry of fs.readdirSync(scanDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".ts")) continue;
    if (entry.name === "index.ts" || entry.name === "all.ts") continue;
    const content = fs.readFileSync(path.join(scanDir, entry.name), "utf8");
    const match = content.match(/^const (\w+) = (`[\s\S]*?`);/m);
    if (!match) continue;
    results.push({
      name: match[1],
      slug: entry.name.replace(/\.ts$/, ""),
      svg:  match[2].slice(1, -1).trim(),
    });
  }
  return results;
}

/**
 * Write one bundled module per route, all of a route's icons as named string
 * exports in a single `index.js`, plus its `.d.ts`. Bundlers tree-shake unused
 * `export const`s (the package sets `sideEffects: false`), so consumers still pay
 * only for what they import, but the package ships ~2 files per route instead of
 * thousands (npm rejects tarballs with too many files).
 *   {apiDir}/index.js    → export const Name = "<svg...>"; ...
 *   {apiDir}/index.d.ts  → export declare const Name: string; ...
 */
function writeIconFiles(apiDir: string, icons: IconEntry[]): void {
  fs.mkdirSync(apiDir, { recursive: true });

  const js:  string[] = [];
  const dts: string[] = [];
  const seen = new Set<string>(); // two slugs → same name: keep the first

  for (const { name, svg } of icons) {
    if (seen.has(name)) continue;
    seen.add(name);
    js.push(`export const ${name} = ${JSON.stringify(svg)};`);
    dts.push(`export declare const ${name}: string;`);
  }

  write(path.join(apiDir, "index.js"),   js.join("\n")  + "\n");
  write(path.join(apiDir, "index.d.ts"), dts.join("\n") + "\n");
}

fs.mkdirSync(API_DIST, { recursive: true });
if (FILTER) console.log(`Filtering to: ${[...FILTER].join(", ")}\n`);

const allManifest: Record<string, Record<string, string>> = {};
const rootBarrelRoutes: string[] = []; // first route per set, for the root barrel

for (const set of activeSets) {
  const iconsDir = path.join(ICONS_DIR, set.pkg, "src", "icons");
  console.log(`\n▸ ${set.pkg}`);

  const topApi = set.routes[0].api;       // e.g. "tabler", "lucide"
  const builtRoutes: string[] = [];       // routes that actually produced icons

  for (const route of set.routes) {
    const icons = collectExports(iconsDir, route.src);
    if (icons.length === 0) {
      console.log(`  [skip] ${route.api} — 0 icons`);
      continue;
    }
    writeIconFiles(path.join(API_DIST, route.api), icons);
    console.log(`  ✓ ${route.api}: ${icons.length} files`);
    builtRoutes.push(route.api);
  }

  // For multi-variant sets (tabler, heroicons, ...) the top-level route is empty,
  // so synthesize a barrel that re-exports every built variant barrel. This
  // makes `import { TrAccessible } from '@fluixi-icons/icons/tabler'` work.
  const topDirHasOwnIcons = builtRoutes.includes(topApi);
  if (!topDirHasOwnIcons && builtRoutes.length > 0) {
    const rel = (r: string) => "./" + path.relative(topApi, r).split(path.sep).join("/");
    const barrel = builtRoutes.map((r) => `export * from '${rel(r)}/index.js'`).join("\n");
    write(path.join(API_DIST, topApi, "index.js"),   barrel + "\n");
    write(path.join(API_DIST, topApi, "index.d.ts"), barrel + "\n");
    console.log(`  ✓ ${topApi}: combined barrel (${builtRoutes.length} variants)`);
  }
  rootBarrelRoutes.push(topApi);

  const spriteApi  = set.routes[0].api; // top-level api subpath for this set
  const spriteSrc  = path.join(SPRITES, `${set.spriteName}-sprite.svg`);
  const manifestSrc = path.join(SPRITES, `${set.spriteName}-manifest.json`);

  copyFile(spriteSrc,   path.join(API_DIST, spriteApi, "sprite.svg"));
  copyFile(manifestSrc, path.join(API_DIST, spriteApi, "manifest.json"));

  if (fs.existsSync(spriteSrc)) {
    allManifest[spriteApi] = JSON.parse(fs.readFileSync(manifestSrc, "utf8"));
    console.log(`  ✓ sprite.svg + manifest.json`);
  }

  // One physical file (registry.js). The `./{set}/cdn` and `./{set}/registry`
  // package exports both point at it, so there is no duplicated content.
  const cdnSrc = path.join(CDN, `${cdnFileName(set.pkg)}.js`);
  copyFile(cdnSrc, path.join(API_DIST, spriteApi, "registry.js"));
  if (fs.existsSync(cdnSrc)) console.log(`  ✓ registry.js`);
}

console.log("\n▸ all (combined)");

// Root barrel: thin re-export of every set's barrel (tree-shakeable; icon
// content lives in the per-icon files, not inlined here).
const rootJs  = rootBarrelRoutes.map((r) => `export * from './${r}/index.js'`).join("\n");
write(path.join(API_DIST, "index.js"),   rootJs + "\n");
write(path.join(API_DIST, "index.d.ts"), rootJs + "\n");
console.log(`  ✓ index.js: root barrel re-exporting ${rootBarrelRoutes.length} sets`);

// Merged manifest, grouped by set: ids repeat across sets.
write(path.join(API_DIST, "all", "manifest.json"), JSON.stringify(allManifest, null, 2) + "\n");
console.log(`  ✓ all/manifest.json (${Object.keys(allManifest).length} sets)`);

writeExportsMap();
console.log(`\n✅ @fluixi-icons/icons built — output: ${path.relative(ROOT, API_DIST)}/`);

// From the full set list, not from what a filtered build wrote: the routes are static.
function writeExportsMap(): void {
  const pkgPath = path.join(API_DIR, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const exports: Record<string, unknown> = {
    ".": { types: "./dist/index.d.ts", import: "./dist/index.js" },
    "./all/manifest.json": "./dist/all/manifest.json",
  };
  for (const { routes } of SETS) {
    const top = routes[0].api;
    exports[`./${top}/sprite.svg`] = `./dist/${top}/sprite.svg`;
    exports[`./${top}/manifest.json`] = `./dist/${top}/manifest.json`;
    exports[`./${top}/registry`] = `./dist/${top}/registry.js`;
    exports[`./${top}/cdn`] = `./dist/${top}/registry.js`;
    for (const { api } of routes) {
      exports[`./${api}`] = { types: `./dist/${api}/index.d.ts`, import: `./dist/${api}/index.js` };
    }
  }
  pkg.exports = exports;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
}
