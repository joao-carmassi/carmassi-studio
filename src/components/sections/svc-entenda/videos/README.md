# svc-entenda videos

One looping video per topic of "O que você recebe" (`SvcEntenda.astro`), built from [remocn](https://remocn.dev)
scenes and played live in the browser by `@remotion/player` (no MP4 files).

## Files

- `theme.ts`: brand tokens for compositions (`color`, `font`, `fps` 30, `width` 1280 x `height` 720) and `brandFont`.
- `types.ts`: the `VideoModule` contract below.
- `registry.ts`: topic kind (from `../copy.ts` `kinds`) to a lazy `import('./<kind>')`, rendered by `VideoPanel` in a
  16:9 stage. Every kind needs an entry (a missing one is a type error).
- `VideoPanel.tsx`: the island (`client:visible`). Loads the module, plays in a loop only while 30% of it is on
  screen, pauses off screen, shows `still` paused under `prefers-reduced-motion`. No controls, no click to play.
- `<kind>.tsx`: one video module per topic. Example: `speed.tsx` (web, "Rápido no celular").

## Contract

Each `<kind>.tsx` default-exports a `VideoModule<Labels>`:

```ts
interface VideoModule<L> {
  component: ComponentType<{ labels: L }>; // VideoPanel passes labels[lang]
  durationInFrames: number;                // 120–240 at 30 fps (4–8 s loop)
  still: number;                           // payoff frame shown, paused, under reduced motion
  labels: Record<'pt' | 'en' | 'es', L>;   // every on-screen string; no English in pt/es
}
```

Then add one line to `registry.ts`: `<kind>: () => import('./<kind>'),`. Nothing else to wire.

Rules for a composition:

1. Use one remocn product scene (or a block) per topic. Install it with `npx shadcn@latest add @remocn/<slug> --yes`
   (registry `@remocn` is in `components.json`; files land in `src/components/remocn/<slug>/` and `src/lib/remocn/`).
   Never pass `--overwrite`: `src/lib/remocn/gsh/gsh-ground.tsx` is a local stub and must stay one
   (`git diff src/lib/remocn` must stay empty after an install).
2. Draw on the section's graphite stage: always pass `background="transparent"` and `theme="dark"`. Colours only from
   `theme.ts`: lime for the brand/action accent, `paper` ink, `muted` secondary text, `graphite2` cards, `moss` muted
   fills. Violet `pop`: one small violet moment per video, the key thing to notice (.ylp/pop-color.md, 2026-12-28), never on buttons/CTAs or big fills.
3. Fonts: in the installed scene, replace each `import { loadFont } from "@remotion/google-fonts/<Font>"` with
   `brandFont(font.body)` (sans), `brandFont(font.heading)` (display/serif accents) or `brandFont(font.mono)`, from
   `@/components/sections/svc-entenda/videos/theme` (see `src/components/remocn/phone-scroll/index.tsx`). Headings in
   Bricolage 500/800, body Inter 400/500/600 (only these weights are loaded); no italics. Mark edits with `// carmassi:`.
4. Texts: every string the scene shows comes from `labels` (pass the scene's text props, or custom `children`);
   replace hard-coded English inside the scene when it has no prop for it.
5. Composition is 1280 x 720; the panel scales it to the column (about 960 px wide at 1440, 360 px at 375), so keep
   the key text large (headline at least ~56 px in composition pixels).
6. Deterministic: frame-driven only (`useCurrentFrame`, `interpolate`, `spring`), no timers, `Date` or `Math.random`.
7. Check: `npx astro check` 0 errors, `npm run build` passes, the page plays with no console errors.

## License

Remotion is free for individuals and companies of up to 3 people (Carmassi Studio qualifies); a bigger team needs a
company license (remotion.pro). Noted in `VideoPanel.tsx`.
