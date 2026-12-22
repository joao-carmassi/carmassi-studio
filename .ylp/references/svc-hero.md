# References: svc-hero (service page hero)

Round 2 (no liquid glass). Checked live with headless Playwright (Chromium, 1440 x 900 and 375 x 812), 2026-12-22. All five are inner service / product pages, not home pages. Pool screenshots are 1440 x 900 viewport crops of the hero.

What the section must hold: breadcrumb, H1 with the service name, lead, segment chips, 2 CTAs.

## Top 5

### Candidate 4 - Webflow "SEO" feature page
- Screenshot: screenshots/svc-hero-4.png
- Live: https://webflow.com/feature/seo - selector `main#main > section:first-of-type` (the block holding the `h1` "SEO built for today")
- Layout: contained, content max ~1328 px inside 1440; 2 columns at 1440 (text left ~520 px: small dropdown chip "SEO" above the H1, 3-line H1 ~72 px, lead, one CTA; product UI collage right: SERP preview, score dial "100", OG-image card); 0.88 viewport tall. At 375: 1 column, text first, collage below as a 2-col grid, 1.23 viewports. No edge lines.
- Motion: load heading, paragraph and CTA rows scale/fade in (GSAP + SplitText on the page, `scale` animations on `.heading-component`, `.rich-text-component`) · scroll none inside the hero · hover the "SEO" chip opens a dropdown of other features (background change) - this is the "switch service" pattern; CTA button background shift · cursor/ambient a `fluted-glass` THREE canvas with a looping noise animation is on the page (needs GPU check; skip it, not needed).
- Why: closest structure to our brief: a service chip that doubles as a switcher to the other services (web dev / SEO / apps), a plain-spoken H1, and a right-side "proof screen" where we can put a real Lighthouse 100 / SERP result from a client case.
- Build from: reverse-engineer (reanimate) the entrance timing from the live URL; layout from shadcn/ui (Badge + DropdownMenu for the service chip, Button x2); collage = our own case screenshots.

### Candidate 1 - Vercel "for Web Apps" solution page
- Screenshot: screenshots/svc-hero-1.png (+ svc-hero-1.webm)
- Live: https://vercel.com/for/web-apps - selector `xpath=//h1/../..` (the block around `h1.text-heading-64`), proof row `section.flex.flex-col` right below it
- Layout: contained, max ~1392 px with 24 px gutters; 2 columns at 1440: big 2-line H1 (64 px) left, short lead + 2 pill CTAs (dark "Deploy now", light outline "Get a demo") right; below, a 4-column proof row (client logo, big number "100%", one-line label) ~370 px. Hero + proof ~0.9 viewport. At 375: 1 column, H1, lead, CTAs, proof stacks 1 per row.
- Motion: load floating cursor badges (`float` keyframes) in the visual; H1 shows a pill-shaped SVG displacement "lens" that sits on one word ("features") and follows the pointer along the line · scroll none in the hero · hover CTAs change background only · cursor/ambient the lens follows the cursor over the H1. Note: the lens is a glass-like refraction effect; for round 2 drop it and keep the plain type.
- Why: the split "headline left / lead + 2 CTAs right" with a numbers row under it matches "solve the problem, prove it": each service page can show 3-4 real outcomes (load time, ranking, leads) from our cases under the H1.
- Build from: reverse-engineer (reanimate) for spacing, sizes and the proof row; shadcn/ui Button x2; counters from Animate UI / Motion-Primitives "Animated number" (https://motion-primitives.com/docs/animated-number) if the numbers should count up. Skip the lens.

### Candidate 7 - Significa "Services" (same industry)
- Screenshot: screenshots/svc-hero-7.png
- Live: https://significa.co/services - selector `xpath=//h1/../..` (H1 block); service columns in the next `section` ("Our services. The full list!")
- Layout: contained, text max ~1145 px on a 1440 page with ~96 px side margins, light; a giant 3-line, 2-tone H1 (~44 px: line 1-2 ink "Custom digital products built to grow with your business.", line 3 muted grey "Strategy-led. Design-driven.") runs nearly full width; below, an "Our services. / The full list!" 2-tone H2 + lead, then 3 columns on hairlines (Strategy / Design / Development) with sub-items (Discovery, Interface, Front-end...). H1 block 0.27 viewport; first screen ~1 viewport with the columns. At 375: H1 wraps to ~8 lines, columns stack. No CTA in the first view except the nav "Get a quote".
- Motion: load none · scroll none detected · hover nav "Get a quote" pill only; no hovers in the H1 block · cursor/ambient none.
- Why: type-led, no imagery: Bricolage 800 in ink + lime for the second line ("Sites que trazem reservas. Rápidos e achados no Google.") carries the service page alone, and the hairline columns are where the 5 segment chips and the 2 CTAs go.
- Build from: static layout from shadcn/ui (Breadcrumb, Badge chips, Button x2 to add); add an entrance from Motion-Primitives "Text Effect" (https://motion-primitives.com/docs/text-effect) on the H1 lines, or scroll-craft.

### Candidate 10 - Lazarev.agency "Services" page
- Screenshot: screenshots/svc-hero-10.png
- Live: https://www.lazarev.agency/services - selector `xpath=//h1/ancestor::section[1]` (breadcrumb `.c-breadcrumbs-item`, list `.c-services__list`)
- Layout: contained, max ~1344 px; centred: breadcrumb (Home / Services) on top, small eyebrow H1 ("Product design services for AI and B2B teams"), then a big condensed statement paragraph (~40 px, 6 lines) as the lead, then a 4-column grid of small uppercase service links with an arrow icon (= chips). 1.05 viewports. At 375: 1 column, the link list runs long (2.97 viewports).
- Motion: load button/cookie CSS transitions only · scroll none · hover each service link turns green (color 0.4s cubic-bezier(0.25,1,0.5,1)) and its arrow icon slides out up-right (translate 8,-8 + fade) while a second arrow slides in (slot swap) · cursor/ambient none.
- Why: only candidate with a real breadcrumb and a dense chip grid; the chips map to our segments (restaurantes, pousadas, profissionais, agências, startups) and the green hover is our lime accent already.
- Build from: shadcn/ui Breadcrumb + Badge/links; reverse-engineer (reanimate) the arrow slot-swap hover from the live URL. Keep the chip list short (5 segments), not 60 links.

### Candidate 11 - Conversion "Consultoria em SEO" (BR, same industry)
- Screenshot: screenshots/svc-hero-11.png
- Live: https://www.conversion.com.br/seo - selector `xpath=//h1/ancestor::section[1]`
- Layout: full-bleed dark navy band, content contained to ~1276 px, one left-aligned column: small pill chip ("SEO CONSULTIVO") above a wide 2-line H1 (~44 px), a 3-line lead (~560 px), one solid CTA ("Fale com nossos consultores"); along the bottom of the band a "Nossos clientes" label + a row of client logos with arrows. 0.61 viewport. At 375: same stack, 0.83 viewport.
- Motion: load the client-logo row runs as a marquee (`marquee` keyframes on `.flex.w-max`, infinite) · scroll none · hover the CTA background, border and filter (brightness) change · cursor/ambient the logo marquee.
- Why: the same-industry Brazilian pattern the buyer already knows: chip = service name, H1 = outcome, keyword-rich pt-BR copy; the bottom strip becomes our 5 segment chips (or client names) and a second WhatsApp CTA sits next to the first.
- Build from: static layout from shadcn/ui (Badge, Button x2); the logo/segment strip from Magic UI "Marquee" (https://magicui.design/docs/components/marquee); restyle navy to graphite + lime.

## Pool

- 2 - Linear "Insights" feature page - https://linear.app/insights - screenshots/svc-hero-2.png - replaced: score 7.5 - no slot for breadcrumb or chips; the perspective scene must be rebuilt and carries the section.
- 3 - Supabase "Postgres Database" product page - https://supabase.com/database - screenshots/svc-hero-3.png - replaced: variety - same split (H1 left, lead + CTAs right) as Vercel, which scored higher (judge 8.25).
- 5 - Digital Silk "Web Design Services" - https://www.digitalsilk.com/web-design/ - screenshots/svc-hero-5.png - same industry with a real breadcrumb, but the same "text left / visual collage right" split as Webflow and busier craft; first replacement if the judge wants a same-industry pick.
- 6 - Ramotion "Web design agency" - https://www.ramotion.com/web-design/ - screenshots/svc-hero-6.png - H1 on a big purple gradient panel, one CTA; no chips or breadcrumb, gradient look fights the lime palette.
- 8 - basement.studio "Services" - https://basement.studio/services - screenshots/svc-hero-8.png - full-screen 3D room render; depends on 3D assets we cannot reproduce, no text in the first view.
- 9 - Clay "Services" - https://clay.global/services - screenshots/svc-hero-9.png - plain H1 + lead with a 3D blob image, no CTAs; template-like.
- 12 - Morphin "Beautiful layout page with pulse stripes" (premium hero) - https://morphin.dev/components/beautiful-layout-page-with-pulse-stripes - screenshots/svc-hero-12.png - SaaS home hero (big centred H1 on a pink stripe panel + stats); no breadcrumb/chips and the hot pink panel is far from the brand. Skiper UI checked too: its 4 "CrazyHero" items (skiper12 liquid sim, skiper14 ASCII, skiper36 3D, skiper39 canvas crowd) are WebGL/canvas showpieces, none is an inner-page hero.
