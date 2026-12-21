import { useEffect, useState } from 'react';
import { Languages } from 'lucide-react';
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu';

export type FooterMetaProps = {
  place: string;
  clockLabel: string;
  locale: string;
  languageLabel: string;
  languages: { lang: string; short: string; name: string; href: string; current: boolean }[];
};

const time = (locale: string) =>
  new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date());

/** Live studio clock (Metalab's header clock, moved here) + language switch. */
export default function FooterMeta({ place, clockLabel, locale, languageLabel, languages }: FooterMetaProps) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    setNow(time(locale));
    // Tick on the minute, then every minute.
    let id: ReturnType<typeof setInterval>;
    const first = setTimeout(() => {
      setNow(time(locale));
      id = setInterval(() => setNow(time(locale)), 60_000);
    }, 60_000 - (Date.now() % 60_000));
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [locale]);
  const current = languages.find((l) => l.current);

  return (
    <div className="dark flex flex-wrap items-center gap-x-6 gap-y-3 text-foreground">
      <p className="type-small text-muted-foreground">
        {place}
        {now && (
          <>
            {' · '}
            <time aria-label={clockLabel} className="tabular-nums">
              {now}
            </time>
          </>
        )}
      </p>
      <GlassDropdownMenu>
        <GlassDropdownMenuTrigger aria-label={languageLabel} className="h-10 px-3 text-sm">
          <Languages className="size-4" />
          {current?.short}
        </GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent align="end">
          {languages.map((l) => (
            <GlassDropdownMenuItem key={l.lang} onSelect={() => window.location.assign(l.href)} aria-current={l.current ? 'true' : undefined}>
              <span lang={l.lang}>{l.name}</span>
            </GlassDropdownMenuItem>
          ))}
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
    </div>
  );
}
