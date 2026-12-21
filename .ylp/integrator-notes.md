# Integrator notes (collected from agent reports)

## section/blog-content (4175c7f)
- 5 pt posts (draft) + 5 SVG covers in src/assets/blog/. Links hard-coded pt URLs (/servicos/..., /#contato, /blog/<slug>, /cases).
- Placeholders **[confirmar: ...]**: prices/timelines (quanto-custa, site-gratis, landing-page, seo), diária value + Refúgio/Sabor results (pousada post), Dr. Jean result + permission.
- Covers checked on light only; price-tag cover could use a redraw. Confirm post components load `cover`.

## section/seo (2441fe5)
- New deps @astrojs/sitemap, astro-robots-txt, @astrojs/rss → run `npm i` after merge.
- Edited astro.config.mjs, src/lib/seo.ts, src/layouts/Layout.astro (jsonLd prop + RSS link), src/views/PostPage.astro, src/views/ServicePage.astro.
- Set PUBLIC_SITE_URL before deploy (build shows localhost).
- Sitemap hreflang doesn't pair translated slugs (head hreflang is correct).
- Post OG image = og-default.png; rasterize covers → pass `image` to pageSeo in PostPage.
- Service page titles lack keywords → use h1/keywordH2.
- Add jsonLd from CasePage (case), HomePage (FAQPage), BlogPage (CollectionPage/ItemList).
- No sameAs (no social profiles given).

## section/problemas (bef4239)
- Move src/components/sections/problemas/copy.ts → ui.{pt,en,es}.json key `problemsSection: { title, intro, link, ghost }`, read via useTranslations.
- Add `.reanimate/` to .gitignore.
- Diffs kept: muted labels (contrast), 7 rails ~170 px, 4:3 image at top of open rail.

## section/i18n (f949d63) — branched from section/blog-content (contains it)
- en/es: 8 cases, 3 services, 5 posts, faq json translated. Contact links `/en/#contato`, `/es/#contato` (contactAnchor same for all locales).
- Examples localized (dentist city Austin/Córdoba); Brazil-specific rules kept (OAB, CFM…). Owner may review.

## section/hero (0907bd5)
- public/hero/ videos (webm/mp4 1080 + 540) + poster; bake tool in src/assets/hero/bake/ (offline, not bundled).
- copy.ts → optional `hero` key in ui.{pt,en,es}.json (en/es drafts).
- H1 `max-w-[14ch]` = approved exception in type check; hero writes H1 directly (badge above title).
- Checked only in headless Playwright (SwiftShader) — Chrome extension disconnected after account switch. Real-GPU check pending.

## section/faq (0688181)
- Reusable `@/components/sections/faq/FaqBlock.astro` (lang, id, title, intro?, groups, ghost?). svc-faq: `<FaqBlock lang={lang} id="svc-faq" title={service.data.faqTitle} groups={[{ category: <service name>, items: service.data.faq }]} />`, no ghost.
- FaqBlock emits FAQPage JSON-LD itself → DEDUPE with SEO branch's ServicePage FAQPage (keep one).
- copy.ts → ui json (optional). Checked headless only.

## section/servicos (6664ebc)
- Reusable `@/components/sections/servicos/ServiceStage.astro` (id, eyebrow?, title, intro?, rows, labels, cta?). svc-entregaveis: `<ServiceStage id="svc-entregaveis" title="O que você recebe." rows={deliverables.map(...)} />`.
- Copy map in Servicos.astro → ui json `servicesSection` (eyebrow, title, intro, labels; pt/en/es drafted).
- Title "(3)" count uses approved type-display exception. +/− is CSS bars (not Animate UI plus). Stage widening via clip-path.

## section/cases (333c51b)
- Reusable CaseCard.astro (entry, lang, variant grid|wide, as, eager) + CasesCarousel.tsx + case-meta.ts helpers (getCases, caseHref, caseServices, caseLine, isModel).
- casesCopy → ui json optional. svc-cases/case-telas can reuse CasesCarousel (duplicate slides if only 3).
- Diffs: no WebGL lens (by design), no wheel scroll, Modelo badge next to name, arrows cover corner on mobile.

## section/processo (ee0902f)
- Real skiper19 code (free registry; attribution comment in ProcessoTrack.tsx — consider a site credit).
- Reusable ProcessoSection.astro: svc-processo `<ProcessoSection id="svc-processo" title={service.data.processTitle} steps={service.data.steps} ctaLabel={…} ctaHref={contactAnchor} ghost={…} compact />` (compact untested).
- content.ts → ui json optional; en/es copy needs native review. Blob/ghost drift not done (static).

## section/blog-ui (cd62579, based on section/i18n → contains blog-content + i18n)
- svc-posts: `<PostEntryCard lang={lang} entry={post} />` from `@/components/sections/blog/PostEntryCard.astro`.
- Sync front-matter `faq` with the markdown "Perguntas frequentes" H2 (fm has fewer items; markdown section hidden when faq exists). Do in pt/en/es.
- No FAQPage from blog-ui (SEO PostPage emits it). Author photo placeholder ("JC"). Accordion backdrop faint — check on real GPU.

## section/sobre
- sobre-hero uses /hero/* videos (from section/hero) — works after hero merge.
- public/about/ videos ~16 MB (pt/en/es) → re-encode smaller (target <2 MB each) in integration.
- copy.ts ×3 → ui json aboutHero/aboutStory/aboutPrinciples (optional). Optional unify with hero/servicos components.
- Confirm: studio = only João? start year (omitted).

## section/svc (5d97707, contains servicos+processo+cases+faq)
- svc-posts placeholder → mount PostEntryCard (blog-ui) with posts linked to the service.
- svc-hero has no video; optionally reuse home hero variant. svc-sintomas rails built without reanimate pass; images repeat across sintomas/entregaveis.
- svcCopy → ui json optional.

## section/cases-pages (based on section/cases)
- cases-lista (GlassTabs filter + Flip), case-hero, case-historia, case-telas (reuses CasesCarousel, cover repeated ×4), case-proximo.
- No SEO tab: no case has the seo service.
- TODO: capture real screens into src/assets/cases/<slug>/ + fill screens[] (could screenshot each live client site).
- caseCopy en/es drafts to review.

## section/contato (9d60429)
- Edited src/layouts/Layout.astro + src/views/ContactPage.astro (pass `alternates`) → conflicts likely with section/seo's Layout edit; keep both.
- copy.ts → ui json `contactSection`; consent link own string (shortcut comment).
- PUBLIC_WEB3FORMS_KEY needed before deploy; email/reply time/socials = confirmar.
- Textarea underline (no glass textarea); consent native checkbox (glass Checkbox needs `three`).
- On /contato footer is inside <main> (not contentinfo).
