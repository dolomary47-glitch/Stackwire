import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './lib/categories';

const storySchema = z
  .object({
    title: z.string().min(40).max(90),
    summary: z.string().min(40).max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(categories),
    tags: z.array(z.string().min(1)).min(1).max(5),
    author: z.string().min(1),
    image: z.string().min(1).optional(),
    imageAlt: z.string().min(1).optional(),
    sources: z.array(z.url()).min(1),
    whyItMatters: z.string().min(40).max(400),
    draft: z.boolean().default(false),

    // New optional fields for News index
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    excerpt: z.string().optional(),
    featured: z.boolean().default(false),
  })
  .refine((data) => !data.image || Boolean(data.imageAlt), {
    message: 'imageAlt is required when image is set',
    path: ['imageAlt'],
  });

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: storySchema,
});

const newsFr = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news-fr' }),
  schema: storySchema,
});

export const collections = { news, newsFr };
