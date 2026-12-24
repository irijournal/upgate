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
  'dentists': ['appointment-reminders-no-shows', 'google-business-profile-category', 'reply-to-bad-google-review', 'prevent-double-booking'],
  'physiotherapists': ['appointment-reminders-no-shows', 'found-in-ai-answers', 'google-maps-ranking', 'video-on-website'],
  'diagnostic-labs': ['dpdp-act-website-checklist', 'roles-and-permissions', 'whatsapp-template-approval', 'website-or-web-app'],
  'veterinary-clinics': ['google-maps-ranking', 'appointment-reminders-no-shows', 'ask-for-google-reviews', 'what-ai-chatbots-can-do'],
  'interior-designers': ['avif-vs-webp-vs-jpeg', 'alt-text-examples', 'contact-form-fields', 'instagram-vs-website'],
  'architects': ['srcset-and-sizes-explained', 'alt-text-examples', 'one-page-vs-multi-page-website', 'found-in-ai-answers'],
  'home-services': ['location-pages', 'reply-to-enquiries-fast', 'google-maps-ranking', 'track-whatsapp-clicks-ga4'],
  'packers-movers': ['reply-to-enquiries-fast', 'fake-seo-emails', 'contact-form-fields', 'crm-kya-hota-hai'],
  'photographers': ['avif-vs-webp-vs-jpeg', 'instagram-vs-website', 'lcp-fix-largest-contentful-paint', 'domain-aur-hosting-kya-hai'],
  'wedding-planners': ['contact-form-fields', 'instagram-vs-website', 'dpdp-act-website-checklist', 'reply-to-enquiries-fast'],
  'bakeries': ['product-photos-phone', 'whatsapp-business-app-kaise-use-kare', 'upi-cod-checkout', 'google-business-profile-kaise-banaye'],
  'travel-agents': ['landing-page-structure', 'reply-to-enquiries-fast', 'payment-gateway-kaise-kaam-karta-hai', 'utm-links'],
  'preschools': ['dpdp-act-website-checklist', 'google-maps-ranking', 'call-to-action-examples', 'hindi-english-fonts'],
  'driving-schools': ['prevent-double-booking', 'appointment-reminders-no-shows', 'google-business-profile-kaise-banaye', 'one-page-vs-multi-page-website'],
  'music-academies': ['coaching-admission-page', 'video-on-website', 'landing-page-structure', 'whatsapp-business-app-kaise-use-kare'],
  'jewellers': ['product-page-checklist', 'product-photos-phone', 'ecommerce-rules-india', 'prices-on-website-or-not'],
  'furniture-stores': ['product-page-checklist', 'reduce-rto-returns', 'shipping-returns-page', 'online-store-kaise-khole'],
  'car-workshops': ['appointment-reminders-no-shows', 'excel-to-software', 'google-maps-ranking', 'ask-for-google-reviews'],
  'recruitment-agencies': ['dpdp-act-website-checklist', 'contact-form-spam', 'crm-kya-hota-hai', 'spf-dkim-dmarc'],
  'ngos': ['payment-gateway-kaise-kaam-karta-hai', 'accessibility-checks', 'who-owns-your-website', 'website-brief-template'],
};

/** Guides under each sample system in src/content/projects. */
export const READ_PROJECT: Record<string, string[]> = {
  'clinic-appointment-booking-system': ['prevent-double-booking', 'appointment-reminders-no-shows', 'whatsapp-template-approval', 'dpdp-act-website-checklist'],
  'ecommerce-inventory-order-management': ['stock-sync-overselling', 'gst-invoice-online-store', 'reduce-rto-returns', 'webhooks-explained'],
  'real-estate-lead-crm': ['crm-kya-hota-hai', 'reply-to-enquiries-fast', 'roles-and-permissions', 'rera-project-page'],
  'restaurant-qr-ordering-kitchen-display': ['restaurant-menu-not-pdf', 'qr-code-size-placement', 'upi-cod-checkout', 'webhooks-explained'],
  'school-fees-attendance-portal': ['cbse-mandatory-public-disclosure-website', 'roles-and-permissions', 'payment-gateway-kaise-kaam-karta-hai', 'excel-to-software'],
  'saas-dashboard-subscription-billing': ['multi-tenant-database', 'subscription-billing-states', 'roles-and-permissions', 'mvp-scope'],
  'ai-support-assistant-knowledge-base': ['rag-explained', 'stop-chatbot-making-things-up', 'prompt-injection-explained', 'what-ai-chatbots-can-do'],
};

/** The services each kind of business usually needs, for the pages under /for/. */
export const SERVICES_FOR: Record<string, string[]> = {
  clinics: ['website-design-development', 'web-apps-saas', 'ai-assistants-automation', 'care-seo-growth'],
  restaurants: ['website-design-development', 'branding-identity', 'web-apps-saas', 'care-seo-growth'],
  schools: ['website-design-development', 'web-apps-saas', 'care-seo-growth'],
  coaching: ['website-design-development', 'ai-assistants-automation', 'ui-ux-app-design', 'care-seo-growth'],
  'real-estate': ['website-design-development', 'web-apps-saas', 'ai-assistants-automation', '3d-animated-websites'],
  fashion: ['ecommerce-online-stores', 'branding-identity', '3d-animated-websites', 'care-seo-growth'],
  hotels: ['website-design-development', 'web-apps-saas', 'branding-identity', 'care-seo-growth'],
  'ca-law-firms': ['website-design-development', 'web-apps-saas', 'care-seo-growth'],
  'gyms-salons': ['website-design-development', 'web-apps-saas', 'ai-assistants-automation', 'branding-identity'],
  manufacturers: ['website-design-development', 'web-apps-saas', 'branding-identity', 'care-seo-growth'],
  'dentists': ['website-design-development', 'ai-assistants-automation', 'care-seo-growth'],
  'physiotherapists': ['website-design-development', 'web-apps-saas', 'care-seo-growth'],
  'diagnostic-labs': ['website-design-development', 'web-apps-saas', 'ai-assistants-automation'],
  'veterinary-clinics': ['website-design-development', 'ai-assistants-automation', 'care-seo-growth'],
  'interior-designers': ['website-design-development', 'branding-identity', '3d-animated-websites'],
  'architects': ['website-design-development', 'branding-identity', '3d-animated-websites'],
  'home-services': ['website-design-development', 'ai-assistants-automation', 'care-seo-growth'],
  'packers-movers': ['website-design-development', 'web-apps-saas', 'care-seo-growth'],
  'photographers': ['website-design-development', 'branding-identity', 'care-seo-growth'],
  'wedding-planners': ['website-design-development', 'branding-identity', 'web-apps-saas'],
  'bakeries': ['website-design-development', 'ecommerce-online-stores', 'branding-identity'],
  'travel-agents': ['website-design-development', 'web-apps-saas', 'ai-assistants-automation'],
  'preschools': ['website-design-development', 'web-apps-saas', 'branding-identity'],
  'driving-schools': ['website-design-development', 'web-apps-saas', 'care-seo-growth'],
  'music-academies': ['website-design-development', 'web-apps-saas', 'branding-identity'],
  'jewellers': ['website-design-development', 'ecommerce-online-stores', 'branding-identity'],
  'furniture-stores': ['ecommerce-online-stores', 'branding-identity', 'website-design-development'],
  'car-workshops': ['website-design-development', 'web-apps-saas', 'care-seo-growth'],
  'recruitment-agencies': ['website-design-development', 'web-apps-saas', 'ai-assistants-automation'],
  'ngos': ['website-design-development', 'branding-identity', 'care-seo-growth'],
};

/** Which kinds of business link to the pages in focus.json. */
export const FOCUS_FOR: Record<string, string[]> = {
  'online-booking-system': ['clinics', 'gyms-salons', 'dentists', 'physiotherapists', 'veterinary-clinics', 'driving-schools', 'music-academies', 'car-workshops', 'home-services'],
  'custom-crm-software': ['real-estate', 'packers-movers', 'recruitment-agencies', 'travel-agents', 'wedding-planners'],
  'billing-inventory-software': ['fashion', 'manufacturers', 'jewellers', 'furniture-stores', 'bakeries'],
  'landing-page-design': ['coaching', 'real-estate', 'travel-agents', 'preschools'],
  'website-redesign': ['ca-law-firms', 'schools', 'hotels', 'architects', 'interior-designers', 'ngos', 'photographers'],
};
