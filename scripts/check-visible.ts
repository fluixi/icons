/**
 * Fails when a built icon would draw nothing: no stroke anywhere and no fill but "none".
 * Iconoir shipped that way once, its paths' strokes removed by the SVGO config.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "packages", "icons-api", "dist");
let checked = 0;
const invisible: string[] = [];

function scan(dir: string): void {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) scan(full);
    else if (entry.name === "index.js") {
      const source = fs.readFileSync(full, "utf8");
      if (source.startsWith("export *")) continue;
      for (const [, name, literal] of source.matchAll(/export const (\w+) = ("(?:[^"\\]|\\.)*");/g)) {
        const svg: string = JSON.parse(literal);
        const root = svg.match(/^<svg[^>]*>/)?.[0] ?? "";
        const strokes = /stroke="(?!none)[^"]+"/.test(svg);
        const fills = !/fill="none"/.test(root) || /fill="(?!none)[^"]+"/.test(svg.slice(root.length));
        checked++;
        if (!strokes && !fills) invisible.push(`${path.relative(DIST, dir)}/${name}`);
      }
    }
  }
}

scan(DIST);
if (invisible.length) {
  console.error(`${invisible.length} of ${checked} icons draw nothing, for example:\n  ${invisible.slice(0, 10).join("\n  ")}`);
  process.exit(1);
}
console.log(`All ${checked} icons draw something.`);
