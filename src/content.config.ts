/**
 * Content schemas. Each folder in src/content/ is a collection; each file in it
 * is one entry, validated against the schema below at build time.
 * `order` sorts entries (lower first); `draft: true` hides an entry everywhere.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { EXPERIENCE_TYPES } from './site.config';

const entries = (folder: string) =>
  glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${folder}` });

const experience = defineCollection({
  loader: entries('experience'),
  schema: z.object({
    role: z.string(),
    org: z.string().optional(),
    orgUrl: z.string().url().optional(),
    location: z.string().optional(),
    period: z.coerce.string(), // free text, e.g. "2024 — Present"
    type: z.enum(EXPERIENCE_TYPES),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

// A project with a markdown body gets its own case-study page at /work/<slug>.
const projects = defineCollection({
  loader: entries('projects'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.coerce.string(),
    context: z.string().optional(), // e.g. "Markaz", "Personal"
    role: z.string().optional(),
    stack: z.array(z.string()).default([]),
    // Headline results: plain text, or a big figure with a label.
    outcomes: z
      .array(z.union([z.string(), z.object({ value: z.string(), label: z.string() })]))
      .default([]),
    links: z
      .object({ live: z.string().url().optional(), repo: z.string().url().optional() })
      .default({}),
    featured: z.boolean().default(true), // shown on the home page
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

const education = defineCollection({
  loader: entries('education'),
  schema: z.object({
    institution: z.string(),
    degree: z.string(),
    period: z.coerce.string(),
    location: z.string().optional(),
    notes: z.array(z.string()).default([]),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: entries('research'),
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    status: z.string().optional(), // e.g. "Accepted"
    year: z.coerce.string(),
    authors: z.array(z.string()),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { experience, projects, education, research };
