import Image from "next/image";
import type { EventView } from "@/lib/schedule";
import { SessionFlyer, type FlyerData } from "./SessionFlyer";

/** What the coded flyer needs from an event. Past sessions get no date and no venue. */
export function flyerData(event: EventView): FlyerData {
  const upcoming = event.status !== "past";
  return {
    title: event.title,
    flyerCopy: event.flyerCopy,
    speakers: event.speakers,
    when: upcoming ? { day: `${event.date.long}, ${event.start.slice(0, 4)}`, time: event.date.time } : undefined,
    where: upcoming ? event.venue : undefined,
  };
}

/**
 * The artwork for a session. An uploaded flyer is shown whole, at its real
 * proportions. Without one, the coded Leapstar flyer is used.
 * `coded` forces the coded flyer, so a grid of sessions stays in one format.
 */
export function PosterArt({ event, priority, coded }: { event: EventView; priority?: boolean; coded?: boolean }) {
  if (event.flyer && !coded) {
    return (
      <Image
        src={event.flyer.src}
        alt={event.flyer.alt}
        width={event.flyer.width}
        height={event.flyer.height}
        sizes="(min-width: 1024px) 40vw, 100vw"
        priority={priority}
        className="h-auto w-full rounded-xs bg-sky-50"
      />
    );
  }
  return <SessionFlyer data={flyerData(event)} />;
}
