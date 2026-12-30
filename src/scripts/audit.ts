/**
 * Free audit. Part 1: Google PageSpeed Insights v5 (mobile) → plain-English results; ?url= lets the homepage form deep-link here.
 * Without a key of our own (SITE.pagespeedApiKey) Google shares one daily allowance between everybody, and it is often used up.
 * Then the same test opens on Google's own page, and part 2, the enquiry check, works regardless.
 */
import { track } from './attribution';

const review = document.querySelector<HTMLFormElement>('form[data-form="audit"]');
const notes: Record<string, string> = {};
/** What we found travels with the review request. */
function note(k: string, v: string) {
  notes[k] = v;
  const el = review?.querySelector<HTMLInputElement>('[name="audit_scores"]');
  if (el) el.value = Object.values(notes).filter(Boolean).join(' · ');
}

const check = document.querySelector<HTMLElement>('[data-check]');
if (check) {
  const items = Array.from(check.querySelectorAll<HTMLElement>('[data-check-item]'));
  const say = check.querySelector<HTMLElement>('[data-check-say]')!;
  let begun = false;
  check.addEventListener('change', () => {
    if (!begun) { begun = true; track('enquiry_check_start'); }
    const a = items.map((li) => li.querySelector<HTMLInputElement>('input:checked')?.value || '');
    items.forEach((li, i) => { li.querySelector<HTMLElement>('[data-check-fix]')!.hidden = !a[i] || a[i] === 'Yes'; });
    const yes = a.filter((x) => x === 'Yes').length;
    const left = a.filter((x) => !x).length;
    const open = items.filter((_, i) => a[i] && a[i] !== 'Yes').map((li) => li.querySelector('h3')!.textContent!);
    check.querySelector('[data-check-n]')!.textContent = String(yes);
    say.textContent = left
      ? `${left} to go.${open.length ? ' The notes under the questions are your to-do list.' : ''}`
      : yes === items.length ? 'All good. If enquiries are still slow, the offer or the traffic needs a look, not the page.'
      : `Start with this one: ${open[0]}`;
    note('check', `Enquiry check ${yes}/${items.length - left}${open.length ? `, open: ${open.join(' / ')}` : ''}`);
    if (!left) track('enquiry_check_done', { score: yes });
  });
}

const sec = document.querySelector<HTMLElement>('[data-audit]');
const form = document.querySelector<HTMLFormElement>('[data-audit-form]');
if (sec && form) {
  const $ = <T extends Element = HTMLElement>(s: string) => sec.querySelector<T>(s)!;
  const input = form.querySelector<HTMLInputElement>('input[name="url"]')!;
  const human = review;
  const MSGS = ['Knocking on your server…', 'Measuring the first paint…', 'Counting layout shifts…', 'Reading your meta tags…', 'Checking colour contrast…', 'Asking Lighthouse for a verdict…'];
  const CATS: [string, string][] = [['performance', 'Speed'], ['seo', 'SEO'], ['accessibility', 'Accessibility'], ['best-practices', 'Best practices']];
  const METRICS: [string, string][] = [['largest-contentful-paint', 'Main content visible (LCP)'], ['first-contentful-paint', 'First paint (FCP)'], ['total-blocking-time', 'Blocking time (TBT)'], ['cumulative-layout-shift', 'Layout shift (CLS)'], ['speed-index', 'Speed index']];

  const normalise = (v: string) => {
    let u = v.trim();
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    try { const x = new URL(u); return /\./.test(x.hostname) ? x.href : ''; } catch { return ''; }
  };
  const color = (n: number) => (n >= 90 ? '#62d493' : n >= 50 ? '#ffc861' : '#ff9583');

  async function run(raw: string) {
    const target = normalise(raw);
    if (!target) { input.setCustomValidity('Please enter a website address, like yourbusiness.com'); input.reportValidity(); input.setCustomValidity(''); return; }
    track('audit_run');
    sec.hidden = false;
    $('[data-au-loading]').hidden = false; $('[data-au-error]').hidden = true; $('[data-au-results]').hidden = true;
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    let m = 0;
    const tick = setInterval(() => { $('[data-au-msg]').textContent = MSGS[++m % MSGS.length]; }, 2600);
    const params = new URLSearchParams({ url: target, strategy: 'mobile' });
    CATS.forEach(([c]) => params.append('category', c.toUpperCase().replace('-', '_')));
    if (sec.dataset.key) params.set('key', sec.dataset.key);
    try {
      const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params}`);
      const j = await res.json();
      if (!res.ok || !j.lighthouseResult) throw new Error(j?.error?.message || `HTTP ${res.status}`);
      render(target, j.lighthouseResult);
    } catch (err) {
      const box = $('[data-au-error]');
      box.hidden = false;
      box.textContent = '';
      const msg = (err as Error).message;
      const p = document.createElement('p');
      p.textContent = /quota/i.test(msg)
        ? 'Google’s shared test is full for today. The same test runs on Google’s own page, with your address already filled in. Then come back for the eight questions below: they matter just as much.'
        : 'Google could not finish the test on this address. Check the spelling, or run it on Google’s own page. The eight questions below work either way.';
      const row = document.createElement('div'); row.className = 'au-error__row';
      const link = (href: string, label: string, cls: string, out: boolean) => { const a = document.createElement('a'); a.href = href; a.className = `btn ${cls}`; if (out) { a.target = '_blank'; a.rel = 'noopener'; } const s = document.createElement('span'); s.textContent = label; a.appendChild(s); return a; };
      row.append(link(`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(target)}`, 'Run it on Google', '', true), link('#enquiry-check', 'Go to the eight questions', 'btn--ghost', false));
      box.append(p, row);
      track('audit_failed', { reason: /quota/i.test(msg) ? 'quota' : 'other' });
    } finally {
      clearInterval(tick);
      $('[data-au-loading]').hidden = true;
      if (human) { const u = human.querySelector<HTMLInputElement>('[name="url"]'); if (u && !u.value) u.value = target; }
    }
  }

  function render(target: string, lh: any) {
    $('[data-au-url]').textContent = target;
    const scores = $('[data-au-scores]'); scores.innerHTML = '';
    const summary: string[] = [];
    CATS.forEach(([k, label]) => {
      const n = Math.round((lh.categories?.[k]?.score ?? 0) * 100);
      summary.push(`${label} ${n}`);
      const d = document.createElement('div'); d.className = 'sc';
      const ring = document.createElement('div'); ring.className = 'sc__ring'; ring.style.setProperty('--v', String(n)); ring.style.setProperty('--c', color(n));
      const b = document.createElement('b'); b.textContent = String(n); ring.appendChild(b);
      const s = document.createElement('span'); s.textContent = label;
      d.append(ring, s); scores.appendChild(d);
    });
    const dl = $('[data-au-metrics]'); dl.innerHTML = '';
    METRICS.forEach(([id, label]) => {
      const a = lh.audits?.[id]; if (!a) return;
      const row = document.createElement('div'); const dt = document.createElement('dt'); dt.textContent = label; const dd = document.createElement('dd'); dd.textContent = a.displayValue || '—';
      dd.style.color = color(Math.round((a.score ?? 0) * 100)); row.append(dt, dd); dl.appendChild(row);
    });
    const ops = Object.values(lh.audits || {}).filter((a: any) => a.details?.type === 'opportunity' && (a.score ?? 1) < 0.9)
      .sort((a: any, b: any) => (b.details?.overallSavingsMs || 0) - (a.details?.overallSavingsMs || 0)).slice(0, 4) as any[];
    const seo = (lh.categories?.seo?.auditRefs || []).map((r: any) => lh.audits[r.id]).filter((a: any) => a && a.score === 0).slice(0, 3);
    const ol = $('[data-au-ops]'); ol.innerHTML = '';
    [...ops, ...seo].forEach((a: any) => {
      const li = document.createElement('li'); const b = document.createElement('b'); b.textContent = a.title; li.appendChild(b);
      if (a.displayValue) li.append(` — ${a.displayValue}`);
      ol.appendChild(li);
    });
    if (!ol.children.length) { const li = document.createElement('li'); li.textContent = 'No big issues found. Nice! A video review can still spot what’s costing you enquiries.'; ol.appendChild(li); }
    // what each weak score means, and who fixes it
    const next = $('[data-au-next]');
    const map: { id: string; name: string; means: string; fix: string; href: string; link: string }[] = JSON.parse(next.dataset.map || '[]');
    const weak = map.map((x) => ({ ...x, n: Math.round((lh.categories?.[x.id]?.score ?? 1) * 100) })).filter((x) => x.n < 90).sort((a, b) => a.n - b.n);
    const wait = lh.audits?.['largest-contentful-paint']?.displayValue;
    next.replaceChildren(...weak.map((x) => {
      const d = document.createElement('div'); d.className = 'nx'; d.style.setProperty('--c', color(x.n));
      const b = document.createElement('b'); b.textContent = `${x.name}: ${x.n}`;
      const p = document.createElement('p'); p.textContent = `${x.id === 'performance' && wait ? `On a phone, the main part of your page shows after ${wait}. ` : `${x.means} `}${x.fix}`;
      const a = document.createElement('a'); a.href = x.href; a.className = 'link-u'; a.textContent = x.link;
      d.append(b, p, a); return d;
    }));
    $('[data-au-results]').hidden = false;
    note('scores', summary.join(' · '));
    track('audit_done', Object.fromEntries(CATS.map(([k]) => [k.replace('-', '_'), Math.round((lh.categories?.[k]?.score ?? 0) * 100)])));
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); run(input.value); });
  const pre = new URLSearchParams(location.search).get('url');
  if (pre) { input.value = pre; run(pre); }
}
