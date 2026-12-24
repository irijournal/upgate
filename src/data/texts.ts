/** Messages to copy, one page for each kind of business (/texts/…). Edit the words in texts.json. */
import data from './texts.json';

export interface TextPage {
  slug: string;
  /** Slug of the matching page under /for/. */
  for: string;
  /** As it reads in “WhatsApp messages for …”. */
  name: string;
  intro: string; tip: string;
  /** Shown when the messages contain advice that depends on the case, such as aftercare. */
  note?: string;
  items: { when: string; text: string }[];
}
export const TEXTS: TextPage[] = data.items;
const SMALL = new Set(['and', 'or', 'for', 'of', 'the']);
export const titleCase = (s: string) => s.split(' ').map((w) => (SMALL.has(w) ? w : w.replace(/^\p{L}/u, (c) => c.toUpperCase()))).join(' ');
