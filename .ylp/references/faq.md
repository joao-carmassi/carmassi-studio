# FAQ references (home + service pages, 6-8 questions, GlassAccordion keepMounted)

Checked live in Chrome 2026-12-21 at ~1912 px viewport. Only 2 real liquid glass examples found (Halo, Liquid Glass UI docs): no third real-glass FAQ surfaced in the sources searched. Morphin and Skiper UI have no FAQ/accordion section. Scores are left to the judge. Scores: none.

## Top 5

#### Candidate 1 - Halo (21st.dev "Liquid" template, live preview)
- Screenshot: screenshots/faq-1.png
- Live: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/#faq (id `faq` exists; the hash did not auto-scroll on load, scroll to it or use `document.getElementById('faq').scrollIntoView()`) - selector `section#faq`
- Layout: contained, centred. Eyebrow "FAQ" + 2-line heading, then a stack of 4 glass pills, max-w 800 px, gap 12 px; section ~896 px tall (about 1 viewport). Single column at all widths (stacks the same on mobile). Backdrop = mesh-gradient blobs + giant ghost words (calm, focus, think, light, flow) that show through the glass pills.
- Motion: load none seen (fade-in not checked) · scroll ghost words/blobs drift behind the pills · hover glass rows are `transition: all`, rim/tint shifts (swell per template; not visually isolated) · click: button toggles `aria-expanded`, the row grows in height from 72 px and the "+" icon turns · cursor/ambient: drifting blobs; 36 SVG filters on the page
- Liquid glass: real (SVG displacement refraction; the ghost letters bend at each pill rim). Chromium-only, frosted fallback elsewhere.
- Why: closest to our direction (glass controls over a ghost-word backdrop). 4 questions only; ours needs 6-8 so the stack gets taller but the pattern holds. Swap pastel for graphite + lime blobs; ghost word "dúvidas"/"respostas".
- Build from: GlassAccordion (keepMounted) from Liquid Glass UI for the pills; reverse-engineer (reanimate) the backdrop (blobs + ghost words) and spacing from the live URL.

#### Candidate 6 - Liquid Glass UI docs, Accordion (v3.4)
- Screenshot: screenshots/faq-6.png (closed), screenshots/faq-6b.png (one pill opened)
- Live: https://liquidglass.onemorethink.dev/docs/accordion - selector: the "Preview" panel on the page (no id); no text-fragment needed, page opens on the demo
- Layout: contained demo panel inside the docs grid, pills left-aligned in a column over a hairline grid on near-black; opened item becomes a wide rounded card (about 3 lines of text) while neighbours make room; up/down round buttons step between cards. Docs page max about 1100 px content.
- Motion: load none · scroll none · hover pills lift/brighten (hover on pill checked, subtle) · click: the pill grows in width AND height into a card, others shift; "x" button closes; "more than one open" variant and a tiles variant exist · cursor/ambient: none
- Liquid glass: real (it is the library we build with; WebGL2).
- Why: it IS the component the site will use, so shows exactly how GlassAccordion behaves. Backdrop here is flat black, so it reads weak: pair with the Halo-style backdrop. Pill-that-becomes-card is a nicer answer reveal than a plain row.
- Build from: GlassAccordion from Liquid Glass UI (https://liquidglass.onemorethink.dev/docs/accordion.md), `keepMounted`.

#### Candidate 3 - Vercel pricing FAQ
- Screenshot: screenshots/faq-3.png
- Live: https://vercel.com/pricing#pricing-faq-heading - selector `#pricing-faq-heading` (closest `section`)
- Layout: full-width section inside a container, 12-col grid: heading "Frequently asked questions" left (about cols 1-5, large type, static not sticky), list right (about cols 6-12). Rows numbered 01-14, thin dividers, chevron right; 1 column below the md breakpoint. About 1.3 viewports with 14 items.
- Motion: load none · scroll none · hover pointer cursor, row text/chevron change (not deeply checked) · click: native `<details>/<summary>` open, answer pushes the list down, chevron flips · cursor/ambient: none
- Liquid glass: none. Glass would go on: the accordion rows as GlassAccordion pills (the numbers `01` kept as small mono labels), a GlassButton "Falar no WhatsApp" under the heading, over a graphite/lime-blob backdrop.
- Why: cleanest two-column pattern (heading + CTA space left, accordion right), numbered rows give editorial rhythm; matches "heading/CTA left + accordion right".
- Build from: shadcn/ui Accordion layout (static) styled as reference, swapped to GlassAccordion keepMounted; two-col grid from live CSS.

#### Candidate 7 - Webflow pricing FAQ (categorized)
- Screenshot: screenshots/faq-7.png
- Live: https://webflow.com/pricing#:~:text=Frequently%20asked%20questions - selector `section` containing the h2 "Frequently asked questions" (no id)
- Layout: contained, 2 columns: big heading above; per group a category label on the left ("Workspace and Site plans", "Webflow hosting", "Site vs. Workspace plans", plus an SEO group) and the group's accordion on the right. About 2190 px tall (about 3 viewports). Hairline dividers, blue "+"/"-" icons.
- Motion: load none · scroll none · hover `color 0.3s cubic-bezier(.455,.03,.515,.955)` on the question text · click: native `<details>/<summary>` (15 on the page), first item opened shows a multi-paragraph answer, icon + to - · cursor/ambient: none
- Liquid glass: none. Glass would go on: the accordion rows (GlassAccordion) and category labels as GlassTabs filtering the list; backdrop needs blobs behind, since the page is flat black.
- Why: the "categorized" option for us: groups like Preço / Prazo / SEO e resultados / Manutenção. Only worth it if we go beyond 8 questions; with 6-8 the grouping adds weight.
- Build from: shadcn/ui Tabs or GlassTabs + GlassAccordion; layout from live CSS.

#### Candidate 5 - Squarespace (pt-BR) pricing FAQ
- Screenshot: screenshots/faq-5.png
- Live: https://pt.squarespace.com/precos#faq - selector `#faq`
- Layout: full-bleed black band; heading "Perguntas frequentes" left (about 25% width), accordion right (about 55% width, starts at the page's middle); 12 questions, thin top/bottom rules per row, "+" icon right. Questions wrap to 2 lines, long.
- Motion: load none · scroll none · hover pointer, no visible change in the screenshot · click: `<button>` toggles `aria-expanded` true, answer expands (`transition: all`), "+" icon changes · cursor/ambient: none
- Liquid glass: none. Glass: same as candidate 3.
- Why: the same questions we must answer (free plan vs paid, trial, domain, cancel), from a website-builder in Portuguese; copy pattern reference ("Quanto custa", "Tem plano gratuito?"). Layout nearly identical to Vercel, kept because it is the closest industry content.
- Build from: shadcn/ui Accordion layout; GlassAccordion keepMounted.

## Pool

2. Framer pricing FAQ: https://www.framer.com/pricing#faq - screenshots/faq-2.png - plain open list (no accordion), centred narrow column; nothing new.
4. Refract (Framer template): https://refract.framer.website/ - screenshots/faq-4.png - tiny 3-question accordion in a grey card, no craft detail.
8. Wix pricing: https://www.wix.com/upgrade/website - screenshots/faq-8.png - FAQ in a lilac panel, heading left with a "Contact support" link; native chevrons, dated. Useful content (free vs paid), weak craft.
9. Resend pricing: https://resend.com/pricing - screenshots/faq-9.png - dark rounded row-cards with a small chevron, narrow centred; clean but same idea as Halo without glass and without the two-column split.
10. Supabase pricing: https://supabase.com/pricing#faq - screenshots/faq-10.png - centred heading + plain rows with thin dividers; generic.
Tried with no usable FAQ: Moneta Liquid Glass (no FAQ), Linear pricing (no FAQ heading), Cal.com pricing (no FAQ found), Clerk pricing (missed), Liquid Glass UI home (no FAQ), Morphin and Skiper UI (no FAQ/accordion section).
