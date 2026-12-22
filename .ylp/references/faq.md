# References: faq (12 questions in 5 categories: prices, timelines, SEO, maintenance, how it works)

Round 2, no liquid glass. Inspected in headless Playwright on 2026-12-22, at 1440x900 and 375x812. To test the accordion, the first trigger in each section was clicked and the section height measured before and after. Deep links use text fragments and were not opened in a real browser. None of the 5 shows category tabs. Morphin's numbered groups (candidate 11) and Designjoy's side card are where the 5 categories would go.

## Top 5

#### Candidate 9 — Designjoy (design subscription, home)
- Screenshot: screenshots/faq-9.png
- Live: https://www.designjoy.co/#:~:text=Frequently%20asked%20questions — selector `.hero__flex` (block holding the h1 "Frequently asked questions")
- Layout: contained, 1120 px. Two columns at 1440: on the left a big serif-italic-mix H1 ("*Frequently* asked questions") over 14 question rows with chevrons. On the right a sticky-looking gradient card with an emoji avatar, "Book a 15-min intro call", a white "Book a call" button and an email row. At 1440 it is 854 px tall (0.95 vh). At 375 the card and list stack (2 blocks). Edges: hairline dividers between rows.
- Motion: load none · scroll: 4 elements fade/slide in on entry · hover: the "Book a call" button inverts (black text on white becomes white on black, border flips) · click: a question opens in place (section 854 to 904 px). Webflow interaction, no CSS animation reported, so it is a height tween · cursor/ambient: none.
- Why: the FAQ ends in a conversion, a WhatsApp/"talk to me" card next to the questions, which is exactly the brief's main conversion. The left column can carry the 5 category labels as small headings over the 12 questions.
- Build from: reverse-engineer (reanimate) for the open/close timing and the button inversion. The accordion is shadcn/ui Accordion, the side card is a shadcn Card + Button.

#### Candidate 13 — Framer Marketplace "Categorized FAQ" (component preview)
- Screenshot: screenshots/faq-13.png
- Live: https://precious-platform-255466.framer.app/ — selector `body` (the whole preview is the component). Component page: https://www.framer.com/marketplace/components/categorized-faq/
- Layout: full-bleed black, the component a centred column about 691 px wide, one viewport tall. A row of 4 category tabs (General, Account & Billing, Product & Services, Technical Support), a "Search FAQs..." field under them, then 5 question rows in dark rounded bars, each with a "+". At 375 the marketplace lists a separate mobile version. The tabs were not found by text at 375, so they probably collapse into a dropdown or scroll row; check in a real browser.
- Motion: load none · scroll: none · hover: none on the tabs (colour unchanged on hover) · click: tested. The active tab becomes a white pill with black text, the others grey `#CCC`, and the list swaps to that category's 5 questions (General: "What is this website about?"…; Billing: "How do I create an account?", "Can I request a refund?"…). Clicking a question opens its answer in place. No Web Animations were reported, so it is a Framer layout transition. · cursor/ambient: none.
- Why: the only candidate with real category tabs plus search. That is exactly the brief's 12 questions in 5 categories (Preços, Prazos, SEO, Manutenção, Como funciona) as 5 tabs of 2–3 questions each, and it fits the dark theme as is, with a lime active pill.
- Build from: shadcn/ui Tabs + Accordion + Input (search filters the list on the client). Small motion: Animate UI Tabs for the sliding active pill and the list cross-fade. Do not use Framer code. Search is optional with only 12 questions.

#### Candidate 8 — Huemor (B2B web design agency, home)
- Screenshot: screenshots/faq-8.png
- Live: https://www.huemor.rocks/#Row2ColAccordionImageLeft — selector `#Row2ColAccordionImageLeft`
- Layout: full-bleed light band (1440), inner 1354 px. Two columns at 1440: on the left the H2 "You're probably wondering..." with 2 short paragraphs. On the right 4 accordion rows, each with a "+" icon. At 1440 it is 578 px tall (0.64 vh). At 375 it stacks (1 column). Edges: thin dividers.
- Motion: load: GSAP + ScrollTrigger + SplitText on the page, and the heading area reveals (3 elements change on entry) · scroll: fade-up reveal · hover: question text turns from plum `#311846` to crimson `#B31847`, and the "Expand" icon goes from opacity 0.5 to 1 · click: the first row opens and the section grows from 578 to 957 px, with a 7 s background transform loop and a `glowing-stars` keyframe running in the band · cursor/ambient: a slow ambient "glowing stars" animation in the band.
- Why: same industry (web design agency) and the classic split, with the heading and pitch on the left and the questions on the right. The "You're probably wondering" tone fits a studio that answers price questions honestly. The left column can host the category list.
- Build from: reverse-engineer (reanimate) for the SplitText heading reveal and the open timing. The accordion is shadcn/ui Accordion.

#### Candidate 1 — Webstacks (composable web agency, home)
- Screenshot: screenshots/faq-1.png
- Live: https://www.webstacks.com/#:~:text=Questions%20about%20Webstacks — selector `#main-content` section holding the h2 "Questions about Webstacks"
- Layout: contained, 1280 px on a black page, with the questions in a narrow centred column (about 720 px). A tiny mono eyebrow "FREQUENTLY ASKED QUESTIONS", a centred H2, then 6 rows with "+" at the right and hairline dividers. At 1440 it is 582 px tall (0.65 vh). At 375 it is 1 column, 816 px tall. Edges: hairlines only.
- Motion: load none · scroll: 1 element reveals · hover: each question goes from grey `#878787` to white (colour + border) · click: the row opens (582 to 788 px), with colour, translate and opacity transitions on the answer · cursor/ambient: the page has an AI-launcher gleam and a "breathe" loop elsewhere, not in this section.
- Why: same industry, and its questions are the brief's own ("How long does a redesign take?", "What does a retainer include?"). It is the dark-theme version: grey-to-white on graphite, with lime on the open "+".
- Build from: shadcn/ui Accordion (it already animates height). Small motion: grey-to-white hover and an answer fade/translate taken from the live transitions.

#### Candidate 11 — Morphin "Smooth Expand Accordion" (premium library)
- Screenshot: screenshots/faq-11.png (the demo iframe rendered alone)
- Live: https://morphin.dev/components/smooth-expand-accordion — demo iframe https://cdn.morphin.dev/camellia/screens/92692cc7-f5dd-4e26-aba2-44d158e6eaf6/index.html — selector `body` of the iframe
- Layout: contained, about 672 px wide column, light. A small heading "What we do" with one line under it, then numbered rows: "01 Design" is open with a dark number dot and a paragraph, and "02 Development", "03 Strategy", "04 Growth" are closed with "+". At 375 it is 1 column. Edges: hairlines.
- Motion: load none · scroll: none · hover: the row children change on hover (the number dot and text tint) · click: a smooth height expand, and the opened row's number dot fills dark. It is the component's purpose (Framer Motion) · cursor/ambient: none.
- Why: its numbered groups ("01 Design…") are the natural place for the 5 categories (Preços, Prazos, SEO, Manutenção, Como funciona), each opening onto its 2–3 questions. That makes it a two-level FAQ without tabs.
- Build from: premium section Morphin https://morphin.dev/components/smooth-expand-accordion. It is free: the page shows a CLI command and the manual code. Restyle it with brand tokens, with the inner questions as shadcn Accordion.

## Pool
- 3 — Paddle pricing FAQs — https://www.paddle.com/pricing — screenshots/faq-3.png — plain bordered rows with ">" chevrons, nothing to borrow.
- 4 — Clerk pricing "Questions & answers about our pricing" — https://clerk.com/pricing — screenshots/faq-4.png — dark split with the heading at left and rows at right. Same layout idea as Huemor (candidate 8) with weaker type, so it is dropped for variety.
- 5 — Raycast pricing FAQs — https://www.raycast.com/pricing — screenshots/faq-5.png — a dark single column of 11 rows, close to Webstacks (candidate 1) with nothing extra.
- 6 — Toptal designers FAQs — https://www.toptal.com/designers — screenshots/faq-6.png — the first answer opens by default with inline links, which is good for SEO. The craft is a dated blue link list.
- 7 — UX studio FAQ — https://www.uxstudioteam.com — screenshots/faq-7.png — agency, 5 rows with "+". Clean but template-like.
- 10 — Stripe Atlas "Perguntas frequentes" (pt-BR) — https://stripe.com/atlas — screenshots/faq-10.png — heading at left, the first answer open at right, in Portuguese. Same split as Huemor, so it is dropped for variety.
- 12 — Skiper UI "Bouncy accordion" (skiper103) — https://skiper-ui.com/v1/skiper103 — screenshots/faq-12.png — a tiny spring accordion with glassy icons: an app control, and the glass icons go against the no-liquid-glass direction.
- 2 — Lemon Squeezy "There are no stupid questions" — https://www.lemonsqueezy.com/pricing — screenshots/faq-2.png — replaced: variety (judge, round 1). 12 numbered rows in one column, the same list idea as Webstacks (candidate 1).
