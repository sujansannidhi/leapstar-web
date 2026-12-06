/** Shared content types. Edit the data files next to this one, not the components. */

export type PathwayId =
  | "coaching"
  | "one-on-one"
  | "discussions"
  | "book-club"
  | "family-projects"
  | "group-projects"
  | "networking"
  | "field-trips"
  | "speaking";

export type GradeBand = "3-5" | "6-8" | "9-12" | "college";

/** How students get in. Status shown on the site is computed from this plus the dates. */
export type Access = "open" | "invitation" | "full";

/** Placeholder until a real, consented photo exists. */
export interface Placeholder {
  placeholder: string; // e.g. "[HEADSHOT: Speaker Name]"
}
export interface Photo {
  src: string;
  alt: string;
}
export type Media = Photo | Placeholder;

export interface Speaker {
  id: string;
  name: string;
  title: string;
  org?: string;
  topic: string;
  headshot: Media;
  takeaway?: string;
  /**
   * The speaker has agreed to their photo and their organization's logo being shown.
   * When false, the site shows initials instead of the photo and no logo.
   */
  permissionGranted: boolean;
}

/** The three lines of a session flyer: "FOUNDER TALKS" / "From Idea to Business." / "Entrepreneurship & investing for students". */
export interface FlyerCopy {
  series: string;
  headline: string;
  subline?: string;
}

export type SessionKind = "mentorship" | "field-trip" | "club";

export interface LeapstarEvent {
  id: string;
  /** True when the date or venue is not confirmed. Past sessions never show a date, so this only matters for sorting. */
  sample?: boolean;
  kind?: SessionKind;
  title: string;
  /** ISO local date-times in America/Chicago, e.g. "2026-12-12T10:00". */
  start: string;
  end: string;
  venue: { name: string; address: string };
  grades: GradeBand[];
  pathway: PathwayId;
  access: Access;
  poster: Media;
  description: string;
  speakerIds: string[];
  signupUrl: string;
  /** The words on the coded session flyer. Every session has one, so every card has the same format. */
  flyerCopy: FlyerCopy;
  /** The printed/social flyer for this event, if one exists. Shown on the event page and used as its share image. */
  flyer?: Photo & { width: number; height: number };
  /** e.g. "Hosted by MTX Group" when a partner hosted the session. */
  host?: string;
}

export type ComputedStatus = "enrolling" | "invitation" | "closed" | "past";
