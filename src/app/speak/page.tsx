import { Media } from "@/components/ui/Media";
import type { Metadata } from "next";
import { Car, Laptop, Presentation, Users, WifiHigh } from "@phosphor-icons/react/ssr";
import { GappedLine } from "@/components/brand/GappedLine";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/pages/Section";
import { SpeakForm } from "@/components/forms/SpeakForm";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { organizations } from "@/data/programs";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Speak or host with us",
  description:
    "Speak to Leapstar students at The Caddo Suite in Frisco, or host a field trip at your office. Here's what the room has and how a session works.",
};

const ROOM = [
  { icon: Users, label: "Capacity", value: "30 seated guests" },
  { icon: Presentation, label: "Screen", value: "Screen and projector, 2 whiteboards and a TV" },
  { icon: Laptop, label: "Laptop", value: "Wireless laptop hookup; audio through the TV speakers" },
  { icon: WifiHigh, label: "Wi-Fi", value: "Login given to you in the room" },
  { icon: Car, label: "Parking", value: "Outside parking lot" },
] as const;

const STEPS = [
  ["Tell us about you", "Send the short form below: who you are and what you'd like to talk about."],
  ["Pick a date", "We agree on a date and the grade band you'll speak to."],
  ["Speak to the room", "Arrive, plug in, talk and take questions. We handle the room and the students."],
] as const;

export default function SpeakPage() {
  return (
    <main>
      <PageHeader
        kicker="For professionals and companies"
        title="Spend two hours with students who want to do your job."
        intro="Leapstar speakers so far include the Frisco Police chief, a Frisco Fire battalion chief, a former NASA deputy associate administrator, founders and a UBS wealth manager. You bring the story. We bring the room and the students."
      >
        <Magnetic>
          <ButtonLink href="#speak-form">Tell us about you</ButtonLink>
        </Magnetic>
        <a href="#partner" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
          Host or sponsor instead
        </a>
      </PageHeader>

      <Section id="room" title="The room" intro="Most sessions are held at The Caddo Suite, 12800 Westridge Blvd, Frisco." split>
        <Media
          media={{ src: "/photos/venues/caddo-suite.jpg", alt: "The Caddo Suite: a long conference table, chairs, screen and whiteboards" }}
          className="mb-5 aspect-[3/2] rounded-lg"
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
        <dl className="grid overflow-hidden rounded-lg bg-white shadow-sm">
          {ROOM.map(({ icon: Icon, label, value }) => (
            <div key={label} className="grid grid-cols-[28px_120px_1fr] items-start gap-4 border-b border-sky-100 px-6 py-5 last:border-0 max-sm:grid-cols-[28px_1fr]">
              <Icon aria-hidden size={24} className="mt-0.5 text-star-blue" />
              <dt className="font-semibold">{label}</dt>
              <dd className="text-ink-muted max-sm:col-start-2">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <section aria-labelledby="how-title" className="page-x section-y bg-white">
        <Reveal className="mx-auto max-w-[1360px]">
          <h2 id="how-title" className="h1 mb-14" data-reveal-item>
            How it works
          </h2>
          <ol className="grid gap-10 md:grid-cols-3 md:gap-0">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="grid content-start gap-4 md:pr-8" data-reveal-item>
                <div className="flex items-center gap-3">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-star-blue bg-white font-display text-[24px] font-semibold text-star-blue">
                    {i + 1}
                  </span>
                  {i < STEPS.length - 1 ? <GappedLine className="hidden h-6 flex-1 text-star-blue md:block" /> : null}
                </div>
                <h3 className="h3">{t}</h3>
                <p className="max-w-[36ch] text-ink-muted">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section id="speak-form" aria-labelledby="speak-form-title" className="page-x section-y scroll-mt-20 bg-sky-50">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="speak-form-title" className="h1">
              Tell us about you
            </h2>
            <p className="body-l mt-5 max-w-[44ch] text-ink-muted">
              It takes about two minutes. Prefer email? Write to{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-blue-700 underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-md md:p-10">
            <SpeakForm />
          </div>
        </div>
      </section>

      <section id="partner" aria-labelledby="partner-title" className="on-dark page-x section-y scroll-mt-20 bg-navy-900 text-white">
        <Reveal className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal-item>
            <h2 id="partner-title" className="h1 max-w-[16ch]">
              Partners and sponsors
            </h2>
            <p className="body-l mt-5 max-w-[50ch] text-sky-100/85">
              MTX Group hosted Leapstar students at its office for a session with Dr. Christyl Johnson. Companies can host a field
              trip like that, sponsor a session, or both.
            </p>
            <p className="mt-4 max-w-[50ch] text-sky-100/70">[PARTNER DETAILS NEEDED: what sponsorship covers and how to start.]</p>
            <div className="mt-9">
              <ButtonLink href={`mailto:${site.email}?subject=Partnering%20with%20Leapstar`} variant="on-dark">
                Email the team
              </ButtonLink>
            </div>
          </div>
          <div data-reveal-item>
            <h3 className="label text-teal-400">Students have met people from</h3>
            <ul className="mt-6 grid grid-cols-2 pt-px pl-px sm:grid-cols-3">
              {organizations.map((o) => (
                  <li key={o.name} className="-mt-px -ml-px flex min-h-24 items-center justify-center border border-white/15 p-4 text-center font-display text-[17px] font-medium leading-tight text-sky-100/90">
                    {o.name}
                  </li>
                ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
