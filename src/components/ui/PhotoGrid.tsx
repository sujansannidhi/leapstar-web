"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import type { Photo } from "@/data/types";

type LenisWin = Window & { __lenis?: { stop: () => void; start: () => void } };

export interface GridPhoto extends Photo {
  /** Short line shown under the photo in the viewer, e.g. the session it came from. */
  credit?: string;
}

/**
 * Photo wall that opens a full-screen viewer. Columns keep each photo's own shape.
 * The viewer is a native <dialog>: Escape closes it, focus is trapped and returns
 * to the photo that opened it. Left and right arrow keys move between photos.
 */
export function PhotoGrid({ photos, columns = "columns-2 md:columns-3" }: { photos: GridPhoto[]; columns?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const n = photos.length;

  const open = (i: number) => {
    setAt(i);
    dialog.current?.showModal();
    (window as LenisWin).__lenis?.stop();
  };
  const step = useCallback((d: number) => setAt((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      setAt(null);
      (window as LenisWin).__lenis?.start();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("close", onClose);
    el.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const p = at === null ? null : photos[at];

  return (
    <>
      <ul className={`${columns} gap-4 [&>li]:mb-4`}>
        {photos.map((ph, i) => (
          <li key={ph.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block w-full overflow-hidden rounded-md bg-sky-100"
              aria-label={`Open photo: ${ph.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- natural aspect ratio is unknown at build time */}
              <img
                src={ph.src}
                alt={ph.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
              {ph.credit ? (
                <span className="pointer-events-none absolute inset-x-4 bottom-3 translate-y-2 text-left text-[13.5px] font-semibold text-white opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {ph.credit}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-navy-900/95 p-0 text-white backdrop:bg-navy-900/60 open:flex open:flex-col"
      >
        {p ? (
          <>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <p className="font-display text-[15px] font-medium tracking-[.12em] uppercase" aria-live="polite">
                {String((at ?? 0) + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label="Close photo viewer"
                className="flex size-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>
            <div className="relative min-h-0 flex-1 px-5">
              <Image key={p.src} src={p.src} alt={p.alt} fill sizes="100vw" className="lightbox-in object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white/10"
              >
                <ArrowLeft size={20} />
              </button>
              <p className="max-w-[70ch] text-center text-[14.5px] text-sky-100">
                {p.alt}
                {p.credit ? <span className="block text-[13px] text-sky-100/70">{p.credit}</span> : null}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white/10"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
