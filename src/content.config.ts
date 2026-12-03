import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 舊站搬來的文章：slug＝舊網址（中文原樣），網址完全不變。
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog', generateId: ({ data }) => String(data.slug) }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    categories: z.array(z.string()).default([]),
    image: z.string().optional(),
    service: z.string().optional(), // 對應服務頁 slug，文末會帶到那一頁
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
