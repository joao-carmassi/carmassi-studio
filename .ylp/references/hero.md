# Hero references (section id: hero) — round 2

Checked 2026-12-22 with headless Playwright / Chromium (1440x900 context and a separate 375x812 context). Screenshots are the first viewport after load. Load motion was compared with timed shots (0 / 1.5 / 3 / 6 s), and every CTA was hovered. Videos (`.webm`) record the load plus the hovers. WebGL renders in software here (SwiftShader), so anything canvas-based says "needs GPU check".

## Top 5

### Candidate 1 — Cal.com (headline with inline media chips)
- Screenshot: screenshots/hero-10.png + hero-10.webm
- Live: https://cal.com — selector `section.page-measure.section-y` (first section; h1 inside)
- Layout: contained, max 1320 px, 0.81 vh, centred. Elements: a small "NEW" badge pill; a 2-line 80 px heading (Cal Sans 700, -0.8 px tracking) with rounded media chips set between the words (a photo, an "Intro call 30m" booking widget, a clock showing a city code); a grey subline; 2 large equal-width CTAs (dark solid + white outlined); a small proof line under them. A product screenshot starts at the fold. 375 px: 0.96 vh, heading wraps, CTAs stack, hamburger nav.
- Motion: load: the inline widgets are live. The booking chip changes to "✓ Booked" after a few seconds, the clock hands tick and the photo chip cycles (compared at 3 s and 6 s) · scroll none measured · hover: CTAs only change box-shadow (0.15 s `cubic-bezier(0.4,0,0.2,1)`) · cursor/ambient: the chips loop.
- Why: the closest fit to a problem-first H1 with 2 CTAs + proof line. Inline chips can carry our audience ("Sites que resolvem o problema da sua [photo of a pousada] [Reserva confirmada chip]"), and Bricolage 800 matches its heavy tight type.
- Build from: reverse-engineer (reanimate) the chip timings and state changes from the live URL. Layout from shadcn Button + Badge; the inline chips are small custom components.

### Candidate 2 — Morphin "Animated Text Hero Section" (kinetic type, premium)
- Screenshot: screenshots/hero-11.png + hero-11.webm
- Live: https://morphin.dev/components/animated-text-hero-section-motion-react — demo frame https://cdn.morphin.dev/camellia/screens/0dcc8f07-7d4c-4cb0-b549-fef218de49c2/index.html — selector `#root h1`
- Layout: full-bleed, 1 vh, cream background, centred 2-line display heading (Anton 154 px, caps). Line 2 swaps its last word, and a hand-drawn orange icon replaces one letter (the "I") of each word. No CTA in the demo. 375 px: 1 vh, the heading scales down.
- Motion: load: the line-2 word cycles about every 1.5 s (GIVING → SHARING → CREATING → INSPIRING → BELIEVING), each with its own icon stamped into the word with a small rotation (Motion transforms). No mouse reaction was measured · scroll none · hover none · cursor/ambient: the word loop runs continuously.
- Why: shows the audience list in one line: "Sites que resolvem o problema da sua POUSADA / do seu RESTAURANTE / da sua AGÊNCIA…", with a lime icon per segment. Heavy caps suit Bricolage 800; add our 2 CTAs + proof line underneath.
- Build from: premium section Morphin — https://morphin.dev/components/animated-text-hero-section-motion-react (Motion + React; use its code), restyled to brand. CTAs from shadcn Button.

### Candidate 3 — Lazarev.agency (statement + proof stats + logo rail)
- Screenshot: screenshots/hero-4.png + hero-4.webm
- Live: https://www.lazarev.agency — selector `section.c-hero`
- Layout: full-bleed, 1.22 vh, light grey background. Top to bottom: a small kicker line; a 4-line condensed statement (Pragati Narrow / Archivo); a single proof row of 3 stats ("2015 founded…", ★★★★★ "trusted by 600…", "$500M+ in funding…") + an outlined "View all outcomes ↗" pill; a solid "Book a session ↗" CTA; two big laurel branches framing the centre; a full-bleed client-logo rail; then a full-bleed row of article cards cropped at both screen edges. 375 px: 1.19 vh, the stats stack.
- Motion: load none measured · scroll none measured on the block · hover: nothing changed on the CTAs in headless (some hovers timed out because elements were overlapped) · cursor/ambient: the logo/card rail is an infinite CSS marquee (`c-rail-scroll`, 15 s per loop) running edge to edge.
- Why: a direct model for "promise + small proof line + CTA" from a design studio. The edge-to-edge rail answers the person's request for full-width strips (it could run our client logos or case thumbnails); the laurels could become lime growth marks.
- Build from: reverse-engineer (reanimate) the rail timing. Layout from shadcn; the marquee from Magic UI Marquee (https://magicui.design/docs/components/marquee) set to 15 s and placed full-bleed outside the container.

### Candidate 4 — Dub (centred promise + 2 CTAs + tabbed product preview)
- Screenshot: screenshots/hero-8.png + hero-8.webm
- Live: https://dub.co — selector `div.grid-section` (first one)
- Layout: centred over a faint full-bleed grid of lines (contained max ~1080 px). Elements: an announcement pill (with "Learn more ↗"); a 48 px heading (Satoshi 500); a 2-line subline; 2 CTAs (black solid "Start for free" + white outlined "Get a demo"). Under the fold line sits a raised tab bar with 3 tabs (icon + label), on a curved notch, above a large product screenshot. 375 px: the text block is 0.55 vh; the CTA stacking was not measured.
- Motion: load: the product preview plays a scripted cursor that moves and clicks inside the UI (rows checked, "Approve") · scroll none measured · hover: the announcement pill and CTAs change background + shadow; "Get a demo" also changes border · click: a tab swaps the preview · cursor/ambient: the demo cursor loops.
- Why: the 3 tabs map to our 3 services (web, SEO, front-end apps), each showing a client screen. The calm centred layout and grid lines suit a light-theme hero with lime accents.
- Build from: reverse-engineer (reanimate) the scripted cursor + tab swap. Tabs from Animate UI Tabs (https://animate-ui.com/docs/components/tabs); the grid background from pattern.css or Animate UI Backgrounds.

### Candidate 5 — Halo Lab (same-industry H1 + row of 3 service links)
- Screenshot: screenshots/hero-5.png (re-captured in replacement round 1 with the cookie banner hidden by CSS, not accepted) + hero-5.webm
- Live: https://www.halo-lab.com — selector `section.home-hero`
- Layout: full-bleed, 0.89 vh, deep navy starfield. Centre: a large 3D hand holding a glowing orb (canvas 754x419, over a full-screen 1440x810 star canvas). Below it a centred 2-line 71 px H1 (Suisse 500) and, at the bottom edge, a row of 3 equal service links split by thin rules. Each link has a glossy 3D icon, a bold title ("Design team" / "Development team" / "Marketing team"), a grey sub-list ("UX/UI, Websites, Branding") and a "↗" arrow at the right. The nav (candidate 4 of navbar) sits on top. 375 px: 0.64 vh, the links stack.
- Motion: load: the star field and hand are canvases (needs GPU check); stars twinkle · scroll: scroll-linked, the star canvas scales down as you scroll (`matrix(0.91…)` after 400 px) while the hand canvas moves up with the page. GSAP + ScrollTrigger + Lenis · hover: the service links sit in `.hero-link-anim` wrappers (hover animation on title/arrow; a forced hover showed no colour change in headless, so check the video) · cursor/ambient: twinkling stars; the hand did not react to the mouse.
- Why: a same-industry studio hero whose bottom row is exactly our 3 services (Web development / SEO / Front-end apps, each with its sub-list and arrow), which carries the "problem → service" path from the first screen. Swap the 3D hand for our own visual (a lime growth "C" or a client-site mock), make the H1 the problem-first promise, and add the 2 CTAs + proof line above the row.
- Build from: reverse-engineer (reanimate) the layout, the scroll scale of the background and the service-row hover. The 3D hand is their asset: replace it with our own image/loop. Service row from shadcn primitives + lucide arrows.

## Pool
- 1 — Cuberto — https://cuberto.com — screenshots/hero-1.png — classic centred agency H1 + subline with no CTA in the hero; the video card below is the real show.
- 2 — basement.studio — https://basement.studio — screenshots/hero-2.png — full-screen 3D office scene (WebGL, needs GPU check); depends on 3D assets we cannot reproduce.
- 6 — Fantasy — https://fantasy.co — screenshots/hero-6.png — full-bleed video with a tiny "Lead by Design" label; no promise or CTA to adapt.
- 7 — Raycast — https://www.raycast.com — screenshots/hero-7.png — great red light-ray background, but a product launcher hero; the motion depends on its own art.
- 9 — Mercury — https://mercury.com — screenshots/hero-9.png — huge type on a dark glow with an email + CTA bar; strong but generic for us.
- 12 — Skiper UI skiper36 "Interactive3d Hero" — https://skiper-ui.com/v1/skiper36 — no screenshot (the demo did not render a heading in headless; WebGL / three.js, needs GPU check). Pro component.
- 3 — Resend — https://resend.com — screenshots/hero-3.png + hero-3.webm — replaced: scored 7.0 (rests on a 3D object we would have to render; little room for proof or a second CTA).
