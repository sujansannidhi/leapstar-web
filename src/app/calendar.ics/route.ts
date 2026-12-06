import { events } from "@/data/events";
import { buildCalendar, icsResponse } from "@/lib/ics";

/** Subscribe feed: every Leapstar event, past and upcoming. */
export async function GET() {
  return icsResponse(buildCalendar(events), "leapstar-events.ics");
}
