/**
 * Upgate forms — one handler for every <form data-form="type">.
 * • validates gently (friendly messages, focus on the first problem)
 * • multi-step: [data-step] panels, [data-next] / [data-back] / [data-goto]
 * • saves drafts in sessionStorage so a refresh never loses a lead
 * • adds attribution (UTM, referrer, landing page, journey) for the CRM sheet
 * • spam: honeypot + time-to-complete are sent to the backend, which files suspects in a Spam tab (nothing is silently dropped)
 * • posts JSON to SITE.formsEndpoint (Google Apps Script), or to FormSubmit while there is none (SITE.emailRelay)
 * • if neither answers, the visitor can send the same text by Gmail, email app or copy, so no lead is lost
 */
import { gsap } from 'gsap';
import { SITE } from '../config/site';
import { getAttribution, track } from './attribution';
import { url } from '../lib/url';

type Data = Record<string, string>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const digits = (s: string) => s.replace(/\D/g, '');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TYPE_LABEL: Record<string, string> = { enquiry: 'New project enquiry', plan: 'Project brief', audit: 'Website audit request', newsletter: 'Journal signup' };

function fields(scope: ParentNode) {
  return Array.from(scope.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select')).filter(
    (el) => el.type !== 'hidden' && !el.closest('.hp') && !el.disabled
  );
}

function labelOf(form: HTMLFormElement, name: string) {
  const el = form.querySelector<HTMLElement>(`[name="${name}"]`);
  return el?.dataset.label || el?.closest<HTMLElement>('[data-label]')?.dataset.label || name.replace(/_/g, ' ');
}

export function serialize(form: HTMLFormElement): Data {
  const out: Data = {};
  new FormData(form).forEach((v, k) => {
    if (typeof v !== 'string') return;
    const val = v.trim();
    if (!val) return;
    out[k] = out[k] ? `${out[k]}, ${val}` : val;
  });
  return out;
}

function errBox(el: HTMLElement) {
  const host = (el.closest('[data-group]') as HTMLElement) || (el.closest('.field') as HTMLElement) || el.parentElement!;
  let box = host.querySelector<HTMLElement>(':scope > .field__err');
  if (!box) {
    box = document.createElement('p');
    box.className = 'field__err';
    box.id = `err-${Math.random().toString(36).slice(2, 8)}`;
    box.setAttribute('aria-live', 'polite');
    host.appendChild(box);
  }
  return box;
}

function setError(el: HTMLElement, msg: string) {
  const box = errBox(el);
  box.textContent = msg;
  el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (msg) el.setAttribute('aria-describedby', box.id);
  else el.removeAttribute('aria-describedby');
}

/** What is wrong with one box, in a friendly sentence. Empty when it is fine. */
function problem(el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): string {
  const v = 'value' in el ? String(el.value).trim() : '';
  if (el.required && el.type === 'checkbox' && !(el as HTMLInputElement).checked) return el.dataset.msg || 'Please tick this to continue.';
  if (el.required && !v) return el.dataset.msg || 'This one’s needed.';
  if (v && el.type === 'email' && !EMAIL.test(v)) return 'That email doesn’t look right — a typo?';
  if (v && el.name === 'contact' && !(v.includes('@') ? EMAIL.test(v) : digits(v).length >= 10 && digits(v).length <= 15)) return v.includes('@') ? 'That email doesn’t look right. A typo?' : 'A 10-digit number, or an email address.';
  if (v && el.dataset.min && v.length < Number(el.dataset.min)) return `A little more detail, please (${el.dataset.min}+ characters).`;
  return '';
}

/** Returns true when every field in `scope` is fine. */
export function validate(scope: HTMLElement): boolean {
  let first: HTMLElement | null = null;
  const seenGroups = new Set<string>();
  for (const el of fields(scope)) {
    if ((el.type === 'checkbox' || el.type === 'radio') && el.closest('[data-group]')) {
      const g = el.closest<HTMLElement>('[data-group]')!;
      const key = el.name;
      if (seenGroups.has(key)) continue;
      seenGroups.add(key);
      if (g.hasAttribute('data-required') && !scope.querySelector(`[name="${key}"]:checked`)) {
        setError(el, g.dataset.msg || 'Pick at least one.');
        first ||= el;
      } else setError(el, '');
      continue;
    }
    const msg = problem(el);
    setError(el, msg);
    if (msg) first ||= el;
  }
  if (first) {
    first.focus({ preventScroll: true });
    first.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    return false;
  }
  return true;
}

function attribution(): Data {
  const a = getAttribution();
  const f = a.first as Record<string, string>;
  const s = a.session as Record<string, string>;
  return {
    utm_source: f.utm_source || '', utm_medium: f.utm_medium || '', utm_campaign: f.utm_campaign || '', utm_term: f.utm_term || '', utm_content: f.utm_content || '',
    gclid: f.gclid || '', referrer: f.referrer || '', landing: f.landing || '', first_seen: f.at || '',
    session_referrer: s.referrer || '', pageviews: String(a.pageviews), journey: (a.path as string[]).join(' → '),
    page: location.pathname, tz: Intl.DateTimeFormat().resolvedOptions().timeZone || '', lang: navigator.language || '',
    device: window.matchMedia('(max-width: 760px)').matches ? 'mobile' : 'desktop',
  };
}

function mailto(form: HTMLFormElement, type: string, data: Data) {
  const lines = Object.entries(data)
    .filter(([k]) => !k.startsWith('_') && !['hp_extra', 'form_type'].includes(k))
    .map(([k, v]) => `${labelOf(form, k)}: ${v}`);
  const subject = `${TYPE_LABEL[type] || 'Website enquiry'}${data.name ? ` — ${data.name}` : ''}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n') + '\n\n(sent from upgate website)')}`;
}

/** The mail service did not take the message: three ways to send the same text by hand, so nobody has to type it again. */
function byHand(status: HTMLElement, link: string, stillTrying = false) {
  const q = new URLSearchParams(link.slice(link.indexOf('?') + 1));
  const subject = q.get('subject') || '';
  const body = q.get('body') || '';
  const text = document.createElement('span');
  text.textContent = stillTrying
    ? 'Our mail service is slow right now and hasn’t confirmed your message yet. We’re still trying, so keep this page open. Or send it yourself with one tap: '
    : 'Almost there. Our mail service isn’t answering, but your message is safe and filled in. Send it yourself with one tap: ';
  const way = (label: string, href: string, blank = false) => {
    const a = document.createElement('a');
    a.className = 'link-u';
    a.href = href;
    a.textContent = label;
    if (blank) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  };
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'link-u';
  copy.textContent = 'Copy the text';
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      copy.textContent = `Copied. Send it to ${SITE.email}`;
    } catch { copy.textContent = `Please write to ${SITE.email}`; }
  });
  status.replaceChildren(text, way('Open Gmail', `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, true), ' · ', way('Open my email app', link), ' · ', copy);
  status.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
}

type Sent = { ok: boolean; id?: string; error?: string };

const SHOW: [string, string][] = [
  ['name', 'Name'], ['phone', 'Phone'], ['email', 'email'], ['about', 'Asking about'], ['services', 'Services'], ['message', 'Message'], ['url', 'Website'], ['budget', 'Budget'], ['goal', 'Goal'], ['timeline', 'Timing'], ['plan', 'Brief'],
  ['audit_scores', 'Audit scores'], ['page', 'Sent from page'], ['landing', 'First page they saw'], ['referrer', 'Came from'], ['utm_source', 'Campaign source'], ['utm_campaign', 'Campaign'], ['journey', 'Pages they read'], ['device', 'Device'],
];
/**
 * FormSubmit answers {"success":"true"} once the form is activated, and {"success":"false"} before that.
 * On a bad day it takes 40 seconds, so we wait a full minute and the visitor is told what is going on meanwhile.
 */
async function relay(p: Data): Promise<Sent> {
  // the same kind of reference the Apps Script backend gives: UPG-261223-7K2M
  const id = `UPG-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const wa = p.phone ? digits(p.phone) : '';
  const body: Data = {
    _subject: `${p._hp || Number(p._elapsed_ms) < 2500 ? '[Possible spam] ' : ''}${TYPE_LABEL[p.form_type] || 'Website enquiry'}: ${p.name || p.email || ''}${p.about ? ` (${p.about})` : ''} · ${id}`,
    _template: 'table',
    _captcha: 'false',
  };
  SHOW.forEach(([k, label]) => { if (p[k]) body[label] = p[k]; });
  body.Reference = id;
  if (wa) body['Reply on WhatsApp'] = `https://wa.me/${wa.length === 10 ? `91${wa}` : wa.replace(/^0+/, '')}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 60000);
  // a plain form post: the browser need not ask for permission first (that question alone once took 10 seconds)
  const text = new URLSearchParams(body).toString();
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8', Accept: 'application/json' },
      body: text,
      keepalive: text.length < 60000, // still delivered when the visitor leaves the page meanwhile (browsers allow this up to 64 KB)
      signal: ctrl.signal,
    });
    const json = await res.json().catch(() => null);
    return String(json?.success) === 'true' ? { ok: true, id } : { ok: false, error: 'relay-not-ready' };
  } catch {
    return { ok: false, error: 'network' };
  } finally {
    clearTimeout(timer);
  }
}

async function send(payload: Data): Promise<Sent> {
  if (!SITE.formsEndpoint) return SITE.emailRelay ? relay(payload) : { ok: false, error: 'no-endpoint' };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(SITE.formsEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // "simple" request: no CORS preflight for Apps Script
      body: JSON.stringify(payload),
      signal: ctrl.signal,
      redirect: 'follow',
    });
    const json = await res.json().catch(() => null);
    return json && json.ok ? { ok: true, id: json.id } : { ok: false, error: json?.error || `http-${res.status}` };
  } catch {
    return { ok: false, error: 'network' };
  } finally {
    clearTimeout(timer);
  }
}

/* ───────── drafts ───────── */
const draftKey = (form: HTMLFormElement) => `upgate-draft-${form.dataset.form}`;
function saveDraft(form: HTMLFormElement) {
  try {
    const d = serialize(form);
    delete d.hp_extra;
    sessionStorage.setItem(draftKey(form), JSON.stringify(d));
  } catch { /* ignore */ }
}
function restore(form: HTMLFormElement, values: Data) {
  Object.entries(values).forEach(([k, v]) => {
    const els = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[name="${k}"]`);
    els.forEach((el) => {
      if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) {
        const parts = v.split(', ');
        if (parts.includes(el.value)) el.checked = true;
      } else if (el.type !== 'hidden' && !el.value) el.value = v;
    });
  });
}

/* ───────── multi-step ───────── */
function initSteps(form: HTMLFormElement) {
  const steps = Array.from(form.querySelectorAll<HTMLElement>('[data-step]'));
  if (!steps.length) return null;
  const bar = form.querySelector<HTMLElement>('[data-progress]');
  const label = form.querySelector<HTMLElement>('[data-step-label]');
  const count = form.querySelector<HTMLElement>('[data-step-count]');
  let i = 0;
  const show = (n: number, focus = true) => {
    i = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach((s, k) => (s.hidden = k !== i));
    bar?.style.setProperty('--progress', String((i + 1) / steps.length));
    if (label) label.textContent = steps[i].dataset.title || '';
    if (count) count.textContent = `${i + 1} / ${steps.length}`;
    if (steps[i].hasAttribute('data-review')) renderReview(form, steps, steps[i]);
    if (!reduce) gsap.fromTo(steps[i], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' });
    if (focus) steps[i].querySelector<HTMLElement>('[data-step-title]')?.focus({ preventScroll: true });
    form.dataset.stepIndex = String(i);
  };
  form.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-next],[data-back],[data-goto]');
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-next')) {
      if (validate(steps[i])) { track('form_step', { form: form.dataset.form, step: i + 1 }); show(i + 1); }
    } else if (t.hasAttribute('data-back')) show(i - 1);
    else show(Number(t.dataset.goto));
    form.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  });
  form.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (e.key === 'Enter' && t.tagName === 'INPUT' && (t as HTMLInputElement).type !== 'submit' && i < steps.length - 1) {
      e.preventDefault();
      steps[i].querySelector<HTMLElement>('[data-next]')?.click();
    }
  });
  show(0, false);
  return { steps, current: () => i, show };
}

function renderReview(form: HTMLFormElement, steps: HTMLElement[], review: HTMLElement) {
  const list = review.querySelector<HTMLElement>('[data-review-list]');
  if (!list) return;
  const data = serialize(form);
  list.innerHTML = '';
  steps.forEach((s, k) => {
    if (s === review) return;
    const names = Array.from(new Set(fields(s).map((f) => f.name))).filter(Boolean);
    names.forEach((n) => {
      const row = document.createElement('div');
      row.className = 'review__row';
      const dt = document.createElement('dt');
      dt.textContent = labelOf(form, n);
      const dd = document.createElement('dd');
      dd.textContent = data[n] || '—';
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.className = 'review__edit';
      edit.dataset.goto = String(k);
      edit.textContent = 'Edit';
      row.append(dt, dd, edit);
      list.appendChild(row);
    });
  });
}

/* ───────── init ───────── */
function prefill(form: HTMLFormElement) {
  const q = new URLSearchParams(location.search);
  const svc = q.get('service');
  if (svc) svc.split(',').forEach((one) => form.querySelectorAll<HTMLInputElement>(`[data-slug="${CSS.escape(one.trim())}"]`).forEach((el) => (el.checked = true)));
  ['plan', 'url', 'message'].forEach((k) => {
    const v = q.get(k);
    const el = form.querySelector<HTMLInputElement>(`[name="${k}"]`);
    if (v && el && !el.value && el.type !== 'radio') el.value = v.slice(0, 500);
  });
}

function init(form: HTMLFormElement) {
  const type = form.dataset.form || 'enquiry';
  const started = Date.now();
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]');
  form.noValidate = true;
  try {
    const d = JSON.parse(sessionStorage.getItem(draftKey(form)) || 'null');
    if (d) restore(form, d);
  } catch { /* ignore */ }
  prefill(form);
  const steps = initSteps(form);
  // A fixed mistake clears while typing, not on blur: a message that vanishes under the finger moves the button away from the tap.
  const recheck = (e: Event) => {
    saveDraft(form);
    const el = e.target as HTMLInputElement;
    if (el.getAttribute('aria-invalid') !== 'true') return;
    const group = el.closest<HTMLElement>('[data-group]');
    if (group ? group.querySelector(':checked') : !problem(el)) setError(el, '');
  };
  form.addEventListener('input', () => track('form_start', { form_type: type }), { once: true });
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (steps && steps.current() < steps.steps.length - 1) { steps.steps[steps.current()].querySelector<HTMLElement>('[data-next]')?.click(); return; }
    if (!validate(form)) return;
    const data = serialize(form);
    // one box takes either a phone number or an email
    if (data.contact) {
      data[data.contact.includes('@') ? 'email' : 'phone'] = data.contact;
      delete data.contact;
    }
    const payload: Data = { ...data, ...attribution(), form_type: type, _elapsed_ms: String(Date.now() - started), _hp: data.hp_extra || '' };
    delete payload.hp_extra;
    if (submit) { submit.disabled = true; submit.classList.add('is-busy'); }
    if (status) status.textContent = 'Sending…';
    const link = mailto(form, type, data);
    let offered = false;
    const wait = [
      window.setTimeout(() => { if (status) status.textContent = 'Still sending. The mail service is a little slow right now, please keep this page open…'; }, 5000),
      window.setTimeout(() => { if (status) { byHand(status, link, true); offered = true; } }, 14000),
    ];
    const res = await send(payload);
    wait.forEach(clearTimeout);
    if (res.ok) {
      track('generate_lead', { form_type: type });
      try { sessionStorage.removeItem(draftKey(form)); } catch { /* ignore */ }
      if (form.dataset.success === 'inline') {
        form.classList.add('is-sent');
        if (status) status.textContent = form.dataset.successText || 'Got it — check your inbox.';
        if (submit) submit.disabled = false;
        return;
      }
      const first = (data.name || '').split(' ')[0];
      location.href = url(`thank-you/?n=${encodeURIComponent(first)}&ref=${encodeURIComponent(res.id || '')}&t=${type}`);
      return;
    }
    // fallback: the message is ready to go by hand, so no lead is ever lost
    track('lead_fallback', { form_type: type, reason: res.error });
    if (status) byHand(status, link);
    if (submit) { submit.disabled = false; submit.classList.remove('is-busy'); }
    // phones have a mail app, many computers don’t; and nothing jumps open once the choice is already on screen
    if (!status || (!offered && window.matchMedia('(pointer: coarse)').matches)) window.location.href = link;
  });
}

document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach(init);
