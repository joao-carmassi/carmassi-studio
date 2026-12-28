// Topic kind (copy.ts `kinds`) -> lazily imported video module. A kind listed here renders VideoPanel instead of the
// old EntendaVisual mockup; each import is its own chunk, so a page only downloads the videos of its own topics.
import type { VisualKind } from '../copy';
import type { VideoModule } from './types';

type Loader = () => Promise<{ default: VideoModule<any> }>; // eslint-disable-line @typescript-eslint/no-explicit-any

export const videos: Partial<Record<VisualKind, Loader>> = {
  speed: () => import('./speed'),
};
