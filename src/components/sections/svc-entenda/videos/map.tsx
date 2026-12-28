// "Mapas e interfaces interativas" (apps): remocn world-signups. The Mapa Turístico de São Bento do Sapucaí, live:
// visitors from Brazil and abroad open places on the map (pin, arc, chip, feed row) while the visit counter ticks;
// the headline above says it runs in the browser, with no app to install.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { WorldSignups } from '@/components/remocn/world-signups';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  /** Headline above the map; it must end with `accent` (set in lime). */
  label: string;
  accent: string;
  title: string;
  counter: string;
  delta: string;
  feed: string;
  range: string;
  /** [Brazil, Argentina, Portugal, Chile, USA] */
  countries: string[];
  /** Visitor's city per pin, same order as PINS. */
  cities: string[];
  /** Place each visitor opened, same order as PINS; long names go with short cities so the feed row fits. */
  places: string[];
}

// Visitor, origin (code + lon/lat) and landing frame. Names are the same in every language.
const PINS = [
  { name: 'Ana Lima', country: 'BR', lon: -46.63, lat: -23.55, at: 26 },
  { name: 'Juan Díaz', country: 'AR', lon: -58.38, lat: -34.6, at: 38 },
  { name: 'Inês Lobo', country: 'PT', lon: -9.14, lat: 38.72, at: 50 },
  { name: 'Bia Rocha', country: 'BR', lon: -43.17, lat: -22.91, at: 62 },
  { name: 'Tom Hill', country: 'US', lon: -74.0, lat: 40.71, at: 74 },
  { name: 'Lucía Gil', country: 'CL', lon: -70.65, lat: -33.45, at: 86 },
  { name: 'Caio Reis', country: 'BR', lon: -43.94, lat: -19.92, at: 98 },
  { name: 'Rita Melo', country: 'BR', lon: -49.27, lat: -25.43, at: 110 },
];
// shortcut: counts stay under 1000 because the scene formats thousands with ',' (wrong in pt/es); add a separator prop if they grow.
const COUNTS = [
  { code: 'BR', count: 412 },
  { code: 'AR', count: 96 },
  { code: 'PT', count: 58 },
  { code: 'CL', count: 41 },
  { code: 'US', count: 33 },
];

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    label: 'Mapa interativo, sem instalar app.',
    accent: 'sem instalar app.',
    title: 'Mapa Turístico · São Bento do Sapucaí',
    counter: 'Visitas hoje',
    delta: 'Mais de 40 lugares',
    feed: 'Abriram agora',
    range: 'Hoje',
    countries: ['Brasil', 'Argentina', 'Portugal', 'Chile', 'EUA'],
    cities: ['São Paulo', 'Buenos Aires', 'Lisboa', 'Rio de Janeiro', 'Nova York', 'Santiago', 'Belo Horizonte', 'Curitiba'],
    places: ['Pedra do Baú', 'Pousada', 'Restaurante', 'Trilha', 'Mirante', 'Cachoeira', 'Café', 'Bauzinho'],
  },
  en: {
    label: 'Interactive map, no app to install.',
    accent: 'no app to install.',
    title: 'Tourist Map · São Bento do Sapucaí',
    counter: 'Visits today',
    delta: 'Over 40 places',
    feed: 'Just opened',
    range: 'Today',
    countries: ['Brazil', 'Argentina', 'Portugal', 'Chile', 'USA'],
    cities: ['São Paulo', 'Buenos Aires', 'Lisbon', 'Rio de Janeiro', 'New York', 'Santiago', 'Belo Horizonte', 'Curitiba'],
    places: ['Pedra do Baú', 'Guesthouse', 'Restaurant', 'Trail', 'Lookout', 'Waterfall', 'Café', 'Bauzinho'],
  },
  es: {
    label: 'Mapa interactivo, sin instalar app.',
    accent: 'sin instalar app.',
    title: 'Mapa Turístico · São Bento do Sapucaí',
    counter: 'Visitas hoy',
    delta: 'Más de 40 lugares',
    feed: 'Abrieron ahora',
    range: 'Hoy',
    countries: ['Brasil', 'Argentina', 'Portugal', 'Chile', 'EE. UU.'],
    cities: ['São Paulo', 'Buenos Aires', 'Lisboa', 'Río de Janeiro', 'Nueva York', 'Santiago', 'Belo Horizonte', 'Curitiba'],
    places: ['Pedra do Baú', 'Posada', 'Restaurante', 'Sendero', 'Mirador', 'Cascada', 'Café', 'Bauzinho'],
  },
};

const DURATION = 180;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

function MapVideo({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  // Fade the whole stage out at the end so the loop restarts from the scene's own fade-in.
  const out = interpolate(f, [DURATION - 18, DURATION - 2], [1, 0], clamp);
  const head = interpolate(f, [2, 16], [0, 1], clamp);
  const lead = l.label.slice(0, l.label.length - l.accent.length);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: font.heading,
          fontWeight: 500,
          fontSize: 60,
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          color: color.paper,
          opacity: head,
          transform: `translateY(${(1 - head) * 14}px)`,
        }}
      >
        {lead}
        <span style={{ fontWeight: 800, color: color.lime }}>{l.accent}</span>
      </div>
      <AbsoluteFill style={{ transform: 'translateY(58px)' }}>
        <WorldSignups
          theme="dark"
          background="transparent"
          accent={color.lime}
          // violet pop: the live visit counter, the map in use right now
          liveColor={color.pop}
          ink={color.paper}
          fontFamily={font.body}
          scale={0.8}
          title={l.title}
          counterLabel={l.counter}
          delta={l.delta}
          feedLabel={l.feed}
          rangeLabel={l.range}
          startCount={640}
          signups={PINS.map((p, i) => ({ ...p, city: l.cities[i], plan: l.places[i] }))}
          countries={COUNTS.map((c, i) => ({ ...c, name: l.countries[i] }))}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: MapVideo, durationInFrames: DURATION, still: 145, labels };
export default video;
