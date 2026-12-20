/**
 * What Udaan (the site chat) knows without any AI: short, friendly answers matched by keywords.
 * Links are written as [label](path) and resolved against the site's base URL.
 * When the AI backend is switched on (see backend/SETUP.md), these are the instant fallback.
 */
export type Intent = { id: string; keys: string[]; en: string; hi?: string; chips?: string[] };

export const START_CHIPS = ['What do you build?', 'How much does it cost?', 'How long does it take?', 'Show me your work'];

export const INTENTS: Intent[] = [
  {
    id: 'greet',
    keys: ['hi', 'hii', 'hello', 'hey', 'namaste', 'hola', 'good morning', 'good evening', 'yo'],
    en: 'Hi! I’m Udaan, the little plane from the Upgate logo. Ask me anything about websites, stores, apps or AI.',
    hi: 'Namaste! Main Udaan hoon, Upgate ke logo wala chhota sa plane. Website, store, app ya AI, kuch bhi poochiye.',
    chips: START_CHIPS,
  },
  {
    id: 'price',
    keys: ['price', 'pricing', 'cost', 'costs', 'budget', 'charges', 'charge', 'fees', 'fee', 'quote', 'rate', 'rates', 'kitna', 'kitne', 'paisa', 'paise', 'rupees', 'rs', 'how much', 'expensive', 'cheap', 'affordable', 'kharcha'],
    en: 'It depends on what you need, so there’s no fixed price list. Tell us a bit about the project and you’ll get a written quote after a short call. [Start here](contact/)',
    hi: 'Ye project pe depend karta hai, isliye fixed price list nahi hai. Thoda sa bata dijiye kya chahiye, ek chhoti call ke baad written quote mil jayega. [Yahan se shuru karein](contact/)',
    chips: ['How long does it take?', 'Book a free demo call'],
  },
  {
    id: 'time',
    keys: ['how long', 'timeline', 'time', 'days', 'weeks', 'deadline', 'kitna time', 'kitne din', 'kab tak', 'jaldi', 'urgent', 'quick', 'turnaround', 'when can'],
    en: 'Rough guide: a business website takes 3–6 weeks, an online store 4–8, a brand identity 2–5, and a web app 6–16. [The full breakdown](journal/how-long-does-a-website-take/)',
    hi: 'Andaza: business website 3–6 hafte, online store 4–8, brand identity 2–5, aur web app 6–16 hafte. [Poori details](journal/how-long-does-a-website-take/)',
    chips: ['How much does it cost?', 'Book a free demo call'],
  },
  {
    id: 'services',
    keys: ['what do you do', 'what do you build', 'services', 'service', 'offer', 'kya karte', 'kya banate', 'help with', 'what can you'],
    en: 'Websites, online stores, web apps and SaaS, AI assistants, brand identities, UI/UX and 3D or animated sites. We also look after sites once they’re live. [See everything](services/)',
    hi: 'Websites, online stores, web apps aur SaaS, AI assistants, branding, UI/UX aur 3D/animated sites. Launch ke baad bhi site sambhalte hain. [Sab dekhiye](services/)',
    chips: ['Show me your work', 'How much does it cost?'],
  },
  {
    id: 'work',
    keys: ['portfolio', 'work', 'samples', 'sample', 'examples', 'example', 'previous', 'case study', 'case studies', 'demo sites', 'show me', 'kaam dikhao'],
    en: 'Have a look at our [concept brands](work/), each with a working demo site, and the [backend projects](projects/) you can click through.',
    chips: ['What do you build?', 'Book a free demo call'],
  },
  {
    id: 'backend',
    keys: ['backend', 'back end', 'api', 'database', 'crm', 'admin panel', 'booking system', 'erp', 'inventory', 'login system'],
    en: 'Yes, the back end too: booking systems, order and stock tools, CRMs, dashboards and billing. Each of our [backend projects](projects/) has a demo you can play with.',
  },
  {
    id: 'demo',
    keys: ['free demo', 'demo call', 'book a call', 'book a free demo call', 'trial', 'mockup', 'meeting', 'call'],
    en: 'Sure. Pick a time through the [contact form](contact/) and we’ll show you what your site could look like before you decide anything.',
    hi: 'Bilkul. [Contact form](contact/) bhar dijiye, hum call pe dikha denge ki aapki site kaisi dikh sakti hai.',
  },
  {
    id: 'contact',
    keys: ['contact', 'email', 'mail', 'phone', 'whatsapp', 'talk', 'reach', 'number', 'person', 'team', 'human', 'baat'],
    en: 'Easiest is the [contact form](contact/), it takes a minute. Or write to upgate.in@gmail.com.',
    hi: 'Sabse aasaan: [contact form](contact/), ek minute lagta hai. Ya upgate.in@gmail.com pe mail kar dijiye.',
  },
  {
    id: 'where',
    keys: ['where are you', 'location', 'based', 'city', 'office', 'remote', 'abroad', 'international', 'outside india', 'usa', 'uk', 'dubai', 'canada', 'australia'],
    en: 'We’re a remote studio in India and work with people across India and abroad, over video calls and WhatsApp.',
  },
  {
    id: 'audit',
    keys: ['audit', 'check my site', 'check my website', 'review my site', 'review my website', 'slow', 'speed', 'pagespeed', 'lighthouse'],
    en: 'Try the [free website audit](audit/). Paste your link and you’ll see speed, SEO and accessibility scores in about a minute.',
  },
  {
    id: 'seo',
    keys: ['seo', 'google', 'rank', 'ranking', 'search', 'traffic'],
    en: 'Every site we build is set up for Google from day one: fast pages, clean structure, proper titles and schema. For ongoing SEO there are [care plans](services/care-seo-growth/).',
  },
  {
    id: 'payment',
    keys: ['payment', 'pay', 'advance', 'upi', 'invoice', 'installment', 'emi', 'milestone'],
    en: 'Payments go in milestones, agreed in the proposal before anything starts. The [FAQ](faq/) has the details.',
  },
  {
    id: 'who',
    keys: ['who are you', 'your name', 'are you a bot', 'are you ai', 'are you human', 'are you real', 'tum kaun', 'aap kaun'],
    en: 'I’m Udaan, the plane from the Upgate logo. I know the basics about the studio. For anything specific, the team takes over.',
    hi: 'Main Udaan hoon, Upgate ke logo wala plane. Basic baatein mujhe pata hain, baaki team sambhal legi.',
  },
  {
    id: 'thanks',
    keys: ['thanks', 'thank you', 'thx', 'ty', 'shukriya', 'dhanyavad', 'great', 'cool', 'awesome', 'nice', 'ok', 'okay'],
    en: 'Anytime! Anything else on your mind?',
    hi: 'Koi baat nahi! Aur kuch poochna hai?',
  },
  {
    id: 'bye',
    keys: ['bye', 'see you', 'good night', 'goodnight', 'tata'],
    en: 'Bye! Fly safe ✈️',
    hi: 'Bye! Phir milte hain ✈️',
  },
  {
    id: 'hinglish',
    keys: ['hindi', 'hinglish'],
    en: 'Haan, Hinglish chalega! Jo poochna hai poochiye.',
    hi: 'Haan, Hinglish chalega! Jo poochna hai poochiye.',
  },
];

/** Extra words that point at each service (the service's own name is added automatically). */
export const SERVICE_KEYS: Record<string, string[]> = {
  'website-design-development': ['website', 'web site', 'site', 'landing page', 'business website', 'wordpress', 'webflow', 'redesign', 'portfolio site'],
  '3d-animated-websites': ['3d', 'animation', 'animated', 'three.js', 'gsap', 'interactive', 'scroll story'],
  'ecommerce-online-stores': ['store', 'shop', 'ecommerce', 'e-commerce', 'shopify', 'woocommerce', 'online store', 'sell online', 'products', 'checkout', 'd2c'],
  'branding-identity': ['brand', 'branding', 'logo', 'identity', 'naming', 'brand name', 'colours', 'colors'],
  'ui-ux-app-design': ['ui', 'ux', 'app design', 'figma', 'mobile app', 'app', 'design system', 'prototype'],
  'web-apps-saas': ['web app', 'saas', 'software', 'portal', 'platform', 'mvp', 'startup', 'dashboard'],
  'ai-assistants-automation': ['ai', 'chatbot', 'chat bot', 'bot', 'automation', 'assistant', 'gpt', 'llm', 'whatsapp bot', 'automate'],
  'care-seo-growth': ['maintenance', 'care plan', 'support', 'hosting', 'updates', 'after launch', 'growth', 'domain'],
};

/** Words that suggest the visitor is writing in Hinglish, so Udaan answers the same way. */
export const HINGLISH = ['kya', 'hai', 'hain', 'kitna', 'kitne', 'kaise', 'chahiye', 'karte', 'karo', 'bana', 'banana', 'banao', 'mujhe', 'mera', 'meri', 'aap', 'aapka', 'haan', 'nahi', 'kab', 'kaun', 'bhai', 'yaar', 'kar', 'sakte', 'hoga', 'milega', 'din', 'mein', 'banegi', 'banega', 'banwana', 'banwani', 'chahta', 'chahti', 'karna', 'krna', 'kitni', 'lagega', 'lagenge', 'hogi', 'ka', 'ki', 'ke', 'ko', 'se', 'pe', 'bhi', 'kuch', 'accha', 'theek', 'thik', 'batao', 'bataiye', 'mere', 'apna', 'apni'];
