import type { ComponentType } from 'react';
import type { Lang } from '@/i18n/routes';

/** What every video module (`./<kind>.tsx`) default-exports. See README.md. */
export interface VideoModule<L = unknown> {
  /** The composition. VideoPanel passes `labels[lang]` as its only prop. */
  component: ComponentType<{ labels: L }>;
  /** Loop length in frames at theme.fps (30): 120–240 (4–8 s). */
  durationInFrames: number;
  /** Frame shown, paused, when the visitor prefers reduced motion: the scene's settled "payoff" state. */
  still: number;
  /** Every on-screen string, per language; no English left in pt/es. */
  labels: Record<Lang, L>;
}
