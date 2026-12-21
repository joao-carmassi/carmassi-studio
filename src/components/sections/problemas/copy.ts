import type { Lang } from '@/i18n/routes';

// DRAFT (blueprint H2 option 1 + intro). Section-local until the integrator moves it to ui.{lang}.json
// (suggested key `problemsSection`): the i18n files are read-only for section agents.
export const copy: Record<Lang, { title: string; intro: string; link: string; ghost: string }> = {
  pt: {
    title: 'Seu site está resolvendo ou atrapalhando?',
    intro: 'Escolha o problema. Mostramos como resolvemos e em que serviço ele entra.',
    link: 'Ver como resolvemos',
    ghost: 'PROBLEMA',
  },
  en: {
    title: 'Is your website helping or getting in the way?',
    intro: 'Pick the problem. We show how we solve it and which service it belongs to.',
    link: 'See how we solve it',
    ghost: 'PROBLEM',
  },
  es: {
    title: '¿Tu sitio está ayudando o estorbando?',
    intro: 'Elige el problema. Te mostramos cómo lo resolvemos y en qué servicio entra.',
    link: 'Ver cómo lo resolvemos',
    ghost: 'PROBLEMA',
  },
};
