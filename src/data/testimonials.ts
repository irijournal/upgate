/**
 * REAL TESTIMONIALS ONLY
 * ──────────────────────
 * Add them in Pages CMS → “Testimonials” (src/data/testimonials.json), and only with the client's
 * written permission. While the list is empty, the site shows an honest “first stories loading” block.
 */
import data from './testimonials.json';

export type Testimonial = { quote: string; name: string; role: string; emoji?: string; project?: string; photo?: string };

export const TESTIMONIALS: Testimonial[] = (data.items as Testimonial[]).filter((t) => t.quote && t.name);
