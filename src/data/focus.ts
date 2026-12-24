/** Pages for one clear job each (/services/website-redesign/ …), next to the main services in services.json. */
import data from './focus.json';

export interface Focus {
  slug: string; name: string;
  /** Three paintings from art.ts for the top of the page. */
  art: string[];
  title: string; description: string; h1: string; lead: string;
  button: { label: string; href: string };
  signs: string[];
  /** When you don't need it. */
  skip: string;
  table: { title: string; head: string[]; rows: string[][] };
  build: { title: string; text: string }[];
  /** work/… or projects/… */
  demos: string[];
  time: string; others: string[];
  faqs: { q: string; a: string }[];
  links: string[][];
  read: string[];
}
export const FOCUS: Focus[] = data.items;
