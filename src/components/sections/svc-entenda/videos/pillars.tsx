// "Auditoria e SEO técnico" (seo): remocn status-page re-skinned as a site audit. A restaurant's checks
// (Search Console, PageSpeed, crawl) fill 90 days of lime bars; the headline turns to "Nada trava o Google." and
// the cursor opens the fixes in priority order: robots.txt block first, the heavy photo second.
import { interpolate, useCurrentFrame, AbsoluteFill } from 'remotion';
import { StatusPage, type StatusComponent } from '@/components/remocn/status-page';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  brand: string;
  statusWord: string;
  url: string;
  cta: string;
  checking: string;
  /** Headline once the audit resolves (Bricolage, 60 px). */
  status: string;
  updated: string;
  list: string;
  range: string;
  resolved: string;
  rows: StatusComponent[];
}

const row = (name: string, value: string, day?: number, level?: 'degraded' | 'outage', date?: string, title?: string, meta?: string): StatusComponent => ({
  name,
  value,
  uptime: 100,
  incidents: day === undefined ? [] : [{ day, level, date, title, meta }],
});

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    brand: 'Restaurante Brasa',
    statusWord: 'auditoria',
    url: 'Search Console · PageSpeed · rastreio',
    cta: 'Ver relatório',
    checking: 'Auditando 4 pontos',
    status: 'Nada trava o Google.',
    updated: '3 correções, por prioridade',
    list: 'Verificação',
    range: '90 dias atrás → hoje',
    resolved: 'Corrigido',
    rows: [
      row('Páginas no Google', '48 de 48', 28, 'outage', 'Prioridade 1', 'Bloqueada no robots.txt', 'Search Console'),
      row('Velocidade no celular', '96 / 100', 61, 'degraded', 'Prioridade 2', 'Foto de 3 MB no topo', 'PageSpeed'),
      row('Links e redirecionamentos', '0 quebrados', 44, 'degraded', 'Prioridade 3', 'Link para página apagada', 'rastreio'),
      row('Sitemap e dados estruturados', 'enviado'),
    ],
  },
  en: {
    brand: 'Brasa Grill',
    statusWord: 'audit',
    url: 'Search Console · PageSpeed · crawl',
    cta: 'See report',
    checking: 'Auditing 4 checks',
    status: 'Nothing blocks Google.',
    updated: '3 fixes, by priority',
    list: 'Check',
    range: '90 days ago → today',
    resolved: 'Fixed',
    rows: [
      row('Pages on Google', '48 of 48', 28, 'outage', 'Priority 1', 'Blocked by robots.txt', 'Search Console'),
      row('Mobile speed', '96 / 100', 61, 'degraded', 'Priority 2', '3 MB photo up top', 'PageSpeed'),
      row('Links and redirects', '0 broken', 44, 'degraded', 'Priority 3', 'Link to a deleted page', 'crawl'),
      row('Sitemap and structured data', 'submitted'),
    ],
  },
  es: {
    brand: 'Restaurante Brasa',
    statusWord: 'auditoría',
    url: 'Search Console · PageSpeed · rastreo',
    cta: 'Ver informe',
    checking: 'Auditando 4 puntos',
    status: 'Nada frena a Google.',
    updated: '3 arreglos, por prioridad',
    list: 'Revisión',
    range: 'hace 90 días → hoy',
    resolved: 'Corregido',
    rows: [
      row('Páginas en Google', '48 de 48', 28, 'outage', 'Prioridad 1', 'Bloqueada en robots.txt', 'Search Console'),
      row('Velocidad en el móvil', '96 / 100', 61, 'degraded', 'Prioridad 2', 'Foto de 3 MB arriba', 'PageSpeed'),
      row('Enlaces y redirecciones', '0 rotos', 44, 'degraded', 'Prioridad 3', 'Enlace a página borrada', 'rastreo'),
      row('Sitemap y datos estructurados', 'enviado'),
    ],
  },
};

const DURATION = 210;
// The scene's own timeline ends at 220 scene frames; at speed 1.2 that is frame 183, then the card fades out so
// the loop restarts on the same empty stage it begins with.
const SPEED = 1.2;
// Still: the second fix's tooltip (scene hover:1, frames 156-196 / 1.2), which leaves the headline uncovered.
const STILL = 145;

function Pillars({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  const out = interpolate(f, [DURATION - 20, DURATION - 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <StatusPage
        theme="dark"
        background="transparent"
        accent={color.lime}
        accentInk={color.graphite}
        // The video's one violet moment (.ylp/pop-color.md): the resolved verdict and its check.
        statusColor={color.pop}
        ink={color.paper}
        fontFamily={font.body}
        speed={SPEED}
        brand={l.brand}
        statusWord={l.statusWord}
        url={l.url}
        ctaLabel={l.cta}
        checkingLabel={l.checking}
        statusLabel={l.status}
        updatedLabel={l.updated}
        listLabel={l.list}
        rangeLabel={l.range}
        resolvedLabel={l.resolved}
        components={l.rows}
        year={0}
      />
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Pillars, durationInFrames: DURATION, still: STILL, labels };
export default video;
