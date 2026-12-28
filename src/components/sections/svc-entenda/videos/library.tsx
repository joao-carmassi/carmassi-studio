// "Design system e biblioteca de componentes" (apps): remocn token-tags. A button component and its states sit in a
// card; token tags (colour, radius, font, spacing) draw out of it, the same button shows up in three client screens,
// then the radius token changes once and every button, in the card and in every screen, follows it together.
import type { CSSProperties } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { TokenTags } from '@/components/remocn/token-tags';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  eyebrow: string;
  /** Headline; it must end with `accent` (set in lime). */
  label: string;
  accent: string;
  button: string;
  confirm: string;
  /** Padrão, Carregando, Desabilitado, Erro. */
  variants: [string, string, string, string];
  /** Token names: colour, radius before, radius after, font, spacing. */
  tokens: { color: string; radius: string; radiusAfter: string; font: string; space: string };
  /** Client screens: name and the call to action that reuses the button. */
  screens: [string, string][];
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    eyebrow: 'Biblioteca de componentes',
    label: 'Um botão, todas as telas.',
    accent: 'todas as telas.',
    button: 'Botão',
    confirm: 'Confirmar',
    variants: ['Padrão', 'Carregando', 'Desabilitado', 'Erro'],
    tokens: { color: 'cor/ação', radius: 'raio/10', radiusAfter: 'raio/pílula', font: 'fonte/corpo-600', space: 'espaço/16' },
    screens: [['Pousada na Serra', 'Reservar'], ['Bistrô da Vila', 'Ver cardápio'], ['Clínica Sorriso', 'Agendar']],
  },
  en: {
    eyebrow: 'Component library',
    label: 'One button, every screen.',
    accent: 'every screen.',
    button: 'Button',
    confirm: 'Confirm',
    variants: ['Default', 'Loading', 'Disabled', 'Error'],
    tokens: { color: 'color/action', radius: 'radius/10', radiusAfter: 'radius/pill', font: 'font/body-600', space: 'space/16' },
    screens: [['Mountain Inn', 'Book'], ['Village Bistro', 'See menu'], ['Smile Clinic', 'Schedule']],
  },
  es: {
    eyebrow: 'Biblioteca de componentes',
    label: 'Un botón, todas las pantallas.',
    accent: 'todas las pantallas.',
    button: 'Botón',
    confirm: 'Confirmar',
    variants: ['Normal', 'Cargando', 'Deshabilitado', 'Error'],
    tokens: { color: 'color/acción', radius: 'radio/10', radiusAfter: 'radio/píldora', font: 'fuente/cuerpo-600', space: 'espacio/16' },
    screens: [['Posada en la Sierra', 'Reservar'], ['Bistró del Pueblo', 'Ver menú'], ['Clínica Sonrisa', 'Agendar']],
  },
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = { ...clamp, easing: Easing.out(Easing.cubic) };
const DURATION = 180;
const MORPH = [100, 116]; // frames: the radius token changes and every button follows
const OUT = [164, DURATION - 1]; // frames: fade to empty, so the loop restarts from the same blank frame

const CARD = { x: 80, y: 232, w: 430, h: 316 };
const MAIN = { x: 108, y: 296, w: 374, h: 68 };
const SCREEN = { y: 232, w: 134, h: 400, gap: 19, x: 760 };

/** The button component: radius follows the token (10 px to pill) and a lime ring pulses when it changes. */
function useButton() {
  const f = useCurrentFrame();
  const t = interpolate(f, MORPH, [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const pulse = interpolate(f, [MORPH[0], MORPH[0] + 24], [0, 1], clamp);
  const ring = pulse > 0 && pulse < 1 ? `0 0 0 ${pulse * 8}px rgba(140,179,29,${0.4 * (1 - pulse)})` : 'none';
  return (h: number, style: CSSProperties = {}): CSSProperties => ({
    height: h,
    borderRadius: 10 + t * (h / 2 - 10),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: font.body,
    fontWeight: 600,
    background: color.lime,
    color: color.graphite,
    boxShadow: ring,
    ...style,
  });
}

function Spinner() {
  const f = useCurrentFrame();
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" style={{ transform: `rotate(${f * 14}deg)` }}>
      <circle cx={8} cy={8} r={6} fill="none" stroke={color.graphite} strokeOpacity={0.25} strokeWidth={2.5} />
      <path d="M8 2a6 6 0 0 1 6 6" fill="none" stroke={color.graphite} strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  );
}

function Ui({ l }: { l: Labels }) {
  const f = useCurrentFrame();
  const btn = useButton();
  const intro = interpolate(f, [0, 14], [0, 1], ease);
  const rise = (p: number) => ({ opacity: p, transform: `translateY(${(1 - p) * 16}px)` });
  const [lead] = l.label.split(l.accent);
  const [def, loading, disabled, error] = l.variants;
  const cell = { flex: 1, fontSize: 17 };
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 80, top: 60, ...rise(intro) }}>
        <div style={{ fontFamily: font.body, fontWeight: 600, fontSize: 20, color: color.muted, letterSpacing: '0.02em' }}>{l.eyebrow}</div>
        <div style={{ marginTop: 10, fontFamily: font.heading, fontWeight: 800, fontSize: 64, lineHeight: 1, letterSpacing: '-0.03em', color: color.paper }}>
          {lead}
          <span style={{ color: color.lime }}>{l.accent}</span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: CARD.x,
          top: CARD.y,
          width: CARD.w,
          height: CARD.h,
          boxSizing: 'border-box',
          padding: 28,
          borderRadius: 20,
          background: color.graphite2,
          border: `1px solid ${color.border}`,
          ...rise(intro),
        }}
      >
        <div style={{ fontFamily: font.heading, fontWeight: 500, fontSize: 22, color: color.muted, letterSpacing: '-0.02em', lineHeight: '24px', height: 36 }}>{l.button}</div>
        <div style={btn(MAIN.h, { width: MAIN.w, fontSize: 26 })}>{l.confirm}</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
          <div style={btn(52, cell)}>{def}</div>
          <div style={btn(52, cell)}>
            <Spinner />
            {loading}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          <div style={btn(52, { ...cell, background: color.moss, color: color.muted })}>{disabled}</div>
          <div style={btn(52, { ...cell, background: 'transparent', color: color.paper, border: `1.5px solid ${color.paper}` })}>{`! ${error}`}</div>
        </div>
      </div>
      {l.screens.map(([name, cta], i) => {
        const p = interpolate(f, [58 + i * 8, 72 + i * 8], [0, 1], ease);
        return (
          <div
            key={name}
            style={{
              position: 'absolute',
              left: SCREEN.x + i * (SCREEN.w + SCREEN.gap),
              top: SCREEN.y,
              width: SCREEN.w,
              height: SCREEN.h,
              boxSizing: 'border-box',
              padding: 14,
              borderRadius: 22,
              background: color.graphite2,
              border: `1px solid ${color.border}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              ...rise(p),
            }}
          >
            <div style={{ fontFamily: font.heading, fontWeight: 800, fontSize: 16, lineHeight: 1.1, letterSpacing: '-0.02em', color: color.paper, minHeight: 36 }}>{name}</div>
            <div style={{ height: 120, borderRadius: 12, background: `linear-gradient(160deg, ${color.moss}, ${color.graphite} 85%)` }} />
            <div style={{ height: 8, width: '90%', borderRadius: 4, background: 'rgba(241,245,234,0.1)' }} />
            <div style={{ height: 8, width: '65%', borderRadius: 4, background: 'rgba(241,245,234,0.1)' }} />
            <div style={{ flex: 1 }} />
            <div style={btn(44, { fontSize: 15 })}>{cta}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

function Library({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  const after = f >= (MORPH[0] + MORPH[1]) / 2;
  const chipX = 628;
  const tokens = [
    { anchor: [420, 312], at: [chipX, 250], label: l.tokens.color, swatch: color.lime },
    // violet pop: the radius token, the one change every button follows
    { anchor: [483, 331], at: [chipX, 306], label: after ? l.tokens.radiusAfter : l.tokens.radius, swatch: color.pop, tint: color.pop },
    { anchor: [300, 352], at: [chipX, 362], label: l.tokens.font, swatch: color.muted },
    { anchor: [482, 378], at: [chipX, 418], label: l.tokens.space, swatch: color.moss },
  ] satisfies { anchor: [number, number]; at: [number, number]; label: string; swatch: string; tint?: string }[];
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, OUT, [1, 0], clamp) }}>
      <TokenTags
        theme="dark"
        background="transparent"
        focus={null}
        lineColor={color.paper}
        chipFontSize={17}
        stagger={6}
        tokens={tokens}
      >
        <Ui l={l} />
      </TokenTags>
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Library, durationInFrames: DURATION, still: 150, labels };
export default video;
