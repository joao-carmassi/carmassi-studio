import { useState } from 'react';
import { ArrowUpRight, Languages } from 'lucide-react';
import { GlassButton, GlassCard, GlassLens } from '@/components/liquid-glass';
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover';
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuLabel, GlassMenuGroup, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu';
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu';
import { ChevronDown } from '@/components/animate-ui/icons/chevron-down';
import { Menu } from '@/components/animate-ui/icons/menu';
import { ArrowRight } from '@/components/animate-ui/icons/arrow-right';
import ThemeToggle, { THEME_TOGGLE_EVENT } from '@/components/site/ThemeToggle';
import ServiceCover, { type ServiceCoverKind } from '@/components/site/ServiceCover';
import WhatsappIcon from '@/components/site/WhatsappIcon';

export type NavKey = 'services' | 'cases' | 'about' | 'blog';

export type NavbarProps = {
  current: NavKey | null;
  homeHref: string;
  ctaHref: string;
  whatsappHref: string;
  items: { key: Exclude<NavKey, 'services'>; label: string; href: string }[];
  services: { key: ServiceCoverKind; name: string; line: string; href: string }[];
  languages: { lang: string; short: string; name: string; href: string; current: boolean }[];
  t: {
    mainNav: string;
    home: string;
    openMenu: string;
    theme: string;
    language: string;
    whatsapp: string;
    services: string;
    cta: string;
    dropdownTitle: string;
    dropdownText: string;
    dropdownWhatsapp: string;
  };
};

const go = (href: string) => () => window.location.assign(href);

export default function Navbar({ current, homeHref, ctaHref, whatsappHref, items, services, languages, t }: NavbarProps) {
  const [pill, setPill] = useState<HTMLDivElement | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const currentLang = languages.find((l) => l.current);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-(--nav-top) z-50 flex justify-center px-3">
      <div ref={setPill} className="pointer-events-auto w-full max-w-[870px]">
        <GlassCard live blur={6} className="flex h-(--nav-h) items-center gap-2 rounded-full py-2 pr-2 pl-5">
          <a href={homeHref} aria-label={t.home} className="mr-auto flex shrink-0 items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring lg:mr-2">
            <span className="logo-light">
              <img src="/logo/lockup-light.svg" alt="" width={132} height={28} className="hidden h-7 w-auto sm:block" />
              <img src="/logo/mark-small.svg" alt="" width={20} height={30} className="h-7 w-auto sm:hidden" />
            </span>
            <span className="logo-dark">
              <img src="/logo/lockup-dark.svg" alt="" width={132} height={28} className="hidden h-7 w-auto sm:block" />
              <img src="/logo/mark-small-lime.svg" alt="" width={20} height={30} className="h-7 w-auto sm:hidden" />
            </span>
          </a>

          {/* Desktop links */}
          <nav aria-label={t.mainNav} className="hidden flex-1 items-center gap-1 lg:flex">
            <GlassPopover open={servicesOpen} onOpenChange={setServicesOpen} from="top">
              <GlassPopoverTrigger
                aria-current={current === 'services' ? 'page' : undefined}
                className="h-10 px-4 text-sm"
              >
                {t.services}
                <ChevronDown size={16} className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
              </GlassPopoverTrigger>
              <GlassPopoverContent
                over="edge"
                side="bottom"
                align="center"
                sideOffset={10}
                anchor={pill}
                className="w-[min(870px,calc(100vw-24px))] max-w-none rounded-[28px] p-5"
              >
                <div className="grid grid-cols-[1fr_2fr] gap-6">
                  <div className="flex flex-col gap-3 p-2">
                    <GlassPopoverTitle className="type-sub px-0">{t.dropdownTitle}</GlassPopoverTitle>
                    <p className="type-small opacity-70">{t.dropdownText}</p>
                    <a href={whatsappHref} target="_blank" rel="noopener" className="type-small mt-auto inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                      <WhatsappIcon className="size-4" />
                      {t.dropdownWhatsapp}
                    </a>
                  </div>
                  <ul className="grid grid-cols-3 gap-3">
                    {services.map((s) => (
                      <li key={s.key}>
                        <a href={s.href} className="group flex flex-col gap-2 rounded-2xl p-2 outline-none transition-colors hover:bg-current/5 focus-visible:ring-2 focus-visible:ring-ring">
                          <span className="block overflow-hidden rounded-xl border border-current/15 bg-card text-card-foreground">
                            <ServiceCover kind={s.key} className="aspect-4/3 w-full" />
                          </span>
                          <span className="type-small flex items-center gap-1 font-semibold">
                            {s.name}
                            <ArrowRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" />
                          </span>
                          <span className="type-small opacity-70">{s.line}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassPopoverContent>
            </GlassPopover>

            <div role="tablist" aria-label={t.mainNav} className="relative isolate flex items-center gap-1">
              <GlassLens value={current} />
              {items.map((item) => {
                const active = item.key === current;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    role="tab"
                    aria-selected={active}
                    aria-current={active ? 'page' : undefined}
                    className="relative flex h-10 items-center rounded-full px-4 text-sm font-medium outline-none transition-colors hover:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring [[data-glass-traveling]_&]:aria-selected:text-foreground"
                  >
                    {active && <span data-glass-highlight className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm dark:bg-white/15 [[data-glass-moving]_&]:opacity-0" />}
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Language (desktop) */}
          <div className="hidden lg:block">
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger aria-label={t.language} className="h-10 px-3 text-sm">
                <Languages className="size-4" />
                {currentLang?.short}
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="end">
                {languages.map((l) => (
                  <GlassDropdownMenuItem key={l.lang} onSelect={go(l.href)} aria-current={l.current ? 'true' : undefined}>
                    <span lang={l.lang}>{l.name}</span>
                  </GlassDropdownMenuItem>
                ))}
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>

          {/* Mounted at every width: the mobile menu toggles the theme through it. */}
          <div className="hidden lg:block">
            <ThemeToggle label={t.theme} />
          </div>

          <div className="hidden lg:block">
            <GlassButton asChild material="tinted" className="bg-primary text-primary-foreground">
              <a href={ctaHref}>{t.cta}</a>
            </GlassButton>
          </div>

          {/* Mobile */}
          <div className="lg:hidden">
            <GlassButton asChild aria-label={t.whatsapp} className="w-10 !px-0">
              <a href={whatsappHref} target="_blank" rel="noopener">
                <WhatsappIcon className="size-[18px]" />
              </a>
            </GlassButton>
          </div>
          <div className="lg:hidden">
            <GlassMenu>
              <GlassMenuTrigger aria-label={t.openMenu} className="h-10 w-10 px-0">
                <Menu size={18} />
              </GlassMenuTrigger>
              <GlassMenuContent align="end" className="w-[min(320px,calc(100vw-24px))]">
                <GlassMenuGroup>
                  <GlassMenuLabel>{t.services}</GlassMenuLabel>
                  {services.map((s) => (
                    <GlassMenuItem key={s.key} onSelect={go(s.href)}>
                      {s.name}
                    </GlassMenuItem>
                  ))}
                </GlassMenuGroup>
                <GlassMenuSeparator />
                {items.map((item) => (
                  <GlassMenuItem key={item.key} onSelect={go(item.href)}>
                    {item.label}
                  </GlassMenuItem>
                ))}
                <GlassMenuItem onSelect={go(ctaHref)}>
                  {t.cta}
                  <ArrowUpRight className="ml-auto size-4 opacity-60" />
                </GlassMenuItem>
                <GlassMenuSeparator />
                <GlassMenuGroup>
                  <GlassMenuLabel>{t.language}</GlassMenuLabel>
                  {languages.map((l) => (
                    <GlassMenuItem key={l.lang} onSelect={go(l.href)}>
                      <span lang={l.lang}>{l.name}</span>
                    </GlassMenuItem>
                  ))}
                </GlassMenuGroup>
                <GlassMenuSeparator />
                <GlassMenuItem onSelect={() => window.dispatchEvent(new Event(THEME_TOGGLE_EVENT))}>{t.theme}</GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
