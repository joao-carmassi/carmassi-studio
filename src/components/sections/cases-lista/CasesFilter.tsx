import { useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { GlassTabs } from '@/components/liquid-glass';

gsap.registerPlugin(Flip);

type Props = { options: { value: string; label: string }[]; label: string; target: string };

/** Filters the Astro-rendered cards (`[data-service]` inside `target`) by toggling `hidden`; survivors glide with GSAP Flip. */
export default function CasesFilter({ options, label, target }: Props) {
  const [value, setValue] = useState('all');

  const select = (next: string) => {
    setValue(next);
    const cards = Array.from(document.querySelectorAll<HTMLElement>(`${target} [data-service]`));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = reduced ? null : Flip.getState(cards);
    cards.forEach((c) => {
      c.hidden = next !== 'all' && !c.dataset.service?.split(' ').includes(next);
    });
    if (state) Flip.from(state, { duration: 0.5, ease: 'power3.out', absolute: false, onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45 }), onLeave: () => undefined });
  };

  return <GlassTabs aria-label={label} value={value} onValueChange={select} options={options} size="lg" className="[&_[aria-checked=true]]:!text-primary-foreground" highlightClassName="bg-primary text-primary-foreground dark:bg-primary" />;
}
