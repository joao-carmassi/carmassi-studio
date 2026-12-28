// svc-entenda mock-UIs, one per topic (Attio "Your team, amplified" product mockups, house style of ProcessoVisuals:
// lime on graphite). Each plays when it enters the viewport and replays on the next entry (Attio: scale-in card,
// filling bars, rolling counter, mask reveal, pulsing rings as ambient loop). Reduced motion: final state, no loops.
// Drawn on a fixed 720 x 460 canvas that the section scales down below xl, like Attio halves its mockups on mobile.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import type { MapCopy, OwnerCopy, VisualCopy, VisualKind } from './copy';

const ease = [0.22, 1, 0.36, 1] as const;

function useStage() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const prefers = useReducedMotion();
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(!!prefers), [prefers]); // after hydration, so the first render matches the server
  return { ref, on: seen || reduce, reduce };
}

type S = { on: boolean; reduce: boolean };
const at = (s: S, delay: number, duration = 0.6) => (s.reduce ? { duration: 0 } : { delay, duration, ease });
const rise = (s: S, delay: number, y = 12) => ({
  initial: false as const,
  animate: s.on ? { opacity: 1, y: 0 } : { opacity: 0, y },
  transition: at(s, delay, 0.5),
});
const pop = (s: S, delay: number, from = 0.72) => ({
  initial: false as const,
  animate: s.on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: from },
  transition: at(s, delay, 0.55),
});
const grow = (s: S, delay: number, duration = 0.8) => ({
  initial: false as const,
  animate: { scaleX: s.on ? 1 : 0 },
  transition: at(s, delay, duration),
  style: { transformOrigin: 'left' },
});

function Count({ to, s, delay = 0, decimals = 0 }: { to: number; s: S; delay?: number; decimals?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (s.reduce) return setN(to);
    if (!s.on) return setN(0);
    const a = animate(0, to, { duration: 1.3, delay, ease, onUpdate: setN });
    return () => a.stop();
  }, [s.on, s.reduce, to, delay]);
  return <>{n.toFixed(decimals)}</>;
}

const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-[14px] border border-border bg-card shadow-[0_24px_60px_-30px_rgb(0_0_0/0.7)] dark:bg-[#252a24] ${className}`}>{children}</div>
);
const Bar = ({ w, className = 'bg-foreground/15', h = 'h-2' }: { w: string; className?: string; h?: string }) => (
  <span className={`block rounded-full ${h} ${className}`} style={{ width: w }} />
);
const Rings = ({ s, className = '' }: { s: S; className?: string }) =>
  s.reduce ? null : (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {[0, 1].map((k) => (
        <motion.span
          key={k}
          className="absolute -inset-1 rounded-[inherit] border-2 border-lime/60"
          animate={{ scale: [1, 1.25], opacity: [0.8, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: k * 1, ease: 'easeOut' }}
        />
      ))}
    </span>
  );
const Check = () => (
  <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-primary" aria-hidden="true">
    <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- web ---------- */
function Site({ c, s }: { c: VisualCopy['site']; s: S }) {
  return (
    <div className="relative size-full">
      <motion.div {...rise(s, 0)} className="absolute top-6 left-0 w-[560px]">
        <Card className="overflow-hidden">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            {[0, 1, 2].map((d) => <span key={d} className="size-2.5 rounded-full bg-foreground/15" />)}
            <span className="type-small ml-3 rounded-full bg-foreground/5 px-3 py-1 text-muted-foreground">{c.url}</span>
          </div>
          <div className="flex flex-col gap-4 p-5">
            <div className="flex h-36 flex-col justify-end gap-2 rounded-[10px] bg-moss p-5">
              <motion.span {...grow(s, 0.3)} className="block h-4 w-3/5 rounded-full bg-lime" />
              <motion.span {...grow(s, 0.45)} className="block h-2 w-2/5 rounded-full bg-paper/50" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((k) => <motion.span key={k} {...pop(s, 0.5 + k * 0.12, 0.9)} className="block h-20 rounded-[8px] bg-foreground/8" />)}
            </div>
            <span className="relative self-start rounded-full">
              <span className="type-small relative z-10 block rounded-full bg-lime px-4 py-2 text-graphite">{c.cta}</span>
              {s.on && <Rings s={s} className="rounded-full" />}
            </span>
          </div>
        </Card>
      </motion.div>
      <motion.div {...pop(s, 1.1)} style={{ transformOrigin: 'left' }} className="absolute right-0 bottom-10 w-[250px]">
        <Card className="p-4">
          <p className="type-small text-muted-foreground">{c.notice}</p>
          <p className="type-small mt-2 rounded-[12px] rounded-bl-[4px] bg-foreground/8 px-3 py-2">{c.message}</p>
        </Card>
      </motion.div>
    </div>
  );
}

function Pages({ c, s }: { c: VisualCopy['pages']; s: S }) {
  const xs = [120, 360, 600];
  const node = 'type-small absolute rounded-[10px] px-4 py-2.5 whitespace-nowrap';
  return (
    <div className="relative size-full">
      <svg viewBox="0 0 720 460" className="absolute inset-0 size-full" aria-hidden="true">
        {xs.map((x, k) => (
          <motion.path key={x} d={`M360 96 V150 H${x} V210`} fill="none" stroke="var(--border)" strokeWidth="2" initial={false} animate={{ pathLength: s.on ? 1 : 0 }} transition={at(s, 0.3 + k * 0.1, 0.6)} />
        ))}
        {xs.map((x, k) => (
          <motion.path key={x} d={`M${x} 262 V320`} fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray="4 5" initial={false} animate={{ opacity: s.on ? 1 : 0 }} transition={at(s, 1 + k * 0.1, 0.4)} />
        ))}
      </svg>
      <motion.span {...pop(s, 0)} className={`${node} top-12 left-1/2 bg-lime text-graphite`} style={{ x: '-50%' }}>{c.home}</motion.span>
      {c.main.map((p, k) => (
        <motion.span key={p} {...pop(s, 0.6 + k * 0.12)} className={`${node} top-[210px] border border-border bg-card`} style={{ left: xs[k], x: '-50%' }}>{p}</motion.span>
      ))}
      {c.extra.map((p, k) => (
        <motion.span key={p} {...pop(s, 1.2 + k * 0.12)} className={`${node} top-[320px] border border-dashed border-foreground/25 text-muted-foreground`} style={{ left: xs[k], x: '-50%' }}>{p}</motion.span>
      ))}
      <motion.p {...rise(s, 1.6)} className="type-small absolute right-0 bottom-0 text-muted-foreground">{c.caption}</motion.p>
    </div>
  );
}

function Niches({ c, s }: { c: VisualCopy['niches']; s: S }) {
  const col = 'flex h-[380px] flex-col gap-3 p-4';
  return (
    <div className="grid size-full grid-cols-3 items-center gap-5">
      <motion.div {...pop(s, 0, 0.85)}>
        <Card className={col}>
          <p className="type-small">{c.inn}</p>
          <div className="h-28 rounded-[8px] bg-moss" />
          <p className="type-small rounded-[8px] border border-border px-3 py-2 text-muted-foreground">{c.dates}</p>
          <p className="type-small rounded-[8px] border border-border px-3 py-2 text-muted-foreground">{c.guests}</p>
          <span className="type-small mt-auto rounded-full bg-lime px-3 py-2 text-center text-graphite">{c.send}</span>
        </Card>
      </motion.div>
      <motion.div {...pop(s, 0.2, 0.85)}>
        <Card className={col}>
          <p className="type-small">{c.food}</p>
          <p className="type-small flex items-center gap-1.5 text-primary"><span className="size-1.5 rounded-full bg-primary" />{c.open}</p>
          {[0.8, 0.6, 0.7, 0.5, 0.75].map((w, k) => (
            <div key={k} className="flex items-center justify-between gap-3 border-b border-border pb-2.5">
              <motion.span {...grow(s, 0.5 + k * 0.1, 0.5)} className="block h-2 rounded-full bg-foreground/20" style={{ width: `${w * 70}%`, transformOrigin: 'left' }} />
              <span className="block h-2 w-8 rounded-full bg-lime/70" />
            </div>
          ))}
        </Card>
      </motion.div>
      <motion.div {...pop(s, 0.4, 0.85)}>
        <Card className={col}>
          <p className="type-small">{c.clinic}</p>
          <div className="flex items-center gap-3">
            <span className="size-12 rounded-full bg-foreground/10" />
            <div className="flex flex-1 flex-col gap-1.5"><Bar w="80%" /><Bar w="55%" h="h-1.5" className="bg-foreground/10" /></div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['09:00', '10:30', '14:00', '15:30', '16:00', '17:30'].map((t, k) => (
              <motion.span key={t} {...pop(s, 0.7 + k * 0.08, 0.6)} className={`type-small rounded-[8px] py-2 text-center ${k === 2 ? 'bg-lime text-graphite' : 'border border-border text-muted-foreground'}`}>{t}</motion.span>
            ))}
          </div>
          <span className="type-small mt-auto rounded-full bg-foreground px-3 py-2 text-center text-background">{c.book}</span>
        </Card>
      </motion.div>
    </div>
  );
}

function Speed({ c, s }: { c: VisualCopy['speed']; s: S }) {
  const values = [['1,2 s', 0.92], ['0', 1], ['40 ms', 0.96]] as const;
  return (
    <div className="flex size-full items-center justify-center">
      <Card className="grid w-[600px] grid-cols-[auto_1fr] items-center gap-10 p-8">
        <div className="relative grid size-44 place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="none" stroke="var(--border)" strokeWidth="6" />
            <motion.circle cx="50" cy="50" r="44" fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" initial={false} animate={{ pathLength: s.on ? 0.98 : 0 }} transition={at(s, 0.2, 1.3)} />
          </svg>
          <span className="type-section text-pop tabular-nums"><Count to={98} s={s} delay={0.2} /></span>
        </div>
        <div>
          <p className="type-sub">{c.title}</p>
          <p className="type-small mt-1 text-muted-foreground">{c.device}</p>
          <ul className="mt-6 flex flex-col gap-4">
            {c.metrics.map((m, k) => (
              <li key={m} className="flex flex-col gap-2">
                <span className="type-small flex justify-between"><span>{m}</span><span className="text-muted-foreground tabular-nums">{values[k][0]}</span></span>
                <span className="relative block h-2 overflow-hidden rounded-full bg-foreground/10">
                  <motion.span {...grow(s, 0.5 + k * 0.2, 0.9)} className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${values[k][1] * 100}%`, transformOrigin: 'left' }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}

function Content({ c, s }: { c: VisualCopy['content']; s: S }) {
  return (
    <div className="flex size-full items-center justify-center gap-6">
      <Card className="h-[380px] w-[280px] overflow-hidden">
        <div className="h-40 bg-moss" />
        <div className="flex flex-col gap-2.5 p-5">
          {['90%', '75%', '85%', '60%', '80%'].map((w, k) => (
            <motion.span key={k} {...grow(s, 0.2 + k * 0.12, 0.5)} className="block h-2 rounded-full bg-foreground/15" style={{ width: w, transformOrigin: 'left' }} />
          ))}
        </div>
      </Card>
      <Card className="w-[340px] p-6">
        <p className="type-sub">{c.title}</p>
        <ul className="mt-5 flex flex-col gap-3">
          {c.questions.map((q, k) => (
            <motion.li key={q} {...rise(s, 0.5 + k * 0.25, 8)} className="type-small flex items-center justify-between gap-3 rounded-[10px] border border-border px-3 py-2.5">
              {q}
              <Check />
            </motion.li>
          ))}
        </ul>
        <p className="type-small mt-5 text-muted-foreground"><span className="text-foreground tabular-nums"><Count to={c.questions.length} s={s} delay={0.5} /></span>/{c.questions.length} {c.answered}</p>
      </Card>
    </div>
  );
}

/* ---------- apps ---------- */
function Split({ c, s }: { c: VisualCopy['split']; s: S }) {
  return (
    <div className="relative grid size-full grid-cols-[1fr_120px_1fr] items-center">
      <motion.div {...rise(s, 0)}>
        <Card className="p-5">
          <p className="type-small text-muted-foreground">{c.back}</p>
          <div className="mt-4 flex flex-col gap-2.5 font-mono">
            {[[0, 0.3], [1, 0.75], [1, 0.6], [2, 0.5], [1, 0.7], [0, 0.25]].map(([i, w], k) => (
              <motion.span key={k} {...grow(s, 0.2 + k * 0.1, 0.4)} className={`block h-2 rounded-full ${k % 3 === 1 ? 'bg-lime' : 'bg-foreground/20'}`} style={{ marginLeft: i * 14, width: `${w * 100}%`, transformOrigin: 'left' }} />
            ))}
          </div>
        </Card>
      </motion.div>
      <div className="relative h-full">
        <span className="absolute top-1/2 right-2 left-2 h-px border-t-2 border-dashed border-foreground/20" />
        {s.on && !s.reduce && (
          <motion.span className="absolute top-1/2 left-2 -mt-1.5 size-3 rounded-full bg-lime" animate={{ x: [0, 92, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1 }} />
        )}
        <motion.span {...rise(s, 0.8, 6)} className="type-small absolute top-[calc(50%-44px)] left-1/2 -translate-x-1/2 rounded-full border border-border bg-card px-2 py-1 whitespace-nowrap">{c.request}</motion.span>
        <motion.span {...rise(s, 1.2, -6)} className="type-small absolute top-[calc(50%+16px)] left-1/2 -translate-x-1/2 text-primary">{c.status}</motion.span>
      </div>
      <motion.div {...rise(s, 0.3)}>
        <Card className="p-5">
          <p className="type-small text-muted-foreground">{c.front}</p>
          <div className="mt-4 flex flex-col gap-2">
            {[0, 1, 2].map((k) => (
              <motion.div key={k} {...pop(s, 1 + k * 0.15, 0.9)} className="flex items-center gap-3 rounded-[8px] border border-border p-2.5">
                <span className="size-6 rounded-full bg-foreground/10" />
                <span className="flex flex-1 flex-col gap-1.5"><Bar w="70%" /><Bar w="40%" h="h-1.5" className="bg-foreground/10" /></span>
                <span className="block h-4 w-10 rounded-full bg-lime/70" />
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

function Stack({ c, s }: { c: VisualCopy['stack']; s: S }) {
  const chips = ['React', 'TypeScript', 'Next.js', 'Astro', 'Vite', 'Tailwind CSS', 'Radix UI', 'shadcn/ui'];
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8">
      <div className="flex max-w-[600px] flex-wrap justify-center gap-3">
        {chips.map((t, k) => (
          <motion.span key={t} {...pop(s, k * 0.08)} className={`type-sub rounded-full px-5 py-2.5 ${k < 2 ? 'bg-lime text-graphite' : 'border border-border bg-card'}`}>{t}</motion.span>
        ))}
      </div>
      <div className="flex gap-4">
        {[c.a11y, c.perf].map((b, k) => (
          <motion.span key={b} {...rise(s, 0.9 + k * 0.2)} className="type-small flex items-center gap-2 rounded-[10px] border border-border bg-card px-4 py-3"><Check />{b}</motion.span>
        ))}
      </div>
    </div>
  );
}

function States({ c, s }: { c: VisualCopy['states']; s: S }) {
  const cell = 'flex h-[180px] flex-col gap-3 p-5';
  return (
    <div className="grid size-full grid-cols-2 content-center gap-4">
      <motion.div {...pop(s, 0, 0.9)}>
        <Card className={cell}>
          <p className="type-small text-muted-foreground">{c.loading}</p>
          {['85%', '65%', '75%'].map((w, k) => (
            <span key={k} className="block h-3 rounded-full bg-foreground/10 motion-safe:animate-pulse" style={{ width: w, animationDelay: `${k * 150}ms` }} />
          ))}
        </Card>
      </motion.div>
      <motion.div {...pop(s, 0.15, 0.9)}>
        <Card className={`${cell} items-center justify-center`}>
          <p className="type-small self-start text-muted-foreground">{c.empty}</p>
          <span className="size-10 rounded-[10px] border-2 border-dashed border-foreground/25" />
          <p className="type-small text-muted-foreground">{c.emptyText}</p>
        </Card>
      </motion.div>
      <motion.div {...pop(s, 0.3, 0.9)}>
        <Card className={cell}>
          <p className="type-small text-muted-foreground">{c.error}</p>
          <Bar w="70%" h="h-3" className="bg-foreground/15" />
          <span className="type-small mt-auto self-start rounded-full bg-lime px-4 py-2 text-graphite">{c.retry}</span>
        </Card>
      </motion.div>
      <motion.div {...pop(s, 0.45, 0.9)}>
        <Card className={`${cell} items-center justify-center`}>
          <p className="type-small self-start text-muted-foreground">{c.denied}</p>
          <svg viewBox="0 0 24 24" className="size-10 text-foreground/40" aria-hidden="true">
            <rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </Card>
      </motion.div>
    </div>
  );
}

const series = [12, 18, 15, 24, 22, 31, 28, 37, 35, 44, 49, 56];
function Dashboard({ c, s }: { c: VisualCopy['dashboard']; s: S }) {
  const w = 300;
  const h = 150;
  const line = series.map((v, k) => `${k ? 'L' : 'M'}${((k / (series.length - 1)) * w).toFixed(1)} ${(h - (v / 60) * h).toFixed(1)}`).join('');
  return (
    <div className="flex size-full items-center">
      <Card className="w-full overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <p className="type-small">{c.title}</p>
          <span className="type-small rounded-full bg-foreground/5 px-3 py-1 font-mono text-muted-foreground">{c.filter}</span>
        </div>
        <div className="grid grid-cols-[1fr_300px]">
          <ul className="border-r border-border">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
              <motion.li key={k} {...rise(s, 0.2 + k * 0.06, 6)} className="grid grid-cols-[1.4fr_1fr_0.6fr] items-center gap-4 border-b border-border px-5 py-3 last:border-b-0">
                <Bar w={`${60 + ((k * 17) % 35)}%`} />
                <Bar w={`${40 + ((k * 23) % 45)}%`} className="bg-foreground/10" />
                <span className={`block h-4 w-12 rounded-full ${k % 3 ? 'bg-lime/70' : 'bg-foreground/15'}`} />
              </motion.li>
            ))}
          </ul>
          <div className="flex flex-col justify-between p-5">
            <svg viewBox={`0 0 ${w} ${h + 4}`} className="w-full overflow-visible" aria-hidden="true">
              {[0.33, 0.66].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="var(--border)" strokeDasharray="3 4" />)}
              <motion.path d={line} fill="none" stroke="var(--pop)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: s.on ? 1 : 0 }} transition={at(s, 0.4, 1.4)} />
            </svg>
            <p className="type-small text-muted-foreground">{c.rows}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Library({ c, s }: { c: VisualCopy['library']; s: S }) {
  const swatches = ['bg-lime', 'bg-lime-deep', 'bg-moss', 'bg-mist', 'bg-paper', 'bg-graphite'];
  return (
    <div className="grid size-full grid-cols-[220px_1fr] items-center gap-6">
      <Card className="p-5">
        <p className="type-small text-muted-foreground">{c.tokens}</p>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {swatches.map((sw, k) => <motion.span key={sw} {...pop(s, k * 0.08, 0.5)} className={`block aspect-square rounded-[10px] border border-border ${sw}`} />)}
        </div>
        <div className="mt-5 flex flex-col gap-2"><Bar w="90%" h="h-3" className="bg-foreground/25" /><Bar w="70%" /><Bar w="50%" h="h-1.5" className="bg-foreground/10" /></div>
      </Card>
      <Card className="p-6">
        <p className="type-small text-muted-foreground">{c.button}</p>
        <div className="mt-5 grid grid-cols-2 gap-4">
          {c.variants.map((v, k) => (
            <motion.div key={v} {...rise(s, 0.5 + k * 0.15)} className="flex flex-col gap-2">
              <span className={`type-small flex h-11 items-center justify-center gap-2 rounded-full ${['bg-lime text-graphite', 'bg-lime/70 text-graphite', 'bg-foreground/10 text-muted-foreground', 'border border-destructive text-destructive'][k]}`}>
                {k === 1 && <span className="size-3.5 rounded-full border-2 border-graphite/30 border-t-graphite motion-safe:animate-spin" />}
                {c.button}
              </span>
              <span className="type-small text-center text-muted-foreground">{v}</span>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------- seo ---------- */
function Serp({ c, s }: { c: VisualCopy['serp']; s: S }) {
  return (
    <div className="flex size-full flex-col justify-center gap-4">
      <motion.div {...rise(s, 0)} className="flex items-center gap-3 rounded-full border border-border bg-card px-5 py-3.5">
        <svg viewBox="0 0 24 24" className="size-5 text-muted-foreground" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <motion.span
          className="type-sub overflow-hidden whitespace-nowrap"
          initial={false}
          animate={{ clipPath: s.on ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
          transition={s.reduce ? { duration: 0 } : { delay: 0.3, duration: 1.1, ease: 'linear' }}
        >
          {c.query}
        </motion.span>
      </motion.div>
      <motion.div {...pop(s, 1.4, 0.9)} style={{ transformOrigin: 'top left' }}>
        <Card className="flex items-start gap-5 border-primary/60 p-5">
          <span className="type-sub text-pop tabular-nums">1º</span>
          <div className="flex-1">
            <p className="type-small text-muted-foreground">{c.url}</p>
            <p className="type-sub mt-1 text-primary">{c.title}</p>
            <div className="mt-3 flex flex-col gap-1.5"><Bar w="92%" h="h-1.5" /><Bar w="70%" h="h-1.5" /></div>
            <span className="type-small mt-4 inline-block rounded-full bg-foreground/5 px-3 py-1 text-muted-foreground">{c.tag}</span>
          </div>
        </Card>
      </motion.div>
      {[0, 1].map((k) => (
        <motion.div key={k} {...rise(s, 1.7 + k * 0.15)} className="flex flex-col gap-2 px-5 py-2 pl-[62px] opacity-60">
          <Bar w="25%" h="h-1.5" className="bg-foreground/15" />
          <Bar w="55%" h="h-3" className="bg-foreground/20" />
          <Bar w="80%" h="h-1.5" className="bg-foreground/10" />
        </motion.div>
      ))}
    </div>
  );
}

function Pillars({ c, s }: { c: VisualCopy['pillars']; s: S }) {
  const col = 'flex h-[340px] flex-col gap-4 p-5';
  return (
    <div className="grid size-full grid-cols-3 items-center gap-5">
      <motion.div {...pop(s, 0, 0.85)}>
        <Card className={col}>
          <p className="type-sub">{c.tech}</p>
          <ul className="flex flex-col gap-3">
            {c.checks.map((t, k) => (
              <motion.li key={t} {...rise(s, 0.4 + k * 0.2, 6)} className="type-small flex items-center gap-2"><Check />{t}</motion.li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-1.5 rounded-[8px] bg-foreground/5 p-3 font-mono">
            <Bar w="60%" h="h-1.5" className="bg-lime/70" /><Bar w="85%" h="h-1.5" /><Bar w="45%" h="h-1.5" />
          </div>
        </Card>
      </motion.div>
      <motion.div {...pop(s, 0.2, 0.85)}>
        <Card className={col}>
          <p className="type-sub">{c.content}</p>
          {[0.9, 0.62, 0.45, 0.3].map((v, k) => (
            <div key={k} className="flex flex-col gap-2">
              <Bar w={`${50 + k * 10}%`} h="h-1.5" className="bg-foreground/20" />
              <span className="relative block h-2.5 overflow-hidden rounded-full bg-foreground/10">
                <motion.span {...grow(s, 0.5 + k * 0.15)} className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${v * 100}%`, transformOrigin: 'left' }} />
              </span>
            </div>
          ))}
        </Card>
      </motion.div>
      <motion.div {...pop(s, 0.4, 0.85)}>
        <Card className={`${col} overflow-hidden`}>
          <p className="type-sub">{c.local}</p>
          <div className="relative -mx-5 flex-1 bg-[repeating-linear-gradient(0deg,transparent_0_27px,var(--border)_27px_28px),repeating-linear-gradient(90deg,transparent_0_27px,var(--border)_27px_28px)]">
            <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full">
              {s.on && <Rings s={s} className="rounded-full" />}
              <svg viewBox="0 0 24 24" className="relative size-9 text-lime" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="currentColor" /><circle cx="12" cy="10" r="2.6" fill="var(--color-graphite)" /></svg>
            </span>
          </div>
          <p className="type-small flex items-center gap-1.5"><span className="text-lime">★★★★★</span><span className="tabular-nums"><Count to={4.9} decimals={1} s={s} delay={0.6} /></span></p>
        </Card>
      </motion.div>
    </div>
  );
}

const clicks = [5, 6, 6, 9, 11, 10, 15, 19, 22, 27, 31, 38];
function Plan({ c, s }: { c: VisualCopy['plan']; s: S }) {
  const w = 640;
  const h = 170;
  const line = clicks.map((v, k) => `${k ? 'L' : 'M'}${((k / (clicks.length - 1)) * w).toFixed(1)} ${(h - (v / 40) * h).toFixed(1)}`).join('');
  return (
    <div className="flex size-full flex-col justify-center gap-6">
      <ol className="grid grid-cols-4 gap-3">
        {c.steps.map((t, k) => (
          <li key={t} className="flex flex-col gap-3">
            <span className="relative block h-2 overflow-hidden rounded-full bg-foreground/10">
              <motion.span {...grow(s, 0.2 + k * 0.35, 0.4)} className="absolute inset-0 rounded-full bg-primary" />
            </span>
            <motion.span {...rise(s, 0.3 + k * 0.35, 6)} className="type-small"><span className="text-muted-foreground tabular-nums">0{k + 1}</span> {t}</motion.span>
          </li>
        ))}
      </ol>
      <Card className="p-6">
        <p className="type-small text-muted-foreground">{c.clicks}</p>
        <motion.svg
          viewBox={`0 0 ${w} ${h + 6}`}
          className="mt-4 w-full overflow-visible"
          aria-hidden="true"
          initial={false}
          animate={{ clipPath: s.on ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
          transition={at(s, 1.4, 1.2)}
        >
          {[0.33, 0.66].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="var(--border)" strokeDasharray="3 4" />)}
          <path d={`${line}L${w} ${h}L0 ${h}Z`} fill="var(--color-lime)" opacity="0.12" />
          <path d={line} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </Card>
    </div>
  );
}

/* ---------- shared: web domain + apps repo ---------- */
function Owner({ c, s }: { c: OwnerCopy; s: S }) {
  return (
    <div className="flex size-full items-center justify-center">
      <motion.div {...pop(s, 0, 0.9)} className="w-[560px]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
            <p className="type-sub">{c.title}</p>
            <span className="relative rounded-full">
              <span className="type-small relative z-10 block rounded-full bg-lime px-3 py-1.5 text-graphite">{c.badge}</span>
              {s.on && <Rings s={s} className="rounded-full" />}
            </span>
          </div>
          <ul>
            {c.rows.map(([label, value], k) => (
              <motion.li key={label} {...rise(s, 0.4 + k * 0.2, 8)} className="type-small flex items-center gap-4 border-b border-border px-6 py-4 last:border-b-0">
                <span className="w-32 shrink-0">{label}</span>
                <span className="flex-1 truncate text-muted-foreground">{value}</span>
                <Check />
              </motion.li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </div>
  );
}

/* ---------- shared: apps interactive map + SEO local ---------- */
const pins = [[18, 30], [36, 68], [52, 22], [78, 58], [64, 80]] as const;
function MapView({ c, s }: { c: MapCopy; s: S }) {
  return (
    <div className="relative size-full">
      <Card className="absolute inset-y-0 left-0 w-[470px] overflow-hidden">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_39px,var(--border)_39px_40px),repeating-linear-gradient(90deg,transparent_0_39px,var(--border)_39px_40px)]" />
        <svg viewBox="0 0 470 460" className="absolute inset-0 size-full" aria-hidden="true">
          <motion.path d="M-10 300 C120 260 160 120 300 140 S420 260 480 220" fill="none" stroke="var(--color-lime)" strokeOpacity="0.35" strokeWidth="10" strokeLinecap="round" initial={false} animate={{ pathLength: s.on ? 1 : 0 }} transition={at(s, 0.2, 1.2)} />
        </svg>
        <motion.div {...rise(s, 0)} className="type-small absolute top-5 left-5 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-muted-foreground">
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          {c.search}
        </motion.div>
        {pins.map(([x, y], k) => (
          <motion.span key={k} {...pop(s, 0.5 + k * 0.12, 0.4)} className="absolute grid size-10 -translate-x-1/2 -translate-y-full place-items-center" style={{ left: `${x}%`, top: `${y}%`, transformOrigin: 'bottom' }}>
            {k === 3 && s.on && <Rings s={s} className="rounded-full" />}
            <svg viewBox="0 0 24 24" className={`relative ${k === 3 ? 'size-10 text-lime' : 'size-7 text-foreground/35'}`} aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="currentColor" /><circle cx="12" cy="10" r="2.6" fill="var(--color-graphite)" /></svg>
          </motion.span>
        ))}
      </Card>
      <motion.div {...pop(s, 1.2, 0.85)} style={{ transformOrigin: 'left' }} className="absolute top-1/2 right-0 w-[290px] -translate-y-1/2">
        <Card className="overflow-hidden">
          <div className="h-28 bg-moss" />
          <div className="flex flex-col gap-3 p-5">
            <p className="type-sub">{c.name}</p>
            <p className="type-small text-muted-foreground">{c.meta}</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {c.actions.map((a, k) => (
                <span key={a} className={`type-small rounded-full px-3 py-1.5 ${k === 0 ? 'bg-lime text-graphite' : 'border border-border'}`}>{a}</span>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

/** The mock-UI for one topic. `copy` holds the labels of every kind; only `kind`'s are read. */
export default function EntendaVisual({ kind, copy }: { kind: VisualKind; copy: Partial<VisualCopy> }) {
  const { ref, on, reduce } = useStage();
  const s = { on, reduce };
  const c = copy as VisualCopy;
  const views: Record<VisualKind, () => ReactNode> = {
    site: () => <Site c={c.site} s={s} />,
    pages: () => <Pages c={c.pages} s={s} />,
    niches: () => <Niches c={c.niches} s={s} />,
    speed: () => <Speed c={c.speed} s={s} />,
    content: () => <Content c={c.content} s={s} />,
    split: () => <Split c={c.split} s={s} />,
    stack: () => <Stack c={c.stack} s={s} />,
    states: () => <States c={c.states} s={s} />,
    dashboard: () => <Dashboard c={c.dashboard} s={s} />,
    library: () => <Library c={c.library} s={s} />,
    serp: () => <Serp c={c.serp} s={s} />,
    pillars: () => <Pillars c={c.pillars} s={s} />,
    plan: () => <Plan c={c.plan} s={s} />,
    owner: () => <Owner c={c.owner} s={s} />,
    repo: () => <Owner c={c.repo} s={s} />,
    map: () => <MapView c={c.map} s={s} />,
    local: () => <MapView c={c.local} s={s} />,
  };
  return (
    <div ref={ref} className="size-full">
      {views[kind]()}
    </div>
  );
}
