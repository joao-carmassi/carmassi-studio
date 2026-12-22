# References: contato (contact section = site footer on every page, and the /contato page)

Round 2, no liquid glass. Inspected in headless Playwright on 2026-12-22, at 1440x900 and 375x812. Footer facts come from the last `footer` element on each page. No form was filled or submitted, and hover was the only interaction. Deep links were not opened in a real browser.

## Top 5

#### Candidate 1 — Cuberto (digital agency, /contacts)
- Screenshot: screenshots/contato-1.png (+ contato-1.webm)
- Live: https://cuberto.com/contacts/#:~:text=Tell%20us%20all%20the%20things — selector `main` (`.View`)
- Layout: full-bleed white page, with the form column about 1214 px wide and the fields themselves narrow and left-aligned. A big centred H1 ("Hey! Tell us all the things"), then "I'm interested in…" with 8 pill chips (Website design, Redesign, UI/UX, Product, Branding, Web development, Mobile, Motion/3D). Then underline-only fields (name, email, project), "Project budget" with 5 pill chips, "Add attachment", a pill "Send request" button and a consent line. The black footer sits under it (473 px tall, 13 links): email and phone in pills on the left, addresses, a 2-column nav on the right, socials and privacy. The section is 2467 px tall (2.7 vh). At 375 it is 1 column, 2375 px tall. Edges: none.
- Motion: load: Lenis smooth scroll on the page · scroll: none in the form · hover: each chip label rolls up (an inner span moves translateY −37 px, so the text swaps with a copy, at 0.5 s cubic-bezier(0.4,0,0,1) with a border-radius tween). The email/phone pills stretch horizontally (scaleX 1.03 and 1.02), the footer nav labels roll the same way, and privacy/terms links fade to 60 % · cursor/ambient: none measured in headless (Cuberto is known for a custom cursor; check in a real browser).
- Why: the chips are the brief's "problem select" done well. "Site novo / SEO / App / Outro" and a "Prazo" chip row replace a dropdown, so it is fast for a pousada owner on a phone. The black footer under it already holds contact, nav and privacy.
- Build from: reverse-engineer (reanimate) for the chip text-roll, the pill stretch and the Lenis feel. Fields are shadcn Input/Textarea, and the chips are shadcn ToggleGroup (single select).

#### Candidate 6 — basement.studio (/contact)
- Screenshot: screenshots/contato-6.png (+ contato-6.webm)
- Live: https://www.basement.studio/contact — selector `main` > `.relative.flex.h-[100svh]` (no id)
- Layout: full-bleed black, exactly one viewport (100svh), inner 1408 px. Two columns: on the left a huge "Contact us" with "hello@basement.studio" set very large at the bottom left. On the right a stack of giant borderless fields (Name, Company, Email, Budget (optional), Message), each one a full-width line with a hairline under it, and "Submit Message ↗" in the same giant size at the bottom. The small footer row (socials, legal) runs along the bottom edge (404 px block). At 375 it is 1 column, 812 px tall. Edges: hairlines between fields.
- Motion: load none measured · scroll: none (the section is one screen) · hover: none detected by the style diff. The cursor block class hints at a custom caret/cursor box in the fields (`h-8 w-full border … transition`), which was not seen in headless · cursor/ambient: a `pulse` keyframe runs (status dot).
- Why: the giant-type form is the boldest way to say "tell me your problem", and it suits Bricolage Grotesque 800 on graphite with a lime caret. The big email link doubles as the "direct email" the brief asks for.
- Build from: reverse-engineer (reanimate) for the field focus/caret states and the submit arrow. Fields are shadcn Input with custom sizing. Check the cursor in a real browser.

#### Candidate 7 — UX studio (UX agency, /contact)
- Screenshot: screenshots/contato-7.png
- Live: https://www.uxstudioteam.com/contact#:~:text=What%20to%20expect — selector `main` (no id), form card + "What to expect" card
- Layout: contained, 1224 px, on a light-grey band. Two columns at 1440: on the left a white form card (name + company, email, message, "where did you hear about us", consent, captcha, submit pill). On the right two stacked cards: "What to expect" (3 icon rows: response time, a 30-min call, partnership) and "We will get back to you", with 2 named people and a green "in 24 hours" badge. Under that a row of "Reach us even faster / Schedule a call" links, then "Let's solve your SaaS setbacks" proof and a testimonial slider. The footer is 762 px with "HQ / Budapest" and "Want to learn more?". The section is 2825 px tall (3.1 vh). At 375 it is 1 column. Edges: rounded cards.
- Motion: load: GSAP + ScrollTrigger · scroll: 5 elements reveal, and 2 sticky elements · hover: buttons and pills fill green (`#118646` to white text on green), and client-name links underline · cursor/ambient: none.
- Why: the "What to expect" card answers the fear a small client has before writing (who replies, when, what happens next), which is the brief's "what happens next" in 3 steps. The WhatsApp button and email slot in as the "reach us faster" row.
- Build from: shadcn/Animate UI (Card, Input, Textarea, Select, Badge). Small motion: Animate UI button fill and fade-in on scroll. The reference only has basic reveals.

#### Candidate 2 — Halo Lab (design & dev agency, home closing CTA + footer)
- Screenshot: screenshots/contato-2.png (+ contato-2.webm)
- Live: https://www.halo-lab.com/#:~:text=Ready%20to%20discuss — selector `.container.mod--new-discuss` (no id)
- Layout: contained, 1299 px, on a light-blue gradient band. An arc of tilted project screenshots fans around a centred H2 ("Ready to discuss your project with us?"), with one line of text and a blue pill "GET IN TOUCH". At 1440 it is 858 px tall (0.95 vh). The 375 layout was not measured (the finder missed it on mobile). Below it is a large footer (932 px, 89 links) with columns for services, industries and company. Edges: the card arc bleeds off both sides.
- Motion: load: GSAP 3.15 + ScrollTrigger + SplitText + Lenis on the page · scroll: 3 elements reveal (the card arc and heading) · hover: the CTA text rolls up (two stacked labels, translateY −29 px, 0.3 s) and the background deepens · cursor/ambient: `button-glow-spin` (a rotating glow on the CTA border), `trial-keycap-float` and a `scroll-wheel` loop.
- Why: same industry. The fan of real case screens around a "tell me about your project" line uses the studio's cases (Forno Boêmio, Refúgio da Pedra…) as proof right above the form and footer. Its mega footer maps onto the brief's service + studio links.
- Build from: reverse-engineer (reanimate) for the card-arc entrance, the glow-spin border and the label roll. The footer layout uses shadcn primitives. The form itself comes from candidate 1 or 7.

#### Candidate 8 — Webstacks (composable web agency, /contact)
- Screenshot: screenshots/contato-8.png
- Live: https://www.webstacks.com/contact#main-content — selector `#main-content` (`.flex-grow`)
- Layout: full-bleed black, inner 1280 px. Two columns at 1440: on the left a small "CONTACT US" eyebrow, the H1 "Connect with us" and one line. On the right a box of 3 intent rows (Sales: "Tell us about your project…", Partnerships, Careers), each with an arrow, separated by hairlines. Below that, "Offices" with 2 office cards (San Diego, London): a photo, an analogue clock face with the local time, the address and the phone. The global site footer follows; it is not a `footer` element (links for Development, Design, SEO, AI, Solutions, Industries…). At 1440 it is 1230 px tall (1.37 vh). At 375 it is 1 column, 1979 px tall. Edges: hairline boxes around the intent rows.
- Motion: load none · scroll: 4 elements reveal on entry · hover: the Sales row's arrow chip inverts (white icon on transparent becomes black on white), and Partnerships and Careers rows get a `#1A1A1A` background fill. Addresses brighten from `#E6E6E6` to white, and phones underline · cursor/ambient: the page has the AI-launcher gleam/breathe loops and a tooltip cursor class, not in this block.
- Why: same industry. The intent rows are a clean answer to "what is your problem" before any form (Novo site / SEO / App / Outro, each opening the form preset), and the office card with a live clock becomes "Brasil, horário de São Paulo, resposta em até 24 h" next to WhatsApp and email. It is dark, so it works as the footer band on every page.
- Build from: shadcn/Animate UI (rows as links/buttons, Card for the office block). Small motion: the row fill and arrow-chip invert from the live transitions. The clock is `Intl.DateTimeFormat` with an SVG face.

## Pool
- 3 — Brainhub "Whenever you're ready: Let's talk about your project" — https://www.brainhub.eu — screenshots/contato-3.png — a one-line dark CTA band with no form. The screenshot was taken under its cookie modal (the page offers no reject button, so the banner was hidden, never accepted).
- 5 — Huemor "Take Your Website From A Burden → Greatest Asset" — https://www.huemor.rocks — no screenshot (the finder timed out twice). Agency closing CTA, not inspected.
- 9 — Netguru "Ready to own the change?" — https://www.netguru.com — screenshots/contato-9.png — a centred heading + one button on a dark gradient: too thin.
- 10 — Morphin "Animated React Footer with GSAP Scroll Reveal and Marquee" — https://morphin.dev/components/animated-react-footer-with-gsap-scroll-reveal-and-marquee — screenshots/contato-10.png — PRO (code locked). The demo starts on "Scroll further" inside an iframe, so the shot shows an empty frame. Best premium option if a reveal-under-page footer with a "SAY HELLO" marquee is wanted (demo iframe: https://cdn.morphin.dev/camellia/screens/2369b33e-9a4e-4459-babc-651a3b8d6462/index.html).
- 11 — Morphin "Animated registration form" — https://morphin.dev/components/animated-registration-form — screenshots/contato-11.png — free, a staggered sign-up card with an illustration header. It is an account form, not a lead form, but its field stagger could animate our form.
- 4 — Instrument "Contact Us" — https://www.instrument.com/contact — screenshots/contato-4.png — replaced: score 7.8 (judge, round 1). Saffron page, giant H1, intent pill tabs, city video and live office clocks.
