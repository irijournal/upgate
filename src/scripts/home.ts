/** The home page: tabs, the pause button, the slider and the quiz. No library, about two kilobytes. */
import { track } from './attribution';

const all = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── tabs: click, or arrow keys once a tab is in focus ───────── */
all('[data-tabs]').forEach((box) => {
  const tabs = all<HTMLButtonElement>('[role=tab]', box);
  const pick = (tab: HTMLButtonElement) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = tabs[(to + tabs.length) % tabs.length];
      pick(next);
      next.focus();
    });
  });
});

/* ───────── the moving rows ───────── */
all('[data-moving-rows]').forEach((box) => {
  const b = box.querySelector<HTMLButtonElement>('[data-pause]')!;
  b.addEventListener('click', () => {
    const paused = box.classList.toggle('is-paused');
    b.querySelector('span')!.textContent = paused ? 'Let it move' : 'Pause the movement';
  });
});

/* ───────── slider ─────────
   The systems change by themselves while you can see them: a line fills, then the next one comes. It waits while a
   cursor, a finger or the keyboard is on it, one button stops it for good, and with “less motion” it never starts. */
all('[data-slider]').forEach((box) => {
  const track = box.querySelector<HTMLElement>('[data-slide-track]')!;
  const count = track.children.length;
  const step = () => (track.children[1] as HTMLElement).offsetLeft - (track.children[0] as HTMLElement).offsetLeft;
  const at = () => Math.round(track.scrollLeft / step());
  const go = (by: number) => track.scrollTo({ left: ((at() + by + count) % count) * step(), behavior: calm ? 'auto' : 'smooth' });
  const plain = box.dataset.plain !== undefined;
  const per = () => (plain ? Math.max(1, Math.floor(track.clientWidth / step()) - 1) : 1);
  let spent = 0;
  all<HTMLButtonElement>('[data-slide]', box).forEach((b) => b.addEventListener('click', () => {
    spent = 0;
    const end = track.scrollLeft + track.clientWidth > track.scrollWidth - 8, by = Number(b.dataset.slide) * per();
    if (plain) track.scrollTo({ left: by > 0 && end ? 0 : by < 0 && track.scrollLeft < 8 ? track.scrollWidth : track.scrollLeft + by * step(), behavior: calm ? 'auto' : 'smooth' });
    else go(by);
  }));
  if (plain) return;

  const n = box.querySelector<HTMLElement>('[data-slide-n]')!;
  const say = box.querySelector<HTMLElement>('[data-slide-say]')!;
  const line = box.querySelector<HTMLElement>('[data-slide-line]')!;
  const play = box.querySelector<HTMLButtonElement>('[data-slide-play]')!;
  let timer = 0;
  track.addEventListener('scroll', () => { clearTimeout(timer); timer = window.setTimeout(() => { const now = String(at() + 1); if (n.textContent !== now) { n.textContent = now; spent = 0; } }, 90); }, { passive: true });
  if (calm) return say.setAttribute('aria-live', 'polite');

  const SPAN = 7000;
  let on = true, seen = false, held = false, last = 0, raf = 0;
  const tick = (t: number) => {
    raf = 0;
    if (!on || !seen) return;
    if (last && !held) spent += Math.min(100, t - last);
    last = t;
    if (spent > SPAN) { spent = 0; go(1); }
    line.style.setProperty('--k', (spent / SPAN).toFixed(4));
    raf = requestAnimationFrame(tick);
  };
  const run = () => { last = 0; if (on && seen && !raf) raf = requestAnimationFrame(tick); };
  play.hidden = false;
  play.addEventListener('click', () => {
    on = !on;
    play.setAttribute('aria-pressed', String(!on));
    say.setAttribute('aria-live', on ? 'off' : 'polite');
    if (!on) line.style.setProperty('--k', '1'); else { spent = 0; run(); }
  });
  const hold = (h: boolean) => () => { held = h; };
  track.addEventListener('pointerenter', hold(true));
  track.addEventListener('pointerleave', hold(false));
  track.addEventListener('touchstart', hold(true), { passive: true });
  track.addEventListener('touchend', hold(false), { passive: true });
  box.addEventListener('focusin', (e) => { held = (e.target as Element).matches(':focus-visible'); });
  box.addEventListener('focusout', hold(false));
  new IntersectionObserver((es) => { seen = es[0].isIntersecting; run(); }, { threshold: 0.45 }).observe(track);
});

/* ───────── the icons wave each time they come into view ───────── */
if (!calm) {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-in', e.isIntersecting)), { threshold: 0.9 });
  all('[data-wave]').forEach((b) => io.observe(b));
}

/* ───────── myth or fact ───────── */
const quiz = document.querySelector<HTMLElement>('[data-quiz]');
if (quiz) {
  const items = all<HTMLLIElement>('li', quiz);
  const count = quiz.querySelector<HTMLElement>('[data-quiz-n]')!;
  const next = quiz.querySelector<HTMLButtonElement>('[data-quiz-next]')!;
  const end = quiz.querySelector<HTMLElement>('[data-quiz-end]')!;
  let i = 0, right = 0;
  const show = (focus: boolean) => {
    items.forEach((li, k) => (li.hidden = k !== i));
    next.hidden = true;
    count.textContent = `${i + 1} of ${items.length}`;
    if (focus) items[i].querySelector<HTMLElement>('.qz__say')!.focus({ preventScroll: true });
  };
  items.forEach((li) => {
    const why = li.querySelector<HTMLElement>('[data-quiz-why]')!;
    const pick = li.querySelector<HTMLElement>('.qz__pick')!;
    const verdict = li.querySelector<HTMLElement>('[data-quiz-verdict]')!;
    const truth = li.dataset.fact === 'true';
    const word = truth ? 'a fact' : 'a myth';
    why.setAttribute('role', 'status');
    (why.firstElementChild as HTMLElement).hidden = true;
    pick.hidden = false;
    all<HTMLButtonElement>('button', pick).forEach((b) => b.addEventListener('click', () => {
      const ok = (b.dataset.say === 'true') === truth;
      if (ok) right++;
      b.setAttribute('aria-pressed', 'true');
      all<HTMLButtonElement>('button', pick).forEach((x) => (x.disabled = true));
      verdict.textContent = ok ? `Right, it’s ${word}.` : `Not this time, it’s ${word}.`;
      (why.firstElementChild as HTMLElement).hidden = false;
      next.textContent = i === items.length - 1 ? 'See how you did' : 'Next one';
      next.hidden = false;
      next.focus({ preventScroll: true });
    }));
  });
  next.addEventListener('click', () => {
    if (++i < items.length) return show(true);
    items.forEach((li) => (li.hidden = true));
    next.hidden = count.hidden = true;
    end.hidden = false;
    const score = quiz.querySelector<HTMLElement>('[data-quiz-score]')!;
    score.textContent = `${right} of ${items.length} right`;
    score.focus({ preventScroll: true });
    track('quiz_done', { right });
  });
  count.hidden = false;
  show(false);
}
