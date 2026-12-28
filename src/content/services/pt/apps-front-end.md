---
translationKey: "apps"
order: 3
name: "Apps front-end"
h1: "Desenvolvimento front-end para o seu produto."
h1Alt: "O app web do seu produto, ligado à sua API."
lead: "Interfaces em React e TypeScript para aplicativos web, dashboards e design systems. O back-end e a API são seus; a gente faz as telas que o usuário usa."
problem: "API pronta e nenhuma tela, ou uma interface que trava."
outcome: "App web rápido, acessível e com o código no seu repositório."
chips:
  - "React"
  - "TypeScript"
  - "Dashboards"
  - "Design system"
segments:
  - "Startups"
  - "SaaS B2B"
  - "Agências"
  - "Times de produto"
keywordH2:
  - "Desenvolvimento front-end: o que entregamos"
  - "Aplicativo web em React, do protótipo ao código no seu repositório"
symptomsTitle: "Você reconhece algum destes?"
symptoms:
  - quote: "Temos a API, falta a interface."
    solution: "Front-end em React e TypeScript ligado à sua API, com carregamento, erro e tela vazia tratados."
  - quote: "O dashboard trava quando entra muito dado."
    solution: "Tabelas com paginação ou virtualização e gráficos que continuam leves com milhares de linhas."
  - quote: "Cada tela tem um botão diferente."
    solution: "Design system e biblioteca de componentes para o produto falar uma língua só."
  - quote: "O time de back-end está fazendo tela no improviso."
    solution: "Um desenvolvedor front-end cuidando da interface enquanto o seu time cuida da API."
  - quote: "Precisamos de uma demo para investidor ou cliente."
    solution: "Protótipo navegável em React, com dados de exemplo, escrito para virar o produto depois."
deliverables:
  - title: "Telas em React e TypeScript ligadas à sua API"
    text: "Login, listas, formulários e fluxos completos sobre a sua API REST ou GraphQL, com os estados de carregamento, erro e vazio."
  - title: "Dashboard em React com muito dado"
    text: "Tabelas com filtro, ordenação e paginação, e gráficos que não travam com milhares de linhas."
  - title: "Design system e biblioteca de componentes"
    text: "Tokens de cor e tipografia, componentes com variantes e documentação, no padrão da Prisma UI, nossa biblioteca open source."
  - title: "Mapas e interfaces interativas"
    text: "Mapas com filtro, busca e rota, e telas com animação que funcionam no toque e no 4G."
  - title: "Acessibilidade e performance medidas"
    text: "Teclado, leitor de tela, contraste e Core Web Vitals verificados antes de cada entrega."
  - title: "Código no seu repositório, com handoff"
    text: "Commits no repositório do seu time desde o primeiro dia, README, componentes documentados e uma conversa de passagem."
processTitle: "Como entramos no seu produto"
steps:
  - name: "Conversa técnica"
    time: "Dia 1"
    text: "Entendemos o produto, a API, o design e quem vai manter o código."
  - name: "Escopo das telas"
    time: "Até 1 semana"
    text: "Telas, estados, integrações e prioridades listados antes de começar."
  - name: "Sprints com prévia"
    time: "A cada 1 a 2 semanas"
    text: "Cada entrega sobe num link de prévia para o time testar e comentar."
  - name: "Entrega e handoff"
    time: "No fim do escopo"
    text: "Código revisado e documentado no seu repositório, e passagem para o time."
casesTitle: "Produtos que ganharam interface"
faqTitle: "Perguntas sobre desenvolvimento front-end"
faq:
  - q: "O que faz um desenvolvedor front-end?"
    a: "Constrói a parte do sistema que roda no navegador: telas, formulários, navegação e a ligação com a API. O back-end guarda os dados e as regras; o front-end mostra esses dados e deixa o usuário agir sobre eles."
  - q: "Vocês fazem o back-end também?"
    a: "Não. A gente faz só o front-end e se liga à API do seu time ou ao back-end que vocês já usam. Se a API ainda não existe, combinamos o contrato com quem vai construí-la."
  - q: "Quais tecnologias vocês usam no front-end?"
    a: "React e TypeScript na base, com Next.js ou Astro conforme o projeto, Tailwind CSS no estilo e Radix UI ou shadcn/ui nos componentes acessíveis. Se o seu time já usa outra stack, avaliamos juntos."
  - q: "Quanto custa contratar um desenvolvedor front-end?"
    a: "Depende do número de telas, da complexidade dos estados e integrações e de já existir um design pronto. Cobramos por escopo fechado ou por sprint, com o valor combinado antes de começar."
  - q: "Quanto tempo leva o front-end de um aplicativo web?"
    a: "O prazo sai do escopo: na primeira semana listamos telas e estados, e o cronograma vem daí, com prévias a cada 1 ou 2 semanas."
  - q: "Vocês trabalham com o nosso design e o nosso time?"
    a: "Sim. Seguimos o Figma e o design system de vocês, ou criamos um, e trabalhamos no repositório do time com pull requests que dá para revisar."
  - q: "O código fica com a gente?"
    a: "Fica. Tudo vai para o seu repositório desde o primeiro commit, sem depender de ferramenta ou conta nossa."
  - q: "Assinam NDA?"
    a: "Sim, antes de ver o produto."
relatedCases:
  - "prisma-ui"
  - "mapa-turistico-sao-bento"
  - "portfolio"
relatedPosts: []
# draft: svc-escolha comparison (written by us, to review with the client)
comparacao:
  criteria:
    - "Começa em dias"
    - "Código no seu repositório"
    - "Prévias frequentes"
    - "Conversa direta com quem programa"
    - "Fica no time depois"
  options:
    - name: "Carmassi Studio"
      text: "Estúdio pequeno de front-end: React e TypeScript no seu repositório, com prévia a cada 1 ou 2 semanas."
      cells:
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "partial", note: "por sprint, se quiser" }
    - name: "Freelancer avulso"
      text: "Rápido de contratar e bom para tarefas soltas. A qualidade e a disponibilidade variam muito."
      cells:
        - { v: "yes" }
        - { v: "partial", note: "combine antes" }
        - { v: "partial", note: "depende da pessoa" }
        - { v: "yes" }
        - { v: "partial", note: "se tiver agenda" }
    - name: "Contratar CLT"
      text: "Alguém do time, com contexto do produto todo dia. Leva tempo para achar e tem custo fixo."
      cells:
        - { v: "no", note: "semanas ou meses de seleção" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
    - name: "Agência"
      text: "Time grande e vários serviços juntos. Bom para escopo amplo, mais lento para começar."
      cells:
        - { v: "partial", note: "depois do comercial" }
        - { v: "partial", note: "às vezes no repositório dela" }
        - { v: "yes" }
        - { v: "no", note: "passa pelo gerente de projeto" }
        - { v: "partial", note: "contrato de manutenção" }
draft: true
---


<!-- guia:entenda -->

## O que é desenvolvimento front-end, e quando é só isso que você precisa

Todo aplicativo web tem duas metades. O back-end guarda os dados, aplica as regras e expõe uma API. O front-end é o que roda no navegador: as telas, os formulários, a navegação e cada clique que vira uma chamada para essa API. Desenvolvimento front-end é construir essa segunda metade.

Contratar só o front-end faz sentido quando a outra metade já tem dono. Os casos mais comuns:

- **Startup com back-end pronto e nenhuma tela.** O time técnico construiu a API e precisa de alguém dedicado à interface.
- **SaaS B2B com interface antiga.** O produto funciona, mas a tela trava, cada página tem um estilo e ninguém quer mexer.
- **Agência com projeto de produto.** O design está no Figma e falta quem transforme em código que se mantém.
- **Demo para investidor ou cliente.** Um protótipo navegável, com dados de exemplo, que pode virar o produto depois.

Se o que você precisa é um site para apresentar a empresa e receber contatos, o caminho é outro: veja [criação de sites](/servicos/desenvolvimento-web). Esta página é sobre interfaces de produto.

## A stack: React, TypeScript e Tailwind

A base é **React com TypeScript**. React porque é a biblioteca de interface mais usada no mercado, então o seu time encontra gente para manter o código depois. TypeScript porque os tipos pegam erro antes de chegar ao usuário e deixam claro o formato de cada dado que vem da API.

Em volta disso entra o que o projeto pedir: **Next.js** quando há rotas, renderização no servidor ou páginas públicas que precisam ser indexadas; **Astro** quando a maior parte é conteúdo com algumas partes interativas; uma SPA simples com Vite quando tudo fica atrás de login. O estilo vai em **Tailwind CSS**, e os componentes de base (menus, diálogos, abas, seletores) saem de **Radix UI** ou **shadcn/ui**, que já resolvem teclado e foco.

### Acessibilidade

Acessibilidade entra desde a primeira tela, não no fim. Na prática: todo fluxo funciona só com teclado, o foco é visível, os campos têm rótulo, as mensagens de erro são lidas pelo leitor de tela e o contraste das cores passa no WCAG AA. Isso ajuda quem precisa e também quem usa o produto oito horas por dia e quer atalhos.

### Performance

Uma interface lenta parece quebrada. Medimos o tempo de carga e os Core Web Vitals em cada entrega, dividimos o código por rota para o usuário baixar só o que vai usar e cuidamos de imagens, fontes e da quantidade de JavaScript na primeira tela.

## Trabalhando com o seu back-end e a sua API

O front-end é tão bom quanto a conversa com a API. Antes de escrever tela, a gente lê a documentação (OpenAPI, Swagger, GraphQL ou uma coleção do Postman) e combina com o seu time o formato das respostas, os erros e a autenticação.

Cada tela é pensada com todos os estados, não só o caminho feliz: carregando, vazio, erro, sem permissão, sessão expirada. São esses estados que separam um app que parece pronto de um que parece demo. Para dados que mudam, usamos cache e revalidação (com bibliotecas como TanStack Query), para a tela não piscar nem buscar a mesma coisa duas vezes.

Se a API ainda não existe, trabalhamos sobre um contrato combinado e dados simulados. Back-end e front-end andam em paralelo e se encontram no meio.

## Dashboard em React: tabelas, gráficos e muito dado

Dashboard é onde a interface mais costuma travar. Mil linhas renderizadas de uma vez deixam qualquer navegador lento. Por isso as tabelas usam paginação no servidor ou virtualização (só as linhas visíveis existem na tela), filtros e ordenação que não recarregam a página e gráficos que redesenham só o que mudou.

Também tratamos o que o usuário de dashboard espera: filtros que ficam na URL para compartilhar a mesma visão, exportação quando faz sentido e um layout que funciona num notebook pequeno, não só num monitor grande.

## Design system e biblioteca de componentes

Quando cada tela tem um botão diferente, o problema não é só visual, é de manutenção: cada mudança vira dez mudanças. Um design system resolve isso com uma fonte só para cores, tipografia, espaçamentos e componentes.

A gente monta ou organiza o seu: tokens de design, componentes com variantes e estados (carregando, desabilitado, erro) e uma documentação que o time consulta antes de criar algo novo. Fazemos isso também no que é nosso: a [Prisma UI](/cases/prisma-ui) é uma biblioteca de componentes React open source, com 13 componentes tipados em TypeScript que entram em qualquer projeto shadcn/ui pela CLI.


<!-- guia:preco -->

## Código no seu repositório: handoff sem dependência

O código é seu desde o primeiro commit. Trabalhamos no repositório do seu time, em branches com pull requests que dá para revisar, seguindo o padrão de lint e formatação que vocês já usam.

No fim do escopo, o handoff inclui:

- README com como rodar, testar e publicar o projeto;
- componentes documentados e organizados por pasta;
- variáveis de ambiente e integrações listadas;
- uma conversa de passagem com quem vai manter o código.

Nada fica preso a conta, ferramenta ou servidor nosso.

## Quanto custa e quanto tempo leva

Não existe preço de tabela para front-end, porque o trabalho muda muito de um produto para outro. O que define o valor e o prazo:

- **Número de telas e de estados.** Uma lista com filtro, edição e permissões dá bem mais trabalho que uma tela estática.
- **Integrações.** Quantos endpoints, autenticação, pagamentos, mapas, upload de arquivos.
- **Design.** Com Figma pronto, o trabalho é implementar; sem design, entra criar as telas e o design system.
- **Qualidade da API.** Uma API documentada e estável acelera tudo; uma API que muda toda semana, não.

Cobramos por **escopo fechado** (telas definidas, valor e prazo fixos) ou **por sprint** (um período de trabalho com prioridades revistas a cada entrega). O escopo das telas sai na primeira semana, e o orçamento vem dele.

<!-- confirmar: faixa de preço ou valor de sprint, se quiser publicar algum número -->


<!-- guia:escolha -->

## Como contratar um desenvolvedor front-end freelancer

Contratar um desenvolvedor front-end freelancer ou um estúdio pequeno costuma ser mais rápido que abrir uma vaga, e faz sentido para um projeto com começo e fim ou para reforçar o time num momento de pressa. Antes de fechar, vale checar:

1. **Projetos no ar.** Abra os links, teste no celular, navegue com o teclado.
2. **Código.** Peça um repositório ou uma biblioteca pública para ver como a pessoa organiza componentes.
3. **Conversa técnica.** Quem faz bom front-end pergunta sobre a API, os estados de erro e quem vai manter o código.
4. **Como o código chega até você.** No seu repositório desde o início, não num arquivo zipado no fim.
5. **Ritmo de entrega.** Prévias frequentes num link valem mais que um grande lançamento no fim.

<!-- confirmar: como apresentar o estúdio (uma pessoa ou time) e se o nome do João entra no parágrafo abaixo -->

Por trás do Carmassi Studio está um desenvolvedor front-end que trabalha com React, TypeScript, Astro e Tailwind no dia a dia. Dá para ver o trabalho nos cases do [Mapa Turístico de São Bento do Sapucaí](/cases/mapa-turistico-sao-bento), um mapa interativo com mais de 40 lugares que funciona no celular sem app, e da [Prisma UI](/cases/prisma-ui).

Tem uma API esperando interface ou um produto que precisa de um front-end melhor? [Conte o que você tem hoje](/contato) e a gente responde com os próximos passos.
