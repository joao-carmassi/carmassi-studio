// svc-entenda video island: plays the topic's pre-rendered loop (public/videos/<kind>-<lang>.mp4, made by
// `npm run videos` from the remocn/Remotion module in this folder). Plays only while at least 30% of it is on screen,
// pauses off screen. Reduced motion: never plays, the poster (the module's `still` frame) stays.
// Remotion license (render only): free for individuals and companies of up to 3 people (Carmassi Studio is a team
// under 4); a bigger team needs a company license (remotion.pro).
import { useEffect, useRef } from 'react';
import type { Lang } from '@/i18n/routes';
import type { VisualKind } from '../copy';

export default function VideoPanel({ kind, lang }: { kind: VisualKind; lang: Lang }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.muted = true; // React does not set the muted property on hydration; autoplay needs it
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const src = `/videos/${kind}-${lang}`;
  return <video ref={ref} className="size-full object-cover" src={`${src}.mp4`} poster={`${src}.webp`} muted playsInline loop preload="none" disablePictureInPicture />;
}
