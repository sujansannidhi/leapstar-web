"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { StarStroke } from "@/components/brand/StarStroke";

let firstMount = true;

/**
 * Page transition: on client navigation a navy panel with the star covers the
 * page and wipes up off it (about 0.55s). Skipped on the first load (the star
 * intro covers that) and for reduced motion.
 */
export default function Template({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (firstMount) {
      // Deferred so React's dev double-invoke of effects still counts as the first load.
      window.setTimeout(() => (firstMount = false), 0);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-wiping");
    const done = () => setGone(true);
    el.addEventListener("animationend", done, { once: true });
    return () => el.removeEventListener("animationend", done);
  }, []);

  return (
    <>
      {gone ? null : <div ref={panel} aria-hidden className="page-wipe pointer-events-none fixed inset-0 z-[90] hidden place-items-center bg-navy-900">
        <StarStroke className="w-20 text-white" strokeWidth={36} />
      </div>}
      {children}
    </>
  );
}
