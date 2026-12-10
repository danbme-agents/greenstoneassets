/**
 * Content collections. Markdown files in src/content/<collection>/ are validated against these schemas
 * at build time, so a missing or malformed field fails the build instead of shipping a broken page.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Pages for storage owners in a specific situation, at /situations/<file-name>/. */
const situations = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/situations' }),
  schema: z.object({
    /** Short label used in lists and buttons, e.g. "Ready to retire". */
    label: z.string(),
    /** Page H1. */
    heading: z.string(),
    /** <title>, max ~60 characters. */
    title: z.string().max(65),
    description: z.string().min(80).max(170),
    intro: z.string(),
    /** Display order in lists. */
    order: z.number(),
    /** What the owner is dealing with. */
    challenges: z.array(z.object({ title: z.string(), body: z.string() })).min(3),
    /** Honest overview of the owner's options, including ones that don't involve us. */
    options: z.array(z.object({ title: z.string(), body: z.string() })).min(2),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).min(3),
    /** Slugs of related situation pages. */
    related: z.array(z.string()).default([]),
  }),
});

/** Properties in the portfolio, shown on /portfolio/ (one file per property). */
const properties = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/properties' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      type: z.enum(['Self-storage']).default('Self-storage'),
      location: z.string(),
      /** e.g. "2023" or "December 2023". */
      acquired: z.string(),
      /** e.g. "352 units" or "100,000 sq ft". */
      size: z.string(),
      photo: image().optional(),
      photoAlt: z.string().default(''),
      /** Key figures shown as a small table (approved by Dan). */
      figures: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      /** What we improved. */
      highlights: z.array(z.string()).default([]),
      /** Display order (lower first). */
      order: z.number(),
    }),
});

export const collections = { situations, properties };
