import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const sharedSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishedAt: z.coerce.date(),
  locale: z.enum(['es', 'en']).default('es'),
});

const expeditions = defineCollection({
  type: 'content',
  schema: sharedSchema.extend({
    location: z.string(),
    difficulty: z.string().optional(),
  }),
});

const journal = defineCollection({
  type: 'content',
  schema: sharedSchema.extend({
    category: z.string(),
    readingTime: z.number().int().positive().optional(),
  }),
});

export const collections = { expeditions, journal };
