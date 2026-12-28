# r6 — svc-preco ("Prazo e preço")

A seção precisa mostrar: quanto tempo leva (fases/semanas), o que muda o preço (fatores, sem tabela de preço fixo, orçamento por projeto) e o que fica no nome do cliente (domínio, código, contas, handoff). Fontes: web "Quanto tempo leva…", "Quanto custa um site…", "Domínio próprio…"; apps "Código no seu repositório…", "Quanto custa e quanto tempo leva"; seo "Quanto tempo o SEO leva…", "Como medir: Search Console…", "O que muda o preço…".

Inspeção: Playwright headless (Edge), 1440 e 375 px, census de hover em até 25 elementos por seção, snapshots de transform/opacity/clip-path antes, durante e depois de entrar na seção. Awwwards MCP bloqueado (HTTP 403) nesta rodada; Lapa bloqueado (Cloudflare).

## Top 5

### Candidate 14 — Antimetal "How it works"
- Screenshot: screenshots/r6-svc-preco-14.png (+ r6-svc-preco-14.webm)
- Live: https://antimetal.com/#how-it-works — selector `section#how-it-works`
- Layout: contido ~1080 px (x 172–1252), fundo escuro. 4 passos numerados ("01 WORLD MODEL", "02 SIGNAL TRIAGE"…) em zigue-zague: texto (~340 px) de um lado, mock de UI (~650 px) do outro, num quadro com gradiente quente; o lado troca a cada passo. Altura 3,2 viewports em 1440. Em 375: 1 coluna, texto acima do mock, 3,7 viewports.
- Motion: Ao carregar: nada na seção. Na rolagem: cada mock entra quando chega na tela (CSS keyframes `dm-enter`, `dm-row-open`, `dm-fade`, `dm-mark`): linhas da tabela abrem uma a uma, cards aparecem, shimmer e glint (`dm-shimmer`, `hd-glint`) correm em loop. Cerca de 800 elementos mudam de transform/opacity ao rolar. Sem GSAP, Lenis nem pin. No hover: nenhuma mudança nos 25 elementos testados. Cursor: padrão, sem seguidor.
- Why: o zigue-zague numerado vira a linha do tempo do prazo. Web: 01 plano aprovado, 02 conteúdo (textos e fotos), 03 construção, 04 site no ar (2 a 6 semanas). SEO: "primeiras semanas", "primeiros meses", "a partir daí". Apps: escopo na 1ª semana, sprints, handoff. O mock de cada passo pode ser um mini quadro do Search Console (impressões, cliques), um checklist de handoff (README, variáveis de ambiente) ou um calendário de semanas. Dá para pôr os fatores de preço e o "fica no seu nome" como passos extras, ou deixá-los para outro candidato.
- Build from: reverse-engineer (reanimate) a partir de https://antimetal.com/#how-it-works: as entradas por keyframe em `IntersectionObserver` e as linhas abrindo em sequência. Mocks refeitos com shadcn (Table, Card, Badge) nas cores da marca.

### Candidate 3 — Resend "Pay-as-you-go"
- Screenshot: screenshots/r6-svc-preco-3.png (+ r6-svc-preco-3.webm)
- Live: https://resend.com/pricing#:~:text=Pay-as-you-go — selector `div.relative.z-10.my-16.flex.flex-col` (bloco logo abaixo do H2 "Pay-as-you-go"; a seção não tem id)
- Layout: contido 1024 px (x 208–1232), fundo preto. H2 à esquerda, depois 3 cards empilhados de largura total (~780 px no total, ~0,9 viewport). Cada card tem cantos de ~24 px, borda fina e um brilho radial cinza no topo, de 9 elementos com gradiente ("feixe de luz" que entra pela borda). Dentro: título + preço curto na mesma linha ("Automations · $0.0015 / run"), 1 a 2 linhas de texto e um botão pill escuro. Fonte: ABC Favorit. Em 375: mesmos cards em 1 coluna (327 px), 1,1 viewport.
- Motion: Ao carregar: nada na seção (há um marquee `scroll-x` de logos em outro ponto da página). Na rolagem: nenhuma mudança de transform/opacity, nem pin. No hover: os botões "Enable pay-as-you-go" / "Add domains" invertem para fundo branco (`oklab(1 0 0 / .9)`) com texto preto, transição de cor e sombra. Os itens da tabela de recursos mais abaixo mostram cursor `help` com tooltip. Cursor: padrão, sem seguidor.
- Why: é a forma mais limpa do conteúdo "o que muda o preço": um card por fator, sem tabela de preço. Web: "Número de páginas e idiomas", "Conteúdo", "Integrações", "Prazo". SEO: tamanho do site, estado técnico, concorrência, conteúdo, SEO local, formato. Apps: telas e estados, integrações, design, qualidade da API. Onde a Resend põe o preço unitário vai uma etiqueta qualitativa ("pesa mais", "+1 a 2 semanas"). O botão de cada card vira um link para o post "Quanto custa um site" ou para o contato. O último card pode ser "Fica no seu nome" (domínio, código, contas). O brilho no topo pode usar o lima #8CB31D em baixa opacidade no tema escuro. A motion fica por nossa conta (entrada em cascata).
- Build from: estático → shadcn/ui Card + Button. O brilho do topo é um `radial-gradient` em CSS. Motion: entrada em cascata dos cards com Animate UI / Motion (fade + translateY por card). O hover invertido do botão é CSS (transition de background/color).

### Candidate 16 — Designjoy "Pricing"
- Screenshot: screenshots/r6-svc-preco-16.png (+ r6-svc-preco-16.webm)
- Live: https://www.designjoy.co/#pricing — selector `div#pricing`
- Layout: contido 1200 px, com filetes verticais nas margens (x 120 / 1320) que correm pela página toda. Título display em 2 linhas: sans pesada + serifada itálica ("One subscription, / *endless possibilities*"). Embaixo, 2 cards lado a lado: um branco com um cartão 3D inclinado que sai do card, e um preto com preço, um bloco "INCLUDED" em 2 colunas e um CTA com ícone. Mais abaixo, 2 cards tracejados de garantia ("Pause anytime", "Try it for a week") e uma faixa de logos. 1,26 viewport. Em 375: tudo empilhado, 2,7 viewports.
- Motion: Ao carregar: nada. Na rolagem: entrada leve de poucos elementos (Webflow IX, ~69 transforms inline na página, 3–9 mudam na seção). No hover: nada detectado nos cards e botões testados. Cursor: padrão.
- Why: o card preto vira "Orçamento por projeto": no lugar do preço, "sob medida, fechado antes de começar", e o "INCLUDED" vira o que entra (páginas, SEO técnico, formulário, treinamento). Os 2 cards tracejados viram as garantias "Domínio e contas no seu nome" e "Código entregue / sem dependência", o trecho de "o que fica no seu nome". O título em 2 pesos combina com Bricolage 800 + itálico de destaque. É o candidato mais "editorial" e menos técnico.
- Build from: layout estático com shadcn/ui (Card, Badge, Button). Motion: um card de tilt 3D do catálogo (Aceternity "3D Card Effect", https://ui.aceternity.com/components/3d-card-effect) para o cartão inclinado e entrada com Motion. A referência tem pouca motion, então não há nada para reanimar.

### Candidate 10 — Skiper UI "SVG Follow Scroll" (skiper19)
- Screenshot: screenshots/r6-svc-preco-10.png (+ r6-svc-preco-10.webm)
- Live: https://skiper-ui.com/v1/skiper19 — selector: o demo no topo da página (`div.flex.h-full`, camadas `sticky`)
- Layout: demo full-bleed. Título gigante centralizado em 3 linhas e um traço SVG grosso (cor lima, perto da nossa #8CB31D) em laços por trás. O bloco fica preso (sticky) enquanto se rola por ~3,5 viewports. Em 375 o título reduz e o traço continua. Na página do componente o demo vem antes da documentação.
- Motion: Ao carregar: nada. Na rolagem: o traço SVG se desenha conforme o progresso da rolagem (`stroke-dasharray`/`dashoffset` ligado ao scroll); 313 elementos mudam entre 2 posições de scroll; camadas sticky. No hover: nada na demo (só os botões de código da doc). Cursor: padrão.
- Why: é o mais "award" e já usa a nossa cor. O traço que se desenha vira a linha do tempo do prazo: os marcos ("Plano aprovado", "Textos e fotos", "Site no ar — 2 a 6 semanas"; no SEO "Semanas / Meses / Depois") ficam ao longo do caminho e aparecem quando o traço passa por eles. Combina com o "C crescente" do logo (linha que sobe). Um caminho mais reto e ascendente evita os laços decorativos.
- Build from: premium section Skiper UI — código do skiper19 via shadcn CLI (https://skiper-ui.com/v1/skiper19), com o path redesenhado e os marcos de texto adicionados.

### Candidate 7 — ManyPixels "How we work" ("Design made easy, from brief to delivery")
- Screenshot: screenshots/r6-svc-preco-7.png (+ r6-svc-preco-7.webm)
- Live: https://www.manypixels.co/#:~:text=Design%20made%20easy — selector `section.section_howwework` (componente `div.howwework_component`)
- Layout: contido 1180 px. 3 cards numerados (01–03) em linha, cada um com um mock de UI no topo (upload, avatares + badge "Ongoing", caixa de comentário, cada um com botão pill), título e texto. Um 4º card largo fecha a linha do tempo: "04 Files are delivered", texto à esquerda e ícones dos formatos + "Download" à direita. 1,09 viewport. Em 375 os cards viram um slider horizontal (cards fora do canvas em x 410/740/1040).
- Motion: Ao carregar: nada na seção. Na rolagem: GSAP + ScrollTrigger carregados; ~10 elementos dos mocks mudam ao entrar. Os mocks têm marquees em loop (`marquee-horizontal`, `marquee-vertical`), como as fileiras de ícones correndo. No hover: nenhuma mudança detectada. Cursor: padrão.
- Why: 3 passos + 1 card largo final é a estrutura certa para apps e web. Os passos de prazo vêm primeiro (01 Escopo na 1ª semana, 02 Construção em PRs, 03 Revisão) e o card largo vira "04 Handoff: o código é seu": README, componentes documentados, variáveis de ambiente, domínio e contas no seu nome, com os "formatos" trocados por ícones (GitHub, domínio, Google). Junta prazo e posse numa leitura só.
- Build from: reverse-engineer (reanimate) as entradas por ScrollTrigger e os marquees dos mocks a partir de https://www.manypixels.co. Layout com shadcn Card. Em 375, a versão slider usa o shadcn/ui Carousel, com timing e tamanhos tirados da referência.

## Pool
- 1 — PostHog "Pricing calculator" — https://posthog.com/pricing#calculator — (screenshot removido) — estimador com sliders e total ao vivo; saiu na rodada de substituição (7.75: inventa lógica de cálculo e sugere preço).
- 2 — Supabase "How compute pricing works" — https://supabase.com/pricing#addon-compute — (screenshot removido) — passos "1. Escolha o plano / 2. Configure" com estimativa mensal ao lado; mesma ideia do PostHog, mais sóbrio.
- 4 — Stripe Atlas "O que está incluído" — https://stripe.com/br/atlas — (screenshot removido) — 3 colunas com checklist; claro, mas genérico.
- 5 — ONCE / Campfire hero "…And you get the code, too." — https://once.com/campfire — (screenshot removido) — frase de posse em serifa grande + card "What's included?" (código aberto, você hospeda); ótima ideia de copy para "fica no seu nome", quase sem motion (só zoom-in nas imagens).
- 6 — Designjoy "The way design should've been done" — https://www.designjoy.co — (screenshot removido) — 3 cards coloridos Subscribe/Request/Receive ("em até 2 dias úteis"); mesmo site do 16.
- 8 — Mercury "You're creating something to stand the test of time" — https://mercury.com — (screenshot removido) — faixa de números grandes com divisores; serve para "garantia/confiança", fraco para prazo e preço.
- 9 — Clerk "Full price breakdown" — https://clerk.com/pricing — (screenshot removido) — tabela comparativa escura com faixas por volume; pesada demais para o nosso conteúdo.
- 11 — Morphin "Stacked Scroll Cards with 3D Tilt" — https://morphin.dev/components/stacked-scroll-cards-with-3d-tilt-animation-react-gsap — (screenshot removido) — cards que empilham com tilt na rolagem (demo "What kind of website do you need"); premium, poderia levar um fator de preço por card.
- 12 — Ramp "See recommendations for your business" — https://ramp.com — (screenshot removido) — campo + chips de escolha + CTA sobre fundo de linhas; formato "diga o que precisa e receba orçamento".
- 13 — Plausible "Traffic based plans that match your growth" — https://plausible.io/#pricing — (screenshot removido) — slider único que muda os planos; muito SaaS.
- 15 — Skiper UI "Timeline Calendar" (skiper74) — https://skiper-ui.com/v1/skiper74 — (screenshot removido) — lista por dia com checkboxes; serviria para um "calendário de semanas", mas visualmente simples.
