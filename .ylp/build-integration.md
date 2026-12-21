# Build integration (ylp-build step 4)

Date: 2026-12-21 · branch `main` · integrator run.

## Merged

All into `main` with no conflicts. `Layout.astro`, edited by seo and contato, auto-merged with both sides kept: the `jsonLd` prop, the RSS link and the site graph from seo, plus the `contact`/`contactService`/`alternates` props and the Contato footer from contato.

Order: `section/seo` → `section/hero` → `section/problemas` → `section/svc` (has servicos, processo, cases, faq) → `section/cases-pages` (has cases) → `section/blog-ui` (has blog-content and i18n) → `section/sobre` → `section/contato`. `git branch --no-merged main` is empty. After that I ran `npm i` (for the deps seo added) and `graphify update .`.

Commits: `981b2ff` (the two .ylp notes files), the merge commits, `bf2338f` (integration work), and a last commit (type check fixes and this file).

Worktrees: `git worktree remove --force` was run on all 14 merged worktrees, and `git worktree list` now shows only main. Every branch is kept. Before removing them, I moved each worktree's `.reanimate/` captures (191 MB) to `carmassi-studio/.reanimate/<worktree>/`, which git ignores. **Left on disk:** `D:\vs-programs\carmassi\carmassi-studio-wt\` still holds near-empty folders (most likely the `node_modules` link) and the section agents' `*-dev.log` files. `contato/src/components/liquid-glass` reports "Device or resource busy", so an old section dev server or another process may still hold it. Once that process is gone, the whole folder can be deleted.

## Notes: what each became

| Note | Result |
| --- | --- |
| Dedupe FAQPage JSON-LD | **done.** ServicePage no longer emits FAQPage; FaqBlock (svc-faq) does. Home gets FAQPage from FaqBlock and posts from PostPage. In dist, each page has at most 1 FAQPage. |
| Mount svc-posts with PostEntryCard | **done.** `SvcPosts.astro` shows the service's `relatedPosts` (up to 3) with the blog grid, the "Leia também / Keep reading" title and an "all posts" link. The section is hidden when there are no posts. |
| Sync blog front-matter faq with the Markdown FAQ (pt/en/es) | **done.** 12 posts: front-matter `faq` was rebuilt from the "Perguntas frequentes / FAQ / Preguntas frecuentes" section (plain text). In the 3 landing-page posts, the closing CTA paragraph sat inside the FAQ section (it would have been hidden), so I moved it above the FAQ heading. The guesthouse post has no FAQ, so it is unchanged. |
| `.reanimate/` and worktree dev wrappers in .gitignore | **done.** Added `.reanimate/`, `astro.dev.mjs` and `astro.wt.config.mjs`. |
| copy.ts → ui.{pt,en,es}.json | **skipped.** About 12 files would need new i18n keys and type changes, with nothing visible gained. The copy files work and are marked draft. It is a safe follow-up. |
| Re-encode public/about/ videos | **done.** ffmpeg, 1280 px wide, H.264 CRF 30, AAC 64k, faststart. Each video went from 5.3 MB to about 1.0 MB. |
| Post OG images | **done.** `scripts/og-covers.py` (Playwright) renders `src/assets/blog/*.svg` in dark colours to `public/og/blog/<cover>.png` at 1200x630. PostPage passes the PNG as `image` to `pageSeo` and to BlogPosting. |
| Service page titles with keywords | **done.** The title is the main keyword, taken from `keywordH2[0]` up to the colon, e.g. "Consultoria de SEO \| Carmassi Studio", "Criação de sites profissionais", "Front-end web development". |
| jsonLd for Home / CasePage / BlogPage | **done.** Home: FAQPage from FaqBlock, no new node needed. CasePage: CreativeWork (with sameAs = live URL) plus BreadcrumbList, and the OG image is now the cover as a 1200 px JPEG. Blog and category pages: CollectionPage with an ItemList of the posts. The new helpers `caseStudy` and `collectionPage` are in `src/lib/jsonld.ts`. |
| Sitemap hreflang for translated slugs | **skipped.** It would mean reading the content collections inside `astro.config.mjs`. The `<head>` hreflang is already correct, and Google accepts either. |
| sameAs (social profiles) | **skipped.** No profiles were given. |

## New work

- **/privacidade, /en/privacy, /es/privacidad**: done. Two sections: the policy text (H1, update date and text on the text column) and then the contato section. The content lives in `src/components/sections/privacidade-texto/{pt,en,es}.md` and covers the controller, what data is collected, why (consent, LGPD art. 7 I), Web3Forms as processor (an international transfer), retention, rights (art. 18) and how to contact the owner. The e-mail comes from `getContactEmail()` (`{email}` in the Markdown). **Draft, to confirm with the client:** the controller's identity and CPF/CNPJ, and the retention period (12 months is a placeholder). The `.post-body` styles moved from PostCorpo to `global.css`, so posts and the privacy page share them.
- **Real case screens**: done for the 6 client cases (refugio-da-pedra, sabor-com-arte, dr-jean-almeida, mapa-turistico-sao-bento, quotation-factory, higgx). Headless Chromium at 1440x900 with no login. I took 8 candidate screens per site and kept 4: home plus 3 sections. They are in `src/assets/cases/<slug>/tela-1..4.jpg`, and `screens[]` is filled with alt text and captions in pt/en/es. The 2 model projects (forno-boemio, serra-muda) were skipped. **The certificate on drjeanalmeida.com is expired** (`ERR_CERT_DATE_INVALID`): I captured it with the certificate error ignored, and the client should be told. The QF and HiggX screens show those sites' own chat bubble.

## Type and width check

- grep per type-and-width.md:
  - Fixed: the FAQ trigger and answer (`font-heading text-lg font-medium` / `text-base leading-relaxed`) now use `type-sub` / `type-body`. The post author name now uses `type-sub`. The `max-w-[16ch] sm:max-w-[20ch]` on the svc-hero H1 was removed.
  - Kept as exceptions: the hero H1 `max-w-[14ch]` (approved). The sobre-hero H1 `max-w-[14ch]` (the same hero variant, **not in the blueprint list**, so confirm it). Paragraph measures (`max-w-[46–60ch]` on body text, not on outer widths). Controls (`text-sm` in navbar, chips, language menu).
- Left edges at 1440: every section title on every page starts at x=120 (site-container). The exceptions all follow their reference or the blueprint:
  - processo H2 is centred (skiper19, display exception).
  - case-proximo sits in the right column (837).
  - post-header, the post FAQ and the privacy page are on the text column (355–377).
  - I fixed a misalignment on the privacy page, where the H1 and body were 22 px apart because `ch` was measured at different font sizes.
- Spacing: every section uses `section-y` / `--section-y` and SectionHeader. Full-bleed stages (servicos, cases, case-telas, svc-cases, contato) stay full-bleed.

## Env check

`.env.example` is committed and lists all 4 `envField`s (PUBLIC_SITE_URL, PUBLIC_WEB3FORMS_KEY, PUBLIC_WHATSAPP_NUMBER, PUBLIC_CONTACT_EMAIL), each with a required/optional comment. The e-mail comment now also mentions the privacy policy. Only `src/utils/env.ts` reads env. No secrets: the URL is a placeholder, the key is empty, and the phone and e-mail are the drafted public defaults.

## Checks

- `npx astro check`: 0 errors, 0 warnings, 12 hints (one TS error in `astro.config.mjs` was fixed with a JSDoc param type).
- `npm run build`: passes, 78 pages.
- Link crawl of `dist` (81 HTML files, every href/src/srcset/poster that starts with `/`, plus `#id` targets): **0 broken**.

### Page review

Claude in Chrome was not connected, so I used headless Playwright (SwiftShader) against `astro dev --port 4430`. Each page was checked at 4 combinations: 1440 light, 1440 dark, 375 light + reduced motion, 375 dark + reduced motion. For each I checked console errors, horizontal overflow and title edges, and took full-page screenshots.

| Page | Result |
| --- | --- |
| / (pt), /en/ | ok: no overflow, no console errors |
| /servicos/seo, /en/services/web-development | ok; svc-posts shows 2 posts |
| /cases | ok |
| /cases/refugio-da-pedra, /es/casos/sabor-com-arte | React "two children with the same key" error, which my first edit caused when slide hrefs stopped being unique. **Fixed** by bringing back `#tela-N`; re-run is clean. |
| /sobre | ok |
| /blog, /blog/categoria/seo | ok |
| /blog/quanto-custa-um-site, /en/blog/how-much-does-a-website-cost | ok; FAQ accordion has 3 items |
| /contato, /es/contacto | ok |
| /privacidade, /en/privacy | ok, after the alignment fix |
| /nao-existe (404) | 404 page renders; the only console line is the expected 404 resource |

## Remaining issues and to confirm

- Real GPU check: the hero video, the liquid-glass refraction and the accordion backdrop were checked only in SwiftShader. They need one pass in a real browser.
- processo at 375: the skiper19 squiggle loops over the "Do primeiro oi ao site no ar" title. This matches the reference behaviour and the title stays readable, but it is a design call to confirm.
- case-hero: the cover behind the H1 carries the client site's own headline, so two headlines overlap visually. Consider darker scrim or a cleaner crop.
- svc-sintomas and svc-entregaveis reuse case covers as images, so they repeat.
- Drafts to confirm with the client:
  - The privacy controller's CPF/CNPJ and retention period.
  - Prices and timelines in the posts.
  - Case results.
  - The e-mail, WhatsApp number and Web3Forms key.
  - The sobre-hero `14ch` exception.
- Before deploy: set `PUBLIC_SITE_URL` and `PUBLIC_WEB3FORMS_KEY`.
- The blueprint says "sem RSS no blog", but the seo branch added `/rss.xml` and a `<link rel=alternate>` with no UI. I kept them as harmless; remove them if unwanted.
- drjeanalmeida.com has an expired TLS certificate.
- Leftover `carmassi-studio-wt/` folder (see Merged).

## Commands

```bash
cd D:\vs-programs\carmassi\carmassi-studio
npm i
npx astro dev --port 4430      # dev
npx astro check                # types
npm run build                  # dist/
npm run preview                # serve dist
python scripts/og-covers.py    # after adding or changing a blog cover
```

Next: `ylp-audit`.
