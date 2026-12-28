import type { CollectionEntry } from 'astro:content';

// The service body (Markdown, rendered at build) is split in parts by `<!-- guia:<part> -->` markers
// (map in .ylp/content-map.md): recebe = one H2 per deliverable, same order and text as `deliverables`
// (svc-entenda "O que você recebe"); processo = depth of the steps (svc-processo); preco = price factors
// (svc-processo, after the steps); escolha (svc-escolha).
// Each part is cut again by H2, so a section can lay its topics out as blocks. All text stays in the HTML (SEO).

export type GuiaPart = 'recebe' | 'processo' | 'preco' | 'escolha';

export interface GuiaTopic {
  /** Slug Astro gave the H2. */
  id: string;
  /** H2 text, tags stripped. */
  title: string;
  /** Everything after the H2 up to the next one (paragraphs, lists, H3s). */
  html: string;
}

const strip = (s: string) => s.replace(/<[^>]+>/g, '').trim();

export function guiaPart(
  entry: CollectionEntry<'services'>,
  part: GuiaPart,
): { html: string; intro: string; topics: GuiaTopic[] } {
  const all = entry.rendered?.html ?? '';
  const m = new RegExp(`<!--\\s*guia:${part}\\s*-->([\\s\\S]*?)(?=<!--\\s*guia:|$)`).exec(all);
  // Drop the editors' <!-- confirmar: … --> notes: they are not for the page.
  const html = (m?.[1] ?? '').replace(/<!--[\s\S]*?-->/g, '').trim();
  const chunks = html.split(/(?=<h2[\s>])/);
  // Text before the first H2 (e.g. "O que é…" opening the recebe part).
  const intro = chunks[0]?.startsWith('<h2') ? '' : (chunks[0] ?? '').trim();
  const topics = chunks
    .filter((s) => s.startsWith('<h2'))
    .map((s) => {
      const end = s.indexOf('</h2>');
      return { id: /id="([^"]+)"/.exec(s)?.[1] ?? '', title: strip(s.slice(0, end)), html: s.slice(end + 5).trim() };
    });
  return { html, intro, topics };
}
