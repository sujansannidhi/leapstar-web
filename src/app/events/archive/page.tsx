import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { ArchiveCard } from "@/components/events/ArchiveCard";
import { getSchedule } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Past sessions",
  description: "Every Leapstar mentorship session, field trip and club meet-up so far, and who students met at each one.",
};

export default async function ArchivePage() {
  const { past } = await getSchedule();
  const sessions = past.filter((e) => (e.kind ?? "mentorship") === "mentorship");
  const trips = past.filter((e) => e.kind === "field-trip" || e.kind === "club");

  return (
    <main>
      <PageHeader
        kicker="Archive"
        title="Past sessions"
        intro={`${sessions.length} mentorship sessions and ${trips.length} trips and club meet-ups so far. Leapstar students who attended can watch the recording from their dashboard.`}
      >
        <Link href="/events" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
          <ArrowLeft aria-hidden size={18} /> Upcoming sessions
        </Link>
      </PageHeader>

      <section aria-labelledby="sessions-title" className="page-x bg-sky-100 py-16 md:py-24">
        <div className="mx-auto max-w-[1360px]">
          <h2 id="sessions-title" className="h1">
            Mentorship sessions
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sessions.map((e) => (
              <li key={e.id} className="flex">
                <ArchiveCard event={e} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {trips.length ? (
        <section aria-labelledby="trips-title" className="page-x bg-sky-50 py-16 md:py-24">
          <div className="mx-auto max-w-[1360px]">
            <h2 id="trips-title" className="h1">
              Field trips and clubs
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {trips.map((e) => (
                <li key={e.id} className="flex">
                  <ArchiveCard event={e} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ClosingCta
        title="The next one is the one that counts."
        line="See who is speaking next and ask for a spot."
        href="/events"
        cta="See upcoming sessions"
        secondary={{ href: "/speakers", label: "Meet the speakers" }}
      />
    </main>
  );
}
