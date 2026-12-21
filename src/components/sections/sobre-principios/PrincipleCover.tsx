import { useId } from 'react';

// Drawn covers for the four principles (blueprint "Estilo das capas do blog"): single 1 px line over a visible
// 12-column grid, one lime accent per cover (var(--primary)). Same spec as site/ServiceCover.tsx; frame is CSS.

export type PrincipleCoverKind = 'problem' | 'scope' | 'plain' | 'measured';

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, vectorEffect: 'non-scaling-stroke', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const main = { ...line, strokeOpacity: 0.55 };
const guide = { ...line, strokeOpacity: 0.14 };
const accent = { ...line, stroke: 'var(--primary)', strokeWidth: 1.5 };

function Grid() {
  return (
    <g {...guide}>
      {Array.from({ length: 13 }, (_, i) => (
        <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={900} />
      ))}
      <line x1={0} y1={450} x2={1200} y2={450} />
      <line x1={600} y1={0} x2={600} y2={900} />
    </g>
  );
}

export default function PrincipleCover({ kind, className = '' }: { kind: PrincipleCoverKind; className?: string }) {
  const hatch = `hatch-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 1200 900" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--primary)" strokeWidth="1.5" />
        </pattern>
      </defs>
      <Grid />
      {kind === 'problem' && (
        <g>
          {/* A problem node at the root, a tree of choices below; only the path that solves it is lime. */}
          <g {...main}>
            <circle cx={600} cy={260} r={46} />
            <circle cx={600} cy={260} r={20} />
            <line x1={600} y1={306} x2={600} y2={360} />
            <line x1={600} y1={360} x2={400} y2={360} />
            <line x1={600} y1={360} x2={800} y2={360} />
            <line x1={400} y1={360} x2={400} y2={420} />
            <line x1={800} y1={360} x2={800} y2={420} />
            <rect x={340} y={420} width={120} height={70} rx={14} />
            <rect x={740} y={420} width={120} height={70} rx={14} />
            <line x1={400} y1={490} x2={400} y2={560} />
            <line x1={800} y1={490} x2={800} y2={560} />
            <rect x={350} y={560} width={100} height={50} rx={12} />
            <rect x={750} y={560} width={100} height={50} rx={12} />
            <circle cx={600} cy={640} r={5} />
          </g>
          <polyline points="600,306 600,360 600,420" {...accent} />
          <rect x={540} y={420} width={120} height={70} rx={14} {...accent} fill={`url(#${hatch})`} />
          <line x1={600} y1={490} x2={600} y2={560} {...accent} />
          <rect x={550} y={560} width={100} height={50} rx={12} {...accent} />
        </g>
      )}
      {kind === 'scope' && (
        <g>
          {/* A sheet with checked lines and a price block: scope and price agreed before work starts. */}
          <g {...main}>
            <rect x={380} y={170} width={440} height={560} rx={18} />
            <line x1={420} y1={230} x2={640} y2={230} />
            <rect x={420} y={290} width={22} height={22} rx={6} />
            <line x1={470} y1={301} x2={760} y2={301} />
            <rect x={420} y={350} width={22} height={22} rx={6} />
            <line x1={470} y1={361} x2={720} y2={361} />
            <rect x={420} y={410} width={22} height={22} rx={6} />
            <line x1={470} y1={421} x2={740} y2={421} />
            <rect x={420} y={470} width={22} height={22} rx={6} />
            <line x1={470} y1={481} x2={690} y2={481} />
            <line x1={420} y1={540} x2={780} y2={540} strokeDasharray="2 10" />
            <line x1={420} y1={660} x2={560} y2={660} />
          </g>
          <polyline points="425,301 431,308 439,293" {...accent} />
          <polyline points="425,361 431,368 439,353" {...accent} />
          <polyline points="425,421 431,428 439,413" {...accent} />
          <polyline points="425,481 431,488 439,473" {...accent} />
          <rect x={600} y={590} width={180} height={90} rx={12} {...accent} fill={`url(#${hatch})`} />
        </g>
      )}
      {kind === 'plain' && (
        <g>
          {/* Two speech bubbles of plain lines; the reply bubble is accented. Dots/crosses stand for the jargon left out. */}
          <g {...main}>
            <path d="M330 250 H700 a30 30 0 0 1 30 30 V420 a30 30 0 0 1 -30 30 H470 L400 500 V450 H360 a30 30 0 0 1 -30 -30 V280 a30 30 0 0 1 30 -30 Z" />
            <line x1={380} y1={310} x2={680} y2={310} />
            <line x1={380} y1={360} x2={620} y2={360} />
            <line x1={380} y1={410} x2={520} y2={410} />
            <g strokeOpacity={0.3}>
              <line x1={760} y1={250} x2={760} y2={262} />
              <line x1={754} y1={256} x2={766} y2={256} />
              <line x1={800} y1={250} x2={800} y2={262} />
              <line x1={794} y1={256} x2={806} y2={256} />
              <line x1={840} y1={250} x2={840} y2={262} />
              <line x1={834} y1={256} x2={846} y2={256} />
            </g>
          </g>
          <path d="M870 520 H520 a30 30 0 0 0 -30 30 V650 a30 30 0 0 0 30 30 H770 L830 730 V680 H870 a30 30 0 0 0 30 -30 V550 a30 30 0 0 0 -30 -30 Z" {...accent} />
          <line x1={540} y1={580} x2={800} y2={580} {...accent} strokeWidth={1} />
          <line x1={540} y1={630} x2={700} y2={630} {...accent} strokeWidth={1} />
        </g>
      )}
      {kind === 'measured' && (
        <g>
          {/* Four score rings (Core Web Vitals / Lighthouse) over a bar chart; one ring and the rising line in lime. */}
          <g {...main}>
            <circle cx={390} cy={300} r={60} />
            <circle cx={530} cy={300} r={60} />
            <circle cx={670} cy={300} r={60} />
            <circle cx={810} cy={300} r={60} />
            <circle cx={390} cy={300} r={44} strokeDasharray="2 8" />
            <circle cx={530} cy={300} r={44} strokeDasharray="2 8" />
            <circle cx={810} cy={300} r={44} strokeDasharray="2 8" />
            <line x1={330} y1={700} x2={870} y2={700} />
            <rect x={360} y={600} width={60} height={100} rx={6} />
            <rect x={460} y={560} width={60} height={140} rx={6} />
            <rect x={560} y={520} width={60} height={180} rx={6} />
            <rect x={660} y={480} width={60} height={220} rx={6} />
            <rect x={760} y={440} width={60} height={260} rx={6} />
          </g>
          <circle cx={670} cy={300} r={60} {...accent} />
          <circle cx={670} cy={300} r={44} {...accent} strokeWidth={1} fill={`url(#${hatch})`} />
          <polyline points="390,570 490,530 590,490 690,450 790,410 850,380" {...accent} />
          <circle cx={850} cy={380} r={5} fill="var(--primary)" stroke="none" />
        </g>
      )}
    </svg>
  );
}
