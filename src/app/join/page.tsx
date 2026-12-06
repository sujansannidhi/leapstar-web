import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/pages/Section";
import { JoinForm } from "@/components/forms/JoinForm";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Join the team",
  description: "High school and college students can volunteer or intern with Leapstar, the student mentorship nonprofit in Frisco, Texas.",
};

/** CONTENT-NEEDED: confirm the real roles. These are marked until the team does. */
const ROLES = [
  { name: "Session volunteer", line: "[ROLES NEEDED: what a session volunteer does, and for which grades.]" },
  { name: "Marketing and social", line: "[ROLES NEEDED: posters, Instagram, photos (with consent).]" },
  { name: "Book Reading Club helper", line: "[ROLES NEEDED: helping younger students run book discussions.]" },
];

export default function JoinPage() {
  return (
    <main>
      <PageHeader
        kicker="Join the team"
        title="Help run Leapstar sessions."
        intro="Leapstar takes high school and college students as volunteers and interns. You'll work with the team that plans sessions, books speakers and runs field trips."
      >
        <ButtonLink href="#join-form">Send my interest</ButtonLink>
      </PageHeader>

      <Section id="roles" title="Ways to help" tone="white">
        <ul className="grid gap-5 md:grid-cols-3">
          {ROLES.map((r) => (
            <li key={r.name} className="rounded-lg bg-sky-50 p-7">
              <h3 className="h3">{r.name}</h3>
              <p className="mt-3 text-[15px] text-ink-muted">{r.line}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section id="join-form" aria-labelledby="join-form-title" className="page-x section-y scroll-mt-20 bg-sky-50">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="join-form-title" className="h1">
              Tell us a little about you
            </h2>
            <p className="body-l mt-5 max-w-[44ch] text-ink-muted">
              First name only is fine. If you&rsquo;re under 18, add a parent or guardian email so they&rsquo;re included.
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-md md:p-10">
            <JoinForm />
          </div>
        </div>
      </section>
    </main>
  );
}
