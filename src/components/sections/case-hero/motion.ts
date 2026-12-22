// Scroll motion of the case page, measured on metalab.com/work/midjourney:
// labels and paragraphs fade in (~1.4 s) as they enter; media wrappers open top -> bottom with a clip-path
// while the inner image settles from scale 1.3 to 1, scrubbed by scroll.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function caseReveal(root: ParentNode | null) {
  if (!root || reduced()) return;
  root.querySelectorAll<HTMLElement>('[data-fade]').forEach((el) =>
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }),
  );
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    const inner = el.querySelector('[data-reveal-inner]');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 15%', scrub: 0.6 } });
    tl.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out' }, 0);
    if (inner) tl.fromTo(inner, { scale: 1.3 }, { scale: 1, ease: 'power2.out' }, 0);
  });
}

/**
 * Custom cursor (Metalab "FOCUS" state, Clay "View case study" label): `cursor` follows the pointer with a lerp
 * and shows while the pointer is over any `targets`. Fine pointers only; the targets keep their native focus ring.
 */
export function followCursor(cursor: HTMLElement | null, targets: Iterable<HTMLElement>) {
  if (!cursor || !matchMedia('(pointer: fine)').matches) return;
  const xTo = gsap.quickTo(cursor, 'x', { duration: reduced() ? 0 : 0.35, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: reduced() ? 0 : 0.35, ease: 'power3.out' });
  gsap.set(cursor, { scale: 0, opacity: 0 });
  for (const t of targets) {
    t.style.cursor = 'none';
    t.addEventListener('pointerenter', (e) => {
      gsap.set(cursor, { x: e.clientX, y: e.clientY });
      gsap.to(cursor, { scale: 1, opacity: 1, duration: reduced() ? 0 : 0.4, ease: 'power3.out' });
    });
    t.addEventListener('pointermove', (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    });
    t.addEventListener('pointerleave', () => gsap.to(cursor, { scale: 0, opacity: 0, duration: reduced() ? 0 : 0.3, ease: 'power3.in' }));
  }
}
