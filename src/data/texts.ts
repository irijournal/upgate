/** Ready texts to copy, one page for each kind of business and purpose (/texts/…). Edit the words in the three JSON files. */
import whatsapp from './texts.json';
import google from './texts-google.json';
import reviews from './texts-reviews.json';

export type TextKind = 'whatsapp' | 'google' | 'reviews';
export interface TextPage {
  slug: string;
  kind: TextKind;
  /** Slug of the matching page under /for/. */
  for: string;
  /** As it reads in “WhatsApp messages for …”. */
  name: string;
  /** Title in Google, up to 60 characters. */
  title: string;
  /** What the page contains, in a few words. */
  covers: string;
  intro: string; tip: string;
  /** Shown when the messages contain advice that depends on the case, such as aftercare. */
  note?: string;
  /** Google profile only: categories to look for, and photos to take. */
  cats?: string[]; photos?: string[];
  /** `when` is the moment (or the review), `h` the heading in the words people search for. */
  items: { when: string; h: string; text: string }[];
  faqs: { q: string; a: string }[];
}

/** The three collections: where their overview lives and what they are called. */
export const KINDS: { kind: TextKind; hub: string; name: string; link: string; of: (name: string) => string; image: string }[] = [
  { kind: 'whatsapp', hub: 'texts/whatsapp-messages/', name: 'WhatsApp messages', link: 'WhatsApp messages to copy', of: (n) => `WhatsApp messages for ${n}`, image: 'og/texts.jpg' },
  { kind: 'google', hub: 'texts/google-business-descriptions/', name: 'Google profile texts', link: 'Google profile texts to copy', of: (n) => `Google profile texts for ${n}`, image: 'og/texts-google.jpg' },
  { kind: 'reviews', hub: 'texts/review-replies/', name: 'Review replies', link: 'Review replies to copy', of: (n) => `Review replies for ${n}`, image: 'og/texts-reviews.jpg' },
];
export const kindOf = (k: TextKind) => KINDS.find((x) => x.kind === k)!;

export const TEXTS: TextPage[] = [
  ...whatsapp.items.map((t) => ({ ...t, kind: 'whatsapp' as const })),
  ...google.items.map((t) => ({ ...t, kind: 'google' as const })),
  ...reviews.items.map((t) => ({ ...t, kind: 'reviews' as const })),
];
const SMALL = new Set(['and', 'or', 'for', 'of', 'the']);
export const titleCase = (s: string) => s.split(' ').map((w) => (SMALL.has(w) ? w : w.replace(/^\p{L}/u, (c) => c.toUpperCase()))).join(' ');
/** The heading without the “(Hinglish)” mark. */
export const plain = (s: string) => s.replace(/ \(Hinglish\)/, '');
