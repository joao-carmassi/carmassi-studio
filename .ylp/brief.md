# Brief
- Confirmed: 2026-12-20

## Site
- About: Carmassi Studio — web development studio focused on solving the client's problem ("solução de problema"), not on showing off a portfolio. Services: web development, SEO, front-end-only apps.
- Audience / region: restaurants, guesthouses (pousadas), professionals who need a portfolio, agencies, startups. NOT e-commerce. Brazil first, plus English- and Spanish-speaking clients.
- Main conversion: contact form that sends an email + WhatsApp button.
- Pages: Home, Services (one page per service: Web development, SEO, Front-end apps), Cases, About, Contact, Blog (index + post template).

## Content
- Provided: owner's developer portfolio at `D:\vs-programs\carmassi\portifolio` (live: https://joaocarmassi.com) — client cases in `src/assets/clients/` and `src/locales/{pt,en}/clients.json` (Forno Boêmio, Higgx, Jean, Mapa, Prisma, QF, Refúgio da Pedra, Sabor com Arte, Serra Muda, VRF).
- Missing: all copy — to be drafted from researched references of similar studios, marked as draft. Cases rewritten as problem → solution → result. No testimonials, pricing or team photos provided.

## Brand
- Existing brand: no — name decided: "Carmassi Studio". Run phase 2: palette (include the portfolio's palette as one option, research the others), fonts, NEW logo, brand book.
- Assets: portfolio palette/fonts for reference in `D:\vs-programs\carmassi\portifolio`.

## Stack
- Framework: Astro (+ shadcn/ui + Tailwind)
- Stacki: no
- i18n: yes — pt (default), en, es — Astro built-in i18n routing
- Themes: light + dark
- Style: none — liquid glass dropped 2026-12-22 (person rejected it after the first build). Round 1 references archived in `.ylp/round-1/`.
- Project folder: `D:\vs-programs\carmassi\carmassi-studio`

## SEO
- Keyword research: Keyword Planner done 2026-12-20 (pt, Brazil; ranges = monthly searches, competition L/M/H). EN/ES volumes not pulled — use the standard equivalents ("web design agency", "agencia de desarrollo web", etc.). AnswerThePublic: pending
- Keywords (pt-BR):
  - criação de sites — 1k–10k — M
  - criação de site / criação de um site — 1k–10k — M
  - criação de sites profissionais — 1k–10k — M
  - desenvolvimento de sites — 1k–10k — M
  - desenvolvimento web — 1k–10k — M
  - agência de seo — 1k–10k — M
  - landing page — 10k–100k — M
  - landing page para advogados — 1k–10k — M
  - consultoria seo / consultoria de seo — 100–1k — M / L
  - otimização de sites — 100–1k — L
  - site para pousada — 100–1k — M
  - site para restaurante — 10–100 — M
  - empresa de criação de sites / empresa que faz site profissional — 100–1k — M
  - agência de criação de sites — 100–1k — M
  - desenvolvimento de website — 100–1k — M
  - criação de sites para empresas — 100–1k — M
  - criação de site institucional — 10–100 — L
  - quanto custa um site / quanto custa fazer um site / quanto custa um site profissional — 100–1k each — M/H
  - landing page de alta conversão — 100–1k — H
  - landing page preço — 100–1k — H
  - melhores empresas desenvolvimento de sites — 10–100 — L
- Extra (AnswerThePublic, Brazil, pt): criação de um site — 6.6k; criação de site gratuito / gratis — 2.4k; criação de site profissional — 320; criação de site com ia — 260
- Questions (AnswerThePublic "criação de site", free tier, 1 search used):
  - Qual o valor da criação de um site? / Quanto custa um site em 2026? / Qual o valor mensal de um site? / Quanto custa criar um site próprio?
  - Como criar um site 100% gratuito? / É possível criar um site sem pagar? / O Wix é totalmente gratuito?
  - Qual IA pode criar sites? / O ChatGPT pode criar sites?
  - Quais são os tipos de sites? / Que tipo de site posso criar?
  - Como criar um site profissional para uma pequena empresa?

## Blog
- Blog: yes — 3–5 first posts, in pt/en/es
- First posts:
  1. Quanto custa um site profissional em 2026 (e o que entra no preço) — quanto custa um site
  2. Site grátis (Wix, IA) ou site profissional: quando cada um vale a pena — criação de site gratuito / O Wix é totalmente gratuito?
  3. Site para pousada e restaurante: o que ele precisa ter para trazer reservas — site para pousada / site para restaurante
  4. SEO para pequenas empresas: o que é e quanto tempo leva para dar resultado — agência de seo / consultoria seo
  5. Landing page de alta conversão: o que é e quando usar — landing page de alta conversão

## Audits
- Unlighthouse: yes
- Screaming Frog: yes

## Not doing
- E-commerce (service and SEO), deploy.

## Skills
| Role / tool | Found | Load |
| --- | --- | --- |
| Visual design / taste | design-taste-frontend (taste-skill, hidden) | Read: C:\Users\joaov\.claude\plugins\cache\taste-skill\taste-skill\2.5.1\skills\taste-skill\SKILL.md |
| Animation (reference motion) | reanimate | Skill: reanimate |
| Animation (added motion) | scroll-craft (nateherk-design, hidden) | Read: C:\Users\joaov\.claude\plugins\cache\nateherk\nateherk-design\0.3.1\skills\scroll-craft\SKILL.md |
| Components | shadcn | Skill: shadcn |
| Custom interactive components | ui-sdk | Skill: ui-sdk |
| Logo / icon | logo-design | Skill: logo-design:logo-design |
| SEO | seo (claude-seo, hidden) + ylp-seo | Read: C:\Users\joaov\.claude\plugins\cache\agricidaniel-claude-seo\claude-seo\2.5.0\skills\seo\SKILL.md ; Skill: ylp-seo |
| Library choice | pick-ui-library | Read: C:\Users\joaov\.claude\skills\pick-ui-library\SKILL.md |
| Code search | graphify | Skill: graphify |
| Claude in Chrome | available | ToolSearch: claude-in-chrome |
| awwwards MCP | available | ToolSearch: awwwards |
| Unsplash key | set in ylp-build/.env | C:\Users\joaov\.claude\skills\ylp-build\.env |
