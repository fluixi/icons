import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * The upstream version each icon library is built from: a release tag, or a commit for
 * a library that tracks its default branch. fetch-icons fetches exactly these, so a
 * release is reproducible; update-upstream moves them forward.
 */
export const VERSIONS_FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "upstream-versions.json");

export type UpstreamVersions = Record<string, string>;

export function readUpstreamVersions(): UpstreamVersions {
  return fs.existsSync(VERSIONS_FILE) ? JSON.parse(fs.readFileSync(VERSIONS_FILE, "utf8")) : {};
}

export function writeUpstreamVersions(versions: UpstreamVersions): void {
  const sorted = Object.fromEntries(Object.entries(versions).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(VERSIONS_FILE, JSON.stringify(sorted, null, 2) + "\n");
}
