import { CalendarBlank, CalendarPlus, MapPin, Student } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { EventView } from "@/lib/schedule";
import { ButtonLink, Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { StatusChip } from "@/components/ui/StatusChip";
import { PosterArt } from "./PosterArt";
import { Tilt } from "./Tilt";

const CTA: Record<EventView["status"], string> = {
  enrolling: "Sign up for this session",
  invitation: "Request an invitation",
  closed: "This session is full",
  past: "About this session",
};

/**
 * The event pass: poster on the left, tear-off stub on the right
 * (stub sits under the poster on phones). Date, venue, status and the
 * Sign up button are never animated in; they are visible at first paint.
 */
export function EventPass({ event, priority }: { event: EventView; priority?: boolean }) {
  const titleId = `ev-${event.id}-title`;
  return (
    <article aria-labelledby={titleId} className="group/pass">
      <Tilt className="grid overflow-visible rounded-lg bg-white shadow-md transition-shadow duration-300 ease-ui group-hover/pass:shadow-lift md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="p-3 md:p-4">
          <PosterArt event={event} priority={priority} />
        </div>

        <div className="perf flex flex-col gap-5 p-6 md:p-9 md:pl-10">
          <div className="flex flex-wrap items-center gap-2">
            <StatusChip status={event.status} />
          </div>

          <h3 id={titleId} className="h2 text-balance">
            {event.title}
          </h3>

          <dl className="grid gap-3 text-[15.5px]">
            <div className="flex gap-3">
              <dt className="sr-only">When</dt>
              <CalendarBlank aria-hidden size={22} className="mt-0.5 shrink-0 text-star-blue" />
              <dd>
                <span className="font-semibold">{event.date.long}</span>
                <br />
                {event.date.time}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="sr-only">Where</dt>
              <MapPin aria-hidden size={22} className="mt-0.5 shrink-0 text-star-blue" />
              <dd>
                <span className="font-semibold">{event.venue.name}</span>
                <br />
                {event.venue.address}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="sr-only">Who</dt>
              <Student aria-hidden size={22} className="mt-0.5 shrink-0 text-star-blue" />
              <dd className="font-semibold">{event.gradesLabel}</dd>
            </div>
          </dl>

          <p className="max-w-[60ch] text-ink-muted">{event.description}</p>

          <div className="mt-auto grid gap-3 pt-2">
            {event.status === "closed" ? (
              <Button full disabled>
                {CTA.closed}
              </Button>
            ) : (
              <Magnetic>
                <ButtonLink href={event.signupUrl} full className="w-full">
                  {CTA[event.status]}
                </ButtonLink>
              </Magnetic>
            )}
            <Link
              href={`/events/${event.id}/calendar.ics`}
              className="inline-flex min-h-11 items-center justify-center gap-2 text-[15px] font-semibold text-blue-700 underline decoration-1 underline-offset-4 transition-[text-decoration-thickness] hover:decoration-2"
            >
              <CalendarPlus aria-hidden size={20} />
              Add to calendar
            </Link>
          </div>
        </div>
      </Tilt>
    </article>
  );
}
