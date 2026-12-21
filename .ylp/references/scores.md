# Reference scores (ylp-references step 5, judge)

Judged 2026-12-21 from the section files, references-style.md, brief.md, brand.md and the screenshots only (no browsing). The judge found none of these candidates.

Rules applied:
- Score = mean(fit, craft, motion, build) + industry bonus, capped at 10, rounded to 0.1.
- Bonus +1.0 (web dev / SEO / digital studio or agency): hyaline, Terradactyl, Single Grain, UpSites, thoughtbot, basement.studio, Locomotive, Metalab. +0.5 (adjacent): Liquid Glass UI docs and liquidGL (dev tools for exactly this build), Moneta and Refract (design studio templates), Vercel, Framer, Webflow, Squarespace (web hosting and site builders). 0: Halo (notes app), Framer marketplace demos (Lumen, Node), Skiper UI and Morphin demos, Linear, Resend, Notion.
- liquid-glass.md Fit rule: a candidate that would look the same without its glass gets Fit 4 or less. That covers Liquid Glass UI docs over its flat black backdrop, where the glass reads as a grey pill, and non-glass references whose only glass role would be buttons on plain cards. Non-glass references whose backdrop gives glass something to bend (shader, lime stroke, case images, form controls) are judged normally. Exception: footer and blog. The direction keeps both mostly plain, with glass only on the language pill and the chips, so Fit there is judged on content.
- Variety: within a section, two candidates with the same layout or motion idea count as one, and the lower one goes to Replace. Same site twice in one section also counts.
- "Real glass" means refraction was confirmed live in the section file (SVG displacement or WebGL), not frosted blur.

## style (whole-page)

1 — Halo (21st.dev Liquid template) — 8.5 — fit 8 · craft 9 · motion 9 · build 8 · +0 — ghost-word and blob backdrop plus floating glass nav, lens and glass CTA map straight onto graphite + lime; you only swap the palette
4 — Moneta Liquid Glass (Framer) — 7.8 — fit 6 · craft 9 · motion 8 · build 6 · +0.5 — the boldest refraction (edge lens over giant type), but the extreme type scale suits a portfolio more than a problem-solving studio, and the library may not support the wide edge strip
3 — liquidGL demo (NaughtyDuk) — 7.3 — fit 6 · craft 7 · motion 7 · build 7 · +0.5 — dark "stages" holding glass inside a light page give a clean light-theme pattern; the lens is soft and the page reads as library docs
2 — Liquid Glass UI docs — 7.0 — fit 4 · craft 7 · motion 5 · build 10 · +0.5 — same engine and the graphite and hairline-grid palette is right, but over its flat backdrop the page looks the same without glass

Real glass: 4 of 4.
Replace:
- 4 Moneta (7.8): keep as an edge-band detail. Next to inspect: hyaline (hero file, candidate 2, https://hyaline.framer.website). It is a whole-page studio site with real glass and +1.0 industry, so promote it to a style candidate.
- 3 liquidGL (7.3): pool empty (the Rejected list holds only single-screen demos). Search Made in Webflow "liquid glass" and Memorables for a whole-page agency or service site with refracting glass.
- 2 Liquid Glass UI docs (7.0): pool empty. Search 21st.dev or the Framer marketplace for other liquid glass landing templates with a dark theme.

## navbar

1 — Framer "Navbar Liquid Glass" (Lumen demo) — 8.0 — fit 9 · craft 8 · motion 7 · build 8 · +0 — pill plus a 3-card dropdown is the Serviços menu (3 services), with light and dark built in; add the language and theme buttons
3 — Halo — 8.0 — fit 7 · craft 9 · motion 8 · build 8 · +0 — the chosen style's own pill, refracting as content scrolls under it; no dropdown, no language switch, no mobile menu
4 — Liquid Glass UI docs — 7.3 — fit 4 · craft 7 · motion 6 · build 10 · +0.5 — the right item set (logo, dropdown with descriptions, theme toggle, Menu button) and the real library, but over flat black the glass reads as a grey pill
2 — Framer "Refractive Glass Nav" (Node) — 7.0 — fit 6 · craft 8 · motion 7 · build 7 · +0 — strong refraction and the only glass mobile drawer; no dropdown or controls; same plain-pill idea as Halo
5 — Skiper UI Apple Navbar (skiper38) — 7.0 — fit 4 · craft 8 · motion 8 · build 8 · +0 — best mega-menu choreography (page behind dims), but a flat white bar with no glass role beyond what we would invent

Real glass: 4 of 5 (1, 2, 3, 4).
Replace:
- 4 Liquid Glass UI docs (7.3): next pool 8 (liquidGL bottom glass tab bar, real glass, gives the mobile-nav pattern).
- 2 Refractive Glass Nav (7.0, and dropped for variety: plain pill = Halo): next pool 7 (21st.dev Liquid Glass Navbar: gliding lens hover plus full glass mobile menu; check whether it really refracts or is only frosted).
- 5 Skiper38 (7.0): pool 6, 9 and 10 do not fit (no nav controls). Search for a real-glass nav with a language switch and theme toggle (Framer marketplace "liquid glass navbar", Made in Webflow liquid glass).

## hero

2 — hyaline (Framer studio template) — 8.8 — fit 7 · craft 10 · motion 9 · build 5 · +1.0 — a web and SEO studio hero where the glass is the brand object over a photo, with a booking/CTA card; risks: the glass wordmark is custom WebGL, not in the library, and the outcome headline must grow
1 — Halo — 8.5 — fit 8 · craft 9 · motion 9 · build 8 · +0 — badge, giant headline, subline and solid + glass CTA pair fit our "Conte seu problema" + WhatsApp stack; the lens is the hero detail; add a small proof GlassCard
3 — Moneta Liquid Glass — 7.5 — fit 5 · craft 9 · motion 8 · build 6 · +0.5 — the edge lens bends everything on scroll, but no room for the audience subline or proof, and the tone is too "portfolio"
5 — Morphin Shaders Hero — 7.3 — fit 6 · craft 7 · motion 7 · build 9 · +0 — non-glass; the content stack matches exactly and the shader is a ready backdrop for glass CTAs, but it is a generic SaaS hero
4 — Skiper UI CrazyHero (skiper12) — 7.0 — fit 5 · craft 8 · motion 9 · build 6 · +0 — non-glass; the living fluid gives glass something to bend, but it is an event layout with little content room, and the code is a Pro component

Real glass: 3 of 5 (2, 1, 3).
Replace:
- 3 Moneta (7.5): next pool 8 (Refokus: shader stripes + 3D, +0.5 studio; check whether the backdrop can be rebuilt without the 3D).
- 5 Morphin Shaders (7.3): next pool 7 (thoughtbot, +1.0, credibility hero with a proof element; non-glass, so check for a backdrop glass could bend).
- 4 Skiper12 (7.0): pool 5 and 6 fail the Fit rule (flat or plain). Search for an agency or studio hero with glass CTAs over an image or gradient (Made in Webflow liquid glass, Framer "glass agency" templates).

## problems

1 — Halo #features grid — 8.3 — fit 8 · craft 9 · motion 7 · build 9 · +0 — 6 glass cards over ghost words = 4–6 client problems, each with a line and a link; GlassCard grid is easy to build
4 — Single Grain "How Buyers Find You Now" — 7.0 — fit 4 · craft 6 · motion 4 · build 10 · +1.0 — closest copy pattern from our industry, but plain white cards would look the same with glass buttons; same 3×2 grid as Halo
3 — Skiper UI Hover expand (skiper35) — 7.0 — fit 4 · craft 8 · motion 8 · build 8 · +0 — bold rail reveal, but it is made for many photo items, needs a mobile rework, and the glass has no natural place
5 — Liquid Glass UI docs, chips + ruled grid — 6.3 — fit 4 · craft 7 · motion 4 · build 8 · +0.5 — the chips as a GlassTabs problem selector is a good idea, but the section is flat and its interaction was not checked
2 — Morphin Expandable Card Stack — 6.0 — fit 4 · craft 7 · motion 7 · build 6 · +0 — the unfold-into-list is a different pattern, but glass on list rows breaks the "plain panels" rule, and the code is Pro

Real glass: 1 of 5 (1). Gate failed: flag "only 1 real liquid glass example".
Replace:
- 4 Single Grain (7.0, and dropped for variety: same 3×2 card grid as Halo): next pool 11 (Land-book value-proposition gallery; open the dark statement sections live).
- 3 Skiper35 (7.0): pool empty (6–10 have no usable problem layout). Inspect Terradactyl's glass card deck over giant type (services, candidate 1) as a problem deck.
- 5 Liquid Glass UI docs (6.3): pool empty. Search for an interactive problem selector with glass tabs or chips (21st.dev liquid glass tabs sections, a "sound familiar?" block on an agency site).
- 2 Morphin card stack (6.0): pool empty. Search for a liquid glass bento or card grid over a gradient (Made in Webflow liquid glass, Memorables).

## services

1 — Terradactyl (QA agency) — 9.0 — fit 8 · craft 9 · motion 9 · build 6 · +1.0 — glass cards over a pinned giant headline and green blobs; one card per service, already close to our lime; the pinned 3D deck needs a mobile and reduced-motion fallback
2 — Halo #features — 8.0 — fit 7 · craft 9 · motion 7 · build 9 · +0 — real glass card grid cut to one row of 3; add a deliverables list per card
3 — liquidGL features (accordion + glass stage) — 8.0 — fit 7 · craft 8 · motion 8 · build 7 · +0.5 — services as a plain list with one glass stage over a photo per service; few glass surfaces, very readable
4 — hyaline Services — 8.0 — fit 4 · craft 9 · motion 7 · build 8 · +1.0 — best outcome + deliverable-tags structure from a studio, but non-glass, and glass would only be chips and a button; same list + media-swap pattern as liquidGL
5 — Linear "shared foundation" row — 6.8 — fit 4 · craft 9 · motion 6 · build 8 · +0 — clean 3-cell hairline row, but an ordinary section with a glass arrow

Real glass: 3 of 5 (1, 2, 3).
Replace:
- 4 hyaline (8.0, dropped for variety: same accordion + media swap as liquidGL; liquidGL kept for the 3-glass gate; keep hyaline's tag chips as a borrowed detail): pool 3 thoughtbot is text only. Search for another 3-card glass services section (21st.dev liquid landing variants, Made in Webflow liquid glass agencies).
- 5 Linear (6.8): next pool 2 (Liquid Glass UI docs Fig 0.1–0.3 grid). Better leads: Skiper76 "Apple Feature Block" and Skiper104 "Scroll reveal grid cards" (listed, not opened).

## cases

3 — basement.studio Featured Projects — 8.5 — fit 5 · craft 10 · motion 9 · build 6 · +1.0 — client + pitch + service tags per sticky row fits problem/solution/result; glass only as the cursor label and tags over media; needs real case video or screenshots
4 — Locomotive Featured work — 8.0 — fit 4 · craft 9 · motion 7 · build 8 · +1.0 — elegant filterable list for the Cases index, but no glass role beyond the tabs and no problem/result line
5 — Morphin Liquid Glass Carousel — 7.5 — fit 7 · craft 8 · motion 8 · build 7 · +0 — the only real (partial) glass: case covers bending at the edges, built on the shadcn Carousel with reanimate timing
1 — Morphin Stacked Scroll Cards 3D tilt — 7.0 — fit 6 · craft 8 · motion 8 · build 6 · +0 — browser-frame mockups of real client sites with a glass result chip over the screenshot; Pro code
6 — Skiper UI Hover expand (skiper35) — 7.0 — fit 4 · craft 8 · motion 8 · build 8 · +0 — hover reveal fits many items, not 3 cases; weak on mobile; no glass role

Real glass: 1 of 5 (5, partial). Gate failed: flag "only 1 real liquid glass example".
Replace:
- 5 Morphin carousel (7.5): keep it until a glass replacement scores higher. Next pool 7 (Halo glass feature cards). Other sections confirm Halo cards use real SVG refraction (`backdrop-filter: url(#lgr5)`), not the frosted blur the cases agent reported. Inspect it as the case card over a screenshot.
- 1 Morphin stacked (7.0, and dropped for variety: sticky stack = basement; also the second Morphin in this section): next pool "Viscose Carousel Interactive Portfolio Gallery" (Morphin, not inspected; only if carousel 5 goes, to keep one Morphin). Better lead: hyaline #work (studio template with real glass, +1.0).
- 6 Skiper35 (7.0): pool 2 (skiper80) is too small to carry a screenshot. Inspect liquidGL's glass card over a gradient stage (style lead 7) as the case card.

## process

1 — Halo 3-card row over ghost word — 8.0 — fit 7 · craft 9 · motion 7 · build 9 · +0 — 3 glass cards = Conversa / Plano / Construção with a time frame as the big figure; needs a 4th card
3 — Skiper UI SVG follow scroll (skiper19) — 8.0 — fit 7 · craft 8 · motion 9 · build 8 · +0 — non-glass, but the scroll-drawn line is already brand lime and passes behind step badges for the glass to bend; free CLI component
5 — UpSites "Como contratar" — 6.8 — fit 4 · craft 5 · motion 4 · build 10 · +1.0 — Brazilian industry pattern in Portuguese, but plain static cards
2 — Morphin Stacked Scroll Cards — 6.8 — fit 5 · craft 8 · motion 8 · build 6 · +0 — one stacked card per step with a sense of progress; dark flat cards, glass only on the CTA and badge; Pro
4 — Linear Intake–Plan–Build–Review — 6.5 — fit 5 · craft 9 · motion 5 · build 7 · +0 — clearest 4-step flow plus a "what you get" row; glass only as the step chips (GlassTabs)

Real glass: 1 of 5 (1). Gate failed: flag "only 1 real liquid glass example".
Replace:
- 5 UpSites (6.8): next pool 5 (Morphin Liquid Glass Carousel, real glass, the 4 steps as a shadcn Carousel; the site clash goes away once candidate 2 is replaced).
- 2 Morphin stacked (6.8): pool 1 and 8 are the same stacked idea. Search for a glass timeline or steps section (a liquidGL-style accordion + glass stage used as steps, Terradactyl's deck as steps).
- 4 Linear (6.5): pool 9 (circle indicator only) and 10 (Cuberto stat cards) do not fit. Search for an agency process section with a time-boxed path (+1.0), with glass chips over a gradient.

## faq

1 — Halo #faq — 8.8 — fit 9 · craft 9 · motion 7 · build 10 · +0 — glass pills over ghost words, built directly with GlassAccordion keepMounted; grows from 4 to 6–8 questions with no change to the pattern
6 — Liquid Glass UI docs Accordion — 7.8 — fit 4 · craft 7 · motion 8 · build 10 · +0.5 — it is our component, and pill-into-card is a good reveal, but over the flat docs backdrop it looks the same without glass
3 — Vercel pricing FAQ — 6.8 — fit 4 · craft 8 · motion 4 · build 9 · +0.5 — numbered rows with a heading-left / list-right split that leaves room for the WhatsApp CTA; a plain section
5 — Squarespace pt-BR FAQ — 6.3 — fit 4 · craft 6 · motion 4 · build 9 · +0.5 — the same price, free-plan and domain questions we answer, in Portuguese; layout = Vercel
7 — Webflow categorized FAQ — 6.0 — fit 3 · craft 7 · motion 4 · build 8 · +0.5 — category groups are too heavy for 6–8 questions; layout = Vercel

Real glass: 2 of 5 (1, 6). Gate failed: flag "only 2 real liquid glass examples".
Replace:
- 6 Liquid Glass UI docs (7.8): keep as the component spec (build source of candidate 1), not as a layout reference. Pool empty for glass. Search 21st.dev, the Framer marketplace and Memorables for a "liquid glass accordion" FAQ section.
- 3 Vercel (6.8): next pool 9 (Resend row-cards: closest to the Halo pill stack, check the two-column variant).
- 5 Squarespace (6.3, and dropped for variety: same split as Vercel): pool 2, 8 and 10 are generic. Search for an agency FAQ (+1.0) with a sticky heading + CTA on the left.
- 7 Webflow (6.0, and dropped for variety: same split as Vercel): pool empty. Search for an FAQ over an image or gradient backdrop where glass rows would bend content.

## contact

3 — Metalab "Say hey." — 8.3 — fit 6 · craft 9 · motion 6 · build 8 · +1.0 — warm pitch on the left, light form on the right (name, email, problem select, message); glass goes on Submit (GlassActionButton), the select and WhatsApp over a lime blob
5 — Liquid Glass UI docs Input — 7.8 — fit 4 · craft 7 · motion 8 · build 10 · +0.5 — proof of what GlassInput, GlassSelect and GlassActionButton do; a component demo on a flat backdrop, not a section
1 — Halo closing CTA panel — 7.5 — fit 6 · craft 9 · motion 7 · build 8 · +0 — real glass over a lively backdrop, but no form, and a big glass panel as a section breaks the "GlassCard is small" rule
4 — Framer "Your next idea starts here" — 7.5 — fit 6 · craft 8 · motion 7 · build 7 · +0.5 — the "describe your problem" box with chips (site novo / SEO / app) is an inviting first step; flat card
2 — UpSites multi-step brief modal — 7.0 — fit 6 · craft 6 · motion 5 · build 7 · +1.0 — the exact fields and steps (name, WhatsApp, project type, deadline) and trust bullets, from the Brazilian industry; dated craft

Real glass: 2 of 5 (5, 1). Gate failed: flag "only 2 real liquid glass examples".
Replace:
- 5 Liquid Glass UI docs (7.8): keep as the build spec of the form controls. Pool empty for glass. Search for a contact or CTA section where glass fields sit over an image or gradient (liquidGL stages, Liquid Glass UI slide-to-confirm over a rich backdrop).
- 1 Halo (7.5): pool empty for glass. Search Made in Webflow liquid glass for a closing CTA band with a form.
- 4 Framer prompt (7.5): next pool 6 (Vercel sales: split with proof stats, +0.5; may count as the same split as Metalab, so judge it against Metalab).
- 2 UpSites (7.0): keep its step and field list as content in any case. Pool 7 is the same split as Metalab, and 8–10 have no form. Search for a multi-step brief form from a studio or agency (+1.0).

## footer

4 — Locomotive — 8.5 — fit 7 · craft 9 · motion 5 · build 9 · +1.0 — columns + giant contact block (email, WhatsApp, city) + language link fit the brief's footer; glass on "Let's talk" and the language pill over a lime blob
2 — Moneta "Thank you." — 7.8 — fit 6 · craft 9 · motion 8 · build 6 · +0.5 — giant wordmark through an edge lens is the strongest "glass bends type" closer (a "CARMASSI" band under the columns); the edge band is unverified in the library
3 — Liquid Glass UI docs footer — 7.5 — fit 8 · craft 7 · motion 4 · build 9 · +0.5 — exact content structure (logo + promise, columns, glass language pill, legal bar) and the same engine; plain, as the direction wants
1 — Halo closing panel + one-line footer — 7.3 — fit 5 · craft 9 · motion 7 · build 8 · +0 — real glass panel over ghost words, but too thin for 6 link groups
5 — Resend — 7.0 — fit 7 · craft 8 · motion 4 · build 9 · +0 — ghost wordmark + 5 columns in dark mode; same giant-wordmark idea as Moneta, without the glass

Real glass: 3 of 5 (2, 3, 1). The gate holds only while 2, 3 and 1 stay; all three are below 8.
Replace:
- 2 Moneta (7.8): keep until a glass footer scores higher. Pool empty for glass. Search for a footer with a glass wordmark or edge band (hyaline's footer: inspect it, +1.0, real glass site).
- 3 Liquid Glass UI docs (7.5): next pool 7 (Linear: CTA pill pair + 5 columns + legal row; structure fallback).
- 1 Halo (7.3): next pool 6 (Morphin footer: reveal under the page + "SAY HELLO" marquee; Pro, reanimate).
- 5 Resend (7.0, and dropped for variety: giant wordmark = Moneta): pool 8, 9 and 10 are too thin or busy. Search for an agency footer with a language switch (+1.0).

## blog

2 — Framer blog — 7.5 — fit 6 · craft 8 · motion 5 · build 9 · +0.5 — featured + compact list with reading time = featured post + 3 recent on home; chips become GlassTabs
1 — Resend blog — 7.0 — fit 6 · craft 9 · motion 4 · build 9 · +0 — featured pair + category chips (Sites / SEO / Landing pages) + grid; dark covers give the glass chips something to sit over
5 — Refract Journal (Framer) — 7.0 — fit 6 · craft 8 · motion 3 · build 9 · +0.5 — editorial list with reading time on the right; serious tone; the lighter theme option
3 — Linear Now — 6.8 — fit 5 · craft 9 · motion 4 · build 9 · +0 — clean hairline grid that matches the crop-mark direction; chips + card grid = Resend
4 — Notion blog — 6.0 — fit 5 · craft 7 · motion 3 · build 9 · +0 — light theme with a sidebar filter; static, colourful covers we would not have

Real glass: 0 of 5. Gate failed: flag "no real liquid glass blog found". Best found: 7.5.
Replace:
- 2 Framer (7.5): pool empty for glass. Inspect hyaline's Journal page (+1.0 studio, real glass site; in its nav).
- 1 Resend (7.0): next pool 8 (thoughtbot blog, +1.0, topic chips; text-only list).
- 5 Refract (7.0): next pool 6 (Cal.com: chips + search + tiles, frosted nav).
- 3 Linear (6.8, and dropped for variety: chips + card grid = Resend): next pool 4 (Webflow blog: featured + sidebar).
- 4 Notion (6.0): pool 2 (Vercel blog) is the same idea as Resend. Search for a blog index on a liquid glass template (21st.dev, Framer marketplace "liquid glass blog").

## Summary

| Section | Best score | # ≥ 8 | Real glass (of 5) | Replacements needed |
| --- | --- | --- | --- | --- |
| style | 8.5 (Halo) | 1 | 4 of 4 | 3 |
| navbar | 8.0 (Framer NLG / Halo) | 2 | 4 | 3 |
| hero | 8.8 (hyaline) | 2 | 3 | 3 |
| problems | 8.3 (Halo) | 1 | 1 (flag) | 4 |
| services | 9.0 (Terradactyl) | 4 | 3 | 2 |
| cases | 8.5 (basement.studio) | 2 | 1 (flag) | 3 |
| process | 8.0 (Halo / Skiper19) | 2 | 1 (flag) | 3 |
| faq | 8.8 (Halo) | 1 | 2 (flag) | 4 |
| contact | 8.3 (Metalab) | 1 | 2 (flag) | 4 |
| footer | 8.5 (Locomotive) | 1 | 3 (all < 8) | 4 |
| blog | 7.5 (Framer) | 0 | 0 (flag) | 5 |
