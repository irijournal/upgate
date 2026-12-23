/**
 * Udaan chat: instant answers from the site's own content (chat-kb.json, fetched on first open),
 * a three-question quote helper that fills in the contact form, and AI answers through the
 * Apps Script backend when it has an API key. Visitor text is only ever set with textContent.
 */
type Intent = { id: string; keys: string[]; en: string; hi?: string; chips?: string[]; label?: string };
type Svc = Intent & { slug: string; name: string; chip?: string; timeline: string; qs: string[] };
type Doc = { t: string; a: string; k?: string; l: string; w?: string };
type Hello = { hello: string; chips: string[] };
type KB = { intents: Intent[]; services: Svc[]; docs: Doc[]; start: string[]; pages: Record<string, Hello>; hinglish: string[]; reply: string; fallback: { en: string; hi: string } };
type Msg = { r: 'u' | 'b'; t: string; ai?: boolean };
type Flow = { step: 1 | 2 | 3; svc: string[]; when: string; note: string };
type Ans = { id: string; text: string; chips?: string[]; sure: boolean };

const root = document.querySelector<HTMLElement>('[data-chat]');
if (root) {
  const endpoint = root.dataset.endpoint || '';
  const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const log = root.querySelector<HTMLElement>('[data-chat-log]')!;
  const chipsBox = root.querySelector<HTMLElement>('[data-chat-chips]')!;
  const form = root.querySelector<HTMLFormElement>('[data-chat-form]')!;
  const input = form.querySelector<HTMLInputElement>('input')!;
  const toggle = root.querySelector<HTMLButtonElement>('[data-chat-toggle]')!;
  const teaser = root.querySelector<HTMLElement>('[data-chat-teaser]')!;
  const avatar = root.querySelector('[data-chat-ava] svg');
  const KEY = 'ug-chat-v2';

  const store = (() => { try { return JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { return {}; } })();
  let msgs: Msg[] = Array.isArray(store.msgs) ? store.msgs.slice(-40) : [];
  let flow: Flow | null = store.flow || null;
  let lastChips: string[] = Array.isArray(store.chips) ? store.chips : [];
  const sid: string = store.sid || Math.random().toString(36).slice(2, 12);
  let aiOff = !endpoint;
  let busy = false;
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ msgs: msgs.slice(-40), flow, chips: lastChips, sid, seen: true })); } catch { /* private mode */ } };

  /* ---------- knowledge, loaded once ---------- */
  let kb: KB = { intents: [], services: [], docs: [], start: [], pages: {}, hinglish: [], reply: 'soon', fallback: { en: 'I can’t reach my notes right now. You can [write to us](contact/) and the team will reply.', hi: 'Abhi mere notes load nahi ho rahe. [Yahan likhiye](contact/), team jawab degi.' } };
  let ready: Promise<void> | null = null;
  const load = () => (ready ??= fetch(BASE + 'chat-kb.json').then((r) => r.json()).then((j: KB) => { kb = j; index(); }).catch(() => { ready = null; }));
  toggle.addEventListener('pointerenter', () => load(), { once: true });
  toggle.addEventListener('focus', () => load(), { once: true });

  /* ---------- matching ---------- */
  const norm = (s: string) => ' ' + s.toLowerCase().replace(/[’']/g, '').replace(/&/g, ' and ').replace(/\.(?![a-z])/g, ' ').replace(/[^a-z0-9₹.\s-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const STOP = new Set('a an the is are am was be to of in on at for and or with my me i im you your we our us it its this that these do does did can could would should will what whats how much many when where which who why please hi hello hey hai hain ho ka ki ke ko se mein me main mujhe kya kaise aap tum bhai yaar ek bhi to tell about any some get have has need want like make made build just also there their them they so if but not no yes than then more most very really thing things'.split(' '));
  const stem = (w: string) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
  const toks = (s: string) => [...new Set(norm(s).trim().split(' ').filter((w) => w.length > 1 && !STOP.has(w)).map(stem))];
  /** one typo apart: a swapped, missing, extra or wrong letter (words of five letters or more) */
  const near = (a: string, b: string) => {
    if (a === b) return true;
    const la = a.length, lb = b.length;
    if (Math.min(la, lb) < 5 || Math.abs(la - lb) > 1 || a[0] !== b[0]) return false;
    let i = 0;
    while (i < la && i < lb && a[i] === b[i]) i++;
    if (la === lb) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
    return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  };
  const score = (t: string, words: string[], keys: string[]) => keys.reduce((n, k) => {
    if (t.includes(' ' + k + ' ')) return n + k.split(' ').length;
    if (!k.includes(' ') && k.length >= 5 && words.some((w) => near(w, k))) return n + 1;
    return n;
  }, 0);
  const isHinglish = (t: string) => kb.hinglish.filter((w) => t.includes(' ' + w + ' ')).length >= 2;

  let idx: { d: Doc; T: Set<string>; X: Set<string>; TT: Set<string> }[] = [];
  const idf = new Map<string, number>();
  function index() {
    idx = kb.docs.map((d) => ({ d, T: new Set(toks(d.t + ' ' + (d.k || ''))), X: new Set(toks(d.a.replace(/\]\([^)]*\)/g, ']'))), TT: new Set(toks(d.t)) }));
    const df = new Map<string, number>();
    idx.forEach(({ T, X }) => new Set([...T, ...X]).forEach((w) => df.set(w, (df.get(w) || 0) + 1)));
    df.forEach((c, w) => idf.set(w, Math.log(1 + idx.length / c)));
  }
  /** how well a page answers the question: s overall, hit = question words found in its title */
  function docScore(q: string[], e: (typeof idx)[number]) {
    let s = 0, inTitle = 0, hit = 0;
    for (const w of q) {
      if (e.T.has(w)) { s += 2 * (idf.get(w) || 1); inTitle++; if (e.TT.has(w)) hit++; continue; }
      if (e.X.has(w)) { s += 0.6 * (idf.get(w) || 1); continue; }
      if (w.length >= 5) for (const x of e.T) if (near(w, x)) { s += 1.4 * (idf.get(x) || 1); inTitle++; if (e.TT.has(x)) hit++; break; }
    }
    return { s: inTitle ? s : s * 0.5, hit, n: e.TT.size || 1 };
  }

  let lastSvc: Svc | null = null, lastDoc: Doc | null = null;
  const said = (it: Intent, hi: boolean) => (hi && it.hi) || it.en;
  const timeFor = (name: string, tl: string, hi: boolean) => (hi ? `${name} ke liye lagbhag ${tl} lagte hain.` : `For ${name.toLowerCase()}, plan on about ${tl}.`);
  const GENERIC = new Set(['backend', 'work', 'services', 'demo']);
  const COMBINE = new Set(['price', 'time', 'payment', 'process', 'own', 'edit', 'hosting', 'mobile', 'seo', 'after', 'next', 'content', 'start', 'redesign', 'small', 'team', 'real', 'where']);

  function answer(q: string): Ans {
    const t = norm(q), words = t.trim().split(' '), hi = isHinglish(t), qt = toks(q);
    const rank = <T extends Intent>(list: T[]) => list.map((it) => ({ it, s: score(t, words, it.keys) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s);
    const ints = rank(kb.intents), svcs = rank(kb.services);
    const docs = idx.map((e) => ({ d: e.d, ...docScore(qt, e) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s);
    const top = ints[0], svc = svcs[0]?.it, doc = docs[0];
    const sI = top?.s || 0, sS = svcs[0]?.s || 0, sD = doc?.s || 0;
    if (svc) lastSvc = svc;

    // a quote: hand over to the helper, with the service already picked if one was named
    if (top?.it.id === 'lead' && sI >= sS) return { id: 'lead', text: '', sure: true, chips: svcs.filter((r) => r.s >= sS * 0.6).map((r) => r.it.slug) };
    // “a website for my school”: the page for that kind of business says more than the general one
    const biz = ints.find((r) => r.it.id.startsWith('for:'))?.it;
    if (biz && (!svc || svc.slug === 'website-design-development') && ints.every((r) => r.it.id.startsWith('for:') || GENERIC.has(r.it.id)) && (svc || !(doc && sD >= 8))) return { id: biz.id, text: said(biz, hi), chips: biz.chips || kb.start, sure: true };
    // how long, for a particular service or the project being looked at
    if (top?.it.id === 'time') {
      const s = svc || (sI >= 1 && !sD ? lastSvc : null);
      if (s && /week/i.test(s.timeline)) return { id: 'time', text: `${timeFor(s.name, s.timeline, hi)} [Details](services/${s.slug}/)`, chips: ['Get a free quote', 'How do you work?'], sure: true };
      if (!svc && lastDoc?.w) return { id: 'time', text: timeFor(lastDoc.t, lastDoc.w, hi), chips: ['Get a free quote', 'How do payments work?'], sure: true };
    }
    // a page of the site that answers this exact question beats a loose keyword
    const firm = top && sI >= 2 && !GENERIC.has(top.it.id);
    if (doc && sD >= 6 && !firm && sD >= (Math.max(sI, sS) + 1) * 2 && (doc.hit / doc.n >= 0.6 || ((!top || GENERIC.has(top.it.id)) && doc.hit >= 2 && doc.hit / qt.length >= 0.66))) return fromDoc(docs, true);
    const asked = top && sI >= 2 && COMBINE.has(top.it.id); // “how much for a clinic website”: the question is the price
    if (svc && !asked && (sS > sI || (sS === sI && (!top || GENERIC.has(top.it.id))))) {
      const chips = [svc.qs[0], 'How long does it take?', 'Get a free quote'].filter(Boolean);
      return { id: svc.id, text: svc.en, chips, sure: true };
    }
    if (top && sI >= 1) {
      // two questions in one ("how much and how long for a store?") get two answers
      const part = (it: Intent) => {
        const s = svc || lastSvc;
        return it.id === 'time' && s && /week/i.test(s.timeline) ? timeFor(s.name, s.timeline, hi) : said(it, hi);
      };
      let text = part(top.it);
      const two = ints[1];
      if (two && two.s >= 1 && two.it.en && COMBINE.has(top.it.id) && COMBINE.has(two.it.id)) text += '\n\n' + part(two.it);
      const chips = top.it.chips || ['How does pricing work?', 'Show me your work', 'Get a free quote'].filter((c) => c !== top.it.label);
      return { id: top.it.id, text, chips, sure: sI >= 2 || ints.length === 1 };
    }
    if (doc && sD >= 4) return fromDoc(docs, sD >= 6);
    // not sure: offer the closest things it does know
    const maybe = [...ints.map((r) => r.it.label), ...docs.slice(0, 3).map((r) => r.d.t)].filter((x): x is string => !!x && x.length <= 48);
    const chips = [...new Set(maybe)].slice(0, 3);
    if (chips.length) return { id: 'none', text: hi ? 'Pakka samajh nahi aaya. Inme se kuch poochna tha?' : 'I didn’t quite catch that. Did you mean one of these?', chips: [...chips, 'Talk to the team'], sure: false };
    return { id: 'none', text: hi ? kb.fallback.hi : kb.fallback.en, chips: kb.start, sure: false };
  }
  function fromDoc(docs: { d: Doc; s: number }[], sure: boolean): Ans {
    const d = docs[0].d;
    if (d.w) lastDoc = d;
    const more = docs.slice(1, 4).filter((r) => r.s >= docs[0].s * 0.5 && r.d.t.length <= 48).map((r) => r.d.t);
    return { id: 'doc', text: d.a, chips: [...more.slice(0, 2), 'Get a free quote'], sure };
  }

  /* ---------- the quote helper: three questions, then a filled-in form ---------- */
  const WHEN = ['As soon as possible', 'In 1–2 months', 'In 3+ months', 'Just exploring'];
  const svcChips = () => [...kb.services.filter((s) => s.chip).map((s) => s.chip!), 'Not sure yet'];
  function ask(): Ans {
    if (!flow) return { id: 'none', text: '', sure: true };
    if (flow.step === 1) return { id: 'flow', text: 'Lovely! Three quick questions and I’ll fill in the contact form for you.\n\nFirst: what are we making? Pick one, or type it.', chips: [...svcChips(), 'Cancel'], sure: true };
    if (flow.step === 2) {
      const names = flow.svc.map((s) => kb.services.find((x) => x.slug === s)?.name.toLowerCase()).filter(Boolean);
      return { id: 'flow', text: `${names.length ? `Got it: ${names.join(' and ')}. ` : 'No problem, we’ll work it out together. '}When would you like it live?`, chips: [...WHEN, 'Cancel'], sure: true };
    }
    return { id: 'flow', text: 'Last one: a line about your business or the idea? Or tap Skip.', chips: ['Skip', 'Cancel'], sure: true };
  }
  function startFlow(pre: string[]): Ans {
    flow = { step: pre.length ? 2 : 1, svc: pre, when: '', note: '' };
    const a = ask();
    if (pre.length) a.text = 'Lovely! Two quick questions and I’ll fill in the contact form for you.\n\n' + a.text;
    return a;
  }
  function stepFlow(q: string): Ans | null {
    if (!flow) return null;
    const t = norm(q), words = t.trim().split(' ');
    if (/^ (cancel|stop|never ?mind|no thanks|exit|quit) $/.test(t)) { flow = null; return { id: 'flow', text: 'No problem. Ask me anything else.', chips: kb.start, sure: true }; }
    if (/\?\s*$/.test(q) && flow.step < 3) { flow = null; return null; } // a question: answer it instead
    if (flow.step === 1) {
      const hit = kb.services.find((s) => s.chip && norm(s.chip) === t);
      const ranked = kb.services.map((s) => ({ s, n: score(t, words, s.keys) })).filter((r) => r.n > 0).sort((a, b) => b.n - a.n);
      flow.svc = hit ? [hit.slug] : ranked.filter((r) => r.n >= ranked[0].n * 0.6).map((r) => r.s.slug);
      if (!flow.svc.length && !/not sure/.test(t)) flow.note = q.slice(0, 200);
      flow.step = 2;
      return ask();
    }
    if (flow.step === 2) { flow.when = q.slice(0, 60); flow.step = 3; return ask(); }
    if (!/^ skip $/.test(t)) flow.note = [flow.note, q].filter(Boolean).join(' ').slice(0, 300);
    return finish();
  }
  function finish(): Ans {
    const f = flow!;
    flow = null;
    const names = f.svc.map((s) => kb.services.find((x) => x.slug === s)?.name).filter(Boolean);
    const note = f.note && (/[.!?]$/.test(f.note) ? f.note : f.note + '.');
    const msg = [note, `Looking for: ${names.join(', ') || 'not sure yet'}.`, `When: ${f.when || 'not sure'}.`].filter(Boolean).join(' ');
    const enc = (s: string) => encodeURIComponent(s).replace(/[()]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
    const href = `contact/?${f.svc.length ? `service=${f.svc.join(',')}&` : ''}message=${enc(msg)}`;
    return { id: 'flow', text: `All set! I’ve filled in the form for you: [open the form](${href}). Add your name and email, hit send, and the team replies ${kb.reply}.`, chips: ['What happens after I send it?', 'Ask something else'], sure: true };
  }

  /* ---------- rendering ---------- */
  function rich(el: HTMLElement, text: string, external: boolean) {
    const re = /\[([^\]]{1,80})\]\(([^)\s]{1,800})\)|([\w.+-]+@[\w-]+\.[\w.]+)/g;
    let last = 0, m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      el.append(text.slice(last, m.index));
      last = re.lastIndex;
      const a = document.createElement('a');
      if (m[3]) { a.href = `mailto:${m[3]}`; a.textContent = m[3]; el.append(a); continue; }
      const href = m[2];
      if (/^mailto:/i.test(href)) a.href = href;
      else if (/^https?:/i.test(href)) { if (!external) { el.append(m[1]); continue; } a.href = href; a.target = '_blank'; a.rel = 'noopener'; }
      else if (/^[a-z0-9/]/i.test(href) && !/^[a-z][a-z0-9+.-]*:/i.test(href)) a.href = BASE + href.replace(/^\//, '');
      else { el.append(m[1]); continue; }
      a.textContent = m[1];
      el.append(a);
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
    lastChips = list || [];
    chipsBox.replaceChildren();
    lastChips.slice(0, flow ? 9 : 4).forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cb-chip'; b.textContent = c;
      if (c === 'Cancel' || c === 'Skip') b.classList.add('cb-chip--ghost');
      if (c === 'Get a free quote') b.classList.add('cb-chip--go');
      b.addEventListener('click', () => send(c, true));
      chipsBox.append(b);
    });
    log.scrollTop = log.scrollHeight; // the chips take room from the log, so keep the newest message in view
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
    const dots = typing();
    await load();
    let local = /^ ask something else $/.test(norm(q)) ? { id: 'start', text: 'Sure, what would you like to know?', chips: kb.start, sure: true } : stepFlow(q) || answer(q);
    if (local.id === 'lead') local = startFlow(local.chips || []);
    const quick = fromChip || local.sure || ['greet', 'thanks', 'bye', 'hinglish', 'flow'].includes(local.id);
    let reply: string | null = null, ai = false;
    if (!quick) { reply = await askAI(); ai = !!reply; }
    if (!reply) await new Promise((r) => setTimeout(r, 380 + Math.min(650, local.text.length * 5)));
    dots.remove();
    msgs.push({ r: 'b', t: reply || local.text, ai }); bubble(msgs[msgs.length - 1]);
    chips(ai ? ['Get a free quote', 'Show me your work'] : local.chips);
    save();
    busy = false;
  }

  /* ---------- what to say first, depending on the page ---------- */
  function hello(): Hello {
    const [a, b] = location.pathname.slice(BASE.length - 1).replace(/^\/+/, '').split('/');
    if (a === 'services' && b) {
      const s = kb.services.find((x) => x.slug === b);
      if (s) { lastSvc = s; return { hello: `Looking at ${s.name.toLowerCase()}? Ask me anything about it, or I can set up a free quote in three taps.`, chips: [...s.qs.slice(0, 2), 'How long does it take?', 'Get a free quote'] }; }
    }
    if ((a === 'work' || a === 'demos') && b) {
      const d = kb.docs.find((x) => x.l === `work/${b}/`);
      if (d) return { hello: `${d.t} is one of our concept brands, made up to show what we can do. Want something like it for your business?`, chips: ['Is this a real client?', 'Can you make one like this?', 'Get a free quote'] };
    }
    if (a === 'projects' && b) {
      const d = kb.docs.find((x) => x.l === `projects/${b}/`);
      if (d) { lastDoc = d; return { hello: `This is a sample ${d.t.toLowerCase()} with a live demo. Want one built for your business?`, chips: ['How long would it take?', 'Can you build this for me?', 'Get a free quote'] }; }
    }
    return kb.pages[a] || { hello: 'Hi! I’m Udaan, the little plane from the Upgate logo. What are you working on?', chips: kb.start };
  }

  function greet() {
    const h = hello();
    const m: Msg = { r: 'b', t: h.hello };
    msgs.push(m); bubble(m);
    chips(h.chips);
    save();
  }

  /* ---------- open / close / start over ---------- */
  async function open(on: boolean) {
    root!.classList.toggle('is-open', on);
    toggle.setAttribute('aria-expanded', String(on));
    hideTeaser();
    if (!on) { toggle.focus({ preventScroll: true }); return; }
    setTimeout(() => input.focus({ preventScroll: true }), 250);
    if (log.childElementCount) return;
    await load();
    if (log.childElementCount) return;
    if (!msgs.length) return greet();
    msgs.forEach(bubble);
    const h = hello();
    chips(flow ? ask().chips : lastChips.length ? lastChips : h.chips);
  }
  function reset() {
    msgs = []; flow = null; lastSvc = null; lastDoc = null;
    log.replaceChildren();
    greet();
    input.focus({ preventScroll: true });
  }

  toggle.addEventListener('click', () => open(!root.classList.contains('is-open')));
  root.querySelectorAll('[data-chat-open]').forEach((b) => b.addEventListener('click', () => open(true)));
  root.querySelector('[data-chat-close]')?.addEventListener('click', () => open(false));
  root.querySelector('[data-chat-reset]')?.addEventListener('click', () => { if (!busy) reset(); });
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
