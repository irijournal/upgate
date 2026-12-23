/** The free tools at /tools/. Words are edited in Pages CMS → “Free tools” (tools.json); how each one works is in src/scripts/tools.ts. */
import data from './tools.json';

export interface Tool {
  slug: string;
  name: string;
  emoji: string;
  short: string;
  seo: { title: string; description: string };
  h1: string;
  lead: string;
  steps: { title: string; text: string }[];
  notes: { title: string; text: string; label: string; url: string }[];
  faqs: { q: string; a: string }[];
  next: { ask: string; label: string; href: string };
  /** A guide to read next. */
  guide: { label: string; href: string };
}
export const TOOLS: Tool[] = data.items;

/** The two bigger tools with pages of their own, for lists. */
export const MORE_TOOLS = [
  { name: 'Website audit', short: 'Google’s speed test in plain words, and eight questions about lost enquiries.', emoji: 'doctor', href: 'audit/' },
  { name: 'Project planner', short: 'Five questions that turn an idea into a brief you can send to anyone.', emoji: 'geographer', href: 'plan/' },
];
