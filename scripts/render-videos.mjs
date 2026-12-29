// `npm run videos`: pre-renders the "O que você recebe" videos (src/components/sections/svc-entenda/videos) to
// public/videos/<kind>-<lang>.mp4 (H.264, no audio) + <kind>-<lang>.webp poster (the module's `still` frame).
// Cache: public/videos/manifest.json keeps one hash per kind (its module + the remocn scenes it imports + theme/types/
// render root + src/lib/remocn). When every hash matches and every file exists the script exits before loading
// Remotion, so the prebuild step in CI needs no Chrome. `--force` re-renders everything.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dir = path.join(root, 'src/components/sections/svc-entenda/videos');
const out = path.join(root, 'public/videos');
const manifestFile = path.join(out, 'manifest.json');
const langs = ['pt', 'en', 'es'];
const force = process.argv.includes('--force');

const files = (p) => (statSync(p).isDirectory() ? readdirSync(p).flatMap((f) => files(path.join(p, f))) : [p]);
const hashOf = (paths) => {
  const h = createHash('sha256');
  for (const f of [...new Set(paths.flatMap(files))].sort()) {
    // LF-normalised so a Windows (autocrlf) checkout and the Linux CI one hash the same
    h.update(path.relative(root, f).replaceAll('\\', '/')).update(readFileSync(f, 'utf8').replaceAll('\r\n', '\n'));
  }
  return h.digest('hex').slice(0, 16);
};

const kinds = [...readFileSync(path.join(dir, 'registry.ts'), 'utf8').matchAll(/(\w+): \(\) => import\('\.\/(\w+)'\)/g)].map((m) => m[1]);
if (!kinds.length) throw new Error('render-videos: no kinds found in registry.ts');
const shared = ['theme.ts', 'types.ts', 'render-root.tsx'].map((f) => path.join(dir, f)).concat(path.join(root, 'src/lib/remocn'));
const hashes = Object.fromEntries(
  kinds.map((kind) => {
    const mod = path.join(dir, `${kind}.tsx`);
    const scenes = [...readFileSync(mod, 'utf8').matchAll(/@\/components\/remocn\/([\w-]+)/g)].map((m) => path.join(root, 'src/components/remocn', m[1]));
    return [kind, hashOf([mod, ...scenes, ...shared])];
  }),
);

const manifest = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, 'utf8')) : {};
const outputs = (kind) => langs.flatMap((l) => [`${kind}-${l}.mp4`, `${kind}-${l}.webp`]);
const todo = kinds.filter((k) => force || manifest[k] !== hashes[k] || !outputs(k).every((f) => existsSync(path.join(out, f))));
if (!todo.length) {
  console.log(`videos: ${kinds.length} kinds up to date`);
  process.exit(0);
}

// Fonts: the woff2 files Astro downloaded for the site (astro.config `fonts`), one variable file per family + subset.
const fontDir = path.join(root, '.astro/fonts');
const pub = mkdtempSync(path.join(tmpdir(), 'carm-videos-'));
mkdirSync(path.join(pub, 'fonts'));
for (const family of ['bricolage', 'inter']) {
  for (const subset of ['latin', 'latin-ext']) {
    const re = new RegExp(`^font-${family}-\\d+-normal-${subset}-[0-9a-f]+\\.woff2$`);
    const hit = existsSync(fontDir) && readdirSync(fontDir).find((f) => re.test(f));
    if (!hit) throw new Error(`render-videos: no ${family} ${subset} woff2 in .astro/fonts (run \`npm run dev\` or \`npm run build\` once to fetch the fonts)`);
    copyFileSync(path.join(fontDir, hit), path.join(pub, 'fonts', `${family}-${subset}.woff2`));
  }
}

const { bundle } = await import('@remotion/bundler');
const { renderMedia, renderStill, selectComposition } = await import('@remotion/renderer');
console.log(`videos: rendering ${todo.join(', ')}`);
const serveUrl = await bundle({
  entryPoint: path.join(dir, 'render-root.tsx'),
  publicDir: pub,
  webpackOverride: (c) => ({ ...c, resolve: { ...c.resolve, alias: { ...c.resolve?.alias, '@': path.join(root, 'src') } } }),
});
mkdirSync(out, { recursive: true });

for (const kind of todo) {
  const done = {}; // labels JSON -> file stem already rendered: identical langs are copied, not re-rendered
  for (const lang of langs) {
    const id = `${kind}-${lang}`;
    const composition = await selectComposition({ serveUrl, id });
    const key = JSON.stringify(composition.props.labels);
    if (done[key]) {
      for (const ext of ['mp4', 'webp']) copyFileSync(path.join(out, `${done[key]}.${ext}`), path.join(out, `${id}.${ext}`));
      console.log(`  ${id} = ${done[key]}`);
      continue;
    }
    await renderMedia({ serveUrl, composition, codec: 'h264', crf: 29, x264Preset: 'slow', muted: true, outputLocation: path.join(out, `${id}.mp4`) });
    await renderStill({ serveUrl, composition, frame: composition.props.still, imageFormat: 'webp', output: path.join(out, `${id}.webp`) });
    done[key] = id;
    console.log(`  ${id}.mp4 ${(statSync(path.join(out, `${id}.mp4`)).size / 1024).toFixed(0)} KB`);
  }
  manifest[kind] = hashes[kind];
  writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n'); // after each kind, so a crash keeps the finished ones
}
