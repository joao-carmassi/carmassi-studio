import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection has one folder (or file) per locale: <collection>/{pt,en,es}/...
// Entry ids start with the locale: "pt/refugio-da-pedra". Use entrySlug()/entryLang() from @/i18n/utils.
// `draft: true` = text written by us, to review with the client (blueprint legend). It does NOT hide the entry.

const service = z.enum(['web', 'seo', 'apps']);
const faqItem = z.object({ q: z.string(), a: z.string() });

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** File name in src/assets/blog/ (drawn SVG, same for the 3 locales). */
    cover: z.string(),
    coverAlt: z.string(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['criacao-de-sites', 'seo', 'landing-pages']),
    translationKey: z.string(),
    /** Linked service (its page is the post's CTA). */
    service,
    /** Main keyword (SEO phase). */
    keyword: z.string().optional(),
    faq: z.array(faqItem).optional(),
    draft: z.boolean().default(true),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      client: z.string(),
      segment: z.string(),
      services: z.array(service),
      kind: z.enum(['cliente', 'projeto-modelo', 'proprio']),
      url: z.string().url(),
      cover: image(),
      coverAlt: z.string(),
      /** Extra screens, captured from the live site (case-telas). Empty until captured. */
      screens: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
      /** One line of what was built (cards, carousel). */
      summary: z.string(),
      problem: z.string(),
      solution: z.string(),
      result: z.string(),
      /** false: show common.resultPending and hide numbers. */
      resultConfirmed: z.boolean().default(false),
      tags: z.array(z.string()).default([]),
      year: z.number().optional(),
      order: z.number(),
      /** Shown only in the /cases index (not in the home carousel). */
      indexOnly: z.boolean().default(false),
      translationKey: z.string(),
      draft: z.boolean().default(true),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    translationKey: service,
    order: z.number(),
    name: z.string(),
    h1: z.string(),
    h1Alt: z.string().optional(),
    lead: z.string(),
    /** Home "servicos" row: problem it solves, result, chips. */
    problem: z.string(),
    outcome: z.string(),
    chips: z.array(z.string()),
    segments: z.array(z.string()),
    /** Keyword H2s ([0] = svc-entenda "O que você recebe" intro line; [0] before the colon = page title). */
    keywordH2: z.array(z.string()),
    symptomsTitle: z.string(),
    symptoms: z.array(z.object({ quote: z.string(), solution: z.string().optional() })),
    deliverables: z.array(z.object({ title: z.string(), text: z.string() })),
    processTitle: z.string(),
    steps: z.array(z.object({ name: z.string(), time: z.string(), text: z.string() })),
    casesTitle: z.string(),
    faqTitle: z.string(),
    faq: z.array(faqItem),
    /** cases translationKeys */
    relatedCases: z.array(z.string()),
    /** blog translationKeys */
    relatedPosts: z.array(z.string()),
    /** svc-escolha comparison table: options[0] = the studio; each option has one cell per criterion. */
    comparacao: z
      .object({
        criteria: z.array(z.string()).min(4).max(6),
        options: z
          .array(
            z.object({
              name: z.string(),
              text: z.string(),
              cells: z.array(z.object({ v: z.enum(['yes', 'no', 'partial']), note: z.string().optional() })),
            }),
          )
          .min(2),
      })
      .refine((c) => c.options.every((o) => o.cells.length === c.criteria.length), 'one cell per criterion')
      .optional(),
    draft: z.boolean().default(true),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/faq' }),
  schema: z.object({
    todo: z.string().optional(),
    groups: z.array(z.object({ category: z.string(), items: z.array(faqItem) })),
  }),
});

export const collections = { blog, cases, services, faq };
