import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarPlus, MapPin } from "@phosphor-icons/react/ssr";
import type { EventView } from "@/lib/schedule";
import { STATUS_LABEL } from "@/lib/events";
import { EmptyPass } from "@/components/events/EmptyPass";
import { ButtonLink } from "@/components/ui/Button";
import { PopIn } from "./PopIn";

const TILT = ["-rotate-2", "rotate-2", "-rotate-1"];
const CHIP = ["bg-teal-400 text-navy-900", "bg-green-500 text-navy-900", "bg-blue-600 text-white"];
const CTA: Record<EventView["status"], string> = {
  enrolling: "Sign up",
  invitation: "Request an invitation",
  closed: "This session is full",
  past: "About this session",
};

/** Upcoming sessions as slightly tilted flyer cards that straighten on hover. The flyer is shown whole. */
export function PlayUpcoming({ events }: { events: EventView[] }) {
  return (
    <section id="upcoming" aria-labelledby="upcoming-title" className="page-x scroll-mt-20 bg-white py-[clamp(80px,9vw,140px)]">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="upcoming-title" className="display-l">
            What&rsquo;s coming up{" "}
            {events.length ? (
            <span className="ml-2 inline-block rounded-sm bg-sky-100 px-3 py-1 align-middle font-sans text-[0.3em] font-semibold tracking-normal text-star-blue">
              {events.length} {events.length === 1 ? "session" : "sessions"}
            </span>
            ) : null}
          </h2>
          <Link href="/events" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
            All events <ArrowRight aria-hidden size={18} />
          </Link>
        </div>

        {events.length ? (
        <PopIn className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10">
          {events.slice(0, 2).map((e, i) => (
            <article key={e.id} data-pop style={{ ["--i" as string]: i * 2 }} aria-labelledby={`up-${e.id}`} className="group">
              <Link
                href={`/events/${e.id}`}
                data-poster-target={i === 0 && e.flyer ? "" : undefined}
                className={`block overflow-hidden rounded-lg border-[6px] border-white bg-white shadow-lift transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-0 ${TILT[i % 3]}`}
              >
                {e.flyer ? (
                  <Image src={e.flyer.src} alt={e.flyer.alt} width={e.flyer.width} height={e.flyer.height} sizes="(min-width: 768px) 46vw, 100vw" className="h-auto w-full" />
                ) : null}
              </Link>
              <div className="mt-8 px-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-sm px-3 py-1.5 font-display text-[15px] font-semibold uppercase tracking-[.04em] ${CHIP[i % 3]}`}>
                    {e.date.weekdayShort} {e.date.month} {e.date.day}
                  </span>
                  <span className="rounded-sm bg-sky-100 px-3 py-1.5 text-[14px] font-semibold text-navy-900">{e.date.time}</span>
                  <span className="rounded-sm border border-sky-200 px-3 py-1.5 text-[14px] font-semibold text-ink-muted">{STATUS_LABEL[e.status]}</span>
                </div>
                <h3 id={`up-${e.id}`} className="h2 mt-4 text-balance">
                  {e.title}
                </h3>
                <p className="mt-2 flex items-start gap-2 text-ink-muted">
                  <MapPin aria-hidden size={20} className="mt-0.5 shrink-0 text-star-blue" />
                  {e.venue.name}, {e.venue.address}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <ButtonLink href={e.signupUrl}>{CTA[e.status]}</ButtonLink>
                  <a href={`/events/${e.id}/calendar.ics`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
                    <CalendarPlus aria-hidden size={20} /> Add to calendar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </PopIn>
        ) : (
          <div className="mt-14">
            <EmptyPass />
          </div>
        )}
      </div>
    </section>
  );
}
