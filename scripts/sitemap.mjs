// @ts-check
/**
 * Writes sitemap.xml from the finished build: every page Google may index, the real date its content last
 * changed (from git) and its pictures. Pages marked noindex are left out, so new pages need no extra work here.
 * sitemap-index.xml points at it, for anyone who saved the old address.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const xml = (/** @type {string} */ s) => s.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const FOCUS = JSON.parse(readFileSync('src/data/focus.json', 'utf8')).items.map((/** @type {{ slug: string }} */ x) => x.slug);

/** The files that hold a page's words. Shared layout files are left out on purpose: a new footer is not new content. */
function sources(/** @type {string} */ path) {
  const [section, slug] = path.split('/');
  const byData = { services: 'services', work: 'work', for: 'industries' };
  if (!section) return ['src/pages/index.astro', 'src/data/home.json', 'src/data/faqs.json', 'src/components/home'];
  if (slug && ['journal', 'projects'].includes(section)) return [`src/content/${section}/${slug}.md`];
  if (!slug && ['journal', 'projects'].includes(section)) return [`src/content/${section}`, `src/pages/${section}/index.astro`];
  if (section === 'services' && slug && FOCUS.includes(slug)) return ['src/data/focus.json'];
  if (section in byData) return [`src/data/${byData[/** @type {keyof typeof byData} */ (section)]}.json`];
  if (section === 'tools') return [slug ? `src/pages/tools/${slug}.astro` : 'src/pages/tools/index.astro', 'src/data/tools.json'];
  if (section === 'texts') {
    if (!slug) return ['src/data/texts.json', 'src/data/texts-google.json', 'src/data/texts-reviews.json'];
    return [`src/data/texts${slug.startsWith('google') ? '-google' : slug.startsWith('review') ? '-reviews' : ''}.json`];
  }
  if (section === 'faq') return ['src/data/faqs.json', 'src/pages/faq.astro'];
  if (section === 'how-we-work') return ['src/pages/how-we-work.astro', 'src/data/home.json'];
  return [`src/pages/${section}.astro`];
}

/** @type {[string, string][] | undefined} Every file with the date of its last change, newest first. */
let history;

/** Asks git once for all files. One question per page took longer than the rest of the build. */
function readHistory() {
  if (history) return history;
  history = [];
  try {
    const out = execFileSync('git', ['-c', 'core.quotepath=off', 'log', '--format=>%cI', '--name-only', '--', 'src'], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
    let date = '';
    for (const line of out.split('\n')) {
      if (line.startsWith('>')) date = line.slice(1).trim();
      else if (line) history.push([line, date]);
    }
  } catch {
    // No git here (a downloaded copy, for example): the sitemap simply has no dates.
  }
  return history;
}

function changed(/** @type {string[]} */ files) {
  const real = files.filter((f) => existsSync(f));
  return readHistory().find(([name]) => real.some((f) => name === f || name.startsWith(`${f}/`)))?.[1] ?? '';
}

/** @returns {import('astro').AstroIntegration} */
export default function sitemap() {
  return {
    name: 'upgate-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, pages, logger }) => {
        const entries = [];
        let home = '';
        for (const { pathname } of pages) {
          const file = new URL(`./${pathname}${pathname && !pathname.endsWith('/') ? '/' : ''}index.html`, dir);
          if (!existsSync(file)) continue; // 404.html and friends
          const html = await readFile(file, 'utf8');
          if (/<meta name="robots" content="noindex/.test(html)) continue;
          const loc = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
          if (!loc) continue;
          if (!pathname) home = loc;
          const images = new Set();
          for (const [tag] of html.slice(html.indexOf('<main')).split('<footer')[0].matchAll(/<img\b[^>]*>/g)) {
            const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
            const alt = tag.match(/\salt="([^"]*)"/)?.[1];
            if (src && alt && !src.startsWith('data:')) images.add(new URL(src, loc).href);
          }
          const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
          if (og && !og.endsWith('/og/home.jpg')) images.add(og);
          entries.push({ loc, lastmod: changed(sources(pathname.replace(/\/$/, ''))), images: [...images].slice(0, 20) });
        }
        entries.sort((a, b) => a.loc.length - b.loc.length || a.loc.localeCompare(b.loc));
        const body = entries
          .map((e) => `  <url>\n    <loc>${xml(e.loc)}</loc>\n${e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>\n` : ''}${e.images.map((i) => `    <image:image><image:loc>${xml(i)}</image:loc></image:image>\n`).join('')}  </url>`)
          .join('\n');
        const newest = entries.map((e) => e.lastmod).filter(Boolean).sort((a, b) => Date.parse(b) - Date.parse(a))[0];
        await writeFile(new URL('./sitemap.xml', dir), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`);
        await writeFile(new URL('./sitemap-index.xml', dir), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>${xml(home)}sitemap.xml</loc>${newest ? `<lastmod>${newest}</lastmod>` : ''}</sitemap>\n</sitemapindex>\n`);
        logger.info(`sitemap.xml: ${entries.length} pages, ${entries.reduce((n, e) => n + e.images.length, 0)} images (${fileURLToPath(dir)})`);
      },
    },
  };
}
