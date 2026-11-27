/**
 * fetch-icons.ts
 *
 * Clones or updates upstream icon repositories into tmp-icons/.
 * Does not copy anything to packages/; run `pnpm copy-icons` after this.
 *
 * Usage:  pnpm fetch           (or: tsx scripts/fetch-icons.ts)
 *
 * Each library is fetched at the version upstream-versions.json records, so a release
 * builds from known sources; `pnpm update:upstream` moves those forward. A failed
 * fetch fails the run, so a release never builds from a stale or missing checkout.
 *
 * Libraries fetched
 *  icon-lucide           Lucide Icons       (ISC)
 *  icon-heroicons        Heroicons          (MIT)
 *  icon-tabler           Tabler Icons       (MIT)
 *  icon-remix            Remix Icon         (Apache-2.0, pinned to v4.8.0)
 *  icon-font-awesome     Font Awesome Free  (CC-BY 4.0 / MIT / SIL)
 *  icon-material-design  Material Design    (Apache-2.0, default branch)
 *  icon-phosphor         Phosphor Icons     (MIT)  9 000+ icons, 6 weights
 *  icon-bootstrap        Bootstrap Icons    (MIT)  2 000+ icons
 *  icon-iconoir          Iconoir            (MIT)  1 600+ icons, regular/solid
 */

import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ICON_LIBS, getActiveLibs, type IconLib } from "./icon-libs.js";
import { readUpstreamVersions } from "./upstream-versions.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT      = path.resolve(__dirname, "..");
const TMP_DIR   = path.join(ROOT, "tmp-icons");

function exec(cmd: string, cwd?: string): void {
  execSync(cmd, { stdio: "inherit", cwd });
}

/** The version upstream-versions.json records for the library. */
function resolveRef(lib: IconLib, versions: Record<string, string>): string {
  const ref = versions[lib.name];
  if (!ref) throw new Error(`${lib.name} has no version in upstream-versions.json: run pnpm update:upstream`);
  return ref;
}

function cloneOrUpdate(lib: IconLib, ref: string): void {
  const repoDir = path.join(TMP_DIR, lib.name);

  // init + fetch of the exact ref works for a tag and a commit alike, which
  // `git clone --branch` does not.
  if (!fs.existsSync(path.join(repoDir, ".git"))) {
    fs.mkdirSync(repoDir, { recursive: true });
    exec("git init --quiet", repoDir);
    exec(`git remote add origin "${lib.repo}"`, repoDir);
    if (lib.sparse?.length) {
      const mode = lib.sparsePatterns ? "--no-cone " : "";
      exec(`git sparse-checkout set ${mode}${lib.sparse.map((p) => `'${p}'`).join(" ")}`, repoDir);
    }
  } else {
    console.log("    → repo exists, updating…");
  }
  const filter = lib.sparse?.length ? "--filter=blob:none " : "";
  exec(`git fetch --quiet --depth 1 ${filter}origin "${ref}"`, repoDir);
  // A hard reset avoids divergent-branch errors from `git pull`.
  exec("git reset --quiet --hard FETCH_HEAD", repoDir);
}

fs.mkdirSync(TMP_DIR, { recursive: true });

const libs = getActiveLibs(ICON_LIBS);
if (libs.length < ICON_LIBS.length)
  console.log(`Filtering to: ${libs.map(l => l.name).join(", ")}\n`);

async function main() {
  const versions = readUpstreamVersions();
  let failed = 0;
  for (const lib of libs) {
    console.log(`\n▸ ${lib.name}`);
    try {
      const ref = resolveRef(lib, versions);
      console.log(`    → ${ref}`);
      cloneOrUpdate(lib, ref);
      console.log(`    ✓ done`);
    } catch (err) {
      console.error(`    [error] ${err}`);
      failed++;
    }
  }
  if (failed > 0) {
    console.error(`\n${failed} repo(s) could not be fetched`);
    process.exit(1);
  }
  console.log("\n✅ All repos fetched into tmp-icons/\nNext: pnpm copy-icons");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
