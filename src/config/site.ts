/**
 * ─────────────────────────────────────────────────────────────
 *  UPGATE CREATIVE — site settings.
 *  The everyday ones (email, socials, availability, analytics, form backend…) live in
 *  src/data/settings.json and are editable in Pages CMS → “Site settings”.
 * ─────────────────────────────────────────────────────────────
 */
import S from '../data/settings.json';

export const SITE = {
  name: 'Upgate Creative',
  /** The parent company. Upgate Creative is its design & technology studio. */
  legalName: 'Upgate',
  tagline: S.tagline,
  description: S.description,
  email: S.email,

  /** Optional — leave '' to hide. Format for WhatsApp: country code + number, digits only, e.g. '919876543210' */
  whatsapp: S.whatsapp,
  phone: S.phone,

  /** Optional social profiles — leave '' to hide a link. */
  socials: S.socials,

  /** Where you work from. Used for SEO (areaServed) and copy. */
  basedIn: 'India',
  serves: ['India', 'Worldwide'],
  timezone: 'IST (UTC+5:30)',
  replyPromise: S.replyPromise,

  /** Shown as a small badge in the hero. Keep it honest. */
  availability: S.availability,

  /**
   * BACKEND — your Google Apps Script web-app URL (see README).
   * While this is empty, forms fall back to opening the visitor's email app
   * with everything pre-filled to the address above, so no lead is ever lost.
   */
  formsEndpoint: S.formsEndpoint,
  /**
   * Without a backend of our own, FormSubmit (formsubmit.co, free) emails every enquiry to the address above.
   * It needs one click: the first enquiry brings an "Activate Form" email to that inbox. Until then, and if
   * the service is ever down, the visitor's own email app opens instead.
   */
  emailRelay: S.emailRelay,

  /** Analytics (optional). Leave '' to load nothing. */
  ga4Id: S.ga4Id,
  /** Search engine verification codes (optional). */
  googleSiteVerification: S.googleSiteVerification,
  bingSiteVerification: S.bingSiteVerification,

  /** PageSpeed Insights API key for the free audit tool (optional — works without one at low volume). Not in the CMS on purpose. */
  pagespeedApiKey: '',
} as const;

export const NAV = [
  { label: 'Selected work', href: 'work/', emoji: 'picturegallery' },
  { label: 'Technical projects', href: 'projects/', emoji: 'mill' },
  { label: 'Services', href: 'services/', emoji: 'scrapers' },
  { label: 'Studio', href: 'about/', emoji: 'studio' },
  { label: 'Journal', href: 'journal/', emoji: 'reading' },
  { label: 'Website audit', href: 'audit/', emoji: 'lighthouse' },
  { label: 'Start a project', href: 'contact/', emoji: 'letter' },
] as const;
