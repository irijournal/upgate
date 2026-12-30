/** One line icon (Phosphor) for every service, kind of business, free tool and sample system, by slug. */
export const ICONS: Record<string, string> = {
  // services
  'web-apps-saas': 'app-window', 'ai-assistants-automation': 'chat-circle-dots', 'ecommerce-online-stores': 'storefront', 'website-design-development': 'globe-simple',
  'ui-ux-app-design': 'cursor-click', 'branding-identity': 'palette', '3d-animated-websites': 'cube', 'care-seo-growth': 'chart-line-up',
  'website-redesign': 'globe-simple', 'landing-page-design': 'cursor-click', 'custom-crm-software': 'user-list', 'online-booking-system': 'calendar-check', 'billing-inventory-software': 'receipt',
  // free tools
  'whatsapp-link-generator': 'whatsapp-logo', 'upi-qr-code-generator': 'qr-code', 'google-review-qr-code': 'star', 'wifi-qr-code-generator': 'wifi-high',
  'visiting-card-qr-code-generator': 'identification-card', 'google-title-preview': 'magnifying-glass', audit: 'gauge', plan: 'list-checks', texts: 'chat-text',
  // sample systems
  'ai-support-assistant-knowledge-base': 'headset', 'clinic-appointment-booking-system': 'calendar-check', 'ecommerce-inventory-order-management': 'package', 'real-estate-lead-crm': 'user-list',
  'restaurant-qr-ordering-kitchen-display': 'qr-code', 'saas-dashboard-subscription-billing': 'chart-line-up', 'school-fees-attendance-portal': 'student',
  // kinds of business
  clinics: 'stethoscope', restaurants: 'fork-knife', schools: 'graduation-cap', coaching: 'student', 'real-estate': 'buildings', fashion: 't-shirt', hotels: 'bed', 'ca-law-firms': 'scales',
  'gyms-salons': 'barbell', manufacturers: 'factory', dentists: 'tooth', physiotherapists: 'person-simple-tai-chi', 'diagnostic-labs': 'flask', 'veterinary-clinics': 'paw-print',
  'interior-designers': 'armchair', architects: 'compass-tool', 'home-services': 'wrench', 'packers-movers': 'truck', photographers: 'camera', 'wedding-planners': 'heart', bakeries: 'bread',
  'travel-agents': 'airplane-tilt', preschools: 'baby', 'driving-schools': 'steering-wheel', 'music-academies': 'music-notes', jewellers: 'diamond', 'furniture-stores': 'house-line',
  'car-workshops': 'car-profile', 'recruitment-agencies': 'handshake', ngos: 'hands-praying',
};
export const iconOf = (path: string) => ICONS[path.replace(/\/$/, '').split('/').pop() || ''] ?? 'circle';
