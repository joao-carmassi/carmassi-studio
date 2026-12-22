import { Badge } from '@/components/ui/badge';

// "Modelo" pill for projeto-modelo cases; Astro passes the word as a prop.
export default function ModelBadge({ label, className = '' }: { label: string; className?: string }) {
  return <Badge className={`h-7 px-3 type-small ${className}`}>{label}</Badge>;
}
