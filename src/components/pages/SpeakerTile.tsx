import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import type { Speaker } from "@/data/types";
import { SpeakerPhoto } from "@/components/ui/SpeakerPhoto";

/**
 * Fluid-width speaker tile for grids (SpeakerCard is the fixed-width marquee version).
 * `feature` lays the headshot beside the text for the lead tile of a group.
 */
export function SpeakerTile({ speaker, feature }: { speaker: Speaker; feature?: boolean }) {
  return (
    <article
      className={`group relative flex rounded-lg bg-white p-4 shadow-sm transition-[transform,box-shadow] duration-300 ease-ui hover:-translate-y-1 hover:shadow-md ${
        feature ? "flex-col gap-6 sm:flex-row sm:items-stretch" : "flex-col"
      }`}
    >
      <div className={`flex items-center justify-center rounded-md bg-sky-100 ${feature ? "aspect-square sm:w-[44%]" : "aspect-[5/4]"}`}>
        <SpeakerPhoto speaker={speaker} className="aspect-square w-[62%] bg-white transition-transform duration-500 ease-out group-hover:scale-[1.06]" />
      </div>
      <div className={`flex flex-1 flex-col ${feature ? "sm:py-4 sm:pr-4" : ""}`}>
        <h3 className={`font-display font-semibold leading-none ${feature ? "mt-1 text-[clamp(34px,3.4vw,48px)]" : "mt-5 text-[30px]"}`}>
          <Link href={`/speakers/${speaker.id}`} className="after:absolute after:inset-0 after:rounded-lg">
            {speaker.name}
          </Link>
        </h3>
        <p className="mt-2 text-[14.5px] leading-snug text-ink-muted">
          {speaker.title}
          {speaker.org ? `, ${speaker.org}` : ""}
        </p>
        {speaker.takeaway ? <p className="mt-3 text-[14.5px] font-semibold text-star-blue">{speaker.takeaway}</p> : null}
        <p className="mt-auto pt-4">
          <span className="block rounded-md border-l-[3px] border-star-blue bg-sky-100 px-4 py-3 text-[14px] font-semibold leading-snug text-navy-900">
            <span className="mr-2 font-display text-[12.5px] font-medium uppercase tracking-[.14em] text-blue-700">Topic</span>
            {speaker.topic}
          </span>
          <span aria-hidden className="mt-4 flex items-center gap-2 text-[15px] font-semibold text-blue-700">
            Read the bio <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </p>
      </div>
    </article>
  );
}
