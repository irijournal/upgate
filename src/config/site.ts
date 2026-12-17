/**
 * ─────────────────────────────────────────────────────────────
 *  UPGATE — one place for everything you may want to change.
 *  Edit this file, push, and the whole site updates.
 * ─────────────────────────────────────────────────────────────
 */

export const SITE = {
  name: 'Upgate',
  legalName: 'Upgate',
  tagline: 'Websites, brands & AI for businesses ready to go up.',
  description:
    'Upgate is a remote design & technology studio from India. We design and build websites, brand identities, online stores, web apps and AI assistants for small businesses in India and worldwide.',
  email: 'upgate.in@gmail.com',

  /** Optional — leave '' to hide. Format for WhatsApp: country code + number, digits only, e.g. '919876543210' */
  whatsapp: '',
  phone: '',

  /** Optional social profiles — leave '' to hide a link. */
  socials: {
    instagram: '',
    linkedin: '',
    behance: '',
    dribbble: '',
    x: '',
  },

  /** Where you work from. Used for SEO (areaServed) and copy. */
  basedIn: 'India',
  serves: ['India', 'Worldwide'],
  timezone: 'IST (UTC+5:30)',
  replyPromise: 'within one working day',

  /** Shown as a small badge in the hero. Keep it honest. */
  availability: 'Booking new projects for 2027',

  /**
   * BACKEND — paste your Google Apps Script web-app URL here (see SETUP.md, step 3).
   * While this is empty, forms fall back to opening the visitor's email app
   * with everything pre-filled to the address above, so no lead is ever lost.
   */
  formsEndpoint: '',

  /** Analytics (optional). Leave '' to load nothing. */
  ga4Id: '',
  /** Google Search Console HTML-tag verification code (optional). */
  googleSiteVerification: '',

  /** PageSpeed Insights API key for the free audit tool (optional — works without one at low volume). */
  pagespeedApiKey: '',
} as const;

/** Indicative price ranges (INR). These power the services pages and the estimator. Adjust freely. */
export const PRICING = {
  currency: '₹',
  note: 'Indicative ranges, not fixed quotes. Final price depends on scope — you get a written, fixed quote after the first call.',
} as const;

export const NAV = [
  { label: 'Work', href: 'work/', emoji: 'gem' },
  { label: 'Services', href: 'services/', emoji: 'palette' },
  { label: 'About', href: 'about/', emoji: 'wave' },
  { label: 'Journal', href: 'journal/', emoji: 'books' },
  { label: 'Free audit', href: 'audit/', emoji: 'gift' },
  { label: 'Start a project', href: 'contact/', emoji: 'rocket' },
] as const;
