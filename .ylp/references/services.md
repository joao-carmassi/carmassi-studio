# Services (home) - references

Checked live in Chrome (~1568 px viewport), 2026-12-21. Screenshots are JPEG data saved with a .png extension. Content needed: exactly 3 services, each with problem, outcome, 3-4 deliverables, link.
Liquid glass count: 3 real (Terradactyl, Halo, liquidGL). Hyaline and Linear are non-glass.
Libraries: Morphin (features filter, pinned-scroll-motion-showcase, animated-expandable-card-stack) and Skiper UI (skiper90, skiper35; skiper76 "Apple Feature Block" and skiper104 "Scroll reveal grid cards" not opened) checked: nothing at section level that fits 3 services; see Pool.

## Top 5

### Candidate 1 - Terradactyl (QA agency)
- Screenshot: screenshots/services-9.png
- Live: https://terradactyl.xyz/#services - selector `#services` (cards: `li[class*="HomeServices_card"]`)
- Layout: full-bleed, pinned. Giant centered headline "QA TAILORED TO AGENCIES, STUDIOS, + BRANDS" (about 120 px) with a deck of glass cards over it; 5 cards (Bespoke QA centre, Agencies, Studios, Brands, Charities) fanned on a 3D arc. 1440: 3 cards visible at once in a fan, rest off-screen sides. 375: not measured (not emulated); cards are 478 px wide at 1904, so a single card per view is the likely mobile shape. Height: several viewports (scroll-scrubbed pin). Edges: none, gradient blobs (green, blue, yellow) fill the viewport.
- Motion: load n/a (section below the fold; the page has a Lenis-style smooth scroll). Scroll: the headline blurs in, then the card deck rises from a stack and fans out in 3D, active card centred and straightened; the headline stays pinned behind and shows through the glass, blurred. Hover: none observed on cards (the CTA "Learn more about how we can help" is a rotating dotted-circle button). Cursor/ambient: custom arrow cursor, mesh gradient blobs behind.
- Liquid glass: real. The card surface is drawn in WebGL (5 canvases on the page, 0 SVG filters, no backdrop-filter on the card DOM); it bends and blurs the pinned headline and gradient behind, with a specular rim; text is plain DOM on top. Rim refraction of letters seen on the side cards; confidence medium-high.
- Why: the closest match to the brief's style: glass cards carrying service copy over a moving gradient and giant type. Cards map 1:1 to the 3 services (problem, outcome, deliverables per card); light page matches the light theme, graphite + lime blobs for dark. Risk: scroll-pinned deck needs a plain stacked fallback on mobile and for reduced motion.
- Build from: reverse-engineer (reanimate) the pinned card deck and blur reveal from the live URL; glass itself from Liquid Glass UI (`GlassCard`, `live` since content behind moves) per liquid-glass.md. Deliverables as plain text inside each card, link as `GlassButton asChild`.

### Candidate 2 - Halo (21st.dev "Liquid" landing template)
- Screenshot: screenshots/services-1.png
- Live: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/#features - selector `#features` (card: `#features h3` parent, `div.group`)
- Layout: contained about 1200 px (cards area), 3 columns x 2 rows of 380 px cards at 1440; heading + intro centred above; section about 1030 px (1 viewport). Edges: none, ghost words (calm, flow, think, light) and colour shapes behind the cards. Mobile: not measured; 3 col collapses to 1 (Tailwind grid).
- Motion: load none seen. Scroll: ghost words and blobs drift behind the cards (parallax), the floating glass nav keeps refracting while passing over. Hover: card lifts `-translate-y-1` over 500 ms, `cubic-bezier(0.4,0,0.2,1)`, no colour change. Cursor/ambient: a draggable glass lens from the hero is still on the page; looping drifting blobs.
- Liquid glass: real. Inline style `backdrop-filter: url(#lgr5) blur(1.5px) saturate(1.5) brightness(1.03)` (SVG displacement filter, 35 filters on the page), `background: rgba(255,255,255,0.08)`, radius 30 px. Chromium-only refraction, frosted elsewhere. Ghost words visibly bend inside the cards.
- Why: exact 3-column glass card layout, easy to reduce to one row of 3. Pastel palette must change to graphite + lime. Icon tile + title + 2-line body fits problem/outcome; deliverables need a short list added.
- Build from: reverse-engineer (reanimate) the ghost-word backdrop and hover lift; glass from Liquid Glass UI (`GlassCard` per service, `GlassButton` for the link). Do not copy the SVG filter; use the library.

### Candidate 3 - liquidGL demo site (NaughtyDuk)
- Screenshot: screenshots/services-8.png
- Live: https://liquidgl.naughtyduk.com/#:~:text=Tuned%20for%20realism - selector `.features-section`
- Layout: full-bleed light grey page, contained about 1290 px content; two columns: left accordion list (5+ rows with number, title, "NEW" tag, +/x icon) and right large rounded stage (about 55% width) holding a photo with a glass UI demo on it; section about 1257 px; mono "[FEATURES] N°02" label with hairline above. Mobile: not measured; 2 col stacks.
- Motion: load none seen. Scroll: section scrolls plainly over the page. Hover/click: clicking a row opens it (the others collapse), adds a description, and swaps the stage backdrop (running track, aquarium) and the glass demo reacts (lens stretches, chromatic aberration, tint). Cursor/ambient: the glass in the stage follows the cursor with viscosity.
- Liquid glass: real. WebGPU/WebGL lens over photos; rim bends the photo, dials adjust tint and aberration.
- Why: tells 3 services as a list on the left and a glass stage on the right; deliverables fit under the open row. Glass is the stage (one glass surface), the list stays plain, good for readability and the "few glass surfaces" rule.
- Build from: reverse-engineer (reanimate) the accordion + stage swap (shadcn Accordion for the list; reanimate supplies timing); glass from Liquid Glass UI (`GlassCard` or `GlassTabs` over a case/photo backdrop per service).

### Candidate 4 - hyaline (Framer studio template)
- Screenshot: screenshots/services-7.png
- Live: https://hyaline.framer.website/#services - selector `#services`
- Layout: full-bleed dark; 2 columns at 1440: left tall image (about 300 px wide, swaps per row), right list of 4 numbered rows ((001)-(004), title, +/- icon, hairline separators) plus "Start a project" button; giant "Services." heading with "(4)" count above, "What we do" label. Section about 1200 px. Mobile: not measured.
- Motion: load none seen. Scroll: none beyond reveal. Hover/click: clicking a row opens it (the open row shows a one-line outcome and a row of tag chips - "Strategy, Naming, Logo design..." - as deliverables), the left image cross-swaps to the row's image. Cursor/ambient: none.
- Liquid glass: none. How glass goes on: the tag chips become small `GlassBadge`/glass pills, "Start a project" a `GlassButton`, and the left image sits behind a glass card holding the outcome line; keep rows and hairlines plain.
- Why: the best "problem/outcome + 3-4 deliverables" structure: the open row holds the outcome and the tags are the deliverables, with a link per row. Only 3 rows needed.
- Build from: reverse-engineer (reanimate) the row expand and image swap; shadcn Accordion + shadcn/Animate UI for the structure.

### Candidate 5 - Linear (homepage "shared foundation" row)
- Screenshot: screenshots/services-6.png
- Live: https://linear.app/#:~:text=Build%20on%20a%20shared%20foundation - selector: third `section` of the home page (no id)
- Layout: contained about 1100 px, dark; heading in two tones; below a flow diagram (Intake, Plan, Build, Review); then a 3-column card row with hairline dividers (no gaps, one outer border), each cell has an illustration on top and one bold lead word + sentence below with a circular arrow button bottom right. Section about 1000 px. Mobile: not measured.
- Motion: load none seen. Scroll: illustrations fade/lift in as the row arrives (assumed from the dimmed state at first view). Hover: arrow button lights up (filled white), the cell illustration brightens (the documents illustration went from dim to readable). Cursor/ambient: none.
- Liquid glass: none. How glass goes on: the circular arrow becomes a `GlassButton` icon (with `aria-label`), the illustrations sit over graphite + lime blobs so the glass has something to bend; cells stay plain hairline panels.
- Why: cleanest 3-cell pattern with link affordance per card; hairline grid echoes the crop-mark look of the style direction. Needs an added deliverables list under each title.
- Build from: shadcn/ui Card + a library hover arrow (Animate UI); motion reanimate only for the illustration brighten and arrow fill.

## Pool

- 2 - Liquid Glass UI docs, "Built to stay out of your way": https://liquidglass.onemorethink.dev/#:~:text=Built%20to%20stay%20out%20of%20your%20way - screenshots/services-2.png - 3 big-figure columns (Fig 0.1-0.3) in a hairline grid; no glass in the section, copy too thin for problem/outcome; Linear covers the 3-col hairline idea better.
- 3 - thoughtbot "Our services": https://thoughtbot.com/#our-services-your-expert-partners-for-building-mission-driven-products - screenshots/services-3.png - text only (heading, link, bullet list), no cards, not 3 services.
- 4 - Skiper UI "Gradient hover cards" (skiper90): https://skiper-ui.com/v1/skiper90 - screenshots/services-4.png - 2 cards with a gradient on hover; component only, no section, no copy slots.
- 5 - Skiper UI "Hover expand" (skiper35): https://skiper-ui.com/v1/skiper35 - screenshots/services-5.png - many vertical strips that expand on hover with a photo; made for a roster of many items, not 3 services.
- Morphin: no match found at section level (checked "features" filter, Pinned Scroll Motion Showcase, Animated Expandable Card Stack: image scatter and a card stack, neither a services section). Moneta Liquid Glass (Framer) has no services section (hero + about only). refract.framer.website: plain features, no glass cards.
