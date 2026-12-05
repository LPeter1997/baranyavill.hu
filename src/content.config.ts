import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    badge: z.string().optional(),
    short: z.string(),
    icon: z.string(),
    order: z.number(),
  }),
});

export const collections = { services };
