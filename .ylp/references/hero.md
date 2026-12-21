# Hero references (Carmassi Studio home hero)

Checked live in Chrome at ~1568x948 viewport, 2026-12-21. Screenshots are JPEG data saved with .png extension. 375 px layouts were not measured (window not resized, per brief); mobile notes are inferred.

Real liquid glass found: 3 sure (Halo, Hyaline, Moneta) + 1 real WebGL liquid object (Skiper12). Candidate 5 is non-glass (shader backdrop). Gap: no live agency/service hero with a proof card (metrics/device mockup) AND refracting glass was found; proof element must be designed by us.

## Top 5

#### Candidate 1 - Halo (21st.dev "Liquid" template, live preview)
- Screenshot: screenshots/hero-4.png
- Live: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/#top - selector `section#top`
- Layout: full-bleed, `min-h-[100svh]` (948 px = 1 viewport), centered column: badge pill, 152 px heavy headline (Schibsted Grotesk, 2 lines), 2-line subline, 2 CTAs side by side (solid dark pill + glass pill), platform line, colour-theme dock at bottom. Floating pill nav on top. 375 px: not measured; single centered column expected, ghost words cropped.
- Motion: load - headline word "clear" gradient-filled, blobs and ghost words already drifting (21 running animations) · scroll - nav stays fixed and refracts content passing under it; ghost words keep passing behind · hover - CTAs swell slightly, theme dock dots (6 themes, 4 light/2 dark) switch the whole palette · cursor/ambient - draggable glass lens ("drag me") that bends the headline letters; looping mesh-gradient blobs and giant ghost words (calm, flow, think, light)
- Liquid glass: real (36 SVG filters, displacement at the rim of nav pill and lens; Chromium-only, frosted fallback elsewhere)
- Why: closest to the brief's direction: giant type + mesh blobs as the designed backdrop, one lens as the hero gimmick, glass only on nav/lens/secondary CTA, solid primary CTA. Our "Conte seu problema" = solid lime pill, WhatsApp = glass pill (next to it, 8 px+ gap). Pastel palette becomes graphite + lime blobs; no proof element here, add a small glass GlassCard (metrics/case thumbnail) bottom-right over the blobs.
- Build from: reverse-engineer (reanimate) for blobs/ghost words/lens drag; glass from Liquid Glass UI (GlassButton, GlassBadge, GlassCard, nav GlassMenu live)

#### Candidate 2 - hyaline (Framer template, design/web studio)
- Screenshot: screenshots/hero-9.png
- Live: https://hyaline.framer.website/#top - selector `#top` (also `#main`, sections `#work #studio #services #proof #pricing`)
- Layout: full-bleed, 948 px (1 viewport) first block; dark photographic backdrop (macro of water/fabric) with one WebGL canvas (1897x948) behind; 12-col hairline-ruled info row on top (studio statement | services list | "Booking Q1 2027" card with portrait + "Let's talk" link); giant refracting glass wordmark "hyaline" fills the bottom third edge to edge. Top nav: logo, Studio, Work, Journal, Contact, menu icon. Page total 16.7k px.
- Motion: load - glass wordmark and photo render in WebGL, small text fades up · scroll - not inspected beyond hero (sections follow) · hover - hint text "Drag it. Click it. Type your own name, or drop your logo on the page."; wordmark responds to pointer (a cursor mark appears on it); nav/service links tint on hover · cursor/ambient - pointer drags the glass letters; photo shimmers slowly
- Liquid glass: real (the glass is on the letters: refraction, bevel and highlights bend the photo under them)
- Why: shows a studio hero where glass is the brand object, over a strong image backdrop, with the whole conversion line ("Booking Q1 2027 ... Let's talk") as a small card = our proof/CTA element. For us: swap the wordmark for "Carmassi" in glass over a lime/graphite photo or case-screenshot backdrop, and put the form CTA + WhatsApp as glass pills; the "booking" card becomes a small availability/proof card. Risk: outcome promise has to live in the headline row, which is small here; we would enlarge it.
- Build from: reverse-engineer (reanimate) from live URL for layout and canvas behaviour; the glass wordmark itself is a WebGL effect, not in Liquid Glass UI: build with a large static `GlassCard`/shape over image, or keep the wordmark as image-bending text via the library where possible (flag: glass text may need a custom shader, check library first)

#### Candidate 3 - Moneta Liquid Glass (Framer template)
- Screenshot: screenshots/hero-3.png
- Live: https://moneta-liquid-glass.framer.website/#hero - selector `#hero`
- Layout: full-bleed split: left half B&W architecture photo (full height), right half off-white with a condensed ultra-bold wordmark "moneta" bottoms out of the viewport; tiny nav (about, projects) top-right; theme toggle pill bottom-left; page 3138 px (3.3 viewports). Top and bottom viewport edges are glass bands. 375 px: not measured; likely photo stacks above the word.
- Motion: load - grain overlay, edge bands already bending the photo (blue/orange chromatic fringe) · scroll - photo and giant type pass through the top/bottom glass bands and get smeared/split in colour · hover - nav links, theme toggle (dark/light, present) · cursor/ambient - none beyond scroll; grain texture
- Liquid glass: real (4 SVG filters; full-width edge lens strips with chromatic dispersion)
- Why: a bolder, editorial option: the glass is the page edge, so every scroll shows refraction without adding cards. For us: Bricolage ExtraBold headline at giant size over a case photo, lime as the fringe tint, a wide `GlassButton` strip as the CTA bar at the bottom edge ("Conte seu problema" + WhatsApp). Risk: sparse, no room for audience subline and proof unless added below the type; the extreme scale is more "portfolio" than "problem solver".
- Build from: reverse-engineer (reanimate) for split layout and scroll; glass from Liquid Glass UI (wide thin `GlassCard`/`GlassButton` as edge band: verify it supports wide thin shapes)

#### Candidate 4 - Vercel Liquid simulation hero (Skiper UI "CrazyHero", skiper12)
- Screenshot: screenshots/hero-2.png
- Live: https://skiper-ui.com/v1/skiper12 - selector: the demo canvas/section filling the page (no anchor id)
- Layout: full-bleed black, 1 viewport; centered WebGL liquid object (triangle outline of fluid), left-bottom headline (3 lines, large tight grotesk), bottom row of mono meta (place, date, price) and a white rectangular CTA "Get tickets" bottom-right; install command pill bottom-centre is the docs demo, not part of the hero. 375 px: not measured.
- Motion: load - fluid shape forms and settles · scroll - none (single screen) · hover - cursor stirs the fluid (ripples and highlights follow the pointer); CTA arrow button · cursor/ambient - continuous fluid simulation reacting to pointer
- Liquid glass: none as UI (it is a real-time liquid/chrome object in WebGL, glass-looking but not a refracting control). Glass controls would go on it as: nav pill, CTA pill and a WhatsApp pill over the black field, bending the fluid when it drifts behind.
- Why: gives the "liquid" identity in a way glass controls can sit on: a living dark backdrop that the glass visibly bends. Needs the fluid in lime/graphite and a content-heavier layout (audience subline, proof card). Pro component of Skiper UI: check licence/ code access.
- Build from: premium section Skiper UI https://skiper-ui.com/v1/skiper12 (shadcn CLI `@skiper-ui/skiper12`, pro) otherwise reverse-engineer (reanimate) from the demo page

#### Candidate 5 - Shaders Hero Section (Morphin)
- Screenshot: screenshots/hero-1.png
- Live: https://morphin.dev/components/shaders-hero-section - selector: the component preview frame
- Layout: contained in the demo frame, 1 viewport; full-bleed shader image background; nav row (logo, Features, Pricing, Docs, Login pill) top; bottom-left stack: pill badge, serif-italic + sans headline ("Beautiful Shader Experiences"), 2-line subline, two CTAs (outline pill + solid white pill). 375 px: not measured.
- Motion: load - shader flow already moving (Paper Shaders mesh-style gradient waves) · scroll - none in demo · hover - CTA pills, nav links · cursor/ambient - shader reacts to pointer per component description; slow looping background
- Liquid glass: none (non-glass). Glass would go on the nav pill, both CTAs and the badge over the shader, which gives the glass a smooth, colourful, moving field to bend; this is the "designed backdrop" for free.
- Why: the cleanest copy-paste structure for the brief's content stack (badge, headline, audience subline, CTA + secondary CTA) over an animated backdrop; shader can be recoloured graphite + lime. It is the lowest-risk build.
- Build from: premium section Morphin https://morphin.dev/components/shaders-hero-section (code via shadcn CLI / Get code); backdrop from Paper Shaders https://shaders.paper.design

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 5 | Liquid Glass UI docs | https://liquidglass.onemorethink.dev | screenshots/hero-5.png | Real WebGL glass (slide-to-explore pill, pill nav) but over a flat black backdrop it reads as a grey pill; no outcome copy, no proof. Palette/grid hint only. |
| 6 | liquidGL demo (NaughtyDuk) | https://liquidgl.naughtyduk.com | screenshots/hero-6.png | Moderate lens, glass lives in the stage below the fold; hero itself is plain type on grey. Content (library docs) does not map. |
| 7 | thoughtbot | https://thoughtbot.com | screenshots/hero-7.png | Static: dark hero with 3 team portraits, credibility claim and one CTA; industry-fit and a proof element, but no motion/backdrop for glass to bend. Photos of people we do not have. |
| 8 | Refokus | https://www.refokus.com | screenshots/hero-8.png | Strong 3D logo + shader stripes backdrop and big serif line, but heavy 3D/sound/cookie banner, builds on assets we cannot reproduce; no CTA in hero. |
