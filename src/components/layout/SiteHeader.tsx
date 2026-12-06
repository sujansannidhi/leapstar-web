"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { mainNav, site } from "@/data/site";
import { usePortal } from "@/lib/portal";

/** Pages whose first screen is dark, so the header starts in white. */
const DARK_TOP = new Set(["/", "/library"]);
const DARK_TOP_RE = /^\/speakers\/[^/]+$/;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const signedIn = Boolean(usePortal()?.student);
  const lastY = useRef(0);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      // hide on scroll down, show on scroll up; never hide near the top
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 320);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes (adjust state during render, no effect).
  const [routeSeen, setRouteSeen] = useState(pathname);
  if (routeSeen !== pathname) {
    setRouteSeen(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    sheet.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && sheet.current) {
        const f = sheet.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const btn = menuBtn.current;
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open]);

  const light = (DARK_TOP.has(pathname) || DARK_TOP_RE.test(pathname)) && !scrolled;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[80] -translate-y-24 rounded-md bg-navy-900 px-4 py-3 font-semibold text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-[transform,background-color,border-color] duration-300 ease-ui ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "border-b border-sky-200 bg-white/80 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"}`}
      >
        <div className={`page-x mx-auto flex max-w-[1500px] items-center justify-between gap-6 transition-[height] duration-300 ${scrolled ? "h-16" : "h-20 md:h-24"}`}>
          <Link href="/" aria-label="Leapstar home" className="shrink-0">
            <Logo tone={light ? "white" : "color"} size={scrolled ? 28 : 32} />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center px-3.5 text-[15px] font-medium transition-colors duration-200 after:absolute after:inset-x-3.5 after:bottom-2 after:h-[2px] after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-ui hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 ${
                      light ? "text-white" : "text-navy-900"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={signedIn ? site.dashboardUrl : site.portalUrl}
              className={`hidden min-h-11 items-center px-3 text-[15px] font-medium underline-offset-4 hover:underline sm:inline-flex ${light ? "text-white" : "text-navy-900"}`}
            >
              {signedIn ? "My dashboard" : "Sign in"}
            </Link>
            <Magnetic>
              <ButtonLink href="/#notify" variant={light ? "on-dark" : "primary"} size="sm" className="max-sm:hidden">
                Get notified
              </ButtonLink>
            </Magnetic>
            <button
              ref={menuBtn}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
              className={`inline-flex size-11 items-center justify-center rounded-md lg:hidden ${light ? "text-white" : "text-navy-900"}`}
            >
              <List size={28} aria-hidden />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          ref={sheet}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-dark fixed inset-0 z-[95] flex flex-col bg-navy-900 text-white page-x animate-[sheet-in_320ms_var(--ease-out)]"
        >
          <div className="flex h-20 items-center justify-between">
            <Logo tone="white" size={30} />
            <button type="button" onClick={() => setOpen(false)} className="inline-flex size-11 items-center justify-center rounded-md">
              <X size={28} aria-hidden />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex-1">
            <ul className="grid gap-1">
              {[{ label: "Home", href: "/" }, ...mainNav].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="block py-2 font-display text-[44px] font-semibold leading-tight">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={signedIn ? site.dashboardUrl : site.portalUrl} onClick={() => setOpen(false)} className="block py-2 font-display text-[44px] font-semibold leading-tight text-sky-100/80">
                  {signedIn ? "My dashboard" : "Sign in"}
                </Link>
              </li>
            </ul>
          </nav>
          <div className="grid gap-3 pb-10">
            <ButtonLink href="/#notify" variant="on-dark" full onClick={() => setOpen(false)}>
              Get notified
            </ButtonLink>
            <p className="text-center text-[14px] text-sky-100/80">
              {site.email} · {site.phone}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
