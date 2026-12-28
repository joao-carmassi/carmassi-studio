// "Seu domínio, seu código, suas contas" (web): remocn url-bar-cta. The pousada's own address is typed into a search
// bar, Enter docks it into a browser, and the page that opens lists domain, code and Google accounts, each ticked as
// the client's, under the headline "Tudo no seu nome."
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { UrlBarCta } from '@/components/remocn/url-bar-cta';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  url: string;
  name: string;
  /** Subtitle of the first suggestion row. */
  site: string;
  /** Second (search) and third (history) suggestion rows. */
  suggestions: { main: string; hint: string }[];
  enter: string;
  /** Headline in the page; it must end with `accent` (set in violet, the video's one pop mark). */
  headline: string;
  accent: string;
  body: string;
  rows: [string, string][];
  badge: string;
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    url: 'pousadadaserra.com.br',
    name: 'Pousada da Serra',
    site: 'Pousada da Serra · site oficial',
    suggestions: [{ main: 'pousada da serra reservas', hint: 'Buscar' }, { main: 'pousadadaserra.com.br/quartos', hint: 'ontem' }],
    enter: 'Enter',
    headline: 'Tudo no seu nome.',
    accent: 'seu nome.',
    body: 'Se um dia trocar de estúdio, leva tudo junto.',
    rows: [['Domínio', 'registrado no seu nome'], ['Código', 'entregue a você'], ['Google', 'Analytics e Search Console seus']],
    badge: 'Titular: Pousada da Serra',
  },
  en: {
    url: 'hillsideinn.com',
    name: 'Hillside Inn',
    site: 'Hillside Inn · official site',
    suggestions: [{ main: 'hillside inn bookings', hint: 'Search' }, { main: 'hillsideinn.com/rooms', hint: 'yesterday' }],
    enter: 'Enter',
    headline: 'All in your name.',
    accent: 'your name.',
    body: 'Switch studios one day? Take it all with you.',
    rows: [['Domain', 'registered in your name'], ['Code', 'handed over to you'], ['Google', 'your Analytics and Search Console']],
    badge: 'Owner: Hillside Inn',
  },
  es: {
    url: 'posadalasierra.com',
    name: 'Posada La Sierra',
    site: 'Posada La Sierra · sitio oficial',
    suggestions: [{ main: 'posada la sierra reservas', hint: 'Buscar' }, { main: 'posadalasierra.com/habitaciones', hint: 'ayer' }],
    enter: 'Intro',
    headline: 'Todo a tu nombre.',
    accent: 'tu nombre.',
    body: '¿Cambias de estudio algún día? Te lo llevas todo.',
    rows: [['Dominio', 'registrado a tu nombre'], ['Código', 'entregado a ti'], ['Google', 'tu Analytics y Search Console']],
    badge: 'Titular: Posada La Sierra',
  },
};

const DURATION = 210;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
/** Frames: the page text rises once the bar has docked (all three URLs dock by ~frame 60). */
const TEXT_IN = 62;
const ROW_IN = 82; // first row ticks; the others follow ROW_GAP apart
const ROW_GAP = 13;

function Check({ p }: { p: number }) {
  return (
    <svg width={34} height={34} viewBox="0 0 24 24" style={{ flexShrink: 0, transform: `scale(${p})` }} aria-hidden>
      <circle cx={12} cy={12} r={12} fill={color.lime} />
      <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke={color.graphite} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={16} strokeDashoffset={16 * (1 - p)} />
    </svg>
  );
}

/** The page the bar opens: headline on the left, the ownership card on the right. */
function Page({ l }: { l: Labels }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = (i: number) => {
    const p = interpolate(f, [TEXT_IN + i * 4, TEXT_IN + i * 4 + 14], [0, 1], clamp);
    return { opacity: p, transform: `translateY(${(1 - p) * 14}px)` };
  };
  const lead = l.headline.slice(0, l.headline.length - l.accent.length);
  const badge = spring({ frame: f - (ROW_IN + ROW_GAP * l.rows.length + 4), fps, config: { damping: 14, stiffness: 180 } });
  return (
    <AbsoluteFill style={{ background: color.graphite, color: color.paper, fontFamily: font.body }}>
      <div style={{ ...rise(0), height: 58, padding: '0 44px', display: 'flex', alignItems: 'center', boxShadow: `inset 0 -1px 0 ${color.border}` }}>
        <span style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 22, letterSpacing: '-0.03em' }}>{l.name}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 40, padding: '44px 44px 0' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...rise(1), fontFamily: font.heading, fontWeight: 800, fontSize: 68, lineHeight: 1.02, letterSpacing: '-0.04em', textWrap: 'balance' }}>
            {lead}
            <span style={{ color: color.pop }}>{l.accent}</span>
          </div>
          <div style={{ ...rise(2), marginTop: 22, fontSize: 26, lineHeight: 1.35, color: color.muted, maxWidth: 420 }}>{l.body}</div>
        </div>
        <div style={{ ...rise(3), width: 460, flexShrink: 0, borderRadius: 18, background: color.graphite2, border: `1px solid ${color.border}`, padding: '10px 24px 22px' }}>
          {l.rows.map(([title, meta], i) => {
            const p = spring({ frame: f - ROW_IN - i * ROW_GAP, fps, config: { damping: 13, stiffness: 190 } });
            return (
              <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 0', borderBottom: `1px solid ${color.border}` }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: font.heading, fontWeight: 500, fontSize: 28, letterSpacing: '-0.02em' }}>{title}</div>
                  <div style={{ marginTop: 4, fontSize: 20, color: color.muted }}>{meta}</div>
                </div>
                <Check p={Math.max(0, p)} />
              </div>
            );
          })}
          <div
            style={{
              display: 'inline-block',
              marginTop: 18,
              padding: '9px 16px',
              borderRadius: 999,
              background: color.moss,
              color: color.paper,
              fontWeight: 600,
              fontSize: 20,
              opacity: Math.min(1, Math.max(0, badge) * 1.4),
              transform: `scale(${0.85 + 0.15 * Math.max(0, badge)})`,
              transformOrigin: '0 50%',
            }}
          >
            {l.badge}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Owner({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  // Fades in from and out to the empty stage, so the loop seams on nothing.
  const fade = interpolate(f, [0, 6, DURATION - 16, DURATION - 2], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <UrlBarCta
        theme="dark"
        background="transparent"
        accent={color.lime}
        ink={color.paper}
        fontFamily={font.body}
        url={l.url}
        typingSpeed={1.5}
        suggestionTitle={l.site}
        suggestions={l.suggestions}
        enterLabel={l.enter}
        favicon={
          <span style={{ width: 20, height: 20, borderRadius: 5, background: color.lime, color: color.graphite, fontFamily: font.heading, fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {l.name[0]}
          </span>
        }
      >
        <Page l={l} />
      </UrlBarCta>
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Owner, durationInFrames: DURATION, still: 170, labels };
export default video;
