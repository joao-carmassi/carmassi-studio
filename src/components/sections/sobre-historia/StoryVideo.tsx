import { useId, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass';

// "O que eu construo" video from the portfolio. Does not autoplay (it has sound): the glass "Assistir" button over
// the poster starts it and turns on the native controls. The poster/video is the backdrop the glass sees.
export default function StoryVideo({ src, poster, label, playLabel, description }: { src: string; poster: string; label: string; playLabel: string; description: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const descId = useId();

  return (
    <div className="relative aspect-video overflow-hidden rounded-panel border border-border bg-graphite-2">
      <video
        ref={ref}
        className="size-full object-cover"
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={label}
        aria-describedby={descId}
        onPause={(e) => e.currentTarget.ended && setStarted(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <p id={descId} className="sr-only">
        {description}
      </p>
      {!started && (
        <div className="absolute inset-0 grid place-items-center">
          <GlassButton
            size="lg"
            icon={<Play className="size-4" aria-hidden="true" />}
            iconPosition="start"
            onClick={() => {
              setStarted(true);
              void ref.current?.play();
            }}
          >
            {playLabel}
          </GlassButton>
        </div>
      )}
    </div>
  );
}
