import type { APIRoute } from 'astro';
import { getPosts } from '../../lib/posts';
import { topicBySlug } from '../../data/topics';

/** What the journal's search box looks through. Fetched the first time someone taps the box. */
export const GET: APIRoute = async () =>
  new Response(JSON.stringify((await getPosts()).map((p) => ({ t: p.data.title, d: p.data.description, k: `${p.data.tags.join(' ')} ${topicBySlug(p.data.topic)?.name ?? ''}`, u: p.id }))), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
