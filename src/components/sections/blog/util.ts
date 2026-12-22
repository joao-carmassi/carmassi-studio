import type { CollectionEntry } from 'astro:content';
import { htmlLang, type Lang } from '@/i18n/routes';
import { entrySlug, path, useTranslations } from '@/i18n/utils';

const covers = import.meta.glob<string>('/src/assets/blog/*.svg', { query: '?raw', import: 'default', eager: true });

/** Inline SVG markup of a post cover (drawn with currentColor + var(--primary), so it follows the theme). */
export const coverSvg = (file: string): string => covers[`/src/assets/blog/${file}`] ?? '';

export const readingMinutes = (body = ''): number => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

export const formatDate = (date: Date, lang: Lang): string =>
  new Intl.DateTimeFormat(htmlLang[lang], { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);

export const postHref = (entry: CollectionEntry<'blog'>, lang: Lang): string => path('post', lang, entrySlug(entry.id));

/** "Criação de sites · 21 de dez. de 2026 · 5 min de leitura" as an array. */
export const postMeta = (entry: CollectionEntry<'blog'>, lang: Lang): string[] => {
  const t = useTranslations(lang);
  return [
    t.blogCategories[entry.data.category],
    formatDate(entry.data.date, lang),
    t.common.readingTime.replace('{n}', String(readingMinutes(entry.body))),
  ];
};

/** Grid of PostCards: hairline dividers between columns (md+) and rows, 1 column + horizontal dividers below md. */
export const postGridClass =
  'grid md:-mx-6 md:grid-cols-3 [&>*]:border-border [&>*]:py-8 max-md:[&>*+*]:border-t md:[&>*]:px-6 md:[&>*:not(:nth-child(3n+1))]:border-l md:[&>*:nth-child(n+4)]:border-t';

/** Data for a PostTiles tile (home blog, svc-posts). */
export const postTile = (entry: CollectionEntry<'blog'>, lang: Lang) => ({
  href: postHref(entry, lang),
  title: entry.data.title,
  label: useTranslations(lang).blogCategories[entry.data.category],
  author: 'João Carmassi',
  date: formatDate(entry.data.date, lang),
  dateIso: entry.data.date.toISOString().slice(0, 10),
  cover: coverSvg(entry.data.cover),
});
