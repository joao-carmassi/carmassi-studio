// Page key -> path per locale. Feeds links, the language switch and hreflang (pt-BR, en, es, x-default -> pt).
// `[slug]` is filled from the entry's own slug in that locale (collections share a translationKey).

export const locales = ['pt', 'en', 'es'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'pt';

/** hreflang / og:locale value per locale. */
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es' };
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' };

export const routes = {
  home: { pt: '/', en: '/en/', es: '/es/' },
  service: { pt: '/servicos/[slug]', en: '/en/services/[slug]', es: '/es/servicios/[slug]' },
  cases: { pt: '/cases', en: '/en/cases', es: '/es/casos' },
  case: { pt: '/cases/[slug]', en: '/en/cases/[slug]', es: '/es/casos/[slug]' },
  about: { pt: '/sobre', en: '/en/about', es: '/es/sobre' },
  contact: { pt: '/contato', en: '/en/contact', es: '/es/contacto' },
  blog: { pt: '/blog', en: '/en/blog', es: '/es/blog' },
  post: { pt: '/blog/[slug]', en: '/en/blog/[slug]', es: '/es/blog/[slug]' },
  blogCategory: { pt: '/blog/categoria/[slug]', en: '/en/blog/category/[slug]', es: '/es/blog/categoria/[slug]' },
  privacy: { pt: '/privacidade', en: '/en/privacy', es: '/es/privacidad' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

/** Service slug per locale, by translationKey (also the file names in src/content/services/<lang>/). */
export const serviceSlugs = {
  web: { pt: 'desenvolvimento-web', en: 'web-development', es: 'desarrollo-web' },
  seo: { pt: 'seo', en: 'seo', es: 'seo' },
  apps: { pt: 'apps-front-end', en: 'front-end-apps', es: 'apps-front-end' },
} as const satisfies Record<string, Record<Lang, string>>;
export type ServiceKey = keyof typeof serviceSlugs;

/** Blog category slug per locale, by category key (the `category` field of a post). */
export const blogCategories = {
  'criacao-de-sites': { pt: 'criacao-de-sites', en: 'websites', es: 'creacion-de-sitios' },
  seo: { pt: 'seo', en: 'seo', es: 'seo' },
  'landing-pages': { pt: 'landing-pages', en: 'landing-pages', es: 'landing-pages' },
} as const satisfies Record<string, Record<Lang, string>>;
export type BlogCategory = keyof typeof blogCategories;
