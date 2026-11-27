/**
 * Builds @fluixi-icons/elements: one icon definition per icon, grouped one module
 * per route like @fluixi-icons/jsx, plus the runtime that turns definitions into
 * custom elements. A definition is a plain object, so bundlers keep only the icons
 * an app imports; nothing is defined until the app calls defineIcons or register.
 *
 *   dist/index.js            the runtime (defineIcons, register, renderIcon, <flx-icon>)
 *   dist/{route}/index.js    export const LuActivity = { tag: "lu-activity", svg: "..." }
 *   dist/{route}/cdn.js      module script that defines every icon of the route
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SETS, collectIcons, routeDir, type Route } from "./icon-routes.js";
import { getIconShorthand } from "./utils.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ICONS_DIR = path.join(ROOT, "packages", "icons");
const PKG_DIR = path.join(ROOT, "packages", "icons-elements");
const DIST = path.join(PKG_DIR, "dist");

const FILTER = process.env.ICON_SETS
  ? new Set(process.env.ICON_SETS.split(",").map((s) => s.trim()))
  : null;

/**
 * Set prefix, then the variant, then the icon: lu-activity, hi-24-solid-home. The
 * variant keeps tags unique where variants share icon names.
 */
function tagName(pkg: string, route: Route, slug: string, shorten = true): string {
  const variant = route.src === "" || route.src === "__default__" ? [] : route.src.split("/");
  // Phosphor names repeat the weight (house-bold): ph-bold-house, not ph-bold-house-bold,
  // unless the shorter tag is taken by another icon of the route.
  const last = variant[variant.length - 1];
  const name = shorten && last && slug.endsWith(`-${last}`) ? slug.slice(0, -last.length - 1) : slug;
  return [getIconShorthand(pkg), ...variant, name]
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/-$/, "");
}

const up = (route: string) => "../".repeat(route.split("/").length);

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
fs.copyFileSync(path.join(PKG_DIR, "src", "index.js"), path.join(DIST, "index.js"));
fs.copyFileSync(path.join(PKG_DIR, "src", "index.d.ts"), path.join(DIST, "index.d.ts"));

let total = 0;
for (const set of SETS) {
  if (FILTER && !FILTER.has(set.pkg.replace("icon-", ""))) continue;
  const iconsDir = path.join(ICONS_DIR, set.pkg, "src", "icons");
  const topApi = set.routes[0].api;
  const built: string[] = [];
  console.log(`\n▸ ${set.pkg}`);

  for (const route of set.routes) {
    const icons = collectIcons(routeDir(iconsDir, route));
    if (icons.length === 0) continue;
    const fullTags = new Set(icons.map((icon) => tagName(set.pkg, route, icon.slug, false)));
    const names = new Set<string>();
    const tags = new Set<string>();
    const js: string[] = [];
    const dts: string[] = [`import type { IconDefinition } from '${up(route.api)}index.js'`];
    for (const { name, slug, svg } of icons) {
      const short = tagName(set.pkg, route, slug);
      const full = tagName(set.pkg, route, slug, false);
      const tag = short !== full && (tags.has(short) || fullTags.has(short)) ? full : short;
      if (names.has(name) || tags.has(tag)) continue; // first wins, as in @fluixi-icons/jsx
      names.add(name);
      tags.add(tag);
      js.push(`export const ${name} = { tag: ${JSON.stringify(tag)}, svg: ${JSON.stringify(svg)} };`);
      dts.push(`export declare const ${name}: IconDefinition;`);
    }
    const out = path.join(DIST, route.api);
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, "index.js"), js.join("\n") + "\n");
    fs.writeFileSync(path.join(out, "index.d.ts"), dts.join("\n") + "\n");
    writeCdn(route.api, "./index.js");
    built.push(route.api);
    total += js.length;
    console.log(`  ✓ ${route.api}: ${js.length} icons`);
  }

  // A set with variants gets a top route that re-exports each variant, as in @fluixi-icons/jsx.
  if (!built.includes(topApi) && built.length > 0) {
    const rel = (r: string) => "./" + path.relative(topApi, r).split(path.sep).join("/");
    const barrel = built.map((r) => `export * from '${rel(r)}/index.js'`).join("\n") + "\n";
    fs.mkdirSync(path.join(DIST, topApi), { recursive: true });
    fs.writeFileSync(path.join(DIST, topApi, "index.js"), barrel);
    fs.writeFileSync(path.join(DIST, topApi, "index.d.ts"), barrel);
    // Every variant's tags are distinct, so the set's script defines them all.
    const imports = built.map((r, i) => `import * as v${i} from '${rel(r)}/index.js';`).join("\n");
    const all = built.map((_, i) => `...Object.values(v${i})`).join(", ");
    fs.writeFileSync(
      path.join(DIST, topApi, "cdn.js"),
      `import { defineIcons } from '${up(topApi)}index.js';\n${imports}\ndefineIcons(${all});\n`,
    );
  }
}

/** A module script for pages without a build step: defines every icon of the route. */
function writeCdn(route: string, from: string): void {
  fs.writeFileSync(
    path.join(DIST, route, "cdn.js"),
    `import { defineIcons } from '${up(route)}index.js';\nimport * as icons from '${from}';\ndefineIcons(...Object.values(icons));\n`,
  );
}

writeExportsMap();
console.log(`\n✅ @fluixi-icons/elements built: ${total} icons`);

// From the full set list, not from what a filtered build wrote: the routes are static.
function writeExportsMap(): void {
  const pkgPath = path.join(PKG_DIR, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const exports: Record<string, unknown> = {
    ".": { types: "./dist/index.d.ts", default: "./dist/index.js" },
  };
  for (const set of SETS) {
    for (const route of set.routes) {
      exports[`./${route.api}`] = { types: `./dist/${route.api}/index.d.ts`, default: `./dist/${route.api}/index.js` };
      exports[`./${route.api}/cdn`] = `./dist/${route.api}/cdn.js`;
    }
  }
  pkg.exports = exports;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
}
