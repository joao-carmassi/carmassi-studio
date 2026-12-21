// Offline bake of public/hero/* (production tool only, not part of the site bundle; Paper Shaders is outside the stack).
// Setup (in a scratch folder): npm i @paper-design/shaders@0.0.84 esbuild playwright; copy entry.js + this file;
//   npx esbuild entry.js --bundle --format=esm --outfile=bake.js
//   echo '<!doctype html><body style="margin:0"><script type="module" src="bake.js"></script>' > bake.html
// Render 10 s (8 s loop + 2 s for the crossfade), 24 fps, 1920x1080:
//   bun bake.mjs frames 1920 1080 24 10 '["#0A0C09","#2D3F0E","#8CB31D","#1B1F1A","#2D3F0E"]' '["#0A0C09","#8CB31D","#2D3F0E","#0A0C09"]'
// Seamless loop: the last 2 s fade into the first 2 s, then 2..8 s follow (ffmpeg):
//   -framerate 24 -i frames/%04d.png -filter_complex "[0:v]split=3[a][b][c];[a]trim=start=8:end=10,setpts=PTS-STARTPTS[tail];
//     [b]trim=start=0:end=2,setpts=PTS-STARTPTS[head];[c]trim=start=2:end=8,setpts=PTS-STARTPTS[mid];
//     [tail][head]xfade=transition=fade:duration=2:offset=0[x];[x][mid]concat=n=2:v=1[loop]" -c:v ffv1 loop.mkv
// Encode (no audio, yuv420p, 1920x1080 and 960x540): mp4 = libx264 -preset veryslow -crf 26/27 -tune grain -movflags +faststart;
//   webm = libvpx-vp9 -b:v 0 -crf 40/42 -row-mt 1; posters = first frame of loop.mkv (-frames:v 1 -q:v 3).
// bun bake.mjs <outDir> <w> <h> <fps> <seconds> <c1 json> <c2 json> [onlyFrameMs] -- run next to bake.html + bake.js (esbuild bundle of entry.js)
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
const [out, w, h, fps, secs, c1, c2, only] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const server = Bun.serve({ port: 0, fetch: (r) => new Response(Bun.file(import.meta.dir + new URL(r.url).pathname), { headers: { 'content-type': new URL(r.url).pathname.endsWith('.js') ? 'text/javascript' : 'text/html' } }) });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
page.on('console', (m) => console.log('page:', m.text()));
await page.goto(`http://localhost:${server.port}/bake.html?w=${w}&h=${h}&c1=${encodeURIComponent(c1)}&c2=${encodeURIComponent(c2)}`);
await page.waitForFunction(() => (window).ready);
const times = only ? [+only] : Array.from({ length: Math.round(+fps * +secs) }, (_, i) => (i * 1000) / +fps);
for (const [i, t] of times.entries()) {
  const url= await page.evaluate((ms) => (window).renderAt(ms), t);
  writeFileSync(`${out}/${String(i).padStart(4, '0')}.png`, Buffer.from(url.split(',')[1], 'base64'));
}
await browser.close(); server.stop();
console.log('frames', times.length);
