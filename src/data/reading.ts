/**
 * Which journal posts a service or industry page suggests, by file name in src/content/journal.
 * A post that doesn't exist (or is a draft) is simply left out.
 */
export const READ_SERVICE: Record<string, string[]> = {
  'web-apps-saas': ['mvp-scope', 'excel-to-software', 'prevent-double-booking', 'roles-and-permissions'],
  'ai-assistants-automation': ['what-ai-chatbots-can-do', 'what-to-automate-first', 'whatsapp-app-vs-api', 'appointment-reminders-no-shows'],
  'ecommerce-online-stores': ['product-page-checklist', 'upi-cod-checkout', 'reduce-rto-returns', 'ecommerce-rules-india'],
  'website-design-development': ['what-decides-website-cost', 'pages-a-business-website-needs', 'website-brief-template', 'contact-form-fields'],
  'ui-ux-app-design': ['mvp-scope', 'accessibility-checks', 'colour-contrast', 'call-to-action-examples'],
  'branding-identity': ['one-page-brand-guide', 'logo-file-formats', 'hindi-english-fonts', 'logo-kaise-banwaye'],
  '3d-animated-websites': ['when-3d-website-helps', 'video-on-website', 'lcp-fix-largest-contentful-paint', 'website-speed-lighthouse-report-explained'],
  'care-seo-growth': ['google-search-console-guide', 'google-maps-ranking', 'title-tag-examples', 'website-backup-321'],
};

export const READ_INDUSTRY: Record<string, string[]> = {
  clinics: ['appointment-reminders-no-shows', 'prevent-double-booking', 'google-business-profile-category', 'reply-to-bad-google-review'],
  restaurants: ['restaurant-menu-not-pdf', 'qr-code-size-placement', 'google-maps-ranking', 'ask-for-google-reviews', 'whatsapp-business-app-kaise-use-kare'],
  schools: ['hindi-english-fonts', 'accessibility-checks', 'roles-and-permissions', 'dpdp-act-website-checklist'],
  coaching: ['coaching-admission-page', 'landing-page-structure', 'reply-to-enquiries-fast', 'appointment-reminders-no-shows', 'call-to-action-examples'],
  'real-estate': ['rera-project-page', 'crm-kya-hota-hai', 'reply-to-enquiries-fast', 'landing-page-structure', 'when-3d-website-helps'],
  fashion: ['product-page-checklist', 'product-photos-phone', 'reduce-rto-returns', 'shopify-vs-woocommerce-vs-custom'],
  hotels: ['hotel-direct-bookings', 'ask-for-google-reviews', 'google-maps-ranking', 'call-to-action-examples', 'reply-to-bad-google-review'],
  'ca-law-firms': ['ca-lawyer-website-rules', 'spf-dkim-dmarc', 'found-in-ai-answers', 'dpdp-act-website-checklist', 'google-maps-ranking'],
  'gyms-salons': ['appointment-reminders-no-shows', 'google-business-profile-category', 'whatsapp-business-app-kaise-use-kare', 'instagram-vs-website'],
  manufacturers: ['exporter-catalogue-rfq', 'spf-dkim-dmarc', 'excel-to-software', 'found-in-ai-answers', 'keyword-research-free'],
};
