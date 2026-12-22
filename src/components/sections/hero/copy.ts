import type { Lang } from '@/i18n/routes';

// Hero copy per locale. DRAFT (blueprint "hero": H1 option 1, badge, subtitle, proof line) — review with the client.
// `title` holds the H1 with the inline chip markers {photo} {flip} {dial}; `em` is the word set in lime.
// `flip` is the booking chip (slot -> selected -> confirmed loop); `dial` the label next to the speed dial.
export const heroCopy: Record<
  Lang,
  {
    badge: string;
    badgeText: string;
    title: string;
    em: string;
    subtitle: string;
    proof: string;
    flip: { title: string; tag: string; slots: string[]; done: string };
    dial: string;
  }
> = {
  pt: {
    badge: 'Aberto',
    badgeText: 'Agenda aberta para novos projetos',
    title: 'Sites {photo} que resolvem o {flip} problema do seu {dial} negócio.',
    em: 'problema',
    subtitle:
      'Criação de sites, SEO e apps front-end para pousadas, restaurantes, profissionais, agências e startups. Você conta o problema; a gente entrega o resultado.',
    proof: 'Pousadas, restaurantes, médicos e startups já atendidos',
    flip: { title: 'Reserva', tag: '2 noites', slots: ['Sex, 14 mar', 'Sáb, 22 mar', 'Qui, 3 abr'], done: 'Confirmada' },
    dial: '4G',
  },
  en: {
    badge: 'Open',
    badgeText: 'Booking new projects',
    title: 'Websites {photo} that solve your {flip} business {dial} problem.',
    em: 'problem',
    subtitle:
      'Websites, SEO and front-end apps for guesthouses, restaurants, professionals, agencies and startups. You tell us the problem; we deliver the result.',
    proof: 'Guesthouses, restaurants, doctors and startups already served',
    flip: { title: 'Booking', tag: '2 nights', slots: ['Fri, Mar 14', 'Sat, Mar 22', 'Thu, Apr 3'], done: 'Confirmed' },
    dial: '4G',
  },
  es: {
    badge: 'Abierto',
    badgeText: 'Agenda abierta para nuevos proyectos',
    title: 'Sitios {photo} que resuelven el {flip} problema de tu {dial} negocio.',
    em: 'problema',
    subtitle:
      'Creación de sitios, SEO y apps front-end para posadas, restaurantes, profesionales, agencias y startups. Tú cuentas el problema; nosotros entregamos el resultado.',
    proof: 'Posadas, restaurantes, médicos y startups ya atendidos',
    flip: { title: 'Reserva', tag: '2 noches', slots: ['Vie, 14 mar', 'Sáb, 22 mar', 'Jue, 3 abr'], done: 'Confirmada' },
    dial: '4G',
  },
};
