import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** First part of the address → first part of the picture's name. */
const KIND: Record<string, string> = { for: 'for', tools: 'tool', journal: 'journal', services: 'service', projects: 'project', work: 'work' };

/**
 * The picture shown when a page is shared (WhatsApp, LinkedIn, Google Discover): public/og/<name>.jpg, 1200×630.
 * The name comes from the address: / → home, /for/clinics/ → for-clinics, /tools/ → tools.
 * A page without its own picture, such as a post just written in Pages CMS, uses the home page's.
 */
export const ogFor = (path: string) => {
  const [a = '', b, c] = path.split('/').filter(Boolean);
  const key = c ? `${KIND[a] || a}-${b}-${c}` : b ? `${KIND[a] || a}-${b}` : a || 'home';
  return existsSync(join(process.cwd(), 'public', 'og', `${key}.jpg`)) ? `og/${key}.jpg` : 'og/home.jpg';
};
