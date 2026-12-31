import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import { SERVICES } from '../data/services';
import { PROJECTS } from '../data/work';
import { INDUSTRIES } from '../data/industries';
import { FOCUS } from '../data/focus';
import { KINDS, TEXTS } from '../data/texts';
import { TOOLS } from '../data/tools';
import { absolute } from '../lib/url';

/** A plain-text map of the site for AI assistants (llmstxt.org), with links on whatever domain this build is served from. */
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => absolute(p, site);
  const posts = (await getCollection('journal', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const systems = (await getCollection('projects', (p) => !p.data.draft)).sort((a, b) => a.data.order - b.data.order);
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description} Contact: ${[SITE.email, SITE.phone && `${SITE.phone} (calls and WhatsApp)`].filter(Boolean).join(', ')}. We reply ${SITE.replyPromise}. No price lists: every project starts with a free demo call, then a fixed written proposal.`,
    '',
    '## Services',
    ...SERVICES.map((s) => `- [${s.name}](${u(`services/${s.slug}/`)}): ${s.short} Typical timeline: ${s.timeline}.`),
    ...FOCUS.map((x) => `- [${x.name}](${u(`services/${x.slug}/`)}): ${x.description}`),
    '',
    '## Technical projects (working sample systems: a real SQL database and job queue run in the page; not client work)',
    ...systems.map((p) => `- [${p.data.title}](${u(`projects/${p.id}/`)}): ${p.data.summary} Typical timeline: ${p.data.timeline}.`),
    '',
    '## Pages for one kind of business',
    ...INDUSTRIES.map((x) => `- [${x.name}](${u(`for/${x.slug}/`)}): ${x.seo.description}`),
    '',
    '## Free tools (run in the browser, nothing is stored)',
    ...TOOLS.map((t) => `- [${t.seo.title.split(':')[0]}](${u(`tools/${t.slug}/`)}): ${t.short}`),
    '',
    '## Concept work (self-initiated projects, clearly labelled, not paying clients)',
    ...PROJECTS.map((p) => `- [${p.name}](${u(`work/${p.slug}/`)}): ${p.summary}`),
    '',
    '## Guides',
    ...posts.map((p) => `- [${p.data.title}](${u(`journal/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Start here',
    `- [Start a project](${u('contact/')}): a short form; we reply ${SITE.replyPromise}`,
    `- [Project planner](${u('plan/')}): build a brief in two minutes`,
    `- [Free website audit](${u('audit/')}): speed, SEO and accessibility check`,
    ...KINDS.map((k) => `- [${k.link}](${u(k.hub)}): for ${TEXTS.filter((t) => t.kind === k.kind).length} kinds of business, in English and Hinglish`),
    `- [How we work](${u('how-we-work/')}): the five steps, usual timelines, payment milestones and what we need from you`,
    `- [FAQ](${u('faq/')})`,
    '',
    '## Notes',
    '- Portfolio brands are self-initiated concept projects, not paying clients.',
    `- Fonts and icons are credited at ${u('credits/')}.`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
