# Home cases showcase references (section id: cases) — round 2

Checked 2026-12-22 with headless Playwright / Chromium (1440x900 + a separate 375x812 context). Each block was checked for scroll reveal and scrub, all cards, links and media were hovered, and the interaction was recorded (`.webm`). Brief: 6–8 client cases, each with a cover screenshot of the live site, client name, segment and a one-line result, linking to case pages. The person's feedback on round 1 applies here: carousels and showcase strips must run **full width** so the edge effect shows. After replacement round 1, 4 of the 5 are full width: candidate 1 (Morphin strip), candidates 2 and 5 (edge-cropped card strips) and candidate 4 (pinned full-screen slides).

## Top 5

### Candidate 1 — Morphin "GSAP 3D Bending Image Carousel" (full-bleed strip, premium)
- Screenshot: screenshots/cases-10.png + cases-10.webm
- Live: https://morphin.dev/components/gsap-3d-bending-image-carousel-with-react — demo frame https://cdn.morphin.dev/camellia/screens/4ac633b2-556c-41bb-9fab-e7b1e4e7b125/index.html — selector the image strip (`img` row inside `#root`)
- Layout: full-bleed, 1 vh, dark #141414. One horizontal strip of ~16 tall narrow image slices (~78 x 288 px visible each, 20 px gaps) runs edge to edge through the middle, cropped at both screen edges. A tick-mark progress ruler sits top-centre; corner labels top and bottom. 375 px: the same full-bleed strip (1 vh).
- Motion: load none · scroll / wheel: the wheel moves the strip sideways (no vertical page scroll), and the slices shift on a curve. Each image carries a translate (e.g. `matrix(1,0,0,1,-38,-144)`), so the row bends while it moves, then eases to rest. The ruler marker tracks the position · hover: the slice under the pointer goes full colour and brighter (`grayscale(0) brightness(1.15)`); all others stay `grayscale(1) brightness(0.5)` · cursor/ambient none.
- Why: answers the person's "full width so the edges create the effect" directly. Our 6–8 cases become slices of live-site screenshots; the hovered one lights up in colour, and the client name + segment + result show beside it in lime on graphite.
- Build from: premium section Morphin — https://morphin.dev/components/gsap-3d-bending-image-carousel-with-react (Pro; GSAP + React). Per the skill, carousels go through the shadcn/ui Carousel (Embla): apply this demo's bend, timing, grayscale hover and wheel control to that component, full-bleed outside the container.

### Candidate 2 — Lazarev.agency hero card rail (full-bleed draggable strip, cards cut at the right edge)
- Screenshot: screenshots/cases-13.png + cases-13.webm (re-captured as a cases candidate in replacement round 1; the same page as hero candidate Lazarev)
- Live: https://www.lazarev.agency — selector `.c-hero__carousel .c-carousel__track` (bottom of the hero, after the logo marquee)
- Layout: the wrapper `.c-hero__carousel` is full-bleed (1440 px, `overflow: hidden`). The track starts at the container's left edge (48 px) and runs past the right screen edge, so the 5th card is cut. There are 10 cards of 312 x 367 px with 8 px gaps. Each card is white with 8 px radius: a tag line + date in small caps, a 2–3-line title, and an image at the bottom. Above it, the client-logo marquee fades at both edges (mask 96 px). 375 px: the same strip, ~1 card + a cut card visible.
- Motion: load none · drag: grab-and-throw with inertia (a 400 px drag moved the track 1,072 px, then it eased to rest); horizontal wheel/trackpad also scrolls it (another 480 px); no arrows · hover: pointer cursor, and the card inverts to a black background (footer stays light) · cursor/ambient: the logo marquee above loops every 15 s.
- Why: the edge-cropped full-width strip the person asked for, with exactly the label slots we need (segment as tag, client + one-line result as title, cover screenshot as image). Starting at the container edge and bleeding off the right keeps alignment with the page grid while showing there is more.
- Build from: shadcn/ui Carousel (Embla) with `dragFree` momentum and wheel gestures, placed full-bleed with left padding = container offset. Reverse-engineer (reanimate) the inertia feel and the black hover inversion from the reference.

### Candidate 3 — Koto "Our work" (sticky case story + media column + VIEW CASE cursor)
- Screenshot: screenshots/cases-3.png + cases-3.webm
- Live: https://koto.studio — selector `#section-our-work` (about 2 viewports down, after the intro). Neither the `#section-our-work` hash nor a text fragment scrolls there, because the page uses its own scroll container.
- Layout: nearly full width (16 px gutters), 3.13 vh, black. Left third: a sticky column with "Our work" + the current client name (grey), a paragraph telling that project's story, and a small thumbnail + project line + "2026, SOCIAL MEDIA" meta. Right two-thirds: a stack of large 16:9 video/image cards, one per client, with the client wordmark over the media. A "[ VIEW ALL PROJECTS ]" link closes it. 375 px: 2.13 vh, 1 column.
- Motion: load: card media are autoplay videos (10 in the block) · scroll: the left column is sticky and its client name + story swap as each card passes; non-active cards are dimmed (4 reveal, 4 scrub nodes) · hover: the system cursor is hidden over media (`cursor: none`), and a "↗ VIEW CASE" label follows the pointer · cursor/ambient: custom cursor label; a blend-mode (`mix-blend-exclusion`) fixed nav.
- Why: a natural home for problem → solution → result. The sticky left column carries each case's one-line result + segment while the live-site cover plays on the right, and the "Ver case" cursor label points to the case page. Strong in dark graphite with a lime cursor label.
- Build from: reverse-engineer (reanimate) the sticky story swap, active-card dimming and cursor-follow label. Cursor from Skiper UI "Mouse follow animations" (https://skiper-ui.com/v1/skiper61) if its behaviour matches; otherwise custom.

### Candidate 4 — Halo Lab case slides (full-bleed pinned slideshow)
- Screenshot: screenshots/cases-7.png + cases-7.webm
- Live: https://www.halo-lab.com/#:~:text=OmniBuds — selector `section.section.mod--case-study`
- Layout: full-bleed, 1 vh slide pinned inside a 2,700 px (3 vh) scroll track. Each slide is a full-screen darkened photo. On the left: client name (32 px), service tags ("Rebranding · Website · Mobile app") and a one-line result. On the right edge: a mouse-scroll hint icon. A centred card with a "VIEW CASE STUDY" label and a counter ("02 / 04") appears mid-screen. 4 cases. 375 px: 1 vh, the same full-screen slide.
- Motion: load none · scroll: the section pins (GSAP ScrollTrigger + Lenis), and scrolling moves through slides 01 → 04 (background, name, tags and result swap; counter updates). The centre preview card loads a video (spinner seen) · hover: the case link's inner media transforms and its clip-path changes (child transform + clip) · cursor/ambient: an animated scroll-wheel icon.
- Why: full-bleed and cinematic, with exactly our label set (client, segment/services as tags, one-line result) and a counter. It reads well with 6–8 cases and in the dark theme. The person's full-width request holds here too.
- Build from: reverse-engineer (reanimate) the pin + slide swap + counter with ScrollTrigger. Covers are full-screen live-site screenshots or photos per case.

### Candidate 5 — Conduit "See how hospitality teams use Conduit" (customer-story strip cut at the screen edge)
- Screenshot: screenshots/cases-14.png + cases-14.webm (new find, replacement round 1, via Land-book "Case study")
- Live: https://conduit.ai — selector the `section` whose h2 is "See how hospitality teams use Conduit" (6th block, ~4,780 px down). The text fragment did not land reliably in headless.
- Layout: the heading (48 px serif "Season" font) left + a dark "↗ Customer stories" button right, in a 1200 px container. The strip starts at the container's left edge (140 px) and runs off the right edge of the screen (the 5th card is cut), with 16 cards of 280 px: a photo of the property (2:1.7) with the client logo in white over it, then a light grey footer with a 3-line result/story line and a "CUSTOMER" label. Small ‹ › arrows sit under the strip on the left. 375 px: 0.92 vh, ~1.3 cards visible.
- Motion: load none · click: "›" shifts the strip by one card (304 px; the first card went from x 140 to x -164, so cards are then cut at both edges) · hover: the card footer turns dark (rgb(41,37,30)) with light text, and the photo eases (`transform 0.3s cubic-bezier(0.16,1,0.3,1)`, a slight scale) · cursor/ambient none.
- Why: adjacent industry (hospitality: villas, hotels, stays, close to our pousadas) and the exact card we need: a property photo or live-site cover, the client logo, and a one-line result, in an edge-cropped full-width strip with arrows. Calm and editorial, so it suits the light theme; the dark hover footer gives the graphite moment.
- Build from: shadcn/ui Carousel (Embla) with prev/next buttons, align start, full-bleed to the right. Reverse-engineer (reanimate) the hover footer inversion + image ease and the one-card step.

## Pool
- 1 — Cuberto "Selected work" — https://cuberto.com/#featured — screenshots/cases-1.png — a 2-column staggered grid of video covers with a one-line result under each, on black (the light bar in the shot is its sticky header). Great craft; a contained grid with no edge effect.
- 2 — Lazarev "Featured digital design projects" — https://www.lazarev.agency — screenshots/cases-2.png — 2-column case cards (tags + date, a long result headline, "View case" pill, media right); a strong result-first headline, but list-like. Backup for result copy.
- 4 — Instrument "Recent work" — https://www.instrument.com — screenshots/cases-4.png — a filterable work grid (All / Brand / Marketing / Product chips + hashtag tags); useful for the cases index page, not the home.
- 5 — Rejouice "Highlights" — https://rejouice.com — screenshots/cases-5.png — 1 wide + 2 half photo cards with brand wordmarks; beautiful photos but no result line or site screenshot.
- 8 — makemepulse "Brunello Cucinelli" — https://www.makemepulse.com — screenshots/cases-8.png — a single featured case card; one case only.
- 11 — Skiper UI skiper33 "Scroll images reveal 002" — https://skiper-ui.com/v1/skiper33 — screenshots/cases-11.png — a 2-column image grid that warps and blurs as you scroll (Pro, GSAP + Lenis); images only, no labels.
- 12 — Fantasy case chapters — https://fantasy.co (selector `div.sticky.top-0` holding "Turning 23 chapters…"; a text fragment does not reach it) — screenshots/cases-12.png — a sticky full-screen video case with a headline; the same site/mechanism as its services chapters.
- 6 — Humaan work grid — https://www.humaan.com/#:~:text=Sussex%20Taps — screenshots/cases-6.png + cases-6.webm — replaced: scored 7.75 (a contained grid, not a carousel; each cover is a composed asset). Keep it as the cover-art idea (live site inside a photo scene).
- 9 — Supabase customer stories — https://supabase.com/#customer-stories — screenshots/cases-9.png + cases-9.webm — replaced: scored 7.0 (contained width, click-only strips, no edge effect).
