/**
 * fetch-icons.ts
 *
 * Clones or updates upstream icon repositories into tmp-icons/.
 * Does not copy anything to packages/; run `pnpm copy-icons` after this.
 *
 * Usage:  pnpm fetch           (or: tsx scripts/fetch-icons.ts)
 *
 * Each library is fetched at the tag of its latest GitHub release, unless icon-libs.ts
 * pins a ref or tracks its default branch. A failed fetch fails the run, so a release
 * never builds from a stale or missing checkout.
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

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT      = path.resolve(__dirname, "..");
const TMP_DIR   = path.join(ROOT, "tmp-icons");

function exec(cmd: string, cwd?: string): void {
  execSync(cmd, { stdio: "inherit", cwd });
}

/** The tag of the repository's latest GitHub release. */
async function latestRelease(repo: string): Promise<string> {
  const slug = new URL(repo).pathname.replace(/^\//, "").replace(/\.git$/, "");
  const headers: Record<string, string> = { accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${slug}/releases/latest`, { headers });
  if (!res.ok) throw new Error(`latest release of ${slug}: HTTP ${res.status}`);
  return (await res.json()).tag_name;
}

async function resolveRef(lib: IconLib): Promise<string | undefined> {
  if (lib.ref) return lib.ref;
  if (lib.track === "branch") return undefined;
  return latestRelease(lib.repo);
}

function cloneOrUpdate(lib: IconLib, ref: string | undefined): void {
  const repoDir = path.join(TMP_DIR, lib.name);

  if (fs.existsSync(path.join(repoDir, ".git"))) {
    console.log("    → repo exists, updating…");
    // fetch + hard-reset avoids divergent-branch errors from `git pull`
    exec(`git fetch --depth 1 origin ${ref ?? ""}`.trim(), repoDir);
    exec("git reset --hard FETCH_HEAD", repoDir);
    return;
  }

  fs.mkdirSync(repoDir, { recursive: true });

  const branch = ref ? `--branch "${ref}" ` : "";
  if (lib.sparse?.length) {
    exec(`git clone --depth 1 ${branch}--filter=blob:none --sparse "${lib.repo}" "${repoDir}"`);
    exec(`git sparse-checkout set ${lib.sparse.join(" ")}`, repoDir);
    // sparse-checkout set updates the index; checkout hydrates the working tree
    exec("git checkout", repoDir);
  } else {
    exec(`git clone --depth 1 ${branch}"${lib.repo}" "${repoDir}"`);
  }
}

fs.mkdirSync(TMP_DIR, { recursive: true });

const libs = getActiveLibs(ICON_LIBS);
if (libs.length < ICON_LIBS.length)
  console.log(`Filtering to: ${libs.map(l => l.name).join(", ")}\n`);

async function main() {
  let failed = 0;
  for (const lib of libs) {
    console.log(`\n▸ ${lib.name}`);
    try {
      const ref = await resolveRef(lib);
      console.log(`    → ${ref ?? "default branch"}`);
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
