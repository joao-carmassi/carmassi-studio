import { useEffect, useRef } from 'react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';

export interface PostTile {
  href: string;
  hreflang?: string;
  title: string;
  /** Category, shown as Netguru's type label ("BLOG", "PODCAST"). */
  label: string;
  author: string;
  date: string;
  dateIso: string;
  /** Inline SVG markup of the drawn cover. */
  cover: string;
}

interface Props {
  items: PostTile[];
  more: { label: string; href: string };
  as?: 'h3' | 'h2';
}

// Netguru "Explore insights" row: 3 tiles at staggered offsets (0 / 60 / 120 px) with a light scroll parallax
// (tile n moves n * 0.0575 px per px scrolled, measured on netguru.com); "more" link sits under tile 1.
// Below md the row is a swipe carousel (shadcn Carousel / Embla), inactive from md up.
const PARALLAX = 0.0575;

export default function PostTiles({ items, more, as: Title = 'h3' }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wide = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const tiles = [...el.querySelectorAll<HTMLElement>('[data-tile]')];
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!wide.matches) return tiles.forEach((t) => (t.style.translate = ''));
      const top = el.getBoundingClientRect().top - innerHeight * 0.13;
      tiles.forEach((t, i) => (t.style.translate = `0 ${((i + 1) * PARALLAX * top).toFixed(2)}px`));
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    addEventListener('scroll', onScroll, { passive: true });
    wide.addEventListener('change', update);
    return () => {
      removeEventListener('scroll', onScroll);
      wide.removeEventListener('change', update);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <Carousel
        opts={{ align: 'start', containScroll: 'trimSnaps', breakpoints: { '(min-width: 768px)': { active: false } } }}
        className="max-md:-mx-(--gutter) md:[&>[data-slot=carousel-content]]:overflow-visible"
      >
        <CarouselContent className="max-md:ml-[calc(var(--gutter)-1.5rem)] max-md:pr-(--gutter) md:ml-0 md:grid md:grid-cols-3 md:items-start md:gap-[4.2%]">
          {items.map((item, i) => (
            <CarouselItem key={item.href} className={`max-md:basis-[68%] max-md:pl-6 md:pl-0 ${['', 'md:mt-15', 'md:mt-30'][i % 3]}`}>
              <div data-tile className="h-full will-change-[translate]">
                <a
                  href={item.href}
                  hrefLang={item.hreflang}
                  className="group relative isolate flex h-full flex-col bg-card md:min-h-[27rem] text-card-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {/* hover shadow (Netguru: ::before, 0 20px 40px rgba(0,0,0,.1), fades in) */}
                  <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-0 shadow-[0_20px_40px_rgb(0_0_0/0.1)] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 dark:shadow-[0_20px_40px_rgb(0_0_0/0.5)]" />
                  {/* frame grows 1 -> 1.06 while the drawing inside counter-scales 1.06 -> 1 */}
                  <div className="relative z-10 aspect-[2/1] overflow-hidden border-b border-border bg-background transition-[scale] duration-200 group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transition-none">
                    <div
                      aria-hidden="true"
                      className="size-full scale-[1.06] text-foreground transition-[scale] duration-200 group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none [&>svg]:block [&>svg]:size-full"
                      dangerouslySetInnerHTML={{ __html: item.cover }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6 pt-7">
                    <p className="type-small text-muted-foreground uppercase">{item.label}</p>
                    <Title className="type-sub">{item.title}</Title>
                    <div className="mt-auto flex items-center gap-3 pt-4">
                      <span aria-hidden="true" className="type-small grid size-[30px] shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                        JC
                      </span>
                      <p className="type-small min-w-0 flex-1 text-muted-foreground">
                        <span className="text-foreground">{item.author}</span> / <time dateTime={item.dateIso}>{item.date}</time>
                      </p>
                      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 10h14M12 5l5 5-5 5" />
                      </svg>
                    </div>
                  </div>
                </a>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <a
        href={more.href}
        className="type-body mt-8 inline-flex items-center gap-2 border-b border-current pb-0.5 transition-colors duration-200 hover:text-muted-foreground md:absolute md:bottom-0 md:left-0 md:mt-0"
      >
        {more.label}
        <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
