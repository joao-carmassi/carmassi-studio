import { GlassButton } from '@/components/liquid-glass';
import WhatsappIcon from '@/components/site/WhatsappIcon';

interface Props {
  ctaLabel: string;
  ctaHref: string;
  whatsappLabel: string;
  whatsappHref: string;
}

export default function SvcHeroActions({ ctaLabel, ctaHref, whatsappLabel, whatsappHref }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <GlassButton asChild size="lg" material="tinted" className="bg-primary text-primary-foreground">
        <a href={ctaHref}>{ctaLabel}</a>
      </GlassButton>
      <GlassButton asChild size="lg">
        <a href={whatsappHref} target="_blank" rel="noopener">
          <WhatsappIcon className="size-[18px]" />
          {whatsappLabel}
        </a>
      </GlassButton>
    </div>
  );
}
