import { getWhatsappNumber } from '@/utils/env';
import { blogCategories, defaultLang, locales, routes, serviceSlugs, type BlogCategory, type Lang, type RouteKey, type ServiceKey } from './routes';
import pt from './ui.pt.json';
import en from './ui.en.json';
import es from './ui.es.json';

export type UI = typeof pt;
const ui: Record<Lang, UI> = { pt, en, es };

/** Astro.currentLocale -> Lang (falls back to pt). */
export const getLang = (locale: string | undefined): Lang =>
  (locales as readonly string[]).includes(locale ?? '') ? (locale as Lang) : defaultLang;

/** All UI strings of one locale: `const t = useTranslations(lang); t.nav.cases`. */
export const useTranslations = (lang: Lang): UI => ui[lang];

/** Path of a page in a locale. Dynamic pages need the entry's slug in that locale. */
export const path = (key: RouteKey, lang: Lang, slug?: string): string => {
  const pattern: string = routes[key][lang];
  if (!pattern.includes('[slug]')) return pattern;
  if (!slug) throw new Error(`path("${key}", "${lang}") needs a slug`);
  return pattern.replace('[slug]', slug);
};

/** Path of a page in every locale, for the language switch and hreflang. */
export const alternates = (key: RouteKey, slugs?: Partial<Record<Lang, string>>): Record<Lang, string> =>
  Object.fromEntries(locales.map((l) => [l, path(key, l, slugs?.[l])])) as Record<Lang, string>;

export const servicePath = (service: ServiceKey, lang: Lang): string => path('service', lang, serviceSlugs[service][lang]);

export const blogCategoryPath = (category: BlogCategory, lang: Lang): string =>
  path('blogCategory', lang, blogCategories[category][lang]);

/** Anchor of the contact section (it closes every page). */
export const contactAnchor = '#contato';

/** wa.me link with the greeting in the page's language. */
export const whatsappUrl = (lang: Lang): string =>
  `https://wa.me/${getWhatsappNumber()}?text=${encodeURIComponent(ui[lang].whatsapp.message)}`;

/** Entry id "pt/quanto-custa-um-site" -> "quanto-custa-um-site". */
export const entrySlug = (id: string): string => id.slice(id.indexOf('/') + 1);

/** Entry id "pt/quanto-custa-um-site" -> "pt". */
export const entryLang = (id: string): Lang => getLang(id.slice(0, id.indexOf('/')));
