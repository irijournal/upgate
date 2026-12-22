import type { APIRoute } from 'astro';
import { absolute } from '../lib/url';
export const GET: APIRoute = ({ site }) =>
  // The demos and the thank-you page carry a noindex tag. Crawlers must be allowed in to read it.
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml', site)}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
