import { useId } from 'react';

// Drawn service covers (blueprint "Estilo das capas do blog"): single 1 px line over a visible
// 12-column construction grid, one lime accent (var(--primary): #4E6A0B light, #8CB31D dark / on stages).
// Used by the navbar dropdown and available to the servicos section. Frame (bg, border, radius) is CSS.

export type ServiceCoverKind = 'web' | 'seo' | 'apps';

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

export default function ServiceCover({ kind, className = '', title }: { kind: ServiceCoverKind; className?: string; title?: string }) {
  const hatch = `hatch-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 1200 900" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} preserveAspectRatio="xMidYMid slice">
      {title && <title>{title}</title>}
      <defs>
        <pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--primary)" strokeWidth="1.5" />
        </pattern>
      </defs>
      <Grid />
      {kind === 'web' && (
        <g>
          <g {...main}>
            <rect x={300} y={210} width={600} height={460} rx={18} />
            <line x1={300} y1={260} x2={900} y2={260} />
            <circle cx={330} cy={235} r={7} />
            <circle cx={355} cy={235} r={7} />
            <circle cx={380} cy={235} r={7} />
            <rect x={340} y={300} width={300} height={22} rx={11} />
            <rect x={340} y={340} width={220} height={14} rx={7} />
            <rect x={340} y={540} width={160} height={90} rx={10} />
            <rect x={520} y={540} width={160} height={90} rx={10} />
            <rect x={700} y={540} width={160} height={90} rx={10} />
          </g>
          <rect x={340} y={380} width={520} height={130} rx={12} {...accent} fill={`url(#${hatch})`} />
        </g>
      )}
      {kind === 'seo' && (
        <g>
          <g {...main}>
            <circle cx={520} cy={400} r={150} />
            <circle cx={520} cy={400} r={118} strokeDasharray="2 10" />
            <line x1={626} y1={506} x2={760} y2={640} />
            <line x1={600} y1={480} x2={640} y2={520} />
          </g>
          <polyline points="400,500 460,500 460,450 520,450 520,400 580,400 650,330" {...accent} />
          <circle cx={650} cy={330} r={5} fill="var(--primary)" stroke="none" />
        </g>
      )}
      {kind === 'apps' && (
        <g>
          <g {...main}>
            <rect x={330} y={230} width={540} height={440} rx={18} />
            <line x1={460} y1={230} x2={460} y2={670} />
            <rect x={355} y={265} width={80} height={14} rx={7} />
            <rect x={355} y={300} width={60} height={14} rx={7} />
            <rect x={355} y={335} width={70} height={14} rx={7} />
            <rect x={500} y={265} width={330} height={150} rx={12} />
            <rect x={500} y={445} width={155} height={190} rx={12} />
            <rect x={675} y={445} width={155} height={190} rx={12} />
            <circle cx={577} cy={540} r={48} />
          </g>
          <polyline points="520,390 580,350 640,370 700,320 760,330 810,290" {...accent} />
        </g>
      )}
    </svg>
  );
}
