import Link from "next/link";
import type { Speaker } from "@/data/types";
import { SpeakerPhoto } from "@/components/ui/SpeakerPhoto";

function BioLink({ s }: { s: Speaker }) {
  return (
    <Link href={`/speakers/${s.id}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
      Read the bio<span className="sr-only">: {s.name}</span>
    </Link>
  );
}

function Topic({ topic }: { topic: string }) {
  return (
    <p className="mt-4 w-fit rounded-md border-l-[3px] border-star-blue bg-sky-100 px-4 py-3 text-[14.5px] font-semibold leading-snug text-navy-900">
      <span className="mr-2 font-display text-[12.5px] font-medium uppercase tracking-[.14em] text-blue-700">Topic</span>
      {topic}
    </p>
  );
}

/**
 * Who's speaking. 1 speaker = large headshot. 2 = two equal halves, stacked on
 * phones. 3+ = "Panel" with a row of round headshots.
 */
export function SpeakerStrip({ speakers }: { speakers: Speaker[] }) {
  if (speakers.length === 0) return null;

  if (speakers.length === 1) {
    const s = speakers[0];
    return (
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-14">
        <div className="flex aspect-square w-full max-w-[400px] items-center justify-center rounded-lg bg-sky-100 p-[12%]">
          <SpeakerPhoto speaker={s} className="aspect-square w-full bg-white" />
        </div>
        <div>
          <p className="display-l">{s.name}</p>
          <p className="body-l mt-6 text-ink-muted">
            {s.title}
            {s.org ? `, ${s.org}` : ""}
          </p>
          <Topic topic={s.topic} />
          <BioLink s={s} />
        </div>
      </div>
    );
  }

  if (speakers.length === 2) {
    return (
      <ul className="grid gap-8 md:grid-cols-2">
        {speakers.map((s) => (
          <li key={s.id}>
            <div className="flex aspect-[5/4] items-center justify-center rounded-lg bg-sky-100">
              <SpeakerPhoto speaker={s} className="aspect-square w-[58%] bg-white" />
            </div>
            <p className="h1 mt-6">{s.name}</p>
            <p className="mt-2 text-ink-muted">
              {s.title}
              {s.org ? `, ${s.org}` : ""}
            </p>
            <Topic topic={s.topic} />
            <BioLink s={s} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div>
      <p className="label text-star-blue">Panel</p>
      <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {speakers.map((s) => (
          <li key={s.id} className="grid content-start gap-3">
            <SpeakerPhoto speaker={s} className="aspect-square w-36 bg-sky-100" />
            <p className="h3">{s.name}</p>
            <p className="text-[15px] text-ink-muted">
              {s.title}
              {s.org ? `, ${s.org}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
