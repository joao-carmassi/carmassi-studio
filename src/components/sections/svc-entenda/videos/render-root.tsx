// Remotion entry for `npm run videos` (scripts/render-videos.mjs), never shipped to the browser. Registers one
// composition per kind x lang (`<kind>-<lang>`) on the section's graphite stage, with the site's own fonts: the
// script copies Astro's woff2 files (.astro/fonts) into the bundle's public dir as fonts/<family>-<subset>.woff2.
import { useEffect, useState, type CSSProperties } from 'react';
import { AbsoluteFill, Composition, continueRender, delayRender, registerRoot, staticFile } from 'remotion';
import type { Lang } from '@/i18n/routes';
import { videos } from './registry';
import { color, fps, height, width } from './theme';
import type { VideoModule } from './types';

const langs: Lang[] = ['pt', 'en', 'es'];
// Google Fonts' unicode ranges for the two subsets the site loads (astro.config fonts: latin, latin-ext).
const ranges = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
};
// Astro serves one variable file per family and subset for all the weights it loads.
const families = { bricolage: ['Bricolage Grotesque', '500 800'], inter: ['Inter', '400 600'] } as const;

const fontsReady = (() => {
  const handle = delayRender('site fonts');
  const faces = Object.entries(families).flatMap(([file, [family, weight]]) =>
    Object.entries(ranges).map(([subset, unicodeRange]) => new FontFace(family, `url(${staticFile(`fonts/${file}-${subset}.woff2`)})`, { weight, unicodeRange })),
  );
  return Promise.all(faces.map((f) => f.load().then(() => document.fonts.add(f)))).then(() => continueRender(handle));
})();

// What the live page gave the scenes: Tailwind preflight, html line-height 1.5, the two font variables.
const css = `*,::before,::after{box-sizing:border-box;border:0 solid;margin:0;padding:0}
html{line-height:1.5;-webkit-font-smoothing:antialiased;--font-bricolage:'Bricolage Grotesque',sans-serif;--font-inter:'Inter',sans-serif;font-family:var(--font-inter)}
img,svg,video,canvas{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}`;

// Loaded modules by kind, filled by Root before it registers the compositions (props must stay JSON: kind, labels, still).
const loaded: Record<string, VideoModule> = {};

function Frame({ kind, labels }: { kind: string; labels: unknown; still: number }) {
  const mod = loaded[kind];
  const stage: CSSProperties = { background: color.graphite, color: color.paper };
  return (
    <AbsoluteFill style={stage}>
      <style>{css}</style>
      <mod.component labels={labels} />
    </AbsoluteFill>
  );
}

function Root() {
  const [mods, setMods] = useState<[string, VideoModule][] | null>(null);
  const [handle] = useState(() => delayRender('video modules'));
  useEffect(() => {
    Promise.all(Object.entries(videos).map(async ([kind, load]) => [kind, (await load()).default] as [string, VideoModule]))
      .then((list) => {
        list.forEach(([kind, mod]) => (loaded[kind] = mod));
        setMods(list);
      })
      .then(() => fontsReady)
      .then(() => continueRender(handle));
  }, [handle]);
  return mods?.flatMap(([kind, mod]) =>
    langs.map((lang) => (
      <Composition
        key={`${kind}-${lang}`}
        id={`${kind}-${lang}`}
        component={Frame}
        defaultProps={{ kind, labels: mod.labels[lang], still: mod.still }}
        durationInFrames={mod.durationInFrames}
        fps={fps}
        width={width}
        height={height}
      />
    )),
  );
}

registerRoot(Root);
