import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Carousel, CarouselContent, type CarouselApi } from '@/components/ui/carousel';
import { GlassBadge, GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass';
import { ArrowRight } from '@/components/animate-ui/icons/arrow-right';
import { AnimateIcon } from '@animate-ui/react/icons';
import { startLens } from './CasesLens';

export type CaseSlideInfo = { client: string; kicker: string; line: string; href: string; model: boolean };

type Props = {
  items: CaseSlideInfo[];
  labels: { region: string; prev: string; next: string; seeCase: string; model: string; of: string };
  /** Astro-rendered slides, each with [data-slide]. */
  children: ReactNode;
};

// Timing read from the Morphin demo's bundle (reanimate, .reanimate/cases/spec.md).
const SNAP_DURATION = 22; // Embla units: t50/t90/t98 = 150/333/500 ms vs ref step expo.out 0.95 s 95/316/536 (measured, spec.md)
const INTRO_DURATION = 42; // ~ expo.out 2.1 s (t90 ~700 ms both)
const INTRO_TRAVEL = 3; // slides (ref: 42% of the strip)
const REDUCED_DURATION = 9; // ~ 0.45 s
const DIM = 0.5; // side brightness
const DIM_REACH = 0.75; // of half the viewport
const MIN_SCALE = 0.86; // DOM fallback only (no WebGL2): stand-in for the lens edge bend
const DASH = { idle: 12, active: 36 };

const smoothstep = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
const pad = (n: number) => String(n).padStart(2, '0');

export default function CasesCarousel({ items, labels, children }: Props) {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const titles = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const dashes = useRef<HTMLDivElement>(null);
  const prev = useRef<number | null>(null);
  const dragStart = useRef(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const n = items.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // Side slides dim (and shrink) by their distance from the centre, like the demo's uBrightness.
  const paint = useCallback(
    (api: CarouselApi) => {
      if (!api) return;
      if (gl) {
        // The lens dims the slides itself.
        api.slideNodes().forEach((slide) => {
          const inner = slide.firstElementChild as HTMLElement | null;
          if (inner) inner.style.opacity = inner.style.transform = '';
        });
        return;
      }
      const view = api.rootNode().getBoundingClientRect();
      const centre = view.left + view.width / 2;
      const reach = (view.width / 2) * DIM_REACH;
      api.slideNodes().forEach((slide) => {
        const r = slide.getBoundingClientRect();
        const k = smoothstep(Math.abs(r.left + r.width / 2 - centre) / reach);
        const inner = slide.firstElementChild as HTMLElement | null;
        if (!inner) return;
        inner.style.opacity = String(1 - (1 - DIM) * k);
        inner.style.transform = reduced ? '' : `scale(${1 - (1 - MIN_SCALE) * k})`;
      });
    },
    [reduced, gl],
  );

  // WebGL lens over the strip (bends the slides at the viewport edges); without WebGL2 the DOM strip stays.
  useEffect(() => {
    if (!api || !canvas.current) return;
    const engine = api.internalEngine();
    const stop = startLens(
      canvas.current,
      api.rootNode(),
      () => api.slideNodes().map((s) => s.querySelector('img')).filter((i): i is HTMLImageElement => !!i),
      () => engine.scrollBody.velocity(),
      reduced,
      () => setGl(false),
    );
    setGl(!!stop);
    return () => {
      stop?.();
      setGl(false);
    };
  }, [api, reduced]);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    const down = () => {
      dragStart.current = api.internalEngine().location.get();
      root.current?.setAttribute('data-dragging', '');
    };
    const up = () => root.current?.removeAttribute('data-dragging');
    api.on('select', onSelect).on('scroll', paint).on('reInit', paint).on('resize', paint).on('pointerDown', down).on('pointerUp', up);
    paint(api);
    return () => {
      api.off('select', onSelect).off('scroll', paint).off('reInit', paint).off('resize', paint).off('pointerDown', down).off('pointerUp', up);
    };
  }, [api, paint]);

  // Intro (demo: strip travels in with expo.out 2.1 s, stage fades 0.9 s, title +0.6 s, counter +0.75 s).
  useEffect(() => {
    if (!api || reduced) return;
    const engine = api.internalEngine();
    api.scrollTo((n - INTRO_TRAVEL) % n, true);
    api.scrollTo(0);
    engine.scrollBody.useDuration(INTRO_DURATION);
    const el = root.current!;
    const tl = gsap.timeline();
    tl.from(el.querySelector('[data-slot="carousel"]'), { autoAlpha: 0, duration: 0.9, ease: 'power2.out' }, 0)
      .from(el.querySelector('[data-titles]'), { autoAlpha: 0, duration: 1, ease: 'power2.out' }, 0.6)
      .from(el.querySelector('[data-controls]'), { autoAlpha: 0, duration: 1, ease: 'power2.out' }, 0.75);
    return () => {
      tl.kill();
    };
    // once per api
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api]);

  // Title + counter swap (demo: leave 0.22 s power2.in, enter 0.7 s power3.out +0.22 s, lines staggered 0.05 s).
  useLayoutEffect(() => {
    const from = prev.current;
    prev.current = index;
    const blocks = Array.from(titles.current?.children ?? []) as HTMLElement[];
    const digits = Array.from(counter.current?.children ?? []) as HTMLElement[];
    Array.from(dashes.current?.children ?? []).forEach((d, i) =>
      gsap.to(d, { width: i === index ? DASH.active : DASH.idle, opacity: i === index ? 1 : 0.22, duration: reduced ? 0 : 0.7, ease: 'expo.out', overwrite: true }),
    );
    if (from === null) {
      [blocks, digits].forEach((list) => list.forEach((b, i) => gsap.set(b, { autoAlpha: i === index ? 1 : 0 })));
      return;
    }
    if (from === index) return;
    const dir = (index - from + n) % n <= n / 2 ? 1 : -1;
    const dx = reduced ? 0 : 10;
    const dy = reduced ? 0 : 6;
    const blur = (px: number) => (reduced ? 'blur(0px)' : `blur(${px}px)`);
    const leaveTitle = blocks[from];
    const enterTitle = blocks[index];
    gsap.to(leaveTitle.querySelectorAll('[data-line]'), {
      opacity: 0, x: -dx * dir, filter: blur(10), duration: 0.22, ease: 'power2.in', overwrite: true,
      onComplete: () => { gsap.set(leaveTitle, { autoAlpha: 0 }); },
    });
    gsap.set(enterTitle, { autoAlpha: 1 });
    gsap.fromTo(enterTitle.querySelectorAll('[data-line]'), { opacity: 0, x: dx * dir, filter: blur(10) }, {
      opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out', delay: 0.22, stagger: 0.05, overwrite: true,
    });
    gsap.to(digits[from], { autoAlpha: 0, y: -dy * dir, filter: blur(6), duration: 0.18, ease: 'power2.in', overwrite: true });
    gsap.fromTo(digits[index], { autoAlpha: 0, y: dy * dir, filter: blur(6) }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.5, ease: 'power3.out', delay: 0.2, overwrite: true });
  }, [index, n, reduced]);

  // Clicking a side slide brings it to the centre (demo); the centred one follows its link.
  const onClick = (e: React.MouseEvent) => {
    const slide = (e.target as HTMLElement).closest<HTMLElement>('[data-slide]');
    if (!api || !slide) return;
    // After a drag, Embla swallows the click itself.
    if (Math.abs(api.internalEngine().location.get() - dragStart.current) > 4) return;
    const i = api.slideNodes().indexOf(slide);
    if (i === -1 || i === api.selectedScrollSnap()) return;
    e.preventDefault();
    api.scrollTo(i);
  };

  return (
    <div ref={root} data-gl={gl ? '' : undefined} className="group/cases flex flex-col gap-8 lg:gap-10 data-gl:[&_[data-slide]_img]:opacity-0">
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: 'center', slides: '[data-slide]', duration: reduced ? REDUCED_DURATION : SNAP_DURATION, dragThreshold: 4 }}
        aria-label={labels.region}
        className="my-[12vw] cursor-grab outline-none group-data-dragging/cases:cursor-grabbing md:my-[5vw]"
        onClickCapture={onClick}
      >
        {/* astro-slot is a wrapper element: display contents keeps the slides direct flex items. */}
        <CarouselContent className="ml-0 [&>astro-slot]:contents">{children}</CarouselContent>
        <canvas ref={canvas} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 w-full ${gl ? '' : 'hidden'}`} />
        {/* Arrows sit over the bottom of the strip, so the glass bends the covers behind it. */}
        <div className="bleed-container pointer-events-none absolute inset-x-0 bottom-3 flex justify-end">
          <GlassButtonGroup size="md" aria-label={labels.region} className="pointer-events-auto cursor-auto bg-primary text-primary-foreground">
            <GlassButtonGroupItem aria-label={labels.prev} className="px-0" onClick={() => api?.scrollPrev()}>
              <ChevronLeft aria-hidden="true" />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label={labels.next} className="px-0" onClick={() => api?.scrollNext()}>
              <ChevronRight aria-hidden="true" />
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </div>
      </Carousel>

      <div className="bleed-container flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div data-titles ref={titles} className="grid min-w-0">
          {items.map((it, i) => (
            <div key={it.href} aria-hidden={i !== index} className={`col-start-1 row-start-1 flex flex-col items-start gap-3 ${i === index ? '' : 'invisible'}`}>
              <p data-line className="type-small text-muted-foreground">{it.kicker}</p>
              <div data-line className="flex items-center gap-4">
                <h3 className="type-section">{it.client}</h3>
                {it.model && <GlassBadge className="w-[72px] shrink-0 bg-primary text-primary-foreground">{labels.model}</GlassBadge>}
              </div>
              <p data-line className="type-body max-w-[48ch] text-muted-foreground">{it.line}</p>
              <a data-line href={it.href} tabIndex={i === index ? undefined : -1} className="type-body text-primary underline-offset-4 hover:underline">
                <AnimateIcon animateOnHover className="inline-flex items-center gap-2">
                  {labels.seeCase}
                  <span className="sr-only">: {it.client}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </AnimateIcon>
              </a>
            </div>
          ))}
        </div>

        <div data-controls className="flex shrink-0 items-center gap-5">
          <div className="flex flex-col items-end gap-3">
            <p className="type-small flex text-muted-foreground tabular-nums">
              <span ref={counter} className="grid text-foreground" aria-hidden="true">
                {items.map((_, i) => (
                  <span key={i} className={`col-start-1 row-start-1 ${i === index ? '' : 'invisible'}`}>{pad(i + 1)}</span>
                ))}
              </span>
              <span aria-hidden="true">&nbsp;/ {pad(n)}</span>
              <span className="sr-only" aria-live="polite" aria-atomic="true">{`${index + 1} ${labels.of} ${n}: ${items[index]?.client}`}</span>
            </p>
            <div ref={dashes} className="flex items-center gap-1.5" aria-hidden="true">
              {items.map((_, i) => (
                <span key={i} className="h-0.5 rounded-full bg-foreground" style={{ width: i === index ? DASH.active : DASH.idle, opacity: i === index ? 1 : 0.22 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
