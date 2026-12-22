import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per project: content/projets/<name>/projet.md, photos beside it.
const projets = defineCollection({
  loader: glob({
    pattern: '*/projet.md',
    base: './content/projets',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    lieu: z.string().optional(),
    resume: z.string(),
    // File name of the cover photo. Without it, the first photo is used.
    couverture: z.string().optional(),
    // Featured projects are shown large on the home page.
    vedette: z.boolean().default(false),
    credits: z.array(z.object({ role: z.string(), nom: z.string() })).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './content' }),
  schema: z.object({
    titre: z.string(),
    // site.md
    nom: z.string().optional(),
    accroche: z.string().optional(),
    // contact.md
    email: z.string().optional(),
    liens: z.array(z.object({ nom: z.string(), url: z.url() })).default([]),
    // materiel.md
    groupes: z
      .array(
        z.object({
          nom: z.string(),
          objets: z.array(z.object({ nom: z.string(), note: z.string().optional() })),
        }),
      )
      .default([]),
  }),
});

export const collections = { projets, pages };
