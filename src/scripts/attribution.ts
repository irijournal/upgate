/** First-touch + session attribution, so every lead in the sheet says where it came from. */
const KEY = 'upgate-attr';
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

type Touch = Record<string, string>;

function read(store: Storage, key: string) {
  try {
    return JSON.parse(store.getItem(key) || 'null');
  } catch {
    return null;
  }
}

export function captureAttribution() {
  try {
    const q = new URLSearchParams(location.search);
    const touch: Touch = {};
    PARAMS.forEach((k) => {
      const v = q.get(k);
      if (v) touch[k] = v.slice(0, 120);
    });
    const ref = document.referrer && !document.referrer.includes(location.host) ? document.referrer : '';
    touch.referrer = ref || 'direct';
    touch.landing = location.pathname;
    touch.at = new Date().toISOString();
    if (!read(localStorage, KEY)) localStorage.setItem(KEY, JSON.stringify(touch));
    if (!read(sessionStorage, KEY)) sessionStorage.setItem(KEY, JSON.stringify(touch));
    const pv = Number(sessionStorage.getItem('upgate-pv') || 0) + 1;
    sessionStorage.setItem('upgate-pv', String(pv));
    const pages: string[] = read(sessionStorage, 'upgate-pages') || [];
    if (pages[pages.length - 1] !== location.pathname) pages.push(location.pathname);
    sessionStorage.setItem('upgate-pages', JSON.stringify(pages.slice(-15)));
  } catch {
    /* storage blocked — fine */
  }
}

export function getAttribution() {
  try {
    return {
      first: read(localStorage, KEY) || {},
      session: read(sessionStorage, KEY) || {},
      pageviews: Number(sessionStorage.getItem('upgate-pv') || 1),
      path: read(sessionStorage, 'upgate-pages') || [],
    };
  } catch {
    return { first: {}, session: {}, pageviews: 1, path: [] };
  }
}

/** Fire a GA4 event if analytics is configured. */
export function track(name: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] };
  if (typeof w.gtag === 'function') w.gtag('event', name, params);
}
