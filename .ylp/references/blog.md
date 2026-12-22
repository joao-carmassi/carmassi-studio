# References: blog (home "latest posts": 3 posts with drawn/illustrated covers)

Round 2, no liquid glass. Inspected in headless Playwright on 2026-12-22, at 1440x900 and 375x812. The person likes hand-drawn illustration covers, so 4 of the 5 have illustrated covers. Deep links were not opened in a real browser.

## Top 5

#### Candidate 5 — Netguru (software agency, home "Explore insights for acceleration")
- Screenshot: screenshots/blog-5.png
- Live: https://www.netguru.com/#:~:text=Explore%20insights%20for%20acceleration — selector `.wrapper` holding the h2
- Layout: contained, 1240 px (inner 1140 px), white. An H2 with one bold word, then 3 cards of different heights placed at staggered vertical offsets, like a loose masonry. Each card has a cover (product screen / portrait / city photo), a type label (Blog, Podcast), a 2-line title and an author avatar + name + date with an arrow, and "More disruptive insights →" sits under the row. At 1440 it is 639 px tall (0.71 vh). At 375 the cards sit side by side in a row, 624 px tall, so it is a horizontal swipe. Edges: none.
- Motion: load none · scroll: the 3 cards enter with translateY, opacity and translateX animations (3 elements change on entry), and the staggered offsets also drift: card 2 moves from y +5.7 to +1.2 px and card 3 from +1.8 to −7.8 px between states, a light parallax · hover: the cover frame scales 1 to 1.06 while the image inside counter-scales 1.06 to 1, so the frame grows and the picture stays put. "More disruptive insights" fades to grey `#878787` · cursor/ambient: none.
- Why: the staggered 3-card layout breaks the usual grid and gives the 3 latest posts some rhythm, with a type label (Guia, Caso, Notícia) and author line. Swap the photos for our drawn covers and it carries the illustrated style well.
- Build from: reverse-engineer (reanimate) for the stagger offsets, the entry translate and the frame/image counter-scale hover. Cards are shadcn Card + Avatar. On mobile, the shadcn/ui Carousel (Netguru's swipe row).

#### Candidate 13 — Every (media for the AI era, home)
- Screenshot: screenshots/blog-13.png
- Live: https://every.to/#:~:text=RECENT%20ESSAYS — selector `#main-content` (grid `.w-full.grid…`)
- Layout: contained, 1248 px, dark (`#121…`). A magazine front in 3 columns: on the left 2 stacked small stories (a cover illustration, a serif title and an author chip), in the centre one large featured story (a big illustrated/AI-art cover, date and section, a serif title and summary, author), and on the right a "RECENT ESSAYS" list of 4–5 rows with small thumbnails, a serif title and author. At 1440 it is 727 px tall (0.81 vh). At 375 it is 1 column, 1995 px tall. Edges: thin column rules.
- Motion: load none · scroll: none · hover: the cover images zoom to 1.02 (`transition-transform`) · cursor/ambient: none.
- Why: an editorial, illustration-led front, where each post has a commissioned art cover and serif titles. It suits a studio blog that wants authority. With only 3 posts, use the featured + 2 small split (post 1 "Quanto custa um site profissional em 2026" in the big slot).
- Build from: shadcn/Animate UI (CSS grid with a featured span, Card, Avatar). Small motion: the cover zoom at 1.02 on hover. Static otherwise.

#### Candidate 15 — Figma blog "Shortcut" ("All about agent" carousel)
- Screenshot: screenshots/blog-15.png
- Live: https://www.figma.com/blog/#:~:text=All%20about%20agent — selector `#main` (`.fig-olan56`) block holding the h2 "All about agent"
- Layout: full-bleed black (1440, inner 1416 px). A heading row with the H2 at the left and a "1 of 8" counter, plus round prev/next arrow buttons at the right. Then 3 cards visible at a time: a wide cover (product shot / collage / gradient art), a bold title, the date, "By author", a 3-line summary and a row of mono tag pills (INSIDE FIGMA, PRODUCT UPDATES, MOTION). A centred "All Figma agent stories" pill sits under it. At 1440 it is 978 px tall (1.09 vh). At 375 it is 891 px tall with one card per view. Edges: none.
- Motion: load none · scroll: 1 element reveals · hover: arrow buttons fill `#222`, the first tag pill inverts (white text on black becomes black on white), and the other tag pills fill `#222` with their border going from 40 % to 100 % white · click: the next-arrow selector did not match in headless, so the slide step was not measured · cursor/ambient: none.
- Why: a dark editorial carousel with tag pills, the category chips on the cards themselves, which works for 3 latest posts with room to grow to 8. The covers are not illustrated, so swap in our drawn covers.
- Build from: shadcn/ui Carousel (the rule for carousels). Reanimate supplies only Figma's card width (3 visible), arrow style, "1 of N" counter and tag-pill hovers, from the live URL.

#### Candidate 3 — Huemor (B2B web design agency, home "Featured Insights")
- Screenshot: screenshots/blog-3.png
- Live: https://www.huemor.rocks/#:~:text=Featured%20Insights — selector `.fl-row-content` (Beaver Builder row holding the h2)
- Layout: contained, 1354 px, on a light band. A heading row with a "View All Resources" pill on the right, then 3 cards. The covers are illustrated, neon line art on deep purple, with "Blog" / "Featured" tag pills on the cover. Each card has a crimson title and category tags under it. At 1440 it is 622 px tall (0.69 vh). At 375 it is 1 column. Edges: none.
- Motion: load: GSAP + ScrollTrigger + SplitText · scroll: fade-up reveal (`fl-fade-up`, 3 elements) · hover: card titles shift from `#E01F59` to `#B31847`, and the "View All Resources" pill gains a two-colour glow (purple + crimson box-shadow) and a crimson border · cursor/ambient: a `glowing-stars` loop in the band.
- Why: same industry (web design agency), and the same "3 latest + view all" job with on-brand illustrated covers. On graphite the covers become lime line drawings, the dark-theme twin of the Duolingo idea.
- Build from: reverse-engineer (reanimate) for the reveal and the glowing pill. The cards are shadcn Card.

#### Candidate 4 — UX studio (UX agency, home "Fresh insights by our team")
- Screenshot: screenshots/blog-4.png
- Live: https://www.uxstudioteam.com/#:~:text=Fresh%20insights%20by%20our%20team — selector `.blog-section`
- Layout: full-bleed band (1440), cards row about 1224 px wide. A centred H2, then 3 cards with flat illustrated covers: a light card with small icon art, a black card and a bright green card. Each cover carries the post title in its top-left corner and the author avatar + name at the bottom, with the date under the card. At 1440 it is 544 px tall (0.6 vh). At 375 it shows 1 card per view at 559 px tall, so it is a horizontal swipe row. Edges: none.
- Motion: load none · scroll: none · hover: the cover image zooms (`.featured-img` transform), and the link and text turn green `#118646` · cursor/ambient: none in the section (page-level marquee elsewhere).
- Why: same industry. The covers mix the title with a small illustration on a solid colour (off-white / black / green), which is almost the Carmassi palette as is (off-white / graphite / lime). This is the cheapest way to get "illustrated covers" for 5 posts.
- Build from: shadcn/Animate UI (Card). On mobile, the shadcn/ui Carousel (UX studio's one-card swipe). Small motion: image zoom on hover (CSS) plus colour change.

## Pool
- 1 — Halo Lab "Recent blog posts" — https://www.halo-lab.com — screenshots/blog-1.png — 4 text-only titles on a blue band, no covers on home. Its blog index is in blog-lista instead.
- 2 — Webstacks "Check out our latest insights" — https://www.webstacks.com — screenshots/blog-2.png — the cards did not render in headless, so only the heading was captured.
- 6 — Brainhub "Fresh engineering content" — https://www.brainhub.eu — screenshots/blog-6.png — a report-led layout (featured e-book + list). Book mockups, no post covers.
- 8 — thoughtbot "Resources for Designers, Developers, and Leaders" — https://thoughtbot.com — screenshots/blog-8.png — a text-link grid on a dark band, no covers.
- 10 — Skiper UI "Gradient hover cards" (skiper90) — https://skiper-ui.com/v1/skiper90 — screenshots/blog-10.png — 2 type-specimen cards with a mouse-follow gradient. A hover idea only; it does not hold cover + title + meta.
- 11 — Skiper UI "Scroll reveal grid cards" (skiper104) — https://skiper-ui.com/v1/skiper104 — screenshots/blog-11.png — the demo rendered almost empty in headless (scroll-triggered). It is a grid reveal, maybe useful as motion for the index.
- 12 — Notion blog — https://www.notion.com/blog — screenshots/blog-12.png — hand-drawn covers, great, but it is an index page (sidebar + grid). Used as a top candidate in blog-lista.
- 14 — Duolingo Blog "Most recent posts" — https://blog.duolingo.com — screenshots/blog-14.png — replaced: variety (judge, round 1). 3 equal flat-illustrated cards plus an "All posts" pill, the same 3-up grid as UX studio (candidate 4).
- 9 — Todoist "Inspiration" (Doist) — https://doist.com/blog/ — screenshots/blog-9.png — replaced: score 7.0 (judge, round 1). Hand-drawn covers, but the shot is the whole page top and the hover was not captured. The same site is now the blog-lista candidate.
- 7 — Toptal "Trending Design Articles" — https://www.toptal.com/designers — screenshots/blog-7.png — replaced: score 6.9 (judge, round 1). 4 illustrated cards with an author avatar over the cover, no motion.
