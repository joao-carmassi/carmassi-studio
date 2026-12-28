// svc-entenda copy: section title/intro and the short mock-UI labels, per language.
// draft: every string here is a first draft (round 6), to review with the person.
import type { Lang } from '@/i18n/routes';

export type ServiceKey = 'web' | 'apps' | 'seo';

/** One mock-UI per deliverable (= one H2 of the "recebe" part), same order as `deliverables`.
 *  Unused for now: states (kept for the next remap). */
export const kinds = {
  // Layout sob medida, Rápido no celular, Contato a um toque, Páginas, Textos e fotos, Domínio/código/contas
  web: ['niches', 'speed', 'site', 'pages', 'content', 'owner'],
  // Telas + API, Dashboard, Design system, Mapas, Stack/a11y/perf, Código no repositório
  apps: ['split', 'dashboard', 'library', 'map', 'stack', 'repo'],
  // Auditoria + técnico, Palavras-chave + páginas, SEO local, Plano + relatório
  seo: ['pillars', 'serp', 'local', 'plan'],
} as const satisfies Record<ServiceKey, readonly VisualKind[]>;

export type VisualKind = keyof VisualCopy;


export const header = {
  pt: { title: 'O que você recebe.', nav: 'Entregas' },
  en: { title: 'What you get.', nav: 'Deliverables' },
  es: { title: 'Lo que recibes.', nav: 'Entregas' },
} satisfies Record<Lang, { title: string; nav: string }>;

export interface VisualCopy {
  site: { url: string; cta: string; notice: string; message: string };
  pages: { home: string; main: string[]; extra: string[]; caption: string };
  niches: { inn: string; dates: string; guests: string; send: string; food: string; open: string; clinic: string; book: string };
  speed: { title: string; device: string; metrics: string[] };
  content: { title: string; questions: string[]; answered: string };
  split: { back: string; front: string; request: string; status: string };
  stack: { a11y: string; perf: string };
  states: { loading: string; empty: string; emptyText: string; error: string; retry: string; denied: string };
  dashboard: { title: string; filter: string; rows: string };
  library: { tokens: string; button: string; variants: string[] };
  serp: { query: string; title: string; url: string; tag: string };
  pillars: { tech: string; checks: string[]; content: string; local: string };
  plan: { steps: string[]; clicks: string };
  owner: OwnerCopy;
  repo: OwnerCopy;
  map: MapCopy;
  local: MapCopy;
}

/** Owner mock-UI (web domain, apps repo): a card of assets, each marked as yours. */
export interface OwnerCopy { title: string; rows: [string, string][]; badge: string }
/** Map mock-UI (apps interactive map, SEO local): pins on a grid + the selected place's card. */
export interface MapCopy { search: string; name: string; meta: string; actions: string[] }

export const visuals: Record<Lang, VisualCopy> = {
  pt: {
    site: { url: 'seunegocio.com.br', cta: 'Chamar no WhatsApp', notice: 'Nova conversa', message: 'Oi! Vi o site e quero reservar.' },
    pages: { home: 'Home', main: ['Serviços', 'Sobre', 'Contato'], extra: ['Galeria', 'FAQ', 'Blog'], caption: '4 a 10 páginas' },
    niches: { inn: 'Pousada', dates: '12 – 14 mar', guests: '2 hóspedes', send: 'Enviar no WhatsApp', food: 'Restaurante', open: 'Aberto hoje · 11h–23h', clinic: 'Consultório', book: 'Agendar' },
    speed: { title: 'Desempenho', device: 'Celular · 4G', metrics: ['Carregamento', 'Estabilidade', 'Resposta'] },
    content: { title: 'O site responde', questions: ['Quanto custa?', 'Onde fica?', 'Aceita pet?', 'Tem estacionamento?'], answered: 'respondidas' },
    split: { back: 'Back-end', front: 'Front-end', request: 'GET /api/pedidos', status: '200 OK' },
    stack: { a11y: 'WCAG AA', perf: 'LCP 1,1 s' },
    states: { loading: 'Carregando', empty: 'Vazio', emptyText: 'Nada por aqui ainda', error: 'Erro', retry: 'Tentar de novo', denied: 'Sem permissão' },
    dashboard: { title: 'Pedidos', filter: '?status=ativo', rows: '1.000 linhas · 8 na tela' },
    library: { tokens: 'Tokens', button: 'Botão', variants: ['Padrão', 'Carregando', 'Desabilitado', 'Erro'] },
    serp: { query: 'pousada em são bento do sapucaí', title: 'Pousada na Serra · Reserve direto', url: 'seunegocio.com.br', tag: 'Orgânico · sem custo por clique' },
    pillars: { tech: 'Técnico', checks: ['Indexada', 'Sitemap', 'Dados estruturados'], content: 'Conteúdo', local: 'Local' },
    plan: { steps: ['Diagnóstico', 'Plano', 'Execução', 'Medição'], clicks: 'Cliques no Search Console' },
    owner: { title: 'No seu nome', rows: [['Domínio', 'seunegocio.com.br'], ['Código', 'repositório do site'], ['Hospedagem', 'conta da empresa'], ['Google', 'Perfil e Search Console']], badge: 'Titular: você' },
    repo: { title: 'github.com/seu-time/app', rows: [['Repositório', 'na sua organização'], ['README', 'como rodar e publicar'], ['Componentes', 'documentados'], ['Pull requests', 'revisados pelo seu time']], badge: 'Acesso: seu time' },
    map: { search: 'Filtrar por região', name: 'Unidade Centro', meta: '12 pedidos ativos · 1,2 km', actions: ['Detalhes', 'Rota'] },
    local: { search: 'pousada perto de mim', name: 'Pousada na Serra', meta: '★ 4,9 · 128 avaliações', actions: ['Ligar', 'Como chegar', 'Site'] },
  },
  en: {
    site: { url: 'yourbusiness.com', cta: 'Message on WhatsApp', notice: 'New chat', message: 'Hi! Saw the site, want to book.' },
    pages: { home: 'Home', main: ['Services', 'About', 'Contact'], extra: ['Gallery', 'FAQ', 'Blog'], caption: '4 to 10 pages' },
    niches: { inn: 'Guesthouse', dates: 'Mar 12 – 14', guests: '2 guests', send: 'Send on WhatsApp', food: 'Restaurant', open: 'Open today · 11am–11pm', clinic: 'Practice', book: 'Book' },
    speed: { title: 'Performance', device: 'Mobile · 4G', metrics: ['Loading', 'Stability', 'Response'] },
    content: { title: 'The site answers', questions: ['How much?', 'Where is it?', 'Pets allowed?', 'Is there parking?'], answered: 'answered' },
    split: { back: 'Back-end', front: 'Front-end', request: 'GET /api/orders', status: '200 OK' },
    stack: { a11y: 'WCAG AA', perf: 'LCP 1.1 s' },
    states: { loading: 'Loading', empty: 'Empty', emptyText: 'Nothing here yet', error: 'Error', retry: 'Try again', denied: 'No access' },
    dashboard: { title: 'Orders', filter: '?status=active', rows: '1,000 rows · 8 on screen' },
    library: { tokens: 'Tokens', button: 'Button', variants: ['Default', 'Loading', 'Disabled', 'Error'] },
    serp: { query: 'guesthouse in são bento do sapucaí', title: 'Mountain Guesthouse · Book direct', url: 'yourbusiness.com', tag: 'Organic · no cost per click' },
    pillars: { tech: 'Technical', checks: ['Indexed', 'Sitemap', 'Structured data'], content: 'Content', local: 'Local' },
    plan: { steps: ['Audit', 'Plan', 'Execution', 'Measurement'], clicks: 'Search Console clicks' },
    owner: { title: 'In your name', rows: [['Domain', 'yourbusiness.com'], ['Code', 'site repository'], ['Hosting', 'company account'], ['Google', 'Profile and Search Console']], badge: 'Owner: you' },
    repo: { title: 'github.com/your-team/app', rows: [['Repository', 'in your organization'], ['README', 'how to run and ship'], ['Components', 'documented'], ['Pull requests', 'reviewed by your team']], badge: 'Access: your team' },
    map: { search: 'Filter by region', name: 'Downtown branch', meta: '12 active orders · 0.7 mi', actions: ['Details', 'Route'] },
    local: { search: 'guesthouse near me', name: 'Mountain Guesthouse', meta: '★ 4.9 · 128 reviews', actions: ['Call', 'Directions', 'Website'] },
  },
  es: {
    site: { url: 'tunegocio.com', cta: 'Escribir por WhatsApp', notice: 'Nueva conversación', message: '¡Hola! Vi el sitio y quiero reservar.' },
    pages: { home: 'Inicio', main: ['Servicios', 'Nosotros', 'Contacto'], extra: ['Galería', 'FAQ', 'Blog'], caption: '4 a 10 páginas' },
    niches: { inn: 'Posada', dates: '12 – 14 mar', guests: '2 huéspedes', send: 'Enviar por WhatsApp', food: 'Restaurante', open: 'Abierto hoy · 11h–23h', clinic: 'Consultorio', book: 'Agendar' },
    speed: { title: 'Rendimiento', device: 'Móvil · 4G', metrics: ['Carga', 'Estabilidad', 'Respuesta'] },
    content: { title: 'El sitio responde', questions: ['¿Cuánto cuesta?', '¿Dónde queda?', '¿Aceptan mascotas?', '¿Hay estacionamiento?'], answered: 'respondidas' },
    split: { back: 'Back-end', front: 'Front-end', request: 'GET /api/pedidos', status: '200 OK' },
    stack: { a11y: 'WCAG AA', perf: 'LCP 1,1 s' },
    states: { loading: 'Cargando', empty: 'Vacío', emptyText: 'Nada por aquí todavía', error: 'Error', retry: 'Reintentar', denied: 'Sin permiso' },
    dashboard: { title: 'Pedidos', filter: '?status=activo', rows: '1.000 filas · 8 en pantalla' },
    library: { tokens: 'Tokens', button: 'Botón', variants: ['Normal', 'Cargando', 'Deshabilitado', 'Error'] },
    serp: { query: 'posada en são bento do sapucaí', title: 'Posada en la Sierra · Reserva directo', url: 'tunegocio.com', tag: 'Orgánico · sin costo por clic' },
    pillars: { tech: 'Técnico', checks: ['Indexada', 'Sitemap', 'Datos estructurados'], content: 'Contenido', local: 'Local' },
    plan: { steps: ['Diagnóstico', 'Plan', 'Ejecución', 'Medición'], clicks: 'Clics en Search Console' },
    owner: { title: 'A tu nombre', rows: [['Dominio', 'tunegocio.com'], ['Código', 'repositorio del sitio'], ['Hosting', 'cuenta de la empresa'], ['Google', 'Perfil y Search Console']], badge: 'Titular: tú' },
    repo: { title: 'github.com/tu-equipo/app', rows: [['Repositorio', 'en tu organización'], ['README', 'cómo ejecutar y publicar'], ['Componentes', 'documentados'], ['Pull requests', 'revisados por tu equipo']], badge: 'Acceso: tu equipo' },
    map: { search: 'Filtrar por región', name: 'Sucursal Centro', meta: '12 pedidos activos · 1,2 km', actions: ['Detalles', 'Ruta'] },
    local: { search: 'posada cerca de mí', name: 'Posada en la Sierra', meta: '★ 4,9 · 128 reseñas', actions: ['Llamar', 'Cómo llegar', 'Sitio'] },
  },
};
