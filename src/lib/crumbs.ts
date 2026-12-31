/**
 * Breadcrumbs. The names of the sections stand here once; the trail at the top of a page (Crumbs.astro),
 * the trails at its end (Trails.astro) and the ones Google reads (lib/schema.ts) are all made from the same list.
 */
import { INDUSTRIES } from '../data/industries';
import { SERVICES } from '../data/services';
import { FOCUS } from '../data/focus';
import { TOOLS } from '../data/tools';
import { KINDS } from '../data/texts';
import { READ_INDUSTRY, READ_PAGE, READ_SERVICE, READ_TOOL } from '../data/reading';

export interface Crumb { name: string; path: string }
/** A way to the page, without “Home”. The last crumb is the page itself. */
export type Trail = Crumb[];

export const AT = {
  services: { name: 'Services', path: 'services/' },
  work: { name: 'Website examples', path: 'work/' },
  projects: { name: 'Software demos', path: 'projects/' },
  guides: { name: 'Guides', path: 'journal/' },
  industries: { name: 'Websites by industry', path: 'for/' },
  texts: { name: 'Message templates', path: 'texts/' },
  tools: { name: 'Free tools', path: 'tools/' },
} satisfies Record<string, Crumb>;

const industry = (slug: string): Trail => {
  const x = INDUSTRIES.find((i) => i.slug === slug);
  return x ? [AT.industries, { name: x.name, path: `for/${x.slug}/` }] : [];
};
const service = (slug: string): Trail => {
  const x = [...SERVICES, ...FOCUS].find((s) => s.slug === slug);
  return x ? [AT.services, { name: x.name, path: `services/${x.slug}/` }] : [];
};
const tool = (slug: string): Trail => {
  const x = TOOLS.find((t) => t.slug === slug);
  return x ? [AT.tools, { name: x.name, path: `tools/${x.slug}/` }] : [];
};
const PAGES: Record<string, string> = { 'audit/': 'Free website audit', 'plan/': 'Project planner', 'playbook/': 'Website playbook' };
const page = (path: string): Trail => {
  const k = KINDS.find((x) => x.hub === path);
  return k ? [AT.texts, { name: k.name, path }] : PAGES[path] ? [{ name: PAGES[path], path }] : [];
};
export const under = { industry, service, tool, page };

/** Every page that lists guides, with the way to it. */
const LISTS: [Trail, string[]][] = [
  ...Object.entries(READ_INDUSTRY).map(([k, ids]): [Trail, string[]] => [industry(k), ids]),
  ...Object.entries(READ_TOOL).map(([k, ids]): [Trail, string[]] => [tool(k), ids]),
  ...Object.entries(READ_PAGE).map(([k, ids]): [Trail, string[]] => [page(k), ids]),
  ...Object.entries(READ_SERVICE).map(([k, ids]): [Trail, string[]] => [service(k), ids]),
  ...FOCUS.map((f): [Trail, string[]] => [service(f.slug), f.read ?? []]),
];
/** Other ways to a guide: the pages that list it, the closest first. One per section and two at most, so the end of the page stays short. */
export function waysTo(id: string): Trail[] {
  const found = LISTS.filter(([t, ids]) => t.length && ids.includes(id)).sort(([, a], [, b]) => a.indexOf(id) - b.indexOf(id));
  const seen = new Set<string>();
  return found.map(([t]) => t).filter((t) => !seen.has(t[0].path) && !!seen.add(t[0].path)).slice(0, 2);
}

/** The second way to a sample system or concept website: a page that shows it and that it fits. */
const SHOWN_ON: Record<string, Trail> = {
  'clinic-appointment-booking-system': industry('clinics'),
  'restaurant-qr-ordering-kitchen-display': industry('restaurants'),
  'school-fees-attendance-portal': industry('schools'),
  'real-estate-lead-crm': industry('real-estate'),
  'ecommerce-inventory-order-management': service('ecommerce-online-stores'),
  'saas-dashboard-subscription-billing': service('web-apps-saas'),
  'ai-support-assistant-knowledge-base': service('ai-assistants-automation'),
  paidal: industry('travel-agents'),
  lakeer: industry('architects'),
  'safed-deewar': industry('photographers'),
  padaav: industry('furniture-stores'),
  'neeli-haandi': service('ecommerce-online-stores'),
  tinka: service('ecommerce-online-stores'),
  'ulta-seedha': industry('fashion'),
  mizaaj: service('ui-ux-app-design'),
  thehraav: service('web-apps-saas'),
};
export function wayFor(here: Crumb): Trail[] {
  const t = SHOWN_ON[here.path.split('/')[1]] ?? [];
  return t.length ? [[...t, here]] : [];
}
