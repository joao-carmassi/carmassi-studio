import { GlassBadge } from '@/components/liquid-glass';

// GlassBadge needs a string child; Astro slot children arrive as HTML, so Astro passes the word as a prop.
export default function ModelBadge({ label, className = '' }: { label: string; className?: string }) {
  return <GlassBadge className={`w-[72px] bg-primary text-primary-foreground ${className}`}>{label}</GlassBadge>;
}
