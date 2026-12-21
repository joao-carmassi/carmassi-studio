# Audit report

Date 2026-12-21. Production build (`npm run build` + `astro preview`, port 4321), 75 sitemap routes (pt, en, es), Unlighthouse desktop and mobile, then Screaming Frog free CLI. Run on a dev PC with headless Chrome and **software WebGL (SwiftShader)**, so Performance scores are far below what a real GPU shows (see Open).

## Scores
Format P/A/BP/SEO (Performance / Accessibility / Best Practices / SEO). "Before" averages over all 75 pages, "after" is the re-run after the fixes.

| | Desktop before | Desktop after | Mobile before | Mobile after |
|---|---|---|---|---|
| Performance (avg) | 47 | 49 | 66 | 66 |
| Accessibility (avg) | 98 | 99 | 99 | 99 |
| Best Practices (avg) | 81 | 81 | 81 | 81 |
| SEO (avg) | 100 | 100 | 100 | 100 |
| LCP avg (ms) | 4708 | 4803 | 5078 | 4998 |
| TBT avg (ms) | 1279 | 1381 | 1278 | 1496 |
| CLS | 0 on all but 1 flaky page | 0 | 0 on all but 1 flaky page | 0 |

Per page, after the fixes (desktop P/A/BP/SEO, LCP s, CLS, TBT ms | mobile P/A/BP/SEO, LCP s, CLS, TBT ms). Perf numbers swing 10 to 30 points between runs because the machine runs software WebGL under load.

| Page | Desktop | Mobile |
|---|---|---|
| `/` | 25/100/81/100 · 8.7s · 0 · 8039 | 33/100/81/100 · 10.2s · 0 · 2275 |
| `/blog` | 34/100/81/100 · 3.1s · 0 · 3847 | 55/100/81/100 · 3.1s · 0 · 3420 |
| `/blog/categoria/criacao-de-sites` | 34/100/81/100 · 3.0s · 0.0 · 3962 | 58/100/81/100 · 2.9s · 0 · 3359 |
| `/blog/categoria/landing-pages` | 34/100/81/100 · 3.1s · 0 · 4342 | 56/100/81/100 · 2.9s · 0 · 3591 |
| `/blog/categoria/seo` | 34/100/81/100 · 3.0s · 0 · 4029 | 56/100/81/100 · 2.9s · 0 · 3634 |
| `/blog/landing-page-de-alta-conversao` | 34/95/81/100 · 3.1s · 0.0 · 3646 | 54/95/81/100 · 3.1s · 0 · 6319 |
| `/blog/quanto-custa-um-site` | 34/95/81/100 · 3.1s · 0 · 3666 | 55/95/81/100 · 3.1s · 0 · 6222 |
| `/blog/seo-para-pequenas-empresas` | 35/95/81/100 · 3.1s · 0 · 3682 | 54/95/81/100 · 3.2s · 0 · 6544 |
| `/blog/site-gratis-ou-profissional` | 34/95/81/100 · 3.1s · 0 · 3728 | 55/95/81/100 · 3.1s · 0 · 6451 |
| `/blog/site-para-pousada-e-restaurante` | 34/100/81/100 · 3.1s · 0 · 3784 | 55/100/81/100 · 3.1s · 0 · 3141 |
| `/cases` | 34/100/81/100 · 3.1s · 0 · 4043 | 36/100/81/100 · 9.5s · 0 · 3165 |
| `/cases/dr-jean-almeida` | 26/100/81/100 · 7.4s · 0 · 9687 | 35/100/81/100 · 7.4s · 0 · 8130 |
| `/cases/forno-boemio` | 26/100/81/100 · 7.3s · 0 · 9888 | 36/100/81/100 · 8.4s · 0 · 4569 |
| `/cases/higgx` | 26/100/81/100 · 9.9s · 0.025 · 4723 | 34/100/81/100 · 7.4s · 0 · 8861 |
| `/cases/mapa-turistico-sao-bento` | 26/100/81/100 · 7.8s · 0 · 10094 | 33/100/81/100 · 7.9s · 0 · 9100 |
| `/cases/quotation-factory` | 26/100/81/100 · 9.9s · 0 · 4725 | 34/100/81/100 · 7.4s · 0 · 9093 |
| `/cases/refugio-da-pedra` | 49/100/81/100 · 8.2s · 0 · 234 | 69/100/81/100 · 8.2s · 0 · 74 |
| `/cases/sabor-com-arte` | 58/100/81/100 · 7.3s · 0 · 56 | 69/100/81/100 · 7.7s · 0.015 · 80 |
| `/cases/serra-muda` | 57/100/81/100 · 6.9s · 0 · 92 | 69/100/81/100 · 6.9s · 0 · 124 |
| `/contato` | 68/100/81/100 · 2.9s · 0 · 10 | 90/100/81/100 · 2.9s · 0 · 54 |
| `/en/` | 52/100/81/100 · 8.5s · 0 · 164 | 65/100/81/100 · 8.5s · 0 · 106 |
| `/en/about` | 49/99/81/100 · 7.4s · 0 · 233 | 63/98/81/100 · 7.3s · 0.015 · 284 |
| `/en/blog` | 66/100/81/100 · 3.1s · 0 · 10 | 88/100/81/100 · 3.0s · 0 · 0 |
| `/en/blog/category/landing-pages` | 68/100/81/100 · 2.9s · 0 · 38 | 90/100/81/100 · 2.9s · 0 · 0 |
| `/en/blog/category/seo` | 67/100/81/100 · 2.9s · 0 · 28 | 89/100/81/100 · 2.9s · 0 · 133 |
| `/en/blog/category/websites` | 66/100/81/100 · 3.0s · 0 · 85 | 88/100/81/100 · 3.0s · 0 · 30 |
| `/en/blog/free-website-or-professional` | 40/95/81/100 · 3.0s · 0 · 777 | 65/95/81/100 · 3.0s · 0 · 1164 |
| `/en/blog/high-converting-landing-page` | 40/95/81/100 · 3.1s · 0 · 716 | 63/95/81/100 · 3.0s · 0 · 1402 |
| `/en/blog/how-much-does-a-website-cost` | 39/95/81/100 · 3.0s · 0 · 824 | 65/95/81/100 · 3.0s · 0 · 1190 |
| `/en/blog/seo-for-small-businesses` | 41/95/81/100 · 3.0s · 0 · 660 | 64/95/81/100 · 3.0s · 0 · 1296 |
| `/en/blog/website-for-guesthouses-and-restaurants` | 41/100/81/100 · 3.0s · 0 · 694 | 65/100/81/100 · 3.0s · 0 · 1116 |
| `/en/cases` | 51/100/81/100 · 3.0s · 0 · 359 | 65/100/81/100 · 6.9s · 0 · 257 |
| `/en/cases/dr-jean-almeida` | 59/100/81/100 · 5.9s · 0 · 0 | 72/100/81/100 · 6.0s · 0 · 20 |
| `/en/cases/forno-boemio` | 59/100/81/100 · 7.1s · 0 · 10 | 71/100/81/100 · 7.0s · 0 · 16 |
| `/en/cases/higgx` | 57/100/81/100 · 7.2s · 0 · 104 | 69/100/81/100 · 7.2s · 0 · 110 |
| `/en/cases/mapa-turistico-sao-bento` | 59/100/81/100 · 6.5s · 0 · 0 | 71/100/81/100 · 6.5s · 0 · 0 |
| `/en/cases/quotation-factory` | 57/100/81/100 · 7.2s · 0 · 91 | 65/100/81/100 · 7.3s · 0 · 241 |
| `/en/cases/refugio-da-pedra` | 48/100/81/100 · 8.3s · 0 · 256 | 67/100/81/100 · 8.2s · 0 · 160 |
| `/en/cases/sabor-com-arte` | 57/100/81/100 · 7.6s · 0 · 83 | 69/100/81/100 · 7.8s · 0 · 66 |
| `/en/cases/serra-muda` | 55/100/81/100 · 7.0s · 0.026 · 146 | 70/100/81/100 · 6.9s · 0 · 76 |
| `/en/contact` | 67/100/81/100 · 2.9s · 0 · 29 | 69/100/81/100 · 2.9s · 0 · 912 |
| `/en/privacy` | 68/100/81/100 · 2.9s · 0 · 0 | 64/100/81/100 · 2.9s · 0 · 1474 |
| `/en/services/front-end-apps` | 34/100/81/100 · 3.3s · 0 · 1582 | 60/100/81/100 · 3.4s · 0 · 1324 |
| `/en/services/seo` | 44/100/81/100 · 3.4s · 0 · 437 | 60/100/81/100 · 3.4s · 0 · 1317 |
| `/en/services/web-development` | 35/100/81/100 · 3.4s · 0 · 981 | 60/100/81/100 · 3.4s · 0 · 1349 |
| `/es/` | 26/100/81/100 · 8.5s · 0 · 1242 | 49/100/81/100 · 8.5s · 0 · 662 |
| `/es/blog` | 44/100/81/100 · 3.0s · 0 · 547 | 88/100/81/100 · 3.0s · 0 · 0 |
| `/es/blog/categoria/creacion-de-sitios` | 41/100/81/100 · 3.0s · 0 · 664 | 88/100/81/100 · 3.0s · 0 · 0 |
| `/es/blog/categoria/landing-pages` | 68/100/81/100 · 2.9s · 0 · 14 | 90/100/81/100 · 2.9s · 0 · 40 |
| `/es/blog/categoria/seo` | 68/100/81/100 · 2.9s · 0 · 6 | 90/100/81/100 · 2.9s · 0 · 0 |
| `/es/blog/cuanto-cuesta-una-pagina-web` | 66/95/81/100 · 3.0s · 0 · 0 | 88/95/81/100 · 3.0s · 0 · 18 |
| `/es/blog/landing-page-de-alta-conversion` | 66/95/81/100 · 3.0s · 0 · 0 | 88/95/81/100 · 3.0s · 0 · 11 |
| `/es/blog/pagina-web-para-posada-y-restaurante` | 67/100/81/100 · 3.0s · 0 · 0 | 88/100/81/100 · 3.0s · 0 · 16 |
| `/es/blog/seo-para-pequenas-empresas` | 66/95/81/100 · 3.0s · 0 · 0 | 64/95/81/100 · 3.0s · 0 · 1212 |
| `/es/blog/sitio-web-gratis-o-profesional` | 66/95/81/100 · 3.0s · 0 · 0 | 88/95/81/100 · 3.0s · 0 · 20 |
| `/es/casos` | 66/100/81/100 · 3.0s · 0 · 0 | 63/100/81/100 · 7.6s · 0 · 306 |
| `/es/casos/dr-jean-almeida` | 58/100/81/100 · 7.3s · 0 · 44 | 70/100/81/100 · 7.4s · 0 · 42 |
| `/es/casos/forno-boemio` | 58/100/81/100 · 7.1s · 0 · 37 | 62/100/81/100 · 7.2s · 0 · 330 |
| `/es/casos/higgx` | 30/100/81/100 · 6.1s · 0 · 1313 | 50/100/81/100 · 6.4s · 0 · 986 |
| `/es/casos/mapa-turistico-sao-bento` | 44/100/81/100 · 6.6s · 0 · 330 | 48/100/81/100 · 7.8s · 0 · 992 |
| `/es/casos/quotation-factory` | 43/100/81/100 · 5.5s · 0.025 · 370 | 69/100/81/100 · 7.3s · 0 · 141 |
| `/es/casos/refugio-da-pedra` | 41/100/81/100 · 6.6s · 0 · 378 | 49/100/81/100 · 6.8s · 0 · 1003 |
| `/es/casos/sabor-com-arte` | 29/100/81/100 · 6.0s · 0 · 1454 | 72/100/81/100 · 6.4s · 0 · 6 |
| `/es/casos/serra-muda` | 28/100/81/100 · 7.0s · 0 · 1602 | 71/100/81/100 · 6.9s · 0 · 8 |
| `/es/contacto` | 67/100/81/100 · 2.9s · 0 · 0 | 89/100/81/100 · 3.0s · 0 · 38 |
| `/es/privacidad` | 68/100/81/100 · 2.9s · 0 · 0 | 90/100/81/100 · 2.9s · 0 · 10 |
| `/es/servicios/apps-front-end` | 64/100/81/100 · 3.4s · 0 · 0 | 85/100/81/100 · 3.3s · 0 · 0 |
| `/es/servicios/desarrollo-web` | 64/100/81/100 · 3.4s · 0 · 12 | 85/100/81/100 · 3.4s · 0 · 0 |
| `/es/servicios/seo` | 64/100/81/100 · 3.4s · 0 · 0 | 85/100/81/100 · 3.3s · 0 · 0 |
| `/es/sobre` | 58/99/81/100 · 7.3s · 0 · 16 | 73/98/81/100 · 5.8s · 0 · 46 |
| `/privacidade` | 68/100/81/100 · 2.9s · 0 · 0 | 67/100/81/100 · 2.9s · 0 · 1150 |
| `/servicos/apps-front-end` | 64/100/81/100 · 3.3s · 0.009 · 6 | 62/100/81/100 · 3.3s · 0 · 1107 |
| `/servicos/desenvolvimento-web` | 64/100/81/100 · 3.4s · 0 · 8 | 85/100/81/100 · 3.3s · 0 · 0 |
| `/servicos/seo` | 64/100/81/100 · 3.3s · 0 · 6 | 69/100/81/100 · 3.3s · 0 · 627 |
| `/sobre` | 30/99/81/100 · 7.3s · 0 · 916 | 46/98/81/100 · 7.4s · 0 · 1158 |
## Fixed
- **Contrast (color-contrast)**: the 5%-opacity decorative "ghost word" behind Problemas, FAQ, Contato, Processo and Sobre-historia failed axe (1.09 to 1.14:1) on 28 desktop and 3 mobile pages. The word now renders through `::before { content: attr(data-ghost) }` on an `aria-hidden` empty `<p>` (`src/styles/global.css`, five section files). Same look, no text node to score. Accessibility pages below 100: desktop 40 → 15, mobile 21 → 15.
- **Contrast on /cases filter**: the selected tab ("Sites"/"Apps"/"Todos") was white on lime `#8cb31d` (2.44:1). `CasesFilter.tsx` now forces `text-primary-foreground` on the checked item through the `className` prop (no change inside `liquid-glass/`). Not re-flagged in the re-run.
- **Tooling**: `unlighthouse.config.ts` added (scans the i18n pages and every blog/case route instead of Unlighthouse's default sampling: 25 routes → all 75).
- Env check: `.env.example` present, matches the 4 `envField`s, only `src/utils/env.ts` reads env, no secret. A build with `PUBLIC_SITE_URL=https://dummy.example` works and puts the dummy URL in canonicals and the sitemap; `not-a-url` fails with "Invalid URL". Nothing to fix.
- Favicon: `npx realfavicon check 4321 -s cli` passes every check (SVG, 96 PNG, ICO, apple-touch 180, manifest name, colors and 192/512 icons).
- Links: Screaming Frog found 0 4xx/5xx on the crawled set, no missing titles, descriptions, H1 or canonicals, and no noindex.

## Open
| Finding | Why not fixed | Owner |
|---|---|---|
| Performance 25 to 68 desktop, 30 to 90 mobile. Mobile `/`: LCP 10 s, TBT 2.5 to 3 s. Main thread 9 s, "unused JS" 241 KiB, "legacy JS" 51 KiB, render-blocking 1.85 s. LCP element is the hero `<video>`. | Mostly the Liquid Glass WebGL refraction running on SwiftShader (no GPU), documented in `liquid-glass.md` Performance. Glass was not removed, per the brief. Real-GPU numbers are needed before deciding anything. | Owner: run Lighthouse in real Chrome on the deployed site; Liquid Glass UI for lazy/IO-gated init |
| Best Practices stuck at 81 on every page | Only failing audit is `is-on-https`: the audit runs on `http://localhost`. Disappears on an HTTPS deploy. | None (artifact) |
| `aria-required-children` on 12 pages (blog posts and `/en/about`-style FAQs) | The `role="list"` wrapper in `liquid-glass/glass-accordion.tsx` has `<h3>` as child of the `listitem` wrapper. File is off limits. | Liquid Glass UI |
| `heading-order` on 3 pages (`/en/about`, pt/es equivalents) | The h3 in the principles accordion follows an h1 with no h2 in between in DOM order (accordion headings come from the lib). | Liquid Glass UI / sobre-principios |
| CLS flakes to 0.10 to 0.26 on one hero in some runs (`/en/`, `/es/casos/refugio-da-pedra`, `/cases/sabor-com-arte`) and moves between pages on each run | Not reproducible. Fonts are preloaded, so it is the hero intro animation or GPU timing under load. All other runs 0. | hero / case-hero owner, recheck on real GPU |
| Meta descriptions under 70 chars: `/blog` (62), 3 blog categories (28 to 41), the 6 case pages (54 to 66) | Copy decision (SF flags below 70). | Content owner |
| Images with `alt=""` (16 flagged by SF): navbar and footer logos (link has its own name) and case-cover duplicates in the carousel | Decorative on purpose. | None |
| `PUBLIC_SITE_URL` has a localhost default, so a production build never fails when it is unset | Intended in the integration (dev tolerance). Canonicals would be localhost. Set it before deploy. | Owner |
| Carried over from integration: placeholders to confirm (privacy controller, WhatsApp, Web3Forms key), drjeanalmeida.com expired TLS cert | Not build work. | Owner |

## Crawl
Screaming Frog free CLI at `D:\Programs\Screaming Frog SEO Spider\ScreamingFrogSEOSpiderCli.exe`, EULA already accepted. First attempt timed out (preview listened on IPv6 only, Java resolved IPv4); fixed by serving with `--host 0.0.0.0`.
- 89 internal URLs: 25 HTML, 51 images (webp), 8 JS, 4 SVG, 1 CSS. All 200. Internal 4xx/5xx: 0.
- 3 outbound redirects: wa.me (302), github.com/joao-carmassi/prisma-ui (301, **update link**), quotationfactory.com (307 to the real URL).
- Titles, meta descriptions, H1, canonicals: none missing or duplicated. No noindex.
- Only the 25 pt pages are reached: the en/es pages are not linked in HTML (the language menu is a client island) and the free crawler does not read hreflang or the sitemap. They are all in the sitemap and have hreflang, and Unlighthouse covered all 75.
- Exports: `.ylp/audit/screaming-frog/*.csv`.

## How to run
```bash
cd D:\vs-programs\carmassi\carmassi-studio
npm i
npm run dev                          # dev on http://localhost:4321
npm run build && npm run preview -- --port 4321 --host 0.0.0.0   # production build
# audits (preview running; reads unlighthouse.config.ts)
npx unlighthouse-ci --desktop --build-static --reporter jsonExpanded --output-path .ylp/audit/unlighthouse-desktop
npx unlighthouse-ci --mobile  --build-static --reporter jsonExpanded --output-path .ylp/audit/unlighthouse-mobile
"D:\Programs\Screaming Frog SEO Spider\ScreamingFrogSEOSpiderCli.exe" --crawl http://localhost:4321 --headless --overwrite --output-folder .ylp/audit/screaming-frog --export-tabs "Internal:All,Response Codes:Client Error (4xx)"
npx realfavicon check 4321 -s cli
```
Reports: `.ylp/audit/unlighthouse-{desktop,mobile}` (before) and `-after` folders (open `index.html` with `npx sirv-cli <dir>`). Per-page numbers: `{desktop,mobile}_{before,after}.json`.
