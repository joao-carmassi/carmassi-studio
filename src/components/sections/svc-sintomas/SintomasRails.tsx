import { useState } from 'react';
import { GlassCard } from '@/components/liquid-glass';

// Expanding rails (clone of Skiper UI skiper35 "hover expand"): the open rail grows, the others shrink to a strip.
export interface Rail {
  quote: string;
  solution: string;
  src: string;
  alt: string;
}

const num = (i: number) => String(i + 1).padStart(2, '0');

export default function SintomasRails({ rails }: { rails: Rail[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="site-container">
      <div className="flex h-[min(120svh,820px)] flex-col gap-2 md:h-[min(68svh,560px)] md:flex-row">
        {rails.map((r, i) => {
          const on = i === open;
          return (
            <button
              key={r.quote}
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(i)}
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              className={`group relative min-h-0 min-w-0 basis-0 cursor-pointer overflow-hidden rounded-panel border border-border bg-graphite-2 text-left outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none ${on ? 'grow-[6]' : 'grow'}`}
            >
              <img
                src={r.src}
                alt={on ? r.alt : ''}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 size-full object-cover object-top transition-[opacity,scale] duration-700 motion-reduce:transition-none ${on ? 'scale-100 opacity-100' : 'scale-110 opacity-45'}`}
              />
              <span className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20" aria-hidden="true" />
              <span className="type-small absolute top-4 left-4 tabular-nums text-white/80">({num(i)})</span>
              {!on && (
                <span className="type-small absolute bottom-4 left-4 line-clamp-2 pr-3 text-white md:bottom-auto md:top-14 md:line-clamp-none md:pr-0 md:[writing-mode:vertical-rl]">{r.quote}</span>
              )}
              {on && (
                <GlassCard className="absolute right-3 bottom-3 left-3 flex flex-col gap-2 rounded-2xl p-4 md:right-auto md:max-w-[min(440px,calc(100%-1.5rem))] md:p-5">
                  <span className="type-sub">{r.quote}</span>
                  <span className="type-body text-muted-foreground">{r.solution}</span>
                </GlassCard>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
