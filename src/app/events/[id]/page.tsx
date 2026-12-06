import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarBlank, CalendarPlus, FileImage, MapPin, Student, Path } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { PosterArt } from "@/components/events/PosterArt";
import { SpeakerStrip } from "@/components/events/SpeakerStrip";
import { SignupForm } from "@/components/events/SignupForm";
import { NotifyForm } from "@/components/events/NotifyForm";
import { StickyAction } from "@/components/events/StickyAction";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { StatusChip } from "@/components/ui/StatusChip";
import { pathways } from "@/data/pathways";
import { site } from "@/data/site";
import { isoWithOffset, mapsUrl } from "@/lib/events";
import { allEventIds, type EventView } from "@/lib/schedule";
import { getEvent } from "@/lib/event";

export function generateStaticParams() {
  return allEventIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/events/[id]">): Promise<Metadata> {
  const { id } = await params;
  const e = await getEvent(id);
  if (!e) return { title: "Event not found" };
  const who = e.speakers.map((s) => s.name).join(" and ");
  const description =
    e.status === "past"
      ? `A past Leapstar session.${who ? ` With ${who}.` : ""} ${e.description}`
      : `${e.date.long}, ${e.date.time} at ${e.venue.name}. ${e.gradesLabel}.${who ? ` With ${who}.` : ""}`;
  return {
    title: e.title,
    description,
    openGraph: {
      title: e.title,
      description,
      type: "website",
      ...(e.flyer
        ? { images: [{ url: e.flyer.src, width: e.flyer.width, height: e.flyer.height, alt: e.flyer.alt }] }
        : "src" in e.poster
          ? { images: [{ url: e.poster.src, width: 1080, height: 1350, alt: e.poster.alt }] }
          : {}),
    },
  };
}

const pathwayName = new Map(pathways.map((p) => [p.id, p.name]));

function jsonLd(e: EventView) {
  const [street, ...rest] = e.venue.address.split(", ");
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.description,
    startDate: isoWithOffset(e.start),
    endDate: isoWithOffset(e.end),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: e.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: rest.length ? street : undefined,
        addressLocality: rest.length ? rest[0] : street,
        addressRegion: "TX",
        addressCountry: "US",
      },
    },
    organizer: { "@type": "Organization", name: "Leapstar", url: site.url, email: site.email },
    performer: e.speakers.map((s) => ({ "@type": "Person", name: s.name, jobTitle: s.title, worksFor: s.org })),
    ...(e.flyer
      ? { image: [new URL(e.flyer.src, site.url).toString()] }
      : "src" in e.poster
        ? { image: [new URL(e.poster.src, site.url).toString()] }
        : {}),
    url: `${site.url}/events/${e.id}`,
  };
}

const CTA = { enrolling: "Sign up for this session", invitation: "Request an invitation" } as const;

/** Known ids are prerendered (generateStaticParams), so this fallback only shows for unknown ones. */
export default function EventPage({ params }: PageProps<"/events/[id]">) {
  return (
    <Suspense fallback={<EventSkeleton />}>
      <EventContent params={params} />
    </Suspense>
  );
}

function EventSkeleton() {
  return (
    <main aria-busy="true" className="page-x bg-white pt-28 pb-16 md:pt-36">
      <div className="mx-auto grid max-w-[1360px] gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="aspect-[4/5] rounded-xs bg-sky-100" />
        <div className="grid content-start gap-5">
          <div className="h-8 w-40 rounded-full bg-sky-100" />
          <div className="h-24 rounded-md bg-sky-100" />
          <div className="h-40 rounded-md bg-sky-50" />
        </div>
      </div>
    </main>
  );
}

async function EventContent({ params }: { params: PageProps<"/events/[id]">["params"] }) {
  const { id } = await params;
  const e = await getEvent(id);
  if (!e) notFound();

  const map = mapsUrl(e.venue);
  const open = e.status === "enrolling" || e.status === "invitation";
  const past = e.status === "past";

  return (
    <main>
      {open ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(e)).replace(/</g, "\\u003c") }} /> : null}

      {/* Poster + pass details. Visible at first paint: no reveal on date, venue, status or the button. */}
      <section aria-labelledby="event-title" className="page-x bg-white pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="mx-auto max-w-[1360px]">
          <Link href={past ? "/events/archive" : "/events"} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue-700 underline-offset-4 hover:underline">
            <ArrowLeft aria-hidden size={18} />
            {past ? "Past sessions" : "Upcoming sessions"}
          </Link>
          <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14 lg:gap-20">
            <div className="order-last md:sticky md:top-28 md:order-none md:self-start">
              <PosterArt event={e} priority />
            </div>
            <div className="flex flex-col gap-7">
              <div className="flex flex-wrap items-center gap-2">
                <StatusChip status={e.status} />
                {e.host ? <span className="text-[14px] font-medium text-ink-muted">{e.host}</span> : null}
              </div>
              <h1 id="event-title" className="display-l text-balance leading-[1.02]!">
                {e.title}
              </h1>
              <dl className="grid gap-5 text-[16.5px]">
                {past ? null : (
                <div className="flex gap-3">
                  <dt className="sr-only">When</dt>
                  <CalendarBlank aria-hidden size={24} className="mt-0.5 shrink-0 text-star-blue" />
                  <dd>
                    <time dateTime={isoWithOffset(e.start)} className="font-semibold">
                      {e.date.long}, {e.start.slice(0, 4)}
                    </time>
                    <br />
                    {e.date.time} Central
                  </dd>
                </div>
                )}
                <div className="flex gap-3">
                  <dt className="sr-only">Where</dt>
                  <MapPin aria-hidden size={24} className="mt-0.5 shrink-0 text-star-blue" />
                  <dd>
                    <span className="font-semibold">{e.venue.name}</span>
                    <br />
                    {e.venue.address}
                    {map && !past ? (
                      <>
                        <br />
                        <a href={map} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-blue-700 underline underline-offset-4" target="_blank" rel="noreferrer">
                          Open in Maps<span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </>
                    ) : null}
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="sr-only">Who</dt>
                  <Student aria-hidden size={24} className="mt-0.5 shrink-0 text-star-blue" />
                  <dd className="font-semibold">{e.gradesLabel}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="sr-only">Pathway</dt>
                  <Path aria-hidden size={24} className="mt-0.5 shrink-0 text-star-blue" />
                  <dd>
                    <span className="rounded-sm bg-teal-50 px-2.5 py-1 text-[14px] font-semibold text-teal-700">{pathwayName.get(e.pathway)}</span>
                  </dd>
                </div>
              </dl>
              <p className="body-l max-w-[58ch] text-ink-muted">{e.description}</p>

              {open ? (
                <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-6" data-hero-cta>
                  <Magnetic>
                    <ButtonLink href="#signup" className="max-sm:w-full">
                      {CTA[e.status as keyof typeof CTA]}
                    </ButtonLink>
                  </Magnetic>
                  <a
                    href={`/events/${e.id}/calendar.ics`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2"
                  >
                    <CalendarPlus aria-hidden size={20} />
                    Add to calendar
                  </a>
                  {e.flyer ? (
                    <a
                      href={e.flyer.src}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex min-h-11 items-center justify-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2"
                    >
                      <FileImage aria-hidden size={20} />
                      View the flyer
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {e.speakers.length ? (
        <section aria-labelledby="speakers-title" className="page-x section-y">
          <Reveal className="mx-auto grid max-w-[1360px] gap-10">
            <h2 id="speakers-title" className="h1">
              {past ? (e.speakers.length === 1 ? "Who students met" : "Who students met") : e.speakers.length === 1 ? "Who students meet" : e.speakers.length === 2 ? "Two speakers, one afternoon" : "The panel"}
            </h2>
            <SpeakerStrip speakers={e.speakers} />
          </Reveal>
        </section>
      ) : null}

      <section id="signup" aria-labelledby="signup-title" className="page-x section-y scroll-mt-20 bg-sky-100">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-20">
          {open ? (
            <>
              <div className="grid content-start gap-6">
                <h2 id="signup-title" className="h1">
                  {e.status === "enrolling" ? "Sign up" : "Request an invitation"}
                </h2>
                <p className="max-w-[46ch] text-ink-muted">
                  {e.status === "enrolling"
                    ? "A parent or guardian signs up for each student. It takes about a minute."
                    : "This session is by invitation. A parent or guardian asks for a spot, and the team emails you if one opens for your child."}
                </p>
                <ol className="grid gap-4 border-t border-sky-200 pt-6 text-[15.5px]">
                  {(e.status === "enrolling"
                    ? ["You get a confirmation email with the date and address.", "Add the session to your calendar.", `Arrive at ${e.venue.name} a few minutes before ${e.date.time.split("–")[0]}.`]
                    : ["The team reviews each request.", "If a spot opens, you get an email with a sign-up link.", "Either way, you stay on the list for the next session."]
                  ).map((t, i) => (
                    <li key={t} className="flex gap-4">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-star-blue font-display text-[15px] font-semibold text-star-blue">
                        {i + 1}
                      </span>
                      <span className="pt-1">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-lg bg-white p-6 shadow-md md:p-10">
                <SignupForm
                  eventId={e.id}
                  eventTitle={e.title}
                  dateLabel={`${e.date.long}, ${e.date.time}`}
                  mode={e.status === "enrolling" ? "signup" : "invitation"}
                />
              </div>
            </>
          ) : e.status === "closed" ? (
            <>
              <div className="grid content-start gap-5">
                <h2 id="signup-title" className="h1">
                  This session is full
                </h2>
                <p className="max-w-[46ch] text-ink-muted">Leave your email and you&rsquo;ll hear about the next session first.</p>
              </div>
              <div className="rounded-lg bg-white p-6 shadow-md md:p-10">
                <NotifyForm idPrefix="closed" />
              </div>
            </>
          ) : (
            <div className="grid content-start gap-5 lg:col-span-2">
              <h2 id="signup-title" className="h1">
                Were you in the room?
              </h2>
              <p className="max-w-[56ch] text-ink-muted">
                Leapstar students who attended can sign in to watch the recording, jump to the key moments, read the transcript and ask for the speaker&rsquo;s contact details.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <ButtonLink href="/dashboard#sessions">Open my dashboard</ButtonLink>
                <Link href="/events" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
                  See upcoming sessions
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {open ? <StickyAction label={CTA[e.status as keyof typeof CTA]} /> : null}
    </main>
  );
}
