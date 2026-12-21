import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/liquid-glass';

/** Small glass caption over the sticky image; follows the active image (event from the section's script). */
export default function StoryCaption({ captions }: { captions: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const on = (e: Event) => setI((e as CustomEvent<number>).detail);
    window.addEventListener('case-story', on);
    return () => window.removeEventListener('case-story', on);
  }, []);
  return (
    <GlassCard className="max-w-[80%] rounded-2xl px-4 py-2.5">
      <p className="type-small text-neutral-900 dark:text-white">{captions[i % captions.length]}</p>
    </GlassCard>
  );
}
