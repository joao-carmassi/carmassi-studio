// Copy shared by the svc-* sections that is not in the shared ui json (draft, to review with the client).
// badge: the hero pill tag, violet in HeadlineHero; it reads "Resolve · <problem>" so the violet marks the pain fixed, not a category label.
import type { CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import type { Lang } from '@/i18n/routes';
import { getCases } from '@/components/sections/cases/case-meta';

export const svcCopy = {
  pt: { breadcrumb: 'Navegação', receive: 'O que você recebe.', ghost: 'RESULTADO', segments: 'Para quem é', badge: 'Resolve', done: 'Entregue', solved: 'Cada sinal tem um jeito de resolver.' },
  en: { breadcrumb: 'Breadcrumb', receive: 'What you get.', ghost: 'RESULT', segments: 'Who it is for', badge: 'Fixes', done: 'Delivered', solved: 'Every sign has a way to fix it.' },
  es: { breadcrumb: 'Migas de pan', receive: 'Lo que recibes.', ghost: 'RESULTADO', segments: 'Para quién es', badge: 'Resuelve', done: 'Entregado', solved: 'Cada señal tiene una forma de resolverse.' },
} satisfies Record<Lang, Record<string, string>>;

/** Cases linked to the service (relatedCases translationKeys), in the order of the service file. */
export const relatedCases = async (lang: Lang, service: CollectionEntry<'services'>) => {
  const all = await getCases(lang);
  return service.data.relatedCases.flatMap((k) => all.filter((c) => c.data.translationKey === k));
};

/** Optimised cover URLs of the related cases, cycled to `n` entries (rails / rows without their own image). */
export const relatedImages = async (lang: Lang, service: CollectionEntry<'services'>, n: number, width = 1000) => {
  const cases = await relatedCases(lang, service);
  const imgs = await Promise.all(cases.map(async (c) => ({ src: (await getImage({ src: c.data.cover, width })).src, alt: c.data.coverAlt })));
  return Array.from({ length: n }, (_, i) => imgs[i % imgs.length]);
};
