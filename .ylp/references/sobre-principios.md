# References: sobre-principios (about page principles: 4 ways of working)

Round 2, no liquid glass. Checked live in headless Playwright (1440 x 900 and 375 x 812), 2026-12-22. Hover census on every link, button, image, list item and card; accordion click tested where present. Morphin (`animated-feature-cards-for-react-tailwind-framer-motion`, `stacked-scroll-cards-with-3d-tilt-animation-react-gsap`) and Skiper UI (`skiper90` gradient hover cards, `skiper16` card stack scroll, `skiper103` bouncy accordion) checked; `skiper90` was in the top 5 until replacement round 1; all are in the pool.

## Top 5

### Candidate 1 - Resend, About "What we believe" (4 signed principle cards, staggered)
- Screenshot: screenshots/sobre-principios-1.png
- Live: https://resend.com/about#what-we-believe - selector `#what-we-believe`
- Layout: contained 1024 px (x 208 to 1232) on black; centred H2 + one-line subtitle; then exactly 4 cards, each ~590 px wide, offset left / right / centre in a zig-zag (x 426, 285, 567, 426) so they overlap the column edges; every card is a dark "window" (three dots top-left, a date top-right), an author row (avatar + name + email), the principle as H2 and a 5-line paragraph with key words in bold. ~2 viewports. 375: cards stack full width (~330 px), no offset.
- Motion: load none · scroll none detected (no transform/opacity change across positions; 2 running CSS animations elsewhere on the page) · hover author links and avatars: no change · cursor/ambient none.
- Why: 4 principles, one card each, is the brief as is; the "signed and dated" card is a perfect one-developer device (each principle signed by João, like a note); the bold key words fit plain-language copy ("price agreed before").
- Build from: static: shadcn/ui `Card` with a window-chrome header, zig-zag via `translate-x` per index. Motion added: Animate UI / Motion `whileInView` slide-up + slight rotate per card (https://animate-ui.com), or scroll-craft for a staggered entrance.

### Candidate 2 - Refokus, About "Refokus Thinking" (serif title left, + accordion list right)
- Screenshot: screenshots/sobre-principios-2.png
- Live: https://www.refokus.com/about#:~:text=Refokus%20Thinking - selector `.c-accordions` (list) and the H2 "Refokus Thinking" to its left
- Layout: full width with 36 px gutters, white band; 2 columns: big serif H2 left (456 px, 2 lines), list right (912 px) of 6 rows, each a small icon bullet + one-sentence principle as H3 + a "+" at the far right, hairline between rows. ~0.75 viewport closed. 375: title above, list full width.
- Motion: load none · scroll GSAP present; the band enters as you scroll (title not sticky) · click a row: accordion opens with an eased height animation (list height 666 to 833 px after one click), the "+" rotates to a close mark · hover rows: no visible change in the census · cursor/ambient none.
- Why: principle stated as a full sentence a client can read in one line ("We agree the price before we start"), detail on demand; compact, so it works on mobile; reads like a studio that talks plainly.
- Build from: shadcn/ui `Accordion` (Radix) restyled (hairlines, "+" rotate 45 deg); for the eased height use Animate UI Accordion (https://animate-ui.com/docs/components/radix/accordion) or Skiper UI `skiper103` bouncy accordion.

### Candidate 3 - Clay, About "Why Clay" (numbered list, image that swaps on hover/scroll)
- Screenshot: screenshots/sobre-principios-3.png
- Live: https://clay.global/about#:~:text=Why%20Clay - selector `ul` under the H2 "Why Clay"
- Layout: contained 1290 px (x 75); H2 full width; then a list of 3 items (big grey number "01", H3, 2 paragraphs) in the left half; one photo column right (516 px, x 849) that changes with the active item; each item ~0.6 viewport tall, total ~1.8 viewports. 375: one column, image above each item.
- Motion: load none · scroll each item's image reveals with a clip-path + transform + opacity transition as the item enters (7 elements change transform/opacity/clip) · hover an item: its image animates in (transform, opacity, clip-path) · cursor/ambient none (43 Web Animations running on the page).
- Why: numbered principles with one image each; the image slot can hold a drawn illustration per principle (problem first, price, plain language, results) in lime line art, and the scroll-driven swap gives motion without effects for their own sake.
- Build from: reverse-engineer (reanimate) from the live URL: IntersectionObserver for the active item, clip-path reveal (`inset(100% 0 0 0)` to `inset(0)`) on the image; layout shadcn/ui.

### Candidate 4 - Metalab, About (big serif statement over hairline rows) - replacement round 1, from pool 8
- Screenshot: screenshots/sobre-principios-8.png
- Live: https://www.metalab.com/about#who-we-are-text-with-stat-rows - selector `#who-we-are-text-with-stat-rows`
- Layout: full-bleed black band (701 px, ~0.8 viewport); a statement set as H1 in a light display serif (PP Eiko, ~64 px, 6 lines, 1160 px box at x 140), then 3 full-width rows with a 1 px hairline above each: label left in small serif ("Countries represented", "Global employees", "Time zones"), value right-aligned ("17", "150", "14"). 375: statement wraps to ~12 lines, rows keep label left / value right.
- Motion: load none · scroll none in the band (Lenis smooth scroll on the page) · hover rows: no change · cursor: native cursor hidden (`cursor: none`) and a custom follower moves with the pointer across the page.
- Why: same industry, award-level type; the 4 rows carry our 4 principles as a label + a short answer ("Price — agreed before we start", "Results — measured"), and the statement above says the approach in one sentence. Shares hairlines with Refokus, but with no accordion and a statement on top.
- Build from: static: shadcn/ui layout (`Separator` rows, grid label/value), Bricolage for the statement. Motion added: scroll-craft or Morphin scroll text reveal on the statement (https://morphin.dev/components/scroll-text-reveal-animation), Animate UI fade-in for each row.

### Candidate 5 - Linear Method (serif H1, line-drawn diagram, numbered index of practices) - replacement round 1, from pool 6
- Screenshot: screenshots/sobre-principios-6.png
- Live: https://linear.app/method#:~:text=Practices%20for%20building - selector `div._7bwwmq_page` (736 px column)
- Layout: contained 736 px centred column on near-black: serif H1 "Practices for building" (Tiempos Headline, 4 lines at ~64 px), a one-paragraph intro, a large line drawing (two thin overlapping circles, a Venn, ~980 px wide, breaking out of the column), then the index: small caps group labels (INTRODUCTION, DIRECTION, BUILDING) each with numbered rows (title left, "2.1 / 2.2..." right) on hairlines. ~2.3 viewports. 375: one column; drawing scales to width.
- Motion: load none · scroll the line drawing moves as you scroll (21 elements change transform and position: circles drift / draw) · hover each practice row: text colour brightens (row and link) · cursor/ambient none.
- Why: principles as a numbered, quiet index under a line drawing: our 4 ways of working become "1.1 Problem first / 1.2 Price agreed before / 1.3 Plain language / 1.4 Measured results", each linking to a paragraph or post; the drawn diagram matches the drawn style of the blog covers.
- Build from: static: shadcn/ui layout (rows with `border-t`, numbers right), SVG line drawing. Motion added: Motion `useScroll` + `pathLength`/`rotate` for the drawing (https://animate-ui.com), Tailwind hover colour on rows.

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 5 | thoughtbot, Our Company "Our Approach" | https://thoughtbot.com/our-company#our-approach-how-we-run-our-company-and-work-on-projects | screenshots/sobre-principios-5.png | One paragraph + isometric illustration + playbook link; a teaser, not a list of principles |
| 7 | Instrument, About "How we work" | https://www.instrument.com/about#:~:text=How%20we%20work | screenshots/sobre-principios-7.png | Collage of work photos + 4 paragraphs + CTA; principles hidden in prose |
| 10 | Morphin "Animated feature cards" | https://morphin.dev/components/animated-feature-cards-for-react-tailwind-framer-motion | screenshots/sobre-principios-10.png | 2x2 animated SaaS feature cards (UI mock inside each); product-feature look, not principles |
| 11 | Skiper UI skiper16 "Card stack scroll" (free) | https://skiper-ui.com/v1/skiper16 | screenshots/sobre-principios-11.png | Sticky stacked image cards on scroll; image-led, made for galleries; 4 text cards would need heavy restyling |
| 4 | Cal.com, About "Na nossa essência" | https://cal.com/about#core | screenshots/sobre-principios-4.png | replaced: 7.3, template-like and fully static |
| 9 | Skiper UI skiper90 "Gradient hover cards" | https://skiper-ui.com/v1/skiper90 | screenshots/sobre-principios-9.png | replaced: 7.8, a demo of typographic glyph cards with no text slot for a principle |
