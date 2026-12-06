import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import type { Speaker } from "@/data/types";
import { SpeakerPhoto } from "@/components/ui/SpeakerPhoto";

/** Past speakers in one line: faces, names, one link to all of them. Used on the Events page. */
export function PastSpeakersStrip({ speakers }: { speakers: Speaker[] }) {
  return (
    <div>
      <ul className="-mx-[var(--page-x)] flex snap-x gap-4 overflow-x-auto px-[var(--page-x)] pb-4 [scrollbar-width:thin]">
        {speakers.map((s) => (
          <li key={s.id} className="w-[168px] shrink-0 snap-start">
            <Link href={`/speakers/${s.id}`} className="group block rounded-lg bg-white p-3 shadow-sm transition-[translate,box-shadow] duration-300 ease-ui hover:-translate-y-1 hover:shadow-md">
              <SpeakerPhoto speaker={s} shape="square" sizes="150px" className="aspect-square w-full rounded-md transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
              <span className="mt-3 block font-display text-[20px] leading-tight font-semibold">{s.name.replace(/,.*$/, "")}</span>
              <span className="mt-1 line-clamp-2 block text-[13px] leading-snug text-ink-muted">{s.org ?? s.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
        <Link href="/speakers" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
          Meet all {speakers.length} speakers <ArrowRight aria-hidden size={18} />
        </Link>
        <Link href="/events/archive" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
          Past sessions archive <ArrowRight aria-hidden size={18} />
        </Link>
      </div>
    </div>
  );
}
