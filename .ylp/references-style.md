# Liquid glass style references (Carmassi Studio)

Checked live in Chrome at ~1568 px wide viewport (close to the 1440 target), 2026-12-21. Screenshots are JPEG data saved with a .png extension.

## Style candidates

### Style 1 - Halo (21st.dev "Liquid" landing template, live preview)
- URL: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/ (template page: https://21st.dev/@panto/templates/liquid-liquid-glass-landing-page-with-real-refraction; paid template, reference only)
- Screenshots: screenshots/style-1.png (hero), screenshots/style-1b.png (mid page, features)
- Refraction confirmed: the floating nav pill shows the content behind it flipped and displaced at its rim while scrolling; the draggable lens in the hero bends the headline letters. Page uses 35 SVG filters, no canvas (SVG displacement, Chromium-only; frosted fallback elsewhere).
- Backdrop: drifting mesh-gradient blobs (blue, peach, pink, mint), giant ghost words (calm, flow, think, light) and colour shapes behind. The backdrop stays the same family down the page (blobs shift, ghost words keep passing behind).
- Glass: floating pill nav, "drag me" lens in the hero, badge pill, secondary CTA, theme-colour dock at the bottom, an app-window mock (large glass panel) in the features section. Not glass: headline, body text, primary CTA (solid dark pill), inner cards inside the app window (flat translucent).
- Palette/type/radius/density: pastel gradient, near-black ink; Schibsted Grotesk, very heavy tight headline (about 120 px); radius is full pill for controls, about 28 px for big panels; airy, one idea per viewport, about 6400 px total.
- Motion: ghost words and blobs drift; nav keeps refracting as content passes; lens is draggable; toggles, slider and cards swell on hover (per template description); 6 themes (4 light, 2 dark).
- Build source: reanimate for layout and scroll; glass from Liquid Glass UI (GlassButton, GlassTabs, GlassCard).
- Fit for graphite + lime: 7/10. Structure (floating glass nav, glass CTA, one hero lens, ghost-type backdrop) maps well. Pastel palette does not; swap to graphite with lime blobs. Light + dark themes fit the brief.

### Style 2 - Liquid Glass UI docs site
- URL: https://liquidglass.onemorethink.dev
- Screenshots: screenshots/style-2.png (hero), screenshots/style-2b.png (components section)
- Refraction: the library's own WebGL2 glass (slide-to-explore control, pill nav, marquee strip). Over a flat near-black backdrop it reads as a subtle grey pill, which proves the rule "design the backdrop first". It is a weak whole-page example, but it is the same engine we will build with and is already graphite.
- Backdrop: flat #0A0C0F-like black with thin crop-mark grid lines and corner handles; changes only by section (code blocks, component tiles).
- Glass: top nav pill, hero slide-to-confirm control, theme toggle, component demos. Not glass: headings, copy, grid tiles.
- Palette/type/radius/density: monochrome black and white, no accent; geometric heavy grotesk (about 80 px headline); full-pill controls; sparse, ruled grid.
- Motion: scrolling marquee on top, slider thumb drag, glass rim lights up on press; WebGL stops when idle.
- Build source: reanimate for the ruled grid, crop marks and marquee; glass from Liquid Glass UI.
- Fit: 5/10 as a style (too empty), 8/10 as a palette/grid hint (graphite, hairline grid, crop marks). Use it with a richer backdrop.

### Style 3 - liquidGL demo site (NaughtyDuk)
- URL: https://liquidgl.naughtyduk.com
- Screenshots: screenshots/style-3.png (hero + glass tab bar), screenshots/style-3b.png (glass music card over gradient)
- Refraction: moderate. WebGL/WebGPU glass card and bottom tab bar over a blue gradient; rim bends and brightens the gradient, but the effect is closer to a soft lens than the strong displacement of style 1 and 4 (could not zoom the rim at high enough resolution to see letters bend).
- Backdrop: light grey page with large contained dark rounded "stages" holding a blue/black fluid gradient; the glass lives only inside the stages.
- Glass: music-player card, bottom tab bar (Home / About / Features / Config), top-left logo plate. Not glass: the headline with black highlight bar, Download / View Demos buttons (solid).
- Palette/type/radius/density: light grey, black, one red active accent; tight neo-grotesk (Helvetica-like) headline with a black highlighter box; radius about 24 px on stages and cards; sparse, large stages.
- Motion: sticky glass tab bar over scrolling content, card slightly shifts with the stage; demos page shows hover swell.
- Build source: reanimate for the stage/section rhythm; glass from Liquid Glass UI.
- Fit: 6/10. Contained dark "stages" with glass inside map to a graphite studio with lime gradients; light/dark contrast between page and stage also gives a clean light-theme layout.

### Style 4 - Moneta Liquid Glass (Framer template)
- URL: https://moneta-liquid-glass.framer.website
- Screenshots: screenshots/style-4.png (hero), screenshots/style-4b.png (mid page, scrolling)
- Refraction confirmed and strongest of the set: the page edges (top and bottom bands, nav) act as full-width lens strips. Giant type and photos that scroll into the band are bent, smeared and split into blue/orange chromatic fringes. Not a card, the whole viewport edge is glass.
- Backdrop: pure editorial black on white, condensed ultra-bold type, B&W photo; a grain overlay. Down the page: logo marquee between hairlines, "Thank you" mega type. All contrast comes from type and photo, glass supplies the colour (the fringes).
- Glass: top/bottom edge bands, small nav plate (about / projects), theme toggle (dark/light switch present). Not glass: all content, which stays flat black and white.
- Palette/type/radius/density: black, white, chromatic fringe only; condensed grotesk at giant size; square edges (radius 0) on the band, pill for the toggle; very sparse.
- Motion: content distorts as it scrolls through the edge bands; logo marquee; theme toggle.
- Build source: reanimate for layout and scroll; glass from Liquid Glass UI (a wide glass strip as fixed header/footer or edge band; check that the library supports a wide thin shape).
- Fit: 7/10. Giant type with edge lenses suits a confident studio and graphite + lime (lime as the fringe tint); riskier for readability and for a "problem solver" tone, and the type scale is extreme for a service site.

## Rejected

- Webflow "Liquid Glass" cb7251 (liquid-glass-cb7251.webflow.io): one screen, an empty pale page with a single lilac circle; no usable backdrop.
- Webflow "Liquid Glass" 80d9b5 (liquid-glass-80d9b5.webflow.io, Solar Land): real round lens over a photo, but a single-viewport demo, not a whole page.
- Webflow "Liquid Glass Animation" (liquid-glass-animation.webflow.io): single-screen WebGL grey gradient demo; no sections.
- Webflow bfdes.webflow.io (Yurii Baidan portfolio): one-screen 3D render of glossy tiles in a canvas, not DOM glass; no page below.
- Webflow Everhelp (ever-help.com): tagged but plain dark SaaS page; no refraction seen.
- Webflow Bourn (bourn-ai-staging): not opened (staging, same tag-only pattern).
- apple.com/os/macos: nav pills and cards are flat dark translucent; glass appears only inside product images, not live refracting. Origin of the style, not a reference to build from.
- aave.com/design/building-glass-for-the-web: page crashed with a client-side exception in this browser; article only.
- Dribbble/Codepen/GitHub demos from search: no live whole page (concepts or libraries).

Gap: no real agency or service-business site with refracting glass was found in the sources listed; all accepted are product/template/demo pages. Treat styles 1, 2 and 4 as hybrids.

## Liquid glass direction

For Carmassi Studio (graphite #0A0C09, lime #8CB31D, Bricolage Grotesque + Inter, light + dark).

- Backdrop: design it first. Dark theme: graphite with large soft lime and deep-green blobs and one giant ghost word per section (style 1), hairline grid and crop marks (style 2). Light theme: off-white with the same blobs in pale lime plus graphite type shapes. Photo or case screenshots and big Bricolage type are the things the glass must bend (styles 3 and 4). Use only backdrop elements the library can see: gradients, images, video, text, inline SVG (no shadows, ::before, conic, rotated or filtered layers).
- Where glass is: floating pill nav, primary/secondary CTAs, tabs (services and cases filters), badge, WhatsApp button, small card over a case image, FAQ accordion, one hero lens or one fixed edge strip. Not glass: headlines, body text, service lists, forms' layout boxes, footer. At most 2 to 4 glass surfaces per viewport.
- Palette/type/radius/density: graphite or off-white ground, lime only as the backdrop glow and the one solid accent (text on glass stays graphite or white, checked in both themes); Bricolage Grotesque heavy and tight for headlines, Inter for UI; full pills for controls, about 24 to 28 px on panels; airy, one idea per viewport, generous gaps of 8 px or more between glass buttons.
- Motion: ghost words and blobs drift slowly; content passes under the glass nav on scroll (nav stays `live`); glass swells and stretches on hover/press and merges for grouped buttons (GlassButtonGroup); optional wide edge band that distorts scrolling type. Respect prefers-reduced-motion with the library's CSS fallback.

## Section-level liquid glass leads (for section agents)

1. Halo template - floating glass nav pill over scrolling content: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/
2. Halo template - hero with draggable glass lens over headline: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/
3. Halo template - large glass app-window panel in features (reuse for a case/process showcase): same URL, section "Floating canvas"
4. Halo template - glass pricing toggle and FAQ / closing panel (headings "Clear pricing, naturally.", "Every control, made of light."): same URL
5. Liquid Glass UI docs - slide-to-confirm hero control (WhatsApp/contact CTA idea): https://liquidglass.onemorethink.dev
6. Liquid Glass UI docs - component index and hairline-grid sections (services grid idea): https://liquidglass.onemorethink.dev
7. liquidGL demo - glass card over gradient stage inside a light page (case card): https://liquidgl.naughtyduk.com
8. liquidGL demo - sticky glass tab bar at page bottom (mobile nav idea): https://liquidgl.naughtyduk.com
9. Moneta - full-width edge lens band over giant type (hero or footer band): https://moneta-liquid-glass.framer.website
10. Moneta - logo marquee between hairlines under glass edge (client strip): https://moneta-liquid-glass.framer.website
