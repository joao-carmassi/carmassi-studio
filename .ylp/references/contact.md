# Contact / closing CTA references

Checked live in Chrome, ~1568 px viewport, 2026-12-21. Forms were never filled or submitted. Screenshots are JPEG data saved with a .png extension.
Liquid glass count: only 2 real liquid glass examples found (Halo CTA panel, Liquid Glass UI input). No agency or contact page with a refracting-glass form exists in what I could reach; the rest are non-glass and `why` says how glass goes on them.

## Top 5

#### Candidate 1 - Halo (21st.dev "Liquid" template) closing CTA panel
- Screenshot: screenshots/contact-1.png
- Live: https://liquid-liquid-glass-landing-page-with-real-refract-v1.21st.app/#:~:text=Make%20room%20to%20think - selector: last `section` before `footer` (no id), the large rounded panel inside it
- Layout: full-bleed section, contained panel about 970 px wide (1440), centered, radius about 36 px, about 716 px tall (about 0.8 viewport); one column; footer line directly under; 375 px not measured (panel presumably full width with the same stack).
- Motion: load none seen · scroll panel is static, the backdrop (ghost words "think/focus/light/flow/ideas", mesh blobs, rounded shape) passes behind it and the floating nav pill refracts content above · hover primary CTA is a solid dark pill with a subtle press/hover state (no big change seen) · cursor/ambient ghost words and blobs drift continuously, theme-colour dock at the bottom swaps palette.
- Liquid glass: real (panel and nav show refraction and tint from the backdrop; SVG-filter based, Chromium)
- Why: shows how one big glass panel over a lively backdrop can hold the closing headline and a CTA. For us: swap the CTA for the form's first fields or the WhatsApp GlassButton, lime/deep-green blobs and one ghost word ("conta") behind; keep the panel plain-text, glass only on controls.
- Build from: reverse-engineer (reanimate) for layout/backdrop drift; glass from Liquid Glass UI (GlassCard for the panel, GlassButton, GlassActionButton for submit).

#### Candidate 2 - UpSites (upsites.digital) multi-step brief modal
- Screenshot: screenshots/contact-2.png
- Live: https://upsites.digital/ - open any "Peca um Orcamento" button (e.g. the sticky one in the section "VAMOS PLANEJAR O NOVO SITE DA SUA EMPRESA?", y about 5600 px). Selector: `.upms-modal__conteudo form.wpcf7-form.upms-form`
- Layout: modal about 755 px wide x 515 px tall at 1440, centered over a dimmed page; split 2 columns: left dark navy pitch panel (headline "Vamos colocar seu projeto em orbita." + 3 check bullets: 1 minute, data safe, fast reply), right white form panel with a 4-step progress rail (1 Contato, 2, 3, 4); radius about 20 px; 375 px not measured (a 2-column modal normally stacks).
- Motion: load n/a (opens on click; fade/scale in, page behind blurred) · scroll page behind locked · hover/focus "Continuar" is a green pill (hover state not captured), fields highlight on focus · step transitions between the 4 steps (steps: nome, WhatsApp with DDI select, email; then company/site; then project type as 7 radio options; then deadline as 4 radio options) - I could not advance without typing, so the transition style is unconfirmed · cursor/ambient none (an astronaut mascot floats on the page behind).
- Liquid glass: none (solid white card on a navy overlay). Glass would go on: the step pills, the Continuar/Enviar button (GlassActionButton), the option radios as GlassTabs-like chips, WhatsApp button; the modal panel stays plain, the dim backdrop gets the lime blobs.
- Why: closest to the brief in content: name, WhatsApp, email, project type, deadline in short steps, with promise bullets ("1 minuto", "resposta rapida") next to it. Directly gives our "o que acontece depois" trust area and the select -> chip options for "site novo / SEO / app / outro" and "prazo".
- Build from: reverse-engineer (reanimate) for the modal and step transitions; fields/steps with shadcn Dialog + form, glass controls from Liquid Glass UI (GlassDialog, GlassInput, GlassTabs, GlassActionButton).

#### Candidate 3 - Metalab "Say hey." contact page
- Screenshot: screenshots/contact-6.png
- Live: https://www.metalab.com/contact - selector `form.ContactForm_form__fA7tu`
- Layout: full-bleed, one viewport (about 1 viewport tall, 901 px page), 2 columns at 1440: left giant serif headline "Say hey." (about 80 px) + 3 short paragraphs + direct email + "Looking for a job?" link; right form grid 2 x 2 (name, email, how did you hear of us, company stage select) + full-width message + newsletter checkbox + Submit pill; hairline underlined fields (no boxes); socials list in the bottom-left; 375 px not measured (a 2-column grid stacks).
- Motion: load none seen · scroll none (single viewport) · hover Submit gets a thin coloured rim glow around the pill (seen on pointer-over); fields: custom white dot cursor replaces the pointer · cursor/ambient custom dot cursor, live local-time clock and theme toggle in the header.
- Liquid glass: none (black ground, hairlines). Glass would go on: the Submit pill (GlassActionButton), the select (GlassSelect) and the WhatsApp button; the hairline fields stay as they are, and a lime blob plus ghost word behind the headline gives the glass something to bend.
- Why: best split layout of the pool: warm human pitch left ("we read every message"), light underline form right; maps 1:1 to name, email, problem select, message. The tone suits "describe your problem".
- Build from: reverse-engineer (reanimate) for the cursor dot and Submit rim; layout from shadcn Form/Input/Select; glass from Liquid Glass UI.

#### Candidate 4 - Framer "Your next idea starts here" prompt CTA
- Screenshot: screenshots/contact-9.png
- Live: https://www.framer.com/#:~:text=Your%20next%20idea%20starts%20here (page bottom, just above the footer) - selector: the textarea card under the h2 (inside `#main`)
- Layout: contained, centered column about 480 px wide (1440), headline about 44 px, a textarea card about 120 px tall with a model label and send arrow, 4 suggestion chips under it, a "Start without AI" text link; about 0.8 viewport; black ground with a lot of air; 375 px not measured (single column, will fit).
- Motion: load none · scroll none beyond normal reveal · hover chips change fill slightly; clicking a chip rewrites the textarea placeholder (it also cycles by itself: "Redesign my existing website into", "Build a launch landing page for my product...") - hover on the textarea shows no strong change · cursor/ambient rotating placeholder as ambient motion.
- Liquid glass: none (flat dark card). Glass would go on: the send arrow (GlassButton), the chips (GlassButtonGroup, 8 px gaps) and the card as one GlassCard over a lime-glow backdrop; the textarea text stays plain.
- Why: turns "describe your problem" into an inviting single box with example chips instead of a long form. For us: chips = "site novo / SEO / app / outro" that pre-fill the select and message, then the form expands to name, email, prazo.
- Build from: reverse-engineer (reanimate) for the placeholder cycling and chip behavior; layout from shadcn Textarea + Badge/Button.

#### Candidate 5 - Liquid Glass UI docs, Input component (glass form fields)
- Screenshot: screenshots/contact-8.png
- Live: https://liquidglass.onemorethink.dev/docs/input - selector: the preview under "Preview" (`glass-input-basic.tsx` demo); related pages: /docs/select, /docs/action-button, /docs/slide-to-confirm
- Layout: docs page, preview card about 608 px wide, field pill about 260 px wide with envelope icon and a blue "Subscribe" pill beside it; hairline grid backdrop; 3-column docs shell (sidebar, content, TOC) at 1440.
- Motion: load none · scroll none · hover/focus per docs: typing makes a clear button pinch off the end of the field as a droplet, clearing melts it back; an invalid value shakes the field and its message rises under it; button swells on press · cursor/ambient WebGL stops when idle.
- Liquid glass: real (same engine we will build with; over this flat dark backdrop the glass reads subtle, so it needs a richer backdrop)
- Why: proof of what GlassInput, GlassSelect and GlassActionButton do as form controls: the only form-field glass seen. For us: the contact form's fields and submit are these components over a lime blob/photo backdrop on the CTA band.
- Build from: library code: Liquid Glass UI (https://liquidglass.onemorethink.dev/docs/input.md, GlassInput, GlassSelect, GlassActionButton, GlassDateReel for prazo); installed by the base agent.

## Pool

6. Vercel "Talk to our Sales team" - https://vercel.com/contact/sales - screenshots/contact-3.png - Split layout with proof stats on the left and a boxed dark form on the right; same pattern as Metalab (split), proof stats are strong but the form is plain shadcn-style.
7. Linear "Contact sales" - https://linear.app/contact/sales - screenshots/contact-4.png - Split layout, check-list pitch left, form right; same pattern as Vercel/Metalab and less distinctive.
8. BASIC/DEPT contact - https://www.basicagency.com/contact - screenshots/contact-5.png - Editorial photo plus giant "B/D Contact" type, emails only, no form: nothing to take for the form.
9. Studio Freight inquire - https://studiofreight.com/contact - screenshots/contact-7.png - Underline-only fields on black with a contact FAQ accordion; interesting for the FAQ/"what happens next" idea but monospace, very raw and not brand-fit.
10. Resend closing CTA - https://resend.com/#:~:text=Email%20reimagined - screenshots/contact-10.png - Big serif headline, one button and a giant ghost wordmark below; good big-type band but no form and the same idea as candidate 1 (centered headline plus single CTA).

Not usable / skipped: Morphin (no contact section; only a PRO "Animated React Footer with GSAP Scroll Reveal and Marquee", a footer, not opened); Skiper UI (only AI input components, no contact/CTA sections); Moneta (Framer liquid glass template) ends with a "Thank you." band, no form; Stripe contact/sales was behind an antivirus interstitial on this machine (not bypassed); Locomotive, Resn, Lusion, Dogstudio contact pages did not render usable content in this browser.
