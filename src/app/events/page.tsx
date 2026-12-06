import type { Metadata } from "next";
import { CalendarPlus } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { EventPass } from "@/components/events/EventPass";
import { EmptyPass } from "@/components/events/EmptyPass";
import { ButtonLink } from "@/components/ui/Button";
import { getSchedule } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming Leapstar mentorship sessions in Frisco, Texas: the speaker, the date, the grades and how to get a spot.",
};

export default async function EventsPage() {
  const { upcoming } = await getSchedule();

  return (
    <main>
      <PageHeader
        kicker="Events"
        title="Mentorship sessions with the people who do the jobs"
        intro={
          <p>
            Most sessions are in Frisco, Texas, and most are by invitation. Each one puts students in a room with a
            professional who answers their questions.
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

    </main>
  );
}
