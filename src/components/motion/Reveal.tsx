"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Stagger direct children marked [data-reveal-item] by this many ms. */
  stagger?: number;
  id?: string;
}

/**
 * Fade + 24px rise, once, when the block enters the viewport.
 * Content is visible without JS (the hidden state only applies under html.js),
 * and reduced motion gets an opacity-only fade (see globals.css).
 */
export function Reveal({ children, as: Tag = "div", className = "", stagger = 70, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-reveal-item]");
    items.forEach((it, i) => it.style.setProperty("--reveal-delay", `${i * stagger}ms`));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("is-in");
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stagger]);

  return (
    <Tag ref={ref} id={id} data-reveal className={className}>
      {children}
    </Tag>
  );
}
