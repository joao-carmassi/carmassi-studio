import type { Lang } from '@/i18n/routes';

// DRAFT (blueprint H2 option 1). Section-local until the integrator moves it to ui.{lang}.json
// (suggested key `problemsSection`): the i18n files are read-only for section agents.
// `title` + `titleEm` (lime) = the problem sentence (H2); `solved` = the sentence of the resolved state.
// `before` = the symptom shown on the scattered chips (illustrative, not a client figure), keyed by problem id.
export const copy: Record<
  Lang,
  { title: string; titleEm: string; solved: string; ghosts: string[]; before: Record<string, string> }
> = {
  pt: {
    title: 'Seu site está resolvendo',
    titleEm: ' ou atrapalhando?',
    solved: 'Cada problema tem uma entrega que resolve.',
    ghosts: ['Visitas', 'Contato', 'Celular'],
    before: { google: 'Página 5', slow: '6 s', bookings: '3 canais', menu: 'PDF', portfolio: 'Só Instagram', product: 'Sem tela', measure: 'Sem dados' },
  },
  en: {
    title: 'Is your website helping',
    titleEm: ' or getting in the way?',
    solved: 'Every problem has a deliverable that solves it.',
    ghosts: ['Visits', 'Contact', 'Mobile'],
    before: { google: 'Page 5', slow: '6 s', bookings: '3 channels', menu: 'PDF', portfolio: 'Instagram only', product: 'No UI', measure: 'No data' },
  },
  es: {
    title: '¿Tu sitio está ayudando',
    titleEm: ' o estorbando?',
    solved: 'Cada problema tiene una entrega que lo resuelve.',
    ghosts: ['Visitas', 'Contacto', 'Móvil'],
    before: { google: 'Página 5', slow: '6 s', bookings: '3 canales', menu: 'PDF', portfolio: 'Solo Instagram', product: 'Sin interfaz', measure: 'Sin datos' },
  },
};
