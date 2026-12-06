"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Where an element sits on the page, ignoring any transforms on it or its parents. */
function pagePos(el: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x, y };
}
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const inOut = gsap.parseEase("power2.inOut");

/**
 * The badge that turns into the poster. On desktop the speaker badge hangs in the hero;
 * as the page scrolls it unclips from the lanyard, turns over, grows, and lands exactly
 * on the session poster in "What's coming up" ([data-poster-target]). Scrolling back up
 * reverses it. The layer sits above the page sections because the hero clips its contents.
 * Phones and reduced motion get the still badge inside the hero instead (see Hero).
 */
export function BadgeToPoster({ children }: { children: ReactNode }) {
  const mover = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mover.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const strap = el.querySelector<HTMLElement>("[data-badge-strap]");
      const flip = el.querySelector<HTMLElement>("[data-badge-flip]");
      const back = el.querySelector<HTMLElement>("[data-badge-back]");
      const target = document.querySelector<HTMLElement>("[data-poster-target]");
      if (!strap || !flip || !back || !target) return;

      let dx = 0;
      let dy = 0;
      let grow = 1;
      const measure = () => {
        const b = pagePos(flip);
        const t = pagePos(target);
        const ws = flip.offsetWidth;
        const wt = target.offsetWidth;
        dx = t.x + wt / 2 - (b.x + ws / 2);
        dy = t.y + target.offsetHeight / 2 - (b.y + flip.offsetHeight / 2);
        grow = wt / ws;
        // The poster side is laid out at its landing size and scaled down to the badge.
        gsap.set(back, { width: wt, x: 0, y: 0, xPercent: -50, yPercent: -50, rotationY: 180, scale: 1 / grow });
        // Done when the poster's top edge is just under the header.
        return Math.max(240, t.y - 112);
      };
      const apply = (p: number) => {
        const e = inOut(clamp01((p - 0.1) / 0.8));
        const off = clamp01((p - 0.01) / 0.09);
        gsap.set(el, { x: dx * e, y: dy * p });
        gsap.set(flip, { rotationY: 180 * e, scale: 1 + (grow - 1) * e });
        gsap.set(strap, { autoAlpha: 1 - off, y: -60 * off });
        const landed = p > 0.995;
        gsap.set(el, { autoAlpha: landed ? 0 : 1 });
        target.style.visibility = landed ? "" : "hidden";
      };

      const st = ScrollTrigger.create({
        start: 0,
        end: measure,
        invalidateOnRefresh: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      return () => {
        st.kill();
        target.style.visibility = "";
        gsap.set([el, flip, strap], { clearProps: "all" });
        gsap.set(back, { clearProps: "width,transform" });
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="page-x pointer-events-none absolute inset-x-0 top-0 z-20 hidden lg:motion-safe:block">
      <div className="relative mx-auto max-w-[1360px]">
        <div ref={mover} className="pointer-events-auto absolute top-0 left-[calc((100%-2rem)*6/11+4rem)] w-[330px] will-change-transform">
          {children}
        </div>
      </div>
    </div>
  );
}
