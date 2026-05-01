import { defineCollection, z } from 'astro:content';

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  caption: z.string().optional(),
  author: z.string().optional(),
  draft: z.boolean().default(false),
});

export const collections = {
  posts: defineCollection({ type: 'content', schema: postSchema }),
  'family-writings': defineCollection({ type: 'content', schema: postSchema }),
  transcriptions: defineCollection({ type: 'content', schema: postSchema }),
};
