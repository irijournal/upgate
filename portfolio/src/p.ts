// Motion for the portfolio: Lenis smooth scroll, GSAP reveals and the Upgate lookout, all off under reduced motion.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: false, anchors: { offset: -70 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.documentElement.classList.add('anim');
}
(window as unknown as { __lenis: Lenis | null }).__lenis = lenis;
gsap.to('.pg', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

/* the 3D lookout from the Upgate site, loaded when it comes near */
const look = $('[data-lookout]');
if (look) new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); import('../../src/scripts/lookout'); } }, { rootMargin: '900px' }).observe(look);

/* greetings in her languages */
const hello = $('[data-hello]');
if (hello) {
  const words = (hello.dataset.words ?? '').split('|');
  let i = 0;
  setInterval(() => {
    i = (i + 1) % words.length;
    if (reduce) { hello.textContent = words[i]; return; }
    gsap.to(hello, { yPercent: -70, opacity: 0, duration: 0.3, onComplete: () => { hello.textContent = words[i]; gsap.fromTo(hello, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'back.out(2)' }); } });
  }, 2000);
}
$$<HTMLButtonElement>('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  const label = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy ?? ''); b.textContent = 'Copied ✓'; } catch { b.textContent = b.dataset.copy ?? ''; }
  setTimeout(() => { b.textContent = label; }, 1800);
}));

if (!reduce) document.fonts.ready.then(() => {
  /* hero: the name rises letter by letter, the marble floats, scroll pulls it all apart */
  const name = SplitText.create('.hero__name span', { type: 'chars', mask: 'chars' });
  gsap.from(name.chars, { yPercent: 115, rotate: 6, duration: 1.3, ease: 'expo.out', stagger: 0.045, delay: 0.15 });
  gsap.from('.hero__head', { y: 90, opacity: 0, scale: 0.9, duration: 1.8, ease: 'expo.out' });
  gsap.from('[data-in]', { y: 22, opacity: 0, duration: 1, stagger: 0.08, delay: 0.8, ease: 'power3.out' });
  gsap.to('.hero__head img', { y: -16, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero__head', { yPercent: -16, rotate: -7, scale: 1.1 }, 0)
    .to('.hero__name .l1', { xPercent: -14 }, 0)
    .to('.hero__name .l2', { xPercent: 14 }, 0)
    .to('.hero__sky', { yPercent: 10, scale: 1.08 }, 0);

  /* headings and blocks */
  $$('[data-split]').forEach((el) => SplitText.create(el, { type: 'lines,words', mask: 'lines', autoSplit: true,
    onSplit: (s) => gsap.from(s.words, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.035, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }) }));
  const ab = SplitText.create('.about__text', { type: 'words' });
  gsap.fromTo(ab.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.about__text', start: 'top 78%', end: 'bottom 50%', scrub: true } });
  $$('mark').forEach((m) => gsap.fromTo(m, { backgroundSize: '0% 42%' }, { backgroundSize: '100% 42%', duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: m, start: 'top 72%', once: true } }));
  $$('[data-count]').forEach((el) => {
    const n = Number(el.dataset.count), suf = el.dataset.suf ?? '', o = { v: 0 };
    gsap.to(o, { v: n, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true }, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-IN') + suf; } });
  });
  for (const [list, from] of [['.hon li', { y: 60, rotate: 2 }], ['.arts li', { y: 30 }], ['.wall li', { y: 40, scale: 0.85 }], ['.langs li', { y: 50 }], ['.chips li', { y: 16 }], ['.field__list li', { x: 30 }], ['.stats li', { y: 40 }], ['.book', { y: 60, rotateY: -20 }]] as const) {
    $$(list).forEach((el, i) => gsap.from(el, { ...from, opacity: 0, duration: 0.9, ease: 'expo.out', delay: (i % 6) * 0.05, scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
  }
  for (const s of ['.about__art img', '.field__art img']) gsap.fromTo(s, { yPercent: -6, scale: 1.14 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } });

  /* education: a ball rolls down the timeline and lights each step (after clevir.li) */
  const track = $('.edu__track');
  if (track) {
    gsap.to('.edu__ball', { y: () => track.offsetHeight - 22, rotate: 720, ease: 'none', scrollTrigger: { trigger: track, start: 'top 62%', end: 'bottom 62%', scrub: 0.6, invalidateOnRefresh: true } });
    $$('.edu li').forEach((li) => ScrollTrigger.create({ trigger: li, start: 'top 64%', onEnter: () => li.classList.add('on'), onLeaveBack: () => li.classList.remove('on') }));
  }

  /* talks: a pinned sideways walk past the tickets on wide screens */
  gsap.matchMedia().add('(min-width: 900px)', () => {
    const sec = $('.talks'), tr = $('.talks__track');
    if (!sec || !tr) return;
    sec.classList.add('pin');
    const dist = () => tr.scrollWidth - sec.clientWidth + 120;
    gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    return () => sec.classList.remove('pin');
  });

  if (fine) {
    const cur = $('.cur');
    if (cur) {
      const cx = gsap.quickTo(cur, 'x', { duration: 0.25 }), cy = gsap.quickTo(cur, 'y', { duration: 0.25 });
      addEventListener('pointermove', (e) => { cx(e.clientX); cy(e.clientY); });
      document.addEventListener('pointerover', (e) => cur.classList.toggle('big', !!(e.target as Element).closest('a, button, .arts li, .wall li, .book')));
    }
    $('.hero')?.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      gsap.to('.hero__head img', { x: nx * 34, rotationY: nx * 14, rotationX: -ny * 9, duration: 1 });
      gsap.to('.hero__sky img', { x: nx * -24, y: ny * -16, duration: 1.4 });
    });
    $$('.hon li').forEach((c) => {
      c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); gsap.to(c, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 16, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 16, duration: 0.4 }); });
      c.addEventListener('pointerleave', () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)' }));
    });
    const fl = $<HTMLImageElement>('.float');
    if (fl) {
      gsap.set(fl, { xPercent: -50, yPercent: -125, rotation: -5 });
      const fx = gsap.quickTo(fl, 'x', { duration: 0.35 }), fy = gsap.quickTo(fl, 'y', { duration: 0.35 });
      $$('.arts li[data-logo]').forEach((li) => {
        li.addEventListener('pointerenter', () => { fl.src = li.dataset.logo ?? ''; gsap.to(fl, { opacity: 1, scale: 1, duration: 0.25 }); });
        li.addEventListener('pointerleave', () => gsap.to(fl, { opacity: 0, scale: 0.9, duration: 0.2 }));
        li.addEventListener('pointermove', (e) => { fx(e.clientX); fy(e.clientY); });
      });
    }
  }
  ScrollTrigger.refresh();
});
