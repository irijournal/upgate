/**
 * Extra "real website" sections for the concept demos: how it works, FAQ, closing CTA and a full footer.
 * Every brand here is fictional. Emails use the reserved .example domain so they can never reach a real inbox.
 */
export type DemoMore = {
  howKick?: string;
  howTitle: string;
  steps: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string; button: string; href: string };
  blurb: string;
  cols: { title: string; links: string[] }[];
  contact: { email: string; place: string; hours: string };
  social: { icon: string; label: string }[];
};

const IG = { icon: 'instagram-logo', label: 'Instagram' };
const WA = { icon: 'whatsapp-logo', label: 'WhatsApp' };
const YT = { icon: 'youtube-logo', label: 'YouTube' };
const LI = { icon: 'linkedin-logo', label: 'LinkedIn' };
const X = { icon: 'x-logo', label: 'X' };
const PI = { icon: 'pinterest-logo', label: 'Pinterest' };

export const DEMO_MORE: Record<string, DemoMore> = {
  hara: {
    howTitle: 'How Hara works',
    steps: [
      { t: 'Take the 30-second quiz', d: 'Tell us your light, your pets and how often you forget to water. We match plants to your actual home.' },
      { t: 'Plants arrive settled', d: 'Potted, acclimatised and packed in breathable boxes, with a care card for every plant.' },
      { t: 'Your care plan takes over', d: 'Gentle WhatsApp nudges to water, feed and repot, tuned to your city’s season.' },
    ],
    faqs: [
      { q: 'What if a plant dies in the first month?', a: 'We replace it free within 30 days and adjust its care plan. No forms, no arguments.' },
      { q: 'Are the plants safe for cats and dogs?', a: 'Tick “I have pets” in the quiz and we only suggest pet-safe species.' },
      { q: 'Can I pause or skip a month?', a: 'Yes. Pause, skip or cancel from your account in two taps.' },
      { q: 'Do you deliver outside Bengaluru?', a: 'Metro cities in 3–5 days; hardy plants reach the rest of India within a week.' },
    ],
    cta: { title: 'Your windowsill is waiting.', text: 'Take the quiz and get a plant matched to your light, your pets and your week.', button: 'Find my plant', href: '#match' },
    blurb: 'Plants that come with a care plan, so they stay alive after the first month.',
    cols: [
      { title: 'Shop', links: ['Plant quiz', 'Subscriptions', 'Gift a plant', 'Pots & soil'] },
      { title: 'Help', links: ['Care guides', 'Delivery', 'Replacements', 'Contact us'] },
    ],
    contact: { email: 'hello@hara.example', place: 'Indiranagar, Bengaluru', hours: 'Mon–Sat · 9 am – 7 pm' },
    social: [IG, WA, YT],
  },
  hisaab: {
    howTitle: 'From work done to money in, in three steps',
    steps: [
      { t: 'Add your client once', d: 'GSTIN, address and state are saved, so CGST + SGST or IGST is picked for you.' },
      { t: 'Send the invoice', d: 'A clean PDF goes out by email or WhatsApp, with a UPI link and QR built in.' },
      { t: 'Get paid, politely', d: 'Friendly reminders go out on your schedule and stop the moment the money lands.' },
    ],
    faqs: [
      { q: 'Do I need a GST number?', a: 'No. Unregistered freelancers can send simple bills; add a GSTIN later and the tax lines switch on.' },
      { q: 'Can my CA get the data?', a: 'Yes. Export monthly reports to Excel or share a read-only CA login.' },
      { q: 'Which payment methods work?', a: 'UPI, bank transfer and cards through your own gateway. The money never sits with us.' },
      { q: 'Is my data safe?', a: 'Encrypted in transit and at rest, backed up daily, and you can delete your account anytime.' },
    ],
    cta: { title: 'Stop chasing payments in DMs.', text: 'Make your first GST invoice free. No card, no setup call.', button: 'Try it free', href: '#try' },
    blurb: 'GST-ready invoices and polite reminders for freelancers and small studios.',
    cols: [
      { title: 'Product', links: ['Invoices', 'Reminders', 'Reports', 'Pricing'] },
      { title: 'Company', links: ['About', 'Help centre', 'Privacy', 'Terms'] },
    ],
    contact: { email: 'help@hisaab.example', place: 'Remote team · India', hours: 'Chat support · Mon–Fri' },
    social: [LI, X, YT],
  },
  'kora-threads': {
    howKick: 'Our process',
    howTitle: 'Made slowly, sent carefully',
    steps: [
      { t: 'Woven on a handloom', d: 'Each length of Chanderi takes a weaver three to five days. Small marks are part of it.' },
      { t: 'Cut in small batches', d: 'We cut 40–60 pieces per style, so nothing piles up in a warehouse.' },
      { t: 'Wrapped without plastic', d: 'A cotton pouch, paper tape and a care note in Hindi and English.' },
    ],
    faqs: [
      { q: 'How do I wash handloom?', a: 'Hand-wash cold with a mild detergent, dry in the shade and iron on the reverse.' },
      { q: 'Do you take returns?', a: 'Free size exchanges within 10 days; returns for store credit while the tags are on.' },
      { q: 'Will my piece match the photo?', a: 'Very closely. Handwoven cloth varies a little, which is what makes each piece yours.' },
      { q: 'Do you ship abroad?', a: 'Yes, to most countries in 7–12 working days, with duties shown at checkout.' },
    ],
    cta: { title: 'Wear the slow thing.', text: 'The SS27 drop is small. See the full lookbook before it sells out.', button: 'See the lookbook', href: '#look' },
    blurb: 'Handloom from Chanderi, cut for how you dress now.',
    cols: [
      { title: 'Shop', links: ['New in', 'Saris', 'Shirts & kurtas', 'Gift cards'] },
      { title: 'Care', links: ['Size guide', 'Fabric care', 'Exchanges', 'Shipping'] },
    ],
    contact: { email: 'studio@kora.example', place: 'Chanderi, Madhya Pradesh', hours: 'Studio visits by appointment' },
    social: [IG, PI, WA],
  },
  'monsoon-run-club': {
    howKick: 'First time?',
    howTitle: 'Your first run with us',
    steps: [
      { t: 'Pick a run', d: 'Easy 5K on Tuesdays, tempo on Thursdays, long runs on Sundays. Every pace has a pacer.' },
      { t: 'Show up early', d: 'Be at the start point 10 minutes before. Bring water; we bring the playlist.' },
      { t: 'Run, then chai', d: 'Every run ends at a chai stall. Most friendships here start there.' },
    ],
    faqs: [
      { q: 'I’ve never run 5K. Can I join?', a: 'Yes. The walk-run group is built for first-timers, and nobody gets left behind.' },
      { q: 'What happens when it pours?', a: 'We run in rain, not in storms. On a red alert the run is moved or cancelled by 5 am.' },
      { q: 'Does it cost anything?', a: 'Weekly runs are free. Race weekends have an entry fee that covers the bib, medal and breakfast.' },
      { q: 'What should I wear?', a: 'Quick-dry clothes, shoes with grip and a cap. Leave the cotton at home in July.' },
    ],
    cta: { title: 'See you at the start line.', text: 'Join the WhatsApp group for routes, pacers and rain updates.', button: 'Join a run', href: '#join' },
    blurb: 'A free running club for people who like the city best when it rains.',
    cols: [
      { title: 'Run', links: ['Weekly runs', 'Races', 'Pace calculator', 'Routes'] },
      { title: 'Club', links: ['Pacers', 'Code of conduct', 'Volunteer', 'Partner with us'] },
    ],
    contact: { email: 'run@monsoon.example', place: 'Bandra · Marine Drive · Powai', hours: 'Runs Tue · Thu · Sun' },
    social: [IG, WA, YT],
  },
  saathi: {
    howKick: 'Setup',
    howTitle: 'Live in a week, not a quarter',
    steps: [
      { t: 'We learn your clinic', d: 'Timings, fees, doctors and what to bring, from one 30-minute call and your current FAQ.' },
      { t: 'Connect your calendar', d: 'Saathi reads live slots from the sheet or software you already use. No new system for staff.' },
      { t: 'Go live on WhatsApp', d: 'Your number, your clinic’s name. Your desk sees every chat and can take over anytime.' },
    ],
    faqs: [
      { q: 'Will Saathi ever give medical advice?', a: 'No. It refuses symptom, diagnosis and dosage questions and routes them to your doctors.' },
      { q: 'Which languages does it speak?', a: 'English and Hinglish today. Marathi is in testing.' },
      { q: 'What does my staff need to learn?', a: 'Nothing new. They get a summary when a patient asks for a person and keep their usual calendar.' },
      { q: 'Where is patient data kept?', a: 'Only what booking needs, on servers in India. Patients can ask for deletion anytime.' },
    ],
    cta: { title: 'Give your front desk a night off.', text: 'See Saathi answer your clinic’s real questions in a 20-minute demo.', button: 'Book a clinic demo', href: '#demo' },
    blurb: 'A WhatsApp front desk for small clinics. Books, reminds and hands over to humans.',
    cols: [
      { title: 'Product', links: ['How it works', 'Safety rules', 'Integrations', 'Pricing'] },
      { title: 'Clinics', links: ['Dental', 'Physio', 'Paediatrics', 'Diagnostics'] },
    ],
    contact: { email: 'hello@saathi.example', place: 'Baner, Pune', hours: 'Mon–Sat · 9 am – 8 pm' },
    social: [LI, WA, YT],
  },
  'vidya-loop': {
    howTitle: 'How a loop works',
    steps: [
      { t: 'Learn for ten minutes', d: 'One idea, explained with a picture and a story. No 40-minute videos.' },
      { t: 'Answer three questions', d: 'Quick checks that show what stuck, without scary scores.' },
      { t: 'Come back when it’s due', d: 'Spaced reminders bring each idea back just before you would forget it.' },
    ],
    faqs: [
      { q: 'Which classes does it cover?', a: 'Maths and science for classes 6 to 10, in English and Hindi.' },
      { q: 'Is it safe for children?', a: 'No ads, no chat with strangers and no endless feed. Parents see progress every week.' },
      { q: 'Does it work offline?', a: 'Download a week of lessons on Wi-Fi and learn without data.' },
      { q: 'How is it different from video apps?', a: 'Lessons are short, active and spaced over days, which is how memory actually works.' },
    ],
    cta: { title: 'Ten minutes today beats three hours on Sunday.', text: 'Try a mini lesson right now. No sign-up.', button: 'Try a lesson', href: '#quiz' },
    blurb: 'Ten-minute lessons and spaced reviews for classes 6 to 10.',
    cols: [
      { title: 'Learn', links: ['Maths', 'Science', 'For parents', 'For schools'] },
      { title: 'App', links: ['Download', 'Offline mode', 'Privacy', 'Help'] },
    ],
    contact: { email: 'hello@vidyaloop.example', place: 'Remote team · India', hours: 'Support · Mon–Fri' },
    social: [IG, YT, LI],
  },
};
