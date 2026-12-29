// Copy shared by the svc-* sections that is not in the shared ui json (draft, to review with the client).
// badge: the bold line of the hero foot column that names the problem the service fixes ("Resolve" + problem).
import type { CollectionEntry } from 'astro:content';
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
