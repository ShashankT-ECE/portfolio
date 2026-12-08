import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectTags } from './data/site';

// Each entry is a folder: src/content/<collection>/<slug>/index.md
// Photos live in the same folder and are referenced as ./name.jpg.
// The folder name is the entry id (and the URL slug for projects).
const folderLoader = (name: string) =>
  glob({
    base: `./src/content/${name}`,
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.split('/')[0],
  });

const link = z.object({ label: z.string(), url: z.string() });

const projects = defineCollection({
  loader: folderLoader('projects'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Shorter name for the home page list. */
      shortTitle: z.string().optional(),
      /** One line under the title on /projects/. */
      tagline: z.string(),
      /** One sentence under the title on the project page. */
      summary: z.string(),
      /** A year, or a word such as "soon". */
      year: z.union([z.number(), z.string()]),
      tags: z.array(z.enum(projectTags)).default([]),
      /** Lower numbers come first. */
      order: z.number().default(100),
      /** Show in "Selected projects" on the home page. */
      featured: z.boolean().default(false),
      /** true lists the project as "soon" with no page of its own. */
      soon: z.boolean().default(false),

      hero: image().optional(),
      heroAlt: z.string().default(''),
      /** Words inside the placeholder box until a photo is added. */
      heroLabel: z.string().default('hero photo'),

      /** Key numbers. value: null shows a dash. */
      numbers: z.array(z.object({ label: z.string(), value: z.string().nullable().default(null) })).default([]),
      problem: z.array(z.string()).default([]),
      howItWorks: z.array(z.string()).default([]),

      architecture: image().optional(),
      architectureAlt: z.string().default(''),
      architectureLabel: z.string().default('block diagram'),

      resultsImage: image().optional(),
      resultsAlt: z.string().default(''),
      resultsLabel: z.string().default('chart or waveform'),
      resultsText: z.string().default(''),

      gallery: z
        .array(z.object({ image: image().optional(), alt: z.string().default(''), label: z.string().default('photo') }))
        .default([]),
      stack: z.array(z.string()).default([]),
      /** Links with an empty url are not shown. */
      links: z.array(link).default([]),
    }),
});

const work = defineCollection({
  loader: folderLoader('work'),
  schema: ({ image }) =>
    z.object({
      company: z.string(),
      /** Shorter name for the home page list. */
      shortName: z.string().optional(),
      /** Parts joined with a middle dot under the company name. */
      line: z.array(z.string()).default([]),
      /** Shown as written, e.g. "Jun to Sep 2026". */
      period: z.string(),
      /** "YYYY-MM", or "YYYY" when the month is not known. Used only to sort, newest first. */
      start: z.string().regex(/^\d{4}(-\d{2})?$/),
      logo: image().optional(),
      photo: image().optional(),
      photoAlt: z.string().default(''),
      photoLabel: z.string().default('team or desk photo'),
      /** "What I did" bullets. */
      points: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      /** true keeps the role to one high-level line and shows no detail. */
      nda: z.boolean().default(false),
    }),
});

const achievements = defineCollection({
  loader: folderLoader('achievements'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short parts joined with a middle dot under the title. */
      line: z.array(z.string()).default([]),
      /** Result or position. null shows "result" with a dash. Leave out when it does not apply. */
      result: z.string().nullable().optional(),
      order: z.number().default(100),
      photo: image().optional(),
      photoAlt: z.string().default(''),
      photoLabel: z.string().default('photo'),
      /** Optional sentence or two under the line: what I built and what came of it. */
      note: z.string().default(''),
      /** Optional link shown after the line, e.g. to a project page. */
      link: z.object({ label: z.string(), href: z.string() }).optional(),
    }),
});

const volunteering = defineCollection({
  loader: folderLoader('volunteering'),
  schema: ({ image }) =>
    z.object({
      org: z.string(),
      role: z.string(),
      years: z.string(),
      order: z.number().default(100),
      photo: image().optional(),
      photoAlt: z.string().default(''),
      photoLabel: z.string().default('photo'),
      /** What I did. One item shows as a sentence, several as bullets. */
      points: z.array(z.string()).default([]),
    }),
});

const places = defineCollection({
  loader: folderLoader('places'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      year: z.number(),
      order: z.number().default(100),
      /** One photo. Use `photos` instead for a trip with several. */
      photo: image().optional(),
      photoAlt: z.string().default(''),
      /** Several photos from the same trip, shown top to bottom in this order. */
      photos: z.array(z.object({ image: image(), alt: z.string().default('') })).default([]),
    }),
});

export const collections = { projects, work, achievements, volunteering, places };
