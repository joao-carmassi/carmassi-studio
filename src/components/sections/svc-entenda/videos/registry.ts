// Topic kind (copy.ts `kinds`) -> lazily imported video module, rendered by VideoPanel. Every kind needs one (a
// missing entry is a type error); each import is its own chunk, so a page only downloads the videos of its own topics.
import type { VisualKind } from '../copy';
import type { VideoModule } from './types';

type Loader = () => Promise<{ default: VideoModule<any> }>; // eslint-disable-line @typescript-eslint/no-explicit-any

export const videos: Record<VisualKind, Loader> = {
  speed: () => import('./speed'),
  niches: () => import('./niches'),
  site: () => import('./site'),
  pages: () => import('./pages'),
  content: () => import('./content'),
  owner: () => import('./owner'),
  split: () => import('./split'),
  dashboard: () => import('./dashboard'),
  library: () => import('./library'),
  map: () => import('./map'),
  stack: () => import('./stack'),
  repo: () => import('./repo'),
  pillars: () => import('./pillars'),
  serp: () => import('./serp'),
  local: () => import('./local'),
  plan: () => import('./plan'),
};
