import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    subject: z.string(),
    semester: z.number().int().min(1).max(8),
    year: z.number().int().min(1).max(4),
    unitNumber: z.number(),
    description: z.string().optional(),
    topics: z.array(z.string()).default([]),
    status: z.enum(['published', 'draft']).default('published'),
    updatedAt: z.string().optional(),
  }),
});

export const collections = { notes };
