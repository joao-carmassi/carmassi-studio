# References: case-telas (case study screens gallery)

Round 2, no liquid glass. Checked live in headless Playwright (Chromium, 1440 x 900 and 375 x 812), 2026-12-22. Hover census = `page.hover()` on every link, button, image and card in the section, computed styles compared before/after. Morphin and Skiper UI both checked (Morphin `elastic-grid-scroll`, `infinite-dome-grid-with-gsap`; Skiper UI `skiper34` scroll images reveal 003, `skiper80` projects showcase, `skiper29` Siena parallax): best match of each is in the pool.

## Top 5

### Candidate 1 - Clay, Slack case "Iterative Design" (desktop + mobile side by side)
- Screenshot: screenshots/case-telas-6.png
- Live: https://clay.global/work/slack#componentProjectDevices-10 - selector `#componentProjectDevices-10`
- Layout: full-bleed band (1440, bg #F5F8FA) with an "overflown" modifier: H2 + 4-line paragraph top-left (contained ~520 px at x 72), below a phone frame (~150 px wide at 1440 in the census, about 1/4 of the desktop frame) left and a big desktop browser frame that bleeds off the right edge (media span 86 to 1847 px, so the desktop screen is cropped by the viewport). ~1.5 viewports tall. At 375: still 2 columns (phone 148 px + desktop 564 px cropped off the right), no horizontal page scroll (scrollW 375). Edges: no borders, the crop on the right edge is the effect.
- Motion: load none in the section · scroll none (no transform/opacity/position change across 4 scroll positions) · hover none on the frames (images are not links) · cursor/ambient none here; other bands of the same page use autoplay looped `<video>` screen recordings in device frames.
- Why: the exact "desktop and mobile mixed" brief in one frame; the off-canvas crop on the right makes a small gallery look big, and the caption slot (H2 + paragraph) maps to our per-screen caption. Plain enough to carry the lime/graphite palette.
- Build from: static: shadcn/ui layout (`section` with `overflow-x-clip`, CSS grid 1fr/3fr, the desktop frame `w-[120%]`); device frames as plain bordered divs. Motion added: Animate UI / Motion `whileInView` fade-up per frame (https://animate-ui.com), autoplay muted loop `<video>` inside the frames optional.

### Candidate 2 - Refokus, Chargeflow case (scattered collage, scroll zoom into one screen)
- Screenshot: screenshots/case-telas-1.png (+ case-telas-1.webm)
- Live: https://www.refokus.com/projects/chargeflow (no id or unique text in the collage; it starts ~1 viewport below the hero video, ~1800 px) - selector `.c-cs-temp_zoom-wrap`
- Layout: full-bleed dark band (#161616); 7 tiles of mixed sizes and ratios (landscape screens, a square, a tall card) scattered asymmetrically over ~1020 px in the middle (x 193 to 1216); no captions. Pinned for ~1.5 viewports. At 375 the collage is replaced by stacked full-width media (widths 343 / 240 / 135...), no pin.
- Motion: load none · scroll GSAP ScrollTrigger (loaded, `window.ScrollTrigger`): the wrap is pinned and scrubbed; the centre tile scales up until it fills most of the frame while the outer tiles scale/translate out (22 elements change transform and doc position; frames at scrollY 1600 / 2200 / 2800 show the zoom) · hover none on tiles (images, no links) · cursor/ambient none. Webflow IX also present (7 `data-w-id`).
- Why: most memorable motion in the pool; mixes 3-5 client screens (desktop crops + mobile tall card) without device chrome, and the zoom lands on the "hero screen" of the case, which suits problem → solution storytelling. Captions would go under the final zoomed screen.
- Build from: reverse-engineer (reanimate) from the live URL: GSAP ScrollTrigger pin + scrub, centre tile `scale` to fit, outer tiles translate out; 375 fallback = stacked list.

### Candidate 3 - Work & Co, Aesop case (numbered chapter + editorial screen grid)
- Screenshot: screenshots/case-telas-9.png
- Live: https://work.co/clients/aesop/#:~:text=Bringing%20the%20in-store%20experience%20online - selector `.Grid.Gallery` (first gallery after the "01." chapter)
- Layout: contained ~1080 px (x 180 to 1260); 12-col grid: left rail with small label ("Digital Extension"), chapter number "01." and a serif H1-size title, long paragraph in the right 2/3; below a gallery grid: one wide desktop screen (on a tinted product photo background) then 2 columns (a mobile screen on tinted panel + a store photo). Mixed desktop/mobile, every screen sits on a solid colour panel, no device frames. ~1.5 viewports per chapter. 375: single column, images full width (320 px).
- Motion: load none · scroll none (static; no transform/opacity changes) · hover none on gallery images · cursor/ambient none.
- Why: the calmest, most editorial way to show screens with a chapter label and text: matches "problem → solution → result" as numbered chapters and our plain-language voice; tinted panels can use the brand's #DFE8C4 / #2D3F0E surfaces.
- Build from: static: shadcn/ui layout (CSS grid 12 col, label rail + gallery), plain `<figure>`/`<figcaption>`. Motion added: Animate UI / Motion fade-up on each figure (https://animate-ui.com) or scroll-craft for a light parallax on the panels.

### Candidate 4 - Locomotive, Dulcedo case "Unify to shine brighter" (screens over full-bleed art)
- Screenshot: screenshots/case-telas-5.png
- Live: https://locomotive.ca/en/work/dulcedo#:~:text=Unify%20to%20shine%20brighter - selector `.o-container.u-relative.u-padding` (the band right after that H2; the page's earlier band shows The Drake Motor Inn site, a hotel)
- Layout: full-bleed (media span 0 to 1440): a colourful brand-art backdrop edge to edge with a large desktop screen (browser chrome off) centred on it at ~1130 px; padding 200 px 40 px; below, a strip of smaller tiles starts (2 columns). ~1.2 viewports per screen. 375: screens full width (335 px), backdrop 375.
- Motion: load none · scroll Lenis smooth scroll (`html.lenis`); opacity fade-in of the band and a small parallax offset of the screen vs backdrop (2 elements change opacity/doc position) · hover none on screens · cursor/ambient: one autoplay muted loop `<video>` in the band. Swiper present on the page (not in this band).
- Why: the screen-on-art formula makes a pousada or restaurant site look premium (their own photo as backdrop, their site on top); the hotel example on the same page is adjacent to our audience. Contrast with the plain panels of candidate 3.
- Build from: reverse-engineer (reanimate) from the live URL for the fade + parallax timing (Lenis); layout shadcn/ui; parallax with scroll-craft if reanimate is skipped.

### Candidate 5 - Webflow home, hero screen marquee (full-bleed strip of screens with captions, cut and faded at both edges) - replacement round 1
- Screenshot: screenshots/case-telas-14.png
- Live: https://webflow.com/#:~:text=Build%20and%20launch%20websites - selector `.marquee-track` (inside `.marquee-component`, in `section.cc-hs-hero`)
- Layout: full-bleed: the track is 2184 px wide inside a 1425 px wrapper with no side padding, so cards run edge to edge and are cut by both viewport edges (first visible card at x -352); 31 cards (5 visible at 1440), each ~312 px wide, 330 px tall, no gap between card boxes (spacing is inside the card); card types alternate: a site screen or UI shot on a tinted rounded panel with a 1-2 line caption under it ("Build and launch websites without filing a ticket"), or a photo card with a big number ("$200M") over it. The cards near the edges are washed out by a white fade, which gives the "edge" effect the person asked for (no CSS mask on the track or its parents, so the fade is an overlay or per-card opacity; check the method live). Sits right under the hero H1, ~0.4 viewport. 375: same strip, 280 px cards, 2 visible, still cut at the edges.
- Motion: load none · scroll the strip keeps moving while the page scrolls (positions change on wheel) · ambient: continuous auto-scroll marquee to the left, ~28 px/s (first cards moved -352 to -409 px in 2 s) · drag: `cursor: grab`, a mouse drag moves the track · hover cards: no style change in the census; every card is a button ("Open Dialog") that opens a dialog on click (click not tested) · cursor/ambient as above.
- Why: the only candidate where client screens run the full width of the page, cut at the screen edges with a fade, exactly the full-width carousel the person asked for; each card has a caption slot, so 3-5 client screens (desktop and mobile shots on tinted panels) plus a short caption fit as they are, and the strip can repeat to fill the width.
- Build from: carousel rule: shadcn/ui Carousel (Embla) with `loop` + the Embla AutoScroll plugin (https://www.embla-carousel.com/plugins/auto-scroll/), full-bleed container (`w-screen`, no padding), edge fade with `mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)`; reanimate supplies the speed (~28 px/s), card size (312 x 330) and drag behaviour from the live URL.

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 2 | Metalab archive, Slack | https://archive.metalab.com/projects/slack | screenshots/case-telas-2.png | Three phones over a colour band with a caption ("Buh-bye, email"): good caption pattern, but dated iPhone 6 mockups and mobile only |
| 3 | Halo Lab, Found Your Place | https://www.halo-lab.com/projects/found-your-place | screenshots/case-telas-3.png | Sticky left title + accordion steps; galleries are brand photos (suitcase) more than site screens |
| 4 | Rejouice, Oura Ring | https://www.rejouice.com/work/oura-ring | screenshots/case-telas-4.png | Full-width video band; content still loading in headless (placeholder ring), screens not readable |
| 8 | Fantasy, Vimeo | https://fantasy.co/work/vimeo | screenshots/case-telas-8.png | Phone portrait + landscape screens on dark: mixed devices but close to candidate 1's idea, darker and brand-heavy |
| 10 | Skiper UI skiper34 "Scroll images reveal 003" | https://skiper-ui.com/v1/skiper34 | screenshots/case-telas-10.png | Free premium scroll reveal of one image; single image per step, no caption slot; kept as a motion option for candidate 3 |
| 11 | Morphin "Elastic grid scroll" | https://morphin.dev/components/elastic-grid-scroll | screenshots/case-telas-11.png | Dense photo grid with elastic scroll lag; made for 30+ images, too busy for 3-5 screens |
| 7 | Ramotion, Clearbit | https://www.ramotion.com/clearbit-website-transformation/ | screenshots/case-telas-7.png | replaced: variety (same contained-panel idea as Work & Co) and a glassy gradient panel; the person wants full-width carousels |
| 12 | Halo Lab, Passion.io case (screen carousel) | https://www.halo-lab.com/projects/passion-io (selector `.splide__list`, ~8960 px down) | screenshots/case-telas-12.png | Found in round 1 replacement search. True edge-to-edge auto-scroll strip (Splide auto-scroll, ~225 px/s, 919 px slides, cut at both edges, draggable, 337 px slides at 375, same industry), but the slides are brand mockups (laptop sticker, event screen), not site screens, and there are no captions |
| 13 | Framer home, "Shipped with Framer" rows | https://www.framer.com/#:~:text=Shipped%20with%20Framer | screenshots/case-telas-13.png | Found in round 1 replacement search. Rows of real site screens (700 / 220 px cards, 15 px radius, 10 px gap) that auto-move and react to scroll, but the rows are clipped to a ~1200 px container, so they do not run edge to edge |
