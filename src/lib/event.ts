import { cacheLife } from "next/cache";
import { events } from "@/data/events";
import { toView, type EventView } from "./schedule";

/** One event with computed status, or undefined. Cached for an hour, like the schedule. */
export async function getEvent(id: string): Promise<EventView | undefined> {
  "use cache";
  cacheLife("hours");
  const e = events.find((x) => x.id === id);
  return e ? toView(e, new Date()) : undefined;
}
