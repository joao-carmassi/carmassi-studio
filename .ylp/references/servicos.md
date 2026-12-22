# Home services references (section id: servicos) — round 2

Checked 2026-12-22 with headless Playwright / Chromium (1440x900 + a separate 375x812 context). Each block was checked for scroll reveal and scrub, all cards, links and buttons were hovered, and scroll-driven ones were recorded (`.webm`). Brief: 3 services (web development, SEO, front-end apps), each with problem → result and deliverable tags, plus a CTA.

## Top 5

### Candidate 1 — Cuberto "What we do" (numbered service cards that open as you scroll)
- Screenshot: screenshots/servicos-1.png + servicos-1.webm. The light bar across the screenshot is Cuberto's sticky header, caught by the full-page capture.
- Live: https://cuberto.com/#features — selector `section.FeatureSection#features`
- Layout: contained, max ~1000 px, centred column of 5 rounded cards, 1.91 vh. An open card is black: a 40 px title, a "01" index top-right, a 4-line description, an "Explore ↗" link with a white round arrow button, and an abstract layered shape art (gradient bars, triangles, arcs) on the right half. A closed card is light grey with title + index only (~150 px). 375 px: 1.6 vh, cards full width, art below the text.
- Motion: load none · scroll: cards switch from closed (light) to open (dark, taller, text + art revealed) as they reach the viewport. At first capture cards 1–3 were open and 4–5 closed; after scrolling, card 4 was open too. Lenis smooth scroll · hover: the "Explore" arrow circle moves (child transform) · cursor/ambient none.
- Why: a numbered card per service with a description + "Explore" CTA. The open state holds problem → result and the deliverable tags, and the light → graphite switch on scroll is a strong dark-theme moment. Our 3 services fill it without forcing.
- Build from: reverse-engineer (reanimate) the scroll-triggered open/close (height + background + content reveal) with ScrollTrigger. Cards in shadcn Card; the art as simple SVG gradients in lime.

### Candidate 2 — Instrument "We make brands, products, websites, and campaigns." (copy + CTA left, story slideshow right)
- Screenshot: screenshots/servicos-5.png + servicos-5.webm
- Live: https://www.instrument.com — selector `section.diptych.diptych--6-6` (about 3 viewports down; the text fragment does not land on it)
- Layout: contained 1360 px, 0.75 vh, 6/6 diptych on a lime (#D4DE5B-like) band. Left: a 28 px 2-line statement, a 2-line description and a black pill CTA "See our offerings →". Right: a black rounded panel (~676 px) with a phone mock playing a story-style slideshow, a round pause button bottom-left, and 6 segmented progress bars bottom-right (viewed / active / upcoming). 375 px: 0.76 vh, the panel stacks under the copy.
- Motion: load none · scroll none measured · auto: the slideshow autoplays like Instagram stories (Swiper), each bar fills while its slide plays, then it advances; clicking a bar ("Go to slide n") jumps to that slide · hover: the CTA's arrow/inner background changes (child bg); the pause button changes state · cursor/ambient: the autoplay loop.
- Why: a lime-band services moment that is almost our palette already. It can become tabbed services: one story per service (Web, SEO, Front-end apps), each slide showing a client screen + problem → result. The progress bars act as the tabs, and the CTA "Conte seu problema" stays fixed on the left.
- Build from: reverse-engineer (reanimate) the story autoplay + progress bars. The slideshow goes through the shadcn/ui Carousel (Embla) with autoplay; timing and bar behaviour come from the reference. Layout from shadcn.

### Candidate 3 — Fantasy "Intelligent Systems / Digital Products / Brand Experiences" (full-screen service chapters)
- Screenshot: screenshots/servicos-3.png + servicos-3.webm
- Live: https://fantasy.co/#:~:text=Digital%20Products — selector `section.relative.text-white` (one per service; 3 in a row)
- Layout: full-bleed, one viewport per service over a full-screen product video (TV/phone mock, blurred at the edges). A huge 116 px 2-line service name top-left (the first line blurs in), a 2-line result sentence bottom-left ("used daily by billions") and a dark "Explore →" button. A "VIEW" label sits mid-screen near the media. 375 px: 0.51 vh title block, video behind.
- Motion: load none · scroll: each chapter's title reveals with a blur → sharp per line (20 nodes change between far and in view), and each chapter brings its own background video. Lenis smooth scroll · hover: a "VIEW" label sits over the media (cursor-follow not confirmed) · cursor/ambient: looping product videos.
- Why: gives each of our 3 services a full screen of impact (title + one result line + CTA) over a looping client-site video. The full-bleed look is the "edge to edge" feel the person asked for; it also works in dark graphite.
- Build from: reverse-engineer (reanimate) the blur-in title and per-chapter video swap (ScrollTrigger). Media = our own screen recordings of client sites.

### Candidate 4 — Deepgram "The whole voice AI stack in one platform." (big-type service list, scroll-pinned, media swaps)
- Screenshot: screenshots/servicos-13.png + servicos-13.webm (new find, replacement round 1, via Land-book "Features")
- Live: https://deepgram.com/#:~:text=THE%20WHOLE%20VOICE%20AI%20STACK — selector `section.scrolly-telling`
- Layout: contained 1344 px, 0.84 vh section pinned by GSAP (`pin-spacer` 2,106 px = ~2.3 vh of scroll). Left: a white rounded card with a mono kicker, a stacked list of 6 items in 48 px type (the active item solid, the others at 30 % opacity), and 2 pill CTAs (bright "SIGN UP" + grey "EXPLORE THE PLATFORM"). Right: a same-height rounded media card (halftone photo + an overlay visual such as a waveform) with a one-line caption at the bottom that describes the active item. 375 px: 1.15 vh, the list sits above the media.
- Motion: load none · scroll: while pinned, scrolling advances the active item down the list (Audio input → Speech-to-text → …), and the right card's visual + caption swap to match (scrubbed, ScrollTrigger pin) · hover/click: no change on the list items themselves (the active state is scroll-driven); the CTAs change inner background on hover · cursor/ambient: the media visuals animate.
- Why: the hover/tab list the judge asked for, a big-type list of services where the active one lights up and its result shows beside it. With 3 services (Desenvolvimento web / SEO / Apps front-end) the list can also be hover/click driven; the caption becomes "problema → resultado" and the CTA pair stays. Different from the card stacks: it is one fixed stage.
- Build from: reverse-engineer (reanimate) the pin + active-item scrub. For a lighter build, make it hover/click tabs with Animate UI Tabs (https://animate-ui.com/docs/components/tabs) and keep the 30 % opacity + media swap timing from the reference.

### Candidate 5 — Supabase products bento (cards with live hover demos)
- Screenshot: screenshots/servicos-12.png + servicos-12.webm
- Live: https://supabase.com/#products — selector `section#products`
- Layout: contained 1280 px, 1.05 vh. Bento: one wide card (title with icon, 3-line description, check-list of 3 benefits, an icon illustration) + 2 narrow cards on top; 4 cards below. Each card shows its feature as a live mini-visual (email list, globe lines, file grid, multiplayer cursors, 3D cube, API rows). A closing line sits under the grid. 375 px: not measured reliably (the mobile read returned a collapsed block).
- Motion: load: marquee strips and pulse dots loop inside cards · scroll none measured · hover: every card animates its visual (child shadow/opacity/transform change; the first card swaps ~1,500 nodes for its demo). The "Realtime" card swaps the mouse cursor for a custom multiplayer cursor image · cursor/ambient: looping marquees and pulses.
- Why: a technical but friendly way to show our 3 services, each card with a tiny live demo of the result (a Google results card rising, a speed gauge, an app screen) and a check-list of deliverables. Fits a dev + SEO studio and both themes.
- Build from: reverse-engineer (reanimate) the per-card hover demos. Grid from shadcn Card; the mini-visuals from Magic UI / Animate UI pieces where they fit (e.g. Magic UI Animated List https://magicui.design/docs/components/animated-list, Number Ticker).

## Pool
- 4 — Halo Lab "Design team / Development team / Marketing team" — https://www.halo-lab.com — screenshots/servicos-4.png — the 3-team row sits at the hero's bottom edge, and the capture landed on an empty gradient + cookie banner (not accepted). Too thin a block.
- 6 — Rejouice "Our approach." — https://rejouice.com — screenshots/servicos-6.png — 2 ruled rows of principle + text; a principles block, not services.
- 7 — Humaan "We design, build and ship…" — https://www.humaan.com — screenshots/servicos-7.png — huge statement + logo strip with a background colour shift on scroll; positioning, not services.
- 8 — Lazarev "Digital product design services and solutions we offer" — https://www.lazarev.agency — screenshots/servicos-8.png — a long link grid of ~100 services (SEO-style index); too many items for 3 services; same site as candidate 2.
- 10 — Skiper UI skiper16 "Card stack scroll" — https://skiper-ui.com/v1/skiper16 — screenshots/servicos-10.png + servicos-10.webm — free image cards stacking on scroll (Lenis + Motion); the same idea as Morphin's but images only, no text slots.
- 11 — AREA 17 — https://www.area17.com — screenshots/servicos-11.png — a sticky statement block; not a services layout.
- 2 — Lazarev.agency "Four ways teams work with our agency" — https://www.lazarev.agency/#:~:text=Four%20ways%20teams%20work%20with — screenshots/servicos-2.png — replaced: variety (the same vertical card stack as Cuberto; fold its Outcomes / Deliverables slots into the chosen card).
- 9 — Morphin "Stacked Scroll Cards with 3D Tilt" — https://morphin.dev/components/stacked-scroll-cards-with-3d-tilt-animation-react-gsap — screenshots/servicos-9.png + servicos-9.webm — replaced: variety (another vertical card stack).
