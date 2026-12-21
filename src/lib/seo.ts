import { getCanonicalUrl } from '@/utils/env';

interface SeoOptions {
  /** Site path of the OG image (default: public/og-default.png). */
  image?: string;
  imageAlt?: string;
  /** Blog post: adds article:* tags and og:type=article. */
  article?: { published: Date; modified?: Date; tags?: string[] };
}

/** SEO props for Layout.astro: title, description, canonical, Open Graph and Twitter card. */
export const pageSeo = (title: string, description: string, path: string, opts: SeoOptions = {}) => {
  const url = getCanonicalUrl(path);
  const image = getCanonicalUrl(opts.image ?? '/og-default.png');
  const { article } = opts;
  return {
    title,
    description,
    canonical: url,
    openGraph: {
      basic: { title, type: article ? 'article' : 'website', image, url },
      optional: { description },
      image: { width: 1200, height: 630, alt: opts.imageAlt ?? 'Carmassi Studio' },
      ...(article && {
        article: {
          publishedTime: article.published.toISOString(),
          modifiedTime: (article.modified ?? article.published).toISOString(),
          tags: article.tags,
        },
      }),
    },
    twitter: { card: 'summary_large_image' as const, title, description, image, imageAlt: opts.imageAlt ?? 'Carmassi Studio' },
  };
};
