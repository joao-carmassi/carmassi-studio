// "React, TypeScript e Tailwind, com acessibilidade e performance medidas" (apps): remocn code-morph. A loose
// booking button (a clickable div, untyped props) morphs into a typed React component that renders a real <button>
// with Tailwind classes; then the two measured results pop beside it (WCAG AA, LCP). It morphs back to loop.
import { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CodeMorph } from '@/components/remocn/code-morph';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  eyebrow: string;
  /** Headline; it must end with `accent` (set in violet, the pop). */
  label: string;
  accent: string;
  /** Component name and button text inside the code. */
  component: string;
  button: string;
  file: string;
  a11y: string;
  a11yNote: string;
  perf: string;
  perfNote: string;
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    eyebrow: 'React · TypeScript · Tailwind',
    label: 'Tipado, acessível e medido.',
    accent: 'medido.',
    component: 'Reserva',
    button: 'Reservar',
    file: 'reserva.tsx',
    a11y: 'WCAG AA',
    a11yNote: 'Teclado e leitor de tela',
    perf: 'LCP 1,1 s',
    perfNote: 'Medido a cada entrega',
  },
  en: {
    eyebrow: 'React · TypeScript · Tailwind',
    label: 'Typed, accessible, measured.',
    accent: 'measured.',
    component: 'Booking',
    button: 'Book now',
    file: 'booking.tsx',
    a11y: 'WCAG AA',
    a11yNote: 'Keyboard and screen reader',
    perf: 'LCP 1.1 s',
    perfNote: 'Measured every release',
  },
  es: {
    eyebrow: 'React · TypeScript · Tailwind',
    label: 'Tipado, accesible y medido.',
    accent: 'medido.',
    component: 'Reserva',
    button: 'Reservar',
    file: 'reserva.tsx',
    a11y: 'WCAG AA',
    a11yNote: 'Teclado y lector de pantalla',
    perf: 'LCP 1,1 s',
    perfNote: 'Medido en cada entrega',
  },
};

const DURATION = 210;
const TO_TYPED = 24; // frames: the loose div becomes the typed button
const BACK = 174; // morph back to the first code; it ends on frame 204, matching frame 0
const NO_BACK_HIGHLIGHT = { 'highlight:1': { start: DURATION * 10 } } as const;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const before = (l: Labels) => `export function ${l.component}(props) {
  return (
    <div onClick={props.onBook}>
      ${l.button}
    </div>
  );
}`;

const after = (l: Labels) => `type Props = { onBook: () => void };

export function ${l.component}({ onBook }: Props) {
  return (
    <button
      onClick={onBook}
      className="rounded-full px-6 py-3"
    >
      ${l.button}
    </button>
  );
}`;

/** A measured result: big value + small note; fades in after the morph, out before the morph back. */
function Metric({ value, note, at }: { value: string; note: string; at: number }) {
  const f = useCurrentFrame();
  const show = interpolate(f, [at, at + 10], [0, 1], clamp) * interpolate(f, [BACK - 12, BACK], [1, 0], clamp);
  return (
    <div style={{ opacity: show, transform: `translateY(${(1 - show) * 14}px)`, display: 'flex', alignItems: 'center', gap: 16 }}>
      <span style={{ width: 14, height: 14, borderRadius: 999, background: color.pop, flexShrink: 0 }} />
      <div>
        <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 40, lineHeight: 1, letterSpacing: '-0.03em', color: color.paper }}>{value}</div>
        <div style={{ fontFamily: font.body, fontWeight: 500, fontSize: 20, marginTop: 6, color: color.muted }}>{note}</div>
      </div>
    </div>
  );
}

function Stack({ labels: l }: { labels: Labels }) {
  const head = l.label.slice(0, l.label.length - l.accent.length);
  // Stable props: CodeMorph re-diffs the code whenever `steps` changes identity.
  const steps = useMemo(() => [{ at: 0, code: before(l) }, { at: TO_TYPED, code: after(l) }, { at: BACK, code: before(l) }], [l]);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'transparent' }}>
      <div style={{ position: 'absolute', left: 64, top: 0, bottom: 0, width: 500, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 36 }}>
        <div>
          <div style={{ fontFamily: font.body, fontWeight: 600, fontSize: 20, color: color.lime, letterSpacing: '0.02em' }}>{l.eyebrow}</div>
          <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 64, lineHeight: 1.02, letterSpacing: '-0.035em', color: color.paper, marginTop: 14 }}>
            {head}
            {/* violet pop: "measured", the same idea as the two measured results (their dots) */}
            <span style={{ color: color.pop }}>{l.accent}</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Metric value={l.a11y} note={l.a11yNote} at={64} />
          <Metric value={l.perf} note={l.perfNote} at={78} />
        </div>
      </div>
      {/* CodeMorph centres its panel in the nearest positioned box: the right column. */}
      <div style={{ position: 'absolute', left: 600, right: 24, top: 0, bottom: 0 }}>
        <CodeMorph
          theme="dark"
          accentColor={color.lime}
          fontSize={20}
          filename={l.file}
          steps={steps}
          morphDuration={30}
          // no highlight on the way back, so the last frame matches the first
          timing={NO_BACK_HIGHLIGHT}
        />
      </div>
    </div>
  );
}

const video: VideoModule<Labels> = { component: Stack, durationInFrames: DURATION, still: 150, labels };
export default video;
