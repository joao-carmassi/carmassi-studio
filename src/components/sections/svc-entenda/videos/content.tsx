// "Textos e fotos que fazem o cliente chamar" (web): remocn shot-answers. A guest's question rises on the left
// ("Vocês aceitam pet?") and turns into the answer in lime, while the pousada's page beside it (photo + FAQ) lights
// the row that already answers it, in the video's one violet mark: the site replies before the WhatsApp does.
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { ShotAnswers } from '@/components/remocn/shot-answers';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  question: string;
  /** Words it shares with `question` glide into place; the new ones blur in, in lime. */
  answer: string;
  url: string;
  name: string;
  photo: string;
  /** Question / answer rows on the page; the last one is the asked one and lights up. */
  faq: [string, string][];
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    question: 'Vocês aceitam pet?',
    answer: 'Sim, pet é bem-vindo.',
    url: 'pousadanaserra.com.br',
    name: 'Pousada na Serra',
    photo: 'Suíte Vale · vista para a serra',
    faq: [['Quanto custa?', 'Diária a partir de R$ 380'], ['Onde fica?', '15 min do centro'], ['Aceita pet?', 'Sim, sem taxa extra']],
  },
  en: {
    question: 'Do you allow pets?',
    answer: 'Yes, pets are welcome.',
    url: 'mountainguesthouse.com',
    name: 'Mountain Guesthouse',
    photo: 'Valley Suite · mountain view',
    faq: [['How much?', 'From $90 a night'], ['Where is it?', '15 min from downtown'], ['Pets allowed?', 'Yes, no extra fee']],
  },
  es: {
    question: '¿Aceptan mascotas?',
    answer: 'Sí, las mascotas son bienvenidas.',
    url: 'posadaenlasierra.com',
    name: 'Posada en la Sierra',
    photo: 'Suite Valle · vista a la sierra',
    faq: [['¿Cuánto cuesta?', 'Desde $90 la noche'], ['¿Dónde queda?', 'A 15 min del centro'], ['¿Aceptan mascotas?', 'Sí, sin costo extra']],
  },
};

const DURATION = 180;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
// shot-answers paces itself to the clip (k = 180 / 140): the question turns at ~75, the answer settles by ~120.
const LIGHT = [92, 106];

/** The pousada's page inside the browser window: a photo of the suite and the FAQ that answers. */
function Page({ l }: { l: Labels }) {
  const f = useCurrentFrame();
  const lit = interpolate(f, LIGHT, [0, 1], clamp);
  const last = l.faq.length - 1;
  return (
    <AbsoluteFill style={{ background: color.graphite, fontFamily: font.body, color: color.paper, flexDirection: 'row', padding: 18, gap: 18 }}>
      <div style={{ flex: '0 0 46%', position: 'relative', borderRadius: 12, overflow: 'hidden' }}>
        <svg viewBox="0 0 300 340" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="carm-content-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color.graphite2} />
              <stop offset="1" stopColor={color.moss} />
            </linearGradient>
          </defs>
          <rect width="300" height="340" fill="url(#carm-content-sky)" />
          <circle cx="210" cy="120" r="34" fill={color.lime} opacity="0.55" />
          <path d="M0 230 L70 150 L120 200 L185 120 L260 210 L300 180 L300 340 L0 340 Z" fill={color.limeDeep} />
          <path d="M0 270 L90 210 L160 260 L230 215 L300 255 L300 340 L0 340 Z" fill={color.moss} />
          <path d="M0 340 L0 300 L120 280 L300 300 L300 340 Z" fill={color.graphite2} />
        </svg>
        <div style={{ position: 'absolute', left: 12, bottom: 12, right: 12, fontSize: 13, fontWeight: 500, color: color.paper }}>{l.photo}</div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
        <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 24, letterSpacing: '-0.03em', marginBottom: 4 }}>{l.name}</div>
        {l.faq.map(([q, a], i) => {
          const on = i === last ? lit : 0;
          return (
            <div
              key={q}
              style={{
                borderRadius: 12,
                padding: '10px 14px',
                background: color.graphite2,
                border: `1.5px solid color-mix(in srgb, ${color.pop} ${on * 100}%, ${color.border})`,
                transform: `scale(${1 + on * 0.03})`,
              }}
            >
              <div style={{ fontSize: 14, color: color.muted }}>{q}</div>
              <div style={{ marginTop: 4, fontSize: 17, fontWeight: 600, color: on > 0.5 ? color.pop : color.paper }}>{a}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

function Content({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  const { durationInFrames: d } = useVideoConfig();
  // The scene ends settled; fade it out so the loop restarts from the empty stage it opens on.
  const out = interpolate(f, [d - 16, d - 2], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <ShotAnswers
        theme="dark"
        background="transparent"
        accent={color.lime}
        ink={color.paper}
        fontFamily={font.heading}
        question={l.question}
        answer={l.answer}
        url={l.url}
        // Headline stays ~56 px; at 1.1 the window ran to 6 px from the panel's right edge.
        scale={1.06}
      >
        <Page l={l} />
      </ShotAnswers>
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Content, durationInFrames: DURATION, still: 150, labels };
export default video;
