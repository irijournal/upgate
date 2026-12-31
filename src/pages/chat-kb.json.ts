import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import { SERVICES } from '../data/services';
import { FAQS } from '../data/faqs';
import { PROJECTS } from '../data/work';
import { INDUSTRIES } from '../data/industries';
import { TOOLS } from '../data/tools';
import { CALL, WHATSAPP } from '../lib/talk';
import { INTENTS, FAQ_INTENTS, SERVICE_KEYS, SERVICE_CHIPS, START_CHIPS, PAGE_HELLO, HINGLISH } from '../data/chat-kb';

/**
 * Everything Udaan (the site chat) knows, built from the site's own content at build time.
 * Fetched once, the first time someone opens the chat, so it adds nothing to page weight.
 */
export const GET: APIRoute = async () => {
  const words = { reply: SITE.replyPromise, email: SITE.email, phone: SITE.phone || 'us', call: CALL || 'contact/', whatsapp: WHATSAPP || 'contact/' };
  const fill = (s: string) => Object.entries(words).reduce((t, [k, v]) => t.replaceAll(`{${k}}`, v), s);
  const posts = await getCollection('journal', (p) => !p.data.draft);
  const systems = (await getCollection('projects', (p) => !p.data.draft)).sort((a, b) => a.data.order - b.data.order);

  const intents = [
    ...INTENTS.filter((i) => !FAQ_INTENTS.some((f) => f.id === i.id)).map((i) => ({ ...i, en: fill(i.en), hi: i.hi && fill(i.hi) })),
    ...FAQ_INTENTS.flatMap((f) => {
      const a = FAQS.find((x) => x.q.toLowerCase().includes(f.needle))?.a;
      return a ? [{ id: f.id, label: f.label, keys: f.keys, en: `${a} [More answers](faq/)` }] : [];
    }),
    // “do you make websites for dentists?” → the page for clinics
    ...INDUSTRIES.map((x) => ({ id: `for:${x.slug}`, label: `For ${x.name.toLowerCase()}`, keys: x.keys, en: `Yes. ${x.lead} [See the page for ${x.name.toLowerCase()}](for/${x.slug}/)`, chips: ['Show me your work', 'How does pricing work?', 'Get a free quote'] })),
  ];
  const services = SERVICES.map((s) => ({
    id: `svc:${s.slug}`,
    slug: s.slug,
    name: s.name,
    chip: SERVICE_CHIPS[s.slug],
    timeline: s.timeline,
    keys: [s.name.toLowerCase(), ...(SERVICE_KEYS[s.slug] ?? [])],
    en: `${s.short} [More about ${s.name.toLowerCase()}](services/${s.slug}/)`,
    qs: s.faqs.slice(0, 2).map((f) => f.q),
  }));
  // t: what it's called or asked, k: extra words to find it by, a: the answer, l: where it lives, w: typical timeline
  const docs = [
    ...FAQS.map((f) => ({ t: f.q, a: `${f.a} [More answers](faq/)`, l: 'faq/' })),
    ...SERVICES.flatMap((s) => s.faqs.map((f) => ({ t: f.q, k: s.name, a: `${f.a} [More about ${s.name.toLowerCase()}](services/${s.slug}/)`, l: `services/${s.slug}/` }))),
    ...PROJECTS.map((b) => ({
      t: b.name,
      k: `${b.industry} ${b.tagline} concept brand`,
      a: `${b.name}: ${b.tagline} It’s one of our concept brands (${b.industry.toLowerCase()}), made up to show what we can do, with a [case study](work/${b.slug}/) and a [working demo site](demos/${b.slug}/).`,
      l: `work/${b.slug}/`,
    })),
    ...systems.map((p) => ({
      t: p.data.title,
      k: `${p.data.sector} backend project system`,
      a: `${p.data.summary} It’s a sample build with a live demo, usually ${p.data.timeline}. [See the ${p.data.title.toLowerCase()}](projects/${p.id}/)`,
      l: `projects/${p.id}/`,
      w: p.data.timeline,
    })),
    ...INDUSTRIES.flatMap((x) => x.faqs.map((f) => ({ t: f.q, k: x.name, a: `${f.a} [More for ${x.name.toLowerCase()}](for/${x.slug}/)`, l: `for/${x.slug}/` }))),
    ...TOOLS.map((t) => ({ t: t.seo.title.split(':')[0], k: `${t.name} free tool`, a: `${t.short} It’s free: [open the tool](tools/${t.slug}/)`, l: `tools/${t.slug}/` })),
    ...posts.map((p) => ({ t: p.data.title, k: p.data.tags.join(' '), a: `We wrote about this: [${p.data.title}](journal/${p.id}/). ${p.data.description}`, l: `journal/${p.id}/` })),
  ];

  const kb = {
    intents,
    services,
    docs,
    start: START_CHIPS,
    pages: PAGE_HELLO,
    hinglish: HINGLISH,
    reply: SITE.replyPromise,
    fallback: {
      en: fill('Hmm, I’m not sure about that one. The team will know: [write to us](contact/) or email {email}.'),
      hi: fill('Hmm, ye mujhe pakka nahi pata. Team bata degi: [yahan likhiye](contact/) ya {email} pe mail kijiye.'),
    },
  };
  return new Response(JSON.stringify(kb), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
