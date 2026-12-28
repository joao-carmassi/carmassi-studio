import type { Lang } from '@/i18n/routes';

// Draft copy (written by us, to review with the client).
export const escolhaCopy = {
  pt: {
    eyebrow: 'Comparação',
    title: 'Estúdio, freelancer ou agência: o que muda para você',
    intro: 'Quem faz o trabalho muda o prazo, o preço e o que fica no seu nome. Veja onde cada opção acerta e onde costuma falhar.',
    caption: 'Comparação entre o Carmassi Studio e outras formas de contratar',
    option: 'Opção',
    yes: 'sim',
    no: 'não',
    partial: 'em parte',
  },
  en: {
    eyebrow: 'Comparison',
    title: 'Studio, freelancer or agency: what changes for you',
    intro: 'Who does the work changes the timeline, the price and what stays in your name. See where each option gets it right and where it tends to fall short.',
    caption: 'Comparison between Carmassi Studio and other ways to hire',
    option: 'Option',
    yes: 'yes',
    no: 'no',
    partial: 'partly',
  },
  es: {
    eyebrow: 'Comparación',
    title: 'Estudio, freelancer o agencia: qué cambia para ti',
    intro: 'Quién hace el trabajo cambia el plazo, el precio y lo que queda a tu nombre. Mira en qué acierta cada opción y dónde suele fallar.',
    caption: 'Comparación entre Carmassi Studio y otras formas de contratar',
    option: 'Opción',
    yes: 'sí',
    no: 'no',
    partial: 'en parte',
  },
} satisfies Record<Lang, Record<string, string>>;
