import { defineCollection, z } from 'astro:content';

const personSchema = z.object({
  name: z.string(),
  dates: z.string().optional(),
  note: z.string().optional(),
  relationship: z.string().optional(),
});

const relationshipSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  commonAncestor: personSchema,
  subject: personSchema,
  connection: z.object({
    label: z.string().optional(),
    chain: z.array(personSchema).min(1),
  }),
}).optional();

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  caption: z.string().optional(),
  author: z.string().optional(),
  draft: z.boolean().default(false),
  relationship: relationshipSchema,
});

export const collections = {
  posts: defineCollection({ type: 'content', schema: postSchema }),
  'family-writings': defineCollection({ type: 'content', schema: postSchema }),
  transcriptions: defineCollection({ type: 'content', schema: postSchema }),
};
