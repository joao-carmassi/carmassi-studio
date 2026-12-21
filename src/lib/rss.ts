import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { path, entrySlug, useTranslations } from '@/i18n/utils';
import { getLocalized } from '@/lib/content';
import { htmlLang, type Lang } from '@/i18n/routes';
import { getCanonicalUrl } from '@/utils/env';

/** RSS feed of one locale's blog (pt = /rss.xml, others = /en/rss.xml, /es/rss.xml). */
export const feed = (lang: Lang): APIRoute => async ({ site }) => {
  const t = useTranslations(lang);
  const posts = (await getLocalized('blog', lang)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return rss({
    title: `${t.nav.blog} | ${t.meta.siteName}`,
    description: t.pages.blog.description,
    site: site!,
    customData: `<language>${htmlLang[lang]}</language>`,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.updated ?? p.data.date,
      link: getCanonicalUrl(path('post', lang, entrySlug(p.id))),
    })),
  });
};
