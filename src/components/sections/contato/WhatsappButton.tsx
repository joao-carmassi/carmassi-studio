import { GlassButton } from '@/components/liquid-glass';
import WhatsappIcon from '@/components/site/WhatsappIcon';

export default function WhatsappButton({ href, label }: { href: string; label: string }) {
  // `dark`: the stage is always graphite, so the glass and its text take the dark variant in both themes.
  return (
    <span className="dark contents">
    <GlassButton asChild size="lg">
      <a href={href} target="_blank" rel="noopener">
        <WhatsappIcon className="size-[18px]" />
        {label}
      </a>
    </GlassButton>
    </span>
  );
}
