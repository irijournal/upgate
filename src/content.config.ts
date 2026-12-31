import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    /** Shorter title for Google (about 60 characters). Falls back to `title`. */
    seoTitle: z.string().optional(),
    description: z.string(),
    /** 'hi-Latn' for posts written in Hinglish. */
    lang: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Which room of the journal it belongs to (src/data/topics.json). */
    topic: z.enum(['trending', 'planning', 'speed', 'seo', 'local', 'online-store', 'software', 'ai-whatsapp', 'design', 'enquiries', 'security', 'by-business']).default('planning'),
    /** Shown at the top of the journal under “Start here”. */
    featured: z.boolean().default(false),
    service: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Two or three words, for the cards on the home page. */
    short: z.string(),
    order: z.number().default(99),
    sector: z.string(),
    demo: z.enum(['bookings', 'orders', 'kanban', 'kds', 'school', 'metrics', 'chat']),
    timeline: z.string(),
    summary: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    problem: z.string(),
    outcomes: z.array(z.string()).default([]),
    features: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    stack: z.array(z.string()).default([]),
    architecture: z.array(z.object({ layer: z.string(), items: z.array(z.string()) })).default([]),
    data: z.array(z.object({ table: z.string(), fields: z.string() })).default([]),
    api: z.array(z.object({ method: z.string(), path: z.string(), text: z.string() })).default([]),
    security: z.array(z.string()).default([]),
    plan: z.array(z.object({ when: z.string(), what: z.string() })).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal, projects };
