import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const categories = ['行政・手続き', '医療・健康', '住まいのトラブル', '教育・シニア'] as const;

const figure = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string(),
  kind: z.enum(['comic', 'diagram']),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(categories),
    memo: z.string().optional(),
    figures: z.array(figure).default([]),
  }),
});

export const collections = { blog };
