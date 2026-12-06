import type { Speaker } from "@/data/types";
import { SpeakerPhoto } from "@/components/ui/SpeakerPhoto";

/** Deck-derived speaker card: round headshot on a sky square, Oswald name, navy topic bar. */
export function SpeakerCard({ speaker }: { speaker: Speaker }) {
  return (
    <article className="relative flex w-[300px] shrink-0 flex-col rounded-lg bg-white p-4 shadow-sm">
      <div className="flex aspect-[5/4] items-center justify-center rounded-md bg-sky-100">
        <SpeakerPhoto speaker={speaker} className="aspect-square w-[62%] bg-white" />
      </div>
      <h3 className="mt-5 font-display text-[30px] font-semibold leading-none">{speaker.name}</h3>
      <p className="mt-2 text-[14.5px] leading-snug text-ink-muted">
        {speaker.title}
        {speaker.org ? `, ${speaker.org}` : ""}
      </p>
      <p className="mt-4 rounded-md border-l-[3px] border-star-blue bg-sky-100 px-4 py-3 text-[14px] font-semibold leading-snug text-navy-900">
        <span className="mr-2 font-display text-[12.5px] font-medium uppercase tracking-[.14em] text-blue-700">Topic</span>
        {speaker.topic}
      </p>
    </article>
  );
}
