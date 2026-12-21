import type { Lang } from '@/i18n/routes';

// Sobre hero copy. DRAFT (blueprint "sobre-hero": H1 option 1 + lead) — review with the client.
// Needs integrator: move into ui.{pt,en,es}.json (key `aboutHero`).
// `titleBefore` + `titleEm` (lime) + `titleAfter` form the H1.
export const aboutHeroCopy: Record<Lang, { titleBefore: string; titleEm: string; titleAfter: string; lead: string }> = {
  pt: {
    titleBefore: 'Um estúdio que começa pelo ',
    titleEm: 'problema',
    titleAfter: '.',
    lead: 'A Carmassi Studio é o João Carmassi: layout e código feitos pela mesma pessoa, de São Bento do Sapucaí para clientes no Brasil e fora dele.',
  },
  en: {
    titleBefore: 'A studio that starts with the ',
    titleEm: 'problem',
    titleAfter: '.',
    lead: 'Carmassi Studio is João Carmassi: layout and code by the same person, from São Bento do Sapucaí to clients in Brazil and abroad.',
  },
  es: {
    titleBefore: 'Un estudio que empieza por el ',
    titleEm: 'problema',
    titleAfter: '.',
    lead: 'Carmassi Studio es João Carmassi: diseño y código hechos por la misma persona, desde São Bento do Sapucaí para clientes en Brasil y en el exterior.',
  },
};
