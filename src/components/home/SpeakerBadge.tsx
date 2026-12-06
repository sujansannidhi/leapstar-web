import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SpeakerPhoto } from "@/components/ui/SpeakerPhoto";
import { StarStroke } from "@/components/brand/StarStroke";
import type { EventView } from "@/lib/schedule";

/** "Christyl C. Johnson, Ph.D." -> "Christyl C. Johnson" for the big name. */
const shortName = (name: string) => name.replace(/,.*$/, "");

interface Props {
  next: EventView;
  /** Logo of the speaker's organization. */
  logo?: { src: string; name: string };
  /** What is on the other side when the badge turns over (the session poster). */
  back?: ReactNode;
}

/**
 * The next speaker's badge, drawn as the real object: a woven Leapstar lanyard, a metal
 * clip, a clear vinyl sleeve and the printed insert with a tear-off stub for the date.
 * Everything on the insert comes from the next session, so it never goes out of date.
 * The data-badge-* hooks are used by BadgeToPoster for the scroll animation.
 */
export function SpeakerBadge({ next, logo, back }: Props) {
  const who = next.speakers.slice(0, 2);
  const upcoming = next.status !== "past";
  return (
    <div className="badge-swing flex flex-col items-center">
      <div data-badge-strap aria-hidden className="relative z-10 flex flex-col items-center">
        <div className="badge-strap flex h-24 w-[58px] flex-col items-center justify-end gap-5 overflow-hidden pb-5 lg:h-[clamp(84px,13svh,180px)]">
          {Array.from({ length: 5 }, (_, i) => (
            <StarStroke key={i} className="w-9 shrink-0 text-white/90" strokeWidth={58} />
          ))}
        </div>
        {/* the end of the strap, folded over and stitched */}
        <div className="badge-strap -mt-px h-9 w-[50px] rounded-b-[5px] shadow-[inset_0_7px_6px_-4px_rgb(4_14_40/.5)]">
          <div className="mx-1.5 mt-2 border-t border-dashed border-white/35" />
        </div>
        {/* split ring and clip */}
        <div className="-mt-3 size-9 rounded-full border-[3.5px] border-[#c9ced6] shadow-[0_1px_2px_rgb(4_14_30/.5)]" />
        <div className="badge-metal -mt-5 -mb-9 h-[60px] w-[30px] rounded-[4px] shadow-[0_2px_4px_rgb(4_14_30/.45),inset_0_0_0_1px_rgb(255_255_255/.35)]">
          <div className="mx-auto mt-3 size-2 rounded-full bg-[#8b9099] shadow-[inset_0_1px_1px_rgb(0_0_0/.35)]" />
        </div>
      </div>

      <div className="w-full [perspective:1600px]">
        <div data-badge-flip className="relative [transform-style:preserve-3d]">
          <Link
            data-badge-front
            href={`/events/${next.id}`}
            className="badge-sleeve relative block rounded-[20px] px-3 pt-12 pb-3.5 text-navy-900 [backface-visibility:hidden]"
          >
            {/* the punched slot the clip goes through */}
            <span aria-hidden className="absolute top-4 left-1/2 h-3.5 w-16 -translate-x-1/2 rounded-full bg-navy-900 shadow-[inset_0_0_0_1.5px_rgb(255_255_255/.55)]" />
            <span className="block overflow-hidden rounded-[9px] bg-[#f4f5f7] shadow-[0_1px_3px_rgb(4_14_30/.35)]">
              <span className="flex items-start justify-between px-5 pt-4">
                <Image src="/brand/logo-full.png" alt="Leapstar, Building Great Mindsets" width={600} height={423} sizes="80px" className="h-[46px] w-auto" />
                <span className="pt-2 font-display text-[17px] leading-none font-semibold tracking-[.14em] text-[#27457c] uppercase">Speaker</span>
              </span>
              <span className="mx-5 mt-3 flex h-[128px] items-center justify-center rounded-md bg-[#dde5ef]">
                <span className="flex -space-x-6">
                  {who.map((sp) => (
                    <SpeakerPhoto key={sp.id} speaker={sp} sizes="120px" priority className="size-[104px] border-[3px] border-[#f4f5f7]" />
                  ))}
                </span>
              </span>
              <span className="block px-5 pt-4 pb-4">
                <span className="block font-display text-[35px] leading-[.97] font-bold text-balance uppercase">
                  {who.length ? who.map((sp) => shortName(sp.name)).join(" & ") : next.title}
                </span>
                <span className="mt-2.5 flex items-center justify-between gap-4">
                  <span className="text-[14.5px] leading-snug text-ink-muted">
                    {who[0] ? `${who[0].title}${who[0].org ? `, ${who[0].org}` : ""}` : null}
                  </span>
                  {logo ? (
                    <Image src={logo.src} alt={logo.name} width={120} height={48} unoptimized={logo.src.endsWith(".svg")} className="h-6 w-auto max-w-[100px] shrink-0 object-contain" />
                  ) : null}
                </span>
              </span>
              {/* tear-off stub */}
              <span className="relative block border-t-2 border-dotted border-[#c3cfe0] px-5 pt-3 pb-4">
                <span aria-hidden className="absolute -top-[9px] -left-[9px] size-[18px] rounded-full bg-navy-900" />
                <span aria-hidden className="absolute -top-[9px] -right-[9px] size-[18px] rounded-full bg-navy-900" />
                <span className="block font-display text-[14px] leading-none font-medium tracking-[.16em] text-ink-muted uppercase">{upcoming ? "Next session" : "Latest session"}</span>
                <span className="mt-2 block text-[15px] leading-snug font-semibold">{upcoming ? `${next.date.long}, ${next.date.time}` : next.title}</span>
              </span>
            </span>
          </Link>
          {back ? (
            <div
              data-badge-back
              aria-hidden
              className="absolute top-1/2 left-1/2 w-full [backface-visibility:hidden]"
              style={{ transform: "translate(-50%, -50%) rotateY(180deg)" }}
            >
              {back}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
