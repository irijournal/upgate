/**
 * REAL TESTIMONIALS ONLY
 * ──────────────────────
 * Add a quote here only with the client's written permission.
 * While this list is empty, the site shows an honest "first stories loading" block instead.
 *
 * Example:
 * { quote: 'They rebuilt our site in four weeks and enquiries doubled.', name: 'Aisha K.', role: 'Founder, Example Co.', emoji: 'teapot', project: 'kesar-and-kettle' }
 */
export type Testimonial = { quote: string; name: string; role: string; emoji?: string; project?: string };

export const TESTIMONIALS: Testimonial[] = [];
