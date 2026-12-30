/** The busy-day demo on /projects/: draws what src/systems/engine.ts is really doing. Runs only while it is on screen. */
import { Engine, SERVICES, type Service, type Signal } from '../systems/engine.ts';
import { openSQL, whenNear } from '../lib/sqlite';
import { track } from './attribution';

type Dot = { pts: number[]; t: number; ms: number; color: string; r: number; fall?: boolean };
const COLOR = { order: '#ffffff', job: '#7cb7ff', done: '#62d493', fail: '#ff9583' };

const root = document.querySelector<HTMLElement>('[data-engine]');
if (root) whenNear(root, () => openSQL(root.dataset.base || '/').then((SQL) => run(root, new Engine(SQL))).catch(() => {
  root.querySelector('[data-er-said]')!.textContent = 'The engine could not start in this browser. The systems above explain the same ideas in words.';
}), 700);

function run(root: HTMLElement, e: Engine) {
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const said = $('[data-er-said]'), hands = $('[data-er-hands]'), cutBtn = $('[data-act="cut"]'), wa = $('[data-st="whatsapp"]'), waLine = $('[data-er-line]'), rateEl = $('[data-er-rate]');
  const st = Object.fromEntries([...root.querySelectorAll<HTMLElement>('[data-st]')].map((x) => [x.dataset.st!, x]));
  const out = Object.fromEntries([...root.querySelectorAll<HTMLElement>('[data-er]')].map((x) => [x.dataset.er!, x]));
  const n = (v: number) => v.toLocaleString('en-IN');

  /* ── the picture ── */
  const cv = $<HTMLCanvasElement>('[data-er-flow]'), g = cv.getContext('2d')!;
  let W = 0, H = 0, at: Record<string, [number, number]> = {}, dots: Dot[] = [], wires: [number, number][][] = [];
  const measure = () => {
    const box = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    W = box.width; H = box.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    at = {};
    for (const [k, el] of Object.entries(st)) { const r = el.getBoundingClientRect(); at[k] = [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2]; }
    hands.querySelectorAll<HTMLElement>('span').forEach((el, i) => { const r = el.getBoundingClientRect(); at[`w${i + 1}`] = [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2]; });
    wires = [['shop', 'door'], ['door', 'db'], ['db', 'line'], ['line', 'hands'], ...SERVICES.map((s) => ['hands', s])].map(([a, b]) => [at[a], at[b]]);
  };
  const send = (path: string[], color: string, ms: number, r = 3.4, fall = false) => {
    if (still || dots.length > 320) return;
    const pts = path.flatMap((k) => at[k] || at.hands);
    if (pts.length >= 4) dots.push({ pts, t: -Math.random() * 60, ms, color, r, fall });
  };
  const hit = (k: string) => { const el = st[k]; el.classList.add('is-hit'); clearTimeout(Number(el.dataset.t)); el.dataset.t = String(setTimeout(() => el.classList.remove('is-hit'), 160)); };
  const paint = (dt: number) => {
    g.clearRect(0, 0, W, H);
    g.lineWidth = 1.5;
    g.strokeStyle = 'rgba(124, 183, 255, 0.4)';
    g.setLineDash([2, 7]);
    g.lineCap = 'round';
    for (const [a, b] of wires) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    g.setLineDash([]);
    dots = dots.filter((d) => (d.t += dt) < d.ms * (d.fall ? 1.9 : 1));
    for (const d of dots) {
      if (d.t < 0) continue;
      const segs = d.pts.length / 2 - 1, u = Math.min(1, d.t / d.ms) * segs, i = Math.min(segs - 1, Math.floor(u)), f = u - i;
      const e2 = f * f * (3 - 2 * f), x = d.pts[i * 2] + (d.pts[i * 2 + 2] - d.pts[i * 2]) * e2;
      let y = d.pts[i * 2 + 1] + (d.pts[i * 2 + 3] - d.pts[i * 2 + 1]) * e2;
      g.globalAlpha = 1;
      if (d.fall && d.t > d.ms) { const k = (d.t - d.ms) / d.ms; y += 90 * k * k + 12 * k; g.globalAlpha = Math.max(0, 1 - k * 1.1); }
      g.fillStyle = d.color;
      g.beginPath();
      g.arc(x, y, d.r, 0, 6.3);
      g.fill();
    }
    g.globalAlpha = 1;
  };

  /* ── what happened ── */
  let missed = 0, wantHands = true;
  const lines: Partial<Record<Signal['kind'], (s: Signal) => void>> = {
    order(s) {
      if (s.kind !== 'order') return;
      if (s.ok) { send(['shop', 'door', 'db', 'line'], COLOR.order, 900); hit('db'); }
      else { send(['shop', 'door'], COLOR.fail, 420, 3.4, true); if (missed++ % 12 === 0) hit('door'); }
    },
    take(s) { if (s.kind === 'take') { send(['line', `w${s.worker}`], COLOR.job, 260, 3); wantHands = true; } },
    done(s) { if (s.kind === 'done') { send([`w${s.worker}`, s.service], COLOR.done, 420, 3); wantHands = true; if (s.tries > 1) late++; } },
    fail(s) { if (s.kind === 'fail') { send([`w${s.worker}`, s.service, `w${s.worker}`, 'line'], COLOR.fail, 900, 3); wantHands = true; } },
    off() { wantHands = true; }, on() { wantHands = true; }, more() { wantHands = true; }, fewer() { wantHands = true; },
    rescued(s) { if (s.kind === 'rescued') { saved += s.count; if (told === 'unplug') say(`We pulled the plug on half of the servers, in the middle of their work. Two seconds of silence, and the others picked up the ${saved} unfinished job${saved > 1 ? 's' : ''}. No order noticed.`); } },
  };
  let late = 0, saved = 0, told = '';
  e.signal = (s) => lines[s.kind]?.(s);
  const say = (t: string) => { said.textContent = t; };
  const drawHands = () => {
    wantHands = false;
    const kids = hands.children;
    while (kids.length > e.workers.length) hands.lastElementChild!.remove();
    const grew = kids.length !== e.workers.length;
    e.workers.forEach((w, i) => {
      let el = kids[i] as HTMLElement | undefined;
      if (!el) { el = document.createElement('span'); el.textContent = String(i + 1); hands.append(el); if (i > 5) el.classList.add('is-new'); }
      el.classList.toggle('is-busy', !!w.job && !w.off);
      el.classList.toggle('is-off', !!w.off);
    });
    if (grew) measure();
  };

  /* ── the buttons ── */
  let used = false, ending = 0;
  const later = (ms: number, f: () => void) => { clearTimeout(ending); ending = window.setTimeout(f, ms); };
  const acts: Record<string, () => void> = {
    sale() {
      e.sale();
      say('Festival sale. Orders are coming in twelve times faster. The line grows, so more workers join by themselves. No customer sees an error page.');
      later(7600, () => told === 'sale' && say(`The rush is over. ${n(e.placed)} orders so far, and every one of them is written down. The extra workers go home when the line is short again, so you do not pay for them all year.`));
    },
    cut() {
      const down = e.down.has('whatsapp');
      if (down) { late = 0; e.mend('whatsapp'); } else e.cut('whatsapp');
      cutBtn.setAttribute('aria-pressed', String(!down));
      cutBtn.textContent = down ? cutBtn.dataset.label! : 'Bring WhatsApp back';
      wa.classList.toggle('is-down', !down);
      waLine.textContent = down ? 'line is up' : 'line is down';
      say(down ? 'WhatsApp is back. The messages that were waiting go out now, each one once. The customers never knew.' : 'WhatsApp is down. Orders still come in, invoices and couriers carry on, and the messages wait their turn. Each one is tried again a little later, then a little later still.');
    },
    twice() {
      e.sendTwice();
      say('The same order arrived twice: slow internet, and the customer pressed Pay again. It made one order and one payment. The second try got the same answer as the first.');
    },
    last() {
      const sold = e.lastPiece(200);
      say(`200 people pressed Buy on the last piece, in the same second. ${sold === 1 ? 'One got it' : `${sold} got it`}. The other ${200 - sold} read “sold out” before paying, so there is nobody to refund and nobody to apologise to.`);
    },
    unplug() {
      saved = 0;
      const off = e.unplug();
      say(`We pulled the plug on ${off} of the ${e.workers.length} servers, in the middle of their work. Watch the unfinished jobs.`);
    },
  };
  cutBtn.dataset.label = cutBtn.textContent || '';
  root.querySelector('.er__acts')!.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLElement>('[data-act]');
    if (!b) return;
    told = b.dataset.act!;
    if (paused) pause.click();
    acts[told]();
    if (!used) { used = true; track('engine_room', { act: told }); }
  });

  /* ── the clock ── */
  let seen = false, paused = false, raf = 0, last = 0, tick = 0, sec = 0;
  const numbers = () => {
    const show: Record<string, number> = { placed: e.placed, finished: e.finished, waiting: e.waiting, twice: e.twice, oversold: 0, lost: 0 };
    if (sec % 4 === 0) { out.lost.textContent = String(e.lost()); out.oversold.textContent = String(e.b.one('SELECT COUNT(*) FROM stock WHERE qty < 0')); }
    for (const k of ['placed', 'finished', 'waiting', 'twice']) out[k].textContent = String(show[k]);
    $('[data-er-wait]').textContent = String(e.waiting);
    $('[data-er-sql]').textContent = n(e.b.statements);
    rateEl.textContent = e.selling ? 'sale: 30 a second' : 'about 3 a second';
    sec++;
  };
  const loop = (now: number) => {
    raf = seen && !paused && !document.hidden ? requestAnimationFrame(loop) : 0;
    const dt = Math.min(60, now - last);
    last = now;
    if ((tick += dt) >= 50) { e.step(tick); tick = 0; if (wantHands) drawHands(); if (Math.floor(now / 250) !== Math.floor((now - 50) / 250)) numbers(); }
    paint(dt);
  };
  const wake = () => { if (!raf && seen && !paused && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  drawHands();
  measure();
  new ResizeObserver(measure).observe(cv);
  new IntersectionObserver(([x]) => { seen = x.isIntersecting; wake(); }, { rootMargin: '80px' }).observe(root.querySelector('.er__room')!.parentElement!);
  document.addEventListener('visibilitychange', wake);
  const pause = $<HTMLButtonElement>('[data-er-pause]');
  pause.addEventListener('click', () => { paused = !paused; pause.setAttribute('aria-pressed', String(paused)); pause.textContent = paused ? 'Carry on' : 'Pause'; wake(); });
  if (import.meta.env.DEV) (window as unknown as { engine: Engine }).engine = e;
}
export type { Service };
