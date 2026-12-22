# References: sobre-hero (about page hero)

Round 2, no liquid glass. Checked live in headless Playwright (1440 x 900 and 375 x 812), 2026-12-22. Load motion read from viewport frames at 300 / 1000 / 2500 ms after DOMContentLoaded; hover census on every link/button/image of the hero. Morphin (`animated-text-hero-section-motion-react`) and Skiper UI (`skiper31` text scroll animation; also looked at `skiper27` rolling text, `skiper70` text reveal box) checked; both in the pool.

## Top 5

### Candidate 1 - Linear, About (H1 + lead over a founder video)
- Screenshot: screenshots/sobre-hero-1.png
- Live: https://linear.app/about#:~:text=Building%20tools%20for%20the%20next - selector `main h1` + `video._91f_Kq_video`
- Layout: contained ~1290 px (x 78) for text, video wider at 1342 px (x 49 to 1391, 16:9, rounded); H1 two lines left-aligned at ~56 px, one-line lead under it in muted grey, no CTA in the hero (the nav carries "Sign up"); dark #08090A. ~1.4 viewports (text + full video). 375: H1 wraps to 4 lines, video full width (373 px).
- Motion: load none (text and poster already in place at 300 ms) · scroll none (no transform/opacity change) · hover none in the hero; video shows native controls (play, timeline, mute, fullscreen) on hover · cursor/ambient none; video is click-to-play with a founder talking to camera.
- Why: the face of the person behind the product, right under the H1, is the most direct "who is behind the studio" answer; with one developer, João on camera is the proof. Quiet type leaves room for the lime CTA we need to add.
- Build from: static: shadcn/ui layout + native `<video controls preload="metadata" poster>` (or Skiper UI `skiper67` video player 001, free: https://skiper-ui.com/v1/skiper67). Motion added: Animate UI / Motion fade-up for H1 + lead (https://animate-ui.com).

### Candidate 2 - Refokus, About (blur-in serif H1, lead + "Start a Project" line link, arrow-pattern marquee)
- Screenshot: screenshots/sobre-hero-3.png
- Live: https://www.refokus.com/about#top - selector `.c-hero-wrap`
- Layout: full-bleed (36 px gutters, content 1368 px); top band of the brand arrow pattern (purple) edge to edge; H1 in a serif display at ~80 px across the full width, 2 lines; under it, a 3-line lead bottom-left and a "Start a Project ->" link right with a hairline under it (a CTA styled as a rule). ~0.95 viewport. 375: H1 wraps, lead and link stack (343 px).
- Motion: load GSAP: the H1 reveals word by word from a heavy blur to sharp (frames 300 / 1000 / 2500 ms: blurred "Refokus" first, then the rest), lead fades in after · scroll none in the hero (ScrollTrigger is loaded for later sections) · hover "Start a Project": arrow translates and the hairline width grows (transform + width) · cursor/ambient: the arrow pattern band is a looping CSS marquee (`marquise-left`).
- Why: a statement-H1 hero with the CTA as a quiet underline link fits "problem first, no jargon"; the blur-in gives motion without decoration and works in Bricolage 800; the top marquee band can carry the lime "C" mark pattern.
- Build from: reverse-engineer (reanimate) from the live URL: split H1 into words, GSAP `filter: blur()` + opacity stagger on load, CSS marquee band, link hover (arrow translate + `scaleX` underline).

### Candidate 3 - thoughtbot, Our Company (H1 + lead + pill CTA, line-art illustration right)
- Screenshot: screenshots/sobre-hero-6.png
- Live: https://thoughtbot.com/our-company#small-teams-of-designers-and-developers-collaborating-closely-with-clients - selector `.hero__wrapper.basic-grid`
- Layout: 2 columns on a basic grid: text left (x 36, 684 px: H1 4 lines ~48 px, 3-line lead, red pill button "Meet the thoughtbot team"), illustration right bleeding to the viewport edge (756 to 1440, 684 x 642: circuit-like line drawing with dots and arrows on a dark red radial gradient). ~0.9 viewport. 375: 1 column, illustration below (311 px); page has 11 px horizontal overflow at 375 (scrollW 386).
- Motion: load none · scroll none · hover CTA: background colour shift + shadow · cursor/ambient none (illustration static SVG/PNG, background is a static radial gradient).
- Why: same industry (dev + design studio), classic split hero that holds H1, lead and CTAs exactly as the brief lists; the line-art "flow" drawing is a natural spot for a drawn problem → solution diagram in lime on graphite.
- Build from: static: shadcn/ui layout (2-col grid, `Button`), drawn SVG illustration. Motion added: scroll-craft or Motion `pathLength` draw-on for the SVG lines on load (https://animate-ui.com for the button hover).

### Candidate 4 - Resend, About (centred mark + serif H1 + lead on a dot grid) - replacement round 1, from pool 2
- Screenshot: screenshots/sobre-hero-2.png
- Live: https://resend.com/about#:~:text=Building%20the%20modern%20email%20sending%20platform - selector `main h1` (hero wrapper `div.absolute.top-[80px].h-screen` holds the dot grid)
- Layout: full-bleed black, one centred column (H1 1232 px box at x 104, text centred): a 3D app-icon mark (~170 px, rounded square, metallic "R") above, H1 2 lines in a light serif (~56 px, white with a soft grey gradient on the second line), 2-line lead in muted grey at ~15 px; a faint dot grid fills the band behind (absolute, 100vh). No CTA in the hero (nav carries "Get started"). ~1 viewport. 375: H1 wraps to 4 lines, mark ~120 px, same centring.
- Motion: load none visible (frames at 300 / 1000 / 2500 ms identical; 2 Web Animations run on hero divs, a subtle loop on the grid/mark) · scroll none (no transform/opacity change) · hover none in the hero · cursor/ambient: no cursor effect (background gradient static when the mouse moves).
- Why: the only centred composition in the 5: the lime "C crescente" mark in place of the 3D logo, H1 in Bricolage 800 and a one-line lead about the problem-first approach make a calm, brand-led about hero; we add the CTA pair under the lead.
- Build from: static: shadcn/ui layout (centred stack, `Button` pair added), dot grid from Animate UI Backgrounds or pattern.css (https://animate-ui.com/docs/backgrounds, https://bansal.io/pattern-css). Motion added: Animate UI / Motion fade-up for mark, H1 and lead.

### Candidate 5 - Dennis Snellenberg (one-person freelance hero: full-bleed portrait, giant name marquee, multilingual greeting preloader) - replacement round 1, new search
- Screenshot: screenshots/sobre-hero-13.png
- Live: https://dennissnellenberg.com/#home - selector `#home` (hero) ; name marquee = the `h1`/`h2` "Dennis Snellenberg —" rows
- Layout: full-bleed, 1 viewport: grey studio background edge to edge with a cut-out portrait of the person centred (img ~1087 x 1138, bleeding off the bottom); top bar small "© Code by Dennis" left + Work / About / Contact right; a black pill "Located in the Netherlands" with a spinning globe icon stuck to the left edge; a small arrow + "Freelance Designer & Developer" right of the face; the name runs as one giant white line across the bottom, wider than the screen and cut at both edges. 375: portrait stays centred, name line smaller, pill and role stack.
- Motion: load preloader on black that cycles "Hello / Bonjour / स्वागत हे / Ciao / Olá / おい / Hallå / Guten tag" (~0.2 s each) then the page slides in · ambient: the name line is a continuous marquee (~117 px/s, x -814 to -989 in 1.5 s) and the scroll wheel pushes it further (x -1133 after a 600 px wheel), the globe spins (CSS `globe`/`digitalball` animations) · hover: nav links and the "Code by Dennis" mark change (magnetic shift / roll) · cursor: a custom cursor follows the pointer (fixed element moves with the mouse). Locomotive Scroll + GSAP.
- Why: the exact one-person founder hero with a portrait the judge asked for: João's cut-out photo, his name as the marquee, "Located in Brazil" pill and "Web development + SEO" role; the greeting preloader fits a pt/en/es site ("Olá / Hello / Hola"). H1 + lead + CTAs go on the right column under the role.
- Build from: reverse-engineer (reanimate) from the live URL: greeting preloader (GSAP timeline), name marquee with scroll-velocity boost (GSAP ticker or Motion `useScroll` + `useVelocity`), magnetic links, cursor follower; drop Locomotive Scroll (use Lenis if smooth scroll is wanted).

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 5 | Paco Coursey | https://paco.me | screenshots/sobre-hero-5.png | Ultra-minimal personal page (name, 2 lines, link columns); too small and quiet for a studio about page |
| 7 | Clay, About | https://clay.global/about | screenshots/sobre-hero-7.png | Big H1 + team photo below: team-of-many framing, close to Linear's composition with a stock-like photo |
| 8 | Plausible, About | https://plausible.io/about | screenshots/sobre-hero-8.png | Narrow text column + product screenshot; reads as a document, no hero hierarchy |
| 9 | Basecamp, Where we came from | https://basecamp.com/about | screenshots/sobre-hero-9.png | Founder letter in a pink card; good first-person tone (better as story reference) but no hero |
| 10 | Morphin "Animated text hero section" | https://morphin.dev/components/animated-text-hero-section-motion-react | screenshots/sobre-hero-10.png | Poster-style condensed type with an animated glyph; playful, off-voice for a problem-first studio; kept as a text-motion option |
| 11 | Skiper UI skiper31 "Text scroll animation" | https://skiper-ui.com/v1/skiper31 | screenshots/sobre-hero-11.png | Demo did not render its styles in headless (unstyled page); text-on-scroll effect, better for a statement than a hero |
| 4 | Rauno Freiberg | https://rauno.me | screenshots/sobre-hero-4.png | replaced: 7.5, no CTA and the horizontal page must be dropped; a whole-page layout more than a hero |
| 12 | Brittany Chiang | https://brittanychiang.com/#about | screenshots/sobre-hero-12.png | replaced: 7.6, the sticky name column + cursor spotlight is a whole-page portfolio layout, not an about hero |
| 14 | Adham Dannaway | https://www.adhamdannaway.com | screenshots/sobre-hero-14.png | Found in round 1 replacement search. One-person "designer / <coder>" split-face portrait hero, links and portrait change on hover; dated WordPress craft, and the half-and-half face is a known cliche |
