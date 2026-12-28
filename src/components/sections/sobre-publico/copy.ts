import type { Lang } from '@/i18n/routes';

// Sobre "publico" copy. DRAFT (adapted from Refokus About "For ambitious tech startups at moments of change.")
// — review with the client. Who it is for + the moment of change (lançar, crescer, sair do site grátis, aparecer no Google).
// Needs integrator: move into ui.{pt,en,es}.json (key `aboutAudience`).
export interface AboutAudienceCopy {
  /** [before, key phrase (violet `pop`), after]. */
  title: [string, string, string];
  paras: [string, string];
  alts: [string, string];
}

export const aboutAudienceCopy: Record<Lang, AboutAudienceCopy> = {
  pt: {
    title: ['Para pousadas, restaurantes e startups em ', 'momento de virada', '.'],
    paras: [
      'A gente existe para o momento em que o seu negócio cresceu e o site não acompanhou. A pousada lota pelo boca a boca, o consultório do profissional liberal ganhou fila, a agência precisa entregar mais do que dá conta, a startup vai lançar. Por dentro já mudou; por fora, o site ainda conta a história antiga.',
      'A gente junta design, conteúdo, desenvolvimento e SEO para tirar você do site grátis, colocar o lançamento no ar e fazer o seu negócio aparecer no Google. Não é uma versão mais bonita do que você já tinha: é um site que parece o negócio que você está construindo agora.',
    ],
    alts: ['Site da pousada Refúgio da Pedra, feito pela Carmassi Studio', 'Site modelo da pizzaria Forno Boêmio, feito pela Carmassi Studio'],
  },
  en: {
    title: ['For guesthouses, restaurants and startups at a ', 'turning point', '.'],
    paras: [
      'We exist for the moment your business has grown and your website has not kept up. The guesthouse fills up by word of mouth, the independent professional has a waiting list, the agency has more work than it can deliver, the startup is about to launch. Inside, things have already changed; outside, the website still tells the old story.',
      'We bring design, content, development and SEO together to move you off the free website builder, get your launch live and get your business found on Google. Not a prettier version of what you had, but a website that looks like the business you are building now.',
    ],
    alts: ['Refúgio da Pedra guesthouse website, built by Carmassi Studio', 'Forno Boêmio pizzeria demo website, built by Carmassi Studio'],
  },
  es: {
    title: ['Para posadas, restaurantes y startups en un ', 'momento de cambio', '.'],
    paras: [
      'Existimos para el momento en que tu negocio creció y el sitio web no lo acompañó. La posada se llena por el boca a boca, el consultorio del profesional independiente tiene lista de espera, la agencia necesita entregar más de lo que puede, la startup está por lanzar. Por dentro ya cambió; por fuera, el sitio todavía cuenta la historia vieja.',
      'Unimos diseño, contenido, desarrollo y SEO para sacarte del sitio gratuito, poner el lanzamiento en línea y hacer que tu negocio aparezca en Google. No es una versión más bonita de lo que ya tenías: es un sitio que se parece al negocio que estás construyendo ahora.',
    ],
    alts: ['Sitio de la posada Refúgio da Pedra, hecho por Carmassi Studio', 'Sitio modelo de la pizzería Forno Boêmio, hecho por Carmassi Studio'],
  },
};
