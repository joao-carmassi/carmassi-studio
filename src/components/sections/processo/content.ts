// Home "Como funciona" copy, per locale. DRAFT: steps and timeframes to confirm with the client (blueprint "processo").
// Kept here (not in a collection) because the base build has no home-process entry; the integrator may move it to ui.*.json.
import type { Lang } from '@/i18n/routes';
import type { ProcessStep } from './ProcessoTrack';
import type { ProcessVisualCopy } from './ProcessoVisuals';

export interface ProcessoContent {
  titleLines: string[];
  steps: ProcessStep[];
  receiveTitle: string;
  receive: string[];
  note: string;
  cta: string;
  ghost: string;
  /** Mock UI text in the step visuals (illustrative, DRAFT). svc-processo reuses it. */
  visuals: ProcessVisualCopy;
}

export const processoContent: Record<Lang, ProcessoContent> = {
  pt: {
    titleLines: ['Do primeiro oi', 'ao site', 'no ar'],
    steps: [
      { name: 'Conversa', time: 'Dia 1', text: 'Você conta o problema, sem formulário longo.' },
      { name: 'Plano e orçamento', time: 'Até 3 dias úteis', text: 'Escopo, páginas, palavras-chave e preço fechados antes de começar.' },
      { name: 'Construção', time: '2 a 6 semanas, conforme o escopo', text: 'Layout e código feitos aqui, com link de prévia para você acompanhar.' },
      { name: 'Lançamento e medição', time: '30 dias de acompanhamento', text: 'Site no ar, Search Console configurado, ajustes depois do lançamento.' },
    ],
    receiveTitle: 'O que você recebe',
    receive: [
      'Site no seu domínio e no seu nome',
      'Código no seu repositório',
      'Google Search Console e Analytics configurados',
      'Textos em até 3 idiomas',
      'Ajustes e manutenção continuam com a gente',
    ],
    note: 'Não fazemos loja virtual. Se você vende produto online, indicamos quem faz.',
    cta: 'Começar pela conversa',
    ghost: 'Processo',
    visuals: {
      chat: {
        contact: 'Carmassi Studio',
        status: 'online',
        messages: [
          { from: 'client', text: 'Oi! Meu site não aparece no Google.' },
          { from: 'studio', text: 'Oi, Ana! Qual é o site e o que você quer que ele faça?' },
          { from: 'client', text: 'É a pousada. As reservas chegam só pelo Instagram.' },
          { from: 'studio', text: 'Entendi. Te mando o plano até quinta.' },
        ],
      },
      plan: {
        title: 'Plano · Pousada',
        budget: 'Onde vai o orçamento',
        parts: ['Design', 'Desenvolvimento', 'SEO', 'Textos'],
        timeline: 'Cronograma',
        phases: ['Conversa', 'Layout', 'Código', 'Lançamento'],
        closed: 'Escopo fechado',
      },
      build: { url: 'previa.carmassi.studio/pousada', preview: 'Prévia atualizada' },
      launch: { clicks: 'Cliques no Google', growth: 'Search Console', months: ['Mês 1', 'Mês 2', 'Mês 3'], scores: ['Desempenho', 'Acessib.', 'Boas práticas', 'SEO'] },
    },
  },
  en: {
    titleLines: ['From the first hello', 'to the site', 'going live'],
    steps: [
      { name: 'Conversation', time: 'Day 1', text: 'You tell us the problem, no long form.' },
      { name: 'Plan and quote', time: 'Up to 3 business days', text: 'Scope, pages, keywords and price agreed before we start.' },
      { name: 'Build', time: '2 to 6 weeks, depending on scope', text: 'Design and code made in-house, with a preview link so you can follow along.' },
      { name: 'Launch and measurement', time: '30 days of follow-up', text: 'Site live, Search Console set up, tweaks after launch.' },
    ],
    receiveTitle: 'What you get',
    receive: [
      'A site on your domain, in your name',
      'The code in your repository',
      'Google Search Console and Analytics set up',
      'Copy in up to 3 languages',
      'Tweaks and maintenance stay with us',
    ],
    note: 'We don’t build online stores. If you sell products online, we’ll point you to someone who does.',
    cta: 'Start with a conversation',
    ghost: 'Process',
    visuals: {
      chat: {
        contact: 'Carmassi Studio',
        status: 'online',
        messages: [
          { from: 'client', text: 'Hi! My site doesn’t show up on Google.' },
          { from: 'studio', text: 'Hi, Ana! What’s the site and what should it do?' },
          { from: 'client', text: 'It’s the inn. Bookings only come through Instagram.' },
          { from: 'studio', text: 'Got it. I’ll send you the plan by Thursday.' },
        ],
      },
      plan: {
        title: 'Plan · Inn',
        budget: 'Where the budget goes',
        parts: ['Design', 'Development', 'SEO', 'Copy'],
        timeline: 'Timeline',
        phases: ['Conversation', 'Layout', 'Code', 'Launch'],
        closed: 'Scope agreed',
      },
      build: { url: 'preview.carmassi.studio/inn', preview: 'Preview updated' },
      launch: { clicks: 'Clicks from Google', growth: 'Search Console', months: ['Month 1', 'Month 2', 'Month 3'], scores: ['Performance', 'Access.', 'Best practices', 'SEO'] },
    },
  },
  es: {
    titleLines: ['Del primer hola', 'al sitio', 'en línea'],
    steps: [
      { name: 'Conversación', time: 'Día 1', text: 'Nos cuentas el problema, sin formularios largos.' },
      { name: 'Plan y presupuesto', time: 'Hasta 3 días hábiles', text: 'Alcance, páginas, palabras clave y precio cerrados antes de empezar.' },
      { name: 'Construcción', time: '2 a 6 semanas, según el alcance', text: 'Diseño y código hechos aquí, con enlace de vista previa para que lo sigas.' },
      { name: 'Lanzamiento y medición', time: '30 días de seguimiento', text: 'Sitio en línea, Search Console configurado, ajustes después del lanzamiento.' },
    ],
    receiveTitle: 'Lo que recibes',
    receive: [
      'Sitio en tu dominio y a tu nombre',
      'Código en tu repositorio',
      'Google Search Console y Analytics configurados',
      'Textos en hasta 3 idiomas',
      'Ajustes y mantenimiento siguen con nosotros',
    ],
    note: 'No hacemos tiendas online. Si vendes productos en línea, te recomendamos a quien las hace.',
    cta: 'Empezar por la conversación',
    ghost: 'Proceso',
    visuals: {
      chat: {
        contact: 'Carmassi Studio',
        status: 'en línea',
        messages: [
          { from: 'client', text: '¡Hola! Mi sitio no aparece en Google.' },
          { from: 'studio', text: '¡Hola, Ana! ¿Cuál es el sitio y qué quieres que haga?' },
          { from: 'client', text: 'Es la posada. Las reservas llegan solo por Instagram.' },
          { from: 'studio', text: 'Entendido. Te mando el plan el jueves.' },
        ],
      },
      plan: {
        title: 'Plan · Posada',
        budget: 'A dónde va el presupuesto',
        parts: ['Diseño', 'Desarrollo', 'SEO', 'Textos'],
        timeline: 'Cronograma',
        phases: ['Conversación', 'Diseño', 'Código', 'Lanzamiento'],
        closed: 'Alcance cerrado',
      },
      build: { url: 'vista.carmassi.studio/posada', preview: 'Vista previa actualizada' },
      launch: { clicks: 'Clics desde Google', growth: 'Search Console', months: ['Mes 1', 'Mes 2', 'Mes 3'], scores: ['Rendimiento', 'Accesib.', 'Buenas prácticas', 'SEO'] },
    },
  },
};
