---
translationKey: "apps"
order: 3
name: "Front-end apps"
h1: "Front-end development for your product."
h1Alt: "Your product's web app, connected to your API."
lead: "React and TypeScript interfaces for web apps, dashboards and design systems. The back end and the API are yours; we build the screens your users use."
problem: "An API that's ready and no screens, or an interface that lags."
outcome: "A fast, accessible web app, with the code in your repository."
chips:
  - "React"
  - "TypeScript"
  - "Dashboards"
  - "Design system"
segments:
  - "Startups"
  - "B2B SaaS"
  - "Agencies"
  - "Product teams"
keywordH2:
  - "Front-end development: what we deliver"
  - "React web apps, from prototype to code in your repository"
symptomsTitle: "Do you recognize any of these?"
symptoms:
  - quote: "We have the API, we're missing the interface."
  - quote: "The dashboard freezes when lots of data comes in."
  - quote: "Every screen has a different button."
  - quote: "Our back-end team is improvising the screens."
  - quote: "We need a demo for an investor or a client."
deliverables:
  - title: "React and TypeScript screens connected to your API"
    text: "Login, lists, forms and full flows on top of your REST or GraphQL API, with loading, error and empty states."
  - title: "React dashboards with lots of data"
    text: "Tables with filtering, sorting and pagination, and charts that don't freeze with thousands of rows."
  - title: "Design system and component library"
    text: "Colour and type tokens, components with variants and documentation, to the standard of Prisma UI, our open-source library."
  - title: "Maps and interactive interfaces"
    text: "Maps with filters, search and directions, and animated screens that work on touch and on 4G."
  - title: "React, TypeScript and Tailwind, with measured accessibility and performance"
    text: "Tools the market knows well, plus keyboard, screen reader, contrast and Core Web Vitals checked before every delivery."
  - title: "Code in your repository, with a handoff"
    text: "Commits to your team's repository from day one, a README, documented components and a handover call."
processTitle: "How we join your product"
steps:
  - name: "Technical call"
    time: "Day 1"
    text: "We learn the product, the API, the design and who will maintain the code."
  - name: "Screen scope"
    time: "Within 1 week"
    text: "Screens, states, integrations and priorities listed before we start."
  - name: "Sprints with previews"
    time: "Every 1 to 2 weeks"
    text: "Each delivery goes up on a preview link for the team to test and comment on."
  - name: "Delivery and handoff"
    time: "At the end of the scope"
    text: "Reviewed, documented code in your repository, and a handover to the team."
casesTitle: "Products that got an interface"
faqTitle: "Questions about front-end development"
# draft: only questions no other section of the page answers (review with the studio)
faq:
  - q: "Do you work with our design and our team?"
    a: "Yes. We follow your Figma files and design system, or create one, and work in your team's repository with pull requests you can review."
  - q: "Do you sign NDAs?"
    a: "Yes, before we see the product."
  # confirmar: o estúdio faz PWA ou app nativo (React Native)?
  - q: "Do you build iPhone and Android apps?"
    a: "We build web apps: they open in the browser on phones and computers, with no app store in between. Native apps for the App Store and Google Play are not our focus."
  # confirmar: o estúdio configura CI/CD e a hospedagem do front-end?
  - q: "Do you handle deployment?"
    a: "We set up front-end deployment on the infrastructure your team already uses, or suggest one if there isn't any yet."
  - q: "Can you take over a front end that's already started?"
    a: "Yes. First we read the code and tell you what's worth keeping, what to refactor and what to rewrite. The quote comes after that review."
  # confirmar: atende times de fora do Brasil? em quais idiomas?
  - q: "Do you work with teams outside Brazil?"
    a: "Yes. Meetings, pull requests and documentation can be in English, Portuguese or Spanish, at a time that works across both time zones."
relatedCases:
  - "prisma-ui"
  - "mapa-turistico-sao-bento"
  - "portfolio"
relatedPosts: []
# draft: svc-escolha comparison (written by us, to review with the client)
comparacao:
  criteria:
    - "Starts in days"
    - "Code in your repository"
    - "Frequent previews"
    - "Direct talk with who codes"
    - "Stays on the team after"
  options:
    - name: "Carmassi Studio"
      text: "A small front-end studio: React and TypeScript in your repository, with a preview every 1 or 2 weeks."
      cells:
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "partial", note: "per sprint, if you want" }
    - name: "One-off freelancer"
      text: "Quick to hire and good for loose tasks. Quality and availability vary a lot."
      cells:
        - { v: "yes" }
        - { v: "partial", note: "agree on it first" }
        - { v: "partial", note: "depends on the person" }
        - { v: "yes" }
        - { v: "partial", note: "if they have time" }
    - name: "Full-time hire"
      text: "Someone on the team, with product context every day. Takes time to find and is a fixed cost."
      cells:
        - { v: "no", note: "weeks or months of hiring" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
    - name: "Agency"
      text: "A big team and many services together. Good for a wide scope, slower to start."
      cells:
        - { v: "partial", note: "after the sales process" }
        - { v: "partial", note: "sometimes in their repository" }
        - { v: "yes" }
        - { v: "no", note: "goes through a project manager" }
        - { v: "partial", note: "maintenance contract" }
draft: true
---

<!-- guia:recebe -->

Every web app has two halves. The back end stores the data, applies the rules and exposes an API. The front end is what runs in the browser: the screens, the forms, the navigation and every click that turns into a call to that API. Front-end development is building that second half.

Hiring only the front end makes sense when the other half already has an owner. The most common cases:

- **A startup with a back end and no screens.** The technical team built the API and needs someone dedicated to the interface.
- **A B2B SaaS with an old interface.** The product works, but screens lag, every page has its own style and nobody wants to touch it.
- **An agency with a product project.** The design is in Figma and nobody is there to turn it into maintainable code.
- **A demo for an investor or a client.** A clickable prototype with sample data that can become the product later.

If what you need is a website to present your company and get enquiries, that's a different path: see [web development](/en/services/web-development). This page is about product interfaces.

## React and TypeScript screens connected to your API

The back end belongs to your team: we don't build back ends, we connect the screens to the API you already have. And the front end is only as good as its conversation with that API. Before writing screens, we read the documentation (OpenAPI, Swagger, GraphQL or a Postman collection) and agree with your team on response shapes, errors and authentication.

Every screen is designed with all its states, not just the happy path: loading, empty, error, no permission, session expired. Those states are what separate an app that feels finished from one that feels like a demo. For changing data we use caching and revalidation (with libraries such as TanStack Query), so screens don't flicker or fetch the same thing twice.

If the API doesn't exist yet, we agree on the contract with whoever will build it and work against mocked data. Back end and front end move in parallel and meet in the middle.

## React dashboards with lots of data

Dashboards are where interfaces most often freeze. A thousand rows rendered at once will slow down any browser. So tables use server-side pagination or virtualization (only the visible rows exist on screen), filters and sorting that don't reload the page, and charts that redraw only what changed.

We also handle what dashboard users expect: filters kept in the URL so the same view can be shared, export when it makes sense, and a layout that works on a small laptop, not only on a big monitor.

## Design system and component library

When every screen has a different button, the problem isn't only visual, it's maintenance: every change becomes ten changes. A design system fixes that with a single source for colours, type, spacing and components.

We build or tidy up yours: design tokens, components with variants and states (loading, disabled, error), and documentation the team checks before creating something new. We do the same with our own work: [Prisma UI](/en/cases/prisma-ui) has 13 TypeScript React components that install into any shadcn/ui project through the CLI.

## Maps and interactive interfaces

Maps with many points and animated screens get heavy fast on a phone. So we take care of what loads first, filters and search that respond without reloading the page, and touch targets the size of a finger. Animation helps people see what changed and never keeps them waiting.

[Mapa Turístico de São Bento do Sapucaí](/en/cases/mapa-turistico-sao-bento) is one example: more than 40 places on an interactive map that works on a phone, with no app to install.

## React, TypeScript and Tailwind, with measured accessibility and performance

The core is **React with TypeScript**. React because it's the most widely used interface library, so your team can find people to maintain the code later. TypeScript because types catch errors before they reach the user and make the shape of every piece of API data explicit.

Around that goes whatever the project needs: **Next.js** when there's routing, server rendering or public pages that must be indexed; **Astro** when most of it is content with a few interactive parts; a plain Vite SPA when everything sits behind a login. Styling is done in **Tailwind CSS**, and the base components (menus, dialogs, tabs, selects) come from **Radix UI** or **shadcn/ui**, which already handle keyboard and focus. If your team already uses another stack, we assess it together.

### Accessibility

Accessibility starts on the first screen, not at the end. In practice: every flow works with the keyboard alone, focus is visible, fields have labels, error messages are read by screen readers and colour contrast passes WCAG AA. That helps people who need it, and also people who use the product eight hours a day and want shortcuts.

### Performance

A slow interface feels broken. We measure load time and Core Web Vitals on every delivery, split the code by route so users download only what they'll use, and keep images, fonts and first-screen JavaScript in check.

## Code in your repository, with a handoff

The code is yours from the first commit. We work on branches with pull requests you can review, following the lint and formatting rules you already use.

At the end of the scope, the handoff includes:

- a README on how to run, test and deploy the project;
- documented components, organised by folder;
- environment variables and integrations listed;
- a handover call with whoever will maintain the code.

Nothing stays tied to an account, tool or server of ours.

<!-- guia:processo -->

## How long the front end of a web app takes

The timeline comes from the scope. In the first week we list the screens, states and integrations, and the schedule follows, in sprints of 1 to 2 weeks that each end in a preview.

What speeds it up most: a documented, stable API and a design already finished in Figma. What slows it down most: an API that changes every week and product decisions still open.

<!-- guia:preco -->

## How much it costs to hire a front-end developer

There's no price list for front-end work, because the job varies a lot from one product to another. What sets the price:

- **Number of screens and states.** A list with filters, editing and permissions is far more work than a static screen.
- **Integrations.** How many endpoints, authentication, payments, maps, file uploads.
- **Design.** With finished Figma files, the job is implementation; without a design, creating the screens and the design system is part of it.

We charge per **fixed scope** (defined screens, fixed price and timeline) or **per sprint** (a block of work with priorities reviewed at each delivery). The quote comes from the screen scope, in the first week.

<!-- confirm: price range or sprint rate, if you want to publish any number -->

<!-- guia:escolha -->

## How to hire a freelance front-end developer

Hiring a freelance front-end developer or a small studio is usually faster than opening a position, and it makes sense for a project with a start and an end, or to reinforce your team during a crunch. Before you sign, check:

1. **Live projects.** Open the links, test them on a phone, navigate with the keyboard.
2. **Code.** Ask for a repository or a public library to see how they organise components.
3. **The technical conversation.** Good front-end developers ask about the API, error states and who will maintain the code.

<!-- confirm: how to present the studio (one person or a team) and whether João's name goes in the paragraph below -->

Behind Carmassi Studio is a front-end developer who works with React, TypeScript, Astro and Tailwind every day. You can see the work in the [Mapa Turístico de São Bento do Sapucaí](/en/cases/mapa-turistico-sao-bento) and [Prisma UI](/en/cases/prisma-ui) cases.

Got an API waiting for an interface, or a product that needs a better front end? [Tell us what you have today](/en/contact) and we'll reply with the next steps.
