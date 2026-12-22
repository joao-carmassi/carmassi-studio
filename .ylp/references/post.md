# References: post (blog post template)

Round 2, no liquid glass. Checked live in headless Playwright (1440 x 900 and 375 x 812), 2026-12-22. Per page: TOC detection (container with 4+ anchor links), sticky check up the ancestor chain, TOC active state compared at 30% / 60% of the page, thin fixed bar check (reading progress), hover on a TOC link, a body link and the first related card, FAQ click (page height before/after), computed typography of H1/H2/body and JSON-LD types. Morphin (no article/blog component found) and Skiper UI (`skiper89` scroll progress 001, free; `skiper94`/`skiper95` premium) checked; `skiper89` is in the pool and named as the progress piece below.

## Top 5

### Candidate 1 - Ramotion blog, "Website Redesign Process" (breadcrumb, author + reviewer, key takeaways, TOC card, FAQ, related)
- Screenshot: screenshots/post-5.png
- Live: https://www.ramotion.com/blog/website-redesign/#section-introduction - selector `article` (TOC `ol` inside the right sticky card)
- Layout: contained 1280 px (x 80); breadcrumb "Home / Blog / Website Redesign Process"; H1 48/57.6 Graphik 600; byline row: "Written by" avatar + name, "Reviewed by" 2 avatars + names; meta line "Web Design · Last updated Sep 24, 2026 · 13 min read". Below, 2 columns: body 868 px (18/27 px, #262626) starting with a grey "Key Takeaways" box, and a right "Table of Contents" card (241 px, 9 numbered items, "Show all" expander) that is `position: sticky; top: 80px`. Figures with captions inside the body; "FAQ" H2 near the end then "Related posts". JSON-LD: BreadcrumbList, BlogPosting, Person, FAQPage + Question. ~33 viewports. 375: one column, TOC moves below the body area (still sticky, 239 px), body 311 px.
- Motion: load none · scroll sticky TOC card; no active-item highlight detected; no progress bar · hover TOC links: underline; FAQ question: no hover change; click FAQ question: answer opens (page grows 432 px) · cursor/ambient none.
- Why: same industry (design + dev agency) and the closest match to the brief item by item: breadcrumb, H1, summary box, author + date + read time, sticky TOC, FAQ with FAQPage schema and related posts. The SEO plumbing (JSON-LD) is what our "quanto custa um site" posts need.
- Build from: static: shadcn/ui layout + `Breadcrumb`, `Card`, `Accordion` (FAQ), Tailwind Typography `prose` for the body; JSON-LD from the Astro layout. Motion added: active TOC item via IntersectionObserver + Skiper UI `skiper89` scroll progress (https://skiper-ui.com/v1/skiper89).

### Candidate 2 - Halo Lab blog, financial website designs (gradient header, sticky TOC card with progress line, "Have a question?" card, AI sum-up rail, FAQ, related)
- Screenshot: screenshots/post-6.png
- Live: https://www.halo-lab.com/blog/the-best-financial-website-designs-to-inspire-you#article - selector `#article`
- Layout: full-bleed header with a blue gradient band: breadcrumb "Blog / Industries", H1 71/78 Suisse 600 (-0.01em), updated date left + "14 MIN READ" right on a hairline; then 3 columns: left rail (348 px at x 70) with a "Table of contents" card (`position: sticky; top: 39.6px`, numbered items, a thin coloured progress line under the label) and a "Have a question? Ask our experts" CTA card below it; body 697 px (17.8/28.5 px Suisse, 70% ink) with captioned screenshots on tinted panels; right rail "SUM UP" with round ChatGPT / Perplexity buttons. FAQ H2 (8 items) then "You may also like" cards. JSON-LD: BreadcrumbList, BlogPosting, ImageObject. 375: one column, H1 33 px, body 337 px, rails hidden.
- Motion: load none · scroll sticky TOC card; its progress line fills as you read (blue segment under the label); active item darker · hover TOC links: colour; related cards: transform (lift); FAQ items not clickable in headless · cursor/ambient none (GSAP + Webflow loaded, 6 running animations elsewhere).
- Why: same industry, and the only one with an in-article CTA next to the TOC ("Have a question?" = our WhatsApp/contact), which serves the conversion; the TOC-card progress line is a quiet reading indicator that fits the brand lime.
- Build from: reverse-engineer (reanimate) from the live URL for the TOC progress line and related-card hover; layout shadcn/ui (`Breadcrumb`, `Card`, `Accordion`) + Tailwind Typography.

### Candidate 3 - Tailwind CSS blog, "Tailwind CSS v4.0" (date + H1, author rail, cover art, linked summary list) - replacement round 1, from pool 7
- Screenshot: screenshots/post-7.png
- Live: https://tailwindcss.com/blog/tailwindcss-v4#new-high-performance-engine - selector `article` (summary list = the `ul` of 16 anchor links after the cover)
- Layout: contained; small mono date line ("JANUARY 22, 2025") above the H1 (60/60 Inter 400, -0.025em) at x 440; author rail on the far left (avatar, name, @handle) at the H1's height; cover art 768 x 403 (dark rounded card with line-art 3D logo and a "4.0" counter); then the intro and a bulleted summary where every item is a bold link to its H2 section, which works as an inline table of contents (not sticky); body column 768 px; H2 18 px 600 with ids on every heading; generous line height (28 px). No breadcrumb, FAQ or related block. 375: author rail moves under the H1, column 343 px, H1 40 px.
- Motion: load none · scroll none (no sticky TOC, no progress bar) · hover summary and body links: no computed change in the census (underline colour shift only on some) · cursor/ambient none.
- Why: an engineering blog with a different structure from Halo Lab and Ramotion: the "summary" list that links into the article is the plain-language TOC our long posts need (also good for featured snippets), and the author rail + drawn cover card match the brief's author and drawn cover.
- Build from: static: shadcn/ui layout + Tailwind Typography `prose`; summary list generated from the post headings (Astro `getHeadings()`); cover as an SVG/line drawing in a `Card`. Motion added: Skiper UI `skiper89` scroll progress (https://skiper-ui.com/v1/skiper89).

### Candidate 4 - Maggie Appleton, "A Brief History & Ethos of the Digital Garden" (wide margins, far-left sticky TOC, drawn cover and drawings) - replacement round 1, new search
- Screenshot: screenshots/post-14.png
- Live: https://maggieappleton.com/garden-history#:~:text=A%20Brief%20History%20of%20Digital%20Gardens - selector `article` (TOC = the `ul` in the far-left margin)
- Layout: wide-margin editorial layout: warm off-white header with type labels ("ESSAYS · EVERGREEN"), H1 56/61.6 Canela Deck serif 600, a serif subtitle, topic tags left and "Planted / Last tended" dates right on a hairline; a large hand-drawn cover illustration (750 x 774) centred; body in a serif at 22/44 px (Canela Text, #353534), 792 px measure at x 324, with big white margins; the table of contents sits in the far-left margin (158 px at x 19, 14 links, tiny text) and is `position: sticky; top: 33px`; inline hand-drawn illustrations break the text; section dividers are a short coloured rule. JSON-LD Article + Person. No FAQ or related block found. 375: TOC moves above the body (not sticky), body 20/32 px at 344 px.
- Motion: load none · scroll the margin TOC highlights the current section (active state changes between 30% and 60% of the page) · hover TOC links: opacity · cursor/ambient none.
- Why: the layout that differs most from Halo Lab and Ramotion: wide margins, a TOC that stays out of the reading column, and a drawn cover plus drawn inline figures, which is the brief's "drawn cover image" done at a high level; large serif body = great article typography.
- Build from: static: shadcn/ui layout (3-zone grid: margin TOC / body / empty margin) + Tailwind Typography; sticky margin TOC with IntersectionObserver for the active item; drawn SVG cover per post. Motion added: Animate UI fade-in for the inline drawings.

### Candidate 5 - Linear Now, "Best practices for large workspaces" (centred H1, line-drawn cover diagram, dark reading column) - replacement round 1, from pool 8
- Screenshot: screenshots/post-8.png
- Live: https://linear.app/now/best-practices-large-workspaces-teams#:~:text=Create%20teams%20around%20meaningful%20boundaries - selector `article`
- Layout: contained on near-black: small "Now / From the team" crumb above a centred H1 (48/48 Inter 590, -0.022em, 2 lines, 900 px box); a wide cover (976 x 480 at x 232): a white line-drawn tree/network diagram on black with small labels, framed by thin corner marks; author + date line centred under it ("Tyler Black · November 10, 2026"); body column 624 px (17/27.2 px Inter, #D0D6E0) centred at x 408, H3-level subheads in white; further line-drawn figures (976 px) through the post. No TOC, FAQ or related block. 375: H1 32 px, cover full width, body 15/24 at 327 px.
- Motion: load none · scroll none (no sticky elements, no progress) · hover body links: no change detected · cursor/ambient none.
- Why: the best drawn cover in the pool: a thin-line diagram that explains the topic, exactly how our covers can be drawn in lime on graphite; the dark centred reading column is a ready dark-theme reference. TOC, FAQ and related come from candidates 1-2.
- Build from: static: shadcn/ui layout + Tailwind Typography (`prose-invert`), SVG line-drawn cover with corner marks. Motion added: Motion `pathLength` draw-on for the cover lines (https://animate-ui.com).

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 4 | Semrush blog, "What is SEO?" | https://www.semrush.com/blog/what-is-seo/ | screenshots/post-4.png | Breadcrumb + author + left TOC + share; screenshot covered by a promo modal and cookie banner in headless; layout close to Ahrefs |
| 9 | Webflow blog, vibecode vs CMS | https://webflow.com/blog/when-to-vibecode-vs-keep-your-cms | screenshots/post-9.png | Breadcrumb + H1 + illustrated cover + left rail TOC/share/newsletter; marketing-heavy rail, close to Halo Lab |
| 10 | Supabase blog, MCP authorization | https://supabase.com/blog/supabase-mcp-now-supports-managed-authorization-in-chatgpt | screenshots/post-10.png | Clean breadcrumb + cover + right TOC; short post, generic docs look |
| 11 | Backlinko, SEO checklist | https://backlinko.com/seo-checklist | screenshots/post-11.png | "On this page" TOC + share counter; cookie dialog and promo overlay cover the screenshot; dense, ad-like chrome |
| 12 | Skiper UI skiper89 "Scroll progress 001" (free) | https://skiper-ui.com/v1/skiper89 | screenshots/post-12.png | A reading-progress component, not a template; named as the progress piece in candidates 1 and 4 |
| 2 | Josh W. Comeau, Interactive Guide to Flexbox | https://www.joshwcomeau.com/css/interactive-guide-to-flexbox/#introduction-to-flexbox | screenshots/post-2.png | replaced: variety, same body + sticky right TOC layout as Ramotion |
| 3 | Ahrefs, How to Get on the First Page of Google | https://ahrefs.com/blog/how-to-get-on-the-first-page-of-google/ | screenshots/post-3.png | replaced: variety, same sticky side contents + body pattern as Halo Lab; has a reading-progress bar worth borrowing |
| 1 | Vercel blog, How we make Vercel Flags fast | https://vercel.com/blog/how-we-make-vercel-flags-fast#from-your-dashboard-to-your-application | screenshots/post-1.png | replaced: 7.8, no TOC, FAQ or related; Linear Now has the stronger drawn cover |
| 13 | Ink & Switch, Local-first software | https://www.inkandswitch.com/local-first/ | screenshots/post-13.png | Found in round 1 replacement search. True side-notes layout (611 px column, 168 px margin notes at 13/20 px, figure captions in the margin, inline contents box); academic, plain craft |
