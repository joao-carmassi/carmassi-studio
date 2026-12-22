import type { Lang } from '@/i18n/routes';

// Sobre hero copy. DRAFT (blueprint "sobre-hero": H1 option 1 + lead) — review with the client.
// Needs integrator: move into ui.{pt,en,es}.json (key `aboutHero`).
// `titleBefore` + `titleEm` (violet `pop`: the one word to remember) + `titleAfter` form the H1.
// The preloader cycles `greetings` (Dennis Snellenberg reference); the page language's own `greeting` closes it.
// `located` = the three lines of the pill on the left edge.
export interface AboutHeroCopy {
  titleBefore: string;
  titleEm: string;
  titleAfter: string;
  lead: string;
  greeting: string;
  located: [string, string, string];
  portraitAlt: string;
}

export const greetings = ['Hello', 'Bonjour', 'Hola', 'Ciao', 'Olá', 'こんにちは', 'Hallå', 'Guten Tag'];
export const marqueeName = 'Carmassi Studio';

export const aboutHeroCopy: Record<Lang, AboutHeroCopy> = {
  pt: {
    titleBefore: 'Um estúdio que começa pelo ',
    titleEm: 'problema',
    titleAfter: '.',
    lead: 'A Carmassi Studio é o João Carmassi: layout e código feitos pela mesma pessoa, de São Bento do Sapucaí para clientes no Brasil e fora dele.',
    greeting: 'Olá',
    located: ['Baseado em', 'São Bento do', 'Sapucaí, Brasil'],
    portraitAlt: 'João Carmassi, fundador da Carmassi Studio',
  },
  en: {
    titleBefore: 'A studio that starts with the ',
    titleEm: 'problem',
    titleAfter: '.',
    lead: 'Carmassi Studio is João Carmassi: layout and code by the same person, from São Bento do Sapucaí to clients in Brazil and abroad.',
    greeting: 'Hello',
    located: ['Based in', 'São Bento do', 'Sapucaí, Brazil'],
    portraitAlt: 'João Carmassi, founder of Carmassi Studio',
  },
  es: {
    titleBefore: 'Un estudio que empieza por el ',
    titleEm: 'problema',
    titleAfter: '.',
    lead: 'Carmassi Studio es João Carmassi: diseño y código hechos por la misma persona, desde São Bento do Sapucaí para clientes en Brasil y en el exterior.',
    greeting: 'Hola',
    located: ['Desde', 'São Bento do', 'Sapucaí, Brasil'],
    portraitAlt: 'João Carmassi, fundador de Carmassi Studio',
  },
};
