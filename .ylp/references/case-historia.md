# References: case-historia (case study story)

Round 2 (no liquid glass). Checked live with headless Playwright (Chromium, 1440 x 900 and 375 x 812), 2026-12-22. All are the story part of real case-study pages (below the hero).

What the section must hold: Problem -> Solution -> Result -> What was done (tags), with images of the client's site.

## Top 5

### Candidate 3 - Halo Lab "Found Your Place" (Challenge / Our process / Results)
- Screenshot: screenshots/case-historia-3.png (+ case-historia-3.webm)
- Live: https://www.halo-lab.com/projects/found-your-place#case-challenge - selector `section.section.overflow-clip` (anchors `#case-challenge`, `#case-our-process`, `#case-results`; steps `section.project-new__sticky-section`)
- Layout: contained, max 1299 px, light; "Challenge": label left (~390 px column) + paragraph right, then a wide photo with a floating chip ("A clearer path home"); "Our process": one `sticky-section` per workstream (Branding, Website design, Website development, Marketing materials), each a 2-col grid: sticky left column (388 px, top 79 px) with the stage title and a numbered step list ("01 · Brand research", "02 · Logo design"...) each with bullet sub-items, right column with large images that scroll past; "Results" at the end. 10.9 viewports. At 375: 1 column, no sticky.
- Motion: load CTA glow ring spin, custom cursor fades in · scroll Lenis smooth scroll; left column pinned (sticky) while images scroll; a `case-stage-preview` thumbnail is sticky too (534 elements move against the page) · hover each numbered step turns blue (colour + border) and nudges (transform, width) · cursor/ambient custom cursor follower.
- Why: the full Problem -> what we did (numbered steps = our "what was done" tags) -> Result arc in one block, with the step list pinned next to real site screens: our cases read the same way (problem, 3-4 steps, result).
- Build from: reverse-engineer (reanimate) the sticky step column + image scroll and the step hover; Lenis optional; step list from shadcn/ui primitives.

### Candidate 1 - thoughtbot "CloseKnit Health" (The Result / challenge / What We Did) - same industry
- Screenshot: screenshots/case-historia-1.png
- Live: https://thoughtbot.com/case-studies/closeknit-health#the-result - selectors `#the-result`, `#how-do-you-create-a-product-that-can-handle-multiple-integrations-and-bring-it-to-market-fast`, `#what-we-did`
- Layout: contained, text column ~666 px on a 1368 px 12-col `text-and-image-grid`; dark brown bands alternate with full-width image sections: "The Result" (H3 + paragraph) -> a strip of app screens overflowing the edges (full-bleed, cropped left and right) -> the challenge as a question heading ("How do you create a product that...") -> "What We Did" text + image/video. Each text band ~0.5-0.7 viewport, image bands ~1 viewport. At 375: 1 column, 0.96 viewport per band.
- Motion: load none · scroll a small fade on enter (1 element) · hover only the video Unmute / Pause buttons (colour + border) · cursor/ambient 4 muted looping videos of the product.
- Why: same industry and the exact chapter names we need (Result, the problem framed as a question, What We Did); calm, text-first, lets the screens carry the proof - easy in pt/en/es.
- Build from: static layout from shadcn/ui; motion from Motion-Primitives "In View" (https://motion-primitives.com/docs/in-view) for the band fades; the edge-to-edge screen strip as a CSS overflow row (or shadcn/ui Carousel if it should scroll).

### Candidate 2 - Digital Silk "Royal Business Bank" (The Challenge / The Solution) - same industry
- Screenshot: screenshots/case-historia-2.png
- Live: https://www.digitalsilk.com/case-studies/royal-business-bank/#:~:text=The%20Challenge - selector `xpath=//h2[contains(.,'The Challenge')]/ancestor::section[1]` (items `h3.dst-accordion__question`, media `.dst-accordion__media`); "The Solution" list right after (`h3.dst-list__title`)
- Layout: contained, max ~1164 px; H2 "The Challenge" centred, then 2 columns: accordion of 4 problems left ("Behind Competitors In Search", "Short Visits, Shallow Exploration"...), a sticky media panel right (556 px) with the site screen for the open item; "The Solution" follows as a numbered list of 8 fixes with a site image per item; results numbers in the page hero. 1.04 viewports for the challenge block. At 375: 1 column, 0.64 viewport.
- Motion: load a `glow` animation on highlighted words · scroll the media panel is sticky · click an accordion item opens it (69 -> 186 px) to show the 1-2 sentence explanation and swaps the image · hover none on the image · cursor/ambient one video on the page.
- Why: the most literal Problem -> Solution mapping (each problem = one accordion item, each solution answers one), written for SEO ("Behind competitors in search") - our cases have the same kind of problems (nobody finds the pousada on Google, slow site).
- Build from: shadcn/ui Accordion + a sticky image panel; reverse-engineer (reanimate) the image swap on open; restyle (their purple/blue craft is dated).

### Candidate 6 - Metalab "Midjourney" Outcomes
- Screenshot: screenshots/case-historia-6.png (+ case-historia-6.webm)
- Live: https://www.metalab.com/work/midjourney#midjourney-outcomes - selector `#midjourney-outcomes` (rows `.StatRows_inner`)
- Layout: full-bleed black band, content max ~1156 px on a 12-col grid: "Outcomes" label left + a one-sentence result right, then 3 stat rows separated by hairlines: a large serif number (~48 px: "6", "10k+", "20M+") aligned to the centre line and a small label beside it ("Months of collaboration", "Users impacted"). 1.16 viewports. At 375: same rows, 1.39 viewports. The story above uses section pairs (`#midjourney-vision` text, then `#midjourney-vision-visuals-1` full-width visuals).
- Motion: load none · scroll Lenis smooth scroll; no counters detected headless · hover none on the rows (site-wide custom cursor stays) · cursor/ambient custom cursor (`Cursor_Cursor` follower, body `cursor: none`), 11 looping videos on the page.
- Why: the Result chapter at its cleanest: 3 big honest numbers with hairlines, which suits Bricolage 800 numerals in lime on graphite; the text-band + full-width visuals rhythm above it is our Problem/Solution pattern.
- Build from: reverse-engineer (reanimate) the stat-row grid and the custom cursor; numbers can count up with Motion-Primitives "Animated number" (https://motion-primitives.com/docs/animated-number).

### Candidate 7 - Locomotive "FinalFinal" (Context / Approach chapters)
- Screenshot: screenshots/case-historia-7.png (+ case-historia-7.webm)
- Live: https://locomotive.ca/en/work/finalfinal#:~:text=Context - selector `xpath=//h2[contains(.,'Context')]/ancestor::*[4]` (chapter labels `h2.c-section-overline_title`: About, Context, Approach, Credits)
- Layout: contained, max 1360 px on a 4-col grid (`.o-grid.-col-4`), light, Lenis smooth scroll; each chapter: a small overline label in column 1 ("Context"), a large paragraph (~22 px, ~12 lines) in columns 3-4; then 2-up site images (a desktop crop and a phone screen) under it, edge to edge of the grid. Text band 0.36 viewport + image row ~0.8 viewport per chapter. At 375: label above the text, still a 4-col grid, 0.43 viewport per band.
- Motion: load none · scroll Lenis smooth scroll; images fade in as they enter (opacity 0 -> 1) · hover none on text or images · cursor/ambient one looping video on the page.
- Why: an editorial, non-sticky chapter rhythm: rename the labels Problema / Solução / Resultado / O que foi feito and each gets one paragraph + 2 real screens (desktop + mobile) of the client site.
- Build from: static layout from shadcn/ui; motion from Motion-Primitives "In View" (https://motion-primitives.com/docs/in-view) for the image fade-ins; Lenis optional.

## Pool

- 10 - Supabase "Dreambase" story body - https://supabase.com/customers/dreambase#two-product-people-who-were-tired-of-asking-for-data - screenshots/case-historia-10.png - replaced: variety - same sticky-left-column + scrolling-right split as Halo Lab, which scored higher (judge 8.0).
- 4 - Lazarev.agency "Cracken" - https://www.lazarev.agency/cases/cracken - screenshots/case-historia-4.png - one H2 per solution + paragraph + a huge visual; strong but only the Solution chapter, no problem/result split; 3D renders we cannot reproduce.
- 5 - Refokus "Meridian" Outcome - https://www.refokus.com/projects/meridian - screenshots/case-historia-5.png - one result paragraph on an orange slab + awards row; too thin for the whole story.
- 8 - Clay "Sky" - https://clay.global/work/sky - screenshots/case-historia-8.png - H2 + paragraph + 2-up brand visuals per chapter; branding story, no problem/result framing.
- 9 - Linear "OpenAI" - https://linear.app/customers/openai - screenshots/case-historia-9.png - long-form article with quotes on dark; no images of the product in the first chapters, reads like a blog post.
- 11 - Morphin "Pinned Scroll Motion Showcase" (premium, PRO) - https://morphin.dev/components/pinned-scroll-motion-showcase - screenshots/case-historia-11.png - pinned headline pair with images flying in; a showcase effect with no chapter text slots.
- 12 - Skiper UI skiper29 "Siena parallax" (premium) - https://skiper-ui.com/v1/skiper29 - screenshots/case-historia-12.png - single parallax media block; usable only as the image treatment inside a chapter, not the story itself.
