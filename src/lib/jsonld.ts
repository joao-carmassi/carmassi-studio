import type { Graph, Thing } from 'schema-dts';
import { htmlLang, type Lang } from '@/i18n/routes';
import { getCanonicalUrl, getContactEmail, getSiteUrl, getWhatsappNumber } from '@/utils/env';

const orgId = () => `${getSiteUrl()}/#organization`;

/** Site-wide nodes: WebSite + the studio (ProfessionalService). */
export const siteNodes = (lang: Lang, description: string): Thing[] => [
  { '@type': 'WebSite', '@id': `${getSiteUrl()}/#website`, name: 'Carmassi Studio', url: getCanonicalUrl('/'), inLanguage: htmlLang[lang], publisher: { '@id': orgId() } },
  {
    '@type': 'ProfessionalService',
    '@id': orgId(),
    name: 'Carmassi Studio',
    url: getCanonicalUrl('/'),
    logo: getCanonicalUrl('/web-app-manifest-512x512.png'),
    image: getCanonicalUrl('/og-default.png'),
    description,
    email: getContactEmail(),
    telephone: `+${getWhatsappNumber()}`,
    address: { '@type': 'PostalAddress', addressLocality: 'São Bento do Sapucaí', addressRegion: 'SP', addressCountry: 'BR' },
    areaServed: ['BR', 'US', 'ES'],
    knowsLanguage: ['pt-BR', 'en', 'es'],
  },
];

/** items = [name, path] pairs from home to the page. */
export const breadcrumb = (items: [string, string][]): Thing => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: getCanonicalUrl(path) })),
});

export const faqPage = (faq: { q: string; a: string }[]): Thing => ({
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const blogPosting = (p: { lang: Lang; title: string; description: string; path: string; image: string; published: Date; modified?: Date; keywords: string[] }): Thing => ({
  '@type': 'BlogPosting',
  headline: p.title,
  description: p.description,
  url: getCanonicalUrl(p.path),
  mainEntityOfPage: getCanonicalUrl(p.path),
  image: getCanonicalUrl(p.image),
  datePublished: p.published.toISOString(),
  dateModified: (p.modified ?? p.published).toISOString(),
  inLanguage: htmlLang[p.lang],
  keywords: p.keywords.join(', '),
  author: { '@id': orgId() },
  publisher: { '@id': orgId() },
});

export const service = (s: { lang?: Lang; name: string; description: string; path: string }): Thing => ({
  '@type': 'Service',
  name: s.name,
  description: s.description,
  url: getCanonicalUrl(s.path),
  provider: { '@id': orgId() },
  areaServed: ['BR', 'US', 'ES'],
});

export const graph = (nodes: Thing[]): Graph => ({ '@context': 'https://schema.org', '@graph': nodes as Graph['@graph'] });
