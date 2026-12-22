# References: sobre-historia (about page story: first-person story in 4 short paragraphs next to a 16:9 video)

Round 2, no liquid glass. Checked live in headless Playwright (1440 x 900 and 375 x 812), 2026-12-22. Scroll motion = computed transform/opacity/position of every element in the section compared at 4 scroll positions; hover census on every link, button, image and card. Morphin (`scroll-text-reveal-animation`) and Skiper UI (`skiper67` video player 001, free; `skiper91`/`skiper97` premium players) checked; both in the pool, and `skiper67` is named as the video piece in the build sources.

## Top 5

### Candidate 1 - Refokus, About (scroll-lit statement left, portrait video right)
- Screenshot: screenshots/sobre-historia-1.png (+ sobre-historia-1.webm)
- Live: https://www.refokus.com/about#:~:text=pretty%20mixed%20bunch - selector `.c-hero_intro-top` (text) + the `video` at x 900
- Layout: full-bleed dark band, 36 px gutters; 2 columns: text left (824 px: one big ~40 px paragraph-as-heading + a second paragraph, both in the display sans), autoplay video right (528 x 726, portrait, rounded, people at work), video top aligned with the text. ~0.9 viewport. A client-logo strip starts right below. 375: one column, text then video full width (343 px).
- Motion: load none (below the fold) · scroll GSAP ScrollTrigger scrub: the paragraph text starts dimmed and lights up word by word as you scroll (82 elements change opacity across scroll positions; recorded in the webm) · hover none in the section · cursor/ambient: the video is an autoplay muted loop.
- Why: the closest structure to the brief (story text next to a video) with the best motion of the pool: the word-by-word lighting makes 4 short first-person paragraphs feel read, not skimmed. Swap the portrait for our 16:9 "what I build" video.
- Build from: reverse-engineer (reanimate) from the live URL: split paragraphs into words, GSAP ScrollTrigger `scrub` on each word's opacity (0.2 to 1); video: native `<video>` or Skiper UI `skiper67` (https://skiper-ui.com/v1/skiper67).

### Candidate 2 - Descript, About (centred H1 + CTA, autoplay 16:9 video, story column below) - replacement round 1, new search
- Screenshot: screenshots/sobre-historia-12.png
- Live: https://www.descript.com/about#stacked-wistia-i9e92xzes6 - selector `#stacked-wistia-i9e92xzes6` (video section) + the prose column after it
- Layout: one centred stack, no columns: serif display H1 "About Descript" (gamuthDisplay) + small red "Open positions" pill, then a 16:9 video at 1200 x 675 (x 120, rounded, pale pink page bg #FFF7FD), then the story in a narrow centred column (~470 px) of 6 short paragraphs in first person plural ("Descript is a video editing app that does it all..."). ~2 viewports. 375: video full width (337 px), text column 337 px.
- Motion: load none · scroll the video block is a "stacked" Wistia section: 88 elements change opacity/transform/position across the scroll positions (video and captions move in as you scroll) · hover "Click for sound" pill widens and fades in its label (width + opacity); player buttons (pause, captions, unmute, fullscreen) change background; CTA pill changes background · cursor/ambient: the video autoplays muted on loop with a sound toggle in the corner.
- Why: inline video right under the H1, then the story: the "what I build" video gets the full 16:9 stage and the 4 short paragraphs follow in a reading column, with no text/video split. The mute pill is a good default for an autoplay intro by João.
- Build from: static: shadcn/ui layout (centred stack, prose column) + native `<video autoplay muted loop playsinline>` with a sound-toggle button, or Skiper UI `skiper67` video player (https://skiper-ui.com/v1/skiper67). Motion added: Animate UI / Motion scale-in of the video on scroll (https://animate-ui.com).

### Candidate 3 - Framer, About (story paragraph + founders + year timeline, autoplay clips)
- Screenshot: screenshots/sobre-historia-7.png
- Live: https://www.framer.com/about/#:~:text=Framer%20launched%20in%202014 - selector `section.framer-1aygt4p` (timeline) after the H2 "Framer launched in 2014..."
- Layout: contained (x 120 to 1320) on black; top: H2-sized story sentence left (480 px), founder cards right (2 photos with name, role and social links); below, a timeline: year column ("2014", "2022") left, milestone title + 2-line text right, with small autoplay clips (220 x 140) beside some milestones; hairline rows. ~2 viewports. 375: stacks; year above text, clips 335 px.
- Motion: load none · scroll a sticky/parallax offset on the clip column (3 elements change transform and doc position) · hover founder social links: background change; links in timeline: none · cursor/ambient: milestone clips are autoplay muted loops.
- Why: shows how a one-person story can be dated ("2019: first client site", "2023: ...") so the 4 paragraphs become milestones; the clip next to a milestone is where our 16:9 video sits.
- Build from: static: shadcn/ui layout (grid timeline with `border-t` rows), native `<video autoplay muted loop playsinline>`. Motion added: Framer Motion / Animate UI fade-up; sticky clip with CSS `position: sticky`.

### Candidate 4 - Locomotive, Agency (statement, centred "Manifesto" film with duration, two text columns below) - replacement round 1, new search
- Screenshot: screenshots/sobre-historia-14.png
- Live: https://locomotive.ca/en/agency#:~:text=Manifesto - selector `#about-fold` (main) ; the film is the `video` at ~1406 px
- Layout: full-bleed red band, 40 px gutters; a large statement in a condensed serif across the full width ("...Locomotive is an uncommon kind of studio. We're a small, nimble team..."); below, a 3-part row: "Manifesto" label left, a centred 16:9 video (670 x 376) with a "[01:11]" duration label top-right and a "Watch film ↓" link under it, "©2026" right; under that, the story in 2 short text columns (mission / how we work), 3 lines each. ~1.6 viewports. 375: statement wraps, video full width (335 px), text columns stack.
- Motion: load none · scroll Lenis smooth scroll; 7 elements shift document position (light parallax between statement, video and text) · hover "Watch film" and the video: no style change in the census (the film opens on click; not tested) · cursor/ambient: the inline video is a muted looping preview.
- Why: same industry and the cleanest "inline video" story: statement, then a small 16:9 film labelled with its length, then short paragraphs; the duration label + "Watch film" fit our "what I build" video (e.g. [01:30]) and the layout is not the Refokus text/video split.
- Build from: reverse-engineer (reanimate) from the live URL for the parallax and the preview-to-full-film behaviour; layout shadcn/ui; player Skiper UI `skiper67` (https://skiper-ui.com/v1/skiper67) or a shadcn `Dialog` with a native `<video controls>` for the full film.

### Candidate 5 - Resend, About "Our story" (centred narrow column, bold key words) - replacement round 1, from pool 2
- Screenshot: screenshots/sobre-historia-2.png
- Live: https://resend.com/about#:~:text=Our%20story - selector `div.relative.mb-40.mt-16` (the block holding the H2 "Our story")
- Layout: contained 1024 px box (x 208), content centred in a narrow ~470 px column on black: centred H2 "Our story", then 3 short paragraphs in first person plural, grey text with key phrases in bold white ("open source", "frustrated", "reach the inbox"); 128 px top / 96 px bottom padding. ~0.8 viewport. 375: column full width.
- Motion: load none · scroll none (no transform/opacity change) · hover none in the block · cursor/ambient none (2 Web Animations run elsewhere on the page).
- Why: a craftier take on the letter: short paragraphs, bold key words that a skimming visitor reads first (problem, price, result), and the column sits naturally under an inline 16:9 video; fits our 4-paragraph first-person story.
- Build from: static: shadcn/ui layout + Tailwind Typography `prose` with `strong` styled as foreground on muted text; video above with native `<video>` or Skiper UI `skiper67`. Motion added: Morphin scroll text reveal (https://morphin.dev/components/scroll-text-reveal-animation) or Animate UI fade-up per paragraph.

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 3 | Plausible, About "Our story" | https://plausible.io/about | screenshots/sobre-historia-3.png | Plain document text with dates; honest tone, little design |
| 5 | Linear, About "A new species of product tool" | https://linear.app/about | screenshots/sobre-historia-5.png | H2 left + 3 paragraphs right on dark; clean but no media next to it (the video is in the hero) |
| 9 | thoughtbot, Our Company "Purpose and Values" | https://thoughtbot.com/our-company#our-purpose-and-values-our-purpose-and-values-drive-our-company | screenshots/sobre-historia-9.png | Illustration left + short text + link right; one paragraph only, more a teaser than a story |
| 10 | Skiper UI skiper67 "Video player 001" (free) | https://skiper-ui.com/v1/skiper67 | screenshots/sobre-historia-10.png | A video player, not a section; used as the video piece in candidates 1 and 4 |
| 11 | Morphin "Scroll text reveal animation" | https://morphin.dev/components/scroll-text-reveal-animation | screenshots/sobre-historia-11.png | Full-screen giant text reveal; a text effect, not a story + video layout; usable on the opening line (candidate 5) |
| 8 | Notion, About | https://www.notion.com/about#:~:text=Toque%20em%20reproduzir | screenshots/sobre-historia-8.png | replaced: 7.5, static and long; drawn character on the video kept as an idea |
| 6 | Cal.com, About "From Calendso to Cal.com" | https://cal.com/about#story | screenshots/sobre-historia-6.png | replaced: 7.4, same text-left / media-right split as Refokus, single fade |
| 4 | Basecamp, "Where we came from" | https://basecamp.com/about | screenshots/sobre-historia-4.png | replaced: 7.3, no media slot for the video, very long, static |
| 13 | Fantasy, Impact | https://fantasy.co/impact | screenshots/sobre-historia-13.png | Found in round 1 replacement search. Sticky full-bleed video (`position: sticky; top: 0`) under the "Impact" H1, then a statement whose words go from grey to white; strong sticky-video pattern, but the story is one sentence and the video is abstract 3D (Lenis, needs GPU check for the video quality only) |
