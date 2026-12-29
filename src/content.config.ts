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

const blogs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content', generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '') }),
  schema: sharedSchema.extend({
    location: z.string().optional(),
    difficulty: z.string().optional(),
    category: z.string().optional(),
    readingTime: z.number().int().positive().optional(),
    status: z.enum(['published', 'draft', 'error']).default('published'),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
  }).transform(data => ({
    ...data,
    tags: data.tags ?? (data.location ? ['expedition'] : ['article', ...(data.translationKey.includes('mochila') || data.slug.includes('backpack') || data.slug.includes('mochila') ? ['gear'] : ['journal'])]),
  })),
});
export const collections = { blogs };
