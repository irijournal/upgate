/** Free audit: Google PageSpeed Insights v5 (mobile) → plain-English results. Reads ?url= so the homepage form can deep-link here. */
const sec = document.querySelector<HTMLElement>('[data-audit]');
const form = document.querySelector<HTMLFormElement>('[data-audit-form]');
if (sec && form) {
  const $ = <T extends Element = HTMLElement>(s: string) => sec.querySelector<T>(s)!;
  const input = form.querySelector<HTMLInputElement>('input[name="url"]')!;
  const human = document.querySelector<HTMLFormElement>('form[data-form="audit"]');
  const MSGS = ['Knocking on your server…', 'Measuring the first paint…', 'Counting layout shifts…', 'Reading your meta tags…', 'Checking colour contrast…', 'Asking Lighthouse for a verdict…'];
  const CATS: [string, string][] = [['performance', 'Speed'], ['seo', 'SEO'], ['accessibility', 'Accessibility'], ['best-practices', 'Best practices']];
  const METRICS: [string, string][] = [['largest-contentful-paint', 'Main content visible (LCP)'], ['first-contentful-paint', 'First paint (FCP)'], ['total-blocking-time', 'Blocking time (TBT)'], ['cumulative-layout-shift', 'Layout shift (CLS)'], ['speed-index', 'Speed index']];

  const normalise = (v: string) => {
    let u = v.trim();
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    try { const x = new URL(u); return /\./.test(x.hostname) ? x.href : ''; } catch { return ''; }
  };
  const color = (n: number) => (n >= 90 ? '#4f8a45' : n >= 50 ? '#e9b845' : '#6d4bc3');

  async function run(raw: string) {
    const target = normalise(raw);
    if (!target) { input.setCustomValidity('Please enter a website address, like yourbusiness.com'); input.reportValidity(); input.setCustomValidity(''); return; }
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
      const p = document.createElement('p');
      p.textContent = `Google’s free test couldn’t finish (${(err as Error).message.slice(0, 120)}). It’s busy sometimes. Try again in a minute, or ask for the free video review below and we’ll run it for you.`;
      box.appendChild(p);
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
    $('[data-au-results]').hidden = false;
    const hs = human?.querySelector<HTMLInputElement>('[name="audit_scores"]'); if (hs) hs.value = summary.join(' · ');
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); run(input.value); });
  const pre = new URLSearchParams(location.search).get('url');
  if (pre) { input.value = pre; run(pre); }
}
