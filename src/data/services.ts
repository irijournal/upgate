/** Services. The words live in services.json: edit them in Pages CMS (Services). */
import data from './services.json';

export type Service = {
  slug: string;
  name: string;
  short: string;
  emoji: string;
  color: string;
  timeline: string;
  /** The second button on the page: something to try before talking to us. */
  next: { label: string; href: string };
  seo: { title: string; description: string; h1: string };
  intro: string;
  forWho: string[];
  problems: string[];
  deliverables: string[];
  /** What the price never covers, said up front. */
  notIncluded: string[];
  process: { step: string; text: string }[];
  stack: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const SERVICES: Service[] = data.items as Service[];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

