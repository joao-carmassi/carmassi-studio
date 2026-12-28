// svc-entenda video island: one remocn/Remotion composition per topic, live in @remotion/player (no MP4 files).
// Loads the topic's module lazily, plays in a loop only while at least 30% of it is on screen, pauses off screen.
// Reduced motion: no autoplay, the module's `still` frame is shown paused.
// Remotion license: free for individuals and companies of up to 3 people (Carmassi Studio is a team under 4);
// a bigger team needs a company license (remotion.pro). `acknowledgeRemotionLicense` silences the console notice.
import { useEffect, useRef, useState } from 'react';
import { Player, type PlayerRef } from '@remotion/player';
import type { Lang } from '@/i18n/routes';
import type { VisualKind } from '../copy';
import { videos } from './registry';
import { fps, height, width } from './theme';
import type { VideoModule } from './types';

export default function VideoPanel({ kind, lang }: { kind: VisualKind; lang: Lang }) {
  const [mod, setMod] = useState<VideoModule | null>(null);
  const [reduce, setReduce] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<PlayerRef>(null);

  useEffect(() => {
    videos[kind]?.().then((m) => {
      setReduce(matchMedia('(prefers-reduced-motion: reduce)').matches);
      setMod(m.default);
    });
  }, [kind]);

  useEffect(() => {
    if (!mod || reduce || !box.current) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? player.current?.play() : player.current?.pause()), { threshold: 0.3 });
    io.observe(box.current);
    return () => io.disconnect();
  }, [mod, reduce]);

  return (
    <div ref={box} className="size-full">
      {mod && (
        <Player
          ref={player}
          component={mod.component}
          inputProps={{ labels: mod.labels[lang] }}
          durationInFrames={mod.durationInFrames}
          fps={fps}
          compositionWidth={width}
          compositionHeight={height}
          initialFrame={reduce ? mod.still : 0}
          loop
          controls={false}
          clickToPlay={false}
          doubleClickToFullscreen={false}
          spaceKeyToPlayOrPause={false}
          numberOfSharedAudioTags={0}
          initiallyMuted
          acknowledgeRemotionLicense
          style={{ width: '100%', height: '100%' }}
        />
      )}
    </div>
  );
}
