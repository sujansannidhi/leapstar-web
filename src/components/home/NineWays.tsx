"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pathways } from "@/data/pathways";
import { StarStroke } from "@/components/brand/StarStroke";

gsap.registerPlugin(ScrollTrigger);

/**
 * "One mission. Nine ways to grow." The deck's ring-and-list layout, driven by scroll:
 * the section pins and each stretch of scrolling moves to the next pathway. The ring's
 * center shows the pathway's number and name, a colored arc fills around the ring with scroll
 * progress, and the active list row opens with its description.
 * Clicking a stop scrolls to it. Reduced motion or short screens: no pin, click to switch.
 */
const N = pathways.length;
const STEP = 360 / N;
const PER = 0.6; // viewport heights of scrolling per pathway
const C = 2 * Math.PI * 46;

const tone = (i: number) =>
  i < 3
    ? { dot: "bg-blue-600 text-white", soft: "bg-blue-600/10", ring: "ring-blue-600/25", stroke: "#1C78CC" }
    : i < 6
      ? { dot: "bg-teal-400 text-navy-900", soft: "bg-teal-400/15", ring: "ring-teal-400/35", stroke: "#11B8CA" }
      : { dot: "bg-green-500 text-navy-900", soft: "bg-green-500/15", ring: "ring-green-500/35", stroke: "#20B985" };
const num = (i: number) => String(i + 1).padStart(2, "0");

type ScrollWin = Window & { __lenis?: { scrollTo: (y: number, o?: { duration?: number }) => void } };

export function NineWays() {
  const root = useRef<HTMLElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [pinned, setPinned] = useState(false);

  // pop-in on first view
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // scroll-driven stepping
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      {
        desk: "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
        phone: "(max-width: 1023px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)",
      },
      () => {
        setPinned(true);
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: () => `+=${window.innerHeight * PER * N}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(N - 1, Math.floor(self.progress * N));
            setActive(i);
            if (arcRef.current) arcRef.current.style.strokeDasharray = `${self.progress * C} ${C}`;
          },
        });
        stRef.current = st;
        return () => {
          stRef.current = null;
          setPinned(false);
          if (arcRef.current) arcRef.current.style.strokeDasharray = "";
        };
      },
    );
    return () => mm.revert();
  }, []);

  const pick = (i: number) => {
    const st = stRef.current;
    if (!st) return setActive(i);
    const y = st.start + ((i + 0.5) / N) * (st.end - st.start);
    const w = window as ScrollWin;
    if (w.__lenis) w.__lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const p = pathways[active];
  const t = tone(active);
  const shown = seen;

  return (
    <section
      ref={root}
      aria-labelledby="nine-title"
      className={`page-x relative overflow-hidden bg-sky-50 ${pinned ? "flex h-[100svh] flex-col justify-center py-6 lg:py-10" : "section-y"}`}
    >
      {/* soft color wash that follows the active group */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 size-[620px] rounded-full blur-3xl transition-[background] duration-1000"
        style={{ background: `radial-gradient(circle, ${t.stroke}30, transparent 65%)` }}
      />

      <div className="relative mx-auto w-full max-w-[1360px]">
        <p className="label text-star-blue">What Leapstar is</p>
        <h2 id="nine-title" className={`mt-3 text-balance ${pinned ? "h1" : "display-l"}`}>
          Real mentors. Real-world skills.
        </h2>
        <p className="mt-3 font-display text-[15px] font-medium uppercase tracking-[.16em] text-ink-muted md:text-[18px]">
          One mission. Nine ways to grow.
        </p>

        <div className="mt-6 grid items-center gap-6 lg:mt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          {/* The ring */}
          <div className="relative mx-auto aspect-square w-full max-w-[min(500px,44svh)] lg:max-w-[min(480px,56svh)]">
            <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 -rotate-90">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#D3E1F1" strokeWidth="1.6" />
              <circle
                ref={arcRef}
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke={t.stroke}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray={pinned ? `0 ${C}` : `${((active + 1) / N) * C} ${C}`}
                className="transition-[stroke] duration-500"
              />
            </svg>

            {/* photo window */}
            <div
              className={`absolute inset-[17%] overflow-hidden rounded-full bg-navy-900 shadow-lift ring-8 ring-white transition-[scale,opacity] duration-700 ease-out ${
                shown ? "scale-100 opacity-100" : "scale-75 opacity-0"
              }`}
            >
              <StarStroke className="absolute inset-[14%] text-white/10" strokeWidth={30} />
              <div key={active} className="nine-cap absolute inset-[12%] flex flex-col items-center justify-center text-center text-white">
                <p className="font-display text-[clamp(56px,11vw,112px)] font-bold leading-none">{num(active)}</p>
                <p className="mt-3 max-w-[16ch] text-[clamp(13px,1.8vw,17px)] font-semibold leading-snug">{p.name}</p>
              </div>
            </div>

            {/* the nine stops */}
            {pathways.map((q, i) => {
              const a = (-90 + i * STEP) * (Math.PI / 180);
              const on = active === i;
              const done = i < active;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => pick(i)}
                  aria-label={`${num(i)}: ${q.name}`}
                  aria-pressed={on}
                  style={{
                    left: `${50 + 46 * Math.cos(a)}%`,
                    top: `${50 + 46 * Math.sin(a)}%`,
                    transitionDelay: shown && !on ? `${i * 60}ms` : "0ms",
                  }}
                  className={`absolute flex size-[15%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white font-display text-[clamp(15px,3vw,24px)] font-semibold shadow-md transition-[scale,opacity,filter] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:scale-110 ${tone(i).dot} ${
                    !shown ? "scale-0 opacity-0" : on ? `scale-[1.22] ring-8 ${tone(i).ring}` : "scale-100 opacity-100"
                  } ${shown && !on && !done && pinned ? "saturate-[.55]" : ""}`}
                >
                  {num(i)}
                </button>
              );
            })}
          </div>

          {/* Phones: the active pathway under the ring */}
          <div key={`m${active}`} className="nine-cap text-center lg:hidden">
            <p className="font-display text-[22px] font-semibold leading-tight">{p.name}</p>
            <p className="mx-auto mt-1.5 max-w-[34ch] text-[15px] text-ink-muted">{p.line}</p>
          </div>

          {/* Desktop: the list */}
          <div className="hidden lg:block">
            <div className="flex items-center justify-between gap-4">
              <p className="label text-star-blue">The Leapstar experience</p>
              <Link href="/pathways" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
                How each one works <ArrowRight aria-hidden size={16} />
              </Link>
            </div>
            <ol className="mt-3 grid gap-1">
              {pathways.map((q, i) => {
                const on = active === i;
                return (
                  <li
                    key={q.id}
                    style={{ transitionDelay: shown ? `${120 + i * 50}ms` : "0ms" }}
                    className={`transition-[opacity,translate] duration-500 ease-out ${shown ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}
                  >
                    <div className={`overflow-hidden rounded-md transition-colors duration-300 ${on ? tone(i).soft : "hover:bg-sky-100"}`}>
                      <button
                        type="button"
                        onClick={() => pick(i)}
                        aria-expanded={on}
                        className="flex min-h-12 w-full items-center gap-4 px-3 py-1.5 text-left"
                      >
                        <span
                          className={`flex h-8 w-12 shrink-0 items-center justify-center rounded-sm font-display text-[16px] font-semibold transition-transform duration-300 ${tone(i).dot} ${on ? "scale-110" : ""}`}
                        >
                          {num(i)}
                        </span>
                        <span className={`text-[18px] leading-snug transition-[font-weight] ${on ? "font-semibold" : ""}`}>{q.name}</span>
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden">
                          <p className="pr-4 pb-2.5 pl-[76px] text-[15px] text-ink-muted">{q.line}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* scroll hint while pinned */}
        {pinned ? (
          <p aria-hidden className={`mt-5 text-center text-[13px] font-semibold tracking-[.12em] text-ink-muted uppercase transition-opacity duration-500 lg:hidden ${active === N - 1 ? "opacity-0" : "opacity-100"}`}>
            Keep scrolling · {num(active)} / {num(N - 1)}
          </p>
        ) : null}
      </div>
    </section>
  );
}
