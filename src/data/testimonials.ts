/**
 * REAL TESTIMONIALS ONLY
 * ──────────────────────
 * Add them in Pages CMS → “Testimonials” (src/data/testimonials.json), and only with the client's
 * written permission. While the list is empty, nothing is shown.
 */
import data from './testimonials.json';

export type Testimonial = { quote: string; name: string; role: string; project?: string; photo?: string };

export const TESTIMONIALS: Testimonial[] = (data.items as Testimonial[]).filter((t) => t.quote && t.name);
