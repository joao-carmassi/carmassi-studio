import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { GlassButton } from '@/components/liquid-glass';
import { ArrowRight } from '@/components/animate-ui/icons/arrow-right';
import WhatsappIcon from '@/components/site/WhatsappIcon';

gsap.registerPlugin(useGSAP);

export type AboutHeroStackProps = {
  ctaLabel: string;
  ctaHref: string;
  whatsappLabel: string;
  whatsappHref: string;
  /** H1 + lead, rendered by Astro. */
  children?: ReactNode;
};

const MOTION = '(prefers-reduced-motion: no-preference)';

// One island for the hero's glass (both CTAs) + its motion: backdrop video, pointer glow, stack entrance
// (same behaviour as the home hero; the about variant has no badge).
export default function AboutHeroStack({ ctaLabel, ctaHref, whatsappLabel, whatsappHref, children }: AboutHeroStackProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const hero = root.current?.closest<HTMLElement>('#sobre-hero');
      if (!hero) return;
      const video = hero.querySelector<HTMLVideoElement>('[data-ah-video]');
      const glow = hero.querySelector<HTMLElement>('[data-ah-glow]');
      const items = hero.querySelectorAll('[data-ah-in]');
      const mm = gsap.matchMedia();

      // Reduced motion: video stays on its poster, glow stays put, no entrance.
      mm.add(MOTION, () => {
        video?.play().catch(() => {});
        gsap.fromTo(items, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08 });
        return () => video?.pause();
      });
      hero.classList.remove('ah-pending');

      // The reference shader reacts to the pointer: here a lime radial gradient follows it (the glass sees it).
      mm.add(`${MOTION} and (pointer: fine)`, () => {
        if (!glow) return;
        const xTo = gsap.quickTo(glow, '--hx', { duration: 0.6, ease: 'power3' });
        const yTo = gsap.quickTo(glow, '--hy', { duration: 0.6, ease: 'power3' });
        const move = (e: PointerEvent) => {
          const r = hero.getBoundingClientRect();
          xTo(((e.clientX - r.left) / r.width) * 100);
          yTo(((e.clientY - r.top) / r.height) * 100);
        };
        hero.addEventListener('pointermove', move);
        return () => hero.removeEventListener('pointermove', move);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex flex-col items-start">
      {children}
      <div data-ah-in className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <GlassButton
          asChild
          size="lg"
          material="tinted"
          className="bg-primary text-primary-foreground"
          icon={<ArrowRight animateOnHover />}
        >
          <a href={ctaHref}>{ctaLabel}</a>
        </GlassButton>
        <GlassButton asChild size="lg" icon={<WhatsappIcon />} iconPosition="start">
          <a href={whatsappHref} target="_blank" rel="noopener">
            {whatsappLabel}
          </a>
        </GlassButton>
      </div>
    </div>
  );
}
