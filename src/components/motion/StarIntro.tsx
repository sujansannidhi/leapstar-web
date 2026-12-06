"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { StarStroke } from "@/components/brand/StarStroke";

const KEY = "ls-intro-seen";

/**
 * First visit per session: the star draws itself (CSS, starts before hydration),
 * then leaps into the header logo and the curtain lifts. About 1.1s, skippable
 * by click, key or scroll. Never shown with reduced motion (gated by the inline
 * script in layout.tsx, which only adds html.intro when it should play).
 */
export function StarIntro() {
  const root = useRef<HTMLDivElement>(null);
  const star = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro")) return;
    sessionStorage.setItem(KEY, "1");
    const el = root.current;
    const s = star.current;
    if (!el || !s) return;

    const finish = () => {
      html.classList.remove("intro");
      setDone(true);
    };

    const target = document.querySelector<HTMLElement>("[data-logo-star]");
    const tl = gsap.timeline({ delay: 0.62, onComplete: finish });
    if (target) {
      const a = s.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      tl.to(s, {
        x: b.left + b.width / 2 - (a.left + a.width / 2),
        y: b.top + b.height / 2 - (a.top + a.height / 2),
        scale: b.width / a.width,
        duration: 0.5,
        ease: "expo.inOut",
      });
    }
    tl.to(el, { autoAlpha: 0, duration: 0.28, ease: "power2.out" }, "-=0.18");

    const skip = () => tl.progress(1);
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchstart", skip, { once: true, passive: true });
    el.addEventListener("click", skip, { once: true });
    return () => {
      tl.kill();
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, []);

  if (done) return null;
  return (
    <div ref={root} id="star-intro" aria-hidden className="fixed inset-0 z-[100] grid place-items-center bg-sky-50">
      <div ref={star} className="w-[min(34vw,180px)] origin-center text-star-blue">
        <StarStroke draw strokeWidth={34} />
      </div>
    </div>
  );
}

/** Inline, pre-paint: decide whether the intro plays, and mark JS as available. */
export const introScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('${KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro')}}catch(e){}})();`;
