import { cacheLife } from "next/cache";
import { events } from "@/data/events";
import { speakerById } from "@/data/speakers";
import type { ComputedStatus, LeapstarEvent, Speaker } from "@/data/types";
import { computeStatus, formatEventDate, formatGrades } from "./events";

export interface EventView extends LeapstarEvent {
  status: ComputedStatus;
  date: ReturnType<typeof formatEventDate>;
  gradesLabel: string;
  speakers: Speaker[];
}

export function toView(e: LeapstarEvent, now: Date): EventView {
  return {
    ...e,
    status: computeStatus(e, now),
    date: formatEventDate(e),
    gradesLabel: formatGrades(e.grades),
    speakers: e.speakerIds.flatMap((id) => speakerById.get(id) ?? []),
  };
}

/**
 * Upcoming and past events, with status computed from the clock.
 * Cached for an hour, so a finished event moves to the archive within the hour.
 */
export async function getSchedule(): Promise<{ upcoming: EventView[]; past: EventView[] }> {
  "use cache";
  cacheLife("hours");
  const now = new Date();
  const all = [...events].sort((a, b) => a.start.localeCompare(b.start)).map((e) => toView(e, now));
  return {
    upcoming: all.filter((e) => e.status !== "past"),
    past: all.filter((e) => e.status === "past").reverse(),
  };
}

export function allEventIds(): string[] {
  return events.map((e) => e.id);
}
