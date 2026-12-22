/** Pages for one kind of business each (/for/clinics/ …). Edit them in Pages CMS → “Websites for…” (src/data/industries.json). */
import data from './industries.json';

export interface Industry {
  slug: string;
  name: string;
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
