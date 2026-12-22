# References
Chosen: 2026-12-21 — style: principal 3 (liquidGL demo (NaughtyDuk)) · navbar: principal 1 (Framer "Navbar Liquid Glass" (demo Lumen)) · hero: principal 5 (Morphin Shaders Hero) · problems: principal 3 (Skiper UI Hover expand (skiper35)) · services: principal 4 (hyaline Services) · cases: principal 5 (Morphin Liquid Glass Carousel) · process: principal 3 (Skiper UI SVG follow scroll (skiper19)) · faq: principal 7 (Webflow, FAQ por categorias) · contact: principal 3 (Metalab "Say hey."): gostei disso ser um form e um footer · footer: (sem escolha) · blog: principal 3 (Linear Now): gostei bastante do estilo das imgs desenhadas e quero isso tbm

## Liquid glass direction

For Carmassi Studio (graphite #0A0C09, lime #8CB31D, Bricolage Grotesque + Inter, light + dark).

- Backdrop: design it first. Dark theme: graphite with large soft lime and deep-green blobs and one giant ghost word per section (style 1), hairline grid and crop marks (style 2). Light theme: off-white with the same blobs in pale lime plus graphite type shapes. Photo or case screenshots and big Bricolage type are the things the glass must bend (styles 3 and 4). Use only backdrop elements the library can see: gradients, images, video, text, inline SVG (no shadows, ::before, conic, rotated or filtered layers).
- Where glass is: floating pill nav, primary/secondary CTAs, tabs (services and cases filters), badge, WhatsApp button, small card over a case image, FAQ accordion, one hero lens or one fixed edge strip. Not glass: headlines, body text, service lists, forms' layout boxes, footer. At most 2 to 4 glass surfaces per viewport.
- Palette/type/radius/density: graphite or off-white ground, lime only as the backdrop glow and the one solid accent (text on glass stays graphite or white, checked in both themes); Bricolage Grotesque heavy and tight for headlines, Inter for UI; full pills for controls, about 24 to 28 px on panels; airy, one idea per viewport, generous gaps of 8 px or more between glass buttons.
- Motion: ghost words and blobs drift slowly; content passes under the glass nav on scroll (nav stays `live`); glass swells and stretches on hover/press and merges for grouped buttons (GlassButtonGroup); optional wide edge band that distorts scrolling type. Respect prefers-reduced-motion with the library's CSS fallback.

### Chosen style reference
#### Candidate 3 — liquidGL demo (NaughtyDuk) (primary)
- Screenshot: screenshots/style-3.png (hero + glass tab bar), screenshots/style-3b.png (glass music card over gradient)
- Live: https://liquidgl.naughtyduk.com — selector: the dark rounded "stage" sections
- Layout: light grey page with large contained dark rounded "stages" (about 24 px radius) holding a blue/black fluid gradient; glass lives only inside the stages. Sparse, large stages.
- Motion: load none noted · scroll sticky glass tab bar over scrolling content, card shifts slightly with the stage · hover demos page shows hover swell · cursor/ambient none noted.
- Score: 7.3 — fit 6 · craft 7 · motion 7 · build 7 · +0.5 — dark "stages" holding glass inside a light page give a clean light-theme pattern; the lens is soft and the page reads as library docs
- Why: contained dark stages with glass inside map to a graphite studio with lime gradients; the light page vs dark stage contrast also gives a clean light-theme layout.
- Build from: reverse-engineer (reanimate) for the stage/section rhythm; glass from Liquid Glass UI.

Note: the chosen style reference is liquidGL demo: dark gradient "stages" behind glass, inside the page (glass only over designed dark gradient stages, light/dark page around them).

## Industry pattern

| # | Site | URL | Sections in order |
| --- | --- | --- | --- |
| 1 | thoughtbot (dev + design, US) | https://thoughtbot.com | navbar · hero (credibility claim) · featured case · services · outcomes counter ("1,000+ outcomes") · service highlight · client success · company · resources/blog · CTA "what does success look like" · footer |
| 2 | Clay (branding/UX) | https://clay.global | navbar (+industries) · hero · second hero (vertical pitch) · client cards x14 · philosophy statement · news · FAQ · CTA "Let's talk" · footer |
| 3 | Nectafy (content/thought leadership) | https://www.nectafy.com | navbar · hero (outcome promise) · opportunity/problem · solution (how we help) · choose-your-path (service options) · "not for everybody" qualifier · CTA · newsletter · footer |
| 4 | Single Grain (SEO/growth) | https://www.singlegrain.com | mega-nav · hero (problem framing) · "how buyers find you now" · approach · years of experience · results · 90-day path to pipeline · frameworks/resources · footer |
| 5 | 10up (WordPress dev) | https://10up.com | navbar · hero statement · client logos · blog · CTA "let's build" · footer |
| 6 | UpSites (BR, web) | https://upsites.digital | navbar · hero · intro to company · how to hire · portfolio · cases · process · how we build · site types · managed sites · testimonials · what you receive · CTA · "does your current site keep up?" · related services · FAQ · articles · footer · multi-step brief form (project type, deadline) |
| 7 | RankMaster (BR, SEO/GEO) | https://rankmaster.com.br | navbar · hero (+WhatsApp) · promise (brand cited by AI) · technology · "future of search" · press recognition · client logos · niches covered · CTA · footer |
| 8 | Conversion (BR, SEO) | https://conversion.com.br | navbar · hero · client logos · services · newsletter · awards · own product · research reports · testimonials · cases · rich content · news · CTA "schedule a meeting, tell us your goals" · footer |
| 9 | Digital Silk (web design) | https://www.digitalsilk.com | navbar · hero · intro/positioning · "built to convert" · 3 untitled capability/case blocks · services · differentiators · locations · CTA · footer |
| 10 | Ignite Visibility (SEO) | https://www.ignitevisibility.com | mega-nav · hero · stat counters (7M+, 1%) · footer w/ service links (rest not readable) |
| 11 | Ueno (design studio) | https://ueno.co | navbar · hero intro line · client-name marquee (x3) · work grid · footer |
| 12 | WebFX (marketing) | https://www.webfx.com | navbar · hero · positioning ("revenue growth partner") · results · attribution problem · "revenue engine" by service · team · CTA · publications/research · footer with cumulative stats |
| 13 | Finsweet (Webflow dev) | https://finsweet.com | navbar · hero (who we build for) · case · case · "extension of your team" benefit · testimonials · efficiency/scale · culture · retention · careers · CTA · services · work · client logos · footer |
| 14 | Refokus (brand/web) | https://www.refokus.com | navbar · hero · statement · founder testimonials · "we show who you've become" · taste/quality statement · footer (work grid between) |

### Recurring set (>= 7 of 14)
| Section | Sites | Count |
| --- | --- | --- |
| Navbar with services + work + contact | all | 14/14 |
| Hero | all | 14/14 |
| Footer (links, contact, often CTA) | all | 14/14 |
| Closing CTA band before footer | 1,2,3,5,6,7,8,9,12,13 | 10/14 |
| Services / what we do | 1,3,4,6,8,9,12,13 | 8/14 |
| Cases / work / portfolio | 1,2,6,8,11,13,14 + results blocks in 4,12 | 8/14 |
| Blog / resources / news | 1,2,3,4,5,6,8,12 | 8/14 |
| Client logos / social proof strip | 2,5,7,8,11,13 | 6/14 (borderline) |

### Less common but useful
- Results / metrics: 1,4,10,12 (+7 press) — 5/14. Numbers as proof of outcomes.
- Testimonials: 6,8,13,14 (+1 "client success") — 5/14.
- Problem / opportunity block: 3,4,7,12 and 6 ("does your current site still keep up?") — 5/14. Fits the "problem-solving" positioning.
- Process / how it works: 4 (90-day path), 6 (two blocks) — 3/14.
- "Not for everybody" qualifier: 3 (and tone of 14) — 2/14. Filters bad leads.
- FAQ: 2, 6 — 2/14, but strong for SEO (PAA questions).
- About/team/culture: 1,2,13,12 — 4/14.
- Newsletter capture: 3,8 — 2/14.
- Multi-step brief form (project type, deadline, contact): 6 — conversion pattern close to our contact form.
- WhatsApp: seen on rankmaster only among BR sites checked (UpSites and Conversion have none in the DOM).
- Pricing tiers: 0/14. Everyone says "talk to us". Our blog "quanto custa" posts cover the gap.

## Recommended sections for Carmassi Studio

Liquid glass, light + dark, pt/en/es. Copy is draft until the owner approves.

### Home
1. Navbar — logo, Services (3), Cases, About, Blog, language switch, theme toggle, WhatsApp/Contact button.
2. Hero — one-sentence outcome promise (problem solved, not tech), subline naming audience (restaurants, pousadas, professionals, agencies, startups), primary CTA "Tell me your problem" (form) + WhatsApp.
3. Problems we solve — 4-6 concrete client problems ("nobody finds my pousada on Google", "my site is slow/outdated", "I need a portfolio that brings clients"), each linking to the matching service.
4. Services — 3 cards (Web development, SEO, Front-end apps): problem it solves + outcome + link.
5. Cases (3 picks) — problem → solution → result, from Forno Boêmio, Refúgio da Pedra, Sabor com Arte, etc.; link to index.
6. How it works — 3-4 steps with time frame (talk, plan, build, launch/measure); "what you receive" list.
7. Who it's for / not for — short qualifier (no e-commerce); sets expectations.
8. Results / numbers — only real numbers (projects delivered, load speed, ranking gains); skip if not verifiable.
9. FAQ — price, timeline, free site vs professional, maintenance, languages; mirrors blog questions.
10. Latest posts — 3 cards.
11. Closing CTA band — form + WhatsApp.
12. Footer — services, cases, blog, contact, languages, social, legal.

### Service page template (x3)
1. Hero — service name as a problem/outcome, CTA.
2. Problem — symptoms the client recognises (3-5 bullets).
3. What you get — deliverables list.
4. Process — steps and timeline.
5. Related cases — 1-2 case cards for that service.
6. Who it's for — segments (restaurants, pousadas, professionals, agencies, startups).
7. FAQ — service-specific, includes cost question without a fixed price (what affects it).
8. Related posts.
9. CTA — form + WhatsApp.

### Cases index + case template
Index: intro line, filter by service/segment, grid of case cards (cover, client, one-line result).
Template:
1. Hero — client, segment, services used, headline result.
2. Problem — what hurt before.
3. Solution — what was built/changed, 2-3 screens.
4. Result — numbers or observable outcome (be honest if qualitative).
5. Stack / what was done — short tags.
6. Next case + CTA.

### About
1. Hero — who is behind the studio and the problem-first approach.
2. Story / why — short, first-person.
3. Principles — 3-4 ways of working (solve first, plain language, measurable).
4. Skills/stack — brief, non-jargon.
5. Languages & markets — pt/en/es, Brazil first.
6. CTA.

### Contact
1. Short intro + response time promise.
2. Form — name, email, what is your problem (select: new site / SEO / app / other), deadline, message; sends email. Optionally two steps like UpSites.
3. WhatsApp button + email + city/region.
4. What happens next — 3 steps.
5. FAQ mini (2-3 items).

### Blog index + post
Index: featured post, category filter (site, SEO, landing pages), cards with reading time, newsletter optional.
Post: title + date + reading time, TOC, body, inline CTA mid-article, author box, related posts, closing CTA, FAQ schema block when post answers questions.

## Copy patterns

Patterns only; no phrasing from these sites reused.
- Headline formula 1: "[audience] + [outcome they want]" (Finsweet-style "who we build for"; Refokus: who calls us and why). Name the buyer in the H1.
- Headline formula 2: state a changed reality, then position as the answer ("buyers search differently now, your system should too" structure — Single Grain). Works for SEO/GEO explanations.
- Problem blocks come before services at 5/14 sites, as 1 short heading + 3-4 recognisable symptoms; the solution block mirrors them one-to-one.
- Self-diagnostic question as a section heading ("does your current site still keep up with your growth?" — UpSites): invites a check, leads to CTA.
- Outcomes in the CTA, not "contact us": CTAs ask for a goal or success definition (thoughtbot, Conversion) instead of "submit".
- Proof types, in order of frequency: client logos, case cards with a named result, counters (leads, revenue, outcomes), testimonials, press/awards, own research/reports. Small studios without logos can lean on cases + honest numbers.
- Process is shown as a time-boxed path (e.g. first call to result in N days) rather than abstract phases.
- Honest qualifier ("not for everybody") builds trust and filters leads (Nectafy); fits Carmassi's "no e-commerce" line.
- Services framed as options to choose from ("which path suits you") instead of a feature list.
- BR sites push SEO keywords into headings (UpSites H2s repeat "criação de sites profissionais"); with our keyword list, keep H1 human and put keywords in H2/section titles and FAQ.

## Sections
### Navbar
#### Candidate 1 — Framer "Navbar Liquid Glass" (demo "Lumen Shelf") (primary)
- Screenshot: screenshots/navbar-1.png (dropdown open)
- Live: https://www.framer.com/marketplace/components/navbar-liquid-glass/ (free component; demo app https://giving-pluto-663390.framer.app/) - selector: first fixed DIV, 870x47 with `backdrop-filter: blur(20px)` (no stable id; preview is an iframe on the marketplace page)
- Layout: floating centred pill, ~870 px wide at 1440+, logo left, 4 items (2 with chevron), solid blue primary button "Buy" in the pill's right end. Dropdown = large panel under the pill: title + blurb + CTA on the left, 3 image cards on the right (maps to Servicos with 3 services). Component has switches for Layout (pill / bar / islands), Glass (clear / regular / frosted), Theme (light / dark), Dropdown (photos / custom).
- Motion: load none seen; scroll the bar stays fixed, backdrop passes under it; hover active item gets a lighter pill; click (not hover) opens the panel, chevron flips; cursor/ambient none.
- Liquid glass: real (SVG filter refraction, selectable clear/regular/frosted; blur 20 px under it). Light and dark themes both built in.
- Score: 8.0 — fit 9 · craft 8 · motion 7 · build 8 · +0 — pill plus a 3-card dropdown is the Serviços menu (3 services), with light and dark built in; add the language and theme buttons
- Why: closest to the brief: pill + dropdown with 3 big service cards + CTA + both themes in one component. Missing: language switch and theme toggle in the bar (add as two small glass buttons), mobile menu not inspected.
- Build from: reverse-engineer (reanimate) layout/dropdown timing from the demo URL; glass from Liquid Glass UI (GlassTabs for the items, GlassMenu / GlassPopover for the panel, GlassButton for WhatsApp).

### Hero
#### Candidate 5 — Shaders Hero Section (Morphin) (primary)
- Screenshot: screenshots/hero-1.png
- Live: https://morphin.dev/components/shaders-hero-section - selector: the component preview frame
- Layout: contained in the demo frame, 1 viewport; full-bleed shader image background; nav row (logo, Features, Pricing, Docs, Login pill) top; bottom-left stack: pill badge, serif-italic + sans headline ("Beautiful Shader Experiences"), 2-line subline, two CTAs (outline pill + solid white pill). 375 px: not measured.
- Motion: load - shader flow already moving (Paper Shaders mesh-style gradient waves) · scroll - none in demo · hover - CTA pills, nav links · cursor/ambient - shader reacts to pointer per component description; slow looping background
- Liquid glass: none (non-glass). Glass would go on the nav pill, both CTAs and the badge over the shader, which gives the glass a smooth, colourful, moving field to bend; this is the "designed backdrop" for free.
- Score: 7.3 — fit 6 · craft 7 · motion 7 · build 9 · +0 — non-glass; the content stack matches exactly and the shader is a ready backdrop for glass CTAs, but it is a generic SaaS hero
- Why: the cleanest copy-paste structure for the brief's content stack (badge, headline, audience subline, CTA + secondary CTA) over an animated backdrop; shader can be recoloured graphite + lime. It is the lowest-risk build.
- Build from: premium section Morphin https://morphin.dev/components/shaders-hero-section (code via shadcn CLI / Get code); backdrop from Paper Shaders https://shaders.paper.design
- FLAG: Morphin PRO: code is paywalled. Reverse-engineer (reanimate) from the demo page; do not rely on the shadcn CLI / Get code.

### Problems
#### Candidate 3 — Skiper UI "Hover expand" (skiper35) (primary)
- Screenshot: screenshots/problems-3.png
- Live: https://skiper-ui.com/v1/skiper35 - selector: the full-viewport rail list (class names not read)
- Layout: full-bleed, one viewport tall; a row of about 15 vertical rails separated by hairlines. At rest each rail is about 52 px wide with rotated text; the hovered rail grows to about 290 px with a photo and a rotated year. 375 px: not verified (rails would need to become a stacked accordion).
- Motion: load none · scroll none · hover: the rail under the pointer expands, neighbours squeeze and the photo reveals; the expanded rail follows the cursor from one rail to the next · cursor/ambient: none.
- Liquid glass: none. Flat dark with hairlines. Glass would go on the expanded rail's content card and the CTA inside it; the page-level backdrop must carry lime/graphite colour for the glass to bend.
- Score: 7.0 — fit 4 · craft 8 · motion 8 · build 8 · +0 — bold rail reveal, but it is made for many photo items, needs a mobile rework, and the glass has no natural place
- Why: 4-6 problems as rails ("Nao me acham" / "Site lento" / "Sem portfolio"...), hover or tap reveals the solution + link. It is a bold alternative to a card grid and fits the ruled, hairline direction of style 2.
- Build from: premium section Skiper UI https://skiper-ui.com/v1/skiper35 (shadcn CLI `@skiper-ui/skiper35`, as shown on the page). Mobile: turn the rails into a vertical accordion.
- FLAG: Skiper UI: code may be paywalled. Try `shadcn` CLI `@skiper-ui/skiper35` first; if it fails, reverse-engineer (reanimate) from the demo page. Mobile: rails become a vertical accordion.

### Services
#### Candidate 4 — hyaline (Framer studio template) (primary)
- Screenshot: screenshots/services-7.png
- Live: https://hyaline.framer.website/#services - selector `#services`
- Layout: full-bleed dark; 2 columns at 1440: left tall image (about 300 px wide, swaps per row), right list of 4 numbered rows ((001)-(004), title, +/- icon, hairline separators) plus "Start a project" button; giant "Services." heading with "(4)" count above, "What we do" label. Section about 1200 px. Mobile: not measured.
- Motion: load none seen. Scroll: none beyond reveal. Hover/click: clicking a row opens it (the open row shows a one-line outcome and a row of tag chips - "Strategy, Naming, Logo design..." - as deliverables), the left image cross-swaps to the row's image. Cursor/ambient: none.
- Liquid glass: none. How glass goes on: the tag chips become small `GlassBadge`/glass pills, "Start a project" a `GlassButton`, and the left image sits behind a glass card holding the outcome line; keep rows and hairlines plain.
- Score: 8.0 — fit 4 · craft 9 · motion 7 · build 8 · +1.0 — best outcome + deliverable-tags structure from a studio, but non-glass, and glass would only be chips and a button; same list + media-swap pattern as liquidGL
- Why: the best "problem/outcome + 3-4 deliverables" structure: the open row holds the outcome and the tags are the deliverables, with a link per row. Only 3 rows needed.
- Build from: reverse-engineer (reanimate) the row expand and image swap; shadcn Accordion + shadcn/Animate UI for the structure.

### Cases
#### Candidate 5 — Morphin "Liquid Glass Carousel" (premium section, PRO) (primary)
- Screenshot: screenshots/cases-5.png
- Live: https://morphin.dev/components/liquid-glass-carousel-gsap-react (demo: https://cdn.morphin.dev/camellia/screens/05eb4b8c-e975-4d73-8c11-98139614391b/index.html) - selector `canvas` (1 WebGL canvas, full viewport)
- Layout: full-bleed 100vw x 100vh dark stage; 3 images visible with 2 half-cropped at the edges; title bottom-left (small kicker above, ~48 px title), counter "04 / 07" bottom-right with dash progress. Same at 375 (images reduce).
- Motion: load none noticed · scroll none (page height = 1 viewport) · drag/swipe moves the strip, images curve and warp toward the edges like a lens, titles change · hover cursor pointer; cursor/ambient none.
- Liquid glass: real, partial (WebGL warp at the strip edges: images bend and take a warm rim); not the library's glass. Liquid Glass UI cannot do a full-canvas strip: use only its controls (counter, arrows) in GlassButton/GlassTabs over this idea.
- Score: 7.5 — fit 7 · craft 8 · motion 8 · build 7 · +0 — the only real (partial) glass: case covers bending at the edges, built on the shadcn Carousel with reanimate timing
- Why: the "horizontal scroll gallery with glass over imagery" idea for the case covers; fits one case per slide with the client name as title.
- Build from: carousel = shadcn/ui Carousel only; take the timing/easing/sizes from the demo via reanimate; the bend as optional enhancement. Premium Morphin code is PRO.
- FLAG: Morphin PRO: code is paywalled. Reverse-engineer (reanimate) from the demo page; do not rely on the shadcn CLI / Get code. Carousel MUST be the shadcn/ui Carousel only (reanimate supplies timing, easing, sizes, controls); never another carousel library.

### Process
#### Candidate 3 — Skiper UI "Svg follow scroll" (skiper19) (primary)
- Screenshot: screenshots/process-2.png
- Live: https://skiper-ui.com/v1/skiper19 - selector: the scroll container `div` (scrollHeight about 3357 px over a 869 px view) holding a sticky SVG path and the big heading
- Layout: full-bleed, off-white (#FAFDEE-like) ground, giant centred headline (about 100 px, 3 lines) with a thick lime stroke (about 18 px wide) looping around and behind it at the right; section is about 3.9 viewports of scroll. 375 px not verified.
- Motion: load: none · scroll: the stroke draws itself along its path as the page scrolls (scrubbed progress line) · hover: none seen · cursor/ambient: none.
- Liquid glass: none. The lime stroke is exactly the brand lime, so it can run through the steps as the progress line. Glass goes on a small card or badge sitting on the stroke at each step, with the line passing behind it and bending at the rim.
- Score: 8.0 — fit 7 · craft 8 · motion 9 · build 8 · +0 — non-glass, but the scroll-drawn line is already brand lime and passes behind step badges for the glass to bend; free CLI component
- Why: a scroll-scrubbed lime line that connects Conversa, Plano, Construção, Lançamento e medição, with the step cards pinned on it. Lime on graphite or off-white is already the palette.
- Build from: premium section Skiper UI https://skiper-ui.com/v1/skiper19 (free component, shadcn CLI `@skiper-ui/skiper19`); path replaced with a custom SVG path through the 4 steps. Motion by reanimate if the demo code differs.
- FLAG: Skiper UI: code may be paywalled. Try `shadcn` CLI `@skiper-ui/skiper19` first; if it fails, reverse-engineer (reanimate) from the demo page.

### FAQ
#### Candidate 7 — Webflow pricing FAQ (categorized) (primary)
- Screenshot: screenshots/faq-7.png
- Live: https://webflow.com/pricing#:~:text=Frequently%20asked%20questions - selector `section` containing the h2 "Frequently asked questions" (no id)
- Layout: contained, 2 columns: big heading above; per group a category label on the left ("Workspace and Site plans", "Webflow hosting", "Site vs. Workspace plans", plus an SEO group) and the group's accordion on the right. About 2190 px tall (about 3 viewports). Hairline dividers, blue "+"/"-" icons.
- Motion: load none · scroll none · hover `color 0.3s cubic-bezier(.455,.03,.515,.955)` on the question text · click: native `<details>/<summary>` (15 on the page), first item opened shows a multi-paragraph answer, icon + to - · cursor/ambient: none
- Liquid glass: none. Glass would go on: the accordion rows (GlassAccordion) and category labels as GlassTabs filtering the list; backdrop needs blobs behind, since the page is flat black.
- Score: 6.0 — fit 3 · craft 7 · motion 4 · build 8 · +0.5 — category groups are too heavy for 6–8 questions; layout = Vercel
- Why: the "categorized" option for us: groups like Preço / Prazo / SEO e resultados / Manutenção. Only worth it if we go beyond 8 questions; with 6-8 the grouping adds weight.
- Build from: shadcn/ui Tabs or GlassTabs + GlassAccordion; layout from live CSS.

### Contact (also the site footer)
Comment: "gostei disso ser um form e um footer" — the closing contact form doubles as the site footer (Metalab "Say hey." style).
#### Candidate 3 — Metalab "Say hey." contact page (primary)
- Screenshot: screenshots/contact-6.png
- Live: https://www.metalab.com/contact - selector `form.ContactForm_form__fA7tu`
- Layout: full-bleed, one viewport (about 1 viewport tall, 901 px page), 2 columns at 1440: left giant serif headline "Say hey." (about 80 px) + 3 short paragraphs + direct email + "Looking for a job?" link; right form grid 2 x 2 (name, email, how did you hear of us, company stage select) + full-width message + newsletter checkbox + Submit pill; hairline underlined fields (no boxes); socials list in the bottom-left; 375 px not measured (a 2-column grid stacks).
- Motion: load none seen · scroll none (single viewport) · hover Submit gets a thin coloured rim glow around the pill (seen on pointer-over); fields: custom white dot cursor replaces the pointer · cursor/ambient custom dot cursor, live local-time clock and theme toggle in the header.
- Liquid glass: none (black ground, hairlines). Glass would go on: the Submit pill (GlassActionButton), the select (GlassSelect) and the WhatsApp button; the hairline fields stay as they are, and a lime blob plus ghost word behind the headline gives the glass something to bend.
- Score: 8.3 — fit 6 · craft 9 · motion 6 · build 8 · +1.0 — warm pitch on the left, light form on the right (name, email, problem select, message); glass goes on Submit (GlassActionButton), the select and WhatsApp over a lime blob
- Why: best split layout of the pool: warm human pitch left ("we read every message"), light underline form right; maps 1:1 to name, email, problem select, message. The tone suits "describe your problem".
- Build from: reverse-engineer (reanimate) for the cursor dot and Submit rim; layout from shadcn Form/Input/Select; glass from Liquid Glass UI.

### Footer
Comment: no separate reference chosen. Merged into contact per the person's note: the Metalab "Say hey." form block is also the footer (add services / cases / blog / language / social / legal links beneath or beside it). See Contact.

### Blog
Comment: "gostei bastante do estilo das imgs desenhadas e quero isso tbm" — REQUIREMENT: blog cover art must use the drawn/illustrated image style of Linear Now (illustrated cover frames, 1px border, 4:3-ish), not photos or stock. Plan illustrated covers for every post.
#### Candidate 3 — Linear "Now" (hairline card grid, Product/Press filters) (primary)
- Screenshot: screenshots/blog-5.png
- Live: https://linear.app/now#:~:text=Product%20launches - selector `a[href^="/now/"]` cards (26 found); chips are links `/now/product-launches`, `/now/team`, `/now/community`
- Layout: contained ~1050 px (253-1303); H1 "Now" + chips left (All/Changelog/Product launches/From the team/From the community/Press) + search field and RSS button right; 3-col grid with vertical hairline dividers between columns (no card borders on text), each card: 4:3-ish illustration frame (1px border), title, 2-line excerpt, author · date. 1 col on mobile. Page uses 5 backdrop-filter elements (header).
- Motion: load none · scroll none · hover card: small arrow appears after the date (`->`), cover unchanged; chip: text brightens · cursor/ambient none.
- Liquid glass: none. Why glass would go on: search and RSS controls as `GlassButton`/`GlassSearch`; chips `GlassTabs`. Hairline grid on a near-black field is the same language as brand.md grid lines.
- Score: 6.8 — fit 5 · craft 9 · motion 4 · build 9 · +0 — clean hairline grid that matches the crop-mark direction; chips + card grid = Resend
- Why: cleanest editorial grid with minimal chrome; fits the quiet-premium direction; hairline dividers work in both themes.
- Build from: shadcn layout (grid, `divide-x`), `GlassTabs`; hover arrow = CSS only.
