// FAQ list: clone of Morphin "Smooth Expand Accordion" (free, morphin.dev/components/smooth-expand-accordion),
// restyled with brand tokens. Groups (preço, prazo…) are plain headings in the left column; only the questions
// are accordion rows. Closed answers stay in the HTML (inert); every answer is also in the FAQPage JSON-LD (FaqBlock).
import { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';

export type Segment = { t: string; href?: string };
export type FaqEntry = { q: string; a: Segment[] };

interface Props {
  groups: { category: string; items: FaqEntry[] }[];
  /** Prefix for ids (unique per page). */
  prefix: string;
}

const spring = (stiffness: number, damping: number) => ({ type: 'spring' as const, stiffness, damping });

function Answer({ a }: { a: Segment[] }) {
  return (
    <>
      {a.map((s, j) =>
        s.href ? (
          <a key={j} href={s.href} className="text-foreground underline underline-offset-4 hover:text-primary">
            {s.t}
          </a>
        ) : (
          <span key={j}>{s.t}</span>
        ),
      )}
    </>
  );
}

export default function FaqAccordion({ groups, prefix }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const single = groups.length === 1;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex w-full flex-col gap-[clamp(2.5rem,5vw,4.5rem)]">
        {groups.map((g, gi) => (
          <div key={gi} className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
            {/* Group label is a plain heading, not an accordion row. */}
            <h3 className="type-sub md:sticky md:top-[calc(var(--nav-top)+var(--nav-h)+1.5rem)] md:self-start">
              {!single && <span className="type-small mr-3 align-middle text-muted-foreground tabular-nums">{String(gi + 1).padStart(2, '0')}</span>}
              {g.category}
            </h3>
            <div>
              {g.items.map((item, k) => {
                const key = `${gi}-${k}`;
                const isActive = activeId === key;
                const isHovered = hoveredId === key;
                const id = `${prefix}-q-${key}`;
                return (
                  <div key={key}>
                    <h4>
                      <button
                        type="button"
                        id={id}
                        aria-expanded={isActive}
                        aria-controls={`${id}-panel`}
                        onClick={() => setActiveId(isActive ? null : key)}
                        onMouseEnter={() => setHoveredId(key)}
                        onMouseLeave={() => setHoveredId(null)}
                        className="group relative w-full cursor-pointer text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <span className="flex items-center gap-4 px-1 py-5">
                          <motion.span
                            className="type-body font-medium"
                            initial={false}
                            animate={{ x: isActive || isHovered ? 4 : 0, color: isActive || isHovered ? 'var(--foreground)' : 'var(--muted-foreground)' }}
                            transition={spring(400, 30)}
                          >
                            {item.q}
                          </motion.span>
                          <motion.span
                            aria-hidden="true"
                            className="ml-auto flex size-8 shrink-0 items-center justify-center"
                            initial={false}
                            animate={{ rotate: isActive ? 45 : 0, opacity: isActive || isHovered ? 1 : 0.4 }}
                            transition={spring(300, 20)}
                          >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-foreground">
                              <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                          </motion.span>
                        </span>
                        <span aria-hidden="true" className="absolute right-0 bottom-0 left-0 h-px bg-border" />
                        <motion.span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-px w-full origin-left bg-foreground"
                          initial={false}
                          animate={{ scaleX: isActive ? 1 : isHovered ? 0.3 : 0 }}
                          transition={spring(300, 30)}
                        />
                      </button>
                    </h4>
                    <motion.div
                      id={`${id}-panel`}
                      role="region"
                      aria-labelledby={id}
                      inert={!isActive}
                      className="overflow-hidden"
                      initial={false}
                      animate={{
                        height: isActive ? 'auto' : 0,
                        opacity: isActive ? 1 : 0,
                        transition: { height: spring(300, 30), opacity: { duration: isActive ? 0.2 : 0.1, delay: isActive ? 0.1 : 0 } },
                      }}
                    >
                      <motion.p
                        className="type-body max-w-[68ch] px-1 py-5 text-muted-foreground"
                        initial={false}
                        animate={{ y: isActive ? 0 : -10 }}
                        transition={spring(300, 25)}
                      >
                        <Answer a={item.a} />
                      </motion.p>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </MotionConfig>
  );
}
