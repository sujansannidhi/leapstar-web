import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { PersonCard } from "@/components/pages/PersonCard";
import { Section } from "@/components/pages/Section";
import { board, leadership } from "@/data/people";
import { stats } from "@/data/stats";

export const metadata: Metadata = {
  title: "About Leapstar",
  description:
    "Leapstar is a student mentorship nonprofit in Frisco, Texas, started in December 2024. Meet the leadership team and board.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        kicker="About"
        title="The bridge between the classroom and the people who do the jobs."
        intro="Leapstar is a student mentorship nonprofit in Frisco, Texas. Since December 2024 it has brought students in grades 3–12, and college students, face to face with a police chief, a fire battalion chief, a NASA leader, founders and a wealth manager."
      />

      <Section id="story" title="Why Leapstar exists" split>
        <div className="body-l grid max-w-[60ch] gap-6">
          <p>
            A student can read about a job for years and never meet anyone who does it. Leapstar puts that person in the room:
            Chief David Shilson of the Frisco Police Department on stress and resilience, Battalion Chief Kevin Haines of Frisco
            Fire on teamwork, Christyl C. Johnson, Ph.D., formerly of NASA, on space and innovation.
          </p>
          <p>
            Most sessions happen in Frisco, Texas, and most are by invitation. Students also read and discuss books in the
            Book Reading Club, build communication skills in the Networking Club and go on field trips to UT Austin, AT&amp;T Stadium,
            McDonald&rsquo;s and UBS.
          </p>
          <p className="text-ink-muted">[STORY NEEDED: 2–3 sentences from Kiran on how and why Leapstar started.]</p>
        </div>
      </Section>

      <section aria-labelledby="about-stats" className="on-dark page-x relative overflow-hidden bg-navy-900 py-24 text-white md:py-32">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_90%_at_100%_0%,rgb(61_113_173/.35),transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-[1360px]">
          <h2 id="about-stats" className="label text-teal-400" data-reveal-item>
            Since {stats.since}
          </h2>
          <dl className="mt-10 grid gap-12 md:grid-cols-3">
            {stats.items.map((s) => (
              <div key={s.id} className="flex flex-col border-t border-white/15 pt-6" data-reveal-item>
                <dt className="order-2 mt-4 text-[17px] text-sky-100">{s.label}</dt>
                <dd className="stat order-1">
                  {s.value}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-[13px] text-sky-100/70" data-reveal-item>
            As of {stats.asOf}.
          </p>
        </Reveal>
      </section>

      <Section id="leadership" tone="white" title="Team" intro="The people who plan the sessions, book the speakers and run each one.">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {leadership.map((p) => (
            <PersonCard key={p.id} person={p} />
          ))}
        </div>
      </Section>

      <Section id="board" title="Board of directors">
        <div className="grid gap-4 sm:grid-cols-2">
          {board.map((p) => (
            <PersonCard key={p.id} person={p} size="sm" />
          ))}
        </div>
      </Section>

      <ClosingCta
        title="Come see a session for yourself."
        line="See who's coming to Frisco next and the grades each session is for."
        href="/events"
        cta="See upcoming events"
        secondary={{ href: "/contact", label: "Contact us" }}
      />
    </main>
  );
}
