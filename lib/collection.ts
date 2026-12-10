// The blog collection, compiled by the fumadocs-mdx bundler plugin (macro API). Server-only.
import { pageSchema } from 'fumadocs-core/source/schema';
import { defineCollections } from 'fumadocs-mdx/macro';
import { z } from 'zod';

// YAML may parse 2026-12-11 as a Date or keep it as a string; normalize to YYYY-MM-DD.
const isoDate = z
  .union([z.string(), z.date()])
  .transform((value) => (typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10)));

export const blog = defineCollections({
  type: 'doc',
  dir: 'content',
  async: false,
  schema: pageSchema.extend({
    title: z.string().min(1),
    description: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    hub: z.literal('family'),
    category: z.string(),
    subcategory: z.string(),
    tags: z.array(z.string()).default([]),
    type: z.enum(['pillar', 'supporting']),
    tldr: z.string().min(1),
    author: z.string().min(1),
    published: isoDate,
    updated: isoDate,
    lastChecked: isoDate,
    sources: z.array(z.string().url()).default([]),
    ymyl: z.boolean(),
    sensitive: z.boolean(),
  }),
});
