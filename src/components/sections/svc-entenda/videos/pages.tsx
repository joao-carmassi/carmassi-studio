// "As páginas que o seu negócio precisa" (web): remocn bento-build. The site's pages fly in as a bento grid (Home,
// rooms/services, menu, gallery, about, contact, blog), each with a tiny wireframe; the spotlight then walks
// rooms -> menu -> contact (pousada, restaurante, consultório), and the grid fades out for the loop.
import type React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { BentoBuild, type BentoTile } from '@/components/remocn/bento-build';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  eyebrow: string;
  heading: string;
  /** [title, description] per page, in the order of `ART`. */
  pages: [string, string][];
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    eyebrow: 'De 4 a 10 páginas',
    heading: 'Seu site, página por página.',
    pages: [
      ['Home', 'O que você faz e como chamar.'],
      ['Acomodações', 'Quartos, fotos reais e preço.'],
      ['Cardápio', 'Pratos e preços.'],
      ['Galeria', 'O lugar em fotos.'],
      ['Sobre', 'Por que confiar.'],
      ['Contato', 'WhatsApp e mapa.'],
      ['Blog', 'Dicas que trazem cliente pelo Google.'],
    ],
  },
  en: {
    eyebrow: '4 to 10 pages',
    heading: 'Your site, page by page.',
    pages: [
      ['Home', 'What you do and how to reach you.'],
      ['Rooms', 'Real photos and prices.'],
      ['Menu', 'Dishes and prices.'],
      ['Gallery', 'The place in photos.'],
      ['About', 'Why trust you.'],
      ['Contact', 'WhatsApp and map.'],
      ['Blog', 'Tips that bring customers from Google.'],
    ],
  },
  es: {
    eyebrow: 'De 4 a 10 páginas',
    heading: 'Tu web, página a página.',
    pages: [
      ['Inicio', 'Qué haces y cómo contactarte.'],
      ['Habitaciones', 'Fotos reales y precios.'],
      ['Carta', 'Platos y precios.'],
      ['Galería', 'El lugar en fotos.'],
      ['Nosotros', 'Por qué confiar.'],
      ['Contacto', 'WhatsApp y mapa.'],
      ['Blog', 'Consejos que traen clientes desde Google.'],
    ],
  },
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const DURATION = 160;
const line = (w: string | number, c: string = color.muted, h = 6): React.CSSProperties => ({
  width: w,
  height: h,
  borderRadius: h,
  background: c,
  opacity: 0.45,
});
const photo: React.CSSProperties = { borderRadius: 8, background: `linear-gradient(160deg, ${color.moss}, ${color.graphite} 90%)` };

/** Tiny wireframes of each page, drawn above the tile text (composition px). */
function Art({ bottom = 84, children, style }: { bottom?: number; children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ position: 'absolute', left: 18, right: 18, top: 18, bottom, display: 'flex', ...style }}>{children}</div>;
}

const ART: React.ReactNode[] = [
  // Home: nav, hero with headline bars and the lime call button
  <Art key="home" bottom={104} style={{ flexDirection: 'column', gap: 10 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={line(70, color.paper, 8)} />
      <div style={{ ...line(34), marginLeft: 'auto' }} />
      <div style={line(34)} />
      <div style={line(34)} />
    </div>
    <div style={{ ...photo, flex: 1, padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 10 }}>
      <div style={line('70%', color.paper, 14)} />
      <div style={line('48%', color.paper, 14)} />
      <div style={{ width: 96, height: 26, borderRadius: 99, background: color.lime, marginTop: 6 }} />
    </div>
  </Art>,
  // Rooms / services: three cards with photo, name and price
  <Art key="rooms" style={{ gap: 10 }}>
    {[0, 1, 2].map((k) => (
      <div key={k} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ ...photo, flex: 1 }} />
        <div style={line('80%')} />
        <div style={{ ...line('40%', color.lime), opacity: 0.9 }} />
      </div>
    ))}
  </Art>,
  // Menu: dish ........ price
  <Art key="menu" style={{ flexDirection: 'column', justifyContent: 'center', gap: 11 }}>
    {['55%', '40%', '62%'].map((w) => (
      <div key={w} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={line(w)} />
        <div style={{ flex: 1, borderBottom: `2px dotted ${color.border}` }} />
        <div style={{ ...line(22, color.lime), opacity: 0.9 }} />
      </div>
    ))}
  </Art>,
  // Gallery: photo grid
  <Art key="gallery" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <div key={k} style={{ ...photo, opacity: k % 2 ? 0.7 : 1 }} />
    ))}
  </Art>,
  // About: portrait + bio lines
  <Art key="about" style={{ alignItems: 'center', gap: 12 }}>
    <div style={{ width: 46, height: 46, borderRadius: 99, flexShrink: 0, ...photo }} />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={line('90%')} />
      <div style={line('70%')} />
      <div style={line('80%')} />
    </div>
  </Art>,
  // Contact: map with a pin, WhatsApp pill
  <Art key="contact" style={{ ...photo, position: 'absolute', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${color.border} 1px, transparent 1px), linear-gradient(90deg, ${color.border} 1px, transparent 1px)`, backgroundSize: '18px 18px', borderRadius: 8 }} />
    <div style={{ width: 16, height: 16, borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', background: color.lime, position: 'relative' }} />
  </Art>,
  // Blog: posts with thumbnails; the newest carries the page's one violet mark
  <Art key="blog" style={{ gap: 14 }}>
    {[0, 1, 2].map((k) => (
      <div key={k} style={{ flex: 1, display: 'flex', gap: 8 }}>
        <div style={{ ...photo, width: 44, flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 7, paddingTop: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {k === 0 ? <div style={{ width: 8, height: 8, borderRadius: 99, background: color.pop, flexShrink: 0 }} /> : null}
            <div style={line('90%')} />
          </div>
          <div style={line('60%')} />
        </div>
      </div>
    ))}
  </Art>,
];

const SPANS: [number, number][] = [[2, 2], [2, 1], [1, 1], [1, 1], [1, 1], [1, 1], [2, 1]];

function Pages({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  const out = interpolate(f, [DURATION - 16, DURATION - 2], [1, 0], clamp);
  const tiles: BentoTile[] = l.pages.map(([title, description], i) => ({ title, description, span: SPANS[i], art: ART[i] }));
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <BentoBuild
        theme="dark"
        background="transparent"
        accent={color.lime}
        ink={color.paper}
        fontFamily={font.body}
        eyebrow={l.eyebrow}
        heading={l.heading}
        headingSize={58}
        tiles={tiles}
        columns={4}
        highlightOrder={[1, 2, 5]}
      />
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Pages, durationInFrames: DURATION, still: 40, labels };
export default video;
