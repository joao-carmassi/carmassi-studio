import type { Lang } from '@/i18n/routes';

// Sobre historia copy. DRAFT (blueprint "sobre-historia", based on the owner's portfolio about.json / stack / certificates)
// — review with the client. First person (João). Studio start year not stated: [confirmar].
// `srText` and `play` come from the portfolio (about.json, videos.profissional). Video files: public/about/profissional-{lang}.{mp4,jpg}.
// Needs integrator: move into ui.{pt,en,es}.json (key `aboutStory`).
export interface AboutStoryCopy {
  eyebrow: string;
  title: string;
  paras: string[];
  prisma: string;
  langsLabel: string;
  langs: string[];
  stackLabel: string;
  stack: string;
  videoTitle: string;
  play: string;
  close: string;
  srText: string;
}

export const prismaUrl = 'https://github.com/joao-carmassi/prisma-ui';

export const aboutStoryCopy: Record<Lang, AboutStoryCopy> = {
  "pt": {
    "eyebrow": "Sobre mim",
    "title": "Antes do código, a conversa",
    "paras": [
      "Eu faço o layout e escrevo o código do seu site. Nada de tema pronto: cada página nasce do seu negócio, e é a mesma pessoa que desenha e programa.",
      "Antes de abrir o editor, a gente conversa: qual problema o site precisa resolver, quem procura você no Google, por onde o cliente chega. O escopo e o preço ficam combinados antes, e o SEO entra desde o primeiro dia.",
      "Trabalho 100% remoto, de São Bento do Sapucaí (SP), na Serra da Mantiqueira, onde ficam vários dos meus clientes, como o Refúgio da Pedra, o Sabor com Arte e o Mapa Turístico de São Bento. Atendo em português, inglês e espanhol.",
      "Fora dos clientes, mantenho a Prisma UI, uma biblioteca de componentes React de código aberto, com 13 componentes."
    ],
    "prisma": "Ver a Prisma UI no GitHub",
    "langsLabel": "Idiomas",
    "langs": [
      "Português nativo",
      "English, C1 (Michigan MET)",
      "Español, B2 (SIELE)"
    ],
    "stackLabel": "Stack",
    "videoTitle": "O que eu construo",
    "play": "Assistir",
    "close": "Fechar vídeo",
    "srText": "Animação de cerca de 26 segundos em tons neutros, com fotos coloridas e trilha sonora. Abre e fecha com o monograma JC de João Carmassi. Um rascunho à mão vira um site de verdade, com a frase \"do rascunho até o ar\". Um componente TypeScript se escreve sozinho e aparecem os ícones da stack: Next.js, React, TypeScript, Tailwind, Astro, GSAP, React Query, Zustand e Git. A câmera atravessa quatro tipos de projeto, com os sites reais: sites institucionais (Refúgio da Pedra, Dr. Jean Almeida), e-commerce (Loja do VRF), mapas interativos (Mapa Turístico de São Bento) e SaaS e dashboards (Quotation Factory, Higgx). Depois vêm uma curva de animação com GSAP e um botão da Prisma UI, e, em \"SEO desde o primeiro dia\", um resultado de busca sobe para o primeiro lugar e quatro notas do Lighthouse chegam a 100. Fecha com João Carmassi, desenvolvedor front-end, e o convite \"me conta seu projeto\".",
    "stack": "Next.js · Astro · React · TypeScript · Tailwind · GSAP"
  },
  "en": {
    "eyebrow": "About me",
    "title": "Before the code, the conversation",
    "paras": [
      "I design the layout and write the code of your site. No ready-made theme: every page starts from your business, and the same person designs and programs it.",
      "Before opening the editor, we talk: what problem the site has to solve, who looks for you on Google, where customers come from. Scope and price are agreed first, and SEO starts on day one.",
      "I work 100% remote from São Bento do Sapucaí (SP), in the Serra da Mantiqueira, where several of my clients are, like Refúgio da Pedra, Sabor com Arte and the São Bento Tourist Map. I work in Portuguese, English and Spanish.",
      "Outside client work, I maintain Prisma UI, an open source React component library with 13 components."
    ],
    "prisma": "See Prisma UI on GitHub",
    "langsLabel": "Languages",
    "langs": [
      "Portuguese, native",
      "English, C1 (Michigan MET)",
      "Spanish, B2 (SIELE)"
    ],
    "stackLabel": "Stack",
    "videoTitle": "What I build",
    "play": "Watch",
    "close": "Close video",
    "srText": "A roughly 26-second animation in neutral tones, with color photos and a soundtrack. It opens and closes on João Carmassi's JC monogram. A hand-drawn sketch turns into a real website, reading \"from sketch to live\". A TypeScript component types itself out and the stack's icons appear: Next.js, React, TypeScript, Tailwind, Astro, GSAP, React Query, Zustand and Git. The camera flies through four kinds of project, shown with the real sites: business websites (Refúgio da Pedra, Dr. Jean Almeida), e-commerce (Loja do VRF), interactive maps (São Bento tourist map) and SaaS and dashboards (Quotation Factory, Higgx). Then a GSAP easing curve draws and a Prisma UI button is clicked, and under \"SEO from day one\" a search result climbs to first place while four Lighthouse scores fill to 100. It ends on João Carmassi, front-end developer, and \"tell me about your project\".",
    "stack": "Next.js · Astro · React · TypeScript · Tailwind · GSAP"
  },
  "es": {
    "eyebrow": "Sobre mí",
    "title": "Antes del código, la conversación",
    "paras": [
      "Yo diseño el layout y escribo el código de tu sitio. Nada de plantillas listas: cada página nace de tu negocio, y la misma persona diseña y programa.",
      "Antes de abrir el editor, conversamos: qué problema debe resolver el sitio, quién te busca en Google, por dónde llega el cliente. El alcance y el precio se acuerdan antes, y el SEO empieza desde el primer día.",
      "Trabajo 100% remoto desde São Bento do Sapucaí (SP), en la Serra da Mantiqueira, donde están varios de mis clientes, como Refúgio da Pedra, Sabor com Arte y el Mapa Turístico de São Bento. Atiendo en portugués, inglés y español.",
      "Fuera de los clientes, mantengo Prisma UI, una biblioteca de componentes React de código abierto, con 13 componentes."
    ],
    "prisma": "Ver Prisma UI en GitHub",
    "langsLabel": "Idiomas",
    "langs": [
      "Portugués nativo",
      "Inglés, C1 (Michigan MET)",
      "Español, B2 (SIELE)"
    ],
    "stackLabel": "Stack",
    "videoTitle": "Lo que construyo",
    "play": "Ver",
    "close": "Cerrar video",
    "srText": "Animación de unos 26 segundos en tonos neutros, con fotos a color y banda sonora. Abre y cierra con el monograma JC de João Carmassi. Un boceto a mano se convierte en un sitio real, con la frase \"del boceto a la web\". Un componente TypeScript se escribe solo y aparecen los íconos del stack: Next.js, React, TypeScript, Tailwind, Astro, GSAP, React Query, Zustand y Git. La cámara atraviesa cuatro tipos de proyecto, con los sitios reales: sitios institucionales (Refúgio da Pedra, Dr. Jean Almeida), e-commerce (Loja do VRF), mapas interactivos (Mapa Turístico de São Bento) y SaaS y dashboards (Quotation Factory, Higgx). Luego se dibuja una curva de animación con GSAP y se pulsa un botón de Prisma UI y, en \"SEO desde el primer día\", un resultado de búsqueda sube al primer puesto mientras cuatro notas de Lighthouse llegan a 100. Cierra con João Carmassi, desarrollador front-end, y \"cuéntame tu proyecto\".",
    "stack": "Next.js · Astro · React · TypeScript · Tailwind · GSAP"
  }
};
