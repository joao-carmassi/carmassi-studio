# References: cases (home featured cases + pattern for Cases index grid)

Checked live in Chrome (~1568 px viewport), 2026-12-21. Screenshots are JPEG data saved with .png extension. Only 7 candidates screened (not 10-12): search time was spent on dead ends (Framer templates Vitrex/Refract unavailable, Moneta has no projects page). Only 1 real liquid glass example found (candidate 5, WebGL warp, partial). No candidate fully meets the "3 of 5 real glass" gate: flagged.

## Top 5

### Candidate 1 - Morphin "Stacked Scroll Cards with 3D Tilt" (premium section, PRO)
- Screenshot: screenshots/cases-1.png
- Live: https://morphin.dev/components/stacked-scroll-cards-with-3d-tilt-animation-react-gsap (demo iframe, open directly: https://cdn.morphin.dev/camellia/screens/56e3d0bb-5965-4e1d-b6c4-ae4b4ade901b/index.html) - selector `.sticky.top-sticky-offset`
- Layout: contained, 1180 px wide cards centred, each card ~1 viewport tall; stack of 5 cards, heading "What kind of website do you need" above; 1 column at all widths (card = title left + one-line description right + browser-window mockup below). Sticky top offset ~99 px.
- Motion: load none noticed · scroll each card sticks (position: sticky) and the previous card recedes with 3D tilt/narrowing and dimming as the next slides over; inner mockup content moves (floating thumbnails in the "luma" card) · hover floating "Discuss the project" pill gets a blue glow ring and an arrow appears · cursor/ambient none.
- Liquid glass: none. Why glass would go on: nav pill and the floating "Discuss the project" CTA become GlassButton over the dark mockup; case result chip as small GlassCard over the browser screenshot.
- Why: best match for "device mockups + sticky stacked cards": each case = title + one-line pitch + browser frame with the real site screenshot; 3 cases on home work as a 3-card stack.
- Build from: premium section Morphin (code is PRO, needs plan) otherwise reverse-engineer (reanimate) from the demo URL (plain sticky + transform scrub, no GSAP/ScrollTrigger globals found).

### Candidate 3 - basement.studio "Featured Projects"
- Screenshot: screenshots/cases-3.png
- Live: https://basement.studio/#:~:text=Featured%20Projects - selector: the section whose heading reads "Featured Projects" (rows `.col-span-full` with `lg:sticky`)
- Layout: full-bleed with 12 px gutters inside hairline grid; each row = media (about 58% width, 790 px tall at 1440) + right column (one-sentence pitch top-left, client name top-right, service tags bottom-left); 1 column stacked at mobile (lg breakpoint). Hairlines separate rows, nothing else on the edges.
- Motion: load none · scroll rows are sticky (lg:sticky), next row slides over · hover pointer turns into a "[View Project]" label and the media swaps from the still logo/animation to a photographic video frame · cursor/ambient custom cursor label; a looping dither animation in the idle media.
- Liquid glass: none. Why glass would go on: the "[View Project]" cursor label as a small glass pill, tags as GlassBadge over the media.
- Why: closest to "client + one-line pitch + tags + link" structure; maps to client name, segment tag row (restaurant, pousada...), and a result line instead of services.
- Build from: reverse-engineer (reanimate) from live URL (sticky rows, cursor label, hover media swap); image/video via real case screenshots.

### Candidate 4 - Locomotive "Featured work"
- Screenshot: screenshots/cases-4.png
- Live: https://www.locomotive.ca/en#:~:text=Featured%20work - selector: the list under `h2` "Featured work" (h3 per client)
- Layout: full-bleed text list with 26 px side margins; each row is one client name in a condensed serif at ~110 px with a hairline between; rows ~160 px tall at 1440; list continues to an "All Work" link. Single column at all widths.
- Motion: load none · scroll none beyond normal · hover a small image (about 130 x 90) opens inline inside the title (pushes the words apart: "The [img] Drake Hotel") following the cursor row; the row line greys · cursor/ambient none.
- Liquid glass: none. Why glass would go on: tabs (restaurant/pousada/profissional) as GlassTabs above the list; no other glass.
- Why: strongest pattern for the Cases index grid as a filterable list; very light and fast; lacks problem/solution/result, so add one line under each name.
- Build from: reverse-engineer (reanimate) hover image-in-title; static list from shadcn.

### Candidate 5 - Morphin "Liquid Glass Carousel" (premium section, PRO)
- Screenshot: screenshots/cases-5.png
- Live: https://morphin.dev/components/liquid-glass-carousel-gsap-react (demo: https://cdn.morphin.dev/camellia/screens/05eb4b8c-e975-4d73-8c11-98139614391b/index.html) - selector `canvas` (1 WebGL canvas, full viewport)
- Layout: full-bleed 100vw x 100vh dark stage; 3 images visible with 2 half-cropped at the edges; title bottom-left (small kicker above, ~48 px title), counter "04 / 07" bottom-right with dash progress. Same at 375 (images reduce).
- Motion: load none noticed · scroll none (page height = 1 viewport) · drag/swipe moves the strip, images curve and warp toward the edges like a lens, titles change · hover cursor pointer; cursor/ambient none.
- Liquid glass: real, partial (WebGL warp at the strip edges: images bend and take a warm rim); not the library's glass. Liquid Glass UI cannot do a full-canvas strip: use only its controls (counter, arrows) in GlassButton/GlassTabs over this idea.
- Why: the "horizontal scroll gallery with glass over imagery" idea for the case covers; fits one case per slide with the client name as title.
- Build from: carousel = shadcn/ui Carousel only; take the timing/easing/sizes from the demo via reanimate; the bend as optional enhancement. Premium Morphin code is PRO.

### Candidate 6 - Skiper UI "Hover expand" (skiper35)
- Screenshot: screenshots/cases-6.png
- Live: https://skiper-ui.com/v1/skiper35 - selector: the flex row of vertical columns inside the demo frame
- Layout: contained in a full-height demo panel; 17 vertical columns with rotated names, 1 expanded column ~200 px wide with image and the year ("2022-2023") rotated; columns separated by hairlines. At 375 px it would need a horizontal fallback (rotate to rows).
- Motion: load none · scroll none · hover column widens and the image reveals while the others slide aside (spring); the label stays rotated · cursor/ambient none.
- Liquid glass: none. Why glass would go on: the expanded column could hold a GlassCard with the problem/solution/result lines over the image.
- Why: hover-reveal card that holds more in less space; good for the 3 featured on desktop where each case expands to show its result line.
- Build from: premium section Skiper UI (shadcn CLI: `pnpm dlx shadcn add @skiper-ui/skiper35`), otherwise reverse-engineer (reanimate).

## Pool

- 2 - Skiper UI "Projects Showcase" - https://skiper-ui.com/v1/skiper80 - screenshots/cases-2.png - why not top 5: list on the right, small 170 px thumbnail top-left; too small to carry a screenshot and no text per case.
- 7 - Halo (21st.dev liquid template), glass feature cards over mesh blobs - https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/#features - screenshots/cases-7.png - why not top 5: feature cards, not cases; cards looked frosted (translucent, not clearly refracting); useful as the glass-card-over-backdrop reference for the case card.
- Morphin "Viscose Carousel Interactive Portfolio Gallery" (https://morphin.dev/components/viscose-carousel-interactive-portfolio-gallery) - not screenshotted, not inspected.
- Moneta, Vitrex, Refract (Framer): no usable cases section / template unavailable.
