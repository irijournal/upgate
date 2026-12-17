// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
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
  integrations: [
    react(),
    sitemap({
      filter: (page) => !/\/(thank-you|demos|404)\//.test(page),
      changefreq: 'weekly',
    }),
  ],
  vite: {
    build: { chunkSizeWarningLimit: 900 },
  },
});
