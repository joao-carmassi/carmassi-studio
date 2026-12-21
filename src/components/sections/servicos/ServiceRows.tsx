import { useState } from 'react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { GlassButton, GlassCard } from '@/components/liquid-glass';
import { Accordion, AccordionItem } from '@/components/ui/accordion';
import ServiceCover, { type ServiceCoverKind } from '@/components/site/ServiceCover';

// Expanding service rows + swapping image (clone of hyaline #services, timings in .reanimate/servicos/spec.md).
// Used by the home "servicos" section and reusable by svc-entregaveis through ServiceStage.astro.

export type ServiceMedia = { type: 'cover'; cover: ServiceCoverKind } | { type: 'image'; src: string; alt: string };

export interface ServiceRow {
  id: string;
  title: string;
  /** Home rows: problem it solves + result (one line each). */
  problem?: string;
  outcome?: string;
  /** Deliverable rows: 1–2 sentences instead of problem/outcome. */
  text?: string;
  chips?: string[];
  href?: string;
  media: ServiceMedia;
  /** Text of the glass card over the image when this row is open (default: outcome, else title). */
  caption?: string;
}

export interface ServiceRowsProps {
  rows: ServiceRow[];
  labels: { problem?: string; outcome?: string; link?: string };
  cta?: { label: string; href: string };
}

const num = (i: number) => `(${String(i + 1).padStart(3, '0')})`;

function Media({ media, className = '' }: { media: ServiceMedia; className?: string }) {
  return media.type === 'cover' ? (
    <ServiceCover kind={media.cover} className={`size-full text-foreground ${className}`} />
  ) : (
    <img src={media.src} alt={media.alt} loading="lazy" decoding="async" className={`size-full object-cover ${className}`} />
  );
}

export default function ServiceRows({ rows, labels, cta }: ServiceRowsProps) {
  const [open, setOpen] = useState(rows[0]?.id ?? '');
  const current = rows.findIndex((r) => r.id === open);
  const active = rows[current] ?? rows[0];

  return (
    <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
      {/* Left: tall sticky image that crossfades per row (desktop only; on mobile it moves into the open row). */}
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-[calc(var(--nav-h)+var(--nav-top)*2+24px)]">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-24 bg-[radial-gradient(closest-side,#2d3f0e_0%,transparent_100%)] opacity-90" />
          <div className="relative aspect-[446/525] overflow-hidden rounded-panel border border-border bg-graphite-2">
            {rows.map((r) => (
              <div key={r.id} className="svc-fade absolute inset-0" style={{ opacity: r.id === open ? 1 : 0 }} aria-hidden={r.id !== open}>
                <Media media={r.media} />
              </div>
            ))}
            {active && (
              <GlassCard live className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-2xl px-4 py-3">
                <p className="type-small">
                  <span className="tabular-nums opacity-70">{num(current < 0 ? 0 : current)}</span> {active.caption ?? active.outcome ?? active.title}
                </p>
              </GlassCard>
            )}
          </div>
        </div>
      </div>

      {/* Right: numbered rows, plain (no glass), hairline dividers. Single + not collapsible, as the reference. */}
      <div className="lg:col-span-7">
        <Accordion type="single" value={open} onValueChange={(v) => v && setOpen(v)} className="border-t border-border">
          {rows.map((r, i) => (
            <AccordionItem key={r.id} value={r.id} className="border-b border-border">
              <AccordionPrimitive.Header>
                  <AccordionPrimitive.Trigger className="group/svc flex w-full cursor-pointer items-center gap-3 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-graphite sm:gap-6">
                    <span className="type-small w-12 shrink-0 tabular-nums text-muted-foreground sm:w-14">{num(i)}</span>
                    <span className="type-sub flex-1">{r.title}</span>
                    <span aria-hidden="true" className="relative grid size-10 shrink-0 place-items-center border border-border">
                      <span className="absolute h-0.5 w-3.5 bg-current" />
                      <span className="svc-bar absolute h-0.5 w-3.5 rotate-90 bg-current group-data-[state=open]/svc:rotate-0" />
                    </span>
                  </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="svc-content overflow-hidden">
                <div className="flex flex-col gap-6 pb-8 sm:pl-20">
                  <div className="aspect-video overflow-hidden rounded-panel border border-border bg-graphite-2 lg:hidden">
                    <Media media={r.media} />
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 md:gap-8">
                    <div className="flex flex-col gap-3">
                      {r.text && <p className="type-body text-muted-foreground">{r.text}</p>}
                      {r.problem && (
                        <p className="type-body text-muted-foreground">
                          {labels.problem && <span className="text-foreground">{labels.problem}: </span>}
                          {r.problem}
                        </p>
                      )}
                      {r.outcome && (
                        <p className="type-body text-muted-foreground">
                          {labels.outcome && <span className="text-foreground">{labels.outcome}: </span>}
                          {r.outcome}
                        </p>
                      )}
                      {r.href && labels.link && (
                        <a href={r.href} className="type-small mt-1 inline-flex w-fit items-center gap-1.5 text-primary underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none">
                          {labels.link} <span aria-hidden="true">→</span>
                        </a>
                      )}
                    </div>
                    {r.chips && r.chips.length > 0 && (
                      <ul className="flex flex-wrap content-start gap-1.5">
                        {r.chips.map((c) => (
                          <li key={c} className="type-small rounded-full border border-border px-3 py-1.5">
                            {c}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </AccordionPrimitive.Content>
            </AccordionItem>
          ))}
        </Accordion>
        {cta && (
          <div className="pt-10">
            <GlassButton asChild size="lg" material="tinted" className="bg-primary text-primary-foreground">
              <a href={cta.href}>{cta.label}</a>
            </GlassButton>
          </div>
        )}
      </div>
    </div>
  );
}
