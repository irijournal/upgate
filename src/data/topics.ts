import DATA from './topics.json';

/** The rooms of the journal. Every post belongs to one topic; "Hinglish mein" collects posts by language instead. */
export type Topic = {
  slug: string; name: string; /** One or two words, for the tabs. */ short: string; h1: string; lead: string; service: string; lang?: string;
  seo: { title: string; description: string };
  try: { href: string; label: string };
};
export const TOPICS = DATA.items as Topic[];
export const topicBySlug = (slug: string) => TOPICS.find((t) => t.slug === slug);
/** Does this post belong on that topic's page? */
export const inTopic = (t: Topic, p: { data: { topic: string; lang?: string } }) => (t.lang ? p.data.lang === t.lang : p.data.topic === t.slug);
