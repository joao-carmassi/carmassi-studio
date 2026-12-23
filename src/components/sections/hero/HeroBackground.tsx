import { lazy, Suspense, useEffect, useState, type ComponentType } from 'react';

// Hero backdrop under test (user, 2026-12-23): React Bits backgrounds in brand colours, picked with ?bg=<name>.
// Each one loads on demand, so the page only ships the one shown. Default: grainient.
// shortcut: the ?bg= switch is for the comparison round; drop it and keep the winner once the user picks one.
const lime = '#8cb31d';
const violet = '#a48dff';
const graphite = '#0a0c09';
const paper = '#f6f8f1'; // = --background (light), so the hero melts into the next section

// Base tone follows the theme: white in light (user, 2026-12-23: "deixe ele branco"), graphite in dark.
const makeBackgrounds = (base: string, dark: boolean): Record<string, () => Promise<{ default: ComponentType }>> => ({
  grainient: () =>
    import('@/components/backgrounds/Grainient').then(({ default: B }) => ({
      default: () => <B colors={dark ? [base, '#2a1d73', '#6a45f0', violet, base, '#3d5410', lime, base] : [base, '#d9cffd', '#6a45f0', violet, base, '#dbe9b0', lime, base]} angle={35} bands={1} flow={0.9} silk={0.45} grainAmount={0.12} contrast={1.1} />,
    })),
  silk: () =>
    import('@/components/backgrounds/Silk').then(({ default: B }) => ({
      default: () => <B color={dark ? '#3c5214' : '#e4edcc'} sheenColor={violet} speed={4} scale={1.1} sheen={0.6} glow={0.35} />,
    })),
  aurora: () =>
    import('@/components/backgrounds/Aurora').then(({ default: B }) => ({
      default: () => <B colorStops={[violet, lime, '#6a45f0']} amplitude={1.1} blend={0.55} height={0.55} speed={0.8} />,
    })),
  prism: () =>
    import('@/components/backgrounds/Prism').then(({ default: B }) => ({
      default: () => <B colors={[violet, lime, '#6a45f0']} animationType="rotate" glow={0.55} scale={3} timeScale={0.4} />,
    })),
});

export default function HeroBackground() {
  const [Bg, setBg] = useState<ComponentType | null>(null);

  useEffect(() => {
    const name = new URLSearchParams(location.search).get('bg') ?? 'grainient';
    const dark = document.documentElement.classList.contains('dark');
    const backgrounds = makeBackgrounds(dark ? graphite : paper, dark);
    setBg(() => lazy(backgrounds[name] ?? backgrounds.grainient));
  }, []);

  return <Suspense fallback={null}>{Bg && <Bg />}</Suspense>;
}
