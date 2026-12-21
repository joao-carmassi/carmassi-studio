# Navbar references (section id: navbar)

Checked live in Chrome 2026-12-21 (viewport ~1912 px, DPR-scaled screenshots). 375 px was not emulated (window must not be resized): mobile facts come from the CSS classes read via JS or from the demo's own mobile variant. Real liquid glass found: 4 of 5 top candidates (Framer Navbar Liquid Glass, Refractive Glass Nav, Halo, Liquid Glass UI docs). Candidate 1 and 2 previews are Framer marketplace components (reference only; 2 is paid).

Fixed glass cost note (from liquid-glass.md): sticky/fixed glass is the expensive place. How the references handle scroll: Halo = `position: fixed` pill, 35 SVG filters on the page, no canvas; Liquid Glass UI docs = `sticky` header with ONE WebGL canvas, glass pill is nearly flat over a black backdrop; Framer NLG = fixed bar with `backdrop-filter: blur(20px)` plus 2 SVG filters, no canvas (cheapest of the real ones); Moneta = full-viewport fixed lens layers (948 px high) distorting content at the edges (heaviest). For us: one fixed pill, `live` only if content behind really moves, test phone fps.

## Top 5

### Candidate 1 - Framer "Navbar Liquid Glass" (demo "Lumen Shelf")
- Screenshot: screenshots/navbar-1.png (dropdown open)
- Live: https://www.framer.com/marketplace/components/navbar-liquid-glass/ (free component; demo app https://giving-pluto-663390.framer.app/) - selector: first fixed DIV, 870x47 with `backdrop-filter: blur(20px)` (no stable id; preview is an iframe on the marketplace page)
- Layout: floating centred pill, ~870 px wide at 1440+, logo left, 4 items (2 with chevron), solid blue primary button "Buy" in the pill's right end. Dropdown = large panel under the pill: title + blurb + CTA on the left, 3 image cards on the right (maps to Servicos with 3 services). Component has switches for Layout (pill / bar / islands), Glass (clear / regular / frosted), Theme (light / dark), Dropdown (photos / custom).
- Motion: load none seen; scroll the bar stays fixed, backdrop passes under it; hover active item gets a lighter pill; click (not hover) opens the panel, chevron flips; cursor/ambient none.
- Liquid glass: real (SVG filter refraction, selectable clear/regular/frosted; blur 20 px under it). Light and dark themes both built in.
- Why: closest to the brief: pill + dropdown with 3 big service cards + CTA + both themes in one component. Missing: language switch and theme toggle in the bar (add as two small glass buttons), mobile menu not inspected.
- Build from: reverse-engineer (reanimate) layout/dropdown timing from the demo URL; glass from Liquid Glass UI (GlassTabs for the items, GlassMenu / GlassPopover for the panel, GlassButton for WhatsApp).

### Candidate 2 - Framer "Refractive Glass Nav" (demo "Node")
- Screenshot: screenshots/navbar-2.png (desktop pill + mobile pill with drawer open)
- Live: https://www.framer.com/marketplace/components/refractive-glass-nav/ (paid, US$15; reference only) - selector: the two pills in the hero preview (iframe)
- Layout: desktop pill full contained width (~800 px) with logo left, centred links, dark CTA right; mobile variant = shorter pill with logo + hamburger, tapping opens a drawer of stacked links under the pill.
- Motion: load none seen; scroll n/a in preview (listing says fluid spring physics); hover active link gets a lighter pill; tap on hamburger drops the glass drawer; cursor/ambient none.
- Liquid glass: real (strong displacement and chromatic dispersion at the rim over the purple silk backdrop; the drawer panel also refracts).
- Why: only candidate showing the glass mobile menu beside the desktop bar. No dropdown, no language/theme controls.
- Build from: reverse-engineer (reanimate) the drawer open/close from the preview; glass from Liquid Glass UI (GlassMenu for the drawer).

### Candidate 3 - Halo (21st.dev "Liquid" landing template)
- Screenshot: screenshots/navbar-3.png (scrolled, pill over page content)
- Live: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/#root - selector: `header.fixed.inset-x-0.top-4` (child pill)
- Layout: `header` fixed, inset-x-0, top 16 px, flex-centred; pill ~700 px, logo left, links (Features, Kit, Pricing, FAQ; hidden below `md`), black pill CTA "Get Halo" right. Below md only logo + CTA remain (links `hidden md:flex`, NO hamburger: not enough for us).
- Motion: load none; scroll pill stays fixed, content passes under it and bends at the rim; hover link gets a light rounded highlight; cursor/ambient: ghost words and blobs drift behind.
- Liquid glass: real (SVG displacement, Chromium only, frosted fallback elsewhere).
- Why: the style we picked (style 1 in references-style.md): same pill proportions, floating gap from the top. No dropdown, language switch or theme toggle (the colour dock at the page bottom is separate).
- Build from: reverse-engineer (reanimate) pill spacing and hover highlight; glass from Liquid Glass UI (GlassTabs).

### Candidate 4 - Liquid Glass UI docs site
- Screenshot: screenshots/navbar-4.png (Docs dropdown open)
- Live: https://liquidglass.onemorethink.dev/ - selector: `header.sticky.top-0.z-40` (child pill with "Docs", "Components", "For AI", "Sponsors")
- Layout: full-width sticky header 65 px, bottom hairline; logo left, centred pill with 4 items (Docs has a chevron), right side: GitHub count + theme toggle button + a `Menu` button (mobile). Docs dropdown = panel with 5 items, each title + one-line description + link.
- Motion: load a marquee strip on top; scroll header stays sticky, page content passes under; hover opens the dropdown on pointer over "Docs" (clicking goes to /docs); cursor/ambient WebGL canvas, idle stops.
- Liquid glass: real (the library's own WebGL2 engine, same we build with), but over the flat black backdrop the pill reads as a grey pill: proves "design the backdrop first".
- Why: only one with logo + dropdown + theme toggle + mobile Menu button already laid out, and it is the actual library. Dropdown items with description fit the "3 services" panel.
- Build from: reverse-engineer (reanimate) layout/dropdown timing; glass from Liquid Glass UI (GlassMenu / GlassDropdownMenu, GlassTabs, theme toggle as GlassButton).

### Candidate 5 - Skiper UI "Apple Navbar V001" (skiper38)
- Screenshot: screenshots/navbar-5.png (Mac mega menu open)
- Live: https://skiper-ui.com/v1/skiper38 - selector: first `nav` in the demo frame; shadcn CLI: `pnpm dlx shadcn add @skiper-ui/skiper38`
- Layout: full-bleed bar, 44 px, items evenly centred (Store, Mac, iPad...), search + bag icons; on hover a full-width white mega panel drops (3 columns: big links, compare, more) and the page below blurs and dims.
- Motion: load none; scroll bar stays at top; hover opens the panel, siblings swap content with a cross-fade, page behind blurs; cursor/ambient none.
- Liquid glass: none (flat white/black). Glass would go on the pill and the panel: replace the full-width bar with a floating glass pill and make the panel a `GlassPopover` of 3 service links; keep the "page behind blurs" idea for the open state.
- Why: best dropdown choreography (hover switch between menus, backdrop dim), useful for the Servicos panel. Premium (Skiper, uses its code via CLI when licensed).
- Build from: premium section Skiper UI https://skiper-ui.com/v1/skiper38 (Pro component, CLI) or reverse-engineer (reanimate) from the demo.

## Pool

| n | Site | URL | Screenshot | Why not top 5 |
| --- | --- | --- | --- | --- |
| 6 | Moneta Liquid Glass (Framer template) | https://moneta-liquid-glass.framer.website | screenshots/navbar-6.png | Nav is two tiny text links top-right; the real glass is full-viewport edge lens layers (fixed 948 px high), heaviest on scroll and no dropdown/CTA/menu. Keep as backdrop/edge-band idea. |
| 7 | 21st.dev Liquid Glass Navbar (deliverwebsite) | https://21st.dev/@deliverwebsite/components/liquid-glass-navbar | screenshots/navbar-7.png | Self-described frosted glass with a lit rim and a lens that glides under the hovered link; mobile opens a full glass menu. Frosted, no dropdown or controls. Its gliding-lens hover is worth borrowing. |
| 8 | liquidGL demo (NaughtyDuk) | https://liquidgl.naughtyduk.com/ | screenshots/navbar-8.png | Top nav is flat; the real glass is a bottom tab bar (icons + labels) inside a stage: mobile bottom-nav idea only. |
| 9 | hyaline (Framer agency template) | https://hyaline.framer.website/ | screenshots/navbar-9.png | Agency with glass-render hero, but nav is plain text links + hamburger, no real DOM glass. |
| 10 | Skiper UI Vercel navigation bar (skiper57) | https://skiper-ui.com/v1/skiper57 | screenshots/navbar-10.png | Dashboard app nav (breadcrumbs, tabs with underline), not a marketing site navbar. |

Searches: Landbook has no navbar/navigation section page (404; its section list starts at hero); Morphin was opened but no navbar entry found in the time available (not checked in depth); Skiper UI "OGNavBars" collection checked (Nike menu, Apple V001/V002, Vercel). Awwwards MCP not used (403).
