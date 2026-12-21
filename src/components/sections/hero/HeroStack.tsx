import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { GlassBadge, GlassButton } from '@/components/liquid-glass';
import { ArrowRight } from '@/components/animate-ui/icons/arrow-right';
import WhatsappIcon from '@/components/site/WhatsappIcon';

gsap.registerPlugin(useGSAP);

export type HeroStackProps = {
  badge: string;
  ctaLabel: string;
  ctaHref: string;
  whatsappLabel: string;
  whatsappHref: string;
  /** H1 + subtitle, rendered by Astro. */
  children?: ReactNode;
};

const MOTION = '(prefers-reduced-motion: no-preference)';

// One island for the hero's glass (badge + both CTAs); the text between them comes in as children.
// It also runs the hero's motion: backdrop video, pointer glow, stack entrance.
export default function HeroStack({ badge, ctaLabel, ctaHref, whatsappLabel, whatsappHref, children }: HeroStackProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const hero = root.current?.closest<HTMLElement>('#hero');
      if (!hero) return;
      const video = hero.querySelector<HTMLVideoElement>('[data-hero-video]');
      const glow = hero.querySelector<HTMLElement>('[data-hero-glow]');
      const items = hero.querySelectorAll('[data-hero-in]');
      const mm = gsap.matchMedia();

      // Reduced motion: video stays on its poster, glow stays put, no entrance.
      mm.add(MOTION, () => {
        video?.play().catch(() => {});
        gsap.fromTo(items, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08 });
        return () => video?.pause();
      });
      hero.classList.remove('hero-pending');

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
      <div data-hero-in className="relative mb-5">
        <GlassBadge tint={0.5} dotColor="var(--color-lime)" className="bg-graphite-2 text-paper">
          {badge}
        </GlassBadge>
      </div>
      {children}
      <div data-hero-in className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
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
