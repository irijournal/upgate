/**
 * Which journal posts a service, industry or tool page suggests, by file name in src/content/journal.
 * A post that doesn't exist (or is a draft) is simply left out.
 * The guide shows the same way back in its breadcrumbs (lib/crumbs.ts), so list the best ones first.
 */
export const READ_SERVICE: Record<string, string[]> = {
  'web-apps-saas': ['mvp-scope', 'excel-to-software', 'website-or-web-app', 'roles-and-permissions', 'multi-tenant-database', 'subscription-billing-states', 'app-on-play-store-cost', 'sqlite-vs-postgresql'],
  'ai-assistants-automation': ['what-ai-chatbots-can-do', 'what-to-automate-first', 'whatsapp-api-price-2027', 'whatsapp-app-vs-api', 'whatsapp-template-approval', 'whatsapp-business-ai', 'stop-chatbot-making-things-up', 'gemini-chatgpt-or-claude'],
  'ecommerce-online-stores': ['how-to-start-an-online-store', 'shopify-vs-woocommerce-vs-custom', 'product-page-checklist', 'upi-cod-checkout', 'reduce-rto-returns', 'abandoned-cart-messages', 'ecommerce-rules-india', 'take-a-grocery-store-online'],
  'website-design-development': ['how-to-make-a-business-website', 'what-decides-website-cost', 'how-long-does-a-website-take', 'pages-a-business-website-needs', 'freelancer-or-agency', 'website-contract-points', 'wordpress-vs-custom-website', 'website-brief-template'],
  'ui-ux-app-design': ['mvp-scope', 'accessibility-checks', 'colour-contrast', 'call-to-action-examples', 'website-menu-items', 'app-on-play-store-cost'],
  'branding-identity': ['logo-brief-for-designer', 'choose-brand-colours', 'how-to-name-a-business', 'one-page-brand-guide', 'logo-file-formats', 'check-brand-name-trademark', 'shop-sign-design', 'hindi-english-fonts'],
  '3d-animated-websites': ['when-3d-website-helps', 'video-on-website', 'lcp-fix-largest-contentful-paint', 'third-party-scripts-cost', 'website-speed-lighthouse-report-explained'],
  'care-seo-growth': ['what-is-website-maintenance', 'what-is-seo', 'website-not-showing-on-google', 'google-search-console-guide', 'google-maps-ranking', 'title-tag-examples', 'website-backup-321', 'hacked-website-first-hour'],
};

export const READ_INDUSTRY: Record<string, string[]> = {
  clinics: ['get-more-patients-clinic', 'appointment-reminders-no-shows', 'patient-registration-form', 'prevent-double-booking', 'google-business-profile-category', 'reply-to-bad-google-review', 'dpdp-act-website-checklist'],
  restaurants: ['increase-restaurant-sales', 'restaurant-menu-not-pdf', 'food-apps-or-own-ordering', 'start-a-cloud-kitchen', 'get-more-catering-orders', 'menu-price-when-gas-rises', 'ipl-2027-offers-for-cafes', 'qr-code-size-placement'],
  schools: ['admission-form-format', 'cbse-mandatory-public-disclosure-website', 'hindi-english-fonts', 'accessibility-checks', 'roles-and-permissions', 'dpdp-act-website-checklist'],
  coaching: ['get-more-coaching-admissions', 'board-exams-2027-coaching', 'coaching-admission-page', 'upi-autopay-for-fees', 'admission-form-format', 'landing-page-structure', 'reply-to-enquiries-fast'],
  'real-estate': ['rera-project-page', 'what-is-a-crm', 'reply-to-enquiries-fast', 'landing-page-structure', 'when-3d-website-helps', 'clean-customer-list-excel'],
  fashion: ['get-more-boutique-customers', 'gemini-product-photo-prompts', 'product-photos-phone', 'instagram-live-for-shops', 'product-page-checklist', 'reduce-rto-returns', 'ecommerce-rules-india'],
  hotels: ['hotel-direct-bookings', 'increase-homestay-bookings', 'booking-advance-policy', 'ask-for-google-reviews', 'google-maps-ranking', 'reply-to-bad-google-review'],
  'ca-law-firms': ['ca-lawyer-website-rules', 'gst-changes-january-2027', 'epf-charge-500-small-employers', 'linkedin-company-page', 'found-in-ai-answers', 'spf-dkim-dmarc'],
  'gyms-salons': ['get-more-gym-members', 'get-more-salon-customers', 'gym-membership-form', 'upi-autopay-for-fees', 'appointment-reminders-no-shows', 'duty-roster-format', 'google-business-profile-category'],
  manufacturers: ['exporter-catalogue-rfq', 'purchase-order-format', 'proforma-invoice-format', 'delivery-challan-format', 'justdial-indiamart-or-website', 'linkedin-company-page', 'excel-to-software'],
  dentists: ['get-more-patients-clinic', 'appointment-reminders-no-shows', 'google-business-profile-category', 'reply-to-bad-google-review', 'prevent-double-booking', 'patient-registration-form'],
  physiotherapists: ['appointment-reminders-no-shows', 'get-more-patients-clinic', 'booking-advance-policy', 'found-in-ai-answers', 'google-maps-ranking', 'video-on-website'],
  'diagnostic-labs': ['dpdp-act-website-checklist', 'whatsapp-template-approval', 'roles-and-permissions', 'holiday-hours-google', 'website-or-web-app', 'google-maps-ranking'],
  'veterinary-clinics': ['google-maps-ranking', 'appointment-reminders-no-shows', 'ask-for-google-reviews', 'missed-call-text-message', 'what-ai-chatbots-can-do'],
  'interior-designers': ['get-more-interior-design-clients', 'quotation-format', 'alt-text-examples', 'avif-vs-webp-vs-jpeg', 'contact-form-fields', 'instagram-vs-website'],
  architects: ['srcset-and-sizes-explained', 'alt-text-examples', 'one-page-vs-multi-page-website', 'linkedin-company-page', 'found-in-ai-answers'],
  'home-services': ['service-report-format', 'location-pages', 'near-me-searches', 'justdial-indiamart-or-website', 'reply-to-enquiries-fast', 'track-whatsapp-clicks-ga4', 'cnap-business-name-on-calls'],
  'packers-movers': ['quotation-format', 'reply-to-enquiries-fast', 'justdial-indiamart-or-website', 'contact-form-fields', 'what-is-a-crm', 'google-reviews-disappeared'],
  photographers: ['get-more-photography-clients', 'wedding-dates-2027-for-vendors', 'booking-advance-policy', 'avif-vs-webp-vs-jpeg', 'instagram-vs-website', 'lcp-fix-largest-contentful-paint'],
  'wedding-planners': ['wedding-dates-2027-for-vendors', 'booking-advance-policy', 'contact-form-fields', 'instagram-vs-website', 'reply-to-enquiries-fast'],
  bakeries: ['home-bakery-online-orders', 'get-more-home-bakery-orders', 'sweet-shop-online-orders', 'whatsapp-order-message-format', 'valentines-day-offer-ideas', 'product-photos-phone'],
  'travel-agents': ['get-more-travel-agency-customers', 'weather-delay-messages', 'booking-advance-policy', 'landing-page-structure', 'what-is-a-payment-gateway', 'utm-links'],
  preschools: ['admission-form-format', 'how-to-ask-for-testimonials', 'dpdp-act-website-checklist', 'google-maps-ranking', 'hindi-english-fonts'],
  'driving-schools': ['near-me-searches', 'prevent-double-booking', 'appointment-reminders-no-shows', 'google-business-profile-setup', 'one-page-vs-multi-page-website'],
  'music-academies': ['upi-autopay-for-fees', 'coaching-admission-page', 'video-on-website', 'landing-page-structure', 'how-to-use-whatsapp-business-app'],
  jewellers: ['gold-rate-on-jewellery-website', 'prices-on-website-or-not', 'product-page-checklist', 'product-photos-phone', 'ecommerce-rules-india'],
  'furniture-stores': ['warranty-card-format', 'delivery-challan-format', 'shipping-returns-page', 'product-page-checklist', 'reduce-rto-returns', 'how-to-start-an-online-store'],
  'car-workshops': ['garage-job-card-format', 'service-report-format', 'appointment-reminders-no-shows', 'warranty-card-format', 'excel-to-software', 'ask-for-google-reviews'],
  'recruitment-agencies': ['linkedin-company-page', 'what-is-a-crm', 'clean-customer-list-excel', 'dpdp-act-website-checklist', 'contact-form-spam', 'spf-dkim-dmarc'],
  ngos: ['payment-receipt-format', 'what-is-a-payment-gateway', 'youtube-channel-for-business', 'accessibility-checks', 'who-owns-your-website', 'website-brief-template'],
};

/** Guides under each free tool. */
export const READ_TOOL: Record<string, string[]> = {
  'whatsapp-link-generator': ['whatsapp-link-for-business', 'how-to-use-whatsapp-business-app', 'whatsapp-greeting-message', 'whatsapp-quick-replies', 'track-whatsapp-clicks-ga4', 'whatsapp-link-preview-not-showing'],
  'upi-qr-code-generator': ['upi-qr-payment-link-or-gateway', 'fake-upi-payment-screenshots', 'upi-charges-above-2000', 'upi-down-backup-plan', 'static-or-dynamic-qr-code', 'qr-code-size-placement'],
  'google-review-qr-code': ['google-review-link', 'ask-for-google-reviews', 'reply-to-bad-google-review', 'remove-fake-google-review', 'google-reviews-disappeared'],
  'google-title-preview': ['title-tag-examples', 'keyword-research-free', 'what-is-seo', 'internal-linking-for-small-sites', 'crawled-currently-not-indexed'],
  'wifi-qr-code-generator': ['qr-code-size-placement', 'static-or-dynamic-qr-code', 'increase-homestay-bookings', 'spot-phishing-emails'],
  'visiting-card-qr-code-generator': ['what-to-write-on-visiting-card', 'business-email-address', 'static-or-dynamic-qr-code', 'qr-code-size-placement'],
};

/** Guides under other pages, by address. */
export const READ_PAGE: Record<string, string[]> = {
  'audit/': ['why-is-my-website-slow', 'website-speed-lighthouse-report-explained', 'why-website-gets-no-enquiries', 'small-business-website-mistakes', 'cls-layout-shift-fix', 'inp-fix-slow-taps'],
  'plan/': ['website-brief-template', 'what-to-prepare-before-a-website', 'before-you-hire-a-web-designer', 'website-contract-points', 'how-long-does-a-website-take'],
  'playbook/': ['website-launch-checklist', 'pages-a-business-website-needs', 'home-page-first-line', 'write-your-own-website-text', 'contact-form-fields'],
  'texts/whatsapp-messages/': ['payment-reminder-message', 'missed-call-text-message', 'price-increase-message', 'whatsapp-away-message', 'whatsapp-greeting-message', 'birthday-messages-for-customers', 'diwali-messages-for-customers', 'abandoned-cart-messages'],
  'texts/google-business-descriptions/': ['google-business-profile-setup', 'google-business-profile-post-ideas', 'google-business-profile-photos', 'google-business-profile-category', 'google-business-profile-home-business', 'google-business-profile-suspended'],
  'texts/review-replies/': ['reply-to-bad-google-review', 'reply-to-angry-customer', 'ask-for-google-reviews', 'remove-fake-google-review', 'how-to-ask-for-testimonials'],
};

/** Guides under each sample system in src/content/projects. */
export const READ_PROJECT: Record<string, string[]> = {
  'clinic-appointment-booking-system': ['prevent-double-booking', 'appointment-reminders-no-shows', 'whatsapp-template-approval', 'dpdp-act-website-checklist'],
  'ecommerce-inventory-order-management': ['stock-sync-overselling', 'gst-invoice-online-store', 'reduce-rto-returns', 'webhooks-explained'],
  'real-estate-lead-crm': ['what-is-a-crm', 'reply-to-enquiries-fast', 'roles-and-permissions', 'rera-project-page'],
  'restaurant-qr-ordering-kitchen-display': ['restaurant-menu-not-pdf', 'qr-code-size-placement', 'upi-cod-checkout', 'webhooks-explained'],
  'school-fees-attendance-portal': ['cbse-mandatory-public-disclosure-website', 'roles-and-permissions', 'what-is-a-payment-gateway', 'excel-to-software'],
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
