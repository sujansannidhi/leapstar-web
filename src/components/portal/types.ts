import type { Recording } from "@/data/recordings";
import type { SpeakerContact } from "@/data/speakerProfiles";
import type { FlyerData } from "@/components/events/SessionFlyer";

/** A session as the dashboard needs it. Built on the server, handed to the client. */
export interface PortalSession {
  id: string;
  title: string;
  headline: string;
  series: string;
  description: string;
  flyer: FlyerData;
  speakers: { id: string; name: string; role: string; contact: SpeakerContact | null }[];
  recording: Recording | null;
}

export interface PortalNext {
  id: string;
  title: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  grades: string;
  flyer: FlyerData;
  flyerImage: { src: string; alt: string; width: number; height: number } | null;
}
