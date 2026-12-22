// Body of the "process" sections (home processo, svc-processo): step cards on a lime stroke that draws
// itself with the scroll. Clone of Skiper UI skiper19 (free, attribution: Skiper UI, @gurvinder-singh02):
// same stroke and title loop, scrubbed by scroll with motion; the tail is our own path through the steps.
// Each step = a live visual (ProcessoVisuals) on the stroke + its text on the other side.
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProcessoVisual, { type ProcessVisualCopy } from './ProcessoVisuals';

export interface ProcessStep {
  name: string;
  time: string;
  text: string;
}

interface Props {
  steps: ProcessStep[];
  ctaLabel: string;
  ctaHref: string;
  receiveTitle?: string;
  receive?: string[];
  note?: string;
  visuals: ProcessVisualCopy;
  /** Shorter scroll (svc-processo, ~2.5 viewports instead of ~3.5). */
  compact?: boolean;
}

// skiper19's loop, up to where it leaves the title (its own 1278 x 2319 viewBox).
const LOOP =
  'M876.605 394.131C788.982 335.917 696.198 358.139 691.836 416.303C685.453 501.424 853.722 498.43 941.95 409.714C1016.1 335.156 1008.64 186.907 906.167 142.846C807.014 100.212 712.699 198.494 789.049 245.127C889.053 306.207 986.062 116.979 840.548 43.3233C743.932 -5.58141 678.027 57.1682 672.279 112.188C666.53 167.208 712.538 172.943 736.353 163.088C760.167 153.234 764.14 120.924 746.651 93.3868C717.461 47.4252 638.894 77.8642 601.018 116.979C568.164 150.908 557 201.079 576.467 246.924C593.342 286.664 630.24 310.55 671.68 302.614C756.114 286.446 729.747 206.546 681.86 186.442C630.54 164.898 492 209.318 495.026 287.644C496.837 334.494 518.402 366.466 582.455 367.287C680.013 368.538 771.538 299.456 898.634 292.434C1007.02 286.446 1192.67 309.384 1242.36 382.258C1266.99 418.39 1273.65 443.108 1247.75 474.477C1217.32 511.33 1149.4 511.259 1096.84 466.093C1044.29 420.928 1029.14 380.576 1033.97 324.172C1038.31 273.428 1069.55 228.986 1117.2 216.384C1152.2 207.128 1188.29 213.629 1194.45 245.127C1201.49 281.062 1132.22 280.104 1100.44 272.673C1065.32 264.464 1044.22 234.837 1032.77 201.413C1019.29 162.061 1029.71 131.126 1056.44 100.965C1086.19 67.4032 1143.96 54.5526 1175.78 86.1513C1207.02 117.17 1186.81 143.379 1156.22 166.691C1112.57 199.959 1052.57 186.238 999.784 155.164C957.312 130.164 899.171 63.7054 931.284 26.3214C952.068 2.12513 996.288 3.87363 1007.22 43.58C1018.15 83.2749 1003.56 122.644 975.969 163.376C948.377 204.107 907.272 255.122 913.558 321.045C919.727 385.734 990.968 497.068 1063.84 503.35C1111.46 507.456 1166.79 511.984 1175.68 464.527C1191.52 379.956 1101.26 334.985 1030.29 377.017C971.109 412.064 956.297 483.647 953.797 561.655';
const LOOP_END = { x: 953.797, y: 561.655 };

type Pt = { x: number; y: number };
type Track = { d: string; head: string; top: number; headEnd: number };
const EMPTY: Track = { d: '', head: '', top: 0, headEnd: 0 };

function buildPath(section: HTMLElement, root: HTMLElement): Track {
  const box = section.getBoundingClientRect();
  const rel = (el: Element) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
  };
  const mobile = box.width < 768;
  const title = section.querySelector('h2');
  const cards = [...root.querySelectorAll('[data-step]')].map(rel);
  const cta = root.querySelector('[data-cta]');
  if (!title || !cards.length || !cta) return EMPTY;

  // The loop sits on the title's right half, as in skiper19 (title over it, z-10).
  const t = rel(title);
  const s = (t.h * (mobile ? 1.1 : 1.4)) / 560;
  const ox = t.x + t.w * (mobile ? 0.82 : 0.95) - 884 * s;
  const oy = t.y + t.h / 2 - 300 * s;
  let i = 0;
  const head = LOOP.replace(/-?\d*\.?\d+/g, (n) => (+n * s + (i++ % 2 ? oy : ox)).toFixed(1));

  const c = rel(cta);
  const lineX = mobile ? cards[0].x - 22 : 0;
  const points: Pt[] = [
    ...cards.map((r) => (mobile ? { x: lineX, y: r.y + 36 } : { x: r.x + r.w / 2, y: r.y + r.h / 2 })),
    mobile ? { x: lineX, y: c.y + c.h / 2 } : { x: c.x + c.w / 2, y: c.y + c.h / 2 },
  ];

  let p: Pt = { x: ox + LOOP_END.x * s, y: oy + LOOP_END.y * s };
  let d = head;
  points.forEach((q, k) => {
    const dy = q.y - p.y;
    // Mobile: a narrow S along the gutter; desktop: the cards' zigzag makes the S.
    const b = mobile ? (k % 2 ? -14 : 14) : 0;
    d += `C${(p.x + b).toFixed(1)} ${(p.y + dy * 0.55).toFixed(1)} ${(q.x - b).toFixed(1)} ${(q.y - dy * 0.55).toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
    p = q;
  });
  return { d, head, top: t.y, headEnd: oy + LOOP_END.y * s };
}

export default function ProcessoTrack({ steps, ctaLabel, ctaHref, receiveTitle, receive, note, visuals, compact }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const samples = useRef<{ len: number[]; y: number[]; total: number }>({ len: [], y: [], total: 0 });
  const [track, setTrack] = useState<Track>(EMPTY);
  const { d } = track;
  const headPath = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const { scrollY } = useScroll();
  // Round caps draw a dot at length 0: hide the stroke until it starts.
  const visible = useTransform(progress, (v) => (v > 0.002 ? 1 : 0));

  // Scrubbed like skiper19, but the tip follows a line at 62% of the viewport, so it reaches each card as it comes in.
  const update = useCallback(() => {
    const section = root.current?.closest('section');
    const { len, y, total } = samples.current;
    if (!section || !total) return;
    if (reduce) return progress.set(1);
    const target = window.innerHeight * 0.62 - section.getBoundingClientRect().top;
    let k = 0;
    while (k < y.length - 1 && y[k] < target) k++;
    progress.set(len[k] / total);
  }, [progress, reduce]);

  useMotionValueEvent(scrollY, 'change', update);

  useEffect(() => {
    const section = root.current?.closest('section');
    if (!section || !root.current) return;
    const rebuild = () => {
      setSize({ w: section.offsetWidth, h: section.offsetHeight });
      setTrack(buildPath(section, root.current!));
    };
    const ro = new ResizeObserver(rebuild);
    ro.observe(section);
    document.fonts?.ready.then(rebuild);
    return () => ro.disconnect();
  }, []);

  // Sample the path once per layout: length -> y the tip has reached. The loop (it goes up and down) is
  // spread evenly over the title's height, so it draws while the title scrolls by, as in skiper19.
  useEffect(() => {
    const el = path.current;
    if (!el || !d) return;
    const total = el.getTotalLength();
    const headLen = headPath.current?.getTotalLength() ?? 0;
    const len: number[] = [];
    const y: number[] = [];
    let maxY = track.headEnd;
    for (let k = 0; k <= 400; k++) {
      const l = (total * k) / 400;
      if (l <= headLen) y.push(track.top + (l / headLen) * (track.headEnd - track.top));
      else y.push((maxY = Math.max(maxY, el.getPointAtLength(l).y)));
      len.push(l);
    }
    samples.current = { len, y, total };
    update();
  }, [d, track, update]);

  return (
    <div ref={root}>
      <svg
        aria-hidden="true"
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w} ${size.h}`}
        fill="none"
        className="pointer-events-none absolute inset-0 z-0 overflow-visible"
      >
        {d && <path ref={headPath} d={track.head} visibility="hidden" />}
        {d && (
          <motion.path
            ref={path}
            d={d}
            className="stroke-lime stroke-[10] md:stroke-[18]"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: progress, opacity: visible }}
          />
        )}
      </svg>

      <ol className="bleed-container relative z-10 flex flex-col gap-20 md:gap-0">
        {steps.map((step, k) => {
          const right = k % 2 === 1;
          return (
            <li
              key={step.name}
              className={`grid grid-cols-[minmax(0,1fr)] items-center gap-8 max-md:pl-10 md:grid-cols-2 md:gap-16 ${compact ? 'md:min-h-[80svh]' : 'md:min-h-[95svh]'}`}
            >
              <div data-step className={`w-full min-w-0 md:max-w-[480px] ${right ? 'md:order-2 md:justify-self-end' : 'md:justify-self-start'}`}>
                <ProcessoVisual index={k} copy={visuals} />
              </div>
              <div className={`flex max-w-[30rem] flex-col max-md:order-first ${right ? 'md:justify-self-end' : 'md:justify-self-start'}`}>
                <span aria-hidden="true" className="type-display text-primary tabular-nums">{String(k + 1).padStart(2, '0')}</span>
                <h3 className="type-sub mt-4">{step.name}</h3>
                <p className="type-small mt-2 text-lime-deep dark:text-lime">{step.time}</p>
                <p className="type-lead mt-4">{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="bleed-container relative z-10 grid gap-10 pt-(--gap-intro-body) max-md:pl-[calc(var(--gutter)+2.5rem)] md:grid-cols-2 md:items-end">
        {receive?.length ? (
          <div>
            {receiveTitle && <h3 className="type-sub">{receiveTitle}</h3>}
            <ul className="mt-5 flex flex-col gap-3">
              {receive.map((item) => (
                <li key={item} className="type-body flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-lime-deep dark:text-lime" />
                  {item}
                </li>
              ))}
            </ul>
            {note && <p className="type-small mt-6 text-muted-foreground">{note}</p>}
          </div>
        ) : (
          <div />
        )}
        <div className="flex md:justify-end">
          <Button asChild size="lg">
            <a href={ctaHref} data-cta>
              {ctaLabel}
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
