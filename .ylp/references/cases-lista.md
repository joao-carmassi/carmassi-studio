# References: cases-lista (cases index page)

Round 2 (no liquid glass). Checked live with headless Playwright (Chromium, 1440 x 900 and 375 x 812), 2026-12-22. All are real "work / customers" index pages. Pool screenshots are the first 1300 px of each page (H1 + filter + first cards).

What the section must hold: H1, filter by service / segment, a grid of 8 case cards (cover screenshot, client, segment, one-line result).

## Top 5

### Candidate 2 - Linear "Customers"
- Screenshot: screenshots/cases-lista-2.png
- Live: https://linear.app/customers - selector `main` (filter tabs `.Jbvjba_tabs`, card grid below, table `#customers-table` further down)
- Layout: contained, max 1344 px, dark theme; H1 "Customers" top-left, a row of 8 text tabs right under it (Featured, SaaS, AI, Fintech, Consumer, Hardware, Health, Enterprise - each is its own URL, e.g. /customers/saas); 3-column grid of story cards: cover (client logo over a photo/colour), one-line headline result ("The coding agent behind 75% of Ramp's merged PRs"), small "Read story / Watch video" link; then a 4-col customers table with logo + segment tags. 4.5 viewports. At 375: tabs scroll sideways, cards 1 column, 8.3 viewports.
- Motion: load none · scroll none · hover tab text brightens (colour + border); card cover brightness 0.95 -> 1 and the title / "Read story" text goes from grey to white; table rows brighten logo (filter) · cursor/ambient a few covers are muted looping videos.
- Why: exactly our anatomy (segment filter tabs + cover + client + one-line result), quiet enough that real client screenshots carry the page; dark grey cards suit graphite + lime, and filter tabs as URLs are good for SEO (/cases/restaurantes).
- Build from: shadcn/ui Tabs (as links) + Card grid; hover timing via reanimate (brightness + text colour transitions).

### Candidate 6 - Lazarev.agency "Cases"
- Screenshot: screenshots/cases-lista-6.png
- Live: https://www.lazarev.agency/cases#case-suite - selector `main#main` (filters `form.c-tabs`, dropdowns `.c-fs-dropdown__head`)
- Layout: contained, max 1344 px, light; breadcrumb (Home / Cases), small eyebrow H1, a big centred statement lead (~36 px), then a centred filter bar of 4 dropdown pills (Industry, Services, Result, Stage) with checkbox lists inside + a list/grid view toggle; cases below as wide rows (tags "SaaS | AI | 2025" + headline + large cover image right), pagination (16 pages). 6.3 viewports. At 375: filter pills scroll sideways, rows stack.
- Motion: load cookie / button CSS transitions · scroll none notable · hover filter pills invert (bg + colour + border, slight transform), cover images change opacity / border on hover (0.4s cubic-bezier(0.25,1,0.5,1)) · cursor/ambient 12 muted covers are looping videos.
- Why: the only one with a "Result" filter and a breadcrumb; the filter set maps 1:1 to ours (Segment = Industry, Service = Services) and the list/grid toggle lets the 8 cases read as a grid or as problem-led rows.
- Build from: shadcn/ui Breadcrumb + DropdownMenu with checkboxes (or Popover + Checkbox) + ToggleGroup for list/grid; card hover via reanimate. Skip pagination (8 cases).

### Candidate 3 - Clay "Work"
- Screenshot: screenshots/cases-lista-3.png (+ cases-lista-3.webm)
- Live: https://clay.global/work - selector `ul[class*=WorkList_List]` (filter list top-right `li` "All Work 40", "Websites 22"...)
- Layout: contained, max ~1404 px with small gutters; H1 left (2 lines, ~44 px) and a small vertical filter list with counts at the top-right (All Work 40 / Digital Products 16 / Websites 22 / Branding 12, each its own URL); then a 2-column grid of big covers (~690 px wide, 4:3) with client name + one-line description under each and service tags. Very long page (30 viewports, 40 items). At 375: 1 column.
- Motion: load nav underline animation · scroll covers move at a slightly different speed (parallax-like, 231 elements changed while scrolling) · hover cover scales to 1.029, a muted video fades in over the still (opacity 0 -> 1), a canvas noise layer fades to 0.5, service tags fade in (opacity 0 -> 1); pointer turns into a custom cursor (`cursor: none` on the image) · cursor/ambient custom cursor over covers; 32 videos, 41 canvases.
- Why: strongest craft for "cover screenshot is the hero of each card"; the filter list with counts is compact and honest (Sites 6 / SEO 3 / Apps 2), and the tags-appear-on-hover keeps 8 cards clean.
- Build from: reverse-engineer (reanimate) the hover (scale + video/second-screenshot fade + tags fade + cursor label) and the scroll offset; grid from shadcn/ui. Use a second screenshot (mobile view) instead of video.

### Candidate 4 - Locomotive "Work"
- Screenshot: screenshots/cases-lista-4.png (+ cases-lista-4.webm)
- Live: https://locomotive.ca/en/work#work-filters-content - selector `#work-filters-content` and rows `[id^=work-list-item-]`
- Layout: contained, max 1360 px on a 12-col grid, light, Lenis smooth scroll; top: "All projects 47" filter button left + intro paragraph right; below a table-like list: client name | industry | location, one row per case, hairline under the active row. 3.6 viewports. At 375: 4-col grid, name + industry, 8.8 viewports.
- Motion: load none · scroll Lenis smooth scroll · hover the row gets a black underline, a small cover thumbnail (~210 x 130) appears floating next to the name, and the location text shuffles into "(+)" (`data-hover-shuffle`) · click "Open Preview" expands the row into a 2-col preview (image + text) · cursor/ambient none.
- Why: a different pattern from the grids: a fast, text-first index (Client | Segment | Result) that expands in place; our 8 cases fit on one screen, light on bandwidth, and very readable in the pt/en/es versions.
- Build from: reverse-engineer (reanimate) the hover thumbnail, text shuffle and row expand (shadcn/ui Collapsible / Accordion for the expand); filter from shadcn/ui DropdownMenu.

### Candidate 8 - Digital Silk "Case Studies" (same industry)
- Screenshot: screenshots/cases-lista-8.png
- Live: https://www.digitalsilk.com/case-studies/#case-studies-list-service-1 - selector `main#main-content` (filters `#case-studies-list-service-1`, `#case-studies-list-case_studies_category-2`, `#case-studies-list-industry-3`, search `#case-studies-list-search-input-5`; grid `[class*=case-studies-list__g]`)
- Layout: contained, max ~1380 px on a dark navy-to-purple gradient; breadcrumb (Home / Case Studies), centred kicker "CASE STUDIES" + result-led H1 ("We Focus On Driving Measurable Results"), one CTA; then a filter bar of 3 labelled dropdown buttons (Services / Categories / Industries, each showing "All ...") + a search button; below a dense 4-column grid of case cards (cover photo with client logo, title = result line); pagination row (6 items). 5.7 viewports. At 375: filters stack, grid 2 cols, 13.5 viewports.
- Motion: load a looping blurred gradient blob (`gradientMove`, infinite) and a `glow` on highlighted words · scroll none · hover filter buttons change bg + border + colour and nudge (transform); a card gets a 1.5 px cyan inset ring (box-shadow 0.3s ease-out) and its cover zooms out from scale 1.12 to 1 · cursor/ambient the gradient blob loop.
- Why: same industry with every piece we need above the fold: breadcrumb, result-led H1, 3 filters (we use Service + Segment) and a 4-up grid that shows all 8 cases in 2 rows; the card hover (zoom-out + ring) works in lime.
- Build from: shadcn/ui Breadcrumb + Select / DropdownMenu filters + Card grid; reverse-engineer (reanimate) the card ring + zoom-out timing. Drop the gradient blob and the purple.

## Pool

- 12 - Instrument "Work" - https://www.instrument.com/work#content - screenshots/cases-lista-12.png - replaced: variety - same big-cover 2-up grid with filter chips as Clay, which scored higher (judge 8.75).
- 1 - Vercel "Customer stories" - https://vercel.com/customers - screenshots/cases-lista-1.png - big photo carousel of founders on top, no filter in the first view; photo-led, we have no client portraits.
- 5 - Refokus "Work" - https://www.refokus.com/work - screenshots/cases-lista-5.png - huge serif H1 on black with checkbox filters; filter is tiny and the grid starts below 1 viewport; close to Clay but weaker.
- 7 - thoughtbot "Case studies" - https://thoughtbot.com/case-studies - screenshots/cases-lista-7.png - same industry, dark brown hero + featured case photo; no filter, template-like.
- 9 - Supabase "Customer stories" - https://supabase.com/customers - screenshots/cases-lista-9.png - 2 dropdown filters + text-only cards (logo + one-line result); no covers.
- 10 - Halo Lab "Projects" - https://www.halo-lab.com/projects - screenshots/cases-lista-10.png - centred H1 + search + tabs (All, Web App, Mobile App, Websites, Branding) + covers; navy gradient, generic.
- 11 - Fantasy "Work" - https://fantasy.co/work - screenshots/cases-lista-11.png - full-screen 3D device render hero and one case per screen; too heavy for 8 small-business cases.
- 13 - Morphin "Elastic Grid Scroll" (premium) - https://morphin.dev/components/elastic-grid-scroll - screenshots/cases-lista-13.png - image wall with elastic scroll lag; no text slot for client/result. Skiper UI checked too: skiper80 "Projects Showcase" (tiny thumbnails) and skiper90 "Gradient hover cards" are not a filterable case grid.
