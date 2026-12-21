import { useState } from 'react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { GlassButton, GlassCard } from '@/components/liquid-glass';
import { Accordion, AccordionItem } from '@/components/ui/accordion';
import PrincipleCover from './PrincipleCover';
import type { Principle } from './copy';

// Expanding numbered rows + swapping drawn cover (hyaline #services pattern, same timings as the home servicos section).
// Self-contained copy: the integrator may unify it with servicos/ServiceRows.tsx.

const num = (i: number) => `(${String(i + 1).padStart(3, '0')})`;

export default function PrincipleRows({ items, cta }: { items: Principle[]; cta: { label: string; href: string } }) {
  const [open, setOpen] = useState<string>(items[0]?.id ?? '');
  const current = Math.max(
    0,
    items.findIndex((r) => r.id === open),
  );
  const active = items[current];

  return (
    <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
      {/* Left: tall sticky drawn cover that crossfades per row (desktop; on mobile it moves into the open row). */}
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-[calc(var(--nav-h)+var(--nav-top)*2+24px)]">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-24 bg-[radial-gradient(closest-side,#2d3f0e_0%,transparent_100%)] opacity-90" />
          <div className="relative aspect-[446/525] overflow-hidden rounded-panel border border-border bg-graphite-2">
            {items.map((r) => (
              <div key={r.id} className="pr-fade absolute inset-0" style={{ opacity: r.id === open ? 1 : 0 }} aria-hidden="true">
                <PrincipleCover kind={r.id} className="size-full text-foreground" />
              </div>
            ))}
            <GlassCard live className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-2xl px-4 py-3">
              <p className="type-small">
                <span className="tabular-nums opacity-70">{num(current)}</span> {active.title}
              </p>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Right: numbered rows, plain (no glass), hairline dividers. Single + not collapsible, as the reference. */}
      <div className="lg:col-span-7">
        <Accordion type="single" value={open} onValueChange={(v) => v && setOpen(v)} className="border-t border-border">
          {items.map((r, i) => (
            <AccordionItem key={r.id} value={r.id} className="border-b border-border">
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="group/pr flex w-full cursor-pointer items-center gap-3 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-graphite sm:gap-6">
                  <span className="type-small w-12 shrink-0 tabular-nums text-muted-foreground sm:w-14">{num(i)}</span>
                  <span className="type-sub flex-1">{r.title}</span>
                  <span aria-hidden="true" className="relative grid size-10 shrink-0 place-items-center border border-border">
                    <span className="absolute h-0.5 w-3.5 bg-current" />
                    <span className="pr-bar absolute h-0.5 w-3.5 rotate-90 bg-current group-data-[state=open]/pr:rotate-0" />
                  </span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="pr-content overflow-hidden">
                <div className="flex flex-col gap-6 pb-8 sm:pl-20">
                  <div className="aspect-video overflow-hidden rounded-panel border border-border bg-graphite-2 lg:hidden">
                    <PrincipleCover kind={r.id} className="size-full text-foreground" />
                  </div>
                  <p className="type-body max-w-[52ch] text-muted-foreground">{r.text}</p>
                </div>
              </AccordionPrimitive.Content>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="pt-10">
          <GlassButton asChild size="lg" material="tinted" className="bg-primary text-primary-foreground">
            <a href={cta.href}>{cta.label}</a>
          </GlassButton>
        </div>
      </div>
    </div>
  );
}
