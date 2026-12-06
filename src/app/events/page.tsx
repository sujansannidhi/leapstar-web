import type { Metadata } from "next";
import { ArrowRight, CalendarPlus } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { EventPass } from "@/components/events/EventPass";
import { EmptyPass } from "@/components/events/EmptyPass";
import Link from "next/link";
import { ArchiveCard } from "@/components/events/ArchiveCard";
import { ButtonLink } from "@/components/ui/Button";
import { getSchedule } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming Leapstar mentorship sessions in Frisco, Texas: the speaker, the date, the grades and how to get a spot.",
};

export default async function EventsPage() {
  const { upcoming, past } = await getSchedule();
  const sessions = past.filter((e) => (e.kind ?? "mentorship") === "mentorship");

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
              Past mentorship sessions
            </h2>
            <p className="max-w-[60ch] text-ink-muted">
              Every session Leapstar students have had so far. Open one to see who spoke and what it was about.
            </p>
          </Reveal>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sessions.map((e) => (
              <li key={e.id} className="flex">
                <ArchiveCard event={e} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <Link href="/events/archive" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
              Field trips and clubs <ArrowRight aria-hidden size={18} />
            </Link>
            <Link href="/speakers" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
              Meet the speakers <ArrowRight aria-hidden size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
