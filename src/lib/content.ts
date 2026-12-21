import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, type Lang, type RouteKey } from '@/i18n/routes';
import { alternates, entryLang, entrySlug } from '@/i18n/utils';

type Localized = 'blog' | 'cases' | 'services';

/** Entries of one locale. */
export const getLocalized = async <C extends Localized>(collection: C, lang: Lang): Promise<CollectionEntry<C>[]> =>
  (await getCollection(collection)).filter((e) => entryLang(e.id) === lang) as CollectionEntry<C>[];

/** getStaticPaths for a `[slug].astro` of one locale: params.slug = file name, props.entry. */
export const localizedPaths = async <C extends Localized>(collection: C, lang: Lang) =>
  (await getLocalized(collection, lang)).map((entry) => ({ params: { slug: entrySlug(entry.id) }, props: { entry } }));

/** The same entry (same translationKey) in every locale, as paths of `key`. */
export const entryAlternates = async <C extends Localized>(collection: C, entry: CollectionEntry<C>, key: RouteKey): Promise<Record<Lang, string>> => {
  const all = await getCollection(collection);
  const slugs = Object.fromEntries(
    locales.map((l) => [l, entrySlug(all.find((e) => entryLang(e.id) === l && e.data.translationKey === entry.data.translationKey)?.id ?? entry.id)]),
  ) as Record<Lang, string>;
  return alternates(key, slugs);
};
