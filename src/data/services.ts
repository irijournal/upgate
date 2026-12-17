export type Service = {
  slug: string;
  name: string;
  short: string;
  emoji: string;
  color: string;
  price: [number, number] | null;
  priceSuffix?: string;
  timeline: string;
  seo: { title: string; description: string; h1: string };
  intro: string;
  forWho: string[];
  problems: string[];
  deliverables: string[];
  process: { step: string; text: string }[];
  stack: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'website-design-development',
    name: 'Websites',
    short: 'Fast, good-looking business websites that turn visitors into enquiries — designed, written for and built in-house.',
    emoji: 'laptop',
    color: 'var(--blue)',
    price: [35000, 120000],
    timeline: '3–6 weeks',
    seo: {
      title: 'Website Design & Development Studio in India',
      description:
        'Custom business websites designed and coded by Upgate — fast, mobile-first, SEO-ready and built to bring you enquiries. India & worldwide, fixed quotes.',
      h1: 'Website design & development that brings you enquiries',
    },
    intro:
      'Your website is usually the first meeting a client has with you. We design and build sites that load fast, explain what you do in five seconds and make it easy to say “let’s talk” — on a phone first, then everywhere else.',
    forWho: [
      'Service businesses, clinics, studios, coaches and consultants',
      'Founders replacing a slow or dated site',
      'Businesses that get traffic but not enquiries',
      'Teams that want to edit their own content without calling a developer',
    ],
    problems: [
      'Visitors leave before they understand what you offer',
      'The site looks fine on a laptop and breaks on phones',
      'Google barely shows you for the searches that matter',
      'Every small change needs a developer and a week',
    ],
    deliverables: [
      'Sitemap, page structure and conversion plan',
      'Copy help: headlines, service pages and calls to action',
      'Custom design for desktop and mobile (no templates)',
      'Hand-coded build with smooth motion where it helps',
      'Technical SEO: titles, schema, sitemap, speed, Core Web Vitals',
      'Enquiry forms wired to your email + a lead sheet',
      'Analytics and Search Console setup',
      'Training video so you can edit content yourself',
    ],
    process: [
      { step: 'Listen', text: 'A 45-minute call about your business, customers and what a “good enquiry” looks like.' },
      { step: 'Shape', text: 'Sitemap, wireframes and the key headlines — agreed before any pixel is pushed.' },
      { step: 'Build', text: 'Design and development in weekly rounds on a live link you can open on your phone.' },
      { step: 'Launch', text: 'Speed, SEO and form checks, domain hookup, and a calm launch day.' },
    ],
    stack: ['Astro / Next.js', 'GSAP', 'Headless CMS', 'Vercel / Netlify', 'GA4 + Search Console'],
    faqs: [
      {
        q: 'How much does a website cost with Upgate?',
        a: 'Most business websites land between ₹35,000 and ₹1,20,000 depending on the number of pages, copywriting, animation and integrations. After a short call you get a fixed written quote — no hourly surprises.',
      },
      {
        q: 'Will I be able to update the website myself?',
        a: 'Yes. We connect an easy editor for text, images, blog posts and case studies, and record a short walkthrough so you are never stuck.',
      },
      {
        q: 'Do you work with clients outside India?',
        a: 'Yes. We are a remote studio on IST and work with clients across time zones over video calls, shared links and async updates.',
      },
      {
        q: 'Is SEO included?',
        a: 'Technical SEO is part of every build: clean structure, fast loading, meta tags, schema, sitemap and Search Console. Ongoing content SEO is available as a care plan.',
      },
    ],
    related: ['kesar-and-kettle', 'mitti-and-co'],
  },
  {
    slug: '3d-animated-websites',
    name: '3D & animated sites',
    short: 'Scroll stories, 3D scenes and micro-interactions that make people stop, play and remember you.',
    emoji: 'sparkles',
    color: 'var(--orchid)',
    price: [80000, 300000],
    timeline: '4–8 weeks',
    seo: {
      title: '3D & Animated Website Design (GSAP, Three.js)',
      description:
        'Interactive 3D websites and scroll-animated experiences built with GSAP and Three.js — memorable, fast and still SEO-friendly. Upgate, India.',
      h1: '3D & animated websites people actually remember',
    },
    intro:
      'Some brands need more than a clean page — they need a moment. We build scroll stories, interactive 3D and playful motion with GSAP and Three.js, and we keep them fast, accessible and readable by Google.',
    forWho: [
      'Launches, product drops and campaign sites',
      'Creative studios, artists and personal brands',
      'Tech products that need to explain something complex',
      'Brands whose competitors all look the same',
    ],
    problems: [
      'Your site is correct but forgettable',
      'Animation that feels janky or slows the page down',
      'Fancy effects that break on mid-range phones',
      'Motion that distracts instead of explaining',
    ],
    deliverables: [
      'Motion concept and storyboard',
      'Three.js / WebGL scenes or GSAP scroll stories',
      'Micro-interactions, cursor and page transitions',
      'Performance budget and mobile fallbacks',
      'Reduced-motion support for accessibility',
      'SEO-safe build: real text, not text baked into images',
    ],
    process: [
      { step: 'Listen', text: 'What should people feel and remember? We collect references together.' },
      { step: 'Shape', text: 'Storyboard and motion tests before the full build.' },
      { step: 'Build', text: 'GSAP + Three.js development with weekly live links.' },
      { step: 'Launch', text: 'Device testing, frame-rate tuning and a fallback for low-power phones.' },
    ],
    stack: ['GSAP + ScrollTrigger', 'Three.js / WebGL', 'Lenis smooth scroll', 'Astro', 'Blender assets on request'],
    faqs: [
      {
        q: 'Will a 3D website be slow?',
        a: 'Not if it is planned well. We set a performance budget, lazy-load 3D after the text appears and ship lighter versions to low-power devices.',
      },
      {
        q: 'Can Google read an animated website?',
        a: 'Yes — we keep all real content as HTML text, so search engines and screen readers see everything even if the visuals are 3D.',
      },
      {
        q: 'Can you animate my existing website?',
        a: 'Often, yes. We can add a 3D hero or scroll story to an existing site, or rebuild the key pages.',
      },
    ],
    related: ['monsoon-run-club', 'kora-threads'],
  },
  {
    slug: 'ecommerce-online-stores',
    name: 'Online stores',
    short: 'Shopify, WooCommerce or custom stores with product pages that sell and a checkout that doesn’t lose people.',
    emoji: 'bags',
    color: 'var(--coral)',
    price: [50000, 250000],
    timeline: '4–8 weeks',
    seo: {
      title: 'E-commerce Website & Shopify Store Development',
      description:
        'Shopify, WooCommerce and custom online stores for D2C brands — beautiful product pages, smooth checkout, Indian payment gateways and SEO. Upgate.',
      h1: 'Online stores that look premium and sell smoothly',
    },
    intro:
      'From your first 10 products to a growing catalogue, we design stores that feel like your brand and work like a good shop assistant: clear photos, honest details, fast checkout and payments your customers already trust.',
    forWho: [
      'D2C brands launching online',
      'Instagram sellers moving to their own store',
      'Makers, artisans and boutique labels',
      'Stores that get traffic but lose people at checkout',
    ],
    problems: [
      'Products look better on Instagram than on your site',
      'Customers drop off at shipping or payment',
      'Managing stock and orders is messy',
      'The store is slow on mobile data',
    ],
    deliverables: [
      'Store strategy: platform, catalogue structure, collections',
      'Custom theme design for product, collection and cart pages',
      'Payment gateways (UPI, cards, wallets) and shipping setup',
      'Product page copy and photo guidance',
      'E-commerce SEO and structured data',
      'WhatsApp, email and abandoned-cart flows',
      'Training for orders, stock and discounts',
    ],
    process: [
      { step: 'Listen', text: 'Your products, margins, customers and how you ship today.' },
      { step: 'Shape', text: 'Platform choice and page plan — Shopify, WooCommerce or custom.' },
      { step: 'Build', text: 'Theme design, product setup and integrations on a staging store.' },
      { step: 'Launch', text: 'Test orders, payment checks, speed and SEO before going live.' },
    ],
    stack: ['Shopify', 'WooCommerce', 'Razorpay / Cashfree / Stripe', 'Shiprocket', 'Klaviyo / WhatsApp'],
    faqs: [
      {
        q: 'Shopify or WooCommerce — which should I choose?',
        a: 'Shopify is quicker to run with less maintenance; WooCommerce gives more control and lower platform fees. We recommend one after looking at your catalogue, team and budget — and we have a journal article comparing them.',
      },
      {
        q: 'Can you connect Indian payment gateways and UPI?',
        a: 'Yes — Razorpay, Cashfree, PayU, Stripe and UPI-friendly checkouts, plus COD rules if you need them.',
      },
      {
        q: 'Do you upload products?',
        a: 'We set up the catalogue structure and upload the first batch with you, then show your team how to add the rest.',
      },
    ],
    related: ['mitti-and-co', 'kora-threads', 'hara'],
  },
  {
    slug: 'branding-identity',
    name: 'Brand identity',
    short: 'Names, logos, colours, type and a voice — a whole brand world you can actually use on Tuesday.',
    emoji: 'palette',
    color: 'var(--mustard)',
    price: [25000, 150000],
    timeline: '2–5 weeks',
    seo: {
      title: 'Brand Identity & Logo Design Studio',
      description:
        'Brand strategy, logo design, colour and type systems, packaging and brand guidelines for startups and small businesses. Upgate — India & worldwide.',
      h1: 'Brand identities with a point of view',
    },
    intro:
      'A logo is the tip of it. We help you decide what you stand for and how you sound, then build the visual system — logo, colours, type, patterns and templates — so everything you post, print and ship looks like the same confident brand.',
    forWho: [
      'New businesses about to launch',
      'Brands that outgrew a DIY logo',
      'Founders preparing to raise or pitch',
      'Products moving into a new market',
    ],
    problems: [
      'Every post and flyer looks slightly different',
      'You can’t explain what makes you different',
      'Your look feels cheaper than your product',
      'Designers keep asking “where are the brand files?”',
    ],
    deliverables: [
      'Brand strategy: audience, positioning and personality',
      'Naming support (optional)',
      'Logo suite and favicon',
      'Colour palette, typography and graphic language',
      'Social media templates and key collateral',
      'Packaging or merch direction (optional)',
      'Brand guidelines PDF + all source files',
    ],
    process: [
      { step: 'Listen', text: 'Workshop on your story, customers and competitors.' },
      { step: 'Shape', text: 'Two distinct creative directions with real mock-ups.' },
      { step: 'Build', text: 'We refine one direction into a full system.' },
      { step: 'Launch', text: 'Guidelines, templates and a handover call.' },
    ],
    stack: ['Figma', 'Adobe Illustrator', 'Brand guidelines', 'Social templates'],
    faqs: [
      {
        q: 'How many logo options will I see?',
        a: 'Two well-developed creative directions, each shown on real mock-ups — not twenty half-ideas. Then we refine the one you choose.',
      },
      {
        q: 'Do I get the source files?',
        a: 'Always. You own the final artwork and receive SVG, PNG, PDF and the working files.',
      },
      {
        q: 'Can you do the website too?',
        a: 'Yes — brand + website together is our favourite kind of project because everything is designed as one system.',
      },
    ],
    related: ['kesar-and-kettle', 'hara', 'kora-threads'],
  },
  {
    slug: 'ui-ux-app-design',
    name: 'UI/UX & app design',
    short: 'Research-led interfaces for apps and dashboards that feel obvious to use — plus design systems that scale.',
    emoji: 'phone',
    color: 'var(--p)',
    price: [60000, 300000],
    timeline: '3–8 weeks',
    seo: {
      title: 'UI/UX & Mobile App Design Agency',
      description:
        'UX research, wireframes, UI design, prototypes and design systems for mobile apps, SaaS and dashboards. Clear, accessible, developer-ready. Upgate.',
      h1: 'UI/UX design that makes your product feel obvious',
    },
    intro:
      'Good product design removes questions. We map how people really use your product, then design flows, screens and a design system your developers can build without guessing.',
    forWho: [
      'Startups designing their first app or MVP',
      'SaaS teams with a confusing dashboard',
      'Products with sign-ups but poor activation',
      'Developers who need a proper design system',
    ],
    problems: [
      'Users get stuck during onboarding',
      'Every screen looks a little different',
      'Developers interpret designs in different ways',
      'Features pile up and the product feels heavy',
    ],
    deliverables: [
      'UX audit or user interviews',
      'User flows and information architecture',
      'Wireframes and clickable prototypes',
      'High-fidelity UI for mobile and web',
      'Design system and component library',
      'Accessibility checks and developer handoff',
    ],
    process: [
      { step: 'Listen', text: 'Interviews, analytics and a walkthrough of where users struggle.' },
      { step: 'Shape', text: 'Flows and wireframes tested with real people.' },
      { step: 'Build', text: 'Visual design and a reusable component system.' },
      { step: 'Launch', text: 'Handoff, QA support and design reviews during development.' },
    ],
    stack: ['Figma', 'Prototyping', 'Design tokens', 'Usability testing', 'WCAG 2.2'],
    faqs: [
      {
        q: 'Do you design for both iOS and Android?',
        a: 'Yes. We design platform-aware screens and a shared system so both apps feel native and consistent.',
      },
      {
        q: 'Can you also build the app?',
        a: 'For web apps and PWAs, yes. For native apps we work alongside your developers or a trusted partner team.',
      },
    ],
    related: ['vidya-loop', 'hisaab'],
  },
  {
    slug: 'web-apps-saas',
    name: 'Web apps & SaaS',
    short: 'MVPs, dashboards, portals and internal tools — scoped tightly, built properly and shipped in weeks.',
    emoji: 'puzzle',
    color: 'var(--sage)',
    price: [150000, 800000],
    timeline: '6–16 weeks',
    seo: {
      title: 'Web App & SaaS MVP Development',
      description:
        'Custom web applications, SaaS MVPs, dashboards, customer portals and internal tools — product thinking, clean code and fast delivery. Upgate, India.',
      h1: 'Web apps & SaaS MVPs, from idea to first users',
    },
    intro:
      'We help you cut an idea down to the version worth building first, then design and develop it with a modern stack — authentication, payments, dashboards and all the boring-but-vital parts.',
    forWho: [
      'Founders validating a SaaS idea',
      'Businesses replacing spreadsheets with a real tool',
      'Teams that need a customer or partner portal',
      'Products that need a dashboard on top of their data',
    ],
    problems: [
      'The idea is big and the first version keeps growing',
      'Spreadsheets and WhatsApp groups are running the business',
      'A previous build is hard to change',
      'No one owns product decisions',
    ],
    deliverables: [
      'Product discovery and MVP scope',
      'User flows, UI design and clickable prototype',
      'Full-stack development (web + API + database)',
      'Auth, roles, payments and email notifications',
      'Admin dashboard and analytics',
      'Deployment, monitoring and documentation',
    ],
    process: [
      { step: 'Listen', text: 'Discovery sprint: users, must-haves and what can wait.' },
      { step: 'Shape', text: 'Scope, roadmap and prototype — so the build is predictable.' },
      { step: 'Build', text: 'Two-week sprints with demos on a staging link.' },
      { step: 'Launch', text: 'Production launch, first-user onboarding and iteration plan.' },
    ],
    stack: ['Next.js / Astro', 'Supabase / PostgreSQL', 'Node.js', 'Stripe / Razorpay', 'Vercel'],
    faqs: [
      {
        q: 'How long does an MVP take?',
        a: 'Most focused MVPs take 6–12 weeks. We agree the scope in writing first so the timeline stays honest.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. The repository, accounts and documentation are handed over at the end.',
      },
    ],
    related: ['hisaab', 'vidya-loop'],
  },
  {
    slug: 'ai-assistants-automation',
    name: 'AI assistants & automation',
    short: 'Website and WhatsApp assistants that answer, qualify and book — plus automations that kill repetitive work.',
    emoji: 'robot',
    color: 'var(--blue)',
    price: [30000, 200000],
    timeline: '2–6 weeks',
    seo: {
      title: 'AI Chatbot & WhatsApp Automation Services',
      description:
        'AI assistants for websites and WhatsApp that answer questions, qualify leads and book appointments, plus workflow automation with n8n. Upgate, India.',
      h1: 'AI assistants & automation that save real hours',
    },
    intro:
      'We build practical AI: assistants trained on your own documents that answer customers at 2 a.m., qualify leads, book appointments and hand over to a human when it matters — plus automations that move data between your tools without copy-paste.',
    forWho: [
      'Clinics, coaching institutes and service businesses',
      'Teams answering the same questions all day',
      'Businesses with leads in many places (forms, DMs, WhatsApp)',
      'Founders who want AI without the hype',
    ],
    problems: [
      'Enquiries arrive at night and go cold by morning',
      'Staff copy data between forms, sheets and CRMs',
      'Customers ask the same ten questions',
      'You tried a chatbot and it made things up',
    ],
    deliverables: [
      'Use-case workshop and ROI estimate',
      'Knowledge base from your documents and FAQs',
      'Website and/or WhatsApp assistant with human handover',
      'Lead qualification and booking flows',
      'Workflow automation (forms → CRM → email → sheets)',
      'Guardrails, testing and a monthly quality review',
    ],
    process: [
      { step: 'Listen', text: 'We map your repetitive work and pick the highest-value use case.' },
      { step: 'Shape', text: 'Conversation design, data sources and safety rules.' },
      { step: 'Build', text: 'Assistant + integrations, tested on real past questions.' },
      { step: 'Launch', text: 'Soft launch, monitoring and tuning based on real chats.' },
    ],
    stack: ['LLM APIs', 'RAG knowledge base', 'WhatsApp Business API', 'n8n', 'Google Workspace'],
    faqs: [
      {
        q: 'Will the AI assistant make things up?',
        a: 'We ground it in your own approved content, add guardrails, and route anything uncertain to a human. You review real conversations during the soft launch.',
      },
      {
        q: 'Can it work on WhatsApp?',
        a: 'Yes, through the official WhatsApp Business Platform, with handover to your team inside the same chat.',
      },
      {
        q: 'What does it cost to run each month?',
        a: 'Usually a small usage-based AI cost plus messaging fees. We estimate this before building so there are no surprises.',
      },
    ],
    related: ['saathi', 'hisaab'],
  },
  {
    slug: 'care-seo-growth',
    name: 'Care & growth plans',
    short: 'We stay after launch: updates, speed, security, SEO content and monthly improvements.',
    emoji: 'chart',
    color: 'var(--sage)',
    price: [3000, 15000],
    priceSuffix: '/month',
    timeline: 'Monthly, cancel anytime',
    seo: {
      title: 'Website Maintenance, SEO & Care Plans',
      description:
        'Monthly website care: updates, backups, security, speed, SEO content and conversion improvements so your website keeps bringing leads. Upgate.',
      h1: 'Website care & SEO plans that keep the leads coming',
    },
    intro:
      'A website is a living thing. Our care plans keep it fast, safe and up to date, and help it grow in search with useful content and small monthly experiments.',
    forWho: [
      'Businesses without an in-house developer',
      'Sites that slowed down over time',
      'Owners who want steady organic leads',
      'Every Upgate client after launch',
    ],
    problems: [
      'Plugins and content are out of date',
      'Speed scores have dropped',
      'No one is publishing or improving pages',
      'You don’t know which pages bring leads',
    ],
    deliverables: [
      'Updates, backups and uptime monitoring',
      'Monthly speed and SEO health check',
      'Content edits within agreed hours',
      'Blog / journal articles (on growth plans)',
      'Conversion experiments on key pages',
      'A short monthly report in plain language',
    ],
    process: [
      { step: 'Listen', text: 'We review your site, analytics and goals.' },
      { step: 'Shape', text: 'A 90-day improvement plan.' },
      { step: 'Build', text: 'Monthly updates and experiments.' },
      { step: 'Launch', text: 'Monthly report and next steps.' },
    ],
    stack: ['Search Console', 'GA4', 'PageSpeed Insights', 'Uptime monitoring'],
    faqs: [
      {
        q: 'Can you maintain a website you didn’t build?',
        a: 'Usually yes. We start with a quick audit to see what we are working with.',
      },
      {
        q: 'Is there a lock-in?',
        a: 'No. Plans are monthly and you can cancel anytime.',
      },
    ],
    related: ['kesar-and-kettle', 'mitti-and-co'],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
export const priceRange = (s: Service) =>
  s.price ? `${inr(s.price[0])} – ${inr(s.price[1])}${s.priceSuffix ?? ''}` : 'Custom quote';
