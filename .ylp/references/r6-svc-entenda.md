# References r6: svc-entenda ("Entenda o serviço")

Round 6. Checked live with headless Playwright (msedge, 1440 x 900 e 375 x 812), 2026-12-28. Awwwards MCP bloqueado (HTTP 403), então a busca foi feita direto em sites conhecidos de nível award + Morphin e Skiper UI.

O que a seção precisa segurar: 3–6 tópicos por serviço (o que é, as partes/tipos, o que entregamos; ex. SEO = técnico / conteúdo / local; web = pousada / restaurante / profissional liberal), cada um com H2/H3 e 1–3 parágrafos que ficam no HTML para SEO, mostrados como blocos visuais e não como artigo.

## Top 5

### Candidate 1 — Attio "Your team, amplified" (home, bloco de 5 tópicos)
- Screenshot: screenshots/r6-svc-entenda-1.png (+ r6-svc-entenda-1.webm)
- Live: https://www.attio.com/#:~:text=Your%20team%2C%20amplified — selector `section.bg-secondary-background` (o que contém o H3 "Your team, amplified."; nav lateral `nav.sticky`)
- Layout: contido, ~1392 px entre linhas finas (hairlines nas bordas e entre colunas); 2 colunas em 1440: esquerda ~348 px com a lista dos 5 tópicos (sticky, o ativo em tinta + barra azul de 2 px na borda, os outros em cinza claro), direita ~1040 px com um bloco por tópico: frase em 2 tons (lead em tinta + resto em cinza, ~24 px) e embaixo um mockup de produto grande, às vezes dividido em 2 cards. 7,2 viewports no total. Em 375: 1 coluna, a nav vira sticky sob o header, 6,5 viewports.
- Motion: Ao carregar nada além do header · Na rolagem a nav da esquerda fica presa e o item ativo troca conforme o bloco da direita entra (scroll-spy); os mockups animam ao entrar (anéis de radar pulsando, shimmer de preenchimento, contador rolando, scale 0,72→1 de um card, `mask-size` revelando) · No hover os links da nav só mudam cursor (pointer); cards sem hover · Cursor padrão; loops ambientes dentro dos mockups (radar, roller).
- Why: estrutura mais fiel ao nosso conteúdo: cada H2/H3 vira um item da nav lateral ("O que é SEO", "SEO técnico", "SEO de conteúdo", "SEO local", "O que a consultoria entrega") e o texto vira a frase em 2 tons + parágrafo; o mockup pode ser uma mini-UI nossa (PageSpeed, Search Console, ficha do Google). Texto todo continua no DOM.
- Build from: reverse-engineer (reanimate) do scroll-spy + revelação dos mockups (IntersectionObserver / Motion `useInView`); layout em CSS grid com `position: sticky`; mini-UIs desenhadas por nós em lima sobre grafite.

### Candidate 3 — Pitch "How the professionals make AI slides" (home, 3 passos numerados)
- Screenshot: screenshots/r6-svc-entenda-3.png (+ r6-svc-entenda-3.webm, inclui o arrasto)
- Live: https://pitch.com/#:~:text=How%20the%20professionals%20make%20AI%20slides — selector `section.framer-1u6rr4m` (versão desktop; no mobile é outra seção)
- Layout: contido, 1160 px; H2 grande + lead à esquerda, embaixo um deck de cards: o ativo (~944 px, raio grande) com "(01) Create" em display roxo, mockup e uma linha "↘ título + texto" no rodapé; o próximo card ("(02) Collaborate", fundo roxo escuro) aparece cortado na borda direita, inclinado em perspectiva; o anterior some à esquerda esmaecido. 1,4 viewport. Em 375: os 3 cards empilhados na vertical, 2,6 viewports.
- Motion: Ao carregar nada · Na rolagem nada (não é pinado) · No hover o cursor some sobre os cards e vira um círculo roxo "✋ Drag" de ~120 px que segue o mouse · arrastar troca o card: o ativo desliza para a esquerda e esmaece, o próximo endireita (rotate/perspective → 0) e cresce para o centro, troca de tema claro→escuro por card; mockups com loops (seta de cursor, chips).
- Why: 3 cards numerados casam com "As três partes do SEO" (01 Técnico, 02 Conteúdo, 03 Local) e com "pousada / restaurante / profissional liberal"; o arrasto + cursor "Arraste" é o tipo de detalhe bold/animado que a pessoa gosta (linha monopo/Rejouice). Cada card alterna claro/grafite, igual ao nosso tema.
- Build from: shadcn/ui Carousel (Embla) para o deck; reanimate só para timing, easing, tilt do próximo card e o cursor "Drag" (cursor follower com Motion). No mobile, stack vertical simples.

### Candidate 12 — Morphin "Stacked Scroll Cards with 3D Tilt" (premium, demo "What kind of website do you need")
- Screenshot: screenshots/r6-svc-entenda-12.png (+ r6-svc-entenda-12.webm)
- Live: https://morphin.dev/components/stacked-scroll-cards-with-3d-tilt-animation-react-gsap — demo isolada: https://cdn.morphin.dev/camellia/screens/56e3d0bb-5965-4e1d-b6c4-ae4b4ade901b/index.html — selector `div.sticky.top-sticky-offset` (cada card `article`)
- Layout: contido, cards ~936 px centrados; H2 centrado no topo; 5 cards pretos empilhados (título à esquerda ~36 px + descrição curta à direita, embaixo um mockup de navegador com o tipo de site) e um card final "Didn't find your format?" com botão "Discuss the project". 5,1 viewports. Em 375: mesma pilha em 1 coluna, 4,7 viewports.
- Motion: Ao carregar nada · Na rolagem cada card fica sticky e o seguinte sobe por cima; o de baixo inclina para trás em 3D (`matrix3d`, rotateX ~22°, scale 0,94) e escurece com um overlay (opacity 0,55), deixando só a faixa do título aparecendo atrás · No hover nenhum (cards e botão sem mudança) · Cursor padrão; anel girando (`ring-spin`) atrás do botão final.
- Why: a demo já fala do nosso assunto ("que tipo de site você precisa"): os cards viram "Site para pousada", "Site para restaurante", "Site para médicos e advogados", e no SEO as 3 partes; o card final com CTA leva ao orçamento. Fundo preto dos cards = nosso grafite com lima.
- Build from: premium section Morphin (PRO) via `npx @morphin/cli@latest add stacked-scroll-cards-with-3d-tilt-animation-react-gsap` (precisa conta Pro); sem conta, reverse-engineer (reanimate) da demo (GSAP ScrollTrigger + CSS sticky).

### Candidate 5 — Framer "Not just vibes, a full platform" (home, bento)
- Screenshot: screenshots/r6-svc-entenda-5.png (+ r6-svc-entenda-5.webm)
- Live: https://www.framer.com/#:~:text=Not%20just%20vibes — selector `section.framer-1s3onwu`
- Layout: contido, 1200 px, fundo preto; H2 + lead em cima, depois um bento em grade de hairlines (linhas de 1 px entre todas as células): 3 colunas em 1440 com células de tamanhos diferentes (SEO alta à esquerda, CMS/Collaboration/Hosting/Localization/Security menores, Analytics larga + A/B Testing), cada célula = mini-UI em cinza + rótulo "Nome →" no rodapé. 2,1 viewports. Em 375: 1 coluna, 4,7 viewports.
- Motion: Ao carregar nada · Na rolagem as mini-UIs entram e animam em loop (fluxo `ghostFlow` no texto, gráfico de analytics, "99.99% uptime" com brilho) · No hover cada rótulo-link cai para opacity 0,6 (sem scale) · Cursor padrão; loops ambientes nas mini-UIs.
- Why: bento serve para o "O que uma consultoria de SEO entrega" e "Quais páginas um site precisa": 6–9 entregas como células com uma mini-UI nossa (sitemap, ficha do Google, PageSpeed 98, formulário de WhatsApp). A grade de hairlines combina com o tom preciso e técnico do estúdio.
- Build from: shadcn/ui Card em CSS grid com bordas de 1 px; mini-UIs nossas; loops via reanimate (keyframes do brilho/fluxo) ou Animate UI; hover de opacity em CSS.

### Candidate 7 — basement.studio "Capabilities" (home, mesmo setor: estúdio de dev/design)
- Screenshot: screenshots/r6-svc-entenda-7.png (+ r6-svc-entenda-7.webm)
- Live: https://basement.studio/#:~:text=Capabilities — selector `xpath=//h2[starts-with(normalize-space(.),'Capabilities')]/ancestor::div[contains(@class,'grid-layout')][1]` (cada coluna: `h3 > a`)
- Layout: full-bleed, fundo preto, grade de 12 colunas (`.grid-layout`); rótulo "Capabilities" em cinza (24 px) no topo, depois um manifesto em display enorme (76 px, cinza claro #C4C4C4, ~4 linhas, começa colado na margem esquerda de 16 px) e embaixo 4 colunas de 254 px (x 134 / 401 / 667 / 933): H3 branco (link) + parágrafo em display médio (~20 px, peso bold, cinza) + tags em caixinhas cinza-escuro (ex. "UX/UI Design", "Engineering"). 0,71 viewport em 1440. Em 375: manifesto em 35 px, colunas viram grade 2 x 2 (166 px cada), 1,1 viewport.
- Motion: Ao carregar nada nesta seção (o hero da página tem 3D) · Na rolagem nada: sem reveal, sem sticky, sem parallax (medido em 1440 e 375) · No hover o título H3 de cada coluna ganha sublinhado (linha `::before` na cor do texto, #E6E6E6); parágrafo e tags sem hover; cursor pointer só no título · Cursor padrão; ambient: pequeno `pulse` no status "Online" do header e o padrão diagonal animado da faixa de contato logo abaixo (fora da seção).
- Why: mesmo setor e o mais "bold" em tipografia: o manifesto gigante vira a definição curta do serviço ("Site profissional é o que faz o cliente te achar, confiar e chamar no WhatsApp") e as 4 colunas viram as partes (SEO técnico / conteúdo / local / o que entregamos; ou pousada / restaurante / profissional / velocidade), com as tags como entregáveis. Todo o texto fica legível no HTML. É estático: precisa de motion nosso para ficar no nível monopo/Rejouice.
- Build from: layout estático em CSS grid (shadcn/ui Badge para as tags); motion adicionada: manifesto com reveal por linha/palavra no scroll (Skiper UI skiper31 "Text Scroll animation", https://skiper-ui.com/v1/skiper31, ou scroll-craft) e stagger das 4 colunas com Motion-Primitives "In View" (https://motion-primitives.com/docs/in-view); sublinhado do título em CSS (`::before` scaleX).

## Pool

- 4 — Raycast "Meet your new virtual assistant" — https://www.raycast.com/#:~:text=Meet%20your%20new%20virtual%20assistant — (screenshot apagado após o judge) — card grande + 2 cards menores com mockups animados (AI Chat, Quick AI); escuro e polido, mas é um mini-bento igual ao Framer.
- 6 — Resend "Reach humans, not spam folders" — https://resend.com/#:~:text=Reach%20humans — (screenshot apagado após o judge) — grade 3x3 de ícone + título + 2 linhas; ótima legibilidade, mas estática e sem destaque visual.
- 8 — Cuberto "What we do" — https://www.cuberto.com/#:~:text=What%20we%20do — (screenshot apagado após o judge) — cards numerados (02, 03…) que expandem com arte geométrica; mesma ideia de pilha numerada do Morphin.
- 9 — Stripe Payments "Plataforma unificada" — https://stripe.com/payments#:~:text=Plataforma%20unificada — (screenshot apagado após o judge) — eyebrow + H2 + 2 colunas de texto sobre grade tracejada; limpo, mas ainda lê como artigo.
- 10 — Mercury "Apply online in 10 minutes" — https://mercury.com/#:~:text=Apply%20online%20in%2010%20minutes — (screenshot apagado após o judge) — accordion à esquerda + imagem que troca à direita; mesma ideia de lista + mídia do Attio, mais simples.
- 11 — Skiper UI skiper60 "Side Scroll Navigation" (premium) — https://skiper-ui.com/v1/skiper60 — (screenshot apagado após o judge) — índice lateral sticky com scroll-spy + texto longo à direita; mantém o artigo inteiro, mas visualmente continua sendo artigo.
- 2 — Apple MacBook Air "Get the highlights." — https://www.apple.com/macbook-air/#:~:text=Get%20the%20highlights — inspecionado (selector `section.section-highlights`; trilho horizontal de 6 cards 696 x 452 px, scroll-snap x, setas ‹ ›, vídeo toca no card ativo; build shadcn/ui Carousel) — saiu por variedade: trilho horizontal repete o Pitch (judge r6).
