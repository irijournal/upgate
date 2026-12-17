/** Live cost estimator. Reads options from the DOM (data-* attributes), writes a range + breakdown. */
const root = document.querySelector<HTMLElement>('[data-estimator]');
if (root) {
  type Svc = { slug: string; name: string; min: number; max: number; suffix: string; timeline: string };
  const svcs: Svc[] = JSON.parse(root.dataset.svc || '[]');
  const RUSH = Number(root.dataset.rush || 0.2);
  const inr = (n: number) => '₹' + Math.round(n / 1000).toLocaleString('en-IN') + 'k';
  const full = (n: number) => '₹' + (Math.round(n / 1000) * 1000).toLocaleString('en-IN');
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const q = new URLSearchParams(location.search).get('service');
  if (q) { const el = root.querySelector<HTMLInputElement>(`[name="e_service"][value="${CSS.escape(q)}"]`); if (el) el.checked = true; }

  const calc = () => {
    const slug = $<HTMLInputElement>('[name="e_service"]:checked')?.value;
    const s = svcs.find((x) => x.slug === slug) || svcs[0];
    const scope = $<HTMLInputElement>('[name="e_scope"]:checked');
    const mult = Number(scope?.dataset.mult || 1);
    const rush = $<HTMLInputElement>('[name="e_rush"]:checked')?.value === '1';
    let min = s.min * mult, max = s.max * mult;
    const lines: [string, string][] = [[`${s.name} · ${scope?.parentElement?.querySelector('b')?.textContent || ''}`, `${inr(min)}–${inr(max)}`]];
    const extras: string[] = [];
    root.querySelectorAll<HTMLInputElement>('[name="e_addon"]:checked').forEach((a) => {
      const lo = Number(a.dataset.min), hi = Number(a.dataset.max);
      min += lo; max += hi;
      lines.push([a.dataset.label || '', `+${inr(lo)}–${inr(hi)}`]);
      extras.push(a.dataset.label || '');
    });
    if (rush) { lines.push(['Rush delivery', `+${RUSH * 100}%`]); min *= 1 + RUSH; max *= 1 + RUSH; }
    const range = `${full(min)} – ${full(max)}${s.suffix}`;
    $<HTMLElement>('[data-est-range]').textContent = range;
    $<HTMLElement>('[data-est-time]').textContent = rush ? `${s.timeline} → about 30% faster` : `Typical timeline: ${s.timeline}`;
    const ul = $<HTMLElement>('[data-est-lines]');
    ul.innerHTML = '';
    lines.forEach(([k, v]) => { const li = document.createElement('li'); const a = document.createElement('span'); a.textContent = k; const b = document.createElement('span'); b.textContent = v; li.append(a, b); ul.appendChild(li); });
    const go = $<HTMLAnchorElement>('[data-est-go]');
    go.href = `../contact/?service=${encodeURIComponent(s.slug)}&estimate=${encodeURIComponent(range)}`;
    const form = root.querySelector<HTMLFormElement>('form[data-form="estimate"]');
    if (form) {
      (form.querySelector('[name="estimate"]') as HTMLInputElement).value = range;
      (form.querySelector('[name="services"]') as HTMLInputElement).value = s.name;
      (form.querySelector('[name="message"]') as HTMLInputElement).value = `Scope: ${scope?.value}; extras: ${extras.join(', ') || 'none'}; rush: ${rush ? 'yes' : 'no'}`;
    }
  };
  root.addEventListener('change', (e) => { if ((e.target as HTMLElement).closest('.est__steps')) calc(); });
  calc();
}
