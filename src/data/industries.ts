/** Pages for one kind of business each (/for/clinics/ …). Edit them in Pages CMS → “Websites for…” (src/data/industries.json). */
import data from './industries.json';

export interface Industry {
  slug: string;
  name: string;
  /** For the headings: “clinic website”, who visits it (“patients”), and what our samples show (“Clinic booking system”). */
  site: string; visitors: string; samples: string;
  /** Words people type in the chat when they mean this business. */
  keys: string[];
  /** Shown under a sample that fits this business. */
  ask: string;
  seo: { title: string; description: string };
  h1: string;
  lead: string;
  example: string;
  checks: { q: string; a: string }[];
  features: { title: string; text: string }[];
  pages: string[];
  rule: { title: string; text: string; source?: string; url?: string };
  /** Paths of demos to show: work/…, projects/… or services/… */
  links: string[];
  service: string;
  faqs: { q: string; a: string }[];
  /** Has a page, but isn't listed in the footer, on the home page or on service pages. */
  more?: boolean;
}
export const INDUSTRIES: Industry[] = data.items;
export const MAIN_INDUSTRIES = INDUSTRIES.filter((x) => !x.more);

/** How /for/ sorts them. A page that is in no group is listed under the last one. */
const SORTED: [string, string[]][] = [
  ['Health', ['clinics', 'dentists', 'physiotherapists', 'diagnostic-labs', 'veterinary-clinics']],
  ['Food, stays & travel', ['restaurants', 'bakeries', 'hotels', 'travel-agents']],
  ['Teaching', ['schools', 'coaching', 'preschools', 'music-academies', 'driving-schools']],
  ['Homes & property', ['real-estate', 'interior-designers', 'architects', 'furniture-stores', 'home-services', 'packers-movers']],
  ['Style, fitness & events', ['fashion', 'jewellers', 'gyms-salons', 'photographers', 'wedding-planners']],
  ['Firms, factories & causes', ['ca-law-firms', 'recruitment-agencies', 'manufacturers', 'car-workshops', 'ngos']],
];
const placed = new Set(SORTED.flatMap(([, slugs]) => slugs));
export const INDUSTRY_GROUPS = SORTED.map(([name, slugs], i) => ({
  name,
  items: [...slugs.map((s) => INDUSTRIES.find((x) => x.slug === s)).filter((x) => !!x), ...(i === SORTED.length - 1 ? INDUSTRIES.filter((x) => !placed.has(x.slug)) : [])],
}));
/** The other pages of the same group first, then the main ones, up to eight. */
export const industriesNear = (slug: string) => {
  const group = INDUSTRY_GROUPS.find((g) => g.items.some((x) => x.slug === slug))?.items ?? [];
  return [...new Set([...group, ...MAIN_INDUSTRIES])].filter((x) => x.slug !== slug).slice(0, 8);
};

/** Where the visitor of a concept brand or a live system goes next: the page for that business, or the service behind it. */
const FITS: Record<string, string> = {
  paidal: 'travel-agents', lakeer: 'interior-designers', 'safed-deewar': 'photographers',
  'clinic-appointment-booking-system': 'clinics', 'restaurant-qr-ordering-kitchen-display': 'restaurants', 'school-fees-attendance-portal': 'schools', 'real-estate-lead-crm': 'real-estate',
};
const SERVICE_FIT: Record<string, { ask: string; label: string; href: string }> = {
  site: { ask: 'Got a place people should visit?', label: 'How we design websites', href: 'services/website-design-development/' },
  store: { ask: 'Selling something of your own?', label: 'How we build online stores', href: 'services/ecommerce-online-stores/' },
  product: { ask: 'Building a product of your own?', label: 'How we build web apps', href: 'services/web-apps-saas/' },
  assistant: { ask: 'Answering the same questions all day?', label: 'How we build assistants', href: 'services/ai-assistants-automation/' },
};
const SERVICE_OF: Record<string, keyof typeof SERVICE_FIT> = {
  'neeli-haandi': 'store', tinka: 'store', padaav: 'store', 'ulta-seedha': 'site', 'ecommerce-inventory-order-management': 'store',
  mizaaj: 'product', thehraav: 'product', 'saas-dashboard-subscription-billing': 'product', 'ai-support-assistant-knowledge-base': 'assistant',
};
export function nextFor(slug: string): { ask: string; label: string; href: string } | undefined {
  const x = INDUSTRIES.find((i) => i.slug === FITS[slug]);
  if (x) return { ask: x.ask, label: `Websites for ${x.name.replace(/^[A-Z](?=[a-zé])/, (c) => c.toLowerCase())}`, href: `for/${x.slug}/` };
  return SERVICE_FIT[SERVICE_OF[slug]];
}
