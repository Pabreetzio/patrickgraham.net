import { defineCollection, z } from 'astro:content';

const personSchema = z.object({
  name: z.string(),
  dates: z.string().optional(),
  note: z.string().optional(),
  relationship: z.string().optional(),
});

const branchingRelationshipSchema = z.object({
  type: z.literal('branching').default('branching'),
  title: z.string(),
  subtitle: z.string(),
  commonAncestor: personSchema,
  subject: personSchema,
  connection: z.object({
    label: z.string().optional(),
    chain: z.array(personSchema).min(1),
  }),
});

const directRelationshipSchema = z.object({
  type: z.literal('direct'),
  title: z.string(),
  subtitle: z.string(),
  start: personSchema,
  chain: z.array(personSchema).default([]),
  end: personSchema,
});

const relationshipSchema = z.discriminatedUnion('type', [
  branchingRelationshipSchema,
  directRelationshipSchema,
]).optional();

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  caption: z.string().optional(),
  author: z.string().optional(),
  draft: z.boolean().default(false),
  unlisted: z.boolean().default(false),
  relationship: relationshipSchema,
});

export const collections = {
  posts: defineCollection({ type: 'content', schema: postSchema }),
  'family-writings': defineCollection({ type: 'content', schema: postSchema }),
  transcriptions: defineCollection({ type: 'content', schema: postSchema }),
};
