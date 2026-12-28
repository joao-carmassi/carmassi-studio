// "Plano de conteúdo e relatório mensal" (seo): remocn device-grows-around. The month's report types in, a phone
// grows around it with the Search Console clicks, the months, the blog posts that brought visits, then the camera
// pushes into the plain-language summary card: how many bookings came from Google, what was posted, what comes next.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { DeviceGrowsAround } from '@/components/remocn/device-grows-around';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  name: string;
  badge: string;
  subtitle: string;
  /** Avatar initials of the client. */
  initials: string;
  unit: string;
  delta: string;
  tabs: string[];
  listTitle: string;
  /** Blog posts of the plan and their share of the visits. */
  posts: [string, number][];
  chip: string;
  /** Under the big number: muted, ink and faint parts. */
  caption: [string, string, string];
  stats: [[string, string], [string, string]];
  locale: string;
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    name: 'Relatório de março',
    badge: 'SEO',
    subtitle: 'Pousada na Serra · Search Console',
    initials: 'PS',
    unit: 'cliques',
    delta: '312 a mais que em fevereiro',
    tabs: ['Out', 'Nov', 'Dez', 'Jan', 'Fev', 'Mar'],
    listTitle: 'Posts que trouxeram visitas',
    posts: [['Quanto custa a diária?', 0.41], ['Como chegar à pousada', 0.27], ['O que levar para a serra', 0.18]],
    chip: 'Resumo do mês',
    caption: ['reservas', 'pelo Google', 'em março'],
    stats: [['Posts novos', '4'], ['Em abril', '2 posts']],
    locale: 'pt-BR',
  },
  en: {
    name: 'March report',
    badge: 'SEO',
    subtitle: 'Mountain Guesthouse · Search Console',
    initials: 'MG',
    unit: 'clicks',
    delta: '312 more than in February',
    tabs: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    listTitle: 'Posts that brought visits',
    posts: [['How much is a night?', 0.41], ['Getting to the guesthouse', 0.27], ['What to pack', 0.18]],
    chip: 'Month in brief',
    caption: ['bookings', 'from Google', 'in March'],
    stats: [['New posts', '4'], ['In April', '2 posts']],
    locale: 'en-US',
  },
  es: {
    name: 'Informe de marzo',
    badge: 'SEO',
    subtitle: 'Posada en la Sierra · Search Console',
    initials: 'PS',
    unit: 'clics',
    delta: '312 más que en febrero',
    tabs: ['Oct', 'Nov', 'Dic', 'Ene', 'Feb', 'Mar'],
    listTitle: 'Posts que trajeron visitas',
    posts: [['¿Cuánto cuesta la noche?', 0.41], ['Cómo llegar a la posada', 0.27], ['Qué llevar a la sierra', 0.18]],
    chip: 'Resumen del mes',
    caption: ['reservas', 'desde Google', 'en marzo'],
    stats: [['Posts nuevos', '4'], ['En abril', '2 posts']],
    // 'es-ES' drops the thousands dot under 10 000; pt-BR gives the same 1.284 a Spanish reader expects.
    locale: 'pt-BR',
  },
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const DURATION = 210; // the scene settles at 186; hold, then fade to the empty first frame

function Plan({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [188, DURATION - 2], [1, 0], clamp) }}>
      <DeviceGrowsAround
        theme="dark"
        background="transparent"
        grain={false}
        accent={color.lime}
        ink={color.paper}
        fontFamily={font.body}
        name={l.name}
        badge={l.badge}
        subtitle={l.subtitle}
        logo={<span style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 18, color: color.paper }}>{l.initials}</span>}
        metric={1284}
        unit={l.unit}
        delta={l.delta}
        tabs={l.tabs}
        activeTab={l.tabs[5]}
        listTitle={l.listTitle}
        sources={l.posts}
        liveLabel={l.chip}
        total={37}
        // The video's one violet moment (.ylp/pop-color.md): the bookings that came from Google.
        totalColor={color.pop}
        gain={9}
        caption={l.caption}
        stats={l.stats}
        locale={l.locale}
      />
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Plan, durationInFrames: DURATION, still: 176, labels };
export default video;
