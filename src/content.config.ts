import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    // Shown after the dotted line on the project's dish. Coerced because YAML reads 2026 as a number.
    year: z.coerce.string().optional(),
    // Replaces the picture box on the project's own page.
    diagram: image().optional(),
    diagramAlt: z.string().optional(),
    // Fills the project's picture box on Home and All Mains.
    photo: image().optional(),
    photoAlt: z.string().optional(),
  }),
});

// Daily Specials: blog posts, or links to a project. Files starting with _ (such as _template.md) are skipped.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/[^_]*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    // File name in src/content/projects, without .md. The card then opens that project, and no post page is made.
    project: reference('projects').optional(),
    photo: image().optional(),
    photoAlt: z.string().optional(),
  }),
});

// One file, src/content/socials.md, listing the social links in display order.
const socials = defineCollection({
  loader: glob({ base: './src/content', pattern: 'socials.md' }),
  schema: z.object({
    links: z.array(
      z.object({
        name: z.string(),
        handle: z.string(),
        url: z.url(),
        icon: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { projects, posts, socials };
