# References: process ("Como funciona", home + service pages)

Method note: browser shared with 3 other agents; several calls failed or were blocked, galleries (Land-book URL guess, DuckDuckGo) gave nothing usable, so the pool came from Skiper UI, Morphin, the Halo glass template and known sites. Pool = 10 (9 sites/libraries). Screenshots at 1568 px wide viewport, some Skiper/Morphin shots at reduced scale. Hover facts marked "not verified" were not observed. Treat as thinner than ideal.

Liquid glass count: only 1 real liquid glass example in the top 5 (candidate 1, Halo). A second real glass piece (Morphin "Liquid Glass Carousel", pool 5) is from the same site as candidate 2 and shows a carousel, not a process. Candidates 2-5 are non-glass; each `why` says how glass goes on them.

## Top 5

### Candidate 1 - Halo (21st.dev "Liquid" template, live preview)
- Screenshot: screenshots/process-3.png (3 glass cards over a giant ghost word, between hero blocks and pricing)
- Live: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/ - no id on the section (5th `<section>`, about 3443 px down; the next one is `#pricing`). Use `#pricing` and scroll up one screen, or selector `section.relative.overflow-hidden.py-24` (the 3-card row, 360 px tall).
- Layout: contained, three equal glass cards in one row about 366 x 168 px, radius 30 px, gap about 16 px, centred (about 930 px wide) at 1440. 375 px not verified (assume stack to 1 column). Eyebrow-free: big number + one-line label per card. The same section pattern (heading, then a 3-column row) repeats in `#features`, `#pricing`.
- Motion: load none seen · scroll: giant ghost words ("calm", "clear", "flow", "think") and colour blobs drift behind the cards, so the glass refracts changing content · hover: cards use `transition: all`; lift/swell not verified in this section (features cards lift `translateY(-4px)`, 500 ms) · cursor/ambient: draggable lens, theme-colour dock, blobs looping.
- Liquid glass: real. Each card has `backdrop-filter: url(#lgrp) blur(1.5px) saturate(1.5) brightness(1.03)` (SVG displacement filter); rim bends the ghost letters behind it. Chromium-only, frosted fallback elsewhere.
- Why: three glass cards in a row map to three steps (Conversa / Plano / Construção) or to "o que você recebe": the big figure becomes "1", "2", "3" or "dia 1", "semana 1", with a one-line label. Needs a 4th card or a 2x2 for four steps. Swap pastel blobs for graphite and lime blobs; keep text on glass graphite or white, check both themes.
- Build from: reverse-engineer (reanimate) the backdrop drift and card row; glass from Liquid Glass UI `GlassCard` (`live` only if the backdrop moves).

### Candidate 2 - Morphin "Stacked Scroll Cards with 3D Tilt" (premium section)
- Screenshot: screenshots/process-4.png (cards "Landing Page" and "Corporate Website" stacking)
- Live: https://morphin.dev/components/stacked-scroll-cards-with-3d-tilt-animation-react-gsap - selector: the demo canvas (rendered in an iframe from `cdn.morphin.dev/camellia/...`, class names not read)
- Layout: contained, one column of wide cards about 925 px wide (radius about 20 px), each with a big title top-left, a one-line description top-right and a browser-window image below; cards stack and the earlier ones recede (smaller, tilted). Demo frame about 1425 px wide. 375 px: not verified (title above description, image full width).
- Motion: load none · scroll: each card pins and the next card slides over it; earlier cards scale down and tilt in 3D, dimming as they go (GSAP ScrollTrigger by name) · hover: a pill button "Discuss the project" at the card bottom has an orbiting blue glow; other hover not verified · cursor/ambient: none.
- Liquid glass: none (dark flat cards). Glass goes on the CTA pill (`GlassButton`) and on a small step-number badge (`GlassBadge`); backdrop for glass would be the lime/graphite blobs behind the stack.
- Why: one stacked card per step, with title ("Conversa"), time frame as the right-hand text and a visual below; the pile gives a sense of progress without a long page. Four cards fit four steps exactly.
- Build from: premium section Morphin (code in the paid plan; reverse-engineer from the demo with reanimate if not unlocked). Motion by reanimate.

### Candidate 3 - Skiper UI "Svg follow scroll" (skiper19)
- Screenshot: screenshots/process-2.png
- Live: https://skiper-ui.com/v1/skiper19 - selector: the scroll container `div` (scrollHeight about 3357 px over a 869 px view) holding a sticky SVG path and the big heading
- Layout: full-bleed, off-white (#FAFDEE-like) ground, giant centred headline (about 100 px, 3 lines) with a thick lime stroke (about 18 px wide) looping around and behind it at the right; section is about 3.9 viewports of scroll. 375 px not verified.
- Motion: load: none · scroll: the stroke draws itself along its path as the page scrolls (scrubbed progress line) · hover: none seen · cursor/ambient: none.
- Liquid glass: none. The lime stroke is exactly the brand lime, so it can run through the steps as the progress line. Glass goes on a small card or badge sitting on the stroke at each step, with the line passing behind it and bending at the rim.
- Why: a scroll-scrubbed lime line that connects Conversa, Plano, Construção, Lançamento e medição, with the step cards pinned on it. Lime on graphite or off-white is already the palette.
- Build from: premium section Skiper UI https://skiper-ui.com/v1/skiper19 (free component, shadcn CLI `@skiper-ui/skiper19`); path replaced with a custom SVG path through the 4 steps. Motion by reanimate if the demo code differs.

### Candidate 4 - Linear (home, "Intake - Plan - Build - Review")
- Screenshot: screenshots/process-7.png
- Live: https://linear.app/#:~:text=Structured%20context%20for%20your%20software%20factory - selector: heading block at about 1688 px and the 4-box row at about 1868 px (no section id)
- Layout: contained, about 1100 px wide (boxes from x=228 to x=1330 at 1568). Row of four equal outlined boxes (icon + label) joined by arrow connectors, with L-shaped lines dropping into a 3-column card grid below (each card: small visual, bold lead word + one sentence + arrow button). Section about 1 viewport. 375 px not verified (boxes would stack).
- Motion: load none seen · scroll: not verified beyond the card visuals fading in · hover: not verified (the arrow buttons suggest a state change) · cursor/ambient: faint ambient animation inside the card visuals (icon grid, document stack), not verified in detail.
- Liquid glass: none (hairline dark cards). Glass goes on the 4 step chips as `GlassTabs` (the active step swells) over a graphite backdrop with lime glow behind the connector lines.
- Why: the clearest four-step flow in the pool: four labelled boxes, connectors, and a row of "what you get" cards below, which is the same two-part content (steps + o que você recebe). Ruled-grid look matches the studio.
- Build from: reverse-engineer (reanimate) for the connectors and card visuals; shadcn Card/Tabs for structure.

### Candidate 5 - UpSites (BR web agency, "Como contratar seu novo site")
- Screenshot: screenshots/process-6.png
- Live: https://upsites.digital/#como-funciona - selector `#como-funciona`
- Layout: contained, about 930 px wide, three white cards in a row (icon, bold title, 3-line text), radius about 14 px, straddling a light/dark band edge. A second block "Como funciona nosso processo" and "O que sua empresa recebe durante o projeto" sit lower in `main` (about 4176 and 10908 px). 1 column at 375 (not verified).
- Motion: load none · scroll: cards seem static (not verified) · hover: not verified · cursor/ambient: starry decorations on the dark band.
- Liquid glass: none. Glass goes on the three cards as `GlassCard` over a lime and graphite blob backdrop, and on the CTA.
- Why: same industry, same market (Brazil). Shows the industry pattern directly: 3 steps, then a separate "o que você recebe" block, in Portuguese. Static, so a safe baseline for the page.
- Build from: static: shadcn Card; motion from a small animated component (Animate UI) per the skill, or scroll-craft only if none fits.

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 1 | Skiper UI "Card stack scroll" (skiper16) | https://skiper-ui.com/v1/skiper16 | screenshots/process-1.png | Same stacked-card idea as Morphin (candidate 2), photo cards only, no text slots |
| 5 | Morphin "Liquid Glass Carousel" | https://morphin.dev/components/liquid-glass-carousel-gsap-react | screenshots/process-5.png | Real liquid glass (side slides bend at the rim) but a photo carousel, not a process; same site as candidate 2. Possible for the 4 steps as a shadcn Carousel if glass is wanted |
| 8 | Skiper UI "Card stack with gsap and rotate" (skiper17) | https://skiper-ui.com/v1/skiper17 | screenshots/process-8.png | Full-screen photo cards rotating in; same pattern as candidate 2 |
| 9 | Skiper UI "Scroll progress 001" (skiper89) | https://skiper-ui.com/v1/skiper89 | screenshots/process-9.png | Only a circular scroll indicator, no step content; the line idea is covered by candidate 3 |
| 10 | Cuberto "Why Cuberto" | https://www.cuberto.com | screenshots/process-10.png | Stat cards (15+ years, awards) fading in, no steps; screenshot caught mid-animation |

Not shot: Skiper "Scroll reveal grid cards" (skiper104, blank until scrolled), "Timeline calendar" (skiper74, stuck on "Loading component"), "Scroll progress 002" (skiper94, side counter only). Thoughtbot, Clay, Moneta, Refract (Framer): opened, no process section.
