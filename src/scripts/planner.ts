/** Project planner: builds a plain-language brief (no prices), shows what each size contains for the chosen service, and suggests demos. */
import { track } from './attribution';

function copyButton(btn: Element | null, label: Element | null, text: () => string, event: string) {
  btn?.addEventListener('click', async () => {
    const was = label?.textContent || '';
    try { await navigator.clipboard.writeText(text()); if (label) label.textContent = 'Copied'; } catch { if (label) label.textContent = 'Press and hold to copy'; }
    track(event);
    setTimeout(() => { if (label) label.textContent = was; }, 2200);
  });
}
const tpl = document.querySelector('[data-tpl]');
if (tpl) copyButton(document.querySelector('[data-tpl-copy]'), document.querySelector('[data-tpl-copy-t]'), () => `WEBSITE BRIEF\n\n${[...tpl.children].map((li, i) => `${i + 1}. ${li.textContent}\n   `).join('\n')}`, 'brief_template_copy');

const root = document.querySelector<HTMLElement>('[data-planner]');
if (root) {
  type Svc = { slug: string; name: string; timeline: string; group: string };
  type Scope = { id: string; label: string; includes: { for: string; items: string[] }[] };
  type Demo = { slug: string; name: string; tagline: string; services: string[]; href: string };
  const svcs: Svc[] = JSON.parse(root.dataset.svc || '[]');
  const scopes: Scope[] = JSON.parse(root.dataset.scopes || '[]');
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
    // sizes and must-haves follow the first thing picked, and everything picked
    const groups = chosen.map((s) => s.group);
    const includes = (id: string) => scopes.find((s) => s.id === id)?.includes.find((x) => x.for === groups[0])?.items || [];
    root.querySelectorAll<HTMLElement>('[data-pl-inc]').forEach((ul) => ul.replaceChildren(...includes(ul.dataset.plInc!).map((t) => text('li', t))));
    root.querySelectorAll<HTMLElement>('[data-for]').forEach((el) => {
      el.hidden = !el.dataset.for!.split(' ').some((g) => groups.includes(g));
      if (el.hidden) el.querySelector('input')!.checked = false;
    });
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
    const size = scopes.find((s) => s.label === scope);
    root.dataset.brief = ['PROJECT BRIEF', '', `What: ${names.join(' + ')}`, `Goal: ${goal}`, `Size: ${scope}${size ? ` (${includes(size.id).join('; ')})` : ''}`, `Must-haves: ${feats.join(', ') || 'none yet'}`, `Timing: ${time}`].join('\n');
    const form = root.querySelector<HTMLFormElement>('form[data-form="plan"]');
    if (form) {
      const set = (n: string, v: string) => { const el = form.querySelector<HTMLInputElement>(`[name="${n}"]`); if (el) el.value = v; };
      set('plan', brief); set('services', names.join(', ')); set('goal', goal); set('timeline', time);
      set('message', `Size: ${scope}; must-haves: ${feats.join(', ') || 'none'}`);
    }
  };
  let begun = false;
  root.addEventListener('change', (e) => {
    if (!(e.target as HTMLInputElement).name?.startsWith('p_')) return;
    if (!begun) { begun = true; track('planner_start'); }
    build();
  });
  copyButton(root.querySelector('[data-pl-copy]'), root.querySelector('[data-pl-copy-t]'), () => root.dataset.brief || '', 'planner_copy');
  build();
}
