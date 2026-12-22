# References: processo ("how we work", 4-5 steps with timeline + CTA)

Round 2, no liquid glass. Inspected in headless Playwright on 2026-12-22, at 1440x900 and 375x812. Deep links use text fragments. They were not opened in a real browser to confirm the scroll position.

## Top 5

#### Candidate 4 — Brainhub (software house, home)
- Screenshot: screenshots/processo-4.png (+ processo-4.webm)
- Live: https://www.brainhub.eu/#:~:text=Expect%20the%20first%20pull%20request — selector `.steps--2col` (no id)
- Layout: contained, about 1344 px wide inside the 1440 frame, dark band. Two columns at 1440: on the left a sticky-feel heading ("first pull request in 10 days"), a short paragraph and a "Get a proposal" CTA. On the right, 4 steps on a vertical timeline, each with a "Day 1 / Day 6 / Day 10" label on a 2 px rail. At 375 it is 1 column, 1487 px tall. Height 1.17 vh at 1440. Edges: none, only the rail.
- Motion: load none · scroll: the rail fills as you scroll. Each segment between day labels holds a 2 px x 64 px bar that slides down (translateY 0 to 64 px) as its step enters. GSAP 3.12 + ScrollTrigger on the page, with CSS scroll-driven animations (`getAnimations()` reports `scroll` timelines). · hover: the CTA background goes from `#49FFE6` to `#39C6B3` · cursor/ambient: none in the section (the page has a portfolio-card cursor elsewhere).
- Why: the closest match to the brief. It has a time-boxed path ("first result in N days"), one CTA, and few words per step. "Conversa / Plano e orçamento / Construção / Lançamento e medição" map 1:1 onto it with day or week labels, and the lime rail fill on graphite is on-brand.
- Build from: reverse-engineer (reanimate) from the live URL, for the rail fill and the 2-column timeline. Layout uses shadcn primitives, and the CTA uses the project's Button.

#### Candidate 12 — Kiwi Web Design (web design studio, Auckland, /our-process)
- Screenshot: screenshots/processo-12.png
- Live: https://kiwiwebdesign.co.nz/our-process/#:~:text=Six%20steps%20from%20conversation%20to%20launch — selector `.container` holding the h2 "Six steps from conversation to launch"
- Layout: contained, 1280 px (inner 1232 px), on warm off-white. A centred H2 with a one-line intro, then a row of numbered steps: a small round number badge in a gold tint on top, a bold title (Discovery Call, Scope & Quote, Design, Build, Review & Launch) and a 5–6-line paragraph. The 6th step (Training & Support) wraps to a second row. At 1440 it is 746 px tall (0.83 vh). At 375 it stacks into 1 column, 1677 px tall. Edges: none, no lines between steps.
- Motion: load none · scroll: none (no element changed opacity or transform on entry) · hover: none on the steps (computed-style diff) · cursor/ambient: none. No animation library on the page.
- Why: same industry (+1.0 bonus) and exactly the brief's content: a small studio's path from a free call, to a fixed quote, to launch, in plain words. With 4–5 steps the row fits on one line, and the badges become lime circles with week labels ("Semana 1").
- Build from: shadcn/Animate UI layout (a 4/5-column grid of plain blocks). It is static, so motion comes from a small catalog component: Animate UI counting numbers for the badges and a staggered fade-in. Only if wanted, scroll-craft for a connector line between the badges.

#### Candidate 1 — ManyPixels (design subscription, home)
- Screenshot: screenshots/processo-1.png
- Live: https://www.manypixels.co/#:~:text=Design%20made%20easy — selector `.howwework_component`
- Layout: contained, 1180 px, light. Eyebrow "How we work", 2-line H2, then a bento of 4 numbered step cards: 3 in row one, and one wide card in row two. Each card has a UI mock on top (request form, avatars + "Ongoing" chip, comment box, app icons + Download), then number, title and one line. At 1440 it is 982 px tall (1.09 vh). At 375 the cards sit in a row of about 4 columns, 713 px tall, so it is likely a swipe row (Swiper 11 is loaded on the page). Edges: soft rounded cards, no lines.
- Motion: load none · scroll: no reveal measured · hover: no change on the cards · cursor/ambient: none in the section. The marquee animations reported on the page belong to other sections.
- Why: each step shows what the client sees (form, chat, files) instead of an abstract icon. That suits "solve the client's problem", and the bento lets the last step ("Lançamento e medição") be the wide card, with metrics.
- Build from: shadcn/Animate UI (Card grid). The step mocks are hand-built mini UIs. On mobile, the shadcn/ui Carousel with ManyPixels' swipe sizing. Optional small motion: Animate UI counters/text for the step numbers.

#### Candidate 7 — Designjoy (design subscription, home)
- Screenshot: screenshots/processo-7.png
- Live: https://www.designjoy.co/#:~:text=been%20done%20in%20the%20first%20place — selector `.inner-container` (block under the h2 "The way design should've been done in the first place")
- Layout: contained, 1120 px. A centred serif/italic-mix H2, then 3 equal tall cards in vivid gradients (Subscribe, Request, Receive). Each has a collage image on top and a title + 2-line text at the bottom, followed by a client logo row. At 1440 it is 706 px tall (0.78 vh). At 375 it is 1 column. Edges: none.
- Motion: load none · scroll: 7 descendants change opacity/transform on entry, so there is a fade-up reveal · hover: the card image scales 1 to 1.2 (transform) inside the card mask, and the card children shift · cursor/ambient: none.
- Why: a 3–4-card story with big type and colour blocks. It is more expressive than a list. The lime/graphite palette can replace the gradients (one lime card, the others graphite), and the timeline goes in a chip.
- Build from: reverse-engineer (reanimate) for the reveal timing and the image-zoom hover. Layout uses shadcn Card.

#### Candidate 14 — Framer Marketplace "Sticky Process Timeline" (component preview)
- Screenshot: screenshots/processo-14.png (+ processo-14.webm)
- Live: https://tactical-exercise-347467.framer.app/ — selector `body` (the whole preview is the component). Component page: https://www.framer.com/marketplace/components/sticky-process-timel/
- Layout: full-bleed dark (`#111`), inner 1392 px. A top row with a "• Process" eyebrow, the H2 "How We Work", a 2-line intro in the middle and a "Get in touch" pill CTA with an arrow box at the right. A giant outlined step number ("01") sits under it. Then a horizontal track of 4 equal columns (Discover, Plan, Build, Launch), each with a "Step 0N" label, a title and 3 lines of text, divided by faint vertical rules, with a progress dot on a hairline above each column. A footer row has "Book a call ↗ / Email ↗". The pinned range is 2508 px (2.8 vh of scroll). At 375 it shows 2 columns per row, 2152 px tall. Edges: faint vertical grid lines between columns.
- Motion: load none · scroll: the section is sticky. Scroll was sampled every 314 px: the active step's title goes from 20 % grey to white and its description from opacity 0 to 1, one step per about 314 px (Discover is active at 0, Plan at 628, Build at 942, Launch at 1256). The big number and the progress dot follow the active step. It is a Framer scroll-transform, about 2 entering elements. · hover: "Book a call ↗" and "Email ↗" fade from white to 60 % · cursor/ambient: none.
- Why: this is the new scroll-driven step track the judge asked for, and its content is the brief's word for word (4 steps, Discover/Plan/Build/Launch, plus a CTA). It is already dark with grid lines, so it only needs the lime active state and a "Semana 1–4" label per step.
- Build from: reverse-engineer (reanimate) from the preview URL (sticky container, per-step opacity/colour keyed to scroll progress, and the active number swap), built with a scroll-progress hook in Motion or GSAP ScrollTrigger. Do not use Framer code. The layout uses shadcn primitives.

## Pool
- 3 — Toptal "How to Hire Designers Through Toptal" — https://www.toptal.com/designers — screenshots/processo-3.png — 3 numbered circles joined by arrows, tiny text: generic and low craft.
- 6 — Superside — https://www.superside.com — screenshots/processo-6.png — the block is a product demo ("Run your creative projects a radically different way"), not a step sequence.
- 8 — Morphin "Animated Curved Timeline with Dynamic SVG Path" — https://morphin.dev/components/animated-curved-timeline-with-dynamic-svg-path — screenshots/processo-8.png — PRO (code locked). It is an app activity timeline (Today / Yesterday items), so the content does not fit 4 sales steps.
- 9 — Skiper UI "Timeline calendar" (skiper74) — https://skiper-ui.com/v1/skiper74 — screenshots/processo-9.png — a scroll calendar of to-dos by day. Its structure is a planner, not a process.
- 10 — Morphin "Pinned Scroll Motion Showcase" — https://morphin.dev/components/pinned-scroll-motion-showcase — screenshots/processo-10.png — PRO. Photos scatter around a pinned headline. Nice motion, but there is no step content.
- 11 — Lifted Logic "The Web Design Process" — https://liftedlogic.com/our-process/ — screenshots/processo-11.png — same industry, but 10 steps on a whole page with a weak first view (centred text only).
- 2 — Digital Silk "Custom Web Design Process" — https://www.digitalsilk.com — screenshots/processo-2.png (+ processo-2.webm) — replaced: variety (judge, round 1). Its sticky heading plus stacked step cards repeats the 2-column pattern of Brainhub (candidate 4). Inspection kept: contained 1112 px, sticky left column, 7 step cards with mockup thumbnails, no hover, CSS sticky only.
- 5 — Pitch "How the professionals make AI slides" — https://pitch.com — screenshots/processo-5.png (+ processo-5.webm) — replaced: score 7.6 (judge, round 1). Numbered "(01) Create" card track with a peeking next card, Framer.
- 13 — Framer Marketplace "How We Work" (component preview) — https://howwework.framer.website/ — screenshots/processo-13.png — a pinned section where 5 steps cross-fade in place: lime "Discovery & Scoping" title on a dark-green panel, a photo panel at the right and a "1/5" counter. The scroll range is 5940 px tall. Strong and on-palette, but the same site (framer.com marketplace) as candidate 14, so only one could go in the top 5. 14 fits the 4 steps and the CTA better.
