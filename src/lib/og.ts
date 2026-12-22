import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The picture shown when a page is shared (WhatsApp, LinkedIn, Google Discover): public/og/<key>.jpg, 1200×630.
 * A page without its own picture, such as a post just written in Pages CMS, uses the site's default one.
 */
export const og = (key: string) => (existsSync(join(process.cwd(), 'public', 'og', `${key}.jpg`)) ? `og/${key}.jpg` : 'og/default.png');
