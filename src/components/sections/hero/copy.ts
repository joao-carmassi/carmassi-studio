import type { Lang } from '@/i18n/routes';

// Home hero copy per locale. DRAFT (blueprint "hero" H1 option 1, subtitle; foot columns new for the monopo layout) —
// review with the client. `lines` are the 3 stepped lines of the H1; `title` is the same sentence for the aria-label.
// `cols` are the foot row's three columns (bold line + muted line); `next` labels the down arrow.
export const heroCopy: Record<Lang, { title: string; lines: string[]; subtitle: string; cols: { title: string; text: string }[]; next: string }> = {
  pt: {
    title: 'Sites que resolvem o problema do seu negócio.',
    lines: ['Sites que resolvem', 'o problema', 'do seu negócio.'],
    subtitle: 'Criação de sites, SEO e apps front-end para pousadas, restaurantes, profissionais, agências e startups. Você conta o problema; a gente entrega o resultado.',
    cols: [
      { title: 'Feito na Serra da Mantiqueira', text: 'para o Brasil e o exterior' },
      { title: 'Design e código', text: 'pela mesma pessoa' },
      { title: 'Sites, SEO e apps', text: 'em português, inglês e espanhol' },
    ],
    next: 'Ir para os problemas que resolvemos',
  },
  en: {
    title: 'Websites that solve your business problem.',
    lines: ['Websites that solve', 'your business', 'problem.'],
    subtitle: 'Websites, SEO and front-end apps for guesthouses, restaurants, professionals, agencies and startups. You tell us the problem; we deliver the result.',
    cols: [
      { title: 'Made in the Mantiqueira mountains', text: 'for Brazil and abroad' },
      { title: 'Design and code', text: 'by the same person' },
      { title: 'Websites, SEO and apps', text: 'in Portuguese, English and Spanish' },
    ],
    next: 'Go to the problems we solve',
  },
  es: {
    title: 'Sitios que resuelven el problema de tu negocio.',
    lines: ['Sitios que resuelven', 'el problema', 'de tu negocio.'],
    subtitle: 'Creación de sitios, SEO y apps front-end para posadas, restaurantes, profesionales, agencias y startups. Tú cuentas el problema; nosotros entregamos el resultado.',
    cols: [
      { title: 'Hecho en la Serra da Mantiqueira', text: 'para Brasil y el exterior' },
      { title: 'Diseño y código', text: 'por la misma persona' },
      { title: 'Sitios, SEO y apps', text: 'en portugués, inglés y español' },
    ],
    next: 'Ir a los problemas que resolvemos',
  },
};
