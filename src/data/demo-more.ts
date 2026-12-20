import data from './demo-more.json';

/**
 * Extra "real website" sections for the concept demos: how it works, FAQ, closing CTA and a full footer.
 * Every brand here is fictional. Emails use the reserved .example domain so they can never reach a real inbox.
 */
export type DemoMore = {
  howKick?: string;
  howTitle: string;
  steps: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string; button: string; href: string };
  blurb: string;
  cols: { title: string; links: string[] }[];
  contact: { email: string; place: string; hours: string };
  social: { icon: string; label: string }[];
};

export const DEMO_MORE: Record<string, DemoMore> = Object.fromEntries(
  (data.items as (DemoMore & { slug: string })[]).map(({ slug, ...d }) => [slug, d]),
);
