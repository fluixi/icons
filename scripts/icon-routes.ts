import fs from "node:fs";
import path from "node:path";

/** The published routes of each set, and where their generated modules live under src/icons. */
export interface Route { api: string; src: string }
export interface SetDef { pkg: string; routes: Route[] }

export const SETS: SetDef[] = [
  { pkg: "icon-lucide",          routes: [{ api: "lucide",                src: "__default__" }] },
  { pkg: "icon-tabler",          routes: [{ api: "tabler",                src: "" }, { api: "tabler/filled",  src: "filled" }, { api: "tabler/outline", src: "outline" }] },
  { pkg: "icon-heroicons",       routes: [{ api: "heroicons",             src: "" }, { api: "heroicons/24/outline", src: "24/outline" }, { api: "heroicons/24/solid", src: "24/solid" }, { api: "heroicons/16/solid", src: "16/solid" }, { api: "heroicons/20/solid", src: "20/solid" }] },
  { pkg: "icon-font-awesome",    routes: [{ api: "font-awesome",          src: "" }, { api: "font-awesome/solid",   src: "solid"   }, { api: "font-awesome/regular", src: "regular" }, { api: "font-awesome/brands", src: "brands" }] },
  { pkg: "icon-material-design", routes: [{ api: "material-design",       src: "" }, { api: "material-design/filled", src: "filled" }, { api: "material-design/outlined", src: "outlined" }, { api: "material-design/round", src: "round" }, { api: "material-design/sharp", src: "sharp" }, { api: "material-design/two-tone", src: "two-tone" }] },
  { pkg: "icon-remix",           routes: [{ api: "remix",                 src: "" }] },
  { pkg: "icon-phosphor",        routes: [{ api: "phosphor",              src: "" }, { api: "phosphor/regular", src: "regular" }, { api: "phosphor/fill", src: "fill" }, { api: "phosphor/bold", src: "bold" }, { api: "phosphor/light", src: "light" }, { api: "phosphor/thin", src: "thin" }, { api: "phosphor/duotone", src: "duotone" }] },
  { pkg: "icon-bootstrap",       routes: [{ api: "bootstrap",             src: "__default__" }] },
  { pkg: "icon-material-symbols", routes: [{ api: "material-symbols", src: "" }, { api: "material-symbols/outlined", src: "outlined" }, { api: "material-symbols/outlined-filled", src: "outlined-filled" }, { api: "material-symbols/rounded", src: "rounded" }, { api: "material-symbols/rounded-filled", src: "rounded-filled" }, { api: "material-symbols/sharp", src: "sharp" }, { api: "material-symbols/sharp-filled", src: "sharp-filled" }] },
  { pkg: "icon-simple-icons",    routes: [{ api: "simple-icons",          src: "__default__" }] },
  { pkg: "icon-flags",           routes: [{ api: "flags",                 src: "" }, { api: "flags/4x3", src: "4x3" }, { api: "flags/1x1", src: "1x1" }] },
  { pkg: "icon-octicons",        routes: [{ api: "octicons",              src: "" }, { api: "octicons/16", src: "16" }, { api: "octicons/24", src: "24" }] },
  { pkg: "icon-radix",           routes: [{ api: "radix",                 src: "__default__" }] },
  { pkg: "icon-iconoir",         routes: [{ api: "iconoir",               src: "" }, { api: "iconoir/regular", src: "regular" }, { api: "iconoir/solid", src: "solid" }] },
];


/** The directory a route's icon modules are read from. */
export function routeDir(iconsDir: string, route: Route): string {
  const flat = route.src === "" || route.src === "__default__";
  if (!flat) return path.join(iconsDir, route.src);
  return fs.existsSync(path.join(iconsDir, "__default__")) ? path.join(iconsDir, "__default__") : iconsDir;
}

export interface IconEntry {
  name: string;   // PascalCase component name e.g. BiAlarm
  slug: string;   // kebab-case filename stem e.g. alarm
  svg: string;    // raw SVG string
}

export function collectIcons(dir: string): IconEntry[] {
  if (!fs.existsSync(dir)) return [];
  const results: IconEntry[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".ts")) continue;
    if (entry.name === "index.ts" || entry.name === "all.ts") continue;
    const content = fs.readFileSync(path.join(dir, entry.name), "utf8");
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

