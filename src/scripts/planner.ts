/** Project planner: builds a plain-language brief (no prices) and suggests the demos we'd show. */
const root = document.querySelector<HTMLElement>('[data-planner]');
if (root) {
  type Svc = { slug: string; name: string; timeline: string };
  type Demo = { slug: string; name: string; tagline: string; services: string[]; href: string };
  const svcs: Svc[] = JSON.parse(root.dataset.svc || '[]');
  const demos: Demo[] = JSON.parse(root.dataset.demos || '[]');
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLInputElement>(s));
  const q = new URLSearchParams(location.search).get('service');
  if (q) {
    const el = root.querySelector<HTMLInputElement>(`[name="p_service"][value="${CSS.escape(q)}"]`);
    if (el) { all('[name="p_service"]').forEach((i) => (i.checked = false)); el.checked = true; }
  }
  const text = (tag: string, t: string) => { const e = document.createElement(tag); e.textContent = t; return e; };

  const build = () => {
    let chosen = svcs.filter((s) => all('[name="p_service"]:checked').some((i) => i.value === s.slug));
    if (!chosen.length) chosen = [svcs[0]];
    const goal = $<HTMLInputElement>('[name="p_goal"]:checked')?.value || '';
    const scope = $<HTMLInputElement>('[name="p_scope"]:checked')?.value || '';
    const time = $<HTMLInputElement>('[name="p_time"]:checked')?.value || '';
    const feats = all('[name="p_feature"]:checked').map((i) => i.value);
    const names = chosen.map((s) => s.name);

    $<HTMLElement>('[data-pl-title]').textContent = names.join(' + ');
    const rows: [string, string][] = [
      ['Goal', goal],
      ['Scope', scope],
      ['Typical build time', chosen.map((s) => s.timeline).join(' · ')],
      ['Must-haves', feats.length ? String(feats.length) : 'None yet'],
      ['Timing', time],
    ];
    const ul = $<HTMLElement>('[data-pl-lines]');
    ul.replaceChildren(...rows.map(([k, v]) => { const li = document.createElement('li'); li.append(text('span', k), text('span', v)); return li; }));

    const slugs = chosen.map((s) => s.slug);
    const picks = demos
      .map((d) => ({ d, hit: d.services.filter((x) => slugs.includes(x)).length }))
      .sort((a, b) => b.hit - a.hit)
      .slice(0, 3)
      .map(({ d }) => d);
    $<HTMLElement>('[data-pl-demos]').replaceChildren(...picks.map((d) => {
      const li = document.createElement('li'); const a = document.createElement('a'); a.href = d.href;
      a.append(text('b', d.name), text('small', d.tagline)); li.appendChild(a); return li;
    }));

    const brief = `${names.join(' + ')} · ${scope} · ${goal} · ${time}`;
    const go = $<HTMLAnchorElement>('[data-pl-go]');
    const base = go.href.split('?')[0];
    go.href = `${base}?service=${encodeURIComponent(chosen[0].slug)}&plan=${encodeURIComponent(brief)}`;
    const form = root.querySelector<HTMLFormElement>('form[data-form="plan"]');
    if (form) {
      const set = (n: string, v: string) => { const el = form.querySelector<HTMLInputElement>(`[name="${n}"]`); if (el) el.value = v; };
      set('plan', brief); set('services', names.join(', ')); set('goal', goal); set('timeline', time);
      set('message', `Scope: ${scope}; must-haves: ${feats.join(', ') || 'none'}`);
    }
  };
  root.addEventListener('change', (e) => { if ((e.target as HTMLElement).closest('.pl__steps')) build(); });
  build();
}
