import { getCanonicalUrl } from '@/utils/env';

/** SEO props for Layout.astro. The SEO phase (ylp-seo) refines them (OG images, JSON-LD). */
export const pageSeo = (title: string, description: string, path: string) => {
  const url = getCanonicalUrl(path);
  return {
    title,
    description,
    canonical: url,
    // shortcut: placeholder OG image until ylp-seo makes per-page images.
    openGraph: { basic: { title, type: 'website', image: getCanonicalUrl('/web-app-manifest-512x512.png'), url } },
  };
};
