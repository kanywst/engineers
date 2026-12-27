import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = './src/content/people';

const webUrl = z.url({ protocol: /^https?$/ });

const source = z.union(
  [
    webUrl.transform((url) => ({ title: url, url, kind: undefined })),
    z.strictObject({
      title: z.string(),
      url: webUrl,
      // primary: the paper or document itself. own-words: the person looking back.
      kind: z.enum(['primary', 'own-words', 'secondary']),
    }),
  ],
  { error: 'A source is a web address, or a title, a url and a kind (primary, own-words or secondary).' },
);

// English text plus everything that is the same in both languages.
const people = defineCollection({
  loader: glob({ base, pattern: ['*.md', '!*.ja.md'], generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      nameJa: z.string(),
      born: z.number().int().optional(),
      died: z.number().int().optional(),
      field: z.string(),
      decision: z.string(),
      gaveUp: z.string(),
      // Says what the drawing in <id>.svg shows.
      figure: z.string().optional(),
      tags: z.array(z.string()).min(1),
      photo: z
        .strictObject({
          src: image(),
          author: z.string(),
          license: z.string(),
          licenseUrl: webUrl.optional(),
          page: webUrl,
        })
        .optional(),
      sources: z.array(source).min(1),
      timeline: z.array(z.strictObject({ year: z.number().int(), text: z.string() })).default([]),
      awards: z.array(z.strictObject({ year: z.number().int(), name: z.string() })).default([]),
      todo: z.array(z.string()).default([]),
    }),
});

// Japanese text only. Lists follow the order of the English file.
const peopleJa = defineCollection({
  loader: glob({
    base,
    pattern: '*.ja.md',
    generateId: ({ entry }) => entry.replace(/\.ja\.md$/, ''),
  }),
  schema: z.strictObject({
    decision: z.string(),
    gaveUp: z.string(),
    figure: z.string().optional(),
    timeline: z.array(z.string()).default([]),
    awards: z.array(z.string()).default([]),
    todo: z.array(z.string()).default([]),
  }),
});

export const collections = { people, peopleJa };
