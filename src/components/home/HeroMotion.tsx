"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

/**
 * Hero choreography: headline lines rise out of a mask one by one, the flyer
 * fan settles into place and drifts with scroll. Waits for the star intro to
 * finish on first visit. Reduced motion: nothing moves.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const h1 = el.querySelector<HTMLElement>("[data-hero-title]");
    const media = el.querySelector<HTMLElement>("[data-hero-media]");
    const rest = el.querySelectorAll<HTMLElement>("[data-hero-rest]");
    const introPlaying = document.documentElement.classList.contains("intro");

    const ctx = gsap.context(() => {
      let split: SplitText | undefined;
      const tl = gsap.timeline({ delay: introPlaying ? 1.05 : 0.1 });
      if (media) {
        // the flyer fan settles into place, then drifts a little with scroll
        tl.from(media.children, { y: 60, rotate: 6, opacity: 0, duration: 1.1, ease: "expo.out" }, 0.1);
        gsap.to(media, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      }
      if (h1) {
        split = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "hero-line" });
        tl.from(split.lines, { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.09 }, 0.05);
      }
      // Buttons and ticker are never hidden: they only get a short settle, starting from visible.
      if (rest.length) tl.from(rest, { y: 14, duration: 0.6, ease: "quart.out", stagger: 0.06 }, 0.35);
      return () => split?.revert();
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
