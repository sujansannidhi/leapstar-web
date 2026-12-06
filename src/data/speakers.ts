import type { Speaker } from "./types";

const head = (id: string, name: string) => ({ src: `/photos/speakers/${id}.jpg`, alt: `Headshot of ${name}` });

/**
 * The speaker of the next session only. Past speakers were taken off the site in December 2026:
 * a speaker is listed only with their written permission.
 * Whether a speaker is "past" or "upcoming" is worked out from the event dates (src/lib/speakers.ts).
 *
 * permissionGranted: set to false for anyone who has not agreed to their photo and
 * their organization's logo being shown. The site then shows initials and no logo.
 * TODO(content): confirm written permission from each speaker before launch.
 */
export const speakers: Speaker[] = [
  {
    id: "karthik-ravindran",
    name: "Karthik Ravindran",
    title: "GM, Global Field CDAIO",
    org: "Microsoft",
    topic: "AI and leadership",
    headshot: head("karthik-ravindran", "Karthik Ravindran"),
    permissionGranted: true,
  },
];

export const speakerById = new Map(speakers.map((s) => [s.id, s]));

/** "Jane Doe" -> "JD". Used wherever a photo is missing or not yet permitted. */
export function initials(name: string): string {
  const parts = name.replace(/,.*$/, "").replace(/^Dr\.\s+/, "").split(/\s+/).filter((p) => /^[A-Za-z]/.test(p));
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}
