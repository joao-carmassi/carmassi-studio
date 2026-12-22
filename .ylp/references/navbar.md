# Navbar references (section id: navbar) — round 2

Checked 2026-12-22 with headless Playwright 1.66 / Chromium (1440x900 context, plus a separate 375x812 context for mobile reads). Hover states were read by hovering every link and button and diffing computed styles. Dropdown screenshots were taken with the trigger hovered. Videos (`.webm`) record the hover tour. No liquid glass candidates.

## Top 5

### Candidate 1 — Liveblocks (dark bar, dropdown panel that morphs between triggers)
- Screenshot: screenshots/navbar-7.png (Product panel open, re-captured in replacement round 1) + navbar-7.webm (Product → Solutions)
- Live: https://liveblocks.io — selector `header` (fixed). The trigger is the visible `header button:has-text("Product")`.
- Layout: full-bleed transparent bar over a black hero, content max 1200 px, 80 px high. Logo left; 6 items; "Sign in" text + white solid "Get started" right. The dropdown is a dark rounded panel (#111, 1 px border) with a small caret pointing up at the active trigger. Product = 2 columns (3 icon rows "Products" + 3 text rows "Platform"); Solutions = a wider 3-column panel (Industries × 2 + Users) split by a vertical rule. 375 px: 64 px bar + "Open menu".
- Motion: load none · scroll: the header is `position: fixed`, transparent, no blur · hover/click: the panel opens on click or hover. Moving to another trigger morphs one shared panel to the new size (measured 1440x374 → 1440x436 container, inner panel ~640 → ~960 px wide, `transition: all`), and the caret slides to the new trigger. The other top-level items dim to grey while a panel is open · cursor/ambient none.
- Why: a different motion idea from the static mega panels, one panel that resizes and slides between triggers. It reads well in our dark graphite theme with a lime caret. Serviços (3 icon rows) and a "Para quem" panel (pousadas, restaurants, professionals, agencies, startups) map onto its Product and Solutions panels.
- Build from: reverse-engineer (reanimate) the shared-panel morph + caret slide. shadcn NavigationMenu already has the shared `NavigationMenuViewport` that resizes between items; copy Liveblocks' timing, caret and dimming onto it.

### Candidate 2 — Clerk (floating rounded bar + icon-tile dropdown)
- Screenshot: screenshots/navbar-3.png (Products dropdown open, re-captured in replacement round 1) + navbar-3.webm
- Live: https://clerk.com — selector `header` (sticky). The trigger is `header button:has-text("Products")`.
- Layout: a thin dark announcement strip (40 px) sits above a floating contained bar: ~1228 px wide, 12 px radius, light fill, hairline border, no blur. Logo + vertical divider on the left, 6 items (5 with chevrons), and plain "Sign in" / "Sign up" on the right. The Products dropdown is a compact white card (~390 px) under its trigger: a small caps label, 7 rows (rounded-square icon tile + title + one-line "For …" description, "New" badges on 2 rows), a divider, and one more row. 375 px: 42 px bar + "Open navigation" button.
- Motion: load none · scroll: the header is `position: sticky` and the bar settles 8 px from the top while content passes under it · hover: the dropdown opens on hover (a click toggles it closed again) and the chevron flips up. Links change colour; "Sign in" gets a background + border on hover · cursor/ambient none.
- Why: a pattern the set did not have, a contained floating bar with a small per-trigger dropdown instead of a mega panel. Our 3 services fit as 3 icon rows with "Para quem…" one-liners ("Para pousadas que ninguém acha no Google"). The quiet light bar suits both themes; the lime goes on the CTA.
- Build from: reverse-engineer (reanimate) the hover-open timing and the bar sticking. Base: shadcn NavigationMenu (https://ui.shadcn.com/docs/components/navigation-menu) with one small content card per trigger; icons from lucide.

### Candidate 3 — Humaan (floating pill, sliding indicator)
- Screenshot: screenshots/navbar-9.png + navbar-9.webm (hover across items, then scroll)
- Live: https://www.humaan.com — selector `header` (centre pill = the nav list)
- Layout: logo wordmark top-left, centred white pill (~440 px) with 6 text items, animated smiley mascot top-right. Cream background (#F3F2EA-like) with dark green text, very close to our off-white + graphite. 375 px: header stays 165 px tall, no hamburger was found (the pill items stay visible).
- Motion: load the mascot is animated · scroll: the logo and mascot scroll away while the pill stays fixed at the top centre over the content, with a light translucent fill · hover: the active page is a dark filled pill that sits behind the current item. Hovered items get a light grey pill (colour transition 0.3 s), and the Expertise dropdown items animate background/colour/padding over 0.15 s · cursor/ambient none.
- Why: an agency-grade, calm nav whose colours already match "Lima sobre grafite" (cream + dark green + lime mascot). The pill holds Serviços / Cases / Sobre / Blog, and the corners hold logo, PT/EN/ES switch, theme toggle and CTA.
- Build from: reverse-engineer (reanimate) the pill + sliding active indicator (Motion `layoutId` pattern). Animate UI Tabs (https://animate-ui.com/docs/components/tabs) has the same moving highlight; Services dropdown via shadcn NavigationMenu.

### Candidate 4 — Halo Lab (agency dark nav, Services + Industries)
- Screenshot: screenshots/navbar-10.png (Services panel open) + navbar-10.webm (Services, Industries, CTA hover, scroll)
- Live: https://www.halo-lab.com — selector `.header` (Services panel `#w-dropdown-list-0`)
- Layout: full-bleed dark bar over the hero, content ~1300 px. Logo left; 4 uppercase items (3 with chevrons) centred; outlined pill CTA "Contact us" with a white round icon right. The Services panel is a white card ~1210 px: a left half with 4 core services (icon + title + one-liner) and a wide image promo tile ("Product Discovery, 1–2 weeks", arrow); a right half with 2 link lists (Design / Development). The Industries dropdown follows the same pattern. 375 px: hamburger menu, 8 links in the drawer.
- Motion: load none · scroll: the header hides on scroll down (`is-header-hide` class, moved -403 px) and comes back on scroll up · hover: the trigger turns white and its chevron rotates; the panel fades in; the CTA hover is in the video (not measured in detail) · cursor/ambient none. The site runs GSAP + ScrollTrigger + Lenis (Webflow).
- Why: a studio that sells design + development + marketing like Carmassi. Its "Industries" menu maps directly to our segments (pousadas, restaurants, professionals, agencies, startups), and its timed promo tile ("1–2 weeks") suits a "Conte seu problema" offer.
- Build from: reverse-engineer (reanimate) the panel, the hide-on-scroll header and the CTA hover. Layout in shadcn NavigationMenu.

### Candidate 5 — Morphin "Stacked Drawer Navigation Menu" (premium, mobile / menu)
- Screenshot: screenshots/navbar-12.png (drawer open) + navbar-12.webm
- Live: https://morphin.dev/components/stacked-drawer-navigation-menu-in-react-tailwind-and-gsap — demo frame https://cdn.morphin.dev/camellia/screens/15cb5d26-27b8-4ebc-a72b-14d027f0714a/index.html — selector `button[aria-label="Open menu"]`
- Layout: minimal bar (logo left, dark "Menu" pill right). Clicking it opens a right-side drawer (~480 px of 1440, full height) that dims the page. The drawer holds big links (What's new, Components >, Templates >, Docs >, Pricing), a featured card at the bottom (image + title + text + link) and small footer links. Items with ">" push a stacked sub-panel with a "Back to Menu" control.
- Motion: load none · scroll none · click: the drawer slides in from the right over the page, and sub-menus stack in as a layered panel (GSAP per the library). No hover change was measured on the big links in headless · cursor/ambient none.
- Why: the best answer for our mobile menu, and for a desktop variant if we want a minimal bar. "Serviços >" opens a stacked panel with the 3 services, the featured card shows a case, and the WhatsApp shortcut fits the drawer footer.
- Build from: premium section Morphin (the page says "Free to copy"; use its code) — https://morphin.dev/components/stacked-drawer-navigation-menu-in-react-tailwind-and-gsap. Restyle to brand tokens.

## Pool
- 2 — Vercel — https://vercel.com — screenshots/navbar-2.png — clean mega menu, but plain text columns with no icons or cards; Stripe and Supabase cover the pattern better.
- 4 — Raycast — https://www.raycast.com — screenshots/navbar-4.png — floating contained dark bar with a blurred fill; close to the glassy look the person rejected, and no dropdowns.
- 6 — Attio — https://attio.com — screenshots/navbar-6.png — strong 4-column dropdown, but the same pattern as Supabase/Stripe (variety).
- 8 — Mercury — https://mercury.com — screenshots/navbar-8.png — elegant dark bar with a pill hover; the mobile drawer is full screen. Kept as the dark-theme backup.
- 11 — Skiper UI skiper96 "Expandable tabs navigation" — https://skiper-ui.com/v1/skiper96 — screenshots/navbar-11.png — Pro component; the demo only showed a small tab strip (better as a detail inside a nav).
- 13 — Locomotive — https://www.locomotive.ca/en — screenshots/navbar-13.png — tiny 4-link nav with an underline hover (round-1 pool site); too sparse for 3 services + switches.
- 5 — Supabase — https://supabase.com — screenshots/navbar-5.png + navbar-5.webm — replaced: variety (the same mega-dropdown pattern as Halo Lab, which scored higher); Clerk's floating bar took the slot.
- 1 — Stripe — https://stripe.com/en-us — screenshots/navbar-1.png + navbar-1.webm — replaced: scored 7.75 (4 text-link columns are far more than 3 services; the third mega dropdown).
