import { useId } from 'react';

// Drawn covers for service deliverables (blueprint "Estilo das capas do blog", same spec as sobre-principios/PrincipleCover):
// single 1 px line over a visible 12-column grid, one lime accent per cover (var(--primary)), no text. Frame is CSS.

export const deliverableKinds = [
  'code', 'chat', 'map', 'dashboard', 'api', 'components', 'accessibility', 'repo', 'speed',
  'analytics', 'audit', 'search', 'pages', 'content', 'languages', 'report', 'maintenance', 'hosting', 'layout',
] as const;
export type DeliverableKind = (typeof deliverableKinds)[number];

// Keyword map, most specific first (pt/en/es, matched without accents). The deliverables copy changes often,
// so a cover is picked from what the item says, not from its position.
const rules: [DeliverableKind, RegExp][] = [
  ['code', /dados estruturados|datos estructurados|structured data|schema|sitemap|html semantico|semantic html|seo tecnico|technical seo/],
  ['chat', /whatsapp|reserva|pedido|agendamento|agendamiento|booking|order|appointment|\bchat\b|formulario|\bform\b/],
  ['map', /\bmapas?\b|\bmaps?\b|perfil (no|de|en) google|google profile|google business|negocio local|local business/],
  ['dashboard', /dashboard|tabelas?|tablas?|tables?|painel|panel/],
  ['api', /\bapi\b|integra|backend|webhook/],
  ['components', /componente|component|design system/],
  ['accessibility', /acessiv|acessibil|accesib|accessib|wcag|leitor de tela|screen reader/],
  ['repo', /repositorio|repository|github|\bgit\b|handoff|codigo|\bcode\b/],
  ['speed', /rapido|\bfast\b|speed|velocidade|velocidad|core web vitals|\b4g\b|performance|lighthouse/],
  ['analytics', /analytics|search console|\bga4\b|conversao|conversion|conversion/],
  ['audit', /auditoria|audit|diagnostic|correc|\bfixes\b/],
  ['search', /palavras?|palabras?|keyword|pesquisa|investigacion|research|busca|search|google/],
  ['pages', /\bpaginas\b|on-page|otimizacao|optimizacion|optimization|\bpages\b|sitemap visual|arquitetura|site structure|estrutura do site|estructura del sitio/],
  ['content', /blog|conteudo|contenido|content|artigo|articulo|article|\bposts?\b/],
  ['languages', /idioma|language|lingua|traduc|translat/],
  ['report', /relatorio|informe|report|mensal|monthly|metrica|metric|resultado/],
  ['maintenance', /manutencao|mantenimiento|maintenance|ajuste|tweak|suporte|soporte|support/],
  ['hosting', /dominio|domain|hospedagem|alojamiento|hosting|deploy|servidor|server|\bcdn\b/],
  ['layout', /layout|design|diseno|desenho|plantilla|sob medida|a medida|custom|pagina|page|site|tema|theme|landing/],
];

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const matches = (s: string) => rules.filter(([, re]) => re.test(plain(s))).map(([k]) => k);

/** One cover per deliverable: title keywords first, then text; a kind already used on the page is skipped when possible. */
export function pickKinds(items: { title: string; text: string }[]): DeliverableKind[] {
  const used = new Set<DeliverableKind>();
  return items.map(({ title, text }) => {
    const options = [...matches(title), ...matches(text)];
    const kind = options.find((k) => !used.has(k)) ?? options[0] ?? deliverableKinds.find((k) => !used.has(k)) ?? 'layout';
    used.add(kind);
    return kind;
  });
}

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, vectorEffect: 'non-scaling-stroke', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const main = { ...line, strokeOpacity: 0.55 };
const guide = { ...line, strokeOpacity: 0.14 };
const accent = { ...line, stroke: 'var(--primary)', strokeWidth: 1.5 };
const dot = { fill: 'var(--primary)', stroke: 'none' } as const;

function Grid() {
  return (
    <g {...guide}>
      {Array.from({ length: 13 }, (_, i) => (
        <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={900} />
      ))}
      <line x1={0} y1={450} x2={1200} y2={450} />
      <line x1={600} y1={0} x2={600} y2={900} />
    </g>
  );
}

/** Browser window frame used by several covers. */
function Window({ x = 330, y = 190, w = 540, h = 520 }: { x?: number; y?: number; w?: number; h?: number }) {
  return (
    <g {...main}>
      <rect x={x} y={y} width={w} height={h} rx={18} />
      <line x1={x} y1={y + 50} x2={x + w} y2={y + 50} />
      <circle cx={x + 30} cy={y + 25} r={6} />
      <circle cx={x + 52} cy={y + 25} r={6} />
      <circle cx={x + 74} cy={y + 25} r={6} />
    </g>
  );
}

function Art({ kind, hatch }: { kind: DeliverableKind; hatch: string }) {
  const fill = `url(#${hatch})`;
  switch (kind) {
    case 'layout':
      // A page wireframe: nav, hero, three columns; the hero block is the custom part, in lime.
      return (
        <g>
          <Window />
          <g {...main}>
            <line x1={370} y1={280} x2={470} y2={280} />
            <line x1={700} y1={280} x2={830} y2={280} strokeDasharray="2 10" />
            <rect x={370} y={540} width={140} height={130} rx={10} />
            <rect x={530} y={540} width={140} height={130} rx={10} />
            <rect x={690} y={540} width={140} height={130} rx={10} />
          </g>
          <rect x={370} y={310} width={460} height={200} rx={12} {...accent} fill={fill} />
        </g>
      );
    case 'speed':
      // A gauge whose needle sits in the green zone, over a fast load bar.
      return (
        <g>
          <g {...main}>
            <path d="M370 560 A230 230 0 0 1 830 560" />
            <path d="M420 560 A180 180 0 0 1 780 560" strokeDasharray="2 12" />
            <line x1={600} y1={330} x2={600} y2={350} />
            <line x1={437} y1={397} x2={451} y2={411} />
            <line x1={763} y1={397} x2={749} y2={411} />
            <circle cx={600} cy={560} r={14} />
            <rect x={370} y={640} width={460} height={24} rx={12} />
          </g>
          <path d="M700 352 A230 230 0 0 1 830 560" {...accent} strokeWidth={6} />
          <line x1={600} y1={560} x2={735} y2={420} {...accent} />
          <rect x={370} y={640} width={400} height={24} rx={12} {...accent} fill={fill} />
        </g>
      );
    case 'chat':
      // A phone with a booking card and a reply bubble going out.
      return (
        <g>
          <g {...main}>
            <rect x={470} y={150} width={260} height={600} rx={36} />
            <line x1={560} y1={180} x2={640} y2={180} />
            <path d="M500 250 H650 a14 14 0 0 1 14 14 V320 a14 14 0 0 1 -14 14 H520 L500 354 Z" />
            <line x1={520} y1={280} x2={630} y2={280} />
            <line x1={520} y1={306} x2={600} y2={306} />
            <rect x={500} y={500} width={200} height={110} rx={14} />
            <line x1={520} y1={530} x2={640} y2={530} />
            <rect x={520} y={556} width={30} height={30} rx={6} />
            <rect x={560} y={556} width={30} height={30} rx={6} />
            <rect x={600} y={556} width={30} height={30} rx={6} />
            <circle cx={600} cy={710} r={16} />
          </g>
          <path d="M700 380 H550 a14 14 0 0 0 -14 14 V450 a14 14 0 0 0 14 14 H680 L700 484 Z" {...accent} fill={fill} />
          <rect x={560} y={556} width={30} height={30} rx={6} {...accent} />
        </g>
      );
    case 'map':
      // Street grid with a route to a lime pin.
      return (
        <g>
          <g {...main}>
            <rect x={330} y={200} width={540} height={500} rx={18} />
            <path d="M330 380 C450 360 520 420 640 400 S800 340 870 360" />
            <path d="M330 560 C460 540 560 600 870 580" />
            <path d="M470 200 C460 330 500 520 480 700" />
            <path d="M720 200 C740 360 700 520 730 700" />
            <circle cx={420} cy={620} r={8} />
          </g>
          <polyline points="420,620 480,560 640,590 700,470" {...accent} strokeDasharray="6 10" />
          <path d="M700 470 C660 420 650 400 650 375 a50 50 0 0 1 100 0 C750 400 740 420 700 470 Z" {...accent} fill={fill} />
          <circle cx={700} cy={375} r={16} {...accent} />
        </g>
      );
    case 'search':
      // A search bar and result list; the first result is ours, in lime.
      return (
        <g>
          <g {...main}>
            <rect x={340} y={200} width={520} height={70} rx={35} />
            <circle cx={385} cy={235} r={14} />
            <line x1={395} y1={245} x2={408} y2={258} />
            <line x1={430} y1={235} x2={620} y2={235} />
            <line x1={360} y1={490} x2={560} y2={490} />
            <line x1={360} y1={520} x2={760} y2={520} />
            <line x1={360} y1={590} x2={520} y2={590} />
            <line x1={360} y1={620} x2={740} y2={620} />
            <line x1={360} y1={690} x2={580} y2={690} />
          </g>
          <rect x={340} y={320} width={520} height={120} rx={14} {...accent} fill={fill} />
          <line x1={370} y1={360} x2={620} y2={360} {...accent} />
          <line x1={370} y1={400} x2={800} y2={400} {...accent} strokeWidth={1} />
        </g>
      );
    case 'code':
      // Code brackets around nested tags; the structured-data block is lime.
      return (
        <g>
          <Window />
          <g {...main}>
            <polyline points="400,300 370,330 400,360" />
            <polyline points="800,300 830,330 800,360" />
            <line x1={430} y1={330} x2={620} y2={330} />
            <line x1={400} y1={400} x2={560} y2={400} />
            <line x1={440} y1={440} x2={700} y2={440} />
            <line x1={440} y1={480} x2={640} y2={480} />
            <line x1={400} y1={660} x2={540} y2={660} />
          </g>
          <rect x={430} y={520} width={340} height={110} rx={12} {...accent} fill={fill} />
          <line x1={460} y1={555} x2={600} y2={555} {...accent} strokeWidth={1} />
          <line x1={460} y1={595} x2={720} y2={595} {...accent} strokeWidth={1} />
        </g>
      );
    case 'pages':
      // A site tree: home on top, the pages the business needs below; one page is lime.
      return (
        <g>
          <g {...main}>
            <rect x={530} y={190} width={140} height={100} rx={12} />
            <line x1={560} y1={225} x2={640} y2={225} />
            <line x1={600} y1={290} x2={600} y2={340} />
            <line x1={390} y1={340} x2={810} y2={340} />
            <line x1={390} y1={340} x2={390} y2={390} />
            <line x1={810} y1={340} x2={810} y2={390} />
            <rect x={330} y={390} width={120} height={150} rx={12} />
            <rect x={750} y={390} width={120} height={150} rx={12} />
            <line x1={355} y1={420} x2={420} y2={420} />
            <line x1={775} y1={420} x2={840} y2={420} />
            <line x1={390} y1={540} x2={390} y2={600} />
            <rect x={330} y={600} width={120} height={110} rx={12} />
            <rect x={540} y={600} width={120} height={110} rx={12} strokeDasharray="4 8" />
          </g>
          <line x1={600} y1={340} x2={600} y2={390} {...accent} />
          <rect x={540} y={390} width={120} height={150} rx={12} {...accent} fill={fill} />
          <line x1={565} y1={420} x2={630} y2={420} {...accent} />
        </g>
      );
    case 'content':
      // Three stacked article cards and a calendar; the next post is lime.
      return (
        <g>
          <g {...main}>
            <rect x={340} y={200} width={300} height={150} rx={14} />
            <line x1={370} y1={240} x2={560} y2={240} />
            <line x1={370} y1={280} x2={600} y2={280} />
            <rect x={340} y={380} width={300} height={150} rx={14} />
            <line x1={370} y1={420} x2={540} y2={420} />
            <line x1={370} y1={460} x2={600} y2={460} />
            <rect x={680} y={200} width={180} height={180} rx={14} />
            <line x1={680} y1={250} x2={860} y2={250} />
            {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={700 + c * 52} y={268 + r * 36} width={36} height={22} rx={5} />))}
          </g>
          <rect x={340} y={560} width={300} height={150} rx={14} {...accent} fill={fill} />
          <line x1={370} y1={600} x2={560} y2={600} {...accent} />
          <rect x={804} y={340} width={36} height={22} rx={5} {...accent} />
        </g>
      );
    case 'languages':
      // A globe with three language tabs; the active tab is lime.
      return (
        <g>
          <g {...main}>
            <circle cx={520} cy={450} r={190} />
            <ellipse cx={520} cy={450} rx={80} ry={190} />
            <line x1={330} y1={450} x2={710} y2={450} />
            <path d="M350 360 H690 M350 540 H690" />
            <rect x={760} y={420} width={110} height={60} rx={12} />
            <rect x={760} y={500} width={110} height={60} rx={12} />
          </g>
          <rect x={760} y={340} width={110} height={60} rx={12} {...accent} fill={fill} />
          <line x1={710} y1={370} x2={760} y2={370} {...accent} />
        </g>
      );
    case 'dashboard':
      // Sidebar, KPI tiles, chart and dense table rows.
      return (
        <g>
          <Window />
          <g {...main}>
            <line x1={440} y1={240} x2={440} y2={710} />
            <line x1={360} y1={290} x2={410} y2={290} />
            <line x1={360} y1={330} x2={410} y2={330} />
            <line x1={360} y1={370} x2={410} y2={370} />
            <rect x={470} y={270} width={110} height={70} rx={10} />
            <rect x={600} y={270} width={110} height={70} rx={10} />
            <rect x={730} y={270} width={110} height={70} rx={10} />
            {[0, 1, 2, 3, 4].map((r) => <line key={r} x1={470} y1={540 + r * 34} x2={840} y2={540 + r * 34} />)}
            <line x1={600} y1={520} x2={600} y2={690} strokeDasharray="2 8" />
          </g>
          <polyline points="470,490 540,450 610,470 680,410 750,420 840,370" {...accent} />
          <rect x={470} y={270} width={110} height={70} rx={10} {...accent} fill={fill} />
        </g>
      );
    case 'api':
      // Interface and server joined by request/response lines; the response is lime.
      return (
        <g>
          <g {...main}>
            <rect x={330} y={290} width={240} height={320} rx={16} />
            <line x1={330} y1={340} x2={570} y2={340} />
            <line x1={360} y1={390} x2={500} y2={390} />
            <line x1={360} y1={430} x2={540} y2={430} />
            <rect x={710} y={290} width={160} height={90} rx={12} />
            <rect x={710} y={405} width={160} height={90} rx={12} />
            <rect x={710} y={520} width={160} height={90} rx={12} />
            <circle cx={740} cy={335} r={6} />
            <circle cx={740} cy={450} r={6} />
            <circle cx={740} cy={565} r={6} />
            <path d="M570 400 H640 V335 H710" />
          </g>
          <path d="M710 565 H640 V500 H570" {...accent} />
          <polyline points="585,488 570,500 585,512" {...accent} />
          <rect x={360} y={480} width={180} height={90} rx={10} {...accent} fill={fill} />
        </g>
      );
    case 'components':
      // A token row and a grid of component tiles; one component is lime.
      return (
        <g>
          <g {...main}>
            <circle cx={380} cy={230} r={22} />
            <circle cx={440} cy={230} r={22} />
            <circle cx={500} cy={230} r={22} />
            <line x1={560} y1={230} x2={860} y2={230} strokeDasharray="2 10" />
            <rect x={340} y={300} width={250} height={120} rx={14} />
            <rect x={340} y={450} width={250} height={60} rx={30} />
            <rect x={340} y={540} width={250} height={160} rx={14} />
            <rect x={620} y={450} width={240} height={250} rx={14} />
            <rect x={650} y={480} width={60} height={30} rx={15} />
            <line x1={650} y1={560} x2={830} y2={560} />
            <line x1={650} y1={600} x2={780} y2={600} />
          </g>
          <rect x={620} y={300} width={240} height={120} rx={14} {...accent} fill={fill} />
          <circle cx={560} cy={230} r={22} {...accent} />
        </g>
      );
    case 'accessibility':
      // A focus ring around a button, contrast swatches and a keyboard key.
      return (
        <g>
          <g {...main}>
            <rect x={380} y={300} width={260} height={80} rx={40} />
            <line x1={440} y1={340} x2={580} y2={340} />
            <rect x={380} y={460} width={120} height={120} rx={14} />
            <rect x={520} y={460} width={120} height={120} rx={14} />
            <rect x={700} y={300} width={140} height={140} rx={18} />
            <polyline points="740,370 770,340 800,370" />
            <line x1={770} y1={340} x2={770} y2={400} />
          </g>
          <rect x={366} y={286} width={288} height={108} rx={54} {...accent} strokeDasharray="8 8" />
          <rect x={520} y={460} width={120} height={120} rx={14} {...accent} fill={fill} />
          <polyline points="720,530 760,570 830,480" {...accent} />
        </g>
      );
    case 'repo':
      // A branch graph merging into main, next to a folder tree.
      return (
        <g>
          <g {...main}>
            <line x1={400} y1={200} x2={400} y2={700} />
            <circle cx={400} cy={260} r={14} />
            <circle cx={400} cy={420} r={14} />
            <path d="M400 300 C400 340 520 330 520 380 V500 C520 540 400 540 400 580" />
            <circle cx={520} cy={420} r={14} />
            <rect x={640} y={240} width={220} height={420} rx={16} />
            <line x1={670} y1={290} x2={780} y2={290} />
            <line x1={700} y1={340} x2={820} y2={340} />
            <line x1={700} y1={390} x2={800} y2={390} />
            <line x1={670} y1={440} x2={760} y2={440} />
            <line x1={700} y1={490} x2={830} y2={490} />
          </g>
          <circle cx={400} cy={600} r={20} {...accent} fill={fill} />
          <rect x={670} y={570} width={160} height={50} rx={10} {...accent} fill={fill} />
        </g>
      );
    case 'audit':
      // A checklist under a magnifier; the lens shows the fixed item.
      return (
        <g>
          <g {...main}>
            <rect x={340} y={200} width={360} height={500} rx={18} />
            {[0, 1, 2, 3, 4].map((r) => (
              <g key={r}>
                <rect x={380} y={260 + r * 80} width={24} height={24} rx={6} />
                <line x1={430} y1={272 + r * 80} x2={640} y2={272 + r * 80} />
              </g>
            ))}
            <line x1={385} y1={265} x2={399} y2={279} />
            <line x1={399} y1={265} x2={385} y2={279} />
          </g>
          <circle cx={640} cy={440} r={120} {...accent} />
          <line x1={725} y1={525} x2={830} y2={630} {...accent} strokeWidth={6} />
          <polyline points="385,433 392,441 402,426" {...accent} />
          <circle cx={640} cy={440} r={96} {...accent} strokeWidth={1} fill={fill} fillOpacity={0.5} />
        </g>
      );
    case 'analytics':
      // A funnel narrowing to the lime conversion.
      return (
        <g>
          <g {...main}>
            <path d="M340 220 H860 L780 340 H420 Z" />
            <path d="M420 360 H780 L720 480 H480 Z" />
            <line x1={340} y1={700} x2={860} y2={700} />
            <polyline points="340,680 420,650 500,665 580,620 660,630 740,590 860,560" strokeDasharray="2 8" />
          </g>
          <path d="M480 500 H720 L660 620 H540 Z" {...accent} fill={fill} />
          <circle cx={860} cy={560} r={8} {...dot} />
        </g>
      );
    case 'report':
      // A report sheet with bars and a rising line, month over month.
      return (
        <g>
          <g {...main}>
            <rect x={380} y={170} width={440} height={560} rx={18} />
            <line x1={420} y1={230} x2={620} y2={230} />
            <line x1={420} y1={270} x2={560} y2={270} />
            <line x1={420} y1={640} x2={780} y2={640} />
            <rect x={440} y={540} width={50} height={100} rx={6} />
            <rect x={520} y={500} width={50} height={140} rx={6} />
            <rect x={600} y={460} width={50} height={180} rx={6} />
            <line x1={420} y1={690} x2={600} y2={690} />
          </g>
          <rect x={680} y={400} width={50} height={240} rx={6} {...accent} fill={fill} />
          <polyline points="465,500 545,460 625,420 705,350" {...accent} />
          <circle cx={705} cy={350} r={6} {...dot} />
        </g>
      );
    case 'maintenance':
      // A launched page with a refresh loop and a timeline of small updates after launch.
      return (
        <g>
          <Window x={330} y={200} w={360} h={300} />
          <g {...main}>
            <line x1={330} y1={640} x2={870} y2={640} />
            <circle cx={400} cy={640} r={10} />
            <circle cx={520} cy={640} r={10} />
            <circle cx={640} cy={640} r={10} />
            <circle cx={760} cy={640} r={10} />
            <line x1={370} y1={300} x2={560} y2={300} />
            <line x1={370} y1={340} x2={620} y2={340} />
          </g>
          <path d="M860 350 A90 90 0 1 1 800 265" {...accent} />
          <polyline points="790,240 805,266 778,280" {...accent} />
          <circle cx={760} cy={640} r={14} {...accent} fill={fill} />
          <rect x={370} y={380} width={160} height={80} rx={10} {...accent} fill={fill} />
        </g>
      );
    case 'hosting':
      // A server stack wired to a globe; the live link is lime.
      return (
        <g>
          <g {...main}>
            <rect x={340} y={260} width={260} height={90} rx={12} />
            <rect x={340} y={370} width={260} height={90} rx={12} />
            <rect x={340} y={480} width={260} height={90} rx={12} />
            <circle cx={380} cy={305} r={6} />
            <circle cx={380} cy={415} r={6} />
            <circle cx={380} cy={525} r={6} />
            <line x1={420} y1={305} x2={540} y2={305} />
            <line x1={420} y1={415} x2={540} y2={415} />
            <line x1={420} y1={525} x2={540} y2={525} />
            <circle cx={760} cy={415} r={110} />
            <ellipse cx={760} cy={415} rx={45} ry={110} />
            <line x1={650} y1={415} x2={870} y2={415} />
          </g>
          <line x1={600} y1={415} x2={650} y2={415} {...accent} />
          <rect x={340} y={370} width={260} height={90} rx={12} {...accent} fill={fill} />
          <circle cx={760} cy={415} r={8} {...dot} />
        </g>
      );
  }
}

export default function DeliverableCover({ kind, className = '' }: { kind: DeliverableKind; className?: string }) {
  const hatch = `hatch-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 1200 900" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--primary)" strokeWidth="1.5" />
        </pattern>
      </defs>
      <Grid />
      <Art kind={kind} hatch={hatch} />
    </svg>
  );
}
