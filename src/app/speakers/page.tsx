import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { SpeakerTile } from "@/components/pages/SpeakerTile";
import { getSpeakerLists } from "@/lib/speakers";

export const metadata: Metadata = {
  title: "Speakers",
  description:
    "The police chief, fire battalion chief, NASA leader, founders, doctors and finance professionals who have met Leapstar students in Frisco, Texas.",
};

/** Every speaker in one list, newest first. No categories: a student scans faces and names. */
export default async function SpeakersPage() {
  const { upcoming, past, upcomingIds } = await getSpeakerLists();
  const all = [...upcoming, ...past];
  return (
    <main>
      <PageHeader
        kicker="Speakers"
        title={`${all.length} professionals. One room of students at a time.`}
        intro="Everyone who has spoken at a Leapstar session, newest first. Open a profile to read a short bio before you write your questions."
      />
      <section aria-label="All speakers" className="page-x bg-sky-50 pb-20 md:pb-28">
        <Reveal as="ul" className="mx-auto grid max-w-[1360px] gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" stagger={40}>
          {all.map((s) => (
            <li key={s.id} data-reveal-item className="relative">
              {upcomingIds.has(s.id) ? (
                <span className="absolute top-4 left-4 z-10 rounded-sm bg-navy-900 px-2.5 py-1 text-[12.5px] font-semibold text-white">Speaking next</span>
              ) : null}
              <SpeakerTile speaker={s} />
            </li>
          ))}
        </Reveal>
        <div className="mx-auto mt-12 max-w-[1360px] border-t border-sky-200 pt-8">
          <Link href="/events" className="inline-flex min-h-11 items-center gap-2 text-[17px] font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
            See the next session <ArrowRight aria-hidden size={18} />
          </Link>
        </div>
      </section>
      <ClosingCta
        title="Your job is somebody's future."
        line="Speak at a session or host students at your office. We handle the room, the students and the questions."
        href="/speak"
        cta="Speak with us"
        secondary={{ href: "/speak#partner", label: "Partner with us" }}
      />
    </main>
  );
}
