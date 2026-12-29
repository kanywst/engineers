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
const picture = {
  author: z.string(),
  license: z.string(),
  licenseUrl: webUrl.optional(),
  page: webUrl,
};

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
        .strictObject({ src: image(), ...picture })
        .optional(),
      // The situation before the decision, and the option that was turned down.
      moment: z.string(),
      refused: z.string(),
      // Shown after the visitor has picked an option.
      why: z.string(),
      // A photo of a real thing from the story.
      object: z
        .strictObject({
          src: image(),
          ...picture,
          // The background was removed, which the credit has to say.
          cutout: z.boolean().default(false),
          // Large photos fill their half of the page. contain shows all of it instead; focus is the part to keep.
          fit: z.enum(['cover', 'contain']).default('cover'),
          focus: z.string().regex(/^\d+% \d+%$/).default('50% 50%'),
        })
        .optional(),
      objectCaption: z.string().optional(),
      // A colour from the photo. Black text is set on it, so keep it light.
      ground: z.string().regex(/^#[0-9a-f]{6}$/),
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
    moment: z.string(),
    refused: z.string(),
    why: z.string(),
    objectCaption: z.string().optional(),
    figure: z.string().optional(),
    timeline: z.array(z.string()).default([]),
    awards: z.array(z.string()).default([]),
    todo: z.array(z.string()).default([]),
  }),
});

export const collections = { people, peopleJa };
