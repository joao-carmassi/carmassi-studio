# References: svc-entregaveis (service page "what you get")

Round 2 (no liquid glass). Checked live with headless Playwright (Chromium, 1440 x 900 and 375 x 812), 2026-12-22. All from inner service / product pages.

What the section must hold: 6 deliverables, each with a short "why", optionally an image or a screen of a real case.

## Top 5

### Candidate 1 - Webflow "All the power you need, without plugins" (SEO feature page)
- Screenshot: screenshots/svc-entregaveis-1.png (+ svc-entregaveis-1.webm)
- Live: https://webflow.com/feature/seo#learn-more - selector `#learn-more` (rows `#schema`, `#auto-seo-2`, `#easy-sitemap`... `.row-component`, image `.sticky-img_link_wrap`)
- Layout: contained, rows max 1296 px; intro H2 + lead on top, then one row per deliverable (~720 px each): text left (~520 px: H3 + 2-line why + small link), product screen right (~527 x 612) that stays in place while the rows pass; 4.5 viewports for the whole block. At 375: 1 column, each row text then image, 4.3 viewports.
- Motion: load heading/paragraph scale-in (GSAP + SplitText) · scroll the right image stays put while the text rows scroll by and the screen swaps per row with a `clip-path` wipe (0.45s cubic-bezier(0.77,0,0.175,1)) + opacity 0.3s (GSAP ScrollTrigger) · hover row links only · cursor/ambient none.
- Why: best fit for "each deliverable + a screen of a real case": 6 rows (site that loads in under 2 s, Google Business setup, schema...) each swapping to a real client screenshot. Clear, calm, conversion-focused.
- Build from: reverse-engineer (reanimate) the sticky-media + clip-path swap from the live URL (GSAP ScrollTrigger); text rows from shadcn/ui primitives; at 375 drop the sticky.

### Candidate 2 - Netguru "Web development services for every part of your build"
- Screenshot: screenshots/svc-entregaveis-2.png
- Live: https://www.netguru.com/services/web-development#next-section - selector `#next-section` (tiles `a.tile`)
- Layout: contained, max 1240 px; header row = H2 left + lead right; below a 3-column grid of exactly 6 tiles (icon, H3, 3-line why, arrow) with columns offset vertically (staggered: col 2 starts ~50 px lower, col 3 ~100 px lower). 1.26 viewports. At 375: tiles in a single sideways row (scroll-x carousel), 0.83 viewport.
- Motion: load none · scroll the 6 tiles parallax at different speeds per column (`translateY` driven by scroll, background and wrapper too) so the stagger shifts as you scroll · hover the tile nudges (translateY change) and its arrow icon slides 7 px right · cursor/ambient none.
- Why: exactly 6 deliverables with a short why each, and the staggered parallax gives life without media; same industry (dev agency) and plain structure that fits light and dark.
- Build from: reverse-engineer (reanimate) the column parallax + arrow nudge; cards from shadcn/ui Card; mobile row = shadcn/ui Carousel.

### Candidate 5 - Supabase "Everything you need from your database" (Database product page)
- Screenshot: screenshots/svc-entregaveis-5.png
- Live: https://supabase.com/database#features - selector `section#features`
- Layout: contained, max 1280 px, framed by hairline borders (border-top on every section, grid lines on the card edges); header = H2 left + lead right; then 3 tall cards in a row (illustration top: line-art elephant, code snippet, chat bubble; caption bottom: bold one-liner + grey why). 0.88 viewport. At 375: 1 column, 2.1 viewports.
- Motion: load the illustrations fade in, SVG lines with a looping dash flow (`rlDashFlow`, infinite) · scroll none · hover none on the cards · cursor/ambient the looping line animation.
- Why: the hairline-grid look carries the "precise, technical studio" tone with almost no imagery; 2 rows of 3 = our 6 deliverables, each card holding a mini UI (PageSpeed score, form, WhatsApp bubble) drawn in lime on graphite.
- Build from: shadcn/ui Card in a CSS grid with border lines; the dash-flow loop via reanimate (SVG stroke-dashoffset keyframes) or Animate UI background; mini UIs drawn by us.

### Candidate 4 - Significa "Deliverables." (same industry)
- Screenshot: screenshots/svc-entregaveis-4.png
- Live: https://significa.co/services#:~:text=Deliverables. - selector `xpath=//h2[contains(.,'Deliverables.')]/ancestor::section[1]`
- Layout: contained, light; 2 parts: left a sticky heading ("Deliverables." in grey + "Including but not limited to." in ink, ~48 px) that stays while the list scrolls; right a 2-column grid (gap-x 160 px, gap-y 64 px, content ~633 px wide) of deliverables, each a 2-tone pair: bold title in ink + 2-3 line why in grey at the same size (~20 px), then a small outline "See more" pill linking to the detail page. 1.18 viewports. At 375: 1 column, heading on top (not sticky), 2.1 viewports.
- Motion: load none · scroll the left heading is sticky while the right grid scrolls (3 non-uniform moves) · hover "See more" pills gain a shadow + border change · cursor/ambient none.
- Why: type-led and calm: 6 deliverables as "title + why" pairs fit our copy exactly, and "See more" links to the matching case or blog post; 2-tone ink/grey becomes ink/lime in dark mode.
- Build from: static layout from shadcn/ui (Button variant outline for "See more", CSS sticky); add a stagger-in with Motion-Primitives "In View" (https://motion-primitives.com/docs/in-view) or scroll-craft.

### Candidate 3 - Digital Silk "What Is Included in Every Web Design Project" (same industry)
- Screenshot: screenshots/svc-entregaveis-3.png
- Live: https://www.digitalsilk.com/web-design/#:~:text=What%20Is%20Included%20in%20Every%20Web%20Design%20Project - selector `xpath=//h2[contains(.,'What Is Included in Every')]/ancestor::*[3]` (grid `.ds-row`)
- Layout: contained, max ~1164 px, centred kicker ("WHAT YOU RECEIVE") + 2-line H2; then a 2-col row of cards: a light card "Project Deliverables" with a 10-item checklist (check icon + bold lead-in + short why), and a dark navy card "After Launch" with a one-line intro and 4 checklist items (handover document, recorded training, warranty period, ongoing support). 1.02 viewports. At 375: cards stack, 1.6 viewports.
- Motion: load none in this block (the page runs list/tab keyframes elsewhere: `ds_list_v1_*`, `tabs-animation`) · scroll none · hover none on checklist items · cursor/ambient none.
- Why: the best "what you get" content pattern: 6 deliverables in the light card, and a second dark card for "after launch" (support, training, handover) - the reassurance small businesses ask about, which no other candidate covers.
- Build from: static layout from shadcn/ui (Card x2, lucide Check icons); a stagger-in from Motion-Primitives "In View" (https://motion-primitives.com/docs/in-view). Restyle the navy/purple to graphite + lime.

## Pool

- 8 - Linear "Tech specs" (Insights feature page) - https://linear.app/insights#:~:text=Tech%20specs - screenshots/svc-entregaveis-8.png - replaced: score 7.75 - closed rows show no why; reads like a spec sheet.
- 7 - Ramotion "What your website can do" (Web design service page) - https://www.ramotion.com/web-design/#:~:text=What%20your%20website%20can%20do - screenshots/svc-entregaveis-7.png - replaced: variety - same 3x2 title + why grid as Netguru, which scored higher (judge 8.75).
- 6 - basement.studio "Services" grid - https://basement.studio/services - screenshots/svc-entregaveis-6.png - 4 big text blocks on black, strong type but only 4 items, no why/media split.
- 9 - Vercel "Run web applications on managed compute" - https://vercel.com/for/web-apps - screenshots/svc-entregaveis-9.png - sticky heading left + scrolling illustrated cards right; same sticky-split idea as Webflow (counts as one for variety).
- 10 - thoughtbot "All services" - https://thoughtbot.com/services - screenshots/svc-entregaveis-10.png - 3 columns of link lists on dark brown; a sitemap, not deliverables.
- 11 - Skiper UI skiper104 "Scroll reveal grid cards" (premium) - https://skiper-ui.com/v1/skiper104 - screenshots/svc-entregaveis-11.png - image cards that reveal on scroll; demo is image-only (no text slot), better for galleries than deliverables.
- 12 - Morphin "Animated Feature Cards" (premium) - https://morphin.dev/components/animated-feature-cards-for-react-tailwind-framer-motion - screenshots/svc-entregaveis-12.png - 2x2 feature cards with animated mini UIs (Framer Motion); SaaS-generic purple; second choice if we want animated mini UIs inside Supabase-style cards.
