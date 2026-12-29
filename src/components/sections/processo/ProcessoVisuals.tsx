// One live visual per process step ("add" motion: the current section had none). Each plays when it scrolls
// into view and replays on the next entry; with reduced motion it shows its final state.
// 0 conversation: phone with a chat whose messages arrive one by one.
// 1 plan and quote: proposal sheet with a budget donut + phase timeline that grow.
// 2 build: browser preview, code lines typing on the left, the page assembling on the right.
// 3 launch: Search Console-style clicks line climbing + Lighthouse rings counting to their score.
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';

export interface ProcessVisualCopy {
  chat: { contact: string; status: string; messages: { from: 'client' | 'studio'; text: string }[] };
  plan: { title: string; budget: string; parts: string[]; timeline: string; phases: string[]; closed: string };
  build: { url: string; preview: string };
  launch: { clicks: string; growth: string; months: string[]; scores: string[] };
}

const ease = [0.22, 1, 0.36, 1] as const;

function useStage(): [RefObject<HTMLDivElement | null>, boolean, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.45 });
  // Read after hydration, so the first client render matches the server HTML.
  const prefers = useReducedMotion();
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(!!prefers), [prefers]);
  return [ref, seen || reduce, reduce];
}

const at = (reduce: boolean, delay: number, duration = 0.6) => (reduce ? { duration: 0 } : { delay, duration, ease });

function Frame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`relative w-full overflow-hidden rounded-panel border border-border bg-card text-card-foreground shadow-[0_30px_80px_-40px_rgb(10_12_9/0.45)] ${className}`}>{children}</div>;
}

/* ---------- 0. Phone chat ---------- */
function Chat({ c }: { c: ProcessVisualCopy['chat'] }) {
  const [ref, on, reduce] = useStage();
  const step = 0.9;
  const typingAt = 0.4 + c.messages.length * step;
  return (
    <div ref={ref} className="flex justify-center">
      <div className="relative aspect-[9/18.5] w-[min(280px,72vw)] rounded-[44px] border border-border bg-graphite p-2.5 shadow-[0_40px_90px_-40px_rgb(10_12_9/0.6)]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[36px] bg-[#0f130e] text-paper">
          <div aria-hidden="true" className="absolute top-2 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
          <div className="flex items-center gap-3 border-b border-white/10 px-4 pt-10 pb-3">
            {/* Uneven top/bottom padding lifts the mark ~0.6px: optical centring, its mass sits low (same offset as the favicon). */}
            <img src="/logo/mark-small-lime.svg" alt="" width="32" height="32" className="size-8 rounded-full bg-white/10 px-1.5 pt-[5.4px] pb-[6.6px]" loading="lazy" />
            <div className="leading-tight">
              <p className="type-small">{c.contact}</p>
              <p className="dark type-small flex items-center gap-1.5 text-pop"><span className="size-1.5 rounded-full bg-pop" />{c.status}</p>
            </div>
          </div>
          <ol className="flex flex-1 flex-col justify-end gap-2 px-3 pb-4">
            {c.messages.map((m, k) => (
              <motion.li
                key={k}
                initial={false}
                animate={on ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
                transition={at(reduce, 0.4 + k * step, 0.45)}
                style={{ transformOrigin: m.from === 'client' ? 'bottom right' : 'bottom left' }}
                className={`type-small max-w-[80%] rounded-[14px] px-3 py-2 ${m.from === 'client' ? 'self-end rounded-br-[4px] bg-lime text-graphite' : 'self-start rounded-bl-[4px] bg-white/10'}`}
              >
                {m.text}
              </motion.li>
            ))}
            <motion.li
              aria-hidden="true"
              initial={false}
              animate={on && !reduce ? { opacity: 1 } : { opacity: 0 }}
              transition={at(reduce, typingAt, 0.3)}
              className="flex gap-1 self-start rounded-[14px] rounded-bl-[4px] bg-white/10 px-3 py-2.5"
            >
              {[0, 1, 2].map((d) => (
                <span key={d} className="size-1.5 animate-bounce rounded-full bg-paper/70" style={{ animationDelay: `${d * 120}ms` }} />
              ))}
            </motion.li>
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ---------- 1. Plan and budget ---------- */
const shares = [0.3, 0.42, 0.18, 0.1];
const tones = ['var(--color-lime)', 'var(--pop)', 'var(--color-mist-2)', 'var(--color-moss)'];
const phases = [
  [0, 0.18],
  [0.12, 0.42],
  [0.35, 0.9],
  [0.85, 1],
];

function Plan({ c }: { c: ProcessVisualCopy['plan'] }) {
  const [ref, on, reduce] = useStage();
  const r = 42;
  const len = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div ref={ref}>
      <Frame className="p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="type-sub">{c.title}</p>
          <motion.span
            initial={false}
            animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={at(reduce, 2.2, 0.4)}
            className="type-small shrink-0 rounded-full bg-primary px-3 py-1 whitespace-nowrap text-primary-foreground"
          >
            {c.closed}
          </motion.span>
        </div>
        <div className="mt-6 grid items-center gap-6 sm:grid-cols-[auto_1fr]">
          <svg viewBox="0 0 100 100" className="size-32 -rotate-90 md:size-36" aria-hidden="true">
            <circle cx="50" cy="50" r={r} fill="none" stroke="var(--border)" strokeWidth="12" />
            {shares.map((s, k) => {
              const offset = acc;
              acc += s;
              return (
                <motion.circle
                  key={k}
                  cx="50"
                  cy="50"
                  r={r}
                  fill="none"
                  stroke={tones[k]}
                  strokeWidth="12"
                  strokeDasharray={`${len * s - 1.5} ${len}`}
                  initial={false}
                  animate={{ strokeDashoffset: on ? -len * offset : -len * offset + len * s, opacity: on ? 1 : 0 }}
                  transition={at(reduce, 0.3 + k * 0.25, 0.7)}
                />
              );
            })}
          </svg>
          <div>
            <p className="type-small text-muted-foreground">{c.budget}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {c.parts.map((p, k) => (
                <motion.li key={p} initial={false} animate={{ opacity: on ? 1 : 0, x: on ? 0 : -8 }} transition={at(reduce, 0.3 + k * 0.25, 0.4)} className="type-small flex items-center gap-2">
                  <span className="size-2.5 rounded-full" style={{ background: tones[k] }} />
                  <span className="flex-1">{p}</span>
                  <span className="text-muted-foreground tabular-nums">{Math.round(shares[k] * 100)}%</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
        <p className="type-small mt-7 text-muted-foreground">{c.timeline}</p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {c.phases.map((p, k) => (
            <li key={p} className="grid grid-cols-[7rem_1fr] items-center gap-3">
              <span className="type-small truncate">{p}</span>
              <span className="relative h-2.5 rounded-full bg-muted/60">
                <motion.span
                  className="absolute inset-y-0 rounded-full bg-primary"
                  style={{ left: `${phases[k][0] * 100}%`, width: `${(phases[k][1] - phases[k][0]) * 100}%`, transformOrigin: 'left' }}
                  initial={false}
                  animate={{ scaleX: on ? 1 : 0 }}
                  transition={at(reduce, 1.1 + k * 0.2, 0.6)}
                />
              </span>
            </li>
          ))}
        </ul>
      </Frame>
    </div>
  );
}

/* ---------- 2. Build ---------- */
const code = [
  [0, 0.55, 'bg-lime'],
  [1, 0.7, 'bg-foreground/40'],
  [2, 0.45, 'dark bg-pop'],
  [2, 0.62, 'bg-foreground/40'],
  [1, 0.3, 'bg-lime'],
  [1, 0.66, 'bg-foreground/40'],
  [2, 0.5, 'dark bg-pop'],
  [0, 0.35, 'bg-lime'],
] as const;

function Build({ c }: { c: ProcessVisualCopy['build'] }) {
  const [ref, on, reduce] = useStage();
  const block = (k: number) => ({ initial: false as const, animate: { opacity: on ? 1 : 0, y: on ? 0 : 10 }, transition: at(reduce, 1 + k * 0.3, 0.5) });
  return (
    <div ref={ref}>
      <Frame>
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          {[0, 1, 2].map((d) => (
            <span key={d} className="size-2.5 rounded-full bg-foreground/15" />
          ))}
          <span className="type-small ml-3 flex-1 truncate rounded-full bg-muted/50 px-3 py-1 text-muted-foreground">{c.url}</span>
        </div>
        <div className="grid grid-cols-[2fr_3fr]">
          <div className="flex flex-col gap-2.5 border-r border-border bg-graphite p-4">
            {code.map(([indent, w, tone], k) => (
              <motion.span
                key={k}
                className={`block h-2 rounded-full ${tone}`}
                style={{ marginLeft: `${indent * 12}px`, width: `${w * 100}%`, transformOrigin: 'left' }}
                initial={false}
                animate={{ scaleX: on ? 1 : 0 }}
                transition={at(reduce, 0.2 + k * 0.18, 0.35)}
              />
            ))}
          </div>
          <div className="flex flex-col gap-3 p-4">
            <motion.div {...block(0)} className="flex h-20 flex-col justify-end gap-1.5 rounded-[8px] bg-moss p-3">
              <span className="block h-2.5 w-3/4 rounded-full bg-lime" />
              <span className="block h-1.5 w-1/2 rounded-full bg-paper/50" />
            </motion.div>
            <motion.div {...block(1)} className="flex flex-col gap-1.5">
              <span className="block h-1.5 w-full rounded-full bg-foreground/15" />
              <span className="block h-1.5 w-5/6 rounded-full bg-foreground/15" />
            </motion.div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((k) => (
                <motion.span key={k} {...block(2 + k * 0.5)} className="block aspect-square rounded-[6px] bg-muted/60" />
              ))}
            </div>
            <motion.span {...block(4)} className="block h-6 w-24 self-start rounded-full bg-primary" />
          </div>
        </div>
        <motion.p
          initial={false}
          animate={{ opacity: on ? 1 : 0, y: on ? 0 : 8 }}
          transition={at(reduce, 2.8, 0.4)}
          className="type-small absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-foreground px-3 py-1.5 text-background"
        >
          <span className="size-1.5 rounded-full bg-lime" />
          {c.preview}
        </motion.p>
      </Frame>
    </div>
  );
}

/* ---------- 3. Launch and measurement ---------- */
const clicks = [6, 8, 7, 12, 15, 14, 22, 27, 31, 38, 44, 52];
const scores = [100, 98, 100, 100];

function Count({ to, on, reduce, delay }: { to: number; on: boolean; reduce: boolean; delay: number }) {
  const [n, setN] = useState(0); // 0 on the server too: reduced motion is only known in the browser
  useEffect(() => {
    if (reduce) return setN(to);
    if (!on) return setN(0);
    const a = animate(0, to, { duration: 1.2, delay, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => a.stop();
  }, [on, reduce, to, delay]);
  return <>{n}</>;
}

function Launch({ c }: { c: ProcessVisualCopy['launch'] }) {
  const [ref, on, reduce] = useStage();
  const w = 300;
  const h = 110;
  const max = Math.max(...clicks);
  const pts = clicks.map((v, k) => [(k / (clicks.length - 1)) * w, h - (v / max) * (h - 8)] as const);
  const line = pts.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  return (
    <div ref={ref}>
      <Frame className="p-6 md:p-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="type-small text-muted-foreground">{c.clicks}</p>
            <p className="type-section mt-1 text-pop tabular-nums">
              +<Count to={212} on={on} reduce={reduce} delay={0.3} />%
            </p>
          </div>
          <p className="type-small text-muted-foreground">{c.growth}</p>
        </div>
        <svg viewBox={`0 0 ${w} ${h + 4}`} className="mt-4 w-full overflow-visible" aria-hidden="true">
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="var(--border)" strokeDasharray="3 4" />
          ))}
          <motion.path
            d={`${line}L${w} ${h}L0 ${h}Z`}
            fill="var(--foreground)"
            initial={false}
            animate={{ opacity: on ? 0.05 : 0 }}
            transition={at(reduce, 1.2, 0.6)}
          />
          <motion.path
            d={line}
            fill="none"
            stroke="var(--pop)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: on ? 1 : 0 }}
            transition={at(reduce, 0.3, 1.4)}
          />
        </svg>
        <div className="type-small mt-2 flex justify-between text-muted-foreground">
          {c.months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        <ul className="mt-7 grid grid-cols-4 gap-2 border-t border-border pt-6">
          {c.scores.map((s, k) => (
            <li key={s} className="flex flex-col items-center gap-2 text-center">
              <span className="relative grid size-14 place-items-center">
                <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
                  <circle cx="20" cy="20" r="17" fill="none" stroke="var(--border)" strokeWidth="3" />
                  <motion.circle
                    cx="20"
                    cy="20"
                    r="17"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={false}
                    animate={{ pathLength: on ? scores[k] / 100 : 0 }}
                    transition={at(reduce, 0.6 + k * 0.15, 1.2)}
                  />
                </svg>
                <span className="type-small tabular-nums">
                  <Count to={scores[k]} on={on} reduce={reduce} delay={0.6 + k * 0.15} />
                </span>
              </span>
              <span className="type-small text-muted-foreground">{s}</span>
            </li>
          ))}
        </ul>
      </Frame>
    </div>
  );
}

/** The visual for step `index` (0-3); later steps reuse the last one. */
export default function ProcessoVisual({ index, copy }: { index: number; copy: ProcessVisualCopy }) {
  const k = Math.min(index, 3);
  if (k === 0) return <Chat c={copy.chat} />;
  if (k === 1) return <Plan c={copy.plan} />;
  if (k === 2) return <Build c={copy.build} />;
  return <Launch c={copy.launch} />;
}
