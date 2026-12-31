/**
 * Fails when a package export points at a file the build did not write: npm would
 * publish the export and consumers would get a module-not-found at import time.
 * With ICON_SETS set, only the routes of those sets (and the shared root entries)
 * are checked, matching what a partial build produces.
 *
 * Also fails when an umbrella package holds a set that no export leads to.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const listed = process.env.ICON_SETS?.split(",").map((s) => s.trim()).filter(Boolean);
const sets = listed?.length ? listed : undefined;
const UMBRELLAS = ["packages/icons-api", "packages/icons-jsx", "packages/icons-elements"];
// The data packages, each one set: with ICON_SETS, only the sets that were built.
const DATA = fs
  .readdirSync(path.join(ROOT, "packages", "icons"), { withFileTypes: true })
  .filter((e) => e.isDirectory() && e.name.startsWith("icon-"))
  .filter((e) => !sets || sets.includes(e.name.replace(/^icon-/, "")))
  .map((e) => `packages/icons/${e.name}`);

function targets(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (value && typeof value === "object") return Object.values(value).flatMap(targets);
  return [];
}

/** The folders under `dir` with a module, such as `flags` and `flags/4x3`. */
function builtRoutes(dir: string, route = ""): string[] {
  const here = path.join(dir, route);
  if (!fs.existsSync(here)) return [];
  return fs.readdirSync(here, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .flatMap(({ name }) => {
      const inner = route ? `${route}/${name}` : name;
      return [...(fs.existsSync(path.join(dir, inner, "index.js")) ? [inner] : []), ...builtRoutes(dir, inner)];
    });
}

let missing = 0;
for (const dir of [...UMBRELLAS, ...DATA]) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, dir, "package.json"), "utf8"));
  const entries: [string, unknown][] = Object.entries<unknown>(pkg.exports ?? {});
  for (const field of ["main", "module", "types"]) if (pkg[field]) entries.push([field, pkg[field]]);
  if (UMBRELLAS.includes(dir)) {
    for (const route of builtRoutes(path.join(ROOT, dir, "dist"))) {
      if (pkg.exports?.[`./${route}`]) continue;
      console.error(`  ${pkg.name} has no export for "./${route}"`);
      missing++;
    }
  }
  for (const [key, value] of entries) {
    const route = key.replace(/^\.\/?/, "").split("/")[0];
    const umbrella = UMBRELLAS.includes(dir);
    if (umbrella && sets && route && !["all", "types"].includes(route) && !sets.includes(route)) continue;
    for (const target of targets(value)) {
      if (!fs.existsSync(path.join(ROOT, dir, target))) {
        console.error(`  ${pkg.name} "${key}" -> ${target} is missing`);
        missing++;
      }
    }
  }
}

if (missing) {
  console.error(`\n${missing} export(s) missing`);
  process.exit(1);
}
console.log("All export targets exist.");
