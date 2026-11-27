/**
 * Shared icon library registry: imported by both fetch-icons.ts and copy-icons.ts
 * with no side effects.
 *
 * Filter: set ICON_SETS=lucide,bootstrap (comma-separated) to only process
 * those libraries. Useful for fast local testing.
 *   ICON_SETS=lucide,bootstrap pnpm copy-icons
 */

/** Returns the active subset of ICON_LIBS based on the ICON_SETS env var. */
export function getActiveLibs(libs: IconLib[]): IconLib[] {
  const filter = process.env.ICON_SETS;
  if (!filter) return libs;
  const names = new Set(filter.split(",").map((s) => s.trim()));
  return libs.filter((l) => names.has(l.name.replace("icon-", "")));
}

export type Handler = "default" | "material-design" | "material-symbols" | "octicons" | "phosphor";

export interface IconLib {
  name: string;
  repo: string;
  svgFolder?: string;
  handler?: Handler;
  sparse?: string[];
  /** Read `sparse` as gitignore-style file patterns instead of directories. */
  sparsePatterns?: boolean;
  /** Tag or branch to fetch, which overrides `track`. */
  ref?: string;
  /**
   * What to follow when no ref is set. "release" (the default) fetches the tag of the
   * repository's latest GitHub release; "branch" its default branch, for a project
   * whose releases have stopped while its icons keep changing.
   */
  track?: "release" | "branch";
  /** For a repository releasing several packages: follow the releases whose tag starts with this. */
  releaseTag?: string;
}

export const ICON_LIBS: IconLib[] = [
  {
    name: "icon-lucide",
    repo: "https://github.com/lucide-icons/lucide.git",
    svgFolder: "icons",
    sparse: ["icons"],
  },
  {
    name: "icon-heroicons",
    repo: "https://github.com/tailwindlabs/heroicons.git",
    svgFolder: "optimized",
    sparse: ["optimized"],
  },
  {
    name: "icon-tabler",
    repo: "https://github.com/tabler/tabler-icons.git",
    svgFolder: "icons",
    sparse: ["icons"],
  },
  {
    name: "icon-remix",
    repo: "https://github.com/Remix-Design/RemixIcon.git",
    // v4.9.0 moved to the Remix Icon License v1.0, which forbids redistributing the icons
    // in another icon library. v4.8.0 is the last release under Apache-2.0.
    ref: "v4.8.0",
    svgFolder: "icons",
    sparse: ["icons"],
  },
  {
    name: "icon-font-awesome",
    repo: "https://github.com/FortAwesome/Font-Awesome.git",
    svgFolder: "svgs",
    sparse: ["svgs"],
  },
  {
    name: "icon-material-design",
    // The last GitHub release is from 2020; the icons are updated on the default branch.
    track: "branch",
    repo: "https://github.com/google/material-design-icons.git",
    handler: "material-design",
    sparse: ["src"],
  },
  {
    name: "icon-phosphor",
    repo: "https://github.com/phosphor-icons/core.git",
    svgFolder: "assets",
    handler: "phosphor",
    sparse: ["assets"],
  },
  {
    name: "icon-bootstrap",
    repo: "https://github.com/twbs/icons.git",
    svgFolder: "icons",
    sparse: ["icons"],
  },
  {
    name: "icon-iconoir",
    repo: "https://github.com/iconoir-icons/iconoir.git",
    svgFolder: "icons",
    sparse: ["icons"],
  },
  {
    name: "icon-material-symbols",
    // Same repository as icon-material-design, whose releases stopped in 2020.
    track: "branch",
    repo: "https://github.com/google/material-design-icons.git",
    handler: "material-symbols",
    // Each icon ships dozens of files per style (sizes, weights, grades): only the
    // 24px default and filled ones are used.
    sparse: ["/symbols/web/*/*/*_24px.svg", "!/symbols/web/*/*/*grad*", "!/symbols/web/*/*/*wght*"],
    sparsePatterns: true,
  },
  {
    name: "icon-simple-icons",
    repo: "https://github.com/simple-icons/simple-icons.git",
    svgFolder: "icons",
    sparse: ["icons"],
  },
  {
    name: "icon-flags",
    repo: "https://github.com/lipis/flag-icons.git",
    svgFolder: "flags",
    sparse: ["flags"],
  },
  {
    name: "icon-octicons",
    repo: "https://github.com/primer/octicons.git",
    // The repository releases several packages; the icons ship as @primer/octicons.
    releaseTag: "@primer/octicons@",
    handler: "octicons",
    sparse: ["icons"],
  },
  {
    name: "icon-radix",
    // The last release is from 2021; icons were added on the default branch since.
    track: "branch",
    repo: "https://github.com/radix-ui/icons.git",
    svgFolder: "packages/radix-icons/icons",
    sparse: ["packages/radix-icons/icons"],
  },
];
