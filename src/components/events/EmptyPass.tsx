import { StarStroke } from "@/components/brand/StarStroke";
import { NotifyForm } from "./NotifyForm";

/** Shown when nothing is scheduled. Never an empty box. */
export function EmptyPass() {
  return (
    <section aria-labelledby="empty-pass-title" className="grid overflow-visible rounded-lg bg-white shadow-md md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="p-3 md:p-4">
        <div className="@container relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xs bg-sky-100 p-[7cqi] max-md:aspect-[16/10]">
          <StarStroke className="absolute -top-[6cqi] -right-[10cqi] w-[80cqi] text-sky-200" strokeWidth={30} />
          <p className="relative font-display text-[15cqi] font-bold uppercase leading-[.88] text-navy-900">
            Next
            <br />
            session
            <br />
            soon
          </p>
        </div>
      </div>
      <div className="perf flex flex-col justify-center gap-6 p-6 md:p-10">
        <h3 id="empty-pass-title" className="h2">
          Next session announced soon
        </h3>
        <p className="max-w-[52ch] text-ink-muted">
          Most sessions are by invitation. Leave your email and you&rsquo;ll get the
          date, the speaker and how to get a spot as soon as we announce it.
        </p>
        <NotifyForm idPrefix="empty" />
      </div>
    </section>
  );
}
