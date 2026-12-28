// "Rápido no celular" (web): remocn phone-scroll. A phone rises with a small business site that loads in a blink
// (lime load bar + timer), then a flick scrolls it down to the WhatsApp button; the headline beside it gives the number.
import { interpolate, useCurrentFrame } from 'remotion';
import { PhoneScroll } from '@/components/remocn/phone-scroll';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  eyebrow: string;
  /** Headline beside the phone; it must end with `accent` (set in violet pop). */
  label: string;
  accent: string;
  name: string;
  book: string;
  hero: string;
  loaded: string;
  decimal: ',' | '.';
  cards: [string, string][];
  cta: string;
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    eyebrow: 'Celular · 4G',
    label: 'No 4G, abre em 1,1 s.',
    accent: '1,1 s.',
    name: 'Pousada na Serra',
    book: 'Reservar',
    hero: 'Seu fim de semana na serra começa aqui.',
    loaded: 'Carregado',
    decimal: ',',
    cards: [['Quartos', 'Vista para o vale · café incluso'], ['Como chegar', '15 min do centro'], ['Avaliações', '★ 4,9 · 128 hóspedes']],
    cta: 'Chamar no WhatsApp',
  },
  en: {
    eyebrow: 'Mobile · 4G',
    label: 'On 4G, it opens in 1.1 s.',
    accent: '1.1 s.',
    name: 'Mountain Guesthouse',
    book: 'Book',
    hero: 'Your weekend in the mountains starts here.',
    loaded: 'Loaded',
    decimal: '.',
    cards: [['Rooms', 'Valley view · breakfast included'], ['Getting here', '15 min from downtown'], ['Reviews', '★ 4.9 · 128 guests']],
    cta: 'Message on WhatsApp',
  },
  es: {
    eyebrow: 'Móvil · 4G',
    label: 'En 4G, abre en 1,1 s.',
    accent: '1,1 s.',
    name: 'Posada en la Sierra',
    book: 'Reservar',
    hero: 'Tu fin de semana en la sierra empieza aquí.',
    loaded: 'Cargado',
    decimal: ',',
    cards: [['Habitaciones', 'Vista al valle · desayuno incluido'], ['Cómo llegar', '15 min del centro'], ['Reseñas', '★ 4,9 · 128 huéspedes']],
    cta: 'Escribir por WhatsApp',
  },
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const LOAD = [14, 30]; // frames: the bar fills while the phone levels

/** The phone's screen: 393 pt wide, scrolled by PhoneScroll. */
function Screen({ l }: { l: Labels }) {
  const f = useCurrentFrame();
  const load = interpolate(f, LOAD, [0, 1], clamp);
  const shown = interpolate(f, [LOAD[1] - 4, LOAD[1] + 6], [0, 1], clamp);
  const ms = (load * 1.1).toFixed(1).replace('.', l.decimal);
  const text = { fontFamily: font.body, color: color.paper };
  return (
    <div style={{ ...text, background: color.graphite, minHeight: 1500, padding: '58px 20px 40px' }}>
      <div style={{ height: 4, borderRadius: 2, background: color.border, overflow: 'hidden', opacity: 1 - shown * 0.6 }}>
        <div style={{ height: '100%', width: `${load * 100}%`, background: color.lime }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
        <span style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 19, letterSpacing: '-0.03em' }}>{l.name}</span>
        <span style={{ fontSize: 13, color: color.muted }}>{`${l.loaded} · ${ms} s`}</span>
      </div>
      <div style={{ opacity: shown, transform: `translateY(${(1 - shown) * 16}px)` }}>
        <div
          style={{
            marginTop: 18,
            height: 300,
            borderRadius: 18,
            background: `linear-gradient(160deg, ${color.moss}, ${color.graphite2} 75%)`,
            padding: 22,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            gap: 16,
          }}
        >
          <span style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 30, lineHeight: 1.05, letterSpacing: '-0.03em' }}>{l.hero}</span>
          <span style={{ alignSelf: 'flex-start', background: color.lime, color: color.graphite, fontWeight: 600, fontSize: 15, borderRadius: 999, padding: '10px 18px' }}>{l.book}</span>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{ flex: 1, height: 92, borderRadius: 12, background: color.graphite2 }} />
          ))}
        </div>
        {l.cards.map(([title, meta]) => (
          <div key={title} style={{ marginTop: 14, borderRadius: 16, background: color.graphite2, border: `1px solid ${color.border}`, padding: '18px 18px 20px' }}>
            <div style={{ fontFamily: font.heading, fontWeight: 500, fontSize: 21, letterSpacing: '-0.03em' }}>{title}</div>
            <div style={{ marginTop: 6, fontSize: 15, color: color.muted }}>{meta}</div>
            <div style={{ marginTop: 16, height: 120, borderRadius: 10, background: 'rgba(241,245,234,0.05)' }} />
          </div>
        ))}
        <div style={{ marginTop: 22, background: color.lime, color: color.graphite, fontWeight: 600, fontSize: 17, borderRadius: 999, padding: '16px 0', textAlign: 'center' }}>{l.cta}</div>
      </div>
    </div>
  );
}

function Speed({ labels: l }: { labels: Labels }) {
  return (
    <PhoneScroll
      theme="dark"
      background="transparent"
      accent={color.pop} // only the headline's number: the custom screen keeps its own lime
      ink={color.paper}
      fontFamily={font.body}
      eyebrow={l.eyebrow}
      label={l.label}
      labelAccent={l.accent}
      stops={[640]}
      motionBlur
    >
      <Screen l={l} />
    </PhoneScroll>
  );
}

const video: VideoModule<Labels> = { component: Speed, durationInFrames: 150, still: 110, labels };
export default video;
