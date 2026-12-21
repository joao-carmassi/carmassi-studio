import type { CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n/routes';
import { entrySlug, path, useTranslations } from '@/i18n/utils';
import { getLocalized } from '@/lib/content';

type Case = CollectionEntry<'cases'>;

/** Section copy that is not in the shared ui json (drafts, blueprint "cases"). */
export const casesCopy = {
  pt: { title: 'Problemas reais, sites no ar', label: 'Cases', prev: 'Case anterior', next: 'Próximo case', of: 'de' },
  en: { title: 'Real problems, sites live', label: 'Cases', prev: 'Previous case', next: 'Next case', of: 'of' },
  es: { title: 'Problemas reales, sitios en línea', label: 'Casos', prev: 'Caso anterior', next: 'Siguiente caso', of: 'de' },
} satisfies Record<Lang, Record<string, string>>;

/** Slide wrapper of every CasesCarousel (home, svc-cases, case-telas): 3 whole slides + 2 cut at the edges, like the Morphin demo. */
export const slideClass = 'min-w-0 shrink-0 grow-0 basis-[72vw] px-[3vw] md:basis-[28vw] md:px-[1.5vw]';

/** Cases of one locale in `order`; `home` drops the index-only ones (home carousel). */
export const getCases = async (lang: Lang, { home = false } = {}): Promise<Case[]> =>
  (await getLocalized('cases', lang)).filter((c) => !(home && c.data.indexOnly)).sort((a, b) => a.data.order - b.data.order);

export const caseHref = (entry: Case, lang: Lang): string => path('case', lang, entrySlug(entry.id));

/** "Desenvolvimento web · SEO" */
export const caseServices = (entry: Case, lang: Lang): string =>
  entry.data.services.map((s) => useTranslations(lang).services[s].name).join(' · ');

/** The one line under the client name: the confirmed result, else what was built (no unconfirmed numbers). */
export const caseLine = (entry: Case): string => (entry.data.resultConfirmed ? entry.data.result : entry.data.summary);

export const isModel = (entry: Case): boolean => entry.data.kind === 'projeto-modelo';
