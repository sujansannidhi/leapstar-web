import { events } from "@/data/events";
import { buildCalendar, icsResponse } from "@/lib/ics";

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export async function GET(_req: Request, { params }: RouteContext<"/events/[id]/calendar.ics">) {
  const { id } = await params;
  const e = events.find((x) => x.id === id);
  if (!e) return new Response("Not found", { status: 404 });
  return icsResponse(buildCalendar([e], `Leapstar: ${e.title}`), `leapstar-${e.id}.ics`);
}
