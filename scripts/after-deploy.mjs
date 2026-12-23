// @ts-check
/**
 * Runs after every deploy, in GitHub Actions.
 * 1. Opens the live site and checks that the home page, its CSS, robots.txt and the sitemap really load.
 * 2. Sends the addresses of new and changed pages to IndexNow (Bing, Yandex, Naver, Seznam), so they are
 *    crawled soon instead of some day. Google doesn't take part: it reads the sitemap added in Search Console.
 * The key below is public by design; it only proves that the sender controls the site (https://www.indexnow.org).
 * Nothing here can fail a deploy; problems show up as warnings on the run.
 */
import { Resolver } from 'node:dns/promises';

const KEY = 'ce340348ad67dfc21092955dd4a7ccb5';
const site = (process.env.SITE || '').replace(/\/?$/, '/');
const warn = (/** @type {string} */ m) => console.log(`::warning::${m}`);
const get = (/** @type {string} */ u) => fetch(u, { redirect: 'follow', headers: { 'Cache-Control': 'no-cache' } });

/** What the domain's DNS says, next to what GitHub Pages needs. GitHub issues the https certificate only when these match. */
async function dns() {
  const host = new URL(site).host;
  if (host.endsWith('.github.io')) return;
  const r = new Resolver();
  r.setServers(['8.8.8.8', '1.1.1.1']);
  const ask = (/** @type {Promise<unknown>} */ p) => p.then((v) => /** @type {any} */ (v), (e) => (e.code === 'ENODATA' || e.code === 'ENOTFOUND' ? [] : [`error ${e.code}`]));
  const [a, aaaa, caa, ns, www, wwwA] = await Promise.all([ask(r.resolve4(host)), ask(r.resolve6(host)), ask(r.resolveCaa(host)), ask(r.resolveNs(host)), ask(r.resolveCname(`www.${host}`)), ask(r.resolve4(`www.${host}`))]);
  console.log(`DNS for ${host}\n  A     ${a.join(', ') || 'none'}\n  AAAA  ${aaaa.join(', ') || 'none'}\n  CAA   ${caa.length ? JSON.stringify(caa) : 'none'}\n  NS    ${ns.join(', ') || 'none'}\n  www   ${www.join(', ') || wwwA.join(', ') || 'none'}`);
  const want = ['185.199.108.153', '185.199.109.153', '185.199.110.153', '185.199.111.153'];
  const wrong = a.filter((/** @type {string} */ x) => !want.includes(x));
  const missing = want.filter((x) => !a.includes(x));
  if (wrong.length) warn(`Remove these A records from ${host}, they are not GitHub's: ${wrong.join(', ')}`);
  if (missing.length) warn(`Add these A records to ${host}: ${missing.join(', ')}`);
  const wrong6 = aaaa.filter((/** @type {string} */ x) => !x.startsWith('2606:50c0:800'));
  if (wrong6.length) warn(`Remove these AAAA records from ${host}: ${wrong6.join(', ')}`);
  // GitHub: "The CNAME record should always point to <user>.github.io, excluding the repository name."
  const pages = `${(process.env.GITHUB_REPOSITORY_OWNER || 'irijournal').toLowerCase()}.github.io`;
  if (www.length && www[0] !== pages) warn(`The www record of ${host} points to “${www[0]}”. Change its value to ${pages}, without the repository's name. A broken www can also hold back the certificate.`);
  if (caa.length && !JSON.stringify(caa).includes('letsencrypt.org')) warn(`The CAA record on ${host} does not allow letsencrypt.org, which GitHub uses for the certificate.`);
}

/** The home page's stylesheet, robots.txt, the sitemap and the IndexNow key have to load too. */
async function files(/** @type {string} */ from, /** @type {string} */ html) {
  const css = html.match(/<link rel="stylesheet" href="([^"]+)"/)?.[1];
  for (const u of [css, 'robots.txt', 'sitemap.xml', 'tools/', 'journal/', `${KEY}.txt`].filter(Boolean)) {
    const full = new URL(String(u), from).href;
    const ok = await get(full).then((r) => r.status, () => 0);
    if (ok === 200) console.log(`ok  ${full}`);
    else warn(`${full} answered ${ok || 'nothing'}`);
  }
}

/** While the certificate is missing, check the same things over plain http. */
async function live(/** @type {string} */ plain) {
  const r = await fetch(plain, { redirect: 'manual' }).catch(() => null);
  if (r?.ok) await files(plain, await r.text());
  return r?.status || 0;
}

async function main() {
  await dns();
  let html = '';
  for (let i = 0; i < 4 && !html; i++) {
    try {
      const r = await get(site);
      if (r.ok) html = await r.text();
      else console.log(`home page: ${r.status}`);
    } catch (e) {
      console.log(`home page: ${e instanceof Error ? e.cause || e.message : e}`);
    }
    if (!html) await new Promise((k) => setTimeout(k, 8000));
  }
  if (!html) {
    const plain = await live(site.replace('https:', 'http:'));
    return warn(`${site} did not open over https (http answers ${plain || 'nothing'}). GitHub has not issued the certificate yet: check the DNS lines above, then in Settings → Pages remove the custom domain, save, and add it again.`);
  }
  await files(site, html);
  const http = await fetch(site.replace('https:', 'http:'), { redirect: 'manual' }).then((r) => r.status, () => 0);
  console.log(`http address answers ${http}${http >= 300 && http < 400 ? ' and moves visitors to https' : ''}`);
  if (http === 200) warn('The http address still opens without https. Turn on Settings → Pages → Enforce HTTPS.');

  const map = await get(new URL('sitemap.xml', site).href).then((r) => r.text());
  const since = Date.now() - 36 * 3600e3;
  const urlList = [...map.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>)?/g)].filter((m) => m[2] && Date.parse(m[2]) > since).map((m) => m[1]);
  if (!urlList.length) return console.log('IndexNow: nothing changed in the last day and a half');
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(site).host, key: KEY, keyLocation: new URL(`${KEY}.txt`, site).href, urlList }),
  });
  console.log(`IndexNow: ${urlList.length} pages sent, answer ${res.status}`);
  if (!res.ok) warn(`IndexNow answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
}
main().catch((e) => warn(String(e)));
