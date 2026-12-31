/** What every page needs, and nothing more: the bar at the top, the phone menu, click counts, and each page's own script when it is wanted. */
import { captureAttribution, track } from './attribution';
import { whenCalm } from '../lib/smooth';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);

captureAttribution();

/* ───────── the bar gets a background once the page moves under it ───────── */
const header = $('[data-header]');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 12);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ───────── menu ───────── */
const menu = $<HTMLDialogElement>('[data-menu]');
const openBtn = $<HTMLButtonElement>('[data-menu-open]');
if (menu && openBtn) {
  openBtn.addEventListener('click', () => { menu.showModal(); document.documentElement.style.overflow = 'hidden'; });
  menu.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  menu.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-menu-close], a')) menu.close(); });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches && menu.open) menu.close(); });
}

/* ───────── “Google Meet” opens the window with days and times. If that fails, the link itself still leads to Google Calendar ───────── */
if ($('[data-meet]')) {
  const load = () => import('./meet');
  whenCalm(() => load().catch(() => {}));
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('[data-meet-open]');
    if (!a || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    load().then((m) => m.open()).catch(() => { location.href = a.href; });
  });
}

/* ───────── what people press ───────── */
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest('a');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  if (href.startsWith('mailto:')) track('email_click', { location: location.pathname });
  if (href.includes('wa.me')) track('whatsapp_click', { location: location.pathname });
  if (href.startsWith('tel:')) track('call_click', { location: location.pathname });
  if (href.includes('calendar.google.com') || href.includes('calendar.app.google')) track('meet_click', { location: location.pathname });
  if (href.includes('/demos/')) track('demo_open', { demo: href.split('/demos/')[1].split('/')[0] });
  if (href.includes('/contact/')) track('cta_click', { label: a.textContent?.trim().slice(0, 40) });
});

/* ───────── each page's own script, loaded once the page is calm ───────── */
const modules: [sel: string, load: () => Promise<unknown>][] = [
  ['[data-form]', () => import('./forms')],
  ['[data-planner]', () => import('./planner')],
  ['[data-audit]', () => import('./audit')],
];
modules.forEach(([sel, load]) => {
  if ($(sel)) whenCalm(() => load().catch((err) => console.error('[upgate] module failed', sel, err)));
});
