import { speakers } from "@/data/speakers";
import type { Speaker } from "@/data/types";
import { getSchedule } from "./schedule";

/**
 * Speakers split by whether their session has happened yet, each list newest first.
 * A speaker with no session on record counts as past.
 */
export async function getSpeakerLists(): Promise<{ past: Speaker[]; upcoming: Speaker[]; upcomingIds: Set<string> }> {
  const { upcoming, past } = await getSchedule();
  const pastIds = new Set(past.flatMap((e) => e.speakerIds));
  const upcomingIds = new Set(upcoming.flatMap((e) => e.speakerIds).filter((id) => !pastIds.has(id)));
  const order = new Map<string, number>();
  [...upcoming].reverse().concat(past).forEach((e, i) => e.speakerIds.forEach((id) => order.has(id) || order.set(id, i)));
  const rank = (s: Speaker) => order.get(s.id) ?? Number.MAX_SAFE_INTEGER;
  const sorted = [...speakers].sort((a, b) => rank(a) - rank(b));
  return {
    past: sorted.filter((s) => !upcomingIds.has(s.id)),
    upcoming: sorted.filter((s) => upcomingIds.has(s.id)),
    upcomingIds,
  };
}
