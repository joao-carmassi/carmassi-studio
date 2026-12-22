# References: problems ("Problems we solve", home)

Method note: the pool is smaller than the 10-12 asked. The browser is shared with 3 other agents and most calls needed a retry, so the research was cut short. Pool seen: 8 sites, 5 kept. Candidates 1-5 were opened live. Hover facts marked "not verified" were not observed. A judge should treat this file as thinner than the other sections.

Liquid glass count: only 1 real liquid glass example found (candidate 1). Candidates 2-5 are non-glass; each `why` says how glass goes on it.

## Top 5

### Candidate 1 - Halo (21st.dev "Liquid" template, live preview)
- Screenshot: screenshots/problems-1.png
- Live: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/#features - selector `#features` (cards: `#features h3` parent, class `group h-full p-7 text-on-glass`)
- Layout: contained, content about 970 px wide centred (3 columns x 2 rows at 1440, cards about 380 x 220 px, radius 30 px). 1 column at 375 (not verified, from the 3-col grid). Section height about 1030 px (1.3 viewports). Eyebrow label, 2-line heading, one-line subline above the grid.
- Motion: load none seen · scroll: backdrop (ghost words "calm / flow / think", colour blobs, floating shapes) drifts behind the cards while scrolling · hover: card lifts `translateY(-4px)`, 500 ms `cubic-bezier(0.4,0,0.2,1)`; no other change seen · cursor/ambient: draggable lens and a theme-colour dock sit nearby, blobs and ghost words loop slowly.
- Liquid glass: real. Each card has `backdrop-filter: url(#lgr5) blur(1.5px) saturate(1.5) brightness(1.03)` with 35 SVG displacement filters on the page; rim bends the ghost words behind it. Chromium-only, frosted fallback elsewhere.
- Why: 6 cards = 4-6 problems. Icon + title + one line maps to "problem in client words + one line + link". The glass cards on a gradient backdrop are the exact look the direction asks for. Swap pastel blobs for graphite + lime blobs; keep text on cards graphite/white and check contrast in both themes.
- Build from: reverse-engineer (reanimate) the grid and backdrop drift; glass from Liquid Glass UI `GlassCard` (small cards over colour; `live` only if the backdrop moves).

### Candidate 2 - Morphin "Animated Expandable Card Stack" (premium section)
- Screenshot: screenshots/problems-4.png (unfolded). Collapsed state: seen as a 6-layer stack with one card on top and the hint "CLICK THE STACK TO UNFOLD".
- Live: https://morphin.dev/components/animated-expandable-card-stack - selector: the demo canvas in the page's main frame (class names not read)
- Layout: contained single column, about 395 px wide rows (about 75 px tall, radius about 14 px), centred; unfolded stack about 580 px tall. Row = thumbnail + small label + title + chevron. 1 column at every width.
- Motion: load: stack rests in a collapsed pile · scroll: none · hover: row gets a lighter border and the chevron brightens · click: stack unfolds into the list (staggered), a row expands · cursor/ambient: none.
- Liquid glass: none. Dark flat cards. Glass would go on the stack's rows as `GlassCard` or a `GlassAccordion` item, over a lime/graphite blob backdrop; the thumbnail swaps for a problem icon.
- Why: a stack that opens into a list of "problems" is a different pattern from a grid. Each row can read as a client sentence ("ninguem acha minha pousada no Google") and expand to the answer + a link to the service.
- Build from: premium section Morphin https://morphin.dev/components/animated-expandable-card-stack (code is behind the Pro plan: reverse-engineer from the demo if not unlocked). Motion by reanimate.

### Candidate 3 - Skiper UI "Hover expand" (skiper35)
- Screenshot: screenshots/problems-3.png
- Live: https://skiper-ui.com/v1/skiper35 - selector: the full-viewport rail list (class names not read)
- Layout: full-bleed, one viewport tall; a row of about 15 vertical rails separated by hairlines. At rest each rail is about 52 px wide with rotated text; the hovered rail grows to about 290 px with a photo and a rotated year. 375 px: not verified (rails would need to become a stacked accordion).
- Motion: load none · scroll none · hover: the rail under the pointer expands, neighbours squeeze and the photo reveals; the expanded rail follows the cursor from one rail to the next · cursor/ambient: none.
- Liquid glass: none. Flat dark with hairlines. Glass would go on the expanded rail's content card and the CTA inside it; the page-level backdrop must carry lime/graphite colour for the glass to bend.
- Why: 4-6 problems as rails ("Nao me acham" / "Site lento" / "Sem portfolio"...), hover or tap reveals the solution + link. It is a bold alternative to a card grid and fits the ruled, hairline direction of style 2.
- Build from: premium section Skiper UI https://skiper-ui.com/v1/skiper35 (shadcn CLI `@skiper-ui/skiper35`, as shown on the page). Mobile: turn the rails into a vertical accordion.

### Candidate 4 - Single Grain, "Built for How Buyers Find You Now" (SEO agency, same industry)
- Screenshot: screenshots/problems-5.png
- Live: https://www.singlegrain.com/#:~:text=Built%20for%20How%20Buyers%20Find%20You%20Now - selector `.services-grid` (inside `#content`)
- Layout: contained, grid about 940 px wide, 3 columns x 2 rows at 1440, cards about 300 x 385 px, white cards on light grey, radius 0-8 px. Section about 1000 px (1.3 viewports). Eyebrow pill, heading with bold keyword, subline above. 375 px: not verified.
- Motion: load none seen · scroll none seen · hover: cursor placed on a card, no visible change recorded (not verified; the buttons are the only evident targets) · cursor/ambient none.
- Liquid glass: none. Plain white cards. Glass goes on the "See ..." buttons, and the cards could become `GlassCard` over a coloured backdrop (see candidate 1).
- Why: card = framed claim of the buyer's changed reality + what is done + link button to the service page. It is the closest copy pattern to "Problems we solve" in the target industry (heading names the problem, each card names it in the buyer's words). Static baseline.
- Build from: shadcn/ui Card + Button; a reveal-on-scroll from a small animated component (Animate UI) if wanted. No reanimate needed.

### Candidate 5 - Liquid Glass UI docs, hairline grid + component chips (liquidglass.onemorethink.dev)
- Screenshot: screenshots/problems-2.png
- Live: https://liquidglass.onemorethink.dev/#:~:text=The%20components. - selector: the second `section` under the hero (heading "The components.")
- Layout: contained about 1080 px between crop-mark guide lines, centred statement (3 lines, about 36 px) above a wrapped row of text chips, then a hairline-ruled strip of 5 equal cells (each about 216 px). Section about 530 px. 375 px: not verified.
- Motion: load none seen · scroll none seen · hover: not verified · cursor/ambient: the page's pill nav stays glass over scrolling content, WebGL glass idles when still.
- Liquid glass: none in this section (flat black). The nav pill on the same page is the library's real glass, but over a flat backdrop it reads grey. Use it for the pattern: chips as the problem selector, glass on the active chip.
- Why: a centred sentence, a row of chips, a ruled grid below. As a problem selector: chips (the client's phrases) swap the answer panel below (`GlassTabs`). The ruled cells give the "answer" a structured place.
- Build from: shadcn/ui + Liquid Glass UI `GlassTabs` for the chips; ruled grid and crop marks by reanimate. Note: the exact chip interaction (selected state) was not inspected.

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 6 | Basecamp | https://basecamp.com | none | headings read: customer stories and demo, no problem section |
| 7 | Contentsquare / Hotjar | https://contentsquare.com/hotjar/ | none | headings read: generic feature blocks and FAQ, no problem to solution |
| 8 | UpSites (BR) | https://upsites.digital | none | headings read: process, portfolio and site types; the "does your site keep up" block from the industry scan is no longer there |
| 9 | Nectafy | https://www.nectafy.com | none | "The opportunity" section is text only, no layout to borrow |
| 10 | Morphin "Liquid Glass Carousel" | https://morphin.dev | none | PRO and a carousel: one section rather than a problem list; not opened |
| 11 | Landbook "Value proposition" gallery | https://land-book.com/sections/value-proposition | none | a gallery, not a site; examples like "Spend on AI keeps growing" are dark statement sections, not opened live |

## Gaps
- Only 1 real liquid glass example found. Candidate 1 is the one. No agency or service-business site with refracting glass cards in a problem section was found.
- Not found: an interactive problem selector (chips or tabs that swap the answer), a before/after toggle, or a "sound familiar?" section on a live site. Candidate 5 and Morphin/Skiper pieces are the nearest; a judge or the next round should search again for these.
- Pool is 11 entries, not 10-12 of live-checked sites. Only 5 were opened live.
