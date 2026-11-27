import { defineConfig } from "vitest/config";

// Only the packages' own tests: tmp-icons/ holds upstream repositories with theirs.
export default defineConfig({
  test: { include: ["packages/*/test/**/*.test.js"], environment: "jsdom" },
});
