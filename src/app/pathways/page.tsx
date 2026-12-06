import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { Section } from "@/components/pages/Section";
import { pathways } from "@/data/pathways";
import { clubs, fieldTrips, gradeBands } from "@/data/programs";

export const metadata: Metadata = {
  title: "Nine ways to grow",
  description:
    "Leapstar's nine pathways: expert coaching, one-on-one mentorship, class discussions, a book club, projects, a networking club, field trips and speaking events, for grades 3–12 and college.",
};

export default function PathwaysPage() {
  return (
    <main>
      <PageHeader
        kicker="Pathways"
        title="One mission. Nine ways to grow."
        intro="Every Leapstar session fits one of these nine pathways. Some happen in a room in Frisco, some at home with family, some on a field trip to Austin."
      />

      {/* TODO(content): the nine names are Leapstar's. The one-line descriptions under them are filler until Kieran sends the real copy (src/data/pathways.ts). */}
      <section aria-labelledby="nine-title" className="page-x section-y bg-sky-50">
        <h2 id="nine-title" className="sr-only">
          The nine pathways
        </h2>
        <Reveal as="ol" className="mx-auto grid max-w-[1360px] border-t border-sky-200 md:grid-cols-3" stagger={60}>
          {pathways.map((p, i) => (
            <li
              key={p.id}
              id={p.id}
              data-reveal-item
              className="group grid scroll-mt-24 content-start gap-4 border-b border-sky-200 py-9 md:px-8 md:[&:nth-child(3n+1)]:pl-0 md:[&:nth-child(3n)]:pr-0 md:[&:not(:nth-child(3n))]:border-r"
            >
              <span className="font-display text-[64px] font-bold leading-none text-sky-200 transition-colors duration-300 group-hover:text-star-blue" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="h3">{p.name}</h3>
              <p className="max-w-[38ch] text-ink-muted">{p.line}</p>
            </li>
          ))}
        </Reveal>
      </section>

      <Section id="grades" tone="white" title="Who it's for" intro="Leapstar serves four groups of students, from third grade through college.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gradeBands.map((g) => (
            <li key={g.id} className="flex flex-col rounded-lg bg-sky-50 p-6">
              <span className="self-start rounded-sm bg-teal-50 px-2.5 py-1 text-[13px] font-semibold text-teal-700">{g.grades}</span>
              <h3 className="mt-8 font-display text-[34px] font-semibold leading-none">{g.name}</h3>
              <p className="mt-3 text-ink-muted">{g.line}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="clubs" title="Two clubs">
        <div className="grid gap-10">
          {clubs.map((c) => (
            <article key={c.id} className="border-l-[3px] border-star-blue pl-6">
              <div>
                <h3 className="h2">{c.name}</h3>
                <p className="body-l mt-3 text-ink-muted">{c.line}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="field-trips" tone="white" title="Field trips into the real world" intro="Students go where the work happens and ask the people doing it.">
        <ul className="grid gap-5 md:grid-cols-2">
          {fieldTrips.map((t) => (
            <li key={t.id} className="overflow-hidden rounded-lg bg-sky-50">
              <div className="p-6">
                <h3 className="h3">{t.place}</h3>
                <p className="mt-2 text-ink-muted">{t.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta
        title="Find a session for your grade."
        line="Every event lists its grades, the speaker and whether it's open or by invitation."
        href="/events"
        cta="See upcoming sessions"
        secondary={{ href: "/speakers", label: "Meet the speakers" }}
      />
    </main>
  );
}
