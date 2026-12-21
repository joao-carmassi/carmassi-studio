// WebGL2 lens over the cases strip (Morphin "Liquid Glass Carousel" look): slides stay flat in the centre and
// stretch, compress and bend toward the viewport edges, with an RGB split and a soft blur that grow while the
// strip moves. Own implementation of the idea. The DOM slides keep layout, links, focus and a11y; their <img> is
// hidden (CSS on [data-gl]) only while this runs, so no WebGL2 / a lost context falls back to the plain strip.

export type LensParams = { edge: number; sx: number; sy: number; ab: number; blur: number };

// Rest and full-motion values, read from the demo's GPU trace (.reanimate/cases/cases/ref/gl/summary.md).
const REST: LensParams = { edge: 0.6, sx: 0.42, sy: 0.55, ab: 0.02, blur: 2.5 };
const MOVE: LensParams = { edge: 0.51, sx: 0.53, sy: 0.74, ab: 0.034, blur: 7 };
const BIAS = 0.23; // the leading side bends less while moving
/** Canvas overhang above and below the strip, in strip heights: room for the edge stretch (sy / 2 + margin). */
export const LENS_PAD = 0.45;
const RADIUS = 10; // css px, same as the slides' rounded-[10px]
const DIM = 0.5;
const DIM_REACH = 0.75;
const SPEED_FULL = 28; // Embla velocity (px per tick) that counts as full motion

const VERT_RECT = `#version 300 es
in vec2 aPos;
uniform vec2 uView;
uniform vec4 uRect;
out vec2 vUv;
void main() {
  vUv = aPos;
  vec2 px = uRect.xy + aPos * uRect.zw;
  vec2 clip = px / uView * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

// One slide: object-fit cover (top aligned), rounded corners, dimmed by distance from the centre.
const FRAG_RECT = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec4 uFit;
uniform vec2 uSize;
uniform float uRadius;
uniform float uLight;
in vec2 vUv;
out vec4 color;
void main() {
  vec3 c = texture(uTex, vUv * uFit.xy + uFit.zw).rgb;
  vec2 d = abs((vUv - 0.5) * uSize) - (uSize * 0.5 - uRadius);
  float sdf = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - uRadius;
  float a = clamp(0.5 - sdf, 0.0, 1.0);
  color = vec4(c * uLight * a, a);
}`;

const VERT_FULL = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos;
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`;

// Screen pass: maps each output pixel back to the flat strip. Past uEdge (share of the half width) the source is
// compressed horizontally (the integral of the falloff, so it stays monotonic) and stretched vertically.
const FRAG_LENS = `#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uView;
uniform float uEdge;
uniform float uSx;
uniform float uSy;
uniform float uBias;
uniform float uAb;
uniform float uBlur;
in vec2 vUv;
out vec4 color;

float fall(float ax) { return smoothstep(uEdge, 1.0, ax); }
float fallSum(float ax) {
  float w = 1.0 - uEdge;
  float t = clamp((ax - uEdge) / w, 0.0, 1.0);
  return w * (t * t * t - 0.5 * t * t * t * t) + max(ax - 1.0, 0.0);
}
vec2 source(vec2 uv, float k) {
  vec2 p = uv * 2.0 - 1.0;
  float side = sign(p.x);
  float ax = abs(p.x);
  float lean = max(0.0, 1.0 + uBias * side);
  float sx = min(uSx * lean * k, 0.92);
  float sy = uSy * lean * k;
  p.x -= side * sx * fallSum(ax);
  p.y /= 1.0 + sy * fall(ax);
  return p * 0.5 + 0.5;
}
void main() {
  float f = fall(abs(vUv.x * 2.0 - 1.0));
  if (f <= 0.0) { color = texture(uScene, vUv); return; }
  vec2 r = source(vUv, 1.0 + uAb);
  vec2 g = source(vUv, 1.0);
  vec2 b = source(vUv, 1.0 - uAb);
  float step = uBlur * f / uView.x;
  vec4 acc = vec4(0.0);
  float alpha = 0.0;
  for (int i = -2; i <= 2; i++) {
    float o = float(i) * 0.25 * step;
    vec4 sr = texture(uScene, r + vec2(o, 0.0));
    vec4 sg = texture(uScene, g + vec2(o, 0.0));
    vec4 sb = texture(uScene, b + vec2(o, 0.0));
    acc += vec4(sr.r, sg.g, sb.b, 0.0);
    alpha += (sr.a + sg.a + sb.a) / 3.0;
  }
  color = vec4(acc.rgb / 5.0, alpha / 5.0);
}`;

function program(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, 'aPos');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
  const u = (name: string) => gl.getUniformLocation(p, name);
  return { p, u };
}

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Starts the lens on `canvas` (absolute over `strip`, overhanging by LENS_PAD strip heights).
 * `slides()` returns the slide <img>s in any order; `velocity()` the strip speed (signed); `reduced` keeps it at rest.
 * Returns a stop function, or null when WebGL2 is not available (caller keeps the DOM strip).
 */
export function startLens(
  canvas: HTMLCanvasElement,
  strip: HTMLElement,
  slides: () => HTMLImageElement[],
  velocity: () => number,
  reduced: boolean,
  onLost: () => void,
): (() => void) | null {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return null;
  let progs: [ReturnType<typeof program>, ReturnType<typeof program>];
  try {
    progs = [program(gl, VERT_RECT, FRAG_RECT), program(gl, VERT_FULL, FRAG_LENS)];
  } catch {
    return null;
  }
  const [rect, lens] = progs;

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // Offscreen strip (pass 1) the lens samples (pass 2).
  const scene = gl.createTexture();
  const fbo = gl.createFramebuffer();
  const setupTex = () => {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  gl.bindTexture(gl.TEXTURE_2D, scene);
  setupTex();

  const textures = new Map<HTMLImageElement, { tex: WebGLTexture; src: string }>();
  const texture = (img: HTMLImageElement) => {
    if (!img.complete || !img.naturalWidth) return null;
    const src = img.currentSrc || img.src;
    let t = textures.get(img);
    if (t && t.src === src) return t.tex;
    if (!t) {
      t = { tex: gl.createTexture()!, src };
      textures.set(img, t);
    }
    t.src = src;
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    setupTex();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    return t.tex;
  };

  let w = 0;
  let h = 0;
  let dpr = 1;
  const resize = () => {
    const s = strip.getBoundingClientRect();
    const pad = s.height * LENS_PAD;
    canvas.style.top = `${strip.offsetTop - pad}px`;
    canvas.style.height = `${s.height + 2 * pad}px`;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.round(canvas.clientWidth * dpr);
    h = Math.round((s.height + 2 * pad) * dpr);
    if (!w || !h) return;
    canvas.width = w;
    canvas.height = h;
    gl.bindTexture(gl.TEXTURE_2D, scene);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, scene, 0);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(strip);
  ro.observe(canvas);
  resize();

  let motion = 0;
  let dir = 1;
  const draw = () => {
    if (!w || !h) return;
    const v = reduced ? 0 : velocity();
    if (Math.abs(v) > 0.5) dir = Math.sign(v);
    motion += (Math.min(1, Math.abs(v) / SPEED_FULL) - motion) * 0.12;
    const k = motion;

    const box = canvas.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(rect.p);
    gl.uniform2f(rect.u('uView'), w, h);
    gl.uniform1f(rect.u('uRadius'), RADIUS * dpr);
    gl.uniform1i(rect.u('uTex'), 0);
    gl.activeTexture(gl.TEXTURE0);
    const centre = box.width / 2;
    const reach = (box.width / 2) * DIM_REACH;
    for (const img of slides()) {
      const r = img.getBoundingClientRect();
      if (r.right < box.left || r.left > box.right || !r.width) continue;
      const tex = texture(img);
      if (!tex) continue;
      const x = (r.left - box.left) * dpr;
      const y = (r.top - box.top) * dpr;
      const rw = r.width * dpr;
      const rh = r.height * dpr;
      const ia = img.naturalWidth / img.naturalHeight;
      const ra = rw / rh;
      // object-fit: cover, object-position: top
      const fit = ia > ra ? [ra / ia, 1, (1 - ra / ia) / 2, 0] : [1, ia / ra, 0, 0];
      const dist = Math.abs(r.left - box.left + r.width / 2 - centre) / reach;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform4f(rect.u('uRect'), x, y, rw, rh);
      gl.uniform4f(rect.u('uFit'), fit[0], fit[1], fit[2], fit[3]);
      gl.uniform2f(rect.u('uSize'), rw, rh);
      gl.uniform1f(rect.u('uLight'), 1 - (1 - DIM) * smooth(dist));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(lens.p);
    gl.bindTexture(gl.TEXTURE_2D, scene);
    gl.uniform1i(lens.u('uScene'), 0);
    gl.uniform2f(lens.u('uView'), w, h);
    gl.uniform1f(lens.u('uEdge'), mix(REST.edge, MOVE.edge, k));
    gl.uniform1f(lens.u('uSx'), mix(REST.sx, MOVE.sx, k));
    gl.uniform1f(lens.u('uSy'), mix(REST.sy, MOVE.sy, k));
    gl.uniform1f(lens.u('uAb'), mix(REST.ab, MOVE.ab, k));
    gl.uniform1f(lens.u('uBlur'), mix(REST.blur, MOVE.blur, k) * dpr);
    gl.uniform1f(lens.u('uBias'), -BIAS * k * dir);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  // draw() returns early while the strip is off screen; the browser pauses rAF in hidden tabs.
  let raf = 0;
  const loop = () => {
    draw();
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  const lost = (e: Event) => {
    e.preventDefault();
    onLost();
  };
  canvas.addEventListener('webglcontextlost', lost);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    canvas.removeEventListener('webglcontextlost', lost);
    textures.forEach((t) => gl.deleteTexture(t.tex));
    gl.deleteTexture(scene);
    gl.deleteFramebuffer(fbo);
  };
}
