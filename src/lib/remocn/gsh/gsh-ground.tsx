// carmassi: stub. The svc-entenda videos always pass `background` (they draw on the section's graphite stage), so
// the WebGL/WebGPU gradient ground never renders; this stub keeps the engine (~150 KB of shaders) out of the bundle.
// shortcut: renders nothing, so a scene left on its default ground shows the stage colour; restore the registry
// file (`npx shadcn@latest add @remocn/gsh --overwrite`) if a video ever needs the shader ground.
import type { CSSProperties } from "react";
import type { GradientParams } from "./gradient-engine";
import type { GshPresetId } from "./presets";

export type GshGroundProps = {
  preset?: GshPresetId;
  params?: Partial<GradientParams>;
  timeOffset?: number;
  timeScale?: number;
  resolution?: number;
  style?: CSSProperties;
};

export const GshGround: (props: GshGroundProps) => null = () => null;
