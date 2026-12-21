import { useState, type CSSProperties } from 'react';
import { GlassCard } from '@/components/liquid-glass';
import { ArrowRight } from '@/components/animate-ui/icons/arrow-right';
import { cn } from '@/lib/utils';

export interface Rail {
  id: string;
  number: string;
  label: string;
  quote: string;
  solution: string;
  href: string;
  image: string;
}

interface Props {
  rails: Rail[];
  linkLabel: string;
}

// skiper35 clone: the rail under the mouse widens (4rem -> 28rem in the ref, 400 ms CSS `ease`, measured) and stays open
// when the pointer leaves. Here: open = clamp(340px, 29vw, 420px), the others share the rest.
// Below md the axis turns: rows of 64 px, tap opens one (grid-rows 0fr -> 1fr, same timing).
const EASE = 'duration-400 ease-[ease] motion-reduce:transition-none';

export default function ProblemRails({ rails, linkLabel }: Props) {
  const [active, setActive] = useState(0);
  const closed = `calc((100% - var(--open)) / ${rails.length - 1})`;

  return (
    <ul
      data-draft
      className="full-bleed flex flex-col border-y border-border md:h-[clamp(560px,80svh,760px)] md:flex-row"
      style={{ '--open': 'clamp(340px, 29vw, 420px)' } as CSSProperties}
    >
      {rails.map((rail, i) => {
        const open = i === active;
        const Card = open ? GlassCard : 'div';
        return (
          <li
            key={rail.id}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
            style={{ '--w': open ? 'var(--open)' : closed } as CSSProperties}
            className={cn(
              'relative flex flex-col overflow-hidden border-b border-border last:border-b-0',
              'md:w-(--w) md:shrink-0 md:flex-row md:border-r md:border-b-0 md:last:border-r-0 md:transition-[width]',
              EASE,
            )}
          >
            <h3 className="md:h-full">
              <button
                type="button"
                id={`problema-${rail.id}`}
                aria-expanded={open}
                aria-controls={`problema-${rail.id}-painel`}
                onClick={() => setActive(i)}
                className="flex h-16 w-full cursor-pointer items-center gap-4 px-(--gutter) text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:h-full md:w-16 md:flex-col md:justify-between md:px-0 md:py-6"
              >
                <span className="type-small text-muted-foreground tabular-nums">{rail.number}</span>
                <span
                  className={cn(
                    'type-sub whitespace-nowrap transition-colors md:rotate-180 md:[writing-mode:vertical-rl]',
                    EASE,
                    open ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {rail.label}
                </span>
              </button>
            </h3>

            <div
              id={`problema-${rail.id}-painel`}
              role="region"
              aria-labelledby={`problema-${rail.id}`}
              inert={!open}
              className={cn(
                'grid transition-[grid-template-rows,opacity] md:block md:w-[calc(var(--open)-4rem)] md:shrink-0 md:py-6 md:pr-6',
                EASE,
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="px-(--gutter) pb-6 md:p-0">
                  <img
                    src={rail.image}
                    alt=""
                    width={840}
                    height={630}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full rounded-xl object-cover"
                  />
                  <Card className="relative mx-3 -mt-20 flex flex-col gap-3 rounded-panel p-5">
                    <p className="type-sub">“{rail.quote}”</p>
                    <p className="type-body opacity-80">{rail.solution}</p>
                    <a
                      href={rail.href}
                      className="type-small inline-flex items-center gap-1 self-start underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {linkLabel}
                      <ArrowRight size={14} animateOnHover />
                    </a>
                  </Card>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
