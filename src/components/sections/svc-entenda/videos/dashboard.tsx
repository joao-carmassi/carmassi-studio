// "Dashboard em React com muito dado" (apps): remocn live-dashboard. A restaurant's dashboard rises, the revenue
// counts up, the chart draws and the KPI tiles roll in, then live orders land one by one without a stutter; the title
// row carries the load it handles (120k rows, 16 ms redraw) in the page's one violet mark.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { LiveDashboard, type DashboardMetric, type DashboardTick } from '@/components/remocn/live-dashboard';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  locale: string;
  currency: string;
  title: string;
  workspace: string;
  volume: string;
  feed: string;
  open: string;
  vs: string;
  yesterday: string;
  badge: string;
  /** Labels of the KPI tiles: orders this year, average ticket, on-time delivery, cancellations. */
  kpis: [string, string, string, string];
  live: [string, string, string];
  payments: [string, string, string];
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    locale: 'pt-BR',
    currency: 'BRL',
    title: 'Hoje',
    workspace: 'Cantina da Vila',
    volume: 'Faturamento',
    feed: 'Pedidos',
    open: 'abertos',
    vs: 'vs',
    yesterday: 'ontem',
    badge: '120 mil linhas · 16 ms',
    kpis: ['Pedidos no ano', 'Ticket médio', 'Entrega no prazo', 'Cancelamentos'],
    live: ['Mesa 12', 'Delivery · Bruno', 'Mesa 4'],
    payments: ['Balcão', 'Mesa 7', 'Delivery · Carla'],
  },
  en: {
    locale: 'en-US',
    currency: 'USD',
    title: 'Today',
    workspace: 'Village Cantina',
    volume: 'Revenue',
    feed: 'Orders',
    open: 'open',
    vs: 'vs',
    yesterday: 'yesterday',
    badge: '120k rows · 16 ms',
    kpis: ['Orders this year', 'Average ticket', 'On-time delivery', 'Cancellations'],
    live: ['Table 12', 'Delivery · Bruno', 'Table 4'],
    payments: ['Counter', 'Table 7', 'Delivery · Carla'],
  },
  es: {
    locale: 'es-ES',
    currency: 'EUR',
    title: 'Hoy',
    workspace: 'Cantina del Barrio',
    volume: 'Facturación',
    feed: 'Pedidos',
    open: 'abiertos',
    vs: 'frente a',
    yesterday: 'ayer',
    badge: '120 mil filas · 16 ms',
    kpis: ['Pedidos del año', 'Ticket medio', 'Entrega a tiempo', 'Cancelaciones'],
    live: ['Mesa 12', 'Domicilio · Bruno', 'Mesa 4'],
    payments: ['Barra', 'Mesa 7', 'Domicilio · Carla'],
  },
};

const DURATION = 180;
const FADE = 14; // frames: fade out at the end so the loop restarts on the empty stage of frame 0
const LIVE = [148, 92, 236]; // whole amounts: the feed rounds to units, the chart tooltip shows cents
const PAYMENTS = [64, 38, 112];

function Dashboard({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  const out = interpolate(f, [DURATION - FADE, DURATION - 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const metrics: DashboardMetric[] = [
    { label: l.kpis[0], value: 120408, format: 'number', change: 12.4, liveStep: 1 },
    { label: l.kpis[1], value: 38, format: 'currency', change: 3.1 },
    { label: l.kpis[2], value: 96.4, format: 'percent', decimals: 1, change: 1.8 },
    { label: l.kpis[3], value: 1.2, format: 'percent', decimals: 1, change: -0.3, goodWhen: 'down' },
  ];
  const tick = (names: string[], amounts: number[]): DashboardTick[] => names.map((customer, i) => ({ customer, amount: amounts[i] }));
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <LiveDashboard
        theme="dark"
        background="transparent"
        accent={color.lime}
        ink={color.paper}
        fontFamily={font.body}
        locale={l.locale}
        currency={l.currency}
        title={l.title}
        workspace={l.workspace}
        volumeLabel={l.volume}
        feedTitle={l.feed}
        visitors={42}
        visitorsLabel={l.open}
        vsLabel={l.vs}
        yesterdayLabel={l.yesterday}
        badge={l.badge}
        badgeColor={color.pop}
        change={9.6}
        metrics={metrics}
        live={tick(l.live, LIVE)}
        payments={tick(l.payments, PAYMENTS)}
      />
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Dashboard, durationInFrames: DURATION, still: 160, labels };
export default video;
