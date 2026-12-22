import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

// Post FAQ from front matter, on the shadcn accordion (flat rows). The FAQPage JSON-LD comes from PostPage.
export default function PostFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="multiple" className="border-y border-border">
      {items.map((item, i) => (
        <AccordionItem key={item.q} value={`faq-${i}`} className="border-border">
          <AccordionTrigger className="type-body gap-6 rounded-none text-foreground hover:text-primary">{item.q}</AccordionTrigger>
          <AccordionContent className="type-body pb-5 text-muted-foreground">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
