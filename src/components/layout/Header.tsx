"use client";

/**
 * Consultancy masthead (round 3, 2026-11-28).
 *
 * Two layers, both on the page's own 1440 container so the logo lines up
 * with every heading below it:
 * - A thin contact strip (md and up) with both phone numbers and the email
 *   as real tel:/mailto: links. Established-business buyers look for a
 *   number to call before they look for a form. It scrolls away.
 * - A flat, sticky bar: logo, five links, one action. It replaces the
 *   floating pill that widened on scroll. The pill sat 260px narrower than
 *   the content and moved under the reader, which read as a template trick
 *   to this audience.
 *
 * The mega-menu hangs from the bar's bottom edge. That edge moves as the
 * contact strip scrolls away, so it is measured, not assumed, and written to
 * `--menu-top` on the header (NavMenu reads it).
 *
 * Accessibility: the mobile panel exists only when open, Escape closes it,
 * focus is trapped while open with the Close button in the loop (review
 * round 1, defect 12), and the trigger carries `aria-controls`. The contact
 * strip is an `aside` landmark (defect 15). Below md, where the strip is
 * hidden, a Call button in the bar opens both numbers (defect 19).
 */
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { primaryNav, PRIMARY_CTA } from "@/data/navigation";
import { NAV_MENUS } from "./NavPanels";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { publicEnv } from "@/lib/env";
import { formatPhone, telHref } from "@/lib/phone";

const FOCUSABLE = 'a[href], button:not([disabled])';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [callOpen, setCallOpen] = React.useState(false);
  const callRef = React.useRef<HTMLDivElement>(null);
  const callTriggerRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const headerRef = React.useRef<HTMLElement>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const p = publicEnv.profile;
  const phones = [
    { number: p.phone, place: "US" },
    { number: p.phone2, place: "Lahore" },
  ].filter((x) => x.number);

  React.useEffect(() => {
    setOpen(false);
    setCallOpen(false);
  }, [pathname]);

  /* The Call list: Escape or a press outside closes it. */
  React.useEffect(() => {
    if (!callOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setCallOpen(false);
        callTriggerRef.current?.focus();
      }
    }
    function onDown(e: PointerEvent) {
      if (callRef.current && !callRef.current.contains(e.target as Node)) setCallOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [callOpen]);

  /**
   * One boolean, crossing a threshold, for the things a scroll timeline
   * cannot express: the shadow under the pill. Passive, so it cannot block
   * scrolling, and it changes twice per page rather than every frame.
   */
  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const bar = barRef.current;
      if (bar) {
        headerRef.current?.style.setProperty("--menu-top", `${Math.round(bar.getBoundingClientRect().bottom) + 8}px`);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  React.useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      /* The Close button sits in the bar, outside the panel, so it is added
         to the loop explicitly as its first stop. */
      const items = [
        ...(triggerRef.current ? [triggerRef.current] : []),
        ...Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)),
      ];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  const phoneLinks = (cls: string) =>
    phones.map(({ number, place }) => (
      <a key={number} href={telHref(number)} className={cls}>
        <Phone aria-hidden="true" className="size-3.5 shrink-0" />
        <span>
          <span className="text-muted">{place}</span>{" "}
          <span className="font-data">{formatPhone(number)}</span>
        </span>
      </a>
    ));

  return (
    <>
      <aside aria-label="Contact" className="hidden border-b border-[color:var(--color-border)] bg-surface text-sm md:block">
        <Container className="flex h-10 items-center justify-between gap-6">
          {/* Both numbers on one line with a short hairline between them,
              the same pairing as the footer and contact blocks. */}
          <div className="flex items-center gap-5">
            {phoneLinks(
              "inline-flex min-h-[40px] items-center gap-2 text-text-2 underline-offset-4 hover:text-text hover:underline"
            ).flatMap((link, i) =>
              i === 0
                ? [link]
                : [<span key={`sep-${i}`} aria-hidden="true" className="h-4 w-px bg-[color:var(--color-border-strong)]" />, link]
            )}
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden text-muted lg:inline">A consultant replies within one business day</span>
            <a
              href={`mailto:${p.email}`}
              className="inline-flex min-h-[40px] items-center gap-2 text-text-2 underline-offset-4 hover:text-text hover:underline"
            >
              <Mail aria-hidden="true" className="size-3.5 shrink-0" />
              {p.email}
            </a>
          </div>
        </Container>
      </aside>

      <header ref={headerRef} className="sticky top-0 z-50">
        <div
          ref={barRef}
          className={cn(
            "border-b bg-bg transition-[border-color,box-shadow] duration-[var(--motion-base)]",
            scrolled || open ? "border-[color:var(--color-border)] shadow-1" : "border-transparent"
          )}
        >
          <Container className="flex h-[68px] items-center gap-6">
            <Logo />

            <nav aria-label="Primary" className="ml-6 hidden items-center gap-1 lg:flex xl:ml-10 xl:gap-2">
              {primaryNav.map((item) => {
                const Menu = NAV_MENUS[item.href];
                return Menu ? (
                  <Menu key={item.href} active={isActive(item.href)} />
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-[44px] items-center whitespace-nowrap rounded-sm px-3 text-sm transition-[background-color,color] duration-[var(--motion-fast)] xl:text-base",
                      isActive(item.href)
                        ? "bg-text/[0.06] text-text"
                        : "text-text-2 hover:bg-text/[0.06] hover:text-text"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="ml-auto flex items-center gap-2">
              <Button href={PRIMARY_CTA.href} size="sm" className="hidden whitespace-nowrap sm:inline-flex">
                {PRIMARY_CTA.label}
              </Button>
              {phones.length > 0 && (
                <div ref={callRef} className="relative md:hidden">
                  <button
                    ref={callTriggerRef}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setCallOpen((v) => !v);
                    }}
                    aria-expanded={callOpen}
                    aria-controls={callOpen ? "call-menu" : undefined}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-3 text-sm font-semibold text-text transition-[background-color,transform] duration-[var(--motion-fast)] hover:bg-text/[0.06] active:scale-[0.94] motion-reduce:active:scale-100"
                  >
                    <Phone aria-hidden="true" className="size-4" />
                    Call
                  </button>
                  {callOpen && (
                    <div
                      id="call-menu"
                      className="absolute -right-14 top-[calc(100%+12px)] z-50 w-[min(18rem,calc(100vw-40px))] rounded-md border border-[color:var(--color-border)] bg-bg p-2 shadow-3"
                    >
                      <ul aria-label="Call us">
                        {phones.map(({ number, place }) => (
                          <li key={number}>
                            <a
                              href={telHref(number)}
                              onClick={() => setCallOpen(false)}
                              className="flex min-h-[52px] items-center gap-3 rounded-sm px-3 text-base text-text hover:bg-text/[0.06]"
                            >
                              <Phone aria-hidden="true" className="size-4 shrink-0 text-muted" />
                              <span>
                                <span className="block text-sm text-muted">{place === "US" ? "United States" : "Lahore, Pakistan"}</span>
                                <span className="font-data">{formatPhone(number)}</span>
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              <button
                ref={triggerRef}
                type="button"
                onClick={() => {
                  setCallOpen(false);
                  setOpen((v) => !v);
                }}
                aria-expanded={open}
                aria-controls={open ? "mobile-menu" : undefined}
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid size-11 place-items-center rounded-sm text-text transition-[background-color,transform] duration-[var(--motion-fast)] hover:bg-text/[0.06] active:scale-[0.94] motion-reduce:active:scale-100 lg:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </Container>
        </div>

        {/* Rendered only while open, so nav links are never duplicated in
            the accessibility tree. Scrolls inside itself on short screens so
            the call buttons at its foot stay reachable. */}
        {open && (
          <div
            id="mobile-menu"
            ref={panelRef}
            className="max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain border-b border-[color:var(--color-border)] bg-bg shadow-2 lg:hidden"
          >
            <Container>
              <nav aria-label="Primary" className="flex flex-col py-3">
                <ul className="divide-y divide-[color:var(--color-border)]">
                  {primaryNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "flex min-h-[52px] items-center text-md transition-colors duration-[var(--motion-fast)]",
                          isActive(item.href) ? "font-semibold text-text" : "text-text-2 hover:text-text"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Button href={PRIMARY_CTA.href} size="lg" className="mt-4 w-full">
                  {PRIMARY_CTA.label}
                </Button>
                <Button href="/contact" size="lg" variant="secondary" className="mt-2 w-full">
                  Send a brief
                </Button>
                <div className="mb-3 mt-4 flex flex-col border-t border-[color:var(--color-border)] pt-2">
                  {phoneLinks("inline-flex min-h-[48px] items-center gap-3 text-base text-text")}
                </div>
              </nav>
            </Container>
          </div>
        )}
      </header>
    </>
  );
}
