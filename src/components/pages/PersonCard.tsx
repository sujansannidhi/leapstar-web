import type { Person } from "@/data/people";
import { Media } from "@/components/ui/Media";

/** Leadership (large, with bio) or board (compact). Role emails only; never personal contact details. */
export function PersonCard({ person, size = "lg" }: { person: Person; size?: "lg" | "sm" }) {
  if (size === "sm") {
    return (
      <article className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm">
        <Media media={person.headshot} round compact className="size-20 shrink-0" />
        <div>
          <h3 className="font-display text-[24px] font-semibold leading-tight">{person.name}</h3>
          <p className="mt-1 text-[14.5px] leading-snug text-ink-muted">{person.role}</p>
        </div>
      </article>
    );
  }
  return (
    <article className="flex flex-col">
      <div className="flex aspect-[4/5] items-center justify-center rounded-lg bg-sky-100">
        <Media media={person.headshot} className="size-full rounded-lg bg-sky-100" />
      </div>
      <h3 className="mt-6 font-display text-[32px] font-semibold leading-none">{person.name}</h3>
      <p className="mt-2 font-semibold text-star-blue">{person.role}</p>
      {person.bio ? <p className="mt-4 max-w-[46ch] text-[15.5px] text-ink-muted">{person.bio}</p> : null}
      {person.email ? <p className="mt-4 text-[14px] font-semibold text-blue-700">{person.email}</p> : null}
    </article>
  );
}
