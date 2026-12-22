# References: blog-lista (blog index: H1, category filter chips, grid of 5+ posts with cover, title, summary, category, date, read time)

Round 2, no liquid glass. Inspected in headless Playwright on 2026-12-22, at 1440x900 and 375x812. Card hovers were measured with a computed-style diff on the first 2 cards. Chip clicks were not tested, because they are links to category pages and clicking would leave the page. Deep links were not opened in a real browser.

## Top 5

#### Candidate 4 — Halo Lab blog (design & dev agency)
- Screenshot: screenshots/blog-lista-4.png
- Live: https://www.halo-lab.com/blog — selector `main.main` (cards `.post-card`)
- Layout: full-bleed dark navy page, content about 1331 px. A 2-line H1 ("Insights to build and scale your digital product"), then a row of category chips (Case Studies, Design, Development, Industries, News, Pricing and Engagement, Technologies) with a search field at the right. Then a 3-column grid of cards: glossy 3D/illustrated icon covers on light-blue tiles, a "category · date · read time" meta line, and a title. Many rows. At 1440 it is 3824 px tall (4.2 vh). At 375 it is 5738 px tall, with the cards stacked (the chips scroll sideways). Edges: none.
- Motion: load: GSAP 3.15 + ScrollTrigger + Lenis · scroll: none measured on the grid · hover: chip text goes from white to navy (chip fill), and the card cover zooms from scale 1.01 to 1.1 over 0.6 s while the card fades 0.2 s · cursor/ambient: a custom cursor is present (`cursor-fixed`, `cursor-move`, `cursor-icons`), so check it in a real browser. `button-glow-spin` runs on the CTA.
- Why: same industry, and every field the brief asks for is there (H1, chips, cover, category, date, read time). The covers are one consistent illustrated style, which is what Carmassi needs to commission for 5 posts.
- Build from: reverse-engineer (reanimate) for the cover zoom timing and the custom cursor. Chips are shadcn ToggleGroup or links, and the cards are shadcn Card.

#### Candidate 5 — Webstacks blog (composable web agency)
- Screenshot: screenshots/blog-lista-5.png
- Live: https://www.webstacks.com/blog#main-content — selector `#main-content` (`.flex-grow`)
- Layout: full-bleed black, content about 1292 px. A small H1 "Blog" with a subline on the left. On the right a numbered topic list as filters ("01 Design, 02 Development, 03 Strategy, 04 Insider Insights, 05 SEO, 06 Guides"), with an arrow per row in a 2-column box. Then a featured row of 4 text cards, then a left sidebar of filter checkboxes (topic, industry, tag) with search and a sort dropdown next to a 3-column card grid (grey cover, title, summary, category pill). At 1440 it is 2550 px tall (2.8 vh). At 375 it is 6435 px tall, stacked. Edges: hairline boxes around the topic list and the cards.
- Motion: load none · scroll: 1 element reveals · hover: the cover scales to 1.05 (0.5 s cubic-bezier(0.4,0,0.2,1)), the card body goes from `#000` to `#1A1A1A`, and the category pill inverts (grey text on dark becomes white on black) · cursor/ambient: none in the grid (an AI-launcher gleam on the page).
- Why: same industry, and the dark-theme index. The numbered topic list ("01 Sites, 02 SEO, 03 Landing pages…") is a more designed alternative to chips and gives each category an SEO-friendly link. Drop the checkbox sidebar: 5 posts don't need it.
- Build from: shadcn/Animate UI (Card, Badge). Small motion: the cover scale and the pill invert, using the live transitions as given.

#### Candidate 11 — Notion blog ("Tools & Craft")
- Screenshot: screenshots/blog-lista-11.png
- Live: https://www.notion.com/blog — selector `main` (`#__next` > `.sf3SsW_main`), the category sidebar is the left column
- Layout: contained, 1267 px, white. On the left a sticky sidebar with a serif-italic "Tools & Craft" title, a one-line intro and a vertical category list (Latest, Notion HQ, For Teams, Inspiration, Pioneers, Tech, First Block). On the right a 2-column grid of cards (987 px). Each cover is a hand-drawn ink illustration on a pastel tile (lilac, coral, sky), followed by a category label, title, 2-line summary, author avatar + name. At 1440 it is 2531 px tall (2.8 vh). At 375 it is 1 column, 4998 px tall. Edges: none.
- Motion: load none · scroll: the sidebar is sticky (1 sticky element) · hover: category links go from grey (54 % black) to blue `#0075DE`, the card title dims to 75 %, and the cover gets a 3 % dark wash (0.15 s) · cursor/ambient: none.
- Why: the most hand-drawn of all, the exact cover style the person liked, on a quiet editorial grid. Pastel tiles become lime/off-white tiles with graphite ink drawings, and the vertical category list works as the filter on desktop (chips on mobile).
- Build from: shadcn/Animate UI (CSS sticky sidebar, Card, Avatar). Static apart from the colour hovers. The covers are per-post illustrations.

#### Candidate 2 — Todoist "Inspiration" (Doist blog index)
- Screenshot: screenshots/blog-lista-2.png
- Live: https://doist.com/blog/ — selector `main` (no id). Category chips are links to `/inspiration/category/<slug>`.
- Layout: contained, about 1360 px (main 1425 px), warm off-white. A huge "inspiration" wordmark H1 with a hand-drawn illustration (plant and typewriter) behind it. Then a row of text category chips (AI and Work, Compare, Productivity, Teams, Time Management, Todoist Tips), a one-line newsletter pitch with a red "Subscribe" button, "Featured Articles" as 2 wide cards per row, and "More inspiring articles this way…" as a long grid. Every card has a hand-drawn editorial illustration cover, a title, a 2-line summary and a small category tag. At 1440 it is 5178 px tall. At 375 it is 1 column, 10690 px tall. Edges: hairline card borders.
- Motion: load none · scroll: none · hover: the chips get a 7 % warm-ink fill (`rgba(37,34,30,.07)`). Cards lift with a soft shadow (0 1px 0 becomes 0 1px 1px + 0 1px 4px −1px) and a slightly darker border, the cover image shifts, and the category tag underlines. "Subscribe" darkens (oklch 0.61 to 0.56) · cursor/ambient: none. It is an Astro site with no animation library.
- Why: every field in the brief (H1, chips, cover, summary, category) with hand-drawn covers, exactly the illustration style the person liked, on a warm off-white close to #F6F8F1. The calm card hover suits a light theme.
- Build from: shadcn/Animate UI (ToggleGroup or links for the chips, Card grid). Small motion: the shadow lift and border darkening from the live values. Covers are per-post illustrations.

#### Candidate 12 — Figma blog "Shortcut" (index)
- Screenshot: screenshots/blog-lista-12.png
- Live: https://www.figma.com/blog/ — selector `#main`
- Layout: full-bleed black (1440, inner 1416 px). A "SHORTCUT" wordmark masthead with a topic menu (Maker Stories, Working Well, Inside Figma, Insights, Latest, Topics dropdown) and search. Then curated rails, each a heading + "1 of N" counter + arrows + 3 cards ("9 updates…" featured row, "All about agent"…), followed by a dense grid of posts. Each card has a wide cover, a bold title, the date, "By author", a 3-line summary and mono tag pills that act as categories. At 1440 it is 11147 px tall. At 375 it is 1 column, 18087 px tall. Edges: none.
- Motion: load none · scroll: none measured · hover: the primary tag pill inverts (white text on black becomes black on white). Other tag pills fill `#222` with their border going from 40 % to 100 % white, and the arrow buttons fill with 40 % white · cursor/ambient: none.
- Why: the dark-theme editorial index. The masthead + topic menu works as the H1 + category filter, and the tag pills on every card show the category without a separate label. Cut the rails down to one grid for 5 posts and drop the 11k px length.
- Build from: shadcn/Animate UI (Card grid, Badge as the tag pill, Tabs/links for the topic menu). Small motion: the tag-pill invert and fill from the live values. If one rail is kept, it is the shadcn/ui Carousel.

## Pool
- 6 — Huemor blog — https://www.huemor.rocks/blog/ — no screenshot (the page timed out in headless twice).
- 7 — Toptal Design Blog — https://www.toptal.com/designers/blog — screenshots/blog-lista-7.png — a blue hero, topic chips ("All Design Topics…") and illustrated covers with author avatars. Good, but the same card idea as its home block in blog, and the page is busy.
- 8 — Raycast blog — https://www.raycast.com/blog — screenshots/blog-lista-8.png — dark "All Posts" list with product-art covers. Not illustrated, and there are no chips.
- 9 — Contentsquare (ex-Hotjar) blog — https://www.hotjar.com/blog/ — screenshots/blog-lista-9.png — a featured card with a dark-red panel, 3 pink tiles and a "Latest posts" grid of photo covers, with a cookie panel over the sidebar. Photo covers and a heavy layout.
- 10 — Zapier blog — https://zapier.com/blog/ — screenshots/blog-lista-10.png — a featured post + "best apps" text rows + a newsletter, with logo-tile covers. A marketing-hub feel with weak covers.
- 3 — Help Scout blog — https://www.helpscout.com/blog/ — screenshots/blog-lista-3.png — replaced: score 7.4 (judge, round 1). Featured big card plus 2 stacked, topic pills at the top, colour-only hovers.
- 1 — Ahrefs blog — https://ahrefs.com/blog/ — screenshots/blog-lista-1.png — replaced: score 7.9 (judge, round 1). Blue hero with SEO proof stats, author + date list rows, orange hovers, no covers in the list.
