// "Telas em React e TypeScript ligadas à sua API" (apps): remocn table-filter. A restaurant's orders screen loads
// from the client's API; filtering, sorting and the bulk action each show the request the screen makes (GET with the
// query, then PATCH) and its 200 OK on a line under the headline; after the PATCH the ticked orders turn delivered.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { TableFilter, type TableFilterCopy, type TableRecord } from '@/components/remocn/table-filter';
import { color, font } from './theme';
import type { VideoModule } from './types';

type Row = [customer: string, status: number, total: number, server: string, time: string];

interface Labels {
  /** Headline; it must end with `accent` (set in lime). */
  label: string;
  accent: string;
  locale: string;
  currency: string;
  workspace: string;
  title: string;
  /** Order statuses; `statuses[2]` is the one filtered. */
  statuses: [string, string, string, string];
  filterAttribute: string;
  filterLabel: string;
  selectedLabel: string;
  bulkAction: string;
  copy: TableFilterCopy;
  /** Request paths: list, + filter, + sort, the bulk update. */
  requests: [string, string, string, string];
  rows: Row[];
}

const rows = (table: string, s: [string, string, string]): Row[] => [
  ['Ana Souza', 1, 86, 'Bruno', s[0]],
  [`${table} 7`, 2, 142, 'Carla', s[1]],
  ['Diego Alves', 0, 54, 'Bruno', s[0]],
  [`${table} 3`, 2, 218, 'Lia', s[2]],
  ['Rita Melo', 3, 97, 'Carla', s[2]],
  [`${table} 12`, 2, 64, 'Lia', s[1]],
  ['Paulo Reis', 1, 121, 'Bruno', s[0]],
  [`${table} 5`, 2, 176, 'Carla', s[2]],
  ['Júlia Costa', 3, 45, 'Lia', s[1]],
];

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    label: 'Sua API, na tela.',
    accent: 'na tela.',
    locale: 'pt-BR',
    currency: 'BRL',
    workspace: 'Cantina da Vila',
    title: 'Pedidos',
    statuses: ['Novo', 'Preparando', 'Pronto', 'Entregue'],
    filterAttribute: 'Status',
    filterLabel: 'Filtrar',
    selectedLabel: 'marcados',
    bulkAction: 'Marcar entregue',
    copy: {
      search: 'Buscar',
      nav: ['Avisos', 'Tarefas', 'Mensagens', 'Relatórios'],
      recordsHeading: 'Cadastros',
      records: ['Pedidos', 'Clientes', 'Cardápio', 'Mesas'],
      listsHeading: 'Listas',
      lists: ['Salão', 'Delivery'],
      all: 'Todos os pedidos',
      viewSettings: 'Exibição',
      importExport: 'Importar / Exportar',
      sortedBy: 'Ordem:',
      sortDefault: 'Horário',
      sortKey: 'Total',
      columns: ['Cliente', 'Status', 'Total', 'Atendente', 'Horário'],
      count: 'pedidos',
      sum: 'soma',
      addCalculation: 'Adicionar cálculo',
      where: 'Onde',
      is: 'é',
      searchOptions: 'Buscar opção…',
      export: 'Exportar',
      delete: 'Excluir',
      user: 'Lia Prado',
    },
    requests: ['/api/pedidos', '?status=pronto', '&ordem=-total', '/api/pedidos/lote'],
    rows: rows('Mesa', ['há 2 min', 'há 6 min', 'há 11 min']),
  },
  en: {
    label: 'Your API, on screen.',
    accent: 'on screen.',
    locale: 'en-US',
    currency: 'USD',
    workspace: 'Village Cantina',
    title: 'Orders',
    statuses: ['New', 'Cooking', 'Ready', 'Served'],
    filterAttribute: 'Status',
    filterLabel: 'Filter',
    selectedLabel: 'selected',
    bulkAction: 'Mark served',
    copy: {
      search: 'Search',
      nav: ['Alerts', 'Tasks', 'Messages', 'Reports'],
      recordsHeading: 'Records',
      records: ['Orders', 'Customers', 'Menu', 'Tables'],
      listsHeading: 'Lists',
      lists: ['Dining room', 'Delivery'],
      all: 'All orders',
      viewSettings: 'View',
      importExport: 'Import / Export',
      sortedBy: 'Sort:',
      sortDefault: 'Time',
      sortKey: 'Total',
      columns: ['Customer', 'Status', 'Total', 'Server', 'Time'],
      count: 'orders',
      sum: 'sum',
      addCalculation: 'Add calculation',
      where: 'Where',
      is: 'is',
      searchOptions: 'Search options…',
      export: 'Export',
      delete: 'Delete',
      user: 'Lia Prado',
    },
    requests: ['/api/orders', '?status=ready', '&sort=-total', '/api/orders/batch'],
    rows: rows('Table', ['2 min ago', '6 min ago', '11 min ago']),
  },
  es: {
    label: 'Tu API, en pantalla.',
    accent: 'en pantalla.',
    locale: 'es-MX',
    currency: 'MXN',
    workspace: 'Cantina del Barrio',
    title: 'Pedidos',
    statuses: ['Nuevo', 'Preparando', 'Listo', 'Entregado'],
    filterAttribute: 'Estado',
    filterLabel: 'Filtrar',
    selectedLabel: 'elegidos',
    bulkAction: 'Marcar entregado',
    copy: {
      search: 'Buscar',
      nav: ['Avisos', 'Tareas', 'Mensajes', 'Informes'],
      recordsHeading: 'Registros',
      records: ['Pedidos', 'Clientes', 'Menú', 'Mesas'],
      listsHeading: 'Listas',
      lists: ['Salón', 'A domicilio'],
      all: 'Todos los pedidos',
      viewSettings: 'Vista',
      importExport: 'Importar / Exportar',
      sortedBy: 'Orden:',
      sortDefault: 'Hora',
      sortKey: 'Total',
      columns: ['Cliente', 'Estado', 'Total', 'Mesero', 'Hora'],
      count: 'pedidos',
      sum: 'suma',
      addCalculation: 'Agregar cálculo',
      where: 'Donde',
      is: 'es',
      searchOptions: 'Buscar opción…',
      export: 'Exportar',
      delete: 'Borrar',
      user: 'Lia Prado',
    },
    requests: ['/api/pedidos', '?estado=listo', '&orden=-total', '/api/pedidos/lote'],
    rows: rows('Mesa', ['hace 2 min', 'hace 6 min', 'hace 11 min']),
  },
};

// Scene frames (table-filter timeline at speed 1): option picked, sort clicked, bulk action clicked.
const FILTER = 74;
const SORT = 115;
const ACTION = 188;
const PENDING = 7; // frames each request waits for its 200 OK
const OUT = [220, 236]; // hold the delivered rows, then fade the table and the request out; frame 0 fades them back in
const DURATION = 240;

const S = 0.86; // the 1280 x 720 scene, scaled under the headline
const TOP = 178; // where the scene's window (y 76) lands
const LEFT = Math.round(640 - 490 * S); // the window's left edge, the column the text aligns to

const dots = [color.muted, color.limeDeep, color.lime, color.paper];
const tiles = [color.lime, color.paper, color.muted, color.limeDeep];
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** The request the screen just made, and its answer: the 200 OK is the video's one violet mark (live status). */
function Request({ l, f }: { l: Labels; f: number }) {
  const [list, filter, sort, batch] = l.requests;
  const [method, path, sent] =
    f >= ACTION ? ['PATCH', batch, ACTION] : f >= SORT ? ['GET', list + filter + sort, SORT] : f >= FILTER ? ['GET', list + filter, FILTER] : ['GET', list, 0];
  const ok = f >= sent + PENDING;
  const fresh = interpolate(f, [sent, sent + 10], [1, 0], clamp);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontFamily: font.mono, fontSize: 24, color: color.paper, whiteSpace: 'nowrap' }}>
      <span style={{ color: color.lime, fontWeight: 600 }}>{method}</span>
      <span style={{ transform: `translateY(${fresh * 6}px)`, opacity: 1 - fresh * 0.6 }}>{path}</span>
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '4px 12px',
          borderRadius: 999,
          border: `1px solid ${ok ? color.pop : color.border}`,
          color: ok ? color.pop : color.muted,
          fontSize: 20,
        }}
      >
        <span style={{ width: 9, height: 9, borderRadius: 999, background: ok ? color.pop : color.muted, opacity: ok ? 1 : 0.4 + 0.6 * Math.abs(Math.sin(f / 3)) }} />
        {ok ? '200 OK' : '···'}
      </span>
    </div>
  );
}

function Split({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  const shown = Math.min(interpolate(f, [0, 8], [0, 1], clamp), interpolate(f, OUT, [1, 0], clamp));
  const money = new Intl.NumberFormat(l.locale, { style: 'currency', currency: l.currency, maximumFractionDigits: 0 });
  const stageColors = Object.fromEntries(l.statuses.map((s, k) => [s, dots[k]]));
  const tableRows: TableRecord[] = l.rows.map(([company, st, arr, owner, lastInteraction], k) => ({
    company,
    domain: '',
    stage: l.statuses[st],
    arr,
    owner,
    lastInteraction,
    color: tiles[k % tiles.length],
  }));
  const head = l.label.slice(0, l.label.length - l.accent.length);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: LEFT, top: 34, fontFamily: font.heading, fontWeight: 800, fontSize: 68, lineHeight: 1, letterSpacing: '-0.03em', color: color.paper, whiteSpace: 'nowrap' }}>
        {head}
        <span style={{ color: color.lime }}>{l.accent}</span>
      </div>
      <div style={{ position: 'absolute', left: LEFT, top: 120, opacity: shown }}>
        <Request l={l} f={f} />
      </div>
      <AbsoluteFill style={{ transformOrigin: '640px 0', transform: `translateY(${TOP - 76 * S}px) scale(${S})`, opacity: shown }}>
        <TableFilter
          theme="dark"
          background="transparent"
          accent={color.lime}
          onAccent={color.graphite}
          ink={color.paper}
          fontFamily={font.body}
          colors={{ win: color.graphite, panel: color.graphite2, pop: color.graphite, border: color.border, muted: color.muted, faint: color.muted }}
          rows={tableRows}
          stageColors={stageColors}
          formatValue={(n) => money.format(n)}
          title={l.title}
          workspace={l.workspace}
          filterAttribute={l.filterAttribute}
          filterValue={l.statuses[2]}
          filterLabel={l.filterLabel}
          selectedLabel={l.selectedLabel}
          bulkAction={l.bulkAction}
          selectCount={3}
          doneStage={l.statuses[3]}
          doneAt={ACTION + PENDING}
          copy={l.copy}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Split, durationInFrames: DURATION, still: 210, labels };
export default video;
