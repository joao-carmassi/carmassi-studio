"use client";

// carmassi: local copy of audit-core's TokenTag + TokenChip (src/lib/remocn stays untouched), with a `theme` so the
// chip draws in brand colours on the graphite stage, a `fontSize` so it reads at panel scale, and a ReactNode label.
import type { ReactNode } from "react";
import { midway, progress, useAuditFrame } from "@/lib/remocn/audit-core";
import { useGlide } from "@/lib/remocn/glide";
import { color, font } from "@/components/sections/svc-entenda/videos/theme";

type Theme = "light" | "dark";

const SKIN = {
  light: { chip: "#0E121B", ink: "#fff", border: "transparent", dot: "#fff" },
  dark: { chip: color.graphite2, ink: color.paper, border: color.border, dot: color.graphite },
};

export function TokenTag({
  anchor,
  at,
  label,
  swatch,
  delay = 0,
  lineColor = "#0E121B",
  theme = "light",
  fontSize = 11,
}: {
  anchor: [number, number];
  at: [number, number];
  label: ReactNode;
  swatch: string;
  delay?: number;
  lineColor?: string;
  theme?: Theme;
  fontSize?: number;
}) {
  const frame = useAuditFrame();
  const dot = progress(frame, delay, 12);
  const draw = progress(frame, delay + 3, 14);
  const path = `M${anchor[0]} ${anchor[1]}L${anchor[0] + (at[0] - anchor[0]) * 0.35} ${at[1]}H${at[0]}`;
  const k = fontSize / 11;
  return (
    <>
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <path
          d={path}
          stroke={lineColor}
          strokeOpacity={0.55}
          strokeWidth={k}
          fill="none"
          pathLength={1}
          strokeDasharray={`${draw} 1`}
        />
        <circle
          cx={anchor[0]}
          cy={anchor[1]}
          r={3.5 * k * dot}
          fill={SKIN[theme].dot}
          stroke={lineColor}
          strokeWidth={1.5 * k}
        />
      </svg>
      <TokenChip x={at[0]} y={at[1]} label={label} swatch={swatch} delay={delay + 13} theme={theme} fontSize={fontSize} />
    </>
  );
}

function TokenChip({
  x,
  y,
  label,
  swatch,
  delay,
  theme,
  fontSize,
}: {
  x: number;
  y: number;
  label: ReactNode;
  swatch: string;
  delay: number;
  theme: Theme;
  fontSize: number;
}) {
  const glide = useGlide();
  const pop = progress(useAuditFrame(), delay, 12);
  const k = fontSize / 11;
  const skin = SKIN[theme];
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) translateY(${(1 - pop) * 6 * k}px)${glide(midway(pop))}`,
        opacity: Math.min(1, pop * 1.4),
        display: "flex",
        alignItems: "center",
        gap: 6 * k,
        background: skin.chip,
        border: `1px solid ${skin.border}`,
        color: skin.ink,
        fontFamily: font.mono, // carmassi: brand mono stack
        fontSize,
        lineHeight: `${22 * k}px`,
        padding: `0 ${8 * k}px`,
        borderRadius: 5 * k,
        whiteSpace: "nowrap",
        boxShadow: "0 4px 10px -4px rgba(10,13,20,0.4)",
      }}
    >
      <span
        style={{
          width: 8 * k,
          height: 8 * k,
          borderRadius: 4 * k,
          background: swatch,
          boxShadow: "0 0 0 1px rgba(255,255,255,0.35)",
        }}
      />
      {label}
    </div>
  );
}
