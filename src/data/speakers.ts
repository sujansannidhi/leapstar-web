import type { Speaker } from "./types";

const head = (id: string, name: string) => ({ src: `/photos/speakers/${id}.jpg`, alt: `Headshot of ${name}` });

/**
 * Everyone who has spoken, or is booked to speak, at a Leapstar session.
 * Whether a speaker is "past" or "upcoming" is worked out from the event dates (src/lib/speakers.ts).
 *
 * permissionGranted: set to false for anyone who has not agreed to their photo and
 * their organization's logo being shown. The site then shows initials and no logo.
 * TODO(content): confirm written permission from each speaker before launch.
 */
export const speakers: Speaker[] = [
  { id: "das-nobel", name: "Das Nobel", title: "Founder and CEO", org: "MTX", topic: "Dream Big", headshot: head("das-nobel", "Das Nobel"), permissionGranted: true },
  {
    id: "christyl-johnson",
    name: "Christyl C. Johnson, Ph.D.",
    title: "Former Deputy Associate Administrator",
    org: "NASA",
    topic: "Space & Innovation",
    headshot: head("christyl-johnson", "Christyl C. Johnson"),
    takeaway: "Hosted by MTX Group at their office.",
    permissionGranted: true,
  },
  { id: "abid-abedi", name: "Abid Abedi", title: "Founder, CEO and Chairman", org: "iCode", topic: "Secret for Success", headshot: head("abid-abedi", "Abid Abedi"), permissionGranted: true },
  {
    id: "arun-amaram",
    name: "Dr. Arun Amaram",
    // TODO(content): confirm how Dr. Amaram would like his role written.
    title: "Pediatrics, Neonatal-Perinatal Medicine",
    topic: "Health Management",
    headshot: head("arun-amaram", "Dr. Arun Amaram"),
    permissionGranted: true,
  },
  { id: "kevin-haines", name: "Kevin Haines", title: "Battalion Chief", org: "Frisco Fire Department", topic: "Teamwork & Communication", headshot: head("kevin-haines", "Kevin Haines"), permissionGranted: true },
  {
    id: "david-shilson",
    name: "David Shilson",
    title: "Chief",
    org: "Frisco Police Department",
    topic: "Stress Management, Teamwork & Resilience",
    headshot: head("david-shilson", "David Shilson"),
    permissionGranted: true,
  },
  { id: "rohan-kumar", name: "Rohan Kumar", title: "CEO & Founder", org: "The Do More Company (Zenergy)", topic: "Entrepreneurship Mindset", headshot: head("rohan-kumar", "Rohan Kumar"), permissionGranted: true },
  {
    id: "meridan-zerner",
    name: "Meridan Zerner",
    title: "Nutritionist",
    org: "Meridan Zerner Integrative Nutrition",
    topic: "Healthy Diet & Nutrition",
    headshot: head("meridan-zerner", "Meridan Zerner"),
    permissionGranted: true,
  },
  { id: "saman-samii", name: "Saman Samii", title: "VP, Wealth Management", org: "UBS", topic: "Wealth Management", headshot: head("saman-samii", "Saman Samii"), permissionGranted: true },
  { id: "andy-kumar", name: "Andy Kumar", title: "Franchise Owner", org: "McDonald's", topic: "Entrepreneurship", headshot: head("andy-kumar", "Andy Kumar"), permissionGranted: true },
  {
    id: "carlos-vaz",
    name: "Carlos Vaz",
    title: "Founder and CEO",
    org: "CONTI Capital",
    // TODO(content): the topic Carlos spoke about on Nov 21. This line comes from the old site's event listing.
    topic: "From humble beginnings in Brazil to CEO",
    // Headshot from his LinkedIn profile photo. TODO(content): a full-size file from Carlos or CONTI Capital.
    headshot: head("carlos-vaz", "Carlos Vaz"),
    permissionGranted: true,
  },
  {
    id: "asha-kangralkar",
    name: "Asha Kangralkar",
    title: "Founder",
    org: "Starcore Capital Group and AVACRAFT",
    topic: "Entrepreneurship & Investing",
    headshot: head("asha-kangralkar", "Asha Kangralkar"),
    permissionGranted: true,
  },
  {
    id: "vivek-kangralkar",
    name: "Vivek Kangralkar",
    title: "Founder",
    org: "Starcore Capital Group and AVACRAFT",
    topic: "Entrepreneurship & Investing",
    headshot: head("vivek-kangralkar", "Vivek Kangralkar"),
    permissionGranted: true,
  },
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

/** "Asha Kangralkar" -> "AK". Used wherever a photo is missing or not yet permitted. */
export function initials(name: string): string {
  const parts = name.replace(/,.*$/, "").replace(/^Dr\.\s+/, "").split(/\s+/).filter((p) => /^[A-Za-z]/.test(p));
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}
