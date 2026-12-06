import { recordingFor } from "@/data/recordings";
import { speakerProfiles } from "@/data/speakerProfiles";
import { flyerData } from "@/components/events/PosterArt";
import type { PortalNext, PortalSession } from "@/components/portal/types";
import { getSchedule, type EventView } from "./schedule";

export function toPortalSession(e: EventView): PortalSession {
  return {
    id: e.id,
    title: e.title,
    headline: e.flyerCopy.headline.replace(/\.$/, ""),
    series: e.flyerCopy.series,
    description: e.description,
    flyer: flyerData(e),
    speakers: e.speakers.map((s) => ({
      id: s.id,
      name: s.name,
      role: `${s.title}${s.org ? `, ${s.org}` : ""}`,
      // BACKEND-LATER: send contact details only after the server has checked that
      // this student's request was approved. In this preview they travel with the page.
      contact: speakerProfiles[s.id]?.contact ?? null,
    })),
    recording: recordingFor(e.id),
  };
}

/** Everything the dashboard shows, built on the server. */
export async function getPortalData(): Promise<{ sessions: PortalSession[]; next: PortalNext | null }> {
  const { upcoming, past } = await getSchedule();
  const n = upcoming[0];
  return {
    sessions: past.map(toPortalSession),
    next: n
      ? {
          id: n.id,
          title: n.title,
          day: `${n.date.long}, ${n.start.slice(0, 4)}`,
          time: n.date.time,
          venue: n.venue.name,
          address: n.venue.address,
          grades: n.gradesLabel,
          flyer: flyerData(n),
          flyerImage: n.flyer ?? null,
        }
      : null,
  };
}
