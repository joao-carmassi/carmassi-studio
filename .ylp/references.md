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
