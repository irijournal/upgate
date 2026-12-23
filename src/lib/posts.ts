import { getCollection } from 'astro:content';

/** Every published post, newest first. Posts of the same day keep one fixed order, so “read next” links stay put. */
export const getPosts = async () => (await getCollection('journal', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
