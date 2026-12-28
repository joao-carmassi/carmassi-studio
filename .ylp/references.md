# References
Chosen: 2026-12-22 — round 2, no liquid glass. Person confirmed the picks directly (no blueprint approval screen); build straight from this file + blueprint.html content.

## Sections
### navbar
#### Candidate 12 — Morphin "Stacked Drawer Navigation Menu" (premium, mobile / menu)
- Screenshot: screenshots/navbar-12.png (drawer open) + navbar-12.webm
- Live: https://morphin.dev/components/stacked-drawer-navigation-menu-in-react-tailwind-and-gsap — demo frame https://cdn.morphin.dev/camellia/screens/15cb5d26-27b8-4ebc-a72b-14d027f0714a/index.html — selector `button[aria-label="Open menu"]`
- Layout: minimal bar (logo left, dark "Menu" pill right). Clicking it opens a right-side drawer (~480 px of 1440, full height) that dims the page. The drawer holds big links (What's new, Components >, Templates >, Docs >, Pricing), a featured card at the bottom (image + title + text + link) and small footer links. Items with ">" push a stacked sub-panel with a "Back to Menu" control.
- Motion: load none · scroll none · click: the drawer slides in from the right over the page, and sub-menus stack in as a layered panel (GSAP per the library). No hover change was measured on the big links in headless · cursor/ambient none.
- Why: the best answer for our mobile menu, and for a desktop variant if we want a minimal bar. "Serviços >" opens a stacked panel with the 3 services, the featured card shows a case, and the WhatsApp shortcut fits the drawer footer.
- Build from: premium section Morphin (the page says "Free to copy"; use its code) — https://morphin.dev/components/stacked-drawer-navigation-menu-in-react-tailwind-and-gsap. Restyle to brand tokens.

### hero
#### Candidate 10 — Cal.com (headline with inline media chips)
- Screenshot: screenshots/hero-10.png + hero-10.webm
- Live: https://cal.com — selector `section.page-measure.section-y` (first section; h1 inside)
- Layout: contained, max 1320 px, 0.81 vh, centred. Elements: a small "NEW" badge pill; a 2-line 80 px heading (Cal Sans 700, -0.8 px tracking) with rounded media chips set between the words (a photo, an "Intro call 30m" booking widget, a clock showing a city code); a grey subline; 2 large equal-width CTAs (dark solid + white outlined); a small proof line under them. A product screenshot starts at the fold. 375 px: 0.96 vh, heading wraps, CTAs stack, hamburger nav.
- Motion: load: the inline widgets are live. The booking chip changes to "✓ Booked" after a few seconds, the clock hands tick and the photo chip cycles (compared at 3 s and 6 s) · scroll none measured · hover: CTAs only change box-shadow (0.15 s `cubic-bezier(0.4,0,0.2,1)`) · cursor/ambient: the chips loop.
- Why: the closest fit to a problem-first H1 with 2 CTAs + proof line. Inline chips can carry our audience ("Sites que resolvem o problema da sua [photo of a pousada] [Reserva confirmada chip]"), and Bricolage 800 matches its heavy tight type.
- Build from: reverse-engineer (reanimate) the chip timings and state changes from the live URL. Layout from shadcn Button + Badge; the inline chips are small custom components.

### problemas
#### Candidate 13 — Spade "…but most of that data is hard to use" (problem chaos that resolves on scroll)
- Screenshot: screenshots/problemas-13.png + problemas-13.webm (new find, replacement round 1, via Land-book "Value proposition")
- Live: https://spade.com/#:~:text=but%20most%20of%20that%20data%20is%20hard%20to%20use — selector `.sticky` that contains that text (its parent is the 3,420 px scroll track)
- Layout: a pinned 1 vh stage inside a 3,420 px (3.8 vh) scroll track. Problem state: a dark forest-green panel (1376 px, corners clipped diagonally, 32 px from the edges). It holds a centred 48 px problem sentence (white, with the second half in lime: "…but most of that data is hard to use.") and about 10 scattered chips around it: transaction rows with an icon and amount, plus "CATEGORY / LOCATION / MERCHANT" mono cards with corner ticks, some faded. Solution state: a light grid background where the chips snap into neat structured cards (JSON panel, API key, latency meter, merchant / location cards) around the solution sentence. 375 px: the same 1 vh pinned stage.
- Motion: load: the chips drift gently and fade at different depths · scroll: scrubbed, the stage is `sticky; top: 0` and the scroll first fades the dark panel and the problem text out (washed to pale grey). The background grid lines then draw in, and the chips re-form as ordered cards with the solution sentence (captured at +1,200 and +2,400 px) · hover: none measured · cursor/ambient: the drifting chips.
- Why: a new pattern, neither a list+visual split nor a bento. The problem is shown as chaos and the scroll resolves it into order, which is "solving the client's problem" made visible. The 7 problems become scattered chips ("Site lento 6 s", "0 reservas pelo site", "Página 5 do Google"…) that our fix organises. The palette is already ours: lime on dark green/graphite, then the light theme.
- Build from: reverse-engineer (reanimate) the pinned scrubbed timeline (ScrollTrigger: panel fade → grid draw → chip re-layout). Chips and cards are simple divs (shadcn Card / Badge); no WebGL (no canvas in the stage).

### servicos
#### Candidate 1 — Cuberto "What we do" (numbered service cards that open as you scroll)
- Screenshot: screenshots/servicos-1.png + servicos-1.webm. The light bar across the screenshot is Cuberto's sticky header, caught by the full-page capture.
- Live: https://cuberto.com/#features — selector `section.FeatureSection#features`
- Layout: contained, max ~1000 px, centred column of 5 rounded cards, 1.91 vh. An open card is black: a 40 px title, a "01" index top-right, a 4-line description, an "Explore ↗" link with a white round arrow button, and an abstract layered shape art (gradient bars, triangles, arcs) on the right half. A closed card is light grey with title + index only (~150 px). 375 px: 1.6 vh, cards full width, art below the text.
- Motion: load none · scroll: cards switch from closed (light) to open (dark, taller, text + art revealed) as they reach the viewport. At first capture cards 1–3 were open and 4–5 closed; after scrolling, card 4 was open too. Lenis smooth scroll · hover: the "Explore" arrow circle moves (child transform) · cursor/ambient none.
- Why: a numbered card per service with a description + "Explore" CTA. The open state holds problem → result and the deliverable tags, and the light → graphite switch on scroll is a strong dark-theme moment. Our 3 services fill it without forcing.
- Build from: reverse-engineer (reanimate) the scroll-triggered open/close (height + background + content reveal) with ScrollTrigger. Cards in shadcn Card; the art as simple SVG gradients in lime.

### cases
#### Candidate 7 — Halo Lab case slides (full-bleed pinned slideshow)
- Screenshot: screenshots/cases-7.png + cases-7.webm
- Live: https://www.halo-lab.com/#:~:text=OmniBuds — selector `section.section.mod--case-study`
- Layout: full-bleed, 1 vh slide pinned inside a 2,700 px (3 vh) scroll track. Each slide is a full-screen darkened photo. On the left: client name (32 px), service tags ("Rebranding · Website · Mobile app") and a one-line result. On the right edge: a mouse-scroll hint icon. A centred card with a "VIEW CASE STUDY" label and a counter ("02 / 04") appears mid-screen. 4 cases. 375 px: 1 vh, the same full-screen slide.
- Motion: load none · scroll: the section pins (GSAP ScrollTrigger + Lenis), and scrolling moves through slides 01 → 04 (background, name, tags and result swap; counter updates). The centre preview card loads a video (spinner seen) · hover: the case link's inner media transforms and its clip-path changes (child transform + clip) · cursor/ambient: an animated scroll-wheel icon.
- Why: full-bleed and cinematic, with exactly our label set (client, segment/services as tags, one-line result) and a counter. It reads well with 6–8 cases and in the dark theme. The person's full-width request holds here too.
- Build from: reverse-engineer (reanimate) the pin + slide swap + counter with ScrollTrigger. Covers are full-screen live-site screenshots or photos per case.

### processo
Comment: Keep the current section, but give each step more attention: the conversation card could be a phone, the quote (orçamento) step could have charts, etc., so it feels more alive.
#### Candidate 0 — current build (primary: keep, improve per comment)
- Screenshot: screenshots/processo-atual.png

### faq
#### Candidate 11 — Morphin "Smooth Expand Accordion" (premium library)
- Screenshot: screenshots/faq-11.webp (the demo iframe rendered alone)
- Live: https://morphin.dev/components/smooth-expand-accordion — demo iframe https://cdn.morphin.dev/camellia/screens/92692cc7-f5dd-4e26-aba2-44d158e6eaf6/index.html — selector `body` of the iframe
- Layout: contained, about 672 px wide column, light. A small heading "What we do" with one line under it, then numbered rows: "01 Design" is open with a dark number dot and a paragraph, and "02 Development", "03 Strategy", "04 Growth" are closed with "+". At 375 it is 1 column. Edges: hairlines.
- Motion: load none · scroll: none · hover: the row children change on hover (the number dot and text tint) · click: a smooth height expand, and the opened row's number dot fills dark. It is the component's purpose (Framer Motion) · cursor/ambient: none.
- Why: its numbered groups ("01 Design…") are the natural place for the 5 categories (Preços, Prazos, SEO, Manutenção, Como funciona), each opening onto its 2–3 questions. That makes it a two-level FAQ without tabs.
- Build from: premium section Morphin https://morphin.dev/components/smooth-expand-accordion. It is free: the page shows a CLI command and the manual code. Restyle it with brand tokens, with the inner questions as shadcn Accordion.

### contato
Comment: Keep the current section, but bring it closer to the original reference (round-1 pick: Metalab contact, see .ylp/round-1/references.md).
#### Candidate 0 — current build (primary: keep, improve per comment)
- Screenshot: screenshots/contato-atual.png

### blog
#### Candidate 5 — Netguru (software agency, home "Explore insights for acceleration")
- Screenshot: screenshots/blog-5.webp
- Live: https://www.netguru.com/#:~:text=Explore%20insights%20for%20acceleration — selector `.wrapper` holding the h2
- Layout: contained, 1240 px (inner 1140 px), white. An H2 with one bold word, then 3 cards of different heights placed at staggered vertical offsets, like a loose masonry. Each card has a cover (product screen / portrait / city photo), a type label (Blog, Podcast), a 2-line title and an author avatar + name + date with an arrow, and "More disruptive insights →" sits under the row. At 1440 it is 639 px tall (0.71 vh). At 375 the cards sit side by side in a row, 624 px tall, so it is a horizontal swipe. Edges: none.
- Motion: load none · scroll: the 3 cards enter with translateY, opacity and translateX animations (3 elements change on entry), and the staggered offsets also drift: card 2 moves from y +5.7 to +1.2 px and card 3 from +1.8 to −7.8 px between states, a light parallax · hover: the cover frame scales 1 to 1.06 while the image inside counter-scales 1.06 to 1, so the frame grows and the picture stays put. "More disruptive insights" fades to grey `#878787` · cursor/ambient: none.
- Why: the staggered 3-card layout breaks the usual grid and gives the 3 latest posts some rhythm, with a type label (Guia, Caso, Notícia) and author line. Swap the photos for our drawn covers and it carries the illustrated style well.
- Build from: reverse-engineer (reanimate) for the stagger offsets, the entry translate and the frame/image counter-scale hover. Cards are shadcn Card + Avatar. On mobile, the shadcn/ui Carousel (Netguru's swipe row).

### blog-lista
Comment: Keep the current one; make the page full screen width, and give the cover images more detail (some look unrelated to the post).
#### Candidate 0 — current build (primary: keep, improve per comment)
- Screenshot: screenshots/blog-lista-atual.png

### post
#### Candidate 8 - Linear Now, "Best practices for large workspaces" (centred H1, line-drawn cover diagram, dark reading column) - replacement round 1, from pool 8
- Screenshot: screenshots/post-8.png
- Live: https://linear.app/now/best-practices-large-workspaces-teams#:~:text=Create%20teams%20around%20meaningful%20boundaries - selector `article`
- Layout: contained on near-black: small "Now / From the team" crumb above a centred H1 (48/48 Inter 590, -0.022em, 2 lines, 900 px box); a wide cover (976 x 480 at x 232): a white line-drawn tree/network diagram on black with small labels, framed by thin corner marks; author + date line centred under it ("Tyler Black · November 10, 2026"); body column 624 px (17/27.2 px Inter, #D0D6E0) centred at x 408, H3-level subheads in white; further line-drawn figures (976 px) through the post. No TOC, FAQ or related block. 375: H1 32 px, cover full width, body 15/24 at 327 px.
- Motion: load none · scroll none (no sticky elements, no progress) · hover body links: no change detected · cursor/ambient none.
- Why: the best drawn cover in the pool: a thin-line diagram that explains the topic, exactly how our covers can be drawn in lime on graphite; the dark centred reading column is a ready dark-theme reference. TOC, FAQ and related come from candidates 1-2.
- Build from: static: shadcn/ui layout + Tailwind Typography (`prose-invert`), SVG line-drawn cover with corner marks. Motion added: Motion `pathLength` draw-on for the cover lines (https://animate-ui.com).

### svc-hero
Comment: Make it the same as the new home hero (Cal.com headline with inline media chips).

### svc-entregaveis
#### Candidate 1 - Webflow "All the power you need, without plugins" (SEO feature page)
- Screenshot: screenshots/svc-entregaveis-1.png (+ svc-entregaveis-1.webm)
- Live: https://webflow.com/feature/seo#learn-more - selector `#learn-more` (rows `#schema`, `#auto-seo-2`, `#easy-sitemap`... `.row-component`, image `.sticky-img_link_wrap`)
- Layout: contained, rows max 1296 px; intro H2 + lead on top, then one row per deliverable (~720 px each): text left (~520 px: H3 + 2-line why + small link), product screen right (~527 x 612) that stays in place while the rows pass; 4.5 viewports for the whole block. At 375: 1 column, each row text then image, 4.3 viewports.
- Motion: load heading/paragraph scale-in (GSAP + SplitText) · scroll the right image stays put while the text rows scroll by and the screen swaps per row with a `clip-path` wipe (0.45s cubic-bezier(0.77,0,0.175,1)) + opacity 0.3s (GSAP ScrollTrigger) · hover row links only · cursor/ambient none.
- Why: best fit for "each deliverable + a screen of a real case": 6 rows (site that loads in under 2 s, Google Business setup, schema...) each swapping to a real client screenshot. Clear, calm, conversion-focused.
- Build from: reverse-engineer (reanimate) the sticky-media + clip-path swap from the live URL (GSAP ScrollTrigger); text rows from shadcn/ui primitives; at 375 drop the sticky.

### cases-lista
#### Candidate 3 - Clay "Work"
- Screenshot: screenshots/cases-lista-3.png (+ cases-lista-3.webm)
- Live: https://clay.global/work - selector `ul[class*=WorkList_List]` (filter list top-right `li` "All Work 40", "Websites 22"...)
- Layout: contained, max ~1404 px with small gutters; H1 left (2 lines, ~44 px) and a small vertical filter list with counts at the top-right (All Work 40 / Digital Products 16 / Websites 22 / Branding 12, each its own URL); then a 2-column grid of big covers (~690 px wide, 4:3) with client name + one-line description under each and service tags. Very long page (30 viewports, 40 items). At 375: 1 column.
- Motion: load nav underline animation · scroll covers move at a slightly different speed (parallax-like, 231 elements changed while scrolling) · hover cover scales to 1.029, a muted video fades in over the still (opacity 0 -> 1), a canvas noise layer fades to 0.5, service tags fade in (opacity 0 -> 1); pointer turns into a custom cursor (`cursor: none` on the image) · cursor/ambient custom cursor over covers; 32 videos, 41 canvases.
- Why: strongest craft for "cover screenshot is the hero of each card"; the filter list with counts is compact and honest (Sites 6 / SEO 3 / Apps 2), and the tags-appear-on-hover keeps 8 cards clean.
- Build from: reverse-engineer (reanimate) the hover (scale + video/second-screenshot fade + tags fade + cursor label) and the scroll offset; grid from shadcn/ui. Use a second screenshot (mobile view) instead of video.

### case-hero
Comment: Make the WHOLE case page like this one (Metalab Midjourney): hero, story, screens, next case.
#### Candidate 8 - Metalab "Midjourney"
- Screenshot: screenshots/case-hero-8.png (+ case-hero-8.webm)
- Live: https://www.metalab.com/work/midjourney#midjourney-case-study-hero - selector `#midjourney-case-study-hero`
- Layout: full-bleed dark stage (cover spans the 1440 width), text in a 6-col grid with small gutters: client name as a giant serif wordmark (~110 px) top-left, then a meta row of 3 labelled columns (Project Type / Stage / Deliverables) in small type, then the big cover: the client's product on a black desktop monitor (looping video). 1.43 viewports. At 375: same order, meta wraps to 2 cols, 1.32 viewports.
- Motion: load cover video autoplays · scroll Lenis smooth scroll; the cover sits under the text and comes up as you scroll (no pin) · hover the pointer over the cover is a custom cursor (body `cursor: none`, a `Cursor_Cursor` span follows the mouse) · cursor/ambient custom cursor on the whole site; looping product video.
- Why: the clearest "client + meta + big cover" hero: the meta row takes our Segment / Services / Result, and a client site in a device frame is exactly the cover we have (Forno Boêmio, Refúgio da Pedra screenshots).
- Build from: reverse-engineer (reanimate) the custom cursor and the type scale from the live URL; meta row as a plain CSS grid; cover = our screenshot in a browser/device frame (no video needed).

### case-historia
Comment: No pick: follows the Metalab Midjourney case page (see case-hero comment).

### case-telas
Comment: No pick: follows the Metalab Midjourney case page (see case-hero comment).

### sobre-hero
Comment: Loader and hero the same as this one (multilingual greeting preloader + full-bleed portrait + giant name marquee); note: the reference does not have much content.
#### Candidate 13 - Dennis Snellenberg (one-person freelance hero: full-bleed portrait, giant name marquee, multilingual greeting preloader) - replacement round 1, new search
- Screenshot: screenshots/sobre-hero-13.png
- Live: https://dennissnellenberg.com/#home - selector `#home` (hero) ; name marquee = the `h1`/`h2` "Dennis Snellenberg —" rows
- Layout: full-bleed, 1 viewport: grey studio background edge to edge with a cut-out portrait of the person centred (img ~1087 x 1138, bleeding off the bottom); top bar small "© Code by Dennis" left + Work / About / Contact right; a black pill "Located in the Netherlands" with a spinning globe icon stuck to the left edge; a small arrow + "Freelance Designer & Developer" right of the face; the name runs as one giant white line across the bottom, wider than the screen and cut at both edges. 375: portrait stays centred, name line smaller, pill and role stack.
- Motion: load preloader on black that cycles "Hello / Bonjour / स्वागत हे / Ciao / Olá / おい / Hallå / Guten tag" (~0.2 s each) then the page slides in · ambient: the name line is a continuous marquee (~117 px/s, x -814 to -989 in 1.5 s) and the scroll wheel pushes it further (x -1133 after a 600 px wheel), the globe spins (CSS `globe`/`digitalball` animations) · hover: nav links and the "Code by Dennis" mark change (magnetic shift / roll) · cursor: a custom cursor follows the pointer (fixed element moves with the mouse). Locomotive Scroll + GSAP.
- Why: the exact one-person founder hero with a portrait the judge asked for: João's cut-out photo, his name as the marquee, "Located in Brazil" pill and "Web development + SEO" role; the greeting preloader fits a pt/en/es site ("Olá / Hello / Hola"). H1 + lead + CTAs go on the right column under the role.
- Build from: reverse-engineer (reanimate) from the live URL: greeting preloader (GSAP timeline), name marquee with scroll-velocity boost (GSAP ticker or Motion `useScroll` + `useVelocity`), magnetic links, cursor follower; drop Locomotive Scroll (use Lenis if smooth scroll is wanted).

### sobre-historia
#### Candidate 1 - Refokus, About (scroll-lit statement left, portrait video right)
- Screenshot: screenshots/sobre-historia-1.png (+ sobre-historia-1.webm)
- Live: https://www.refokus.com/about#:~:text=pretty%20mixed%20bunch - selector `.c-hero_intro-top` (text) + the `video` at x 900
- Layout: full-bleed dark band, 36 px gutters; 2 columns: text left (824 px: one big ~40 px paragraph-as-heading + a second paragraph, both in the display sans), autoplay video right (528 x 726, portrait, rounded, people at work), video top aligned with the text. ~0.9 viewport. A client-logo strip starts right below. 375: one column, text then video full width (343 px).
- Motion: load none (below the fold) · scroll GSAP ScrollTrigger scrub: the paragraph text starts dimmed and lights up word by word as you scroll (82 elements change opacity across scroll positions; recorded in the webm) · hover none in the section · cursor/ambient: the video is an autoplay muted loop.
- Why: the closest structure to the brief (story text next to a video) with the best motion of the pool: the word-by-word lighting makes 4 short first-person paragraphs feel read, not skimmed. Swap the portrait for our 16:9 "what I build" video.
- Build from: reverse-engineer (reanimate) from the live URL: split paragraphs into words, GSAP ScrollTrigger `scrub` on each word's opacity (0.2 to 1); video: native `<video>` or Skiper UI `skiper67` (https://skiper-ui.com/v1/skiper67).

### sobre-principios
#### Candidate 3 - Clay, About "Why Clay" (numbered list, image that swaps on hover/scroll)
- Screenshot: screenshots/sobre-principios-3.png
- Live: https://clay.global/about#:~:text=Why%20Clay - selector `ul` under the H2 "Why Clay"
- Layout: contained 1290 px (x 75); H2 full width; then a list of 3 items (big grey number "01", H3, 2 paragraphs) in the left half; one photo column right (516 px, x 849) that changes with the active item; each item ~0.6 viewport tall, total ~1.8 viewports. 375: one column, image above each item.
- Motion: load none · scroll each item's image reveals with a clip-path + transform + opacity transition as the item enters (7 elements change transform/opacity/clip) · hover an item: its image animates in (transform, opacity, clip-path) · cursor/ambient none (43 Web Animations running on the page).
- Why: numbered principles with one image each; the image slot can hold a drawn illustration per principle (problem first, price, plain language, results) in lime line art, and the scroll-driven swap gives motion without effects for their own sake.
- Build from: reverse-engineer (reanimate) from the live URL: IntersectionObserver for the active item, clip-path reveal (`inset(100% 0 0 0)` to `inset(0)`) on the image; layout shadcn/ui.

---

# Round 3 — hero, servicos, cases (2026-12-23)
Chosen: 2026-12-23 — cases: primary candidate 3 (Rejouice "Highlights"). hero and servicos: no choice; the person asked for new references (round 4 below). The other round-3 cases candidates and their files were deleted.
Requested 2026-12-23: the person may replace the home hero (shared with svc-hero), "O que fazemos" (servicos) and "Problemas reais, sites no ar" (cases). The research was redone for these 3 sections only. Picker: https://claude.ai/artifact/HSuJxaitLsUQ1rjnynA8qk, built from `.ylp/picker-data.json`; the round-2 picker is archived in `.ylp/round-2/`).
Excluded (already shown in round 2): hero — Lazarev, Cal.com, Halo Lab, Morphin Animated Text Hero, Dub · servicos — Cuberto, Deepgram, Instrument, Fantasy, Supabase · cases — Lazarev, Morphin 3D Bending Carousel, Halo Lab, Koto, Conduit.
Method: headless Playwright (Chrome extension disconnected; the Awwwards MCP returned 403). Every finalist got: a section screenshot at 1440, a video (`r3-<section>-<n>.webm`, an autoscroll recording of the whole page), a scroll-reveal and scrub probe, a hover census and a 375 px pass. Scores are by the orchestrating agent acting as judge. No separate judge agent ran, because this run could not spawn agents. Option 0 in each section is the current build (`r3-<section>-0.png`).

## hero
Pool (screened, not kept): Vercel (3D triangle hero), Dogstudio (3D art hero), basement.studio (3D room), Superside (centred caps statement), Attio (product UI hero), darkroom.engineering (giant red mono type), Linear (section not found headless).
Shown, not chosen (round 3): Stripe; Relume; AREA 17; Ahrefs; Locomotive.

## servicos
Pool (screened, not kept): basement.studio "Capabilities" (statement + 4 text columns, static), darkroom "Studio capabilities" (mono text table), Superside "Run your creative projects…" (product video), Rejouice "Our approach" (text rows), Morphin "Animated Expandable Card Stack" (single small stack), Skiper UI 52 "ExpandOnHover" (image strip).
Shown, not chosen (round 3): Morphin "Stacked Scroll Cards with 3D Tilt" (premium, Pro); AREA 17 "Browse industries"; Ahrefs "Your marketing intelligence platform"; Attio (sticky list + articles); Stripe "Flexible solutions for every business model".

## cases
Pool (screened, not kept): darkroom "OREO & BTS" (full-bleed sticky media, too close to the current Halo build), Locomotive "Featured work" (big serif hover list; same pattern as Dogstudio, the lower-scored one dropped), Hello Monday (illustrated grid, slow to load), Work & Co (thumbnail mosaic), Obys (WebGL slider), Morphin "Pinned Scroll Motion Showcase" (scattered images, no case info), Morphin "Viscose Carousel" (WebGL liquid ring, build too heavy), Skiper UI 80 "Projects Showcase" (Pro; hover list, same pattern as Dogstudio), Superside "Success stories" (card strip cut at the edge, the pattern rejected in round 2), Fiddle.Digital (one full screen per case, like the current build).
#### Candidate 3 — Rejouice "Highlights"  (primary)
- Screenshot: screenshots/r3-cases-3.png (+ .webm)
- Live: https://rejouice.com/#:~:text=Highlights — selector `div.featured-works`
- Layout: full-bleed, 2.2 vh. A "Highlights" label with "See the work ↗", then one featured case as a full-width video, then 2 cases as halves, with the client logo over the media. 375 px: stacked.
- Motion: load: the videos autoplay · scroll: Lenis plus a media reveal · hover: none measured · cursor/ambient: the videos.
- Score: 9.0 — fit 7 · craft 10 · motion 8 · build 7 · +1 same industry
- Why: the most cinematic, with weight on 3 lead cases. It lacks the result and tags on the media, and it needs screen recordings of our sites.
- Build from: reverse-engineer (reanimate) the media reveal and the grid rhythm; videos from case screen recordings.

---

# Round 4 — hero, servicos, svc-guia (2026-12-23)
Requested 2026-12-23: no pick for hero and servicos in round 3, so new references were found. The new section svc-guia is the long SEO article on each service page (`src/components/sections/svc-guia/SvcGuia.astro`). Chosen: 2026-12-23 — none. The person rejected every round-4 candidate (hero, servicos, svc-guia). Their svc-guia comment: split the long text into several more fun sections instead of one long article. For hero and servicos they asked for something bolder and more animated (round 5). The round-4 screenshots and clips were deleted. Picker: https://claude.ai/artifact/TeMhaPqTwcLYd81n6dxHkn (`.ylp/picker-data.json`; the round-3 picker is archived in `.ylp/round-3/`).
Excluded: every site shown in rounds 2 and 3 for hero or servicos.
Method: headless Playwright, the same probe as round 3 (reveal/scrub, hover census, 375 px pass). Videos are short low-resolution clips (640×400, about 10 s, under 2 MB each): `r4-<section>-<n>.webm`. Scores are by the orchestrating agent acting as judge; no separate judge agent ran. Option 0 in each section is the current build (`r4-<section>-0.png`).

## hero
Pool (screened, not kept): Raycast (red 3D stripes; weak fit), Resend (testimonial hero), Ramp (email input + product UI; same pattern as Semrush), V4 Company (red brand hero; cookie banner), COLLINS (serif statement only), 10up (editorial collage), Clay (hero not located headless).
Shown, not chosen (round 4): Squarespace; Agência Mestre; Fueled; Semrush; Mailchimp.

## servicos
Pool (screened, not kept): V4 Company (list of solution links), Clay (statement + photos), Ramp (bento; close to the rejected Stripe/Supabase bentos), Raycast (product demo), Morphin "Animated Expandable Card Stack" (single small stack), Skiper UI 90 (gradient hover cards), Agência Mestre "Nossos Serviços" (dense link columns; same site as candidate 5).
Shown, not chosen (round 4): Squarespace "Grow your business"; Agência Mestre "Que tipo de ajuda sua empresa precisa?"; COLLINS "Programs"; Semrush "Solutions"; Mailchimp "Recommended for your business".

## svc-guia
Pool (screened, not kept): PostHog handbook (3-column docs with sticky TOCs; 7.75 and same sticky-TOC pattern as Analog), HubSpot blog (standard blog), Semrush blog (pop-up over the article), Ahrefs "Beginner's Guide to SEO" (chapter hub with book-spine index, not an article page), Conversion blog (BR; standard blog with a newsletter rail), Backlinko (blocked), Stripe resources (article not found).
Shown, not chosen (round 4): Nielsen Norman Group (artigo); Google Search Central (guia); Moz "What is SEO?"; Linear Method; Analog Blog "SEO: 104 Tips".


---

# Round 5 — hero + servicos (bold, animated), svc-guia (several sections) (2026-12-23)
Requested 2026-12-23. For hero and servicos the person asked for something "mais ousado e animado": award-level studio sites with kinetic type, scroll-driven or pinned motion, WebGL or shader backgrounds and cursor effects; motion is scored against that. For svc-guia, the long SEO text is split into several visual sections: each candidate is a series of 3–5 sections from one site, captured as one labelled strip. Chosen: 2026-12-23 — hero: primary candidate 3 (monopo london), without the fluid-glass bubble; the background is to be tested with several React Bits Background Studio backgrounds (starting with https://reactbits.dev/tools/background-studio?bg=grainient). servicos: primary candidate 18 (monopo london "Services"). svc-guia: on hold until the new sections are built. Picker: https://claude.ai/artifact/P3cdAhWW9hGMg9XiDjjQAb (`.ylp/picker-data.json`; round-4 picker archived in `.ylp/round-4/`).
Excluded: every site shown in rounds 2–4 for the same section. The Awwwards MCP returned 403 again, so the candidates come from studio sites, Skiper UI and Morphin, all opened with headless Playwright. Each candidate also got a two-frame motion check (1.5 s apart, cursor moved) and a short clip, `r5-<section>-<n>.webm` (640×400, about 10 s, 1–1.7 MB). Scores are by the orchestrating agent acting as judge. Option 0 in each section is the current build.

## hero
Pool (screened, not kept): Cuberto (centred headline + video card; Cuberto was the round-2 servicos pick, so not repeated), Immersive Garden (WebGL; blank in headless), Phantom (WebGL grid; not found headless), Exo Ape (not rendered headless), Rejouice (giant wordmark + showreel; already the cases pick), Skiper UI 36 "Interactive 3D Hero" (7.5: weak fit), ENVOY (big type over 3D product video).
#### Candidate 5 — Antinomy Studio
- Screenshot: screenshots/r5-hero-5.png (+ screenshots/r5-hero-5.webm)
- Live: https://www.antinomy.studio/
- Layout: Largura total, 1 tela. Uma frase curta no topo à esquerda ("Antinomy is an independent design studio…") e, abaixo, mídia em tela cheia com uma pilha de palavras gigantes em caixa alta (CULTURE · FILM · ART · FASHION) rolando na vertical. A mídia troca entre cortes de vídeo e animações dos projetos. Em 375 px a pilha de palavras ocupa a tela.
- Motion: Ao carregar: as palavras gigantes rolam na vertical em loop e a mídia de fundo troca de corte a cada poucos segundos (12 vídeos e 3 canvas na página) · Na rolagem: a mídia desliza para dar lugar aos cases · No hover: os links do menu mudam de opacidade · Cursor: a mídia responde ao movimento.
- Score: 9.5 — fit 8 · craft 9 · motion 9 · build 8 · +1 mesma área (estúdio)
- Why: A pilha de palavras rolando vira o nosso público e os serviços ("POUSADAS · RESTAURANTES · CONSULTÓRIOS · SITES · SEO · APPS") sobre os nossos sites no ar. Movimento forte, com tipografia que já é nossa (Bricolage 800).
- Build from: Reverse-engineer (reanimate) a rolagem de palavras (GSAP, loop vertical com SplitText) e a troca de mídia (vídeos curtos dos cases). Sem WebGL obrigatório: risco baixo.
#### Candidate 3 — monopo london
- Screenshot: screenshots/r5-hero-3.png (+ screenshots/r5-hero-3.webm)
- Live: https://monopo.london/
- Layout: Largura total, 1 tela, fundo preto. No centro, uma frase grande em 3 linhas ("We are a brand of collective creativity") sobre um gradiente fluido laranja e azul. No pé, três colunas curtas (cidade, posicionamento, serviços) e uma seta. Em 375 px a frase ocupa a largura e o gradiente fica atrás.
- Motion: Ao carregar: as letras da frase se embaralham em caracteres japoneses e se resolvem em inglês (scramble); o gradiente fluido se move sem parar (canvas WebGL) · Na rolagem: o gradiente acompanha e a página passa aos cases (Lenis) · No hover: nenhum medido no headless · Cursor: um círculo segue o ponteiro e deforma o gradiente.
- Score: 9.25 — fit 7 · craft 10 · motion 10 · build 6 · +1 mesma área (agência)
- Why: O efeito mais marcante do grupo: o gradiente vira lima e violeta sobre grafite, e o scramble resolve a nossa frase ("Sites que resolvem o problema do seu negócio"). Fica faltando CTA, que entra abaixo da frase.
- Build from: Reverse-engineer (reanimate) o scramble (GSAP ScrambleText ou SplitText) e o gradiente. Risco de build: o gradiente é WebGL (shader); dá para fazer com um shader leve em canvas ou, mais seguro, com manchas em CSS blur animadas.
#### Candidate 8 — darkroom.engineering
- Screenshot: screenshots/r5-hero-8.png (+ screenshots/r5-hero-8.webm)
- Live: https://darkroom.engineering/
- Layout: Largura total, 1 tela, fundo preto. Título gigante em caixa alta, condensado, em vermelho, de lado a lado ("WHERE THINGS GET DEVELOPED", 200 px). Abaixo, colunas curtas em fonte mono (localização, lista, manifesto) e um botão "Manifesto". Em 375 px o título quebra em várias linhas e ocupa a tela.
- Motion: Ao carregar: o texto mono entra digitado e as colunas aparecem · Na rolagem: o título sobe e a página passa a vídeos dos projetos em tela cheia · No hover: os links ganham sublinhado · Cursor: nenhum medido.
- Score: 8.75 — fit 7 · craft 9 · motion 6 · build 9 · +1 mesma área (estúdio de desenvolvimento)
- Why: É ousado pela tipografia: uma frase nossa gigante em lima, de borda a borda ("SITES QUE TRAZEM CLIENTE"), com a explicação em fonte mono. O movimento é menor que nos outros; ele vem da entrada do texto.
- Build from: Tipografia com SplitText (entrada por letra) e efeito de digitação no texto mono, via GSAP. Sem WebGL: risco baixo.
#### Candidate 2 — 14islands
- Screenshot: screenshots/r5-hero-2.png (+ screenshots/r5-hero-2.webm)
- Live: https://14islands.com/
- Layout: Largura total. Uma frase grande à esquerda ("We harness design, engineering, and AI to craft brands that stand out…") e, abaixo, um painel de vídeo largo com os projetos. Na rolagem o painel cresce até a tela cheia. Em 375 px a frase quebra e o painel fica abaixo.
- Motion: Ao carregar: o painel de vídeo troca de projeto · Na rolagem: o painel cresce até a tela cheia; a página usa um canvas WebGL por cima do DOM (ScrollRig) para distorcer as imagens · No hover: os links do menu deslocam e mudam de opacidade · Cursor: nenhum medido.
- Score: 8.5 — fit 7 · craft 9 · motion 8 · build 6 · +1 mesma área (agência)
- Why: A frase vira a nossa promessa, e o painel mostra os nossos sites rodando e cresce na rolagem até virar a seção de cases. Risco de build: a distorção das imagens é WebGL.
- Build from: Reverse-engineer (reanimate) o painel que cresce na rolagem (ScrollTrigger com scale e clip-path). A distorção WebGL é opcional; sem ela, o risco é baixo.
#### Candidate 9 — Dogstudio
- Screenshot: screenshots/r5-hero-9.png (+ screenshots/r5-hero-9.webm)
- Live: https://dogstudio.co/
- Layout: Largura total, 1 tela. Um lobo 3D gigante em cena escura e azul, com galhos e partículas. Sobre ele, o título serifado em 4 linhas ("We Make Good Shit") e uma linha curta no canto. Em 375 px a cena 3D fica atrás do título.
- Motion: Ao carregar: um preloader em sprite, depois a cena 3D aparece e respira (pulsing UI) · Na rolagem: a câmera se move pela cena · No hover: o botão do menu se desloca · Cursor: a cena 3D gira um pouco seguindo o ponteiro.
- Score: 8.5 — fit 6 · craft 10 · motion 10 · build 4 · +1 mesma área (estúdio)
- Why: É o mais impressionante, mas depende de um modelo 3D próprio (o lobo é a marca deles). O nosso seria o "C crescente" em 3D. Risco de build alto.
- Build from: Reverse-engineer (reanimate) da câmera e do giro com o cursor. Risco de build alto: precisa de um modelo 3D (Three.js / R3F), que não está na stack. Alternativa: o logo em SVG com parallax de camadas.

## servicos
Pool (screened, not kept): Rejouice "Capabilities" (typographic lists; static, and already the cases pick), Dogstudio "crafting emotional experiences" (text over the 3D scene), Antinomy (single case card), Skiper UI 16 "Card stack scroll" (same pattern as the rejected Morphin stack), Skiper UI 31 "Text scroll animation" and 88 "3D rolling text" (same site as candidate 6; one per site), Design Studio (bold colour block, little motion), monopo "You need a fresh perspective" (same site as candidate 18), Lusion reel (did not render headless), BASIC/DEPT (photo hero only).
#### Candidate 18 — monopo london "Services"
- Screenshot: screenshots/r5-servicos-18.png (+ screenshots/r5-servicos-18.webm)
- Live: https://monopo.london/services#:~:text=COMMUNICATIONS
- Layout: Largura total, 1,4 tela, fundo claro. Uma frase grande no topo e um botão. Abaixo, 3 colunas altas separadas por fios, cada uma com um número gigante (01 · 02 · 03), o nome do serviço (BRANDING · COMMUNICATIONS · DIGITAL) e, no pé da coluna, a lista de entregas em caixa alta. Em 375 px as colunas ficam empilhadas.
- Motion: Ao carregar: nenhuma · Na rolagem: a frase do topo fica fixa enquanto as colunas sobem (1 elemento sticky) · No hover: o botão muda de cor e de borda · Cursor: o círculo que segue o ponteiro, igual ao do site todo.
- Score: 9.25 — fit 9 · craft 9 · motion 6 · build 9 · +1 mesma área (agência)
- Why: São exatamente 3 colunas para os nossos 3 serviços: número gigante, nome e a lista de entregas no pé. A ousadia vem da tipografia. O movimento é discreto e dá para reforçar com os números contando ou subindo na rolagem.
- Build from: Grade de 3 colunas no container, com o utilitário de tipo display nos números. Movimento: o sticky vem de reverse-engineer (reanimate); a entrada dos números e das listas é adicionada com SplitText e ScrollTrigger.
#### Candidate 3 — ENVOY "Connected Customer Experiences"
- Screenshot: screenshots/r5-servicos-3.png (+ screenshots/r5-servicos-3.webm)
- Live: https://www.weareenvoy.com/#:~:text=Connected%20Customer%20Experiences.
- Layout: Largura total, 1,8 tela, fundo grafite. À esquerda, um título de 55 px em 3 linhas e um parágrafo. À direita, uma lista numerada (01 Brand Innovation · 02 Digital Transformation · 03 Growth Acceleration). Abaixo, uma grade de 6 cards com a imagem do trabalho e o nome da área (Brand & Strategy, Commerce, Websites…). Em 375 px tudo fica empilhado.
- Motion: Ao carregar: nenhuma · Na rolagem: os cards aparecem em sequência (reveal) · No hover: nenhum medido no headless · Cursor: nenhum. O hero do mesmo site troca vídeos de fundo em crossfade.
- Score: 9.0 — fit 9 · craft 8 · motion 7 · build 8 · +1 mesma área (agência)
- Why: A lista numerada traz os 3 serviços, e a grade abaixo mostra os nossos sites de cada área. No tema grafite fica forte. É mais "agência" que animado: o movimento é de entrada.
- Build from: Reverse-engineer (reanimate) o reveal dos cards. A lista e a grade são links simples no container, com as capturas dos cases.
#### Candidate 6 — Skiper UI 52 "ExpandOnHover"
- Screenshot: screenshots/r5-servicos-6.png (+ screenshots/r5-servicos-6.webm)
- Live: https://skiper-ui.com/v1/skiper52
- Layout: Uma faixa horizontal de painéis de imagem altos e estreitos, lado a lado. O painel em foco se abre e fica largo, e os outros encolhem. Na demo são 11 painéis com capas de projetos. Em 375 px a faixa fica vertical.
- Motion: Ao carregar: nenhuma · Na rolagem: nenhuma · No hover: o painel sob o cursor se expande em largura com mola (framer-motion) e os vizinhos encolhem; o conteúdo do painel aparece · Cursor: o próprio hover guia a faixa.
- Score: 8.5 — fit 8 · craft 8 · motion 9 · build 9 · 0
- Why: Com 3 painéis, cada serviço é uma capa grande (o site da pousada, o gráfico de SEO, o app). O painel em foco abre e mostra o problema, o resultado e "Ver o serviço". É bem tátil no desktop.
- Build from: Componente grátis do Skiper UI (pnpm dlx shadcn add @skiper-ui/skiper52; depende de framer-motion, que já temos como motion/react). Adaptar para 3 painéis e conteúdo de texto.
#### Candidate 9 — Morphin "Pinned Scroll Motion Showcase" (premium)
- Screenshot: screenshots/r5-servicos-9.png (+ screenshots/r5-servicos-9.webm)
- Live: https://morphin.dev/components/pinned-scroll-motion-showcase
- Layout: Uma tela fixa (pinned) com duas frases grandes nos cantos ("Still by design" à esquerda, "Moving by choice" à direita) e dezenas de imagens pequenas espalhadas, que voam e se reorganizam com a rolagem. Em 375 px a mesma tela fixa.
- Motion: Ao carregar: as imagens ficam espalhadas em profundidade · Na rolagem: a seção fica fixa (GSAP) e as imagens voam, giram e se agrupam enquanto o texto troca (de estático a "motion"); é a cena com mais movimento do grupo · No hover: nenhum · Cursor: nenhum.
- Score: 8.25 — fit 7 · craft 9 · motion 10 · build 7 · 0
- Why: As frases viram os serviços ("Sites que vendem" · "Google que encontra" · "Apps que funcionam") e as imagens são capturas dos nossos sites voando até formar cada serviço. Muito animado, mas o texto de cada serviço fica curto.
- Build from: Premium section Morphin. O código é só Pro: reverse-engineer (reanimate) pela demo https://cdn.morphin.dev/camellia/screens/a77be38b-3915-4925-8e04-f3a699cb469b/index.html (pin + timeline com ScrollTrigger). Sem WebGL: risco médio.
#### Candidate 13 — 14islands "Services"
- Screenshot: screenshots/r5-servicos-13.png (+ screenshots/r5-servicos-13.webm)
- Live: https://14islands.com/services#:~:text=Strategy
- Layout: Largura total, 1,6 tela, fundo preto. Um rótulo "SERVICES" à esquerda e, à direita, grupos de listas (Strategy, Branding, Design, Development), cada um com o nome do grupo em cinza e 5 a 7 itens brancos. Antes disso, uma frase grande com fotos da equipe. Em 375 px vira 1 coluna.
- Motion: Ao carregar: nenhuma · Na rolagem: os grupos aparecem e a página usa o canvas WebGL (ScrollRig) nas imagens · No hover: nenhum medido · Cursor: nenhum.
- Score: 8.5 — fit 8 · craft 8 · motion 5 · build 9 · +1 mesma área (agência)
- Why: Os 3 grupos viram os 3 serviços, com as entregas em lista, num painel preto. É o mais sóbrio dos cinco: vale se você quiser o ousado no hero e um "O que fazemos" mais calmo.
- Build from: Lista simples no container, com o utilitário stage. Movimento adicionado: entrada dos grupos com SplitText e ScrollTrigger.

## svc-guia
Pool (screened, not kept): HubSpot CMS (alternating rows + FAQ; 8.0, same pattern as Webflow/Wix), Digital Silk (only the before/after carousel was found), Siteimprove (cookie modal could not be hidden), Ramotion, Clay and Halo Lab service pages (404), Conversion (404), Locaweb and GoDaddy (blocked or empty).
#### Candidate 2 — Netguru "Web Development Services"
- Screenshot: screenshots/r5-svc-guia-2.png (+ screenshots/r5-svc-guia-2.webm)
- Live: https://www.netguru.com/services/web-development#:~:text=Web%20development%20services%20for%20every%20part
- Layout: Uma série de 5 seções claras, cada uma com o título à esquerda e uma linha de apoio à direita: (1) grade de cards dos tipos de serviço, com ícone, título e texto; (2) 4 números grandes (18+ anos, 2000+ projetos, NPS, nota no Clutch); (3) os 6 passos do projeto em cards numerados 01–06 em escada; (4) 4 cards de princípios técnicos (Core Web Vitals, WCAG, segurança, IA); (5) FAQ em accordion com o título fixo à esquerda.
- Motion: Ao carregar: nenhuma · Na rolagem: os cards de cada seção entram em sequência (reveal medido em 6 elementos) · No hover: os cards mudam levemente · Cursor: nenhum. O título do FAQ fica fixo (sticky).
- Score: 9.5 — fit 10 · craft 8 · motion 6 · build 10 · +1 mesma área (agência de desenvolvimento)
- Why: É o nosso texto já quebrado: "O que entregamos" vira a grade, os números viram prova, "Como funciona" vira os passos em escada, "O que todo site precisa" vira os princípios e as perguntas vão para o FAQ. Cada bloco tem um formato diferente, então a leitura não cansa.
- Build from: Cada seção com componentes que já temos (SectionHeader, Card do shadcn, Accordion). Movimento adicionado: entrada em sequência com ScrollTrigger e os números contando. O texto sai do Markdown atual dividido por H2.
#### Candidate 8 — Hostinger "Website Builder"
- Screenshot: screenshots/r5-svc-guia-8.png (+ screenshots/r5-svc-guia-8.webm)
- Live: https://www.hostinger.com/website-builder#:~:text=Finally%2C%20build%20that%20website
- Layout: Uma série de 4 seções com um menu de pílulas fixo no topo (Pricing · How it works · Templates · Marketing · FAQ) que marca a seção atual: (1) título centralizado + abas + bento de cards com foto e UI; (2) bloco escuro roxo com título enorme à esquerda e mock da ferramenta à direita; (3) título + 4 cards com imagem e legenda; (4) bloco escuro com 3 cards ilustrados (visibilidade, integrações, e-mail).
- Motion: Ao carregar: nenhuma · Na rolagem: o menu de pílulas fica fixo e a pílula ativa acompanha a seção; os blocos escuros e claros se alternam · No hover: nenhum medido · Cursor: nenhum. Os cards têm mini UIs animadas (campo de prompt, botão "Generate").
- Score: 9.0 — fit 9 · craft 9 · motion 8 · build 8 · +0.5 área vizinha (sites para pequenos negócios)
- Why: O menu de pílulas fixo vira o índice do guia ("O que é · Páginas · Preço · Como funciona · Perguntas"), e cada H2 ganha um bloco próprio, alternando grafite e claro. É o mais "divertido" de navegar.
- Build from: Menu de pílulas sticky com scroll-spy (o post-corpo já tem um). Cada bloco com Card do shadcn e o utilitário stage para os escuros. Mini UIs são ilustrações SVG simples.
#### Candidate 1 — Webflow "SEO"
- Screenshot: screenshots/r5-svc-guia-1.png (+ screenshots/r5-svc-guia-1.webm)
- Live: https://webflow.com/seo#:~:text=All%20the%20power%20you%20need
- Layout: Uma série de 5 seções: (1) uma frase de abertura curta; (2) e (3) blocos de recurso alternados, cada um com título e texto à esquerda e um mock escuro da ferramenta à direita (schema, metadados, sitemap, redirects, alt text: um bloco por tema); (4) uma frase grande centralizada com uma ilustração da pontuação e "Your top 3 priorities"; (5) FAQ com o título grande à esquerda.
- Motion: Ao carregar: nenhuma · Na rolagem: o mock de cada bloco fica fixo (1 sticky por bloco) enquanto o texto passa · No hover: os links mudam · Cursor: nenhum.
- Score: 9.0 — fit 9 · craft 9 · motion 7 · build 9 · +0.5 área vizinha (SEO de sites)
- Why: Cada tópico de SEO vira um bloco com um mock que mostra a ideia ("como o Google lê o título", "o sitemap", "o redirecionamento"). Explica sem parecer artigo, e casa com o desenho técnico do site.
- Build from: Blocos alternados no container, com mocks em HTML/SVG (como os do processo). O sticky vem de reverse-engineer (reanimate). FAQ com o Accordion que já existe.
#### Candidate 3 — WebFX "SEO"
- Screenshot: screenshots/r5-svc-guia-3.png (+ screenshots/r5-svc-guia-3.webm)
- Live: https://www.webfx.com/seo/#:~:text=SEO%20Services%20for%20Agentic%20Search
- Layout: Uma série de 4 seções: (1) grade de 2×2 cards de serviço, com etiqueta, texto, tempo de leitura e "View Full Story"; (2) faixa de 3 números grandes com ícone pontilhado (1.8x, 200+, $2B); (3) "See what's possible with SEO": grade de 3×2 cards de case com o serviço, as tecnologias, o resultado em destaque e o logo; (4) FAQ em accordion com links laterais (glossário, estatísticas, blog).
- Motion: Ao carregar: nenhuma · Na rolagem: nenhuma medida · No hover: os cards ganham sombra · Cursor: nenhum.
- Score: 8.5 — fit 8 · craft 7 · motion 5 · build 10 · +1 mesma área (agência de SEO)
- Why: Mostra como juntar o guia com a prova: números de resultado e mini cases no meio do texto, e o FAQ com links para o blog. É o menos animado e o mais "vendedor".
- Build from: Seções com Card do shadcn e Accordion. Movimento adicionado: números contando e entrada dos cards com ScrollTrigger.
#### Candidate 6 — Wix "SEO"
- Screenshot: screenshots/r5-svc-guia-6.png (+ screenshots/r5-svc-guia-6.webm)
- Live: https://www.wix.com/seo#:~:text=Personalized%20SEO%20Setup%20Checklist
- Layout: Uma página longa com ritmo variado, em 4 trechos: (1) depoimento grande em itálico sobre fundo lilás (John Mueller, do Google) e a checklist de SEO; (2) mock da checklist e uma faixa azul-escura com 3 colunas ("Optimize your SEO workflow"); (3) blocos alternados de recurso com capturas da ferramenta ("Get control of your SEO settings", "Flexible URL redirect manager"); (4) régua de integrações (Google, Semrush…) e FAQ em duas colunas.
- Motion: Ao carregar: nenhuma · Na rolagem: nenhuma medida · No hover: os links mudam · Cursor: nenhum. O depoimento é um carrossel com setas.
- Score: 8.25 — fit 8 · craft 8 · motion 6 · build 9 · +0.5 área vizinha (sites para pequenos negócios)
- Why: Mostra como alternar formatos para quebrar o texto: citação, checklist, faixa colorida, blocos com imagem, logos e FAQ. Dá variedade, mas cada trecho é bem comum sozinho.
- Build from: Seções com Card, Carousel (depoimento) e Accordion do shadcn, alternando fundo claro, mist e stage. Sem movimento clonado.

# Round 6 — svc-guia split in 3 sections (2026-12-28)
The long guide at the end of each service page is split in 3 parts by `<!-- guia:entenda|preco|escolha -->` markers in the service Markdown (`src/lib/guia.ts`). Candidate notes: `.ylp/references/r6-svc-entenda.md`, `r6-svc-preco.md`, `r6-svc-escolha.md`; scores in `r6-scores.md`. Picker: https://claude.ai/artifact/ABss8v39XoVBwE2i9aHXEP (round-5 picker archived in `.ylp/round-5/`).
Chosen: 2026-12-28.
- svc-entenda: primary 1 (Attio "Your team, amplified"); detail 12 (Morphin "Stacked Scroll Cards with 3D Tilt"). Comment: "eu gostei mt do Attio, tente fazer ele e ignore o Morphin, caso eu n goste dele vc fara o Morphin". Build Attio only; Morphin is the fallback.
- svc-preco: no pick yet. Comment: build the other 2 sections first, then choose this one with them done. Until then svc-guia renders the "preco" part as plain text.
- svc-escolha: primary 2 (Unikorns Work "See how Unikorns Work fits your business needs").
