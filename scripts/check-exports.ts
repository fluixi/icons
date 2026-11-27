/**
 * Fails when a package export points at a file the build did not write: npm would
 * publish the export and consumers would get a module-not-found at import time.
 * With ICON_SETS set, only the routes of those sets (and the shared root entries)
 * are checked, matching what a partial build produces.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PACKAGES = ["packages/icons-api", "packages/icons-jsx", "packages/icons-elements"];
const sets = process.env.ICON_SETS?.split(",").map((s) => s.trim()).filter(Boolean);

function targets(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (value && typeof value === "object") return Object.values(value).flatMap(targets);
  return [];
}

let missing = 0;
for (const dir of PACKAGES) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, dir, "package.json"), "utf8"));
  for (const [key, value] of Object.entries<unknown>(pkg.exports ?? {})) {
    const route = key.replace(/^\.\/?/, "").split("/")[0];
    if (sets && route && !["all", "types"].includes(route) && !sets.includes(route)) continue;
    for (const target of targets(value)) {
      if (!fs.existsSync(path.join(ROOT, dir, target))) {
        console.error(`  ${pkg.name} "${key}" -> ${target} is missing`);
        missing++;
      }
    }
  }
}

if (missing) {
  console.error(`\n${missing} export target(s) missing`);
  process.exit(1);
}
console.log("All export targets exist.");
