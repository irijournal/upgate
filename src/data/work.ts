import data from './work.json';

/**
 * CONCEPT PROJECTS
 * ─────────────────
 * These are self-initiated concept brands created by Upgate to show process and craft.
 * They are fictional and are always labelled "Concept project" on the site.
 * Edit them in Pages CMS (Concept brands) or in work.json. Real client work goes in with `concept: false`.
 */

export type Project = {
  slug: string;
  concept: boolean;
  name: string;
  tagline: string;
  seoTitle?: string;
  seoDescription?: string;
  industry: string;
  place: string;
  year: string;
  services: string[];
  /** Small icon for the demo’s browser tab: a file in public/emoji. */
  icon: string;
  /** Paintings from the Collection (src/data/art.ts) that show what the brand is about. */
  emoji: string;
  emojis: string[];
  palette: { name: string; hex: string }[];
  ink: string;
  bg: string;
  accent: string;
  fonts: { display: string; text: string };
  summary: string;
  challenge: string;
  approach: string[];
  direction: string;
  experience: { title: string; text: string }[];
  build: string[];
  deliverables: string[];
  measure: string[];
};

export const PROJECTS: Project[] = data.items as Project[];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
