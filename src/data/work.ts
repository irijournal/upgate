/**
 * CONCEPT PROJECTS
 * ─────────────────
 * These are self-initiated concept brands created by Upgate to show process and craft.
 * They are fictional and are always labelled "Concept project" on the site.
 * When you finish real client work, add it here with `concept: false`.
 */

export type Project = {
  slug: string;
  concept: boolean;
  name: string;
  tagline: string;
  industry: string;
  place: string;
  year: string;
  services: string[];
  emoji: string;
  emojis: string[];
  palette: { name: string; hex: string }[];
  ink: string;
  bg: string;
  accent: string;
  fonts: { display: string; text: string };
  summary: string;
  challenge: string;
  approach: string[];
  direction: string;
  experience: { title: string; text: string }[];
  build: string[];
  deliverables: string[];
  measure: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: 'kesar-and-kettle',
    concept: true,
    name: 'Kesar & Kettle',
    tagline: 'A chai bar that feels like a slow Sunday.',
    industry: 'Café & hospitality',
    place: 'Jaipur (fictional)',
    year: '2026',
    services: ['branding-identity', 'website-design-development'],
    emoji: 'teapot',
    emojis: ['teapot', 'tea', 'croissant', 'coffee', 'sparkles'],
    palette: [
      { name: 'Saffron', hex: '#E9B845' },
      { name: 'Chai', hex: '#7A4A2A' },
      { name: 'Milk', hex: '#FFF8E7' },
      { name: 'Rose', hex: '#C26FAF' },
      { name: 'Leaf', hex: '#2F4A3A' },
    ],
    ink: '#2B1A10',
    bg: '#FFF8E7',
    accent: '#E9B845',
    fonts: { display: 'Fraunces', text: 'Familjen Grotesk' },
    summary:
      'A warm identity and a one-page website for a neighbourhood chai bar — built around a “build your chai” menu that ends in a WhatsApp order.',
    challenge:
      'Small cafés live on Google Maps and Instagram, but both send people to a menu PDF that nobody can read on a phone. We wanted the website to do one job brilliantly: get someone from “chai nearby” to a placed order in under a minute.',
    approach: [
      'Mapped the three real visitor intents: “what’s on the menu”, “are you open now” and “can I order”.',
      'Put the menu and live opening hours on the first screen instead of a big photo.',
      'Designed a playful chai builder — base, milk and sweetness — that writes the WhatsApp message for you.',
      'Kept everything on one fast page with local-business schema so Google can show hours and menu.',
    ],
    direction:
      'Saffron and chai-brown for warmth, a soft rose for evenings, and Fraunces — a serif with round, friendly curves that feels like a hand-painted café board without being kitsch.',
    experience: [
      { title: 'Open-now badge', text: 'Reads the visitor’s clock and shows if the café is open, closing soon or opening at 8.' },
      { title: 'Chai builder', text: 'Three taps build a custom chai, show the price and prepare a WhatsApp order.' },
      { title: 'Menu tabs', text: 'Chai, bites and cold drinks — readable on a phone in sunlight.' },
    ],
    build: ['Astro', 'Vanilla JS', 'LocalBusiness schema', 'WhatsApp click-to-chat'],
    deliverables: ['Logo & wordmark', 'Colour + type system', 'Menu design', 'One-page website', 'Instagram templates'],
    measure: ['WhatsApp orders per week', 'Menu → order click-through rate', 'Google Maps “directions” actions'],
  },
  {
    slug: 'mitti-and-co',
    concept: true,
    name: 'Mitti & Co.',
    tagline: 'Handmade ceramics, made slowly.',
    industry: 'D2C · handmade ceramics',
    place: 'Khurja (fictional)',
    year: '2026',
    services: ['ecommerce-online-stores', 'branding-identity'],
    emoji: 'amphora',
    emojis: ['amphora', 'potted-plant', 'tea', 'sparkles', 'gift'],
    palette: [
      { name: 'Terracotta', hex: '#C8643B' },
      { name: 'Clay', hex: '#E8D5C0' },
      { name: 'Kiln', hex: '#2B2723' },
      { name: 'Glaze', hex: '#5B83C0' },
      { name: 'Paper', hex: '#F4EFE6' },
    ],
    ink: '#2B2723',
    bg: '#F4EFE6',
    accent: '#C8643B',
    fonts: { display: 'Cormorant', text: 'Familjen Grotesk' },
    summary:
      'An online store for a small ceramics studio where every piece is slightly different — designed to make “handmade” feel like a feature, not a flaw.',
    challenge:
      'Handmade products get returned when customers expect factory-perfect pieces. The store needed to sell the beauty of variation, explain care clearly and keep the cart simple on mobile.',
    approach: [
      'Wrote product pages around the maker, the clay and the kiln — not just dimensions.',
      'Added a “no two alike” note right beside the price to set expectations before checkout.',
      'Built a slide-out cart with a free-shipping progress bar to lift order value gently.',
      'Planned collections by use (morning, table, plants) rather than by product type.',
    ],
    direction:
      'Earthy terracotta and clay with a single cool glaze-blue accent. Cormorant’s calligraphic italics echo hand-thrown curves; generous white space lets products breathe.',
    experience: [
      { title: 'Collection grid', text: 'Shop by moment — morning, table, plants — with quick add.' },
      { title: 'Cart drawer', text: 'A working cart with quantities, totals and a free-shipping meter.' },
      { title: 'Care guide', text: 'Short, friendly care notes that reduce returns and support tickets.' },
    ],
    build: ['Shopify-ready theme structure', 'Product schema', 'Cart drawer', 'Razorpay-ready checkout plan'],
    deliverables: ['Store design', 'Product page template', 'Cart & checkout flow', 'Packaging direction', 'Care cards'],
    measure: ['Conversion rate', 'Average order value', 'Return rate on handmade items'],
  },
  {
    slug: 'hisaab',
    concept: true,
    name: 'Hisaab',
    tagline: 'GST-ready invoices for freelancers, in 30 seconds.',
    industry: 'SaaS · fintech',
    place: 'Remote (fictional)',
    year: '2026',
    services: ['web-apps-saas', 'ui-ux-app-design'],
    emoji: 'receipt',
    emojis: ['receipt', 'money-wings', 'bar-chart', 'check', 'sparkles'],
    palette: [
      { name: 'Ink', hex: '#14122B' },
      { name: 'Mint', hex: '#2DB292' },
      { name: 'Lilac', hex: '#C4B0E0' },
      { name: 'Coin', hex: '#E9B845' },
      { name: 'Paper', hex: '#FFFFFF' },
    ],
    ink: '#14122B',
    bg: '#FFFFFF',
    accent: '#2DB292',
    fonts: { display: 'Familjen Grotesk', text: 'Familjen Grotesk' },
    summary:
      'A SaaS concept that helps Indian freelancers create GST-correct invoices and see who still owes them money — with a live invoice builder you can try.',
    challenge:
      'Freelancers lose hours to invoice templates and get the GST split wrong (CGST + SGST inside the same state, IGST across states). The product had to make the correct invoice the easiest one to make.',
    approach: [
      'Interviewed the problem through common freelancer workflows: quote → invoice → reminder → paid.',
      'Designed the invoice builder as the landing page itself, so the product sells by being used.',
      'Automated the tax logic: same state splits CGST/SGST, different state switches to IGST.',
      'Planned a calm dashboard: who owes you, how much, and one-tap reminders.',
    ],
    direction:
      'Fintech without the cold blue: deep ink, mint for “paid”, coin-yellow for “pending”. Tabular numbers and a strict grid so money always lines up.',
    experience: [
      { title: 'Live invoice builder', text: 'Type items and rates — totals and tax split update instantly.' },
      { title: 'Paid / pending dashboard', text: 'A simple bar view of the last six months of income.' },
      { title: 'Smart reminders', text: 'Polite reminder drafts for overdue invoices.' },
    ],
    build: ['Web app UI', 'Tax logic in TypeScript', 'Supabase-ready data model', 'PDF export plan'],
    deliverables: ['Product strategy', 'UX flows', 'UI system', 'Interactive prototype', 'MVP scope & roadmap'],
    measure: ['Time to first invoice', 'Week-1 activation', 'Invoices paid within due date'],
  },
  {
    slug: 'saathi',
    concept: true,
    name: 'Saathi',
    tagline: 'An AI front desk for small clinics — on WhatsApp.',
    industry: 'Healthcare · AI assistant',
    place: 'Pune (fictional)',
    year: '2026',
    services: ['ai-assistants-automation'],
    emoji: 'robot',
    emojis: ['robot', 'stethoscope', 'calendar', 'speech', 'check'],
    palette: [
      { name: 'Teal', hex: '#0C8599' },
      { name: 'Sky', hex: '#9CE1FF' },
      { name: 'Snow', hex: '#F6FBFF' },
      { name: 'Ink', hex: '#0F2830' },
      { name: 'Coral', hex: '#E5704C' },
    ],
    ink: '#0F2830',
    bg: '#F6FBFF',
    accent: '#0C8599',
    fonts: { display: 'Familjen Grotesk', text: 'Familjen Grotesk' },
    summary:
      'A WhatsApp assistant concept that answers clinic FAQs, books appointments and hands over to staff — designed with strict guardrails so it never gives medical advice.',
    challenge:
      'Small clinics miss calls during consultations and after hours. Patients want quick answers about timings, fees and slots. The assistant had to be helpful, multilingual and safe.',
    approach: [
      'Listed the 20 questions receptionists answer most and turned them into a knowledge base.',
      'Designed quick-reply buttons so patients rarely need to type.',
      'Hard rule: any symptom or medical question is handed to a human, with emergency numbers shown.',
      'Booking flow writes straight into the clinic’s calendar and sends a reminder.',
    ],
    direction:
      'Calm teal and sky with lots of white: clinical without feeling cold. Big tap targets and short sentences for patients of every age.',
    experience: [
      { title: 'Scripted demo chat', text: 'Try the booking flow — a scripted preview of the conversation design.' },
      { title: 'Human handover', text: 'One tap to reach the front desk, with the chat summary attached.' },
      { title: 'Safety rails', text: 'No diagnosis, no prescriptions — ever. Clear emergency guidance.' },
    ],
    build: ['Conversation design', 'RAG knowledge-base plan', 'WhatsApp Business Platform', 'Calendar integration'],
    deliverables: ['Use-case map', 'Conversation flows', 'Guardrail policy', 'Demo prototype', 'Launch checklist'],
    measure: ['Questions resolved without staff', 'After-hours bookings', 'Handover response time'],
  },
  {
    slug: 'kora-threads',
    concept: true,
    name: 'Kora Threads',
    tagline: 'Handloom, cut for now.',
    industry: 'Fashion · handloom label',
    place: 'Chanderi (fictional)',
    year: '2026',
    services: ['branding-identity', 'ecommerce-online-stores', '3d-animated-websites'],
    emoji: 'dress',
    emojis: ['dress', 'thread', 'needle', 'yarn', 'sparkles'],
    palette: [
      { name: 'Kora', hex: '#EFEAE0' },
      { name: 'Indigo', hex: '#2E3A8C' },
      { name: 'Madder', hex: '#B23A3A' },
      { name: 'Haldi', hex: '#E9B845' },
      { name: 'Loom black', hex: '#111111' },
    ],
    ink: '#111111',
    bg: '#EFEAE0',
    accent: '#B23A3A',
    fonts: { display: 'Bodoni Moda', text: 'Familjen Grotesk' },
    summary:
      'A brand and editorial lookbook for a contemporary handloom label — tradition shown through modern cuts, with a horizontal-scroll collection you can recolour.',
    challenge:
      'Handloom is often marketed as heritage only. This label wanted younger buyers to see it as fashion first — without losing the story of the weavers behind each piece.',
    approach: [
      'Led with the clothes, followed by the craft: lookbook first, loom story second.',
      'Built a horizontal lookbook that feels like flipping through a magazine.',
      'Let visitors try natural-dye colourways with a swatch switcher.',
      'Planned size guides and fabric care in plain language to reduce returns.',
    ],
    direction:
      'Unbleached kora cotton as the canvas, indigo and madder red from natural dyes, and Bodoni Moda for a high-fashion, editorial voice.',
    experience: [
      { title: 'Swipe lookbook', text: 'A horizontal-scroll collection driven by GSAP.' },
      { title: 'Colourway switcher', text: 'Preview indigo, madder and haldi dyes on each piece.' },
      { title: 'From loom to you', text: 'A short timeline of how one garment is made.' },
    ],
    build: ['GSAP ScrollTrigger', 'Astro', 'Shopify-ready product structure', 'Image CDN plan'],
    deliverables: ['Brand identity', 'Lookbook website', 'Product page template', 'Hang-tag design', 'Social launch kit'],
    measure: ['Lookbook → product clicks', 'Repeat buyers', 'Story section scroll depth'],
  },
  {
    slug: 'monsoon-run-club',
    concept: true,
    name: 'Monsoon Run Club',
    tagline: 'Run when the city slows down.',
    industry: 'Community · sports events',
    place: 'Mumbai (fictional)',
    year: '2026',
    services: ['3d-animated-websites', 'website-design-development'],
    emoji: 'sneaker',
    emojis: ['sneaker', 'rain-cloud', 'zap', 'medal', 'stopwatch'],
    palette: [
      { name: 'Storm', hex: '#0F0A2A' },
      { name: 'Volt', hex: '#D7F75B' },
      { name: 'Rain', hex: '#5B83C0' },
      { name: 'Mist', hex: '#E8EEF8' },
      { name: 'Signal', hex: '#E5704C' },
    ],
    ink: '#E8EEF8',
    bg: '#0F0A2A',
    accent: '#D7F75B',
    fonts: { display: 'Anybody', text: 'Familjen Grotesk' },
    summary:
      'An energetic event site for a rain-season running community — countdown, route, a useful pace calculator and sign-ups that work on a wet phone screen.',
    challenge:
      'Run clubs grow on Instagram but lose people in messy Google Forms. The site needed to feel like the energy of a group run and make registering for the next event effortless.',
    approach: [
      'Turned the next event into the hero: date, distance, countdown, one big button.',
      'Added a pace calculator so the site is useful every week, not just on race day.',
      'Designed high-contrast, large-type UI that works outdoors in rain and glare.',
      'Planned automated WhatsApp reminders for registered runners.',
    ],
    direction:
      'Storm-night navy with a volt-yellow signal colour, wide athletic type (Anybody) and falling-rain motion that slows down when you scroll.',
    experience: [
      { title: 'Live countdown', text: 'Days, hours and minutes to the next Monsoon 10K.' },
      { title: 'Pace calculator', text: 'Enter a goal time, get your per-kilometre pace.' },
      { title: 'Rain motion', text: 'Playful falling drops that respect reduced-motion settings.' },
    ],
    build: ['GSAP', 'Astro', 'Event schema', 'Form → sheet automation'],
    deliverables: ['Event identity', 'Animated landing page', 'Registration flow', 'Route graphics brief', 'Reminder flows'],
    measure: ['Registrations per event', 'No-show rate', 'Returning runners'],
  },
  {
    slug: 'vidya-loop',
    concept: true,
    name: 'Vidya Loop',
    tagline: 'Ten-minute lessons that actually stick.',
    industry: 'Edtech · learning app',
    place: 'Remote (fictional)',
    year: '2026',
    services: ['ui-ux-app-design', 'web-apps-saas'],
    emoji: 'books',
    emojis: ['books', 'grad-cap', 'brain', 'fire', 'trophy'],
    palette: [
      { name: 'Violet', hex: '#6B4FD8' },
      { name: 'Sunshine', hex: '#E9B845' },
      { name: 'Coral', hex: '#E5704C' },
      { name: 'Cloud', hex: '#F5F3FF' },
      { name: 'Ink', hex: '#1B1440' },
    ],
    ink: '#1B1440',
    bg: '#F5F3FF',
    accent: '#6B4FD8',
    fonts: { display: 'Bricolage Grotesque', text: 'Familjen Grotesk' },
    summary:
      'A learning app concept built around spaced repetition and tiny daily sessions — designed for focus, including learners with ADHD.',
    challenge:
      'Most study apps are libraries of long videos. Learners — especially those who struggle with focus — need short, structured sessions and a reason to come back tomorrow.',
    approach: [
      'Designed every session to fit in ten minutes: learn, recall, review.',
      'Built spaced-repetition review in from day one, so mistakes come back at the right time.',
      'Used streaks and gentle progress, avoiding guilt-heavy notifications.',
      'Kept one clear “do this next” action on every screen.',
    ],
    direction:
      'Bright but calm: violet for focus, sunshine for wins, Bricolage Grotesque for friendly headlines. Rounded shapes and big tap targets throughout.',
    experience: [
      { title: 'Try a mini quiz', text: 'A three-question recall session with instant feedback.' },
      { title: 'Streak & progress', text: 'Gentle motivation without dark patterns.' },
      { title: 'App screens', text: 'Home, lesson and review screens designed for one-handed use.' },
    ],
    build: ['Mobile UI system', 'PWA plan', 'Spaced-repetition scheduler', 'Analytics events'],
    deliverables: ['UX research plan', 'App flows', 'UI design system', 'Clickable prototype', 'MVP backlog'],
    measure: ['Day-7 retention', 'Average session length', 'Review completion rate'],
  },
  {
    slug: 'hara',
    concept: true,
    name: 'Hara',
    tagline: 'Plants that come with a care plan.',
    industry: 'D2C · plant subscription',
    place: 'Bengaluru (fictional)',
    year: '2026',
    services: ['branding-identity', 'ecommerce-online-stores'],
    emoji: 'potted-plant',
    emojis: ['potted-plant', 'herb', 'seedling', 'sun', 'sparkles'],
    palette: [
      { name: 'Leaf', hex: '#3F7A4A' },
      { name: 'Sprout', hex: '#B9D86B' },
      { name: 'Cream', hex: '#FFF8E7' },
      { name: 'Pot', hex: '#E5704C' },
      { name: 'Soil', hex: '#1F2A1F' },
    ],
    ink: '#1F2A1F',
    bg: '#FFF8E7',
    accent: '#3F7A4A',
    fonts: { display: 'Fraunces', text: 'Familjen Grotesk' },
    summary:
      'A plant subscription brand that matches you with the right plant for your light, pets and patience — and keeps it alive with friendly reminders.',
    challenge:
      'People don’t fail at plants because they don’t care; they buy the wrong plant for their room. The brand needed to recommend honestly and support customers after delivery.',
    approach: [
      'Replaced the catalogue-first homepage with a 3-question plant matcher.',
      'Showed care difficulty and pet safety on every product.',
      'Designed a care-reminder subscription instead of a discount-led one.',
      'Wrote in a warm, slightly cheeky voice that makes care feel easy.',
    ],
    direction:
      'Leaf green and sprout on warm cream with a terracotta pot accent. Fraunces adds a soft, botanical character to headlines.',
    experience: [
      { title: 'Plant matcher', text: 'Light, pets and experience in — the right plant and plan out.' },
      { title: 'Care calendar', text: 'Water, rotate and feed reminders shown as a friendly schedule.' },
      { title: 'Honest labels', text: 'Difficulty and pet-safety badges on every plant.' },
    ],
    build: ['Astro', 'Recommendation logic', 'Subscription-ready structure', 'Email reminder plan'],
    deliverables: ['Brand identity', 'Plant matcher', 'Subscription page', 'Care-card design', 'Email templates'],
    measure: ['Matcher completion rate', 'Subscription conversion', 'Plants still alive at 90 days (survey)'],
  },
  {
    slug: 'kadam',
    concept: true,
    name: 'Kadam',
    tagline: 'New shoes, cut from a thousand years of old ones.',
    industry: 'D2C · footwear',
    place: 'Jaipur (fictional)',
    year: '2026',
    services: ['branding-identity', 'ecommerce-online-stores', '3d-animated-websites'],
    emoji: 'running-shoe',
    emojis: ['running-shoe', 'sneaker', 'sparkles', 'package', 'star'],
    palette: [
      { name: 'Plaster', hex: '#E9E4DC' },
      { name: 'Vitrine', hex: '#8C8780' },
      { name: 'Rouge', hex: '#C2626E' },
      { name: 'Gilt', hex: '#B08D4E' },
      { name: 'Ink', hex: '#1C1916' },
    ],
    ink: '#1C1916',
    bg: '#E9E4DC',
    accent: '#C2626E',
    fonts: { display: 'Bodoni Moda', text: 'Familjen Grotesk' },
    summary:
      'A footwear label that studies old shoes in museum collections and makes new ones from what they teach. The launch site is a walk through an archive that ends at a waitlist, not a price tag.',
    challenge:
      'A new shoe brand has no reviews, no history and no reason to be trusted yet. Kadam’s answer was to borrow a long memory: show the old shoes that shaped each design, and let people queue for the first pairs before a single price is set.',
    approach: [
      'Built the site around a real archive: museum objects, each with its full credit, standing in for the brand’s research shelf.',
      'Turned scrolling into a walk through time, from a Liao-dynasty boot to a Venetian slipper to a St Petersburg miniature.',
      'Made the collection a cabinet of drawers you open one by one, with a loupe for the stitching.',
      'Ended with a fitting-room waitlist: size, width and a vote on which shoe gets made first.',
    ],
    direction:
      'Museum plaster and vitrine grey, so the photographs feel at home. A rouge taken from the Venetian slippers, and Bodoni Moda for the voice of an old catalogue.',
    experience: [
      { title: 'The vitrine', text: 'The hero is a glass case that tilts toward your cursor, with a glare that follows the light.' },
      { title: 'Walk through time', text: 'Eight shoes, nine hundred years, one scroll. The year counts up as you walk.' },
      { title: 'Cabinet of drawers', text: 'Twelve drawers, each with a museum label. Open one to see the shoe through a loupe.' },
      { title: 'Fitting-room waitlist', text: 'UK size, width and a vote on what gets made first, with no price talk until launch.' },
    ],
    build: ['Astro', 'Scroll-driven scenes', 'CSS 3D', 'Open-access museum images', 'Waitlist form'],
    deliverables: ['Brand identity', 'Launch website', 'Archive photography direction', 'Waitlist + email flow', 'Packaging labels'],
    measure: ['Waitlist sign-ups per week', 'Drawers opened per visit', 'Vote split on the first shoe'],
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
