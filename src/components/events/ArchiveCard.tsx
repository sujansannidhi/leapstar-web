import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import type { EventView } from "@/lib/schedule";
import { PosterArt } from "./PosterArt";

/**
 * A past session. Every card is the same: the coded flyer, the title, who spoke.
 * No dates: a past session's date tells a visitor nothing.
 */
export function ArchiveCard({ event }: { event: EventView }) {
  const who = event.speakers.map((s) => s.name).join(" & ");
  return (
    <article className="group relative flex w-full flex-col rounded-lg bg-white p-3 shadow-sm transition-[box-shadow,translate] duration-300 ease-ui hover:-translate-y-1 hover:shadow-md">
      <PosterArt event={event} coded />
      <div className="flex flex-1 flex-col gap-1.5 px-2 pt-5 pb-3">
        <h3 className="h3 text-balance">
          <Link
            href={`/events/${event.id}`}
            className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-star-blue"
          >
            {event.flyerCopy.headline.replace(/\.$/, "")}
          </Link>
        </h3>
        <p className="text-[15px] text-ink-muted">{who || event.flyerCopy.series}</p>
        <span aria-hidden className="mt-auto flex items-center gap-2 pt-3 text-[15px] font-semibold text-blue-700">
          About this session <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
