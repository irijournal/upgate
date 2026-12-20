/**
 * Udaan chat: instant answers from the site's own notes, and AI answers through the
 * Apps Script backend when it has an API key. Visitor text is only ever set with textContent.
 */
type Intent = { id: string; keys: string[]; en: string; hi?: string; chips?: string[]; name?: string; timeline?: string };
type KB = { intents: Intent[]; services: Intent[]; start: string[]; hinglish: string[]; email: string; fallback: { en: string; hi: string } };
type Msg = { r: 'u' | 'b'; t: string; ai?: boolean };

const root = document.querySelector<HTMLElement>('[data-chat]');
if (root) {
  const kb = JSON.parse(root.querySelector('[data-chat-kb]')?.textContent || '{}') as KB;
  const endpoint = root.dataset.endpoint || '';
  const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const panel = root.querySelector<HTMLElement>('[data-chat-panel]')!;
  const log = root.querySelector<HTMLElement>('[data-chat-log]')!;
  const chipsBox = root.querySelector<HTMLElement>('[data-chat-chips]')!;
  const form = root.querySelector<HTMLFormElement>('[data-chat-form]')!;
  const input = form.querySelector<HTMLInputElement>('input')!;
  const toggle = root.querySelector<HTMLButtonElement>('[data-chat-toggle]')!;
  const teaser = root.querySelector<HTMLElement>('[data-chat-teaser]')!;
  const avatar = root.querySelector('[data-chat-ava] svg');
  const KEY = 'ug-chat-v1';

  const store = (() => { try { return JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { return {}; } })();
  const msgs: Msg[] = Array.isArray(store.msgs) ? store.msgs.slice(-40) : [];
  const sid: string = store.sid || Math.random().toString(36).slice(2, 12);
  let aiOff = !endpoint;
  let busy = false;
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ msgs: msgs.slice(-40), sid, seen: true })); } catch { /* private mode */ } };

  /* ---------- matching ---------- */
  const norm = (s: string) => ' ' + s.toLowerCase().replace(/[’']/g, '').replace(/\.(?![a-z])/g, ' ').replace(/[^a-z0-9₹.\s-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const score = (text: string, keys: string[]) => keys.reduce((n, k) => (text.includes(' ' + k + ' ') ? n + k.split(' ').length : n), 0);
  const isHinglish = (text: string) => kb.hinglish.filter((w) => text.includes(' ' + w + ' ')).length >= 2;

  function answer(q: string): { text: string; chips?: string[]; id: string } {
    const t = norm(q), hi = isHinglish(t);
    let best: Intent | null = null, top = 0;
    for (const it of kb.intents) { const s = score(t, it.keys); if (s > top) { top = s; best = it; } }
    let svc: Intent | null = null, stop = 0;
    for (const it of kb.services) { const s = score(t, it.keys); if (s > stop) { stop = s; svc = it; } }
    if (svc && best?.id === 'time') {
      const link = `[Details](services/${svc.id.slice(4)}/)`, tl = svc.timeline || '';
      if (/week/i.test(tl)) return { id: 'time', text: hi ? `${svc.name} ke liye lagbhag ${tl} lagte hain. ${link}` : `For ${svc.name!.toLowerCase()}, plan on about ${tl}. ${link}`, chips: ['How much does it cost?', 'Book a free demo call'] };
    }
    if (svc && stop >= top) return { id: svc.id, text: svc.en, chips: ['How long does it take?', 'Show me your work'] };
    if (best && top > 0) return { id: best.id, text: (hi && best.hi) || best.en, chips: best.chips };
    return { id: 'none', text: hi ? kb.fallback.hi : kb.fallback.en, chips: kb.start };
  }

  /* ---------- rendering ---------- */
  function rich(el: HTMLElement, text: string, external: boolean) {
    const re = /\[([^\]]{1,80})\]\(([^)\s]{1,200})\)|([\w.+-]+@[\w-]+\.[\w.]+)/g;
    let last = 0, m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      el.append(text.slice(last, m.index));
      const a = document.createElement('a');
      if (m[3]) { a.href = `mailto:${m[3]}`; a.textContent = m[3]; }
      else {
        const href = m[2];
        if (/^mailto:/i.test(href)) a.href = href;
        else if (/^https?:/i.test(href)) { if (!external) { el.append(m[1]); last = re.lastIndex; continue; } a.href = href; a.target = '_blank'; a.rel = 'noopener'; }
        else a.href = BASE + href.replace(/^\//, '');
        a.textContent = m[1];
      }
      el.append(a);
      last = re.lastIndex;
    }
    el.append(text.slice(last));
  }

  function bubble(m: Msg) {
    const row = document.createElement('div');
    row.className = `cb-row cb-row--${m.r === 'u' ? 'user' : 'bot'}`;
    if (m.r === 'b' && avatar) {
      const mini = document.createElement('span');
      mini.className = 'cb-mini';
      const svg = avatar.cloneNode(true) as SVGSVGElement;
      svg.setAttribute('width', '22'); svg.setAttribute('height', '16');
      mini.append(svg);
      row.append(mini);
    }
    const b = document.createElement('div');
    b.className = 'cb-msg';
    if (m.r === 'u') b.textContent = m.t; else rich(b, m.t, !m.ai);
    row.append(b);
    log.append(row);
    log.scrollTop = log.scrollHeight;
  }

  function chips(list?: string[]) {
    chipsBox.replaceChildren();
    (list || []).slice(0, 4).forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cb-chip'; b.textContent = c;
      b.addEventListener('click', () => send(c, true));
      chipsBox.append(b);
    });
  }

  function typing() {
    const row = document.createElement('div');
    row.className = 'cb-row cb-row--bot';
    row.innerHTML = '<div class="cb-msg cb-typing" aria-label="Udaan is typing"><i></i><i></i><i></i></div>';
    log.append(row);
    log.scrollTop = log.scrollHeight;
    return row;
  }

  /* ---------- AI (optional) ---------- */
  async function askAI(): Promise<string | null> {
    if (aiOff) return null;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'chat', sid, page: location.pathname, messages: msgs.slice(-10).map((m) => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.t })) }),
        signal: ctrl.signal,
        redirect: 'follow',
      });
      const j = await res.json();
      if (j?.ok && typeof j.reply === 'string' && j.reply.trim()) return j.reply.trim();
      if (j?.error === 'chat_off') aiOff = true;
      return null;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function send(text: string, fromChip = false) {
    const q = text.trim().slice(0, 500);
    if (!q || busy) return;
    busy = true;
    chips();
    msgs.push({ r: 'u', t: q }); bubble(msgs[msgs.length - 1]); save();
    const local = answer(q);
    const quick = fromChip || ['greet', 'thanks', 'bye', 'hinglish'].includes(local.id);
    const dots = typing();
    let reply: string | null = null, ai = false;
    if (!quick) { reply = await askAI(); ai = !!reply; }
    if (!reply) await new Promise((r) => setTimeout(r, 450 + Math.min(700, local.text.length * 6)));
    dots.remove();
    msgs.push({ r: 'b', t: reply || local.text, ai }); bubble(msgs[msgs.length - 1]); save();
    chips(ai ? ['Book a free demo call', 'Show me your work'] : local.chips);
    busy = false;
  }

  /* ---------- open / close ---------- */
  function open(on: boolean) {
    root!.classList.toggle('is-open', on);
    toggle.setAttribute('aria-expanded', String(on));
    hideTeaser();
    if (on) {
      if (!log.childElementCount) {
        if (msgs.length) msgs.forEach(bubble);
        else {
          const hello: Msg = { r: 'b', t: 'Hi! I’m Udaan, the little plane from the Upgate logo. What are you working on?' };
          msgs.push(hello); bubble(hello); save();
        }
        chips(kb.start);
      }
      setTimeout(() => input.focus({ preventScroll: true }), 250);
    } else toggle.focus({ preventScroll: true });
  }

  toggle.addEventListener('click', () => open(!root.classList.contains('is-open')));
  root.querySelectorAll('[data-chat-open]').forEach((b) => b.addEventListener('click', () => open(true)));
  root.querySelector('[data-chat-close]')?.addEventListener('click', () => open(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('is-open')) open(false); });
  form.addEventListener('submit', (e) => { e.preventDefault(); const v = input.value; input.value = ''; send(v); });

  /* ---------- teaser, once per visit ---------- */
  function hideTeaser() { teaser.classList.remove('is-on'); }
  root.querySelector('[data-chat-teaser-x]')?.addEventListener('click', () => { hideTeaser(); save(); });
  if (!store.seen) {
    setTimeout(() => { if (!root.classList.contains('is-open')) { teaser.classList.add('is-on'); save(); setTimeout(hideTeaser, 9000); } }, 6500);
  }

  /* ---------- eyes follow the cursor ---------- */
  const pupils = root.querySelectorAll<SVGGElement>('.udaan__pupils');
  let raf = 0;
  addEventListener('pointermove', (e) => {
    if (raf || e.pointerType === 'touch') return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const r = toggle.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160) * 1.4;
      pupils.forEach((p) => (p.style.transform = `translate(${((dx / d) * k).toFixed(2)}px, ${((dy / d) * k).toFixed(2)}px)`));
    });
  }, { passive: true });
}
