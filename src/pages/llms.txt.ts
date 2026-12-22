import type { APIRoute } from 'astro';
import { locales, routes, type Lang } from '@/i18n/routes';
import { entrySlug, path, servicePath, useTranslations } from '@/i18n/utils';
import { getLocalized } from '@/lib/content';
import { getCanonicalUrl } from '@/utils/env';

const link = (label: string, p: string, note?: string) => `- [${label}](${getCanonicalUrl(p)})${note ? `: ${note}` : ''}`;

export const GET: APIRoute = async () => {
  const pt = useTranslations('pt');
  const blocks = await Promise.all(
    locales.map(async (lang: Lang) => {
      const t = useTranslations(lang);
      const [services, cases, posts] = await Promise.all([getLocalized('services', lang), getLocalized('cases', lang), getLocalized('blog', lang)]);
      return [
        `## ${t.languages[lang].name}`,
        '',
        link(t.nav.cases, path('cases', lang), t.pages.cases.description),
        link(t.nav.about, path('about', lang), t.pages.about.description),
        link(t.nav.blog, path('blog', lang), t.pages.blog.description),
        link(t.pages.contact.title, path('contact', lang), t.pages.contact.description),
        ...services.sort((a, b) => a.data.order - b.data.order).map((s) => link(s.data.name, servicePath(s.data.translationKey, lang), s.data.lead)),
        ...cases.filter((c) => c.data.kind !== 'projeto-modelo').map((c) => link(c.data.client, path('case', lang, entrySlug(c.id)), c.data.summary)),
        ...posts.map((p) => link(p.data.title, path('post', lang, entrySlug(p.id)), p.data.description)),
        '',
      ].join('\n');
    }),
  );
  const body = `# Carmassi Studio

> ${pt.pages.home.description}

Estúdio de desenvolvimento web de São Bento do Sapucaí (SP, Brasil). Serviços: criação de sites, SEO e apps front-end. Site em português, inglês e espanhol. Contato: formulário em ${getCanonicalUrl(routes.contact.pt)} ou WhatsApp.

${blocks.join('\n')}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
