# References: case-hero (case study page hero)

Round 2 (no liquid glass). Checked live with headless Playwright (Chromium, 1440 x 900 and 375 x 812), 2026-12-22. All are real case-study pages. Pool screenshots are the first 900 px of each page.

What the section must hold: client name, segment, services used, headline result, and a big cover of the client's site.

## Top 5

### Candidate 8 - Metalab "Midjourney"
- Screenshot: screenshots/case-hero-8.png (+ case-hero-8.webm)
- Live: https://www.metalab.com/work/midjourney#midjourney-case-study-hero - selector `#midjourney-case-study-hero`
- Layout: full-bleed dark stage (cover spans the 1440 width), text in a 6-col grid with small gutters: client name as a giant serif wordmark (~110 px) top-left, then a meta row of 3 labelled columns (Project Type / Stage / Deliverables) in small type, then the big cover: the client's product on a black desktop monitor (looping video). 1.43 viewports. At 375: same order, meta wraps to 2 cols, 1.32 viewports.
- Motion: load cover video autoplays · scroll Lenis smooth scroll; the cover sits under the text and comes up as you scroll (no pin) · hover the pointer over the cover is a custom cursor (body `cursor: none`, a `Cursor_Cursor` span follows the mouse) · cursor/ambient custom cursor on the whole site; looping product video.
- Why: the clearest "client + meta + big cover" hero: the meta row takes our Segment / Services / Result, and a client site in a device frame is exactly the cover we have (Forno Boêmio, Refúgio da Pedra screenshots).
- Build from: reverse-engineer (reanimate) the custom cursor and the type scale from the live URL; meta row as a plain CSS grid; cover = our screenshot in a browser/device frame (no video needed).

### Candidate 3 - Digital Silk "Royal Business Bank" (same industry)
- Screenshot: screenshots/case-hero-3.png (+ case-hero-3.webm)
- Live: https://www.digitalsilk.com/case-studies/royal-business-bank/ - selector `xpath=//h1/ancestor::*[4]` (left text column); the device collage is its sibling on the right
- Layout: full-bleed purple-to-navy band, contained ~1164 px, 2 columns at 1440: left (~536 px) a deep breadcrumb (Home / Case Studies / Digital Marketing / Banking & Financial / Royal Business Bank), client kicker ("ROYAL BUSINESS BANK"), 2-line H1, then 3 arrow bullets = problem / what was done / result with numbers ("contact page views rose about 65%"), then 2 CTAs ("Request a quote" solid, "Launch the website" link); right a stacked desktop + mobile collage of the client site with a round client badge. 0.94 viewport. At 375: 1 column, collage below, 1.32 viewports.
- Motion: load a `glow` keyframe on highlighted words · scroll none · hover "Request a quote" bg + border, "Launch the website" colour + border; bullets and collage none · cursor/ambient one video on the page.
- Why: same industry and the whole brief in one screen: breadcrumb with segment + service, client, problem -> solution -> result bullets, the number, a "see the live site" CTA and the client's site in devices.
- Build from: static layout from shadcn/ui (Breadcrumb, Button x2); collage = our desktop + mobile screenshots in device frames; a small entrance from Motion-Primitives "In View" (https://motion-primitives.com/docs/in-view). Restyle the dated purple.

### Candidate 12 - Supabase "How Dreambase shipped a mobile app in a weekend"
- Screenshot: screenshots/case-hero-12.png
- Live: https://supabase.com/customers/dreambase - selector `xpath=//h1/ancestor::*[.//*[contains(.,'Key results')]][1]`
- Layout: contained, 720 px column centred in a 12-col grid with a sticky side column (logos, About, Contact sales); "< Back" link + "Customer Stories" kicker, result-led H1 (3 lines), lead, then a bordered "Key results" box with 4 numbers in a 2 x 2 grid (number in ink, one-line explanation in grey), then client logos (Dreambase x Expo) and an "About" block. At 375: 1 column, the side column moves below.
- Motion: load small `fadeIn` on the nav row · scroll the side column is sticky (54 elements move non-uniformly against it) · hover body links change colour; section headings show a "Copy link to section" button (bg + opacity) · cursor/ambient none.
- Why: puts the numbers first ("1 weekend / 20 releases in 2 hours / 2 weeks to minutes"): the 2 x 2 key-results box is how we show "PageSpeed 38 -> 96, +40% reservations" in one glance, and the back link + kicker doubles as the breadcrumb.
- Build from: static layout from shadcn/ui (Card + grid for key results, Button link "Back"); numbers can count up with Motion-Primitives "Animated number" (https://motion-primitives.com/docs/animated-number); sticky side via CSS.

### Candidate 2 - Lazarev.agency "Cracken"
- Screenshot: screenshots/case-hero-2.png (+ case-hero-2.webm)
- Live: https://www.lazarev.agency/cases/cracken - selector `xpath=//h1/ancestor::section[1]` (head `.c-case-hero__head`)
- Layout: contained, max 1344 px; breadcrumb (Home / Cases / Cracken) top-centre, a centred 4-line result-led H1 in a condensed face (~44 px), then two large side-by-side cover screens (the client's dark site, desktop) filling the width; a tag row (SAAS, UI/UX DESIGN, WEB DESIGN, REDESIGN, BRANDING, GROWTH, REVENUE, STARTUPS) as links. 2.1 viewports. At 375: 1 column, 1.6 viewports.
- Motion: load button CSS transitions only · scroll none notable · hover each tag turns green and its arrow slides out up-right while a new one slides in (same slot swap as their services page, 0.4s cubic-bezier(0.25,1,0.5,1)) · cursor/ambient 8 looping videos on the page.
- Why: breadcrumb + result headline + services as clickable tags (they link back to the filtered index) is our SEO-friendly structure; two big screens show the client's site straight away.
- Build from: shadcn/ui Breadcrumb + Badge links; reverse-engineer (reanimate) the tag arrow slot swap; covers = two of our screenshots (desktop + mobile).

### Candidate 4 - Halo Lab "Found Your Place"
- Screenshot: screenshots/case-hero-4.png (+ case-hero-4.webm)
- Live: https://www.halo-lab.com/projects/found-your-place - selector `xpath=//h1/ancestor::section[1]` and the cover image right after it
- Layout: full-bleed navy band; text contained ~1300 px: small client chip (logo + "Found Your Place") above a 3-line H1 that states what was built for whom ("Branding and building a CRM-synced website for an NYC housing brokerage"), a short client blurb + pill CTA ("Show me presentation") on the right; below, a full-width photo cover of the site on a device. Hero 0.63 viewport + cover. At 375: 1 column, 0.7 viewport.
- Motion: load the CTA has a spinning glow ring (`button-glow-spin`, infinite) and a fade-in custom cursor (`.cursor-fixed`) · scroll Lenis smooth scroll; the cover moves at a different speed (parallax, 14 non-uniform moves) · hover CTA background + transform change · cursor/ambient custom cursor follower.
- Why: H1 pattern "what we built + for which segment" fits our audience naming (a pousada, a restaurant); the client chip + full-bleed cover gives the case a strong first screen.
- Build from: reverse-engineer (reanimate) the cover parallax and cursor; CTA glow ring only if wanted (Magic UI "Shine Border" https://magicui.design/docs/components/shine-border as a lighter option); chip = shadcn/ui Badge with avatar.

## Pool

- 9 - thoughtbot "CloseKnit Health" (same industry) - https://thoughtbot.com/case-studies/closeknit-health - screenshots/case-hero-9.png - replaced: variety - same headline + 3-col meta row + cover pattern as Metalab (judge 8.5). borrow: result callout card.
- 1 - Clay "Sky" - https://clay.global/work/sky - screenshots/case-hero-1.png - client name + one line over a full-width gradient cover; no meta, services or result in the hero.
- 5 - Vercel "OpenEvidence" - https://vercel.com/customers/how-openevidence-scales-medical-search-for-doctors - screenshots/case-hero-5.png - blog-style article header with a results bullet list; no cover.
- 6 - Linear "OpenAI" - https://linear.app/customers/openai - screenshots/case-hero-6.png - centred headline + logo card cover on dark; logo, not a site screenshot.
- 7 - Locomotive "FinalFinal" - https://locomotive.ca/en/work/finalfinal - screenshots/case-hero-7.png - editorial: name bottom-left, meta (Case Study, Digital Experience, Music, New York) and a cropped image; elegant but the cover starts below the fold. Close to Metalab's meta idea.
- 10 - Instrument "Mono Space" - https://www.instrument.com/work/mono-space - screenshots/case-hero-10.png - full-bleed interior photo/video with the client line below; needs photography we do not have.
- 11 - Refokus "Meridian" - https://www.refokus.com/projects/meridian - screenshots/case-hero-11.png - giant serif name on a solid orange slab + Services / Location meta + description; same structure as Metalab without the cover.
- 13 - Skiper UI skiper33 "Scroll images reveal 002" (premium) - https://skiper-ui.com/v1/skiper33 - screenshots/case-hero-13.png - image cards that fly in on scroll; no text slot, more a gallery than a hero. Morphin checked too: its "Pinned Scroll Motion Showcase" and "3D Work Showcase" (PRO, Three.js) are home showcases, not case heroes.
