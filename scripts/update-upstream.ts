/**
 * Moves upstream-versions.json to each library's latest version: the tag of its latest
 * GitHub release, the head of its default branch when it tracks the branch, or its
 * pinned ref. Prints what changed; with --changeset, also writes a changeset that
 * lists the updates, for the scheduled workflow's pull request.
 *
 * Usage:  pnpm update:upstream [--changeset]
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { ICON_LIBS, type IconLib } from "./icon-libs.js";
import { LICENSES } from "./license/licenses.js";
import { readUpstreamVersions, writeUpstreamVersions, VERSIONS_FILE } from "./upstream-versions.js";

const ROOT = path.dirname(VERSIONS_FILE);

async function latestRelease(repo: string): Promise<string> {
  const slug = new URL(repo).pathname.replace(/^\//, "").replace(/\.git$/, "");
  const headers: Record<string, string> = { accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${slug}/releases/latest`, { headers });
  if (!res.ok) throw new Error(`latest release of ${slug}: HTTP ${res.status}`);
  return (await res.json()).tag_name;
}

function branchHead(repo: string): string {
  const out = execSync(`git ls-remote "${repo}" HEAD`, { encoding: "utf8" }).trim();
  if (!out) throw new Error(`no HEAD for ${repo}`);
  return out.split(/\s+/)[0];
}

/** The newest non-prerelease release whose tag starts with the prefix. */
async function latestTaggedRelease(repo: string, prefix: string): Promise<string> {
  const slug = new URL(repo).pathname.replace(/^\//, "").replace(/\.git$/, "");
  const headers: Record<string, string> = { accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${slug}/releases?per_page=100`, { headers });
  if (!res.ok) throw new Error(`releases of ${slug}: HTTP ${res.status}`);
  const release = (await res.json()).find((r: any) => !r.prerelease && !r.draft && r.tag_name.startsWith(prefix));
  if (!release) throw new Error(`no release of ${slug} tagged ${prefix}*`);
  return release.tag_name;
}

async function latest(lib: IconLib): Promise<string> {
  if (lib.ref) return lib.ref;
  if (lib.track === "branch") return branchHead(lib.repo);
  if (lib.releaseTag) return latestTaggedRelease(lib.repo, lib.releaseTag);
  return latestRelease(lib.repo);
}

const label = (lib: IconLib) => (LICENSES as Record<string, { name: string }>)[lib.name]?.name ?? lib.name;
const short = (version: string) => (/^[0-9a-f]{40}$/.test(version) ? version.slice(0, 7) : version);

async function main() {
  const current = readUpstreamVersions();
  const next = { ...current };
  const changes: { lib: IconLib; from?: string; to: string }[] = [];

  for (const lib of ICON_LIBS) {
    const version = await latest(lib);
    if (current[lib.name] !== version) changes.push({ lib, from: current[lib.name], to: version });
    next[lib.name] = version;
  }

  if (changes.length === 0) {
    console.log("All icon sets are at their latest version.");
    return;
  }

  writeUpstreamVersions(next);
  const lines = changes.map(({ lib, from, to }) =>
    from ? `${label(lib)} from ${short(from)} to ${short(to)}` : `${label(lib)} at ${short(to)}`,
  );
  for (const line of lines) console.log(`  ${line}`);

  if (process.argv.includes("--changeset")) {
    // The icons packages are versioned together, so the umbrella package carries the bump.
    const body = ["---", `"@fluixi-icons/icons": patch`, "---", "", ...lines.map((l) => `- Update ${l}.`), ""].join("\n");
    const file = path.join(ROOT, ".changeset", "upstream-icon-sets.md");
    fs.writeFileSync(file, body);
    console.log(`\nChangeset: ${path.relative(ROOT, file)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
