# "Problems we solve" references (section id: problemas) — round 2

Checked 2026-12-22 with headless Playwright / Chromium (1440x900 + a separate 375x812 context). Each block was snapshotted 2.5 viewports above and again in view (reveal check), then scrolled 300 px more (scrub check). Every card, link and button was hovered and computed styles were diffed. Videos (`.webm`) record the interaction. Brief: 7 client problems, each linking to the service that solves it. Slot 6 was first Halo Lab "6 reasons…" (its text did not match in headless), so Basecamp took that slot.

## Top 5

### Candidate 1 — Cal.com "Finding a time took a week of emails" (problem headline + auto-advancing steps)
- Screenshot: screenshots/problemas-1.png + problemas-1.webm
- Live: https://cal.com/#:~:text=Finding%20a%20time%20took%20a%20week%20of%20emails — selector `section.page-measure.section-y` containing that h2
- Layout: contained, max 1320 px, 1.14 vh, 2 columns. Left: a 56 px problem→solution headline (Cal Sans 700); 3 stacked accordion buttons (the active one is white with a border, title + one-line pain; the others are grey with the title only); a one-line proof stat under them ("Deel spends 35% less time…"). Right: a large rounded photo with a UI card on top (an inbox full of "Re: Re:" threads, which shows the pain). 375 px: 1.11 vh, the columns stack.
- Motion: load none · scroll: strong reveal (59 nodes change opacity/transform as it enters) plus scroll-linked transforms (16 nodes keep moving over +300 px) · auto: the steps advance by themselves about every 6 s (step 1 → step 2 measured; the active button grows from 65 to 95 px). A progress line runs along the active card's bottom edge, and the right-hand visual swaps · hover: inactive buttons change background and colour (0.15 s); a click jumps to that step · cursor/ambient: the auto-advance loop.
- Why: the brief in one block. A headline that names the pain ("Ninguém acha sua pousada no Google? …") and a stepped list where each problem expands to its fix and service link, with a matching visual (Google results, a slow site, lost reservations).
- Build from: reverse-engineer (reanimate) the 6 s auto-advance, progress line and visual swap. Base: shadcn Accordion (https://ui.shadcn.com/docs/components/accordion) driven by a timer; visuals are custom cards.

### Candidate 2 — Skiper UI skiper104 "Scroll reveal grid cards" (numbered cards revealed one by one on scroll, premium)
- Screenshot: screenshots/problemas-10.png + problemas-10.webm
- Live: https://skiper-ui.com/v1/skiper104 — selector the preview pane `main` (scroll inside the preview to play it)
- Layout: the preview is a tall scroll track (~3,350 px inside an inner scroller) with a sticky stage. Each card is ~440 px wide: a type/illustration block on top, an orange numbered square ("1") with an orange rule running right, a 22 px title and a 3-line text. Cards appear in a row (3 per set; the demo repeats the set twice). 375 px: cards stack in a single column.
- Motion: load none · scroll: the stage is sticky, and as you scroll each card's illustration, index line and text reveal in sequence (scrubbed: 4 nodes keep moving with the scroll). The orange index rule draws out from the number · hover: none on the cards · cursor/ambient none. Built with Motion + React (Pro component).
- Why: a numbered, scroll-paced problem list. Each of our 7 problems gets a number, a lime index line, a one-line pain ("Ninguém acha sua pousada no Google") and the fix + service link. It differs from Cal.com's list+visual split: the reveal pacing is the effect.
- Build from: premium section Skiper UI — https://skiper-ui.com/v1/skiper104 (Pro, via the shadcn CLI with a licence key; otherwise reverse-engineer (reanimate) from the demo). Replace the placeholder copy and recolour the index to lime.

### Candidate 3 — Lazarev.agency "Industries our UX design studio works in" (problem cards by segment)
- Screenshot: screenshots/problemas-12.png
- Live: https://www.lazarev.agency/#:~:text=Industries%20our%20UX%20design%20studio%20works%20in — selector `section.o-section` containing that text
- Layout: full-bleed light grey section, content 1344 px, 1.97 vh. A centred kicker line + a 3-line condensed statement (Pragati Narrow). Below it a 2x2 grid of white cards (~664 x 625, 8 px radius, 16 px gaps). Each card has a 40 px title top-left, a 4-line description, an outlined "More ↗" pill on the right, and a large image filling the lower half. 375 px: the cards stack (1 column).
- Motion: load none · scroll none measured (no reveal/scrub nodes) · hover: no change measured on cards or "More" pills in headless · cursor/ambient none.
- Why: same industry, and it turns "problems we solve" into "your problem, by segment". One card per audience (Pousadas: "ninguém acha no Google"; Restaurantes: "reservas se perdem"; Profissionais; Agências; Startups), each naming the pain and linking to the service. It holds 7 problems as 6–8 cards or 2 problems per segment.
- Build from: static. Layout from shadcn Card + Button. Motion from a small component: Magic UI Blur Fade (https://magicui.design/docs/components/blur-fade) for entrances and an image-zoom hover; or scroll-craft.

### Candidate 4 — Stripe "Flexible solutions for every business model" (bento of outcome cards)
- Screenshot: screenshots/problemas-9.png + problemas-9.webm
- Live: https://stripe.com/en-us#:~:text=Flexible%20solutions%20for%20every%20business%20model — selector `section.hds-color-mode.section` containing that heading
- Layout: full-bleed section; content in a ~1266 px frame with side rules. A 2-tone intro sentence, then a bento grid: row 1 = one wide card + one narrow card; row 2 = 3 equal cards; then a wide card. Each card has a one-line outcome title top-left, a small square expand button top-right, and an illustrative visual (gradient art, UI mocks, a card, a dotted globe). 2.44 vh. 375 px: stacks to 1 column (not measured precisely).
- Motion: load: SVG spinners and grid paths loop inside cards · scroll none measured · hover: on the cards the inner visuals animate (child transforms, clip-path and opacity change; 43 nodes swap on the first card); the expand icon is the click target · cursor/ambient: looping SVG details.
- Why: each card holds one client problem written as the outcome ("Aparecer no Google", "Site que carrega em 1 s", "Reservas sem perder nenhuma"), with a small animated visual, and the expand/arrow goes to the service. 7 problems fill a 2 + 3 + 2 bento.
- Build from: reverse-engineer (reanimate) the card hover animations. Grid from shadcn Card; the visuals as small Motion pieces (Magic UI / Animate UI components when one fits).

### Candidate 5 — Spade "…but most of that data is hard to use" (problem chaos that resolves on scroll)
- Screenshot: screenshots/problemas-13.png + problemas-13.webm (new find, replacement round 1, via Land-book "Value proposition")
- Live: https://spade.com/#:~:text=but%20most%20of%20that%20data%20is%20hard%20to%20use — selector `.sticky` that contains that text (its parent is the 3,420 px scroll track)
- Layout: a pinned 1 vh stage inside a 3,420 px (3.8 vh) scroll track. Problem state: a dark forest-green panel (1376 px, corners clipped diagonally, 32 px from the edges). It holds a centred 48 px problem sentence (white, with the second half in lime: "…but most of that data is hard to use.") and about 10 scattered chips around it: transaction rows with an icon and amount, plus "CATEGORY / LOCATION / MERCHANT" mono cards with corner ticks, some faded. Solution state: a light grid background where the chips snap into neat structured cards (JSON panel, API key, latency meter, merchant / location cards) around the solution sentence. 375 px: the same 1 vh pinned stage.
- Motion: load: the chips drift gently and fade at different depths · scroll: scrubbed, the stage is `sticky; top: 0` and the scroll first fades the dark panel and the problem text out (washed to pale grey). The background grid lines then draw in, and the chips re-form as ordered cards with the solution sentence (captured at +1,200 and +2,400 px) · hover: none measured · cursor/ambient: the drifting chips.
- Why: a new pattern, neither a list+visual split nor a bento. The problem is shown as chaos and the scroll resolves it into order, which is "solving the client's problem" made visible. The 7 problems become scattered chips ("Site lento 6 s", "0 reservas pelo site", "Página 5 do Google"…) that our fix organises. The palette is already ours: lime on dark green/graphite, then the light theme.
- Build from: reverse-engineer (reanimate) the pinned scrubbed timeline (ScrollTrigger: panel fade → grid draw → chip re-layout). Chips and cards are simple divs (shadcn Card / Badge); no WebGL (no canvas in the stage).

## Pool
- 2 — Mercury "Banking's been a headache. Now, it's a head start." — https://mercury.com/#:~:text=Banking%E2%80%99s%20been%20a%20headache — screenshots/problemas-2.png — problem→solution headline + 2x2 media cards with pause buttons; the same card idea as Stripe, calmer (backup for 4).
- 3 — Dub "Marketing isn't just about clicks" — https://dub.co — screenshots/problemas-3.png — a statement paragraph with floating UI cards; a manifesto, not a problem list.
- 5 — Lazarev "Bring us the hard problem" — https://www.lazarev.agency — screenshots/problemas-5.png — a CTA block, not a list; good line ("bring us the hard problem") for copy only.
- 7 — Raycast "Take shortcuts, not detours." — https://www.raycast.com — screenshots/problemas-7.png — tabbed dock that swaps a product demo; product-specific, close to Cal's mechanism.
- 8 — Liveblocks "Unlock the secret sauce" — https://liveblocks.io — screenshots/problemas-8.png — one statement with logos; not a list.
- 4 — Attio — https://attio.com/#home-2026-generate-pipeline — screenshots/problemas-4.png + problemas-4.webm — replaced: variety (the same list-left / swapping-visual pattern as Cal.com).
- 6 — Basecamp — https://basecamp.com/#:~:text=Tell%20me%20if%20this%20sounds%20about%20right — screenshots/problemas-6.png — replaced: scored 7.75 (static, text-only letter; still the best voice reference for copy).
- 11 — Morphin "Animated Expandable Card Stack" — https://morphin.dev/components/animated-expandable-card-stack — screenshots/problemas-11.png + problemas-11.webm — replaced: scored 7.5 (a 480 px column of photo rows is thin for problem → fix → service; Pro).
