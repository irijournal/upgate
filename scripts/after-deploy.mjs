// @ts-check
/**
 * Runs after every deploy, in GitHub Actions.
 * 1. Opens the live site and checks that the home page, its CSS, robots.txt and the sitemap really load.
 * 2. Sends the addresses of new and changed pages to IndexNow (Bing, Yandex, Naver, Seznam), so they are
 *    crawled soon instead of some day. Google doesn't take part: it reads the sitemap added in Search Console.
 * The key below is public by design; it only proves that the sender controls the site (https://www.indexnow.org).
 * Nothing here can fail a deploy; problems show up as warnings on the run.
 */
const KEY = 'ce340348ad67dfc21092955dd4a7ccb5';
const site = (process.env.SITE || '').replace(/\/?$/, '/');
const warn = (/** @type {string} */ m) => console.log(`::warning::${m}`);
const get = (/** @type {string} */ u) => fetch(u, { redirect: 'follow', headers: { 'Cache-Control': 'no-cache' } });

async function main() {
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
    const plain = await get(site.replace('https:', 'http:')).then((r) => r.status, () => 0);
    return warn(`${site} did not open over https (http answers ${plain || 'nothing'}). If http works, turn on Settings → Pages → Enforce HTTPS.`);
  }
  const css = html.match(/<link rel="stylesheet" href="([^"]+)"/)?.[1];
  for (const u of [css, 'robots.txt', 'sitemap.xml', `${KEY}.txt`].filter(Boolean)) {
    const full = new URL(String(u), site).href;
    const ok = await get(full).then((r) => r.status, () => 0);
    if (ok === 200) console.log(`ok  ${full}`);
    else warn(`${full} answered ${ok || 'nothing'}`);
  }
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
