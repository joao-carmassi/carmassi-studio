import type { Lang } from '@/i18n/routes';

// Hero copy per locale. DRAFT (blueprint "hero": H1 option 1, badge, subtitle, proof line) — review with the client.
// `titleBefore` + `titleEm` (lime) + `titleAfter` form the H1.
export const heroCopy: Record<
  Lang,
  { badge: string; titleBefore: string; titleEm: string; titleAfter: string; subtitle: string; proof: string }
> = {
  pt: {
    badge: 'Aberto',
    titleBefore: 'Sites que resolvem o ',
    titleEm: 'problema',
    titleAfter: ' do seu negócio.',
    subtitle:
      'Criação de sites, SEO e apps front-end para pousadas, restaurantes, profissionais, agências e startups. Você conta o problema; a gente entrega o resultado.',
    proof: 'Pousadas, restaurantes, médicos e startups já atendidos',
  },
  en: {
    badge: 'Open',
    titleBefore: 'Websites that solve your business ',
    titleEm: 'problem',
    titleAfter: '.',
    subtitle:
      'Websites, SEO and front-end apps for guesthouses, restaurants, professionals, agencies and startups. You tell us the problem; we deliver the result.',
    proof: 'Guesthouses, restaurants, doctors and startups already served',
  },
  es: {
    badge: 'Abierto',
    titleBefore: 'Sitios que resuelven el ',
    titleEm: 'problema',
    titleAfter: ' de tu negocio.',
    subtitle:
      'Creación de sitios, SEO y apps front-end para posadas, restaurantes, profesionales, agencias y startups. Tú cuentas el problema; nosotros entregamos el resultado.',
    proof: 'Posadas, restaurantes, médicos y startups ya atendidos',
  },
};
