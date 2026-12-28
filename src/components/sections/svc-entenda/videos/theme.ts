// Brand tokens for the svc-entenda videos (.ylp/brand.md "Lima sobre grafite"). Compositions draw on the graphite
// stage of the section (pass `background: 'transparent'` to remocn scenes), so the colours are the stage/dark ones.
// Fonts are the site's own (Astro fonts: --font-bricolage, --font-inter): the Player renders in the page DOM, so the
// CSS variables resolve and no Google Fonts are fetched at runtime.

export const fps = 30;
/** Composition size: 16:9, the remocn scenes' native 1280 x 720 stage; the panel is `aspect-video`. */
export const width = 1280;
export const height = 720;

export const color = {
  graphite: '#0a0c09',
  graphite2: '#1b1f1a', // cards on the stage
  moss: '#2d3f0e', // muted surfaces
  lime: '#8cb31d', // brand + action colour
  limeDeep: '#4e6a0b',
  paper: '#f1f5ea', // ink on graphite
  muted: '#a3ad9c', // secondary text on graphite
  border: 'rgba(255,255,255,0.11)',
  /** Violet pop (.ylp/pop-color.md): one small violet moment per video, never on actions or big fills. */
  pop: '#a48dff',
} as const;

export const font = {
  heading: 'var(--font-bricolage), sans-serif', // weights loaded: 500, 800
  body: 'var(--font-inter), sans-serif', // weights loaded: 400, 500, 600
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
} as const;

/** Drop-in for `@remotion/google-fonts/<Font>`'s `loadFont`: returns a brand family instead of fetching one. */
export const brandFont =
  (family: string): ((...args: unknown[]) => { fontFamily: string; waitUntilDone: () => Promise<void> }) =>
  () => ({ fontFamily: family, waitUntilDone: () => Promise.resolve() });
