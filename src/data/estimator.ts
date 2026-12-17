/** Estimator inputs. Ranges are indicative (INR) and mirror the services pages. Edit freely. */
export const SCOPES = [
  { id: 'lean', label: 'Lean', note: 'The essentials, done well', mult: 0.75 },
  { id: 'standard', label: 'Standard', note: 'What most businesses choose', mult: 1 },
  { id: 'ambitious', label: 'Ambitious', note: 'More pages, more polish, more moments', mult: 1.55 },
];
export const ADDONS = [
  { id: 'copy', label: 'Copywriting for every page', min: 8000, max: 25000 },
  { id: 'lang', label: 'A second language (e.g. Hindi)', min: 10000, max: 30000 },
  { id: 'motion', label: '3D or scroll-animation moments', min: 25000, max: 80000 },
  { id: 'pay', label: 'Bookings or online payments', min: 10000, max: 35000 },
  { id: 'cms', label: 'Blog / CMS with training', min: 8000, max: 20000 },
  { id: 'ai', label: 'AI chat assistant (FAQ + WhatsApp handover)', min: 30000, max: 90000 },
  { id: 'logo', label: 'Logo & brand basics', min: 15000, max: 45000 },
  { id: 'seo', label: 'SEO content: 4 articles', min: 12000, max: 30000 },
];
export const RUSH = 0.2;
