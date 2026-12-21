import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion';

// Post FAQ from front matter. keepMounted: closed answers stay in the HTML (the FAQPage JSON-LD comes from PostPage/seo).
export default function PostFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <GlassAccordion keepMounted variant="tiles">
      <GlassAccordionList className="flex flex-col gap-2">
        {items.map((item, i) => (
          <GlassAccordionItem key={item.q} value={`faq-${i}`}>
            <GlassAccordionTrigger>{item.q}</GlassAccordionTrigger>
            <GlassAccordionContent>{item.a}</GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordionList>
    </GlassAccordion>
  );
}
