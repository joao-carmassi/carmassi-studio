# Footer references

Pool: 9 candidates (8 inspected live, footer is a small section). Real liquid glass: 3 of the top 5 (Halo, Moneta, Liquid Glass UI). Motion inventory is partial for Halo, Moneta and Resend (static scroll check only, hover not exercised). Screenshots are JPEG data saved with a .png extension. Viewport was ~1568-1912 px wide.

## Top 5

#### Candidate 1 - Halo (21st.dev "Liquid" template)
- Screenshot: .ylp/screenshots/footer-1.png
- Live: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/#:~:text=Make%20room%20to%20think. - selector: the closing panel above the last `footer` (`#root footer`, a 1180 px flex row: logo, Privacy/Terms/Changelog/Contact, (c) line)
- Layout: closing CTA = one large glass panel (about 1180 px contained, radius ~28 px) with logo, "Make room to think.", subline, solid dark pill CTA; footer is a single 24 px row under it (logo left, 4 links centre, copyright right). Mobile: row wraps (flex-wrap). Panel plus row about 1.1 viewports. Ghost words (calm, think, light, flow) and mesh blobs show through the panel.
- Motion: load n/a (page bottom) - scroll: ghost words and blobs keep drifting; the glass panel bends them at its rim as they pass - hover: not exercised (template notes swell on glass controls) - cursor/ambient: floating glass nav on top and glass theme dock at the bottom edge, drifting blobs.
- Liquid glass: real (SVG displacement at panel rim, nav and dock). Chromium only, frosted fallback elsewhere.
- Why: shows the dark-friendly idea of ending on one glass CTA panel over a ghost-type backdrop; footer text stays plain below. Palette would swap to graphite plus lime blobs. Too thin for our columns (Servicos x3, Cases, Sobre, Blog, Contato), so pair with a column block.
- Build from: reverse-engineer (reanimate) layout and backdrop; glass from Liquid Glass UI (GlassCard/GlassButton).

#### Candidate 2 - Moneta Liquid Glass (Framer template)
- Screenshot: .ylp/screenshots/footer-2.png
- Live: https://moneta-liquid-glass.framer.website/#:~:text=Thank%20you - selector: last section with the giant "Thank you." (Framer node, no stable id)
- Layout: full-bleed, giant condensed ultra-bold wordmark about 1400 px wide, black on off-white, nothing else on screen but the fixed theme toggle (bottom-left), "about / projects" nav (top-right) and a "Made in Framer" badge. About 1.5 viewports; the page ends in a blank band. No columns, no legal (it is a closing statement, not a full footer).
- Motion: load n/a - scroll: type scrolls through the top and bottom full-width glass edge bands and is bent, smeared and split into blue/orange fringes - hover: not exercised - cursor/ambient: grain overlay, theme toggle (dark/light).
- Liquid glass: real (full-width lens strips at viewport edges, chromatic fringe).
- Why: giant wordmark plus an edge lens is the strongest "glass bends type" footer idea. Use it as the bottom block under the columns: "CARMASSI" giant in Bricolage with lime fringe. Readability is not an issue because the wordmark is decorative.
- Build from: reverse-engineer (reanimate) scroll and type; glass edge band from Liquid Glass UI (check a wide thin shape works) over a real text backdrop.

#### Candidate 3 - Liquid Glass UI docs
- Screenshot: .ylp/screenshots/footer-3.png
- Live: https://liquidglass.onemorethink.dev/ - selector `footer` (scroll to bottom)
- Layout: contained inside a hairline grid with crop-mark corner handles; 4 columns at 1440 (brand + one-line promise + version badge | Docs | Components (22 links) | Resources); bottom bar with licence line left, glass language pill (English / Turkce) and tech tags right. Height about 1 viewport. Graphite, no accent.
- Motion: load none - scroll none - hover: not exercised (links lift to white) - cursor/ambient: language switch is WebGL glass that lights its rim on press.
- Liquid glass: real (only the language switch pill and the top nav; the rest is flat on near-black).
- Why: matches the brief's footer exactly: logo + promise, column groups, language switch as the one glass control, legal bar. Same engine we build with. Backdrop is flat so the glass reads grey; give ours a lime glow behind the language pill.
- Build from: shadcn layout (grid and links); language switch = GlassTabs from Liquid Glass UI; hairlines and crop marks via reanimate.

#### Candidate 4 - Locomotive
- Screenshot: .ylp/screenshots/footer-4.png
- Live: https://locomotive.ca/en - selector `.c-footer` (last section, scroll to bottom)
- Layout: full-bleed white, about 1 viewport tall (748 px of 901). Top row: wordmark, small centre nav, "Let's talk". Four columns (Menu, Social, External, plus newsletter/blog) with hairline-underlined headings, then the address/phone/email set in giant serif with glyph icons inline, (c) year bottom-right. 375 px: menu items hide below tablet (`u-none@to-small`), only the big contact block stays.
- Motion: load none - scroll none seen (plain relative footer) - hover: link underline appears (verified on Agency and on the email); the email link gets underlined - cursor/ambient: none seen.
- Liquid glass: none. Glass would go on the "Let's talk" CTA, a floating WhatsApp pill and the language switch; the page behind would need a soft lime blob so the glass has something to bend.
- Why: best content structure for our brief: email, phone (WhatsApp), address as giant type, language switch, socials, newsletter, store-like external links. Light theme friendly.
- Build from: static layout, shadcn grid + Animate UI text link underline.

#### Candidate 5 - Resend
- Screenshot: .ylp/screenshots/footer-5.png
- Live: https://resend.com/ - selector: block starting with "2261 Market Street" (the footer wrapper has no id; `footer` on the page is a different element)
- Layout: full-bleed black. Giant ghost "Resend" wordmark (SVG, about 45 px tall letters cropped by a fade) with a soft horizontal glow line under it, then a contained block about 1000 px wide: address + social icon buttons + "All systems operational" pill on the left, 5 columns (Features, Resources, Company, Help, Community). About 1.2 viewports. Mobile: columns stack (not exercised).
- Motion: load none - scroll: not exercised (wordmark may fade in) - hover: not exercised - cursor/ambient: status dot pulse.
- Liquid glass: none. Glass would go on the status pill and the social icon buttons; the ghost wordmark and the glow line are good backdrop for the lens.
- Why: shows how a giant ghost wordmark and 5+ columns coexist in a dark theme; direct fit for 6 columns of Carmassi. Pair with the Moneta edge idea.
- Build from: static, shadcn/ui layout; wordmark as inline SVG so the glass can see it; fade with CSS mask.

## Pool

6. Morphin "Animated React Footer with GSAP Scroll Reveal and Marquee" - https://morphin.dev/components/animated-react-footer-with-gsap-scroll-reveal-and-marquee - .ylp/screenshots/footer-6.png - PRO (code locked). Reveal-on-scroll footer (sticky under the page), two link columns, CTA headline + pill button, marquee "SAY HELLO [photo] SAY HELLO". Not in the top 5 only because it is a different site count (Morphin) with no glass and locked code; best option if we want the reveal + marquee motion. Build via reanimate of its demo.
7. Linear - https://linear.app - .ylp/screenshots/footer-7.png - closing CTA ("Get started" / "Talk to sales" pill pair) over a dark band, then 5 hairline-separated columns and a legal row. Clean but no distinctive idea beyond the CTA strip; good fallback for structure.
8. Studio Freight - https://studiofreight.com - .ylp/screenshots/footer-8.png - no real footer: fixed one-line bar (IG/LI, name, (c)). Too thin.
9. Dogstudio - https://dogstudio.co - .ylp/screenshots/footer-9.png - offices row (Chicago, Amsterdam, Paris), slogan stack, email, privacy link and language select over a wolf illustration; cookie banner overlaps. Atmospheric but busy, text too small.
10. liquidGL demo (NaughtyDuk) - https://liquidgl.naughtyduk.com - no screenshot (scroll to bottom did not land; footer is only a copyright line and disclaimer). Weak.
Skiper UI: opened https://skiper-ui.com/components, no footer item found in the index (links are numbered, no names).
