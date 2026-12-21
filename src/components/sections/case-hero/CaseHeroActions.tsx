import { ArrowUpRight } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass';
import ModelBadge from '@/components/sections/cases/ModelBadge';

type Props = { url: string; liveLabel: string; startLabel: string; contactHref: string; model?: string };

export default function CaseHeroActions({ url, liveLabel, startLabel, contactHref, model }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <GlassButton asChild size="lg" icon={<ArrowUpRight aria-hidden="true" />}>
        <a href={url} target="_blank" rel="noopener">
          {liveLabel}
        </a>
      </GlassButton>
      <GlassButton asChild size="lg" material="tinted" className="bg-primary text-primary-foreground">
        <a href={contactHref}>{startLabel}</a>
      </GlassButton>
      {model && <ModelBadge label={model} />}
    </div>
  );
}
