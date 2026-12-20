/**
 * What Udaan (the site chat) knows without any AI: short, friendly answers matched by keywords.
 * The rest of its knowledge (every FAQ, service, concept brand, sample project and journal post)
 * is pulled from the site's own content by src/pages/chat-kb.json.ts, so it stays current.
 * Links are written as [label](path) and resolved against the site's base URL.
 * {reply} and {email} are filled in from the site settings.
 * When the AI backend is switched on (see backend/SETUP.md), it handles what these can't.
 */
export type Intent = { id: string; keys: string[]; en: string; hi?: string; chips?: string[]; label?: string };

export const START_CHIPS = ['What do you build?', 'How does pricing work?', 'Show me your work', 'Get a free quote'];

export const INTENTS: Intent[] = [
  {
    id: 'greet',
    keys: ['hi', 'hii', 'hello', 'hey', 'namaste', 'hola', 'good morning', 'good evening', 'yo'],
    en: 'Hi! I’m Udaan, the little plane from the Upgate logo. Ask me anything about websites, stores, apps or AI.',
    hi: 'Namaste! Main Udaan hoon, Upgate ke logo wala chhota sa plane. Website, store, app ya AI, kuch bhi poochiye.',
    chips: START_CHIPS,
  },
  {
    id: 'lead',
    label: 'Get a free quote',
    keys: ['get a quote', 'free quote', 'quotation', 'start a project', 'hire you', 'hire', 'work with you', 'want a website', 'need a website', 'want an app', 'need an app', 'want a store', 'need a store', 'want a logo', 'need a logo', 'make one like this', 'one like this', 'something like this', 'build this for me', 'fill it in for me', 'fill the form', 'website chahiye', 'app chahiye', 'store chahiye', 'logo chahiye', 'website banwani hai', 'website banwana hai', 'lets start', 'lets do it', 'interested'],
    en: '',
  },
  {
    id: 'price',
    label: 'How does pricing work?',
    keys: ['price', 'prices', 'pricing', 'cost', 'costs', 'budget', 'charges', 'charge', 'fees', 'fee', 'rate', 'rates', 'kitna', 'kitne', 'paisa', 'paise', 'rupees', 'rs', 'how much', 'expensive', 'cheap', 'affordable', 'kharcha', 'package', 'packages'],
    en: 'There’s no fixed price list, because no two projects are the same. You tell us what you need, we show you relevant work on a free demo call, and then you get a written quote with the scope and timeline. [What decides the cost](journal/what-decides-website-cost/)',
    hi: 'Fixed price list nahi hai, kyunki har project alag hota hai. Aap bataiye kya chahiye, free demo call pe hum kaam dikhayenge, phir scope aur timeline ke saath written quote mil jayega. [Cost kis cheez pe depend karta hai](journal/what-decides-website-cost/)',
    chips: ['Get a free quote', 'How long does it take?', 'How do payments work?'],
  },
  {
    id: 'time',
    label: 'How long does it take?',
    keys: ['how long', 'timeline', 'time', 'days', 'weeks', 'deadline', 'kitna time', 'kitne din', 'kab tak', 'jaldi', 'urgent', 'turnaround', 'how soon', 'how fast', 'duration'],
    en: 'Rough guide: a business website takes 3–6 weeks, an online store 4–8, a brand identity 2–5, an AI assistant 2–6 and a web app 6–16. [The full breakdown](journal/how-long-does-a-website-take/)',
    hi: 'Andaza: business website 3–6 hafte, online store 4–8, brand identity 2–5, AI assistant 2–6 aur web app 6–16 hafte. [Poori details](journal/how-long-does-a-website-take/)',
    chips: ['Get a free quote', 'How do you work?'],
  },
  {
    id: 'services',
    label: 'What do you build?',
    keys: ['what do you do', 'what do you build', 'what do you make', 'services', 'service', 'offer', 'kya karte', 'kya banate', 'help with', 'what can you'],
    en: 'Websites, online stores, web apps and SaaS, AI assistants, brand identities, UI/UX and 3D or animated sites. We also look after sites once they’re live. [See everything](services/)',
    hi: 'Websites, online stores, web apps aur SaaS, AI assistants, branding, UI/UX aur 3D/animated sites. Launch ke baad bhi site sambhalte hain. [Sab dekhiye](services/)',
    chips: ['Show me your work', 'How does pricing work?', 'Get a free quote'],
  },
  {
    id: 'work',
    label: 'Show me your work',
    keys: ['portfolio', 'work', 'samples', 'sample', 'examples', 'example', 'previous', 'case study', 'case studies', 'demo sites', 'show me', 'kaam dikhao', 'past projects'],
    en: 'Have a look at our [concept brands](work/), each with a working demo site, and the [backend projects](projects/) you can click through.',
    hi: 'Hamare [concept brands](work/) dekhiye, har ek ki demo site chalti hai, aur [backend projects](projects/) bhi click karke dekh sakte hain.',
    chips: ['Is this a real client?', 'What do you build?', 'Get a free quote'],
  },
  {
    id: 'process',
    label: 'How do you work?',
    keys: ['how do you work', 'process', 'steps', 'how does it work', 'how it works', 'what happens first', 'kaise kaam', 'procedure', 'workflow', 'stages'],
    en: 'Five steps:\n1. Listen: a 30–45 minute call, then a written plan and proposal.\n2. Shape: pages, key messages and clickable designs you review on desktop and mobile.\n3. Build: hand-coded, with a live link to click around every Friday.\n4. Launch: tested on real phones, domain connected, every login handed over.\n5. Grow: optional care plans after launch.',
    hi: 'Paanch steps:\n1. Listen: 30–45 minute ki call, phir written plan aur proposal.\n2. Shape: pages, messages aur clickable designs, desktop aur mobile dono pe.\n3. Build: har Friday ek live link milta hai.\n4. Launch: real phones pe testing, domain connect, saare logins aapke.\n5. Grow: launch ke baad optional care plans.',
    chips: ['Will I own everything?', 'How long does it take?', 'Get a free quote'],
  },
  {
    id: 'own',
    label: 'Will I own everything?',
    keys: ['own', 'owner', 'ownership', 'source code', 'code', 'my name', 'logins', 'login details', 'design files', 'lock in', 'locked in', 'if i leave', 'transfer'],
    en: 'Yes, it’s all in your name: domain, hosting, code, design files and logins. If you ever leave, you take all of it with you.',
    hi: 'Haan, sab aapke naam pe: domain, hosting, code, design files aur logins. Kabhi chhodna ho toh sab kuch aapke saath jayega.',
    chips: ['Can I update the site myself?', 'What happens after launch?'],
  },
  {
    id: 'edit',
    label: 'Can I update the site myself?',
    keys: ['update myself', 'update it myself', 'update the site myself', 'edit myself', 'edit it myself', 'myself', 'cms', 'edit the site', 'change the text', 'add products', 'add blog', 'add posts', 'khud', 'admin'],
    en: 'Yes. We connect an easy editor for text, images, blog posts and case studies, and record a short walkthrough so you’re never stuck.',
    hi: 'Haan. Text, photos, blog posts sab badalne ke liye ek aasaan editor milta hai, aur ek chhota walkthrough video bhi, taaki aap kabhi atko nahi.',
  },
  {
    id: 'hosting',
    keys: ['hosting', 'host', 'domain', 'domain name', 'server', 'ssl', 'email setup', 'go live', 'deploy'],
    en: 'We connect your domain and hosting at launch, all in your name. Updates, backups and keeping things fast after that come with a [care plan](services/care-seo-growth/), monthly and cancel anytime.',
    hi: 'Launch pe hum domain aur hosting connect karte hain, sab aapke naam pe. Uske baad updates, backups aur speed ke liye [care plan](services/care-seo-growth/) hai, monthly aur kabhi bhi band kar sakte hain.',
  },
  {
    id: 'mobile',
    keys: ['mobile friendly', 'responsive', 'on phones', 'on mobile', 'phone friendly', 'tablet', 'mobile pe'],
    en: 'Always. Designs are reviewed on mobile as well as desktop, and every site is tested on real phones before launch.',
    hi: 'Hamesha. Designs mobile aur desktop dono pe review hote hain, aur launch se pehle real phones pe testing hoti hai.',
  },
  {
    id: 'apps',
    keys: ['android', 'ios', 'iphone app', 'play store', 'app store', 'native app', 'mobile app', 'flutter', 'react native'],
    en: 'We design mobile apps ([UI/UX & app design](services/ui-ux-app-design/)) and build web apps that work beautifully on phones ([web apps & SaaS](services/web-apps-saas/)). If you need a Play Store or App Store app, tell us on the call and we’ll suggest the right route.',
  },
  {
    id: 'redesign',
    label: 'Can you fix my site?',
    keys: ['redesign', 'existing website', 'existing site', 'old website', 'old site', 'revamp', 'makeover', 'already have a website', 'fix my site', 'fix my website', 'improve my site', 'improve my website', 'update my website'],
    en: 'Yes, happy to rework an existing site. A good first step is the [free audit](audit/): paste your link and see what’s slowing it down. Then we’ll talk about what to keep and what to change.',
    hi: 'Haan, purani site ko bhi naya bana dete hain. Pehle [free audit](audit/) chala ke dekhiye ki kya slow hai, phir baat karte hain kya rakhna hai aur kya badalna hai.',
    chips: ['Get a free quote', 'How long does it take?'],
  },
  {
    id: 'content',
    keys: ['content', 'copywriting', 'copy', 'write the content', 'writing', 'photos', 'images', 'pictures', 'photography', 'text for the site'],
    en: 'We help with the words: the key messages get written with you in the Shape step, and every design is made on real content, not placeholder text. Bring whatever photos you have and we’ll work out the rest together.',
  },
  {
    id: 'small',
    keys: ['small business', 'startup', 'start up', 'small budget', 'low budget', 'tight budget', 'just starting', 'new business', 'budget kam', 'chhota business'],
    en: 'Yes, we work with small businesses and early startups. Tell us your budget on the call and we’ll scope a first version that fits, so you can grow it later.',
    hi: 'Haan, chhote business aur nayi startups ke saath bhi kaam karte hain. Call pe budget bata dijiye, usi hisaab se pehla version plan karenge.',
    chips: ['Get a free quote', 'How does pricing work?'],
  },
  {
    id: 'start',
    keys: ['when can you start', 'start date', 'available', 'availability', 'free right now', 'kab start', 'kab se'],
    en: 'We’ll confirm a start date on the first call. If you have a deadline, mention it in the [contact form](contact/) so we can plan around it.',
  },
  {
    id: 'next',
    label: 'What happens after I send it?',
    keys: ['after i send', 'after sending', 'what happens next', 'what happens after', 'hear back', 'reply', 'response time', 'how soon will you reply'],
    en: 'You’ll hear back {reply}, with a time for a free demo call. After the call you get a written proposal with the scope and timeline, and nothing starts until you say yes.',
    hi: 'Aapko {reply} jawab milega, free demo call ke time ke saath. Call ke baad scope aur timeline wala written proposal aata hai, aur aapke haan bolne tak kuch shuru nahi hota.',
  },
  {
    id: 'backend',
    keys: ['backend', 'back end', 'api', 'database', 'crm', 'admin panel', 'booking system', 'erp', 'inventory', 'login system', 'billing', 'portal'],
    en: 'Yes, the back end too: booking systems, order and stock tools, CRMs, dashboards and billing. Each of our [backend projects](projects/) has a demo you can play with.',
  },
  {
    id: 'demo',
    label: 'Book a free demo call',
    keys: ['free demo', 'demo call', 'book a call', 'book a free demo call', 'trial', 'mockup', 'meeting', 'call', 'video call', 'zoom'],
    en: 'Sure. Pick a time through the [contact form](contact/) and we’ll show you what your site could look like before you decide anything.',
    hi: 'Bilkul. [Contact form](contact/) bhar dijiye, hum call pe dikha denge ki aapki site kaisi dikh sakti hai.',
  },
  {
    id: 'contact',
    label: 'Talk to the team',
    keys: ['contact', 'email', 'mail', 'phone', 'whatsapp', 'talk', 'reach', 'number', 'person', 'human', 'real person', 'team', 'baat', 'talk to the team'],
    en: 'Easiest is the [contact form](contact/), it takes a minute. Or write to {email}. We reply {reply}.',
    hi: 'Sabse aasaan: [contact form](contact/), ek minute lagta hai. Ya {email} pe mail kar dijiye. Jawab {reply} aata hai.',
  },
  {
    id: 'where',
    keys: ['where are you', 'location', 'based', 'city', 'office', 'remote', 'abroad', 'international', 'outside india', 'usa', 'uk', 'dubai', 'canada', 'australia', 'time zone', 'timezone'],
    en: 'We’re a remote studio in India (IST) and work with people across India and abroad, over video calls, shared links and WhatsApp.',
  },
  {
    id: 'audit',
    keys: ['audit', 'check my site', 'check my website', 'review my site', 'review my website', 'slow', 'speed', 'pagespeed', 'lighthouse', 'score', 'scores'],
    en: 'Try the [free website audit](audit/). Paste your link and you’ll see speed, SEO and accessibility scores in about a minute.',
  },
  {
    id: 'plan',
    keys: ['planner', 'project planner', 'brief', 'plan my project', 'scope'],
    en: 'The [project planner](plan/) takes two minutes: answer a few questions and you get a clear brief, plus the demos we’d show you.',
  },
  {
    id: 'seo',
    keys: ['seo', 'google', 'rank', 'ranking', 'search', 'traffic', 'search console'],
    en: 'Every site we build is set up for Google from day one: fast pages, clean structure, proper titles, schema and Search Console. For ongoing SEO there are [care plans](services/care-seo-growth/).',
  },
  {
    id: 'who',
    keys: ['who are you', 'your name', 'are you a bot', 'are you ai', 'are you human', 'are you real', 'tum kaun', 'aap kaun', 'udaan'],
    en: 'I’m Udaan, the plane from the Upgate logo. I know my way around the studio. For anything specific, the team takes over.',
    hi: 'Main Udaan hoon, Upgate ke logo wala plane. Studio ki baatein mujhe pata hain, baaki team sambhal legi.',
  },
  {
    id: 'jobs',
    keys: ['job', 'jobs', 'hiring', 'career', 'careers', 'intern', 'internship', 'vacancy', 'join your team', 'join the team'],
    en: 'For jobs and internships, email your work to {email} and the team will get back to you.',
  },
  {
    id: 'partner',
    keys: ['agency', 'white label', 'partnership', 'partner', 'collaborate', 'collaboration', 'outsourcing', 'resell'],
    en: 'Happy to talk. Write to {email} with what you have in mind.',
  },
  {
    id: 'thanks',
    keys: ['thanks', 'thank you', 'thx', 'ty', 'shukriya', 'dhanyavad', 'great', 'cool', 'awesome', 'nice', 'ok', 'okay', 'perfect'],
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

/** Answers that come straight from faqs.json (edited in Pages CMS), found by these words. */
export const FAQ_INTENTS = [
  { id: 'payment', needle: 'payment', label: 'How do payments work?', keys: ['payment', 'payments', 'pay', 'advance', 'upi', 'invoice', 'installment', 'emi', 'milestone', 'gst'] },
  { id: 'team', needle: 'work with', label: 'Who will I work with?', keys: ['who will i work', 'who works', 'freelancer', 'outsource', 'team size', 'how many people', 'who will'] },
  { id: 'after', needle: 'after launch', label: 'What happens after launch?', keys: ['after launch', 'after the launch', 'post launch', 'once it is live', 'after it goes live', 'support', 'maintenance', 'bugs'] },
  { id: 'real', needle: 'real clients', label: 'Is this a real client?', keys: ['real clients', 'real client', 'fake', 'are they real', 'concept brands', 'concept brand', 'concept projects', 'clients'] },
];

/** Extra words that point at each service (the service's own name is added automatically). */
export const SERVICE_KEYS: Record<string, string[]> = {
  'website-design-development': ['website', 'websites', 'web site', 'site', 'landing page', 'business website', 'wordpress', 'webflow', 'portfolio site'],
  '3d-animated-websites': ['3d', 'animation', 'animated', 'three.js', 'gsap', 'interactive', 'scroll story', '3d site'],
  'ecommerce-online-stores': ['store', 'shop', 'ecommerce', 'e-commerce', 'shopify', 'woocommerce', 'online store', 'sell online', 'products', 'checkout', 'd2c'],
  'branding-identity': ['brand', 'branding', 'logo', 'identity', 'naming', 'brand name', 'colours', 'colors'],
  'ui-ux-app-design': ['ui', 'ux', 'app design', 'figma', 'app', 'design system', 'prototype'],
  'web-apps-saas': ['web app', 'saas', 'software', 'platform', 'mvp', 'dashboard'],
  'ai-assistants-automation': ['ai', 'chatbot', 'chat bot', 'bot', 'automation', 'assistant', 'ai assistant', 'gpt', 'llm', 'whatsapp bot', 'automate'],
  'care-seo-growth': ['maintenance', 'care plan', 'updates', 'after launch', 'growth'],
};

/** Short names for the quote helper's chips. */
export const SERVICE_CHIPS: Record<string, string> = {
  'website-design-development': 'Website',
  'ecommerce-online-stores': 'Online store',
  'branding-identity': 'Branding',
  'web-apps-saas': 'Web app',
  'ai-assistants-automation': 'AI assistant',
  '3d-animated-websites': '3D site',
  'ui-ux-app-design': 'App design',
};

/** What Udaan says first on some pages (service, work and project pages get their own lines). */
export const PAGE_HELLO: Record<string, { hello: string; chips: string[] }> = {
  contact: { hello: 'Filling in the form? I can answer questions first, or ask you three quick ones and fill it in for you.', chips: ['Fill it in for me', 'What happens after I send it?', 'How does pricing work?'] },
  audit: { hello: 'Paste your link above and the audit runs in about a minute. Want help fixing what it finds?', chips: ['Can you fix my site?', 'Get a free quote', 'What do you build?'] },
  plan: { hello: 'The planner turns a few answers into a clear brief. Stuck on a question? Ask me.', chips: ['How long does it take?', 'How does pricing work?', 'Get a free quote'] },
  faq: { hello: 'Didn’t find your question here? Ask me, I know the rest of the site too.', chips: START_CHIPS },
};

/** Words that suggest the visitor is writing in Hinglish, so Udaan answers the same way. */
export const HINGLISH = ['kya', 'hai', 'hain', 'kitna', 'kitne', 'kaise', 'chahiye', 'karte', 'karo', 'bana', 'banana', 'banao', 'mujhe', 'mera', 'meri', 'aap', 'aapka', 'haan', 'nahi', 'kab', 'kaun', 'bhai', 'yaar', 'kar', 'sakte', 'hoga', 'milega', 'din', 'mein', 'banegi', 'banega', 'banwana', 'banwani', 'chahta', 'chahti', 'karna', 'krna', 'kitni', 'lagega', 'lagenge', 'hogi', 'ka', 'ki', 'ke', 'ko', 'se', 'pe', 'bhi', 'kuch', 'accha', 'theek', 'thik', 'batao', 'bataiye', 'mere', 'apna', 'apni', 'hum', 'humein', 'kaisa', 'kaisi', 'wala', 'wali', 'sab'];
