import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const trajetoria = defineCollection({
  loader: glob({ pattern: '{pt,en}/trajetoria-*.md', base: './src/content' }),
  schema: z.object({
    order: z.number(),
    label: z.string(),
    title: z.string(),
    org: z.string(),
  }),
});

export const collections = { trajetoria };
