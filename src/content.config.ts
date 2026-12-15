import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const sharedSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishedAt: z.coerce.date(),
  locale: z.enum(['es', 'en']).default('es'),
  translationKey: z.string(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
});

const expeditions = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/expeditions',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: sharedSchema.extend({
    location: z.string(),
    difficulty: z.string().optional(),
  }),
});

const journal = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/journal',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: sharedSchema.extend({
    category: z.string(),
    readingTime: z.number().int().positive().optional(),
    status: z.enum(['published', 'draft', 'error']).default('published'),
  }),
});

export const collections = { expeditions, journal };
