# References: blog (index + "ultimos posts" x3 on home; post template notes in Pool)

Checked live in Chrome (~1568 px viewport), 2026-12-21. Screenshots are JPEG data saved with .png extension. Pool of 9 (target 10; Apple Newsroom and Stripe blog did not render). **Only 0 real liquid glass examples found for a blog.** No blog with refracting glass exists in the galleries or the web search (Framer "Refract" template journal page has frosted nav only; Morphin and Skiper UI have no blog-index component, checked card/filter pages). All 5 are non-glass: `why` says where glass goes. Glass fits the chips (GlassTabs), TOC, mid-article CTA; cards and body stay plain.

## Top 5

### Candidate 1 - Resend blog (featured pair + filter chips)
- Screenshot: screenshots/blog-1.png
- Live: https://resend.com/blog#:~:text=Featured - selector `main` chip row (buttons Featured/All/Company/Guides/Engineering/Product/Community/Team); cards `a[href^="/blog/"]`
- Layout: contained ~1010 px (275-1285 at 1568), H1 "Blog" left + Search (Ctrl K) and Subscribe pill right; chip row; 2 featured cards (col-span 2 layout, cover aspect 811/457, radius lg/xl, 1px slate border, title + author avatar + date below); below, 3-col grid (11 cards found). 1 col on mobile (grid classes md:). Height ~1.5 viewports before the grid.
- Motion: load none noticed · scroll sticky header (z-40, backdrop-filter on header only, 2 elements in page) · hover cards: no visible change; chips: subtle bg lift on hover; active chip = white filled pill · cursor/ambient none (covers are static 3D renders).
- Liquid glass: none. Why glass would go on: the chip row becomes `GlassTabs` (active chip = glass pill), Search/Subscribe `GlassButton`; the dark covers with 3D art give the glass something to bend if chips overlap cover edge. Covers stay plain.
- Why: closest to the brief (featured post + category chips + cards); chips Featured/All + categories map to Sites/SEO/Landing pages; 2 featured also gives a "latest 3" variant on home.
- Build from: shadcn/Animate UI static layout (grid + Card), chips = Liquid Glass `GlassTabs`; no reanimate needed.

### Candidate 2 - Framer blog (featured + stacked list, reading time)
- Screenshot: screenshots/blog-3.png
- Live: https://www.framer.com/blog/#:~:text=News%2C%20stories%2C%20and%20resources - selector: Framer-generated `framer-*` nodes (no ids, no stable selector); chip row = links `./tutorials` etc
- Layout: contained ~985 px (286-1270); H1 left with chip row right-aligned at its baseline (All/Product/Company/Engineering/Resources/Inspiration/Tutorials/Press); below 2 columns: big featured card left (~575 px, cover top, category + date, title, excerpt) and right a stack of compact list cards (category · date, title, avatar · author · "6 min"). Chips are real routes (/blog/tutorials), not JS filters. 2 cols at 1440; collapses to 1 on mobile (Framer breakpoint).
- Motion: load none · scroll none noticed · hover list card: whole card dims (opacity drop on text), featured cover is a looping video/animation (ambient) · cursor none.
- Liquid glass: none. Why glass would go on: chips `GlassTabs`; reading-time pill on featured cover as `GlassBadge` over the cover.
- Why: only candidate with reading time in the card meta and a featured+list composition that fits "featured post + 3 recent" in the home; compact list cards double as "related posts".
- Build from: shadcn/Animate UI layout; hover opacity via Tailwind `group-hover`; Astro content collection for category routes (matches route-based chips).

### Candidate 3 - Linear "Now" (hairline card grid, Product/Press filters)
- Screenshot: screenshots/blog-5.png
- Live: https://linear.app/now#:~:text=Product%20launches - selector `a[href^="/now/"]` cards (26 found); chips are links `/now/product-launches`, `/now/team`, `/now/community`
- Layout: contained ~1050 px (253-1303); H1 "Now" + chips left (All/Changelog/Product launches/From the team/From the community/Press) + search field and RSS button right; 3-col grid with vertical hairline dividers between columns (no card borders on text), each card: 4:3-ish illustration frame (1px border), title, 2-line excerpt, author · date. 1 col on mobile. Page uses 5 backdrop-filter elements (header).
- Motion: load none · scroll none · hover card: small arrow appears after the date (`->`), cover unchanged; chip: text brightens · cursor/ambient none.
- Liquid glass: none. Why glass would go on: search and RSS controls as `GlassButton`/`GlassSearch`; chips `GlassTabs`. Hairline grid on a near-black field is the same language as brand.md grid lines.
- Why: cleanest editorial grid with minimal chrome; fits the quiet-premium direction; hairline dividers work in both themes.
- Build from: shadcn layout (grid, `divide-x`), `GlassTabs`; hover arrow = CSS only.

### Candidate 4 - Notion blog "Tools & Craft" (light theme, sidebar categories)
- Screenshot: screenshots/blog-7.png
- Live: https://www.notion.com/blog#:~:text=Tools - redirected to /pt/blog; selector: category list in left sidebar, cards in 2-col grid
- Layout: contained ~1300 px; left sidebar (~190 px) with title "Tools & Craft", intro line and vertical category list (Mais recente / Sede do Notion / Para equipes / Inspiracao / Podcast / Tecnologia / First Block); right 2-col card grid, 16:9 colourful covers, tag, title, excerpt, author avatar + role. Mobile: sidebar becomes a top selector, 1 col.
- Motion: load none · scroll none · hover cards: no visible change · cursor/ambient none.
- Liquid glass: none. Why glass would go on: light-theme proof; sidebar list can become a `GlassTabs` vertical on desktop or a glass pill row; the big covers are where a glass reading-time `GlassBadge` sits.
- Why: the only light-theme reference, and a different filter pattern (sidebar, 6 categories) to compare with chips; covers carry personality.
- Build from: shadcn layout; static. Sidebar = `GlassTabs`/menu.

### Candidate 5 - Refract (Framer template) "Journal" (editorial list with reading time)
- Screenshot: screenshots/blog-9.png
- Live: https://many-triceratops-833657.framer.app/journal#:~:text=Notes%20on%20working%20alone - selector: Framer nodes; entries list under "EARLIER ENTRIES"
- Layout: contained ~930 px (312-1244); giant H1 "Journal." left + intro right, hairline; featured row (image 558 px left, "LATEST / NOTES / date", title, excerpt, "READ THE ENTRY - 3 MIN READ") then a table-like list: date column, title + excerpt, category + reading time right-aligned, hairline rows; "NEWEST FIRST" label. 1 col on mobile.
- Motion: load none · scroll sticky bar header (backdrop-filter on 2 elements) · hover not tested on rows (no pointer change seen) · cursor none.
- Liquid glass: none (frosted nav only). Template is named "Refract" but the journal page has no refraction. Why glass would go on: sticky nav and a theme toggle as glass; chips could be added above the list.
- Why: editorial list variant, shows reading time right-aligned, good for "last 3 posts" compact home strip; serious tone suits "problem solver" positioning.
- Build from: shadcn static layout; list rows = plain `Link` rows with `border-b`.

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 2 | Vercel blog | https://vercel.com/blog | screenshots/blog-2.png | Chips + 3-col boxed cards but no covers and no reading time; Resend does the same better. Its POST page is a post-template reference (below) |
| 4 | Webflow blog | https://webflow.com/blog | screenshots/blog-4.png | Strong featured + "Featured articles" sidebar and blue tag chips, but heavy marketing hero eats the first viewport; chips are tiny tags |
| 6 | Cal.com blog | https://cal.com/blog | screenshots/blog-6.png | Category chips + search + cover tiles, nav pill is frosted (not refractive); tiles are product screenshots, less editorial; scaled screenshot |
| 8 | thoughtbot blog | https://thoughtbot.com/blog | screenshots/blog-8.png | Agency blog with topic chips ("More topics") but text-only list, no covers; useful tone for a dev studio only |
| - | Morphin / Skiper UI | https://morphin.dev/ui/filter/card, https://skiper-ui.com/components | none | Checked: no blog-index / post-card component in either library (Morphin has card/grid filters, nothing blog-specific found) |
| - | Apple Newsroom, Stripe blog | https://www.apple.com/newsroom/, https://stripe.com/blog | none | Did not render in the shared browser (blank), not counted |

### Post-template references (live-checked)
- Vercel post: https://vercel.com/blog/the-state-of-production-ai-in-2026 - breadcrumb "Blog", title, authors; right meta rail with date, "3 min read" and Copy menu; single ~590 px reading column; subtitle and bullet summary at top. Good place for a glass TOC in that right rail (sticky).
- Resend post: https://resend.com/blog/resend-and-post-quantum-cryptography-for-email - "All posts" back link + "Send to agent" button, centered date, big serif title, subtitle, author, narrow ~500 px column, h2 sections ("What's protected today", ...), no TOC (so none to copy). Glass back/CTA buttons would fit.
- Refract Journal entry: https://many-triceratops-833657.framer.app/journal (open an entry) - not inspected beyond the index; listed as the lighter-theme post lead.
