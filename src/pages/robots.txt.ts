import type { APIRoute } from 'astro';
import { absolute } from '../lib/url';
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\nDisallow: ${new URL(absolute('thank-you/', site)).pathname}\nDisallow: ${new URL(absolute('demos/', site)).pathname}\n\nSitemap: ${absolute('sitemap-index.xml', site)}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
