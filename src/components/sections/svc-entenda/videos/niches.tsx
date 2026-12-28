// "Layout sob medida, sem tema pronto" (web): remocn wireframe-to-final, three times. A blueprint draws and fills into
// a pousada site (booking to WhatsApp), then a restaurant (menu), then a practice (booking slots); the headline beside
// it names the niche each design was made for.
import type { CSSProperties, ReactNode } from 'react';
import { useMemo } from 'react';
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from 'remotion';
import { WireframeToFinal, type WireframeElement } from '@/components/remocn/wireframe-to-final';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  eyebrow: string;
  headline: string;
  /** Niche name (violet pop, rolls with each design) and what its site does best. */
  niches: [string, string][];
  inn: { name: string; hero: string; title: string; datesLabel: string; dates: string; guestsLabel: string; guests: string; send: string };
  food: { name: string; open: string; menu: string; dishes: string[] };
  clinic: { name: string; specialty: string; pitch: string; book: string; slots: string[] };
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    eyebrow: 'Sem tema pronto',
    headline: 'Um layout para cada negócio:',
    niches: [['Pousada', 'Reserva no WhatsApp'], ['Restaurante', 'Cardápio no celular'], ['Consultório', 'Agendamento em poucos passos']],
    inn: { name: 'Pousada na Serra', hero: 'Seu fim de semana na serra.', title: 'Reservar', datesLabel: 'Datas', dates: '12 – 14 mar', guestsLabel: 'Hóspedes', guests: '2 hóspedes', send: 'Enviar no WhatsApp' },
    food: { name: 'Cantina do Porto', open: 'Aberto hoje · 11h–23h', menu: 'Ver cardápio', dishes: ['Moqueca', 'Risoto de camarão', 'Pudim da casa'] },
    clinic: { name: 'Dra. Ana Lima', specialty: 'Dermatologia', pitch: 'Cuidado com a sua pele, sem pressa.', book: 'Agendar', slots: ['09:00', '10:30', '14:00'] },
  },
  en: {
    eyebrow: 'No ready-made theme',
    headline: 'A layout for every business:',
    niches: [['Guesthouse', 'Bookings on WhatsApp'], ['Restaurant', 'Menu on the phone'], ['Practice', 'Booking in a few steps']],
    inn: { name: 'Mountain Guesthouse', hero: 'Your weekend in the mountains.', title: 'Book', datesLabel: 'Dates', dates: 'Mar 12 – 14', guestsLabel: 'Guests', guests: '2 guests', send: 'Send on WhatsApp' },
    food: { name: 'Harbour Kitchen', open: 'Open today · 11am–11pm', menu: 'See the menu', dishes: ['Fish stew', 'Shrimp risotto', 'House flan'] },
    clinic: { name: 'Dr. Ana Lima', specialty: 'Dermatology', pitch: 'Skin care, never rushed.', book: 'Book', slots: ['9:00', '10:30', '2:00'] },
  },
  es: {
    eyebrow: 'Sin plantilla',
    headline: 'Un diseño para cada negocio:',
    niches: [['Posada', 'Reservas por WhatsApp'], ['Restaurante', 'La carta en el móvil'], ['Consultorio', 'Turnos en pocos pasos']],
    inn: { name: 'Posada en la Sierra', hero: 'Tu fin de semana en la sierra.', title: 'Reservar', datesLabel: 'Fechas', dates: '12 – 14 mar', guestsLabel: 'Huéspedes', guests: '2 huéspedes', send: 'Enviar por WhatsApp' },
    food: { name: 'Cantina del Puerto', open: 'Abierto hoy · 11h–23h', menu: 'Ver la carta', dishes: ['Moqueca', 'Risotto de camarones', 'Flan de la casa'] },
    clinic: { name: 'Dra. Ana Lima', specialty: 'Dermatología', pitch: 'Cuidamos tu piel, sin prisa.', book: 'Agendar', slots: ['09:00', '10:30', '14:00'] },
  },
};

const CYCLE = 80; // frames per niche: blueprint, fill, hold, fade
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** One piece of a site, in the scene's 1600 x 1000 units: drawn as a blueprint rect, then rendered as HTML. */
interface Item {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  /** Cards draw as boxes first; everything else draws as content. */
  card?: boolean;
  style?: CSSProperties;
  children?: ReactNode;
}

const photo = `linear-gradient(160deg, ${color.moss}, ${color.graphite2} 80%)`;
const pill: CSSProperties = { background: color.lime, color: color.graphite, fontWeight: 600, justifyContent: 'center' };
const heading = (size: number): CSSProperties => ({ fontFamily: font.heading, fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: '-0.03em' });

function inn(l: Labels['inn']): Item[] {
  const field = (y: number, label: string, value: string): Item[] => [
    { x: 1044, y, w: 452, h: 120, r: 18, style: { background: color.graphite, border: `2px solid ${color.border}` } },
    { x: 1072, y: y + 18, w: 300, h: 30, style: { fontSize: 24, color: color.muted }, children: label },
    { x: 1072, y: y + 54, w: 400, h: 46, style: { fontSize: 38, fontWeight: 600 }, children: value },
  ];
  return [
    { x: 64, y: 22, w: 560, h: 52, style: heading(40), children: l.name },
    { x: 64, y: 128, w: 900, h: 808, r: 28, card: true, style: { background: photo } },
    { x: 112, y: 700, w: 800, h: 190, style: { ...heading(76), alignItems: 'flex-end' }, children: l.hero },
    { x: 1004, y: 128, w: 532, h: 808, r: 28, card: true, style: { background: color.graphite2, border: `2px solid ${color.border}` } },
    { x: 1044, y: 170, w: 400, h: 60, style: heading(52), children: l.title },
    ...field(270, l.datesLabel, l.dates),
    ...field(420, l.guestsLabel, l.guests),
    { x: 1044, y: 796, w: 452, h: 100, r: 50, style: { ...pill, fontSize: 34 }, children: l.send },
  ];
}

function food(l: Labels['food']): Item[] {
  return [
    { x: 64, y: 140, w: 1100, h: 120, style: heading(108), children: l.name },
    { x: 64, y: 290, w: 560, h: 68, r: 34, style: { background: color.moss, color: color.lime, fontSize: 30, fontWeight: 600, justifyContent: 'center' }, children: l.open },
    { x: 1256, y: 150, w: 280, h: 84, r: 42, style: { ...pill, fontSize: 32 }, children: l.menu },
    ...l.dishes.flatMap((dish, i): Item[] => {
      const x = 64 + i * 504;
      return [
        { x, y: 420, w: 480, h: 516, r: 24, card: true, style: { background: color.graphite2, border: `2px solid ${color.border}` } },
        { x: x + 22, y: 442, w: 436, h: 320, r: 16, style: { background: photo } },
        { x: x + 22, y: 790, w: 436, h: 52, style: { ...heading(42), fontWeight: 500 }, children: dish },
        { x: x + 22, y: 862, w: 200, h: 16, r: 8, style: { background: color.border } },
      ];
    }),
  ];
}

function clinic(l: Labels['clinic']): Item[] {
  return [
    { x: 64, y: 22, w: 560, h: 52, style: heading(40), children: l.name },
    { x: 64, y: 300, w: 600, h: 40, style: { fontSize: 32, color: color.lime, fontWeight: 600 }, children: l.specialty },
    { x: 64, y: 360, w: 840, h: 300, style: { ...heading(100), alignItems: 'flex-start' }, children: l.pitch },
    { x: 64, y: 750, w: 320, h: 100, r: 50, style: { ...pill, fontSize: 38 }, children: l.book },
    { x: 1060, y: 260, w: 440, h: 440, r: 220, card: true, style: { background: photo } },
    ...l.slots.map((slot, i): Item => ({
      x: 1000 + i * 190,
      y: 770,
      w: 170,
      h: 80,
      r: 40,
      style: i === 1 ? { ...pill, fontSize: 32 } : { border: `2px solid ${color.border}`, fontSize: 32, justifyContent: 'center' },
      children: slot,
    })),
  ];
}

const toElements = (items: Item[]): WireframeElement[] => [
  { t: 'l', x: 0, y: 96, x2: 1600, y2: 96 },
  ...items.map((i): WireframeElement => ({ t: 'r', x: i.x, y: i.y, w: i.w, h: i.h, r: i.r ?? 8, f: i.card ? 'card' : 'block' })),
];

function Site({ items }: { items: Item[] }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: color.graphite, color: color.paper, fontFamily: font.body }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 96, height: 2, background: color.border }} />
      {items.map((i, k) => (
        <div
          key={k}
          style={{ position: 'absolute', left: i.x, top: i.y, width: i.w, height: i.h, borderRadius: i.r, display: 'flex', alignItems: 'center', boxSizing: 'border-box', whiteSpace: i.h < 130 ? 'nowrap' : undefined, ...i.style }}
        >
          {i.children}
        </div>
      ))}
    </div>
  );
}

function Niches({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  const sites = useMemo(() => [inn(l.inn), food(l.food), clinic(l.clinic)], [l]);
  const elements = useMemo(() => sites.map(toElements), [sites]);
  const n = Math.min(2, Math.floor(f / CYCLE));
  const local = f - n * CYCLE;
  const fade = interpolate(local, [CYCLE - 8, CYCLE], [1, 0], clamp);
  const rise = interpolate(local, [4, 16], [0, 1], clamp);
  const [name, tag] = l.niches[n];
  return (
    <AbsoluteFill>
      {sites.map((items, i) => (
        <Sequence key={i} from={i * CYCLE} durationInFrames={CYCLE}>
          <AbsoluteFill style={{ transform: 'translateX(250px) scale(0.8)', opacity: fade }}>
            <WireframeToFinal
              theme="dark"
              background="transparent"
              accent={color.lime}
              ink={color.muted}
              fontFamily={font.mono}
              glow={0.6}
              speed={2.5}
              captions={['', '']}
              measurements={['1440', '900', '']}
              timing={{ boxes: { length: 26 }, content: { length: 36 }, sweep: { start: 84, length: 36 } }}
              elements={elements[i]}
            >
              <Site items={items} />
            </WireframeToFinal>
          </AbsoluteFill>
        </Sequence>
      ))}
      <div style={{ position: 'absolute', left: 64, top: 0, bottom: 0, width: 440, display: 'flex', flexDirection: 'column', justifyContent: 'center', color: color.paper }}>
        <div style={{ fontFamily: font.body, fontWeight: 500, fontSize: 24, color: color.muted }}>{l.eyebrow}</div>
        <div style={{ ...heading(60), marginTop: 18 }}>{l.headline}</div>
        <div style={{ opacity: rise * fade, transform: `translateY(${(1 - rise) * 24}px)` }}>
          <div style={{ ...heading(64), color: color.pop, marginTop: 14 }}>{name}</div>
          <div style={{ fontFamily: font.body, fontWeight: 500, fontSize: 26, color: color.muted, marginTop: 14 }}>{tag}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Niches, durationInFrames: CYCLE * 3, still: 66, labels };
export default video;
