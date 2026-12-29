// Minimal bar + Morphin "Stacked Drawer Navigation Menu" (free to copy), ported and restyled to the brand.
// Motion = the library's GSAP timings: drawer 0.6 s in / 0.45 s out, panel push 0.5 s / pop 0.4 s, 40 ms reveal stagger, ease (.22,1,.36,1).
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { gsap } from "gsap"
import { CustomEase } from "gsap/CustomEase"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ThemeToggle from "@/components/site/ThemeToggle"
import ServiceCover, {
  type ServiceCoverKind,
} from "@/components/site/ServiceCover"
import WhatsappIcon from "@/components/site/WhatsappIcon"
import { drawerStrings, featuredCase, type DrawerLang } from "./strings"

export type NavKey = "services" | "cases" | "about" | "blog"

export type NavbarProps = {
  current: NavKey | null
  homeHref: string
  ctaHref: string
  whatsappHref: string
  items: { key: Exclude<NavKey, "services">; label: string; href: string }[]
  services: {
    key: ServiceCoverKind
    name: string
    line: string
    href: string
  }[]
  /** Featured case thumb, optimised in the layout (AVIF first, WebP fallback). */
  featuredImage: { avif: string; webp: string }
  languages: {
    lang: string
    short: string
    name: string
    href: string
    current: boolean
  }[]
  t: {
    mainNav: string
    home: string
    openMenu: string
    theme: string
    language: string
    whatsapp: string
    services: string
    cta: string
    dropdownTitle: string
    dropdownText: string
    dropdownWhatsapp: string
  }
}

gsap.registerPlugin(CustomEase)
const ease = CustomEase.create("smooth-out", "0.22, 1, 0.36, 1")
const T = {
  stagger: 0.04,
  fast: 0.25,
  pop: 0.4,
  push: 0.5,
  open: 0.6,
  close: 0.45,
  reveal: 32,
  shade: 0.06,
}
const dur = (s: number) =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : s
const part = (panel: HTMLElement, name: string) =>
  panel.querySelector<HTMLElement>(`[data-panel-${name}]`)
const focusFirst = (panel?: HTMLElement | null) =>
  panel
    ?.querySelector<HTMLElement>("[data-panel-content] :is(a, button)")
    ?.focus({ preventScroll: true })

type PanelId = "root" | "services"

/** Morphin's useStackedDrawer, reduced to what this menu needs (a stack of panels, one level deep here). */
function useStackedDrawer() {
  const [isOpen, setOpen] = useState(false)
  const [stack, setStack] = useState<PanelId[]>(["root"])
  const [depth, setDepth] = useState(0)
  const drawerRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panels = useRef<(HTMLElement | null)[]>([])
  const openers = useRef<(HTMLElement | null)[]>([])
  const drawerTl = useRef<gsap.core.Timeline | null>(null)
  const panelTl = useRef<gsap.core.Timeline | null>(null)
  const pushed = useRef(false)
  const refocus = useRef<HTMLElement | null>(null)

  const setPanel = useCallback(
    (i: number, el: HTMLElement | null) => void (panels.current[i] = el),
    []
  )
  const finishPanels = () => {
    panelTl.current?.progress(1).kill()
    panelTl.current = null
  }
  // Covered panels fade their content out, show their "back" strip and darken a little per level.
  const layer = (tl: gsap.core.Timeline, active: number) => {
    for (let i = 0; i <= active; i++) {
      const p = panels.current[i]
      if (!p) continue
      const above = active - i
      tl.to(
        part(p, "content"),
        above
          ? { opacity: 0, x: -24, duration: dur(T.fast) }
          : { opacity: 1, x: 0 },
        0
      )
        .to(part(p, "strip"), { autoAlpha: above ? 1 : 0 }, 0)
        .to(part(p, "shade"), { opacity: Math.min(above * T.shade, 0.24) }, 0)
    }
  }

  const reset = useCallback(() => {
    finishPanels()
    const root = panels.current[0]
    if (root) {
      gsap.set(part(root, "content"), { opacity: 1, x: 0 })
      gsap.set(part(root, "strip"), { autoAlpha: 0 })
      gsap.set(part(root, "shade"), { opacity: 0 })
    }
    openers.current = []
    setStack(["root"])
    setDepth(0)
  }, [])

  const open = useCallback(() => {
    drawerTl.current?.kill()
    setOpen(true)
    const drawer = drawerRef.current!
    const wasClosed = Number(gsap.getProperty(drawer, "xPercent")) >= 99
    const panel = panels.current[depth]
    gsap.set(drawer, { visibility: "visible" })
    const tl = gsap.timeline({ defaults: { ease } })
    tl.to(drawer, { xPercent: 0, duration: dur(T.open) }, 0).to(
      backdropRef.current,
      { autoAlpha: 1, duration: dur(T.open) },
      0
    )
    if (wasClosed && panel)
      tl.fromTo(
        panel.querySelectorAll("[data-reveal]"),
        { x: T.reveal * 1.5, opacity: 0 },
        { x: 0, opacity: 1, duration: dur(T.open), stagger: dur(T.stagger) },
        dur(0.08)
      )
    drawerTl.current = tl
    focusFirst(panel)
  }, [depth])

  const close = useCallback(() => {
    drawerTl.current?.kill()
    setOpen(false)
    const drawer = drawerRef.current!
    drawerTl.current = gsap
      .timeline({ defaults: { ease }, onComplete: reset })
      .to(drawer, { xPercent: 100, duration: dur(T.close) }, 0)
      .to(backdropRef.current, { autoAlpha: 0, duration: dur(T.close) }, 0)
      .set(drawer, { visibility: "hidden" })
    if (drawer.contains(document.activeElement))
      toggleRef.current?.focus({ preventScroll: true })
  }, [reset])

  const push = useCallback((id: PanelId, from: number, opener: HTMLElement) => {
    finishPanels()
    openers.current[from] = opener
    pushed.current = true
    setStack((s) => [...s.slice(0, from + 1), id])
    setDepth(from + 1)
  }, [])

  const popTo = useCallback(
    (to: number) => {
      finishPanels()
      const above = panels.current.slice(to + 1, stack.length).filter(Boolean)
      if (!above.length) return
      setDepth(to)
      const tl = gsap.timeline({
        defaults: { ease, duration: dur(T.pop) },
        onComplete: () => setStack((s) => s.slice(0, to + 1)),
      })
      tl.to(above, { xPercent: 100 }, 0)
      layer(tl, to)
      panelTl.current = tl
      refocus.current = openers.current[to] ?? null
    },
    [stack.length]
  )

  useLayoutEffect(() => {
    gsap.set(drawerRef.current, { xPercent: 100, visibility: "hidden" })
    gsap.set(backdropRef.current, { autoAlpha: 0 })
    return () => {
      drawerTl.current?.kill()
      panelTl.current?.kill()
    }
  }, [])

  useLayoutEffect(() => {
    if (!pushed.current) return
    pushed.current = false
    const top = stack.length - 1
    const p = panels.current[top]
    if (!p) return
    const tl = gsap.timeline({ defaults: { ease, duration: dur(T.push) } })
    tl.fromTo(p, { xPercent: 100 }, { xPercent: 0 }, 0).fromTo(
      p.querySelectorAll("[data-reveal]"),
      { x: T.reveal, opacity: 0 },
      { x: 0, opacity: 1, stagger: dur(T.stagger) },
      dur(0.06)
    )
    layer(tl, top)
    panelTl.current = tl
    focusFirst(p)
  }, [stack])

  useEffect(() => {
    refocus.current?.focus({ preventScroll: true })
    refocus.current = null
  }, [depth])

  // While open: Esc steps back / closes, the rest of the page is inert (focus trap) and doesn't scroll.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") depth > 0 ? popTo(depth - 1) : close()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isOpen, depth, popTo, close])

  useEffect(() => {
    if (!isOpen) return
    const island =
      drawerRef.current?.closest("astro-island") ??
      drawerRef.current?.parentElement
    const others = [...document.body.children].filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && el !== island && !el.inert
    )
    others.forEach((el) => (el.inert = true))
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = "hidden"
    return () => {
      others.forEach((el) => (el.inert = false))
      root.style.overflow = overflow
    }
  }, [isOpen])

  return {
    isOpen,
    stack,
    depth,
    drawerRef,
    backdropRef,
    toggleRef,
    setPanel,
    toggle: () => (isOpen ? close() : open()),
    close,
    push,
    popTo,
  }
}

const bigLink =
  "type-sub flex w-full items-center justify-between py-[10px] text-left outline-none transition-colors duration-150 hover:text-muted-foreground focus-visible:text-muted-foreground aria-[current=page]:text-primary"
const quiet =
  "outline-none transition-colors duration-150 hover:text-foreground focus-visible:text-foreground focus-visible:underline"

function Panel({
  depth,
  title,
  back,
  active,
  covered,
  onReveal,
  children,
  ref,
}: {
  depth: number
  title: string
  back: string
  active: boolean
  covered: boolean
  onReveal: () => void
  children: ReactNode
  ref: (el: HTMLElement | null) => void
}) {
  return (
    <section
      ref={ref}
      aria-label={title}
      className={`absolute inset-y-0 right-0 overflow-hidden bg-background ${depth > 0 ? "shadow-[-20px_0_40px_-24px_rgb(10_12_9/0.45)]" : ""}`}
      style={{ left: `calc(var(--strip) * ${depth})` }}
    >
      <div
        data-panel-content
        inert={!active}
        className="flex h-full flex-col overflow-x-hidden overflow-y-auto overscroll-contain px-6 pt-[100px] pb-7 sm:px-8 sm:pb-8"
      >
        {children}
      </div>
      <div
        data-panel-shade
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-black opacity-0"
      />
      <button
        data-panel-strip
        type="button"
        tabIndex={covered ? 0 : -1}
        aria-label={back}
        onClick={onReveal}
        className="group invisible absolute inset-y-0 left-0 flex w-(--strip) justify-center pt-[102px] opacity-0 outline-none focus-visible:bg-muted"
      >
        <ChevronLeft
          aria-hidden
          className="size-4 transition-[translate] duration-250 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-0.5"
        />
      </button>
    </section>
  )
}

export default function Navbar({
  current,
  homeHref,
  ctaHref,
  whatsappHref,
  items,
  services,
  featuredImage,
  languages,
  t,
}: NavbarProps) {
  const d = useStackedDrawer()
  const lang = (languages.find((l) => l.current)?.lang ?? "pt") as DrawerLang
  const s = drawerStrings[lang] ?? drawerStrings.pt
  const casesHref = items.find((i) => i.key === "cases")?.href ?? homeHref
  // Per element: the bar is transparent, so the logo and the right-side controls can sit over different backgrounds
  // (e.g. the servicos cards switching graphite/light under one side only).
  const [onDark, setOnDark] = useState({ logo: false, actions: false })
  const headerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    // Transparent bar over a dark section in the light theme: switch that element to dark tokens.
    const darkBehind = (target: Element | null) => {
      const h = headerRef.current
      if (!h || !target) return false
      const r = target.getBoundingClientRect()
      for (const el of document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)) {
        if (h.contains(el)) continue
        // Reached the page itself: page background = theme background, already handled by the theme.
        if (el === document.body || el === document.documentElement) return false
        // Skip layers faded out by an animation (e.g. the problemas panel at opacity 0).
        let alpha = 1
        for (let n: Element | null = el; n && alpha >= 0.5; n = n.parentElement) {
          const cs = getComputedStyle(n)
          alpha *= cs.visibility === "hidden" ? 0 : +cs.opacity
        }
        if (alpha < 0.5) continue
        const bg = getComputedStyle(el).backgroundColor
        const m = bg.match(/[\d.]+/g)
        if (!m) continue
        if (bg.startsWith("oklch")) {
          if (bg.includes("/") && +m[3] < 0.5) continue
          return +m[0] < 0.5
        }
        if (m[3] !== undefined && +m[3] < 0.5) continue
        const [r, g, b] = m.map(Number)
        return 0.2126 * r + 0.7152 * g + 0.0722 * b < 110
      }
      return false
    }
    const check = () => {
      const logo = darkBehind(logoRef.current)
      const actions = darkBehind(d.toggleRef.current)
      setOnDark((o) => (o.logo === logo && o.actions === actions ? o : { logo, actions }))
    }
    // Sample after the frame's scroll-driven animations (GSAP pins) have updated, plus once when scrolling settles.
    let raf = 0
    let settle: ReturnType<typeof setTimeout>
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => requestAnimationFrame(check))
      clearTimeout(settle)
      settle = setTimeout(check, 150)
    }
    check()
    // First paint can still be mid page-wipe (0.6s view transition) or unparsed below the island (dark case hero
    // read as light until the first scroll): check again once it has settled.
    const late = setTimeout(check, 700)
    window.addEventListener("load", check, { once: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      clearTimeout(late)
      window.removeEventListener("load", check)
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
      clearTimeout(settle)
    }
  }, [])

  const swap =
    "col-start-1 row-start-1 transition-[opacity,translate,filter] duration-150 ease-in-out"
  const bar =
    "absolute inset-x-0 top-1/2 -mt-px h-[1.5px] bg-current transition-[translate,rotate] duration-250 ease-[cubic-bezier(.22,1,.36,1)]"

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 pt-(--nav-top) transition-[background-color,border-color] duration-200 `}
      >
        <div className="flex h-(--nav-h) wide-container items-center gap-2">
          <a
            ref={logoRef}
            href={homeHref}
            aria-label={t.home}
            className={`${onDark.logo ? "dark text-foreground " : ""}mr-auto flex shrink-0 items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring`}
          >
            {/* Mark only, 40 px tall like the Menu pill and CTA (h-10); one size in every theme/background.
                w-auto (the mark is 155:240, not square) + -ml pulls in the viewBox's 16/240 margin so the C sits on the gutter. */}
            <img
              src="/logo/mark.svg"
              alt=""
              width={26}
              height={40}
              className="logo-light -ml-[0.1667rem] h-10 w-auto max-w-none"
            />
            <img
              src="/logo/mark-light.svg"
              alt=""
              width={26}
              height={40}
              className="logo-dark -ml-[0.1667rem] h-10 w-auto max-w-none"
            />
          </a>

          {/* The drawer covers the bar's right side: hide links + CTA while it's open, as the reference bar only has the pill. */}
          <div
            className={`${onDark.actions ? "dark text-foreground " : ""}hidden items-center gap-2 transition-opacity duration-150 lg:flex ${d.isOpen ? "pointer-events-none opacity-0" : ""}`}
            inert={d.isOpen}
          >
            <Button asChild variant="outline" className="mr-1">
              <a href={ctaHref}>{t.cta}</a>
            </Button>
          </div>

          <button
            ref={d.toggleRef}
            type="button"
            onClick={d.toggle}
            aria-expanded={d.isOpen}
            aria-controls="site-menu"
            aria-label={d.isOpen ? s.closeMenu : t.openMenu}
            data-open={d.isOpen}
            className={`${onDark.actions && !d.isOpen ? "dark " : ""}group inline-flex h-10 items-center gap-2.5 rounded-full bg-foreground pr-3.5 pl-4 text-[15px] text-background outline-none focus-visible:ring-3 focus-visible:ring-ring/50`}
          >
            <span aria-hidden className="grid">
              <span
                className={`${swap} group-data-[open=true]:-translate-y-1 group-data-[open=true]:opacity-0 group-data-[open=true]:blur-[2px]`}
              >
                {s.menu}
              </span>
              <span
                className={`${swap} translate-y-1 opacity-0 blur-[2px] group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100 group-data-[open=true]:blur-none`}
              >
                {s.close}
              </span>
            </span>
            <span aria-hidden className="relative size-3.5">
              <span
                className={`${bar} -translate-y-[3px] group-data-[open=true]:translate-y-0 group-data-[open=true]:rotate-45`}
              />
              <span
                className={`${bar} translate-y-[3px] group-data-[open=true]:translate-y-0 group-data-[open=true]:-rotate-45`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        ref={d.backdropRef}
        aria-hidden
        onClick={d.close}
        className="invisible fixed inset-0 z-40 bg-[rgb(10_12_9/0.34)] opacity-0"
      />
      <div
        ref={d.drawerRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={s.menu}
        className="invisible fixed inset-y-0 right-0 z-[45] w-full overflow-hidden bg-background text-foreground [--strip:2.75rem] sm:w-[max(28rem,33.3333vw)] sm:[--strip:3.5rem]"
      >
        {d.stack.map((id, i) => (
          <Panel
            key={`${i}-${id}`}
            ref={(el) => d.setPanel(i, el)}
            depth={i}
            title={id === "root" ? s.menu : t.services}
            back={s.back}
            active={i === d.depth}
            covered={i < d.depth}
            onReveal={() => d.popTo(i)}
          >
            {id === "root" ? (
              <>
                <nav aria-label={t.mainNav}>
                  <ul>
                    <li data-reveal>
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-current={
                          current === "services" ? "page" : undefined
                        }
                        className={bigLink}
                        onClick={(e) => d.push("services", i, e.currentTarget)}
                      >
                        {t.services}
                        <ChevronRight aria-hidden className="size-4 shrink-0" />
                      </button>
                    </li>
                    {items.map((item) => (
                      <li key={item.key} data-reveal>
                        <a
                          href={item.href}
                          aria-current={
                            item.key === current ? "page" : undefined
                          }
                          onClick={d.close}
                          className={bigLink}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                    <li data-reveal>
                      <a href={ctaHref} onClick={d.close} className={bigLink}>
                        {t.cta}
                      </a>
                    </li>
                  </ul>
                </nav>
                <div className="mt-auto pt-12">
                  <div data-reveal>
                    <article className="relative flex gap-4 rounded-md bg-muted p-2">
                      <picture className="shrink-0">
                        <source srcSet={featuredImage.avif} type="image/avif" />
                        <img
                          src={featuredImage.webp}
                          alt=""
                          loading="lazy"
                          className="size-[104px] shrink-0 rounded-[3px] object-cover object-top sm:size-[120px]"
                        />
                      </picture>
                      <div className="flex min-w-0 flex-col pt-[18px] pr-2">
                        <p className="type-small text-muted-foreground">
                          {s.featured.label}
                        </p>
                        <h3 className="mt-0.5 type-body font-heading">
                          {s.featured.title}
                        </h3>
                        <p className="mt-1 type-small text-foreground/70">
                          {s.featured.text}
                        </p>
                        <a
                          href={`${casesHref}/${featuredCase.slug}`}
                          onClick={d.close}
                          className="mt-2 self-start type-small underline decoration-1 underline-offset-[3px] transition-colors duration-150 outline-none after:absolute after:inset-0 hover:text-muted-foreground focus-visible:text-muted-foreground"
                        >
                          {s.featured.cta}
                        </a>
                      </div>
                    </article>
                  </div>
                  <div
                    data-reveal
                    className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-4 text-foreground/60"
                  >
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener"
                      aria-label={t.whatsapp}
                      className={`inline-flex items-center gap-1.5 type-small ${quiet}`}
                    >
                      <WhatsappIcon className="size-4" />
                      WhatsApp
                    </a>
                    <ul aria-label={t.language} className="flex gap-3">
                      {languages.map((l) => (
                        <li key={l.lang}>
                          <a
                            href={l.href}
                            hrefLang={l.lang}
                            lang={l.lang}
                            title={l.name}
                            aria-current={l.current ? "true" : undefined}
                            className={`type-small uppercase aria-[current=true]:text-foreground ${quiet}`}
                          >
                            {l.short}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <ThemeToggle label={t.theme} className="-my-2 ml-auto" />
                  </div>
                </div>
              </>
            ) : (
              <>
                <button
                  data-reveal
                  type="button"
                  onClick={() => d.popTo(i - 1)}
                  className={`group -ml-1 inline-flex items-center gap-1 self-start type-small text-foreground/60 ${quiet}`}
                >
                  <ChevronLeft
                    aria-hidden
                    className="size-4 transition-[translate] duration-250 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-x-0.5"
                  />
                  {s.menu}
                </button>
                <h2 data-reveal className="mt-4 type-section">
                  {t.services}
                </h2>
                <ul className="mt-9 flex flex-col gap-2">
                  {services.map((svc) => (
                    <li key={svc.key} data-reveal>
                      <a
                        href={svc.href}
                        onClick={d.close}
                        className="group flex items-center gap-4 py-1.5 outline-none"
                      >
                        <span className="block w-24 shrink-0 overflow-hidden rounded-[3px] border border-border bg-card text-card-foreground">
                          <ServiceCover
                            kind={svc.key}
                            className="aspect-4/3 w-full"
                          />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <span className="type-sub transition-colors duration-150 group-hover:text-muted-foreground group-focus-visible:text-muted-foreground">
                            {svc.name}
                          </span>
                          <span className="type-small text-foreground/60">
                            {svc.line}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div data-reveal className="mt-10">
                  <p className="type-small tracking-[0.08em] text-foreground/50 uppercase">
                    {t.dropdownTitle}
                  </p>
                  <p className="mt-3 type-body text-foreground/80">
                    {t.dropdownText}
                  </p>
                </div>
                <a
                  data-reveal
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener"
                  className="mt-10 inline-flex items-center gap-1.5 self-start type-small underline decoration-1 underline-offset-4 transition-colors duration-150 outline-none hover:text-muted-foreground focus-visible:text-muted-foreground"
                >
                  <WhatsappIcon className="size-4" />
                  {t.dropdownWhatsapp}
                </a>
              </>
            )}
          </Panel>
        ))}
      </div>
    </>
  )
}
