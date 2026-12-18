// Deeksha Tyagi's personal portfolio. A separate build from the Upgate site (never deployed with it):
//   npx astro build --root portfolio && node portfolio/relink.mjs
// The odd base is a marker that relink.mjs turns into relative paths, so the folder works from anywhere.
// Libraries load from jsDelivr and fonts from Google Fonts, so the folder holds only our own code and pictures.
import { defineConfig } from 'astro/config';
const J = 'https://cdn.jsdelivr.net/npm/';
const paths = {
  three: J + 'three@0.187.0/build/three.module.js',
  gsap: J + 'gsap@3.15.1/index.js',
  'gsap/ScrollTrigger': J + 'gsap@3.15.1/ScrollTrigger.js',
  'gsap/SplitText': J + 'gsap@3.15.1/SplitText.js',
  lenis: J + 'lenis@1.3.31/dist/lenis.mjs',
};
export default defineConfig({
  base: '/__P__',
  outDir: './dist',
  build: { inlineStylesheets: 'never', assets: 'a' },
  vite: { build: { assetsInlineLimit: 0, rollupOptions: { external: Object.keys(paths), output: { paths } } } },
});
