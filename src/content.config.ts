import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const techtips = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/techtips' }),
  schema: z.object({
    lang: z.enum(['it', 'en']).default('it'),
    title: z.string(),
    description: z.string(),
    category: z.string(),
    difficulty: z.enum(['Facile', 'Medio', 'Avanzato', 'Easy', 'Medium', 'Advanced']),
    timeRequired: z.string(),
    toolsNeeded: z.array(z.string()).default([]),
    partsNeeded: z.array(z.string()).default([]),
    applicableModels: z.array(z.string()).default(['Alfa 156']),
    author: z.string().default('Alfa 156 Community / Anders & Jeff'),
    publishDate: z.string().optional(),
    featuredImage: z.string(),
    stepsCount: z.number().default(1),
    tags: z.array(z.string()).default([]),
    gallery: z.array(
      z.object({
        src: z.string(),
        caption: z.string(),
      })
    ).default([]),
  }),
});

export const collections = { techtips };
