// One FAQ group: GlassAccordion (tiles) for questions and answers. keepMounted keeps closed answers in the HTML.
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion';

export type Segment = { t: string; href?: string };
export type FaqEntry = { q: string; a: Segment[] };

interface Props {
  items: FaqEntry[];
  /** Prefix of the item values (unique per group on the page). */
  prefix: string;
  label: string;
}

export default function FaqGroup({ items, prefix, label }: Props) {
  return (
    <GlassAccordion variant="tiles" keepMounted aria-label={label} className="w-full max-w-none">
      {items.map((item, i) => (
        <GlassAccordionItem key={i} value={`${prefix}-${i}`}>
          <GlassAccordionTrigger className="text-left font-heading text-lg font-medium transition-colors duration-300 ease-[cubic-bezier(.455,.03,.515,.955)] hover:text-lime-deep dark:hover:text-lime">
            {item.q}
          </GlassAccordionTrigger>
          <GlassAccordionContent className="text-base leading-relaxed">
            {item.a.map((s, j) =>
              s.href ? (
                <a key={j} href={s.href} className="underline underline-offset-4 hover:text-lime-deep dark:hover:text-lime">
                  {s.t}
                </a>
              ) : (
                <span key={j}>{s.t}</span>
              ),
            )}
          </GlassAccordionContent>
        </GlassAccordionItem>
      ))}
    </GlassAccordion>
  );
}
