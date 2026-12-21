import { GlassLens } from '@/components/liquid-glass';

export interface Chip {
  key: string;
  label: string;
  href: string;
}

// Category chips: real <a> routes (crawlers follow them); GlassLens only shows the selection (same pattern as the navbar).
export default function CategoryChips({ chips, current, label }: { chips: Chip[]; current: string; label: string }) {
  return (
    <div role="tablist" aria-label={label} data-glass-host="" className="relative isolate inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.08]">
      <GlassLens value={current} />
      {chips.map((chip) => {
        const active = chip.key === current;
        return (
          <a
            key={chip.key}
            href={chip.href}
            role="tab"
            aria-selected={active}
            aria-current={active ? 'page' : undefined}
            className={`relative inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none ${
              active ? 'text-foreground [[data-glass-traveling]_&]:text-muted-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {active && <span aria-hidden data-glass-highlight="" className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm dark:bg-white/15 [[data-glass-moving]_&]:opacity-0" />}
            {chip.label}
          </a>
        );
      })}
    </div>
  );
}
