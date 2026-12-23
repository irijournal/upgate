/** Pages for one kind of business each (/for/clinics/ …). Edit them in Pages CMS → “Websites for…” (src/data/industries.json). */
import data from './industries.json';

export interface Industry {
  slug: string;
  name: string;
  /** Words people type in the chat when they mean this business. */
  keys: string[];
  /** Shown under a sample that fits this business. */
  ask: string;
  emoji: string;
  seo: { title: string; description: string };
  h1: string;
  lead: string;
  example: string;
  checks: { q: string; a: string }[];
  features: { title: string; text: string }[];
  pages: string[];
  rule: { title: string; text: string; source: string; url: string };
  /** Paths of demos to show: work/…, projects/… or services/… */
  links: string[];
  service: string;
  faqs: { q: string; a: string }[];
}
export const INDUSTRIES: Industry[] = data.items;

/** Where the visitor of a concept brand or a live system goes next: the page for that business, or the service behind it. */
const FITS: Record<string, string> = {
  'kesar-and-kettle': 'restaurants', saathi: 'clinics', 'kora-threads': 'fashion', kadam: 'fashion', 'monsoon-run-club': 'gyms-salons', 'vidya-loop': 'coaching',
  'clinic-appointment-booking-system': 'clinics', 'restaurant-qr-ordering-kitchen-display': 'restaurants', 'school-fees-attendance-portal': 'schools', 'real-estate-lead-crm': 'real-estate',
};
const SERVICE_FIT: Record<string, { ask: string; label: string; href: string }> = {
  store: { ask: 'Selling something of your own?', label: 'How we build online stores', href: 'services/ecommerce-online-stores/' },
  product: { ask: 'Building a product of your own?', label: 'How we build web apps', href: 'services/web-apps-saas/' },
  assistant: { ask: 'Answering the same questions all day?', label: 'How we build assistants', href: 'services/ai-assistants-automation/' },
};
const SERVICE_OF: Record<string, keyof typeof SERVICE_FIT> = {
  'mitti-and-co': 'store', hara: 'store', 'ecommerce-inventory-order-management': 'store',
  hisaab: 'product', 'saas-dashboard-subscription-billing': 'product', 'ai-support-assistant-knowledge-base': 'assistant',
};
export function nextFor(slug: string): { ask: string; label: string; href: string; emoji?: string } | undefined {
  const x = INDUSTRIES.find((i) => i.slug === FITS[slug]);
  if (x) return { ask: x.ask, label: `Websites for ${x.name.replace(/^[A-Z](?=[a-zé])/, (c) => c.toLowerCase())}`, href: `for/${x.slug}/`, emoji: x.emoji };
  return SERVICE_FIT[SERVICE_OF[slug]];
}
