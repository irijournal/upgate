import data from './chat.json';

/**
 * What Udaan (the site chat) knows without any AI: short, friendly answers matched by keywords.
 * The rest of its knowledge (every FAQ, service, concept brand, sample project and journal post)
 * is pulled from the site's own content by src/pages/chat-kb.json.ts, so it stays current.
 * Links are written as [label](path) and resolved against the site's base URL.
 * {reply}, {email}, {phone}, {call} and {whatsapp} (the last two are links) are filled in from the site settings.
 * When the AI backend is switched on (see backend/SETUP.md), it handles what these can't.
 */
export type Intent = { id: string; keys: string[]; en: string; hi?: string; chips?: string[]; label?: string };

/** Everything below is edited in Pages CMS (Chat assistant), stored in chat.json. */
export const START_CHIPS: string[] = data.start;
export const INTENTS: Intent[] = data.intents as Intent[];
export const FAQ_INTENTS: { id: string; needle: string; label: string; keys: string[] }[] = data.faqIntents;
export const SERVICE_KEYS: Record<string, string[]> = Object.fromEntries(data.services.map((s) => [s.slug, s.keys]));
export const SERVICE_CHIPS: Record<string, string> = Object.fromEntries(data.services.filter((s) => s.chip).map((s) => [s.slug, s.chip]));
export const PAGE_HELLO: Record<string, { hello: string; chips: string[] }> = Object.fromEntries(
  data.pages.map(({ page, ...v }) => [page, v]),
);
export const HINGLISH: string[] = data.hinglish;
