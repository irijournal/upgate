// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from './scripts/sitemap.mjs';

/**
 * SITE_URL + BASE_PATH are set automatically by the GitHub Pages workflow.
 * For a custom domain (e.g. https://upgate.in) the workflow sets BASE_PATH to ''.
 */
const SITE = process.env.SITE_URL || 'https://upgate.in';
const BASE = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

/** Concept brands that were replaced on 31 December 2026. Their old addresses lead to the closest new one. */
const MOVED = {
  'kesar-and-kettle': 'neeli-haandi', 'mitti-and-co': 'neeli-haandi', hisaab: 'mizaaj', saathi: 'thehraav', 'kora-threads': 'ulta-seedha',
  'monsoon-run-club': 'paidal', 'vidya-loop': 'mizaaj', hara: 'tinka', kadam: 'padaav',
};
const redirects = Object.fromEntries(Object.entries(MOVED).flatMap(([a, b]) => ['work', 'demos'].map((k) => [`/${k}/${a}`, `${BASE}${k}/${b}/`])));

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  redirects,
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  // Code in the journal: a dark theme with enough contrast; the box itself is styled in journal/[slug].astro
  markdown: { shikiConfig: { theme: 'github-dark-high-contrast' } },
  integrations: [sitemap()],
  vite: {
    build: { chunkSizeWarningLimit: 900 },
  },
});
