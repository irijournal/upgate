// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from './scripts/sitemap.mjs';
import react from '@astrojs/react';

/**
 * SITE_URL + BASE_PATH are set automatically by the GitHub Pages workflow.
 * For a custom domain (e.g. https://upgate.in) the workflow sets BASE_PATH to ''.
 */
const SITE = process.env.SITE_URL || 'https://upgate.in';
const BASE = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  // Code in the journal: a light theme with enough contrast; the box itself is styled in journal/[slug].astro
  markdown: { shikiConfig: { theme: 'github-light-high-contrast' } },
  integrations: [
    react(),
    sitemap(),
  ],
  vite: {
    build: { chunkSizeWarningLimit: 900 },
  },
});
