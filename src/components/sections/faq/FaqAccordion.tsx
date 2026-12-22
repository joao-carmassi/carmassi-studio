// FAQ list: clone of Morphin "Smooth Expand Accordion" (free, morphin.dev/components/smooth-expand-accordion),
// restyled with brand tokens. Numbered outer rows = categories; each opens onto its questions (shadcn Accordion).
// With one group (svc-faq) the questions themselves are the numbered rows.
// Closed category panels stay in the HTML (inert); every answer is also in the FAQPage JSON-LD (FaqBlock).
import { useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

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
  const single = groups.length === 1;
  const rows: { title: string; body: ReactNode }[] = single
    ? groups[0].items.map((i) => ({ title: i.q, body: <p className="type-body text-muted-foreground"><Answer a={i.a} /></p> }))
    : groups.map((g, gi) => ({
        title: g.category,
        body: (
          <Accordion type="multiple" className="-mt-6">
            {g.items.map((item, i) => (
              <AccordionItem key={i} value={`${prefix}-${gi}-${i}`} className="border-border">
                <AccordionTrigger className="type-body items-center font-medium">{item.q}</AccordionTrigger>
                <AccordionContent className="type-body pb-5 text-muted-foreground">
                  <Answer a={item.a} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ),
      }));

  const [activeId, setActiveId] = useState<number | null>(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full">
        {rows.map((row, k) => {
          const isActive = activeId === k;
          const isHovered = hoveredId === k;
          const id = `${prefix}-row-${k}`;
          return (
            <div key={k}>
              <h3>
                <button
                  type="button"
                  id={id}
                  aria-expanded={isActive}
                  aria-controls={`${id}-panel`}
                  onClick={() => setActiveId(isActive ? null : k)}
                  onMouseEnter={() => setHoveredId(k)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative w-full cursor-pointer text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex items-center gap-4 px-1 py-5 md:gap-6">
                    <span className="relative flex size-10 shrink-0 items-center justify-center">
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-foreground"
                        initial={false}
                        animate={{ scale: isActive ? 1 : isHovered ? 0.85 : 0, opacity: isActive ? 1 : isHovered ? 0.1 : 0 }}
                        transition={spring(400, 25)}
                      />
                      <motion.span
                        className="type-small relative z-10 tabular-nums"
                        initial={false}
                        animate={{ color: isActive ? 'var(--background)' : 'var(--muted-foreground)' }}
                        transition={{ duration: 0.2 }}
                      >
                        {String(k + 1).padStart(2, '0')}
                      </motion.span>
                    </span>
                    <motion.span
                      className="type-sub"
                      initial={false}
                      animate={{ x: isActive || isHovered ? 4 : 0, color: isActive || isHovered ? 'var(--foreground)' : 'var(--muted-foreground)' }}
                      transition={spring(400, 30)}
                    >
                      {row.title}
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
              </h3>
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
                <motion.div
                  className="py-6 pr-0 pl-4 md:pr-12 md:pl-16"
                  initial={false}
                  animate={{ y: isActive ? 0 : -10 }}
                  transition={spring(300, 25)}
                >
                  {row.body}
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
