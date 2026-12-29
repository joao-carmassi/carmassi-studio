// svc-entenda copy: section title and nav label per language, and the video kind of each topic.
// draft: every string here is a first draft (round 6), to review with the person.
import type { Lang } from '@/i18n/routes';

export type ServiceKey = 'web' | 'apps' | 'seo';

/** One video (videos/registry.ts) per deliverable (= one H2 of the "recebe" part), same order as `deliverables`. */
export const kinds = {
  // Layout sob medida, Rápido no celular, Contato a um toque, Páginas, Textos e fotos, Domínio/código/contas
  web: ['niches', 'speed', 'site', 'pages', 'content', 'owner'],
  // Telas + API, Dashboard, Design system, Mapas, Stack/a11y/perf, Código no repositório
  apps: ['split', 'dashboard', 'library', 'map', 'stack', 'repo'],
  // Auditoria + técnico, Palavras-chave + páginas, SEO local, Plano + relatório
  seo: ['pillars', 'serp', 'local', 'plan'],
} as const satisfies Record<ServiceKey, readonly string[]>;

export type VisualKind = (typeof kinds)[ServiceKey][number];

export const header = {
  pt: { title: 'O que você recebe.', nav: 'Entregas' },
  en: { title: 'What you get.', nav: 'Deliverables' },
  es: { title: 'Lo que recibes.', nav: 'Entregas' },
} satisfies Record<Lang, { title: string; nav: string }>;
