"use client";

import { useEffect, useState } from "react";

/**
 * Phone-only bar with the page's one primary action. Hidden while the target
 * section (#signup) or the top call to action ([data-hero-cta]) is on screen.
 */
export function StickyAction({ label, href = "#signup" }: { label: string; href?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = [document.querySelector(href), document.querySelector("[data-hero-cta]")].filter(
      (x): x is Element => x !== null,
    );
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) visible.set(e.target, e.isIntersecting);
      setShow(![...visible.values()].some(Boolean));
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [href]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[60] border-t border-sky-200 bg-white/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur md:hidden transition-[transform,opacity] duration-300 ease-ui ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      aria-hidden={!show}
    >
      <a
        href={href}
        tabIndex={show ? 0 : -1}
        className="flex min-h-12 w-full items-center justify-center rounded-md bg-blue-600 px-6 font-semibold text-white active:scale-[.97] active:bg-blue-700"
      >
        {label}
      </a>
    </div>
  );
}
