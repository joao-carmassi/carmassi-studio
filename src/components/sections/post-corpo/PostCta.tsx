import { GlassButton } from '@/components/liquid-glass';

// Mid-article call to action: one thin-bordered box, one sentence, one glass button to the linked service.
export default function PostCta({ label, href }: { label: string; href: string }) {
  return (
    <GlassButton asChild material="tinted" size="lg" className="bg-primary text-primary-foreground">
      <a href={href}>{label}</a>
    </GlassButton>
  );
}
