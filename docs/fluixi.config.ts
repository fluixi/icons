import { defineConfig } from '@fluixi/start/config';

export default defineConfig({
  port: 3320,
  // Static site: every page is prerendered, crawled from the home page's links.
  prerender: true,
});
