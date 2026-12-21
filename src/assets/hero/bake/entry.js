// Offline bake of the hero backdrop: two Paper Shaders MeshGradient layers, same params as the
// Morphin "Shaders Hero" reference (traced), recoloured to the brand. Frames are set by hand.
import { ShaderMount, meshGradientFragmentShader, getShaderColorFromString, defaultObjectSizing, ShaderFitOptions } from '@paper-design/shaders';

const P = new URLSearchParams(location.search);
const W = +P.get('w'), H = +P.get('h');
const L1 = JSON.parse(P.get('c1')), L2 = JSON.parse(P.get('c2'));
const layer = (colors) => {
  const el = document.createElement('div');
  el.style.cssText = `position:absolute;inset:0;width:${W}px;height:${H}px`;
  document.body.appendChild(el);
  return new ShaderMount(el, meshGradientFragmentShader, {
    u_colors: colors.map(getShaderColorFromString), u_colorsCount: colors.length,
    u_distortion: 0.8, u_swirl: 0.1, u_grainMixer: 0, u_grainOverlay: 0,
    u_fit: ShaderFitOptions[defaultObjectSizing.fit], u_scale: 1, u_rotation: 0, u_offsetX: 0, u_offsetY: 0,
    u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0,
  }, { preserveDrawingBuffer: true }, 0, 0, 1);
};
const a = layer(L1), b = layer(L2);
const out = Object.assign(document.createElement('canvas'), { width: W, height: H });
const ctx = out.getContext('2d');
const raf = () => new Promise((r) => requestAnimationFrame(() => r()));
window.renderAt = async (ms) => {
  a.setFrame(ms * 0.3); b.setFrame(ms * 0.2); // reference speeds: 0.3 and 0.2
  await raf(); await raf();
  const [ca, cb] = document.querySelectorAll('canvas');
  ctx.globalAlpha = 1; ctx.drawImage(ca, 0, 0, W, H);
  ctx.globalAlpha = 0.6; ctx.drawImage(cb, 0, 0, W, H); // reference: second layer at opacity 0.6
  return out.toDataURL('image/png');
};
window.ready = true;
