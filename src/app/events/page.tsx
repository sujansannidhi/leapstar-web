import type { Metadata } from "next";
import { CalendarPlus } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { EventPass } from "@/components/events/EventPass";
import { EmptyPass } from "@/components/events/EmptyPass";
import { PastSpeakersStrip } from "@/components/events/PastSpeakersStrip";
import { ButtonLink } from "@/components/ui/Button";
import { getSchedule } from "@/lib/schedule";
import { getSpeakerLists } from "@/lib/speakers";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming Leapstar mentorship sessions in Frisco, Texas: the speaker, the date, the grades and how to get a spot.",
};

export default async function EventsPage() {
  const [{ upcoming }, { past: pastSpeakers }] = await Promise.all([getSchedule(), getSpeakerLists()]);

  return (
    <main>
      <PageHeader
        kicker="Events"
        title="Mentorship sessions with the people who do the jobs"
        intro={
          <p>
            Most sessions are in Frisco, Texas, and most are by invitation. Each one puts students in a room with a
            professional who answers their questions: a police chief, a NASA leader, a founder.
          </p>
        }
      >
        <ButtonLink href="/calendar.ics" variant="secondary" icon={<CalendarPlus aria-hidden size={20} />} prefetch={false}>
          Subscribe to the calendar
        </ButtonLink>
      </PageHeader>

      <section aria-labelledby="upcoming-title" className="page-x section-y">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 md:mb-14">
            <h2 id="upcoming-title" className="h1">
              {upcoming.length === 1 ? "Next session" : "Upcoming sessions"}
            </h2>
            {upcoming.length ? (
              <p className="text-[15px] text-ink-muted">
                {upcoming.length} {upcoming.length === 1 ? "session" : "sessions"} scheduled
              </p>
            ) : null}
          </div>
          {upcoming.length ? (
            <div className="grid gap-14">
              {upcoming.map((e, i) => (
                <EventPass key={e.id} event={e} priority={i === 0} />
              ))}
            </div>
          ) : (
            <EmptyPass />
          )}
        </div>
      </section>

      <section id="past" aria-labelledby="past-title" className="page-x section-y scroll-mt-24 bg-sky-100">
        <div className="mx-auto max-w-[1360px]">
          <Reveal className="mb-10 grid gap-4 md:mb-12">
            <h2 id="past-title" className="h1">
              Past speakers
            </h2>
            <p className="max-w-[60ch] text-ink-muted">
              Everyone Leapstar students have met so far. Open a speaker to read their bio before you write your questions.
            </p>
          </Reveal>
          <PastSpeakersStrip speakers={pastSpeakers} />
        </div>
      </section>
    </main>
  );
}
