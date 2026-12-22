import { useEffect, useState } from 'react';

export type FooterMetaProps = {
  place: string;
  clockLabel: string;
  locale: string;
};

const time = (locale: string) =>
  new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date());

/** Live studio clock (Metalab's header clock "YYZ 11:40 AM", moved to the footer). */
export default function FooterMeta({ place, clockLabel, locale }: FooterMetaProps) {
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

  return (
    <p className="type-body text-muted-foreground">
      {place}
      {now && (
        <>
          {' · '}
          <time aria-label={clockLabel} className="text-foreground tabular-nums">
            {now}
          </time>
        </>
      )}
    </p>
  );
}
