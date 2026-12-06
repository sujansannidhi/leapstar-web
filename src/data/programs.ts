import type { GradeBand } from "./types";

export const fieldTrips: { id: string; place: string; line: string }[] = [
  {
    id: "ut-austin",
    place: "STEM Day at UT Austin",
    line: "Hands-on STEM exhibits and talks at the University of Texas at Austin.",
  },
  {
    id: "att-stadium",
    place: "AT&T Stadium tour",
    line: "Behind the scenes at the home of the Dallas Cowboys.",
  },
  {
    id: "mcdonalds",
    place: "Inside McDonald's",
    line: "How a restaurant really runs: operations, service and teamwork.",
  },
  {
    id: "ubs",
    place: "UBS office tour",
    line: "Inside a global bank: careers in wealth management and finance.",
  },
];

export const gradeBands: { id: GradeBand; name: string; grades: string; line: string }[] = [
  { id: "3-5", name: "Elementary", grades: "Grades 3–5", line: "Curiosity, confidence and big dreams." },
  { id: "6-8", name: "Middle school", grades: "Grades 6–8", line: "Exploring interests, habits and teamwork." },
  { id: "9-12", name: "High school", grades: "Grades 9–12", line: "Career paths, leadership and life skills." },
  { id: "college", name: "Undergrads", grades: "College students", line: "Internships, networking and first jobs." },
];

export const clubs = [
  {
    id: "book-club",
    name: "Book Reading Club",
    line: "Students read and discuss books together, building reading habits and the confidence to share ideas.",
  },
  {
    id: "networking",
    name: "Networking Club",
    line: "Students connect with peers and professionals and build communication skills.",
  },
];

/**
 * Organizations students have met. Logos are each organization's own mark
 * (Wikimedia Commons or the organization's website).
 *
 * permissionGranted: set to false for any organization that has not agreed to its
 * logo being shown. The site then shows the name as plain text instead.
 * TODO(content): written permission from each organization.
 */
export interface Organization {
  name: string;
  logo?: string;
  mark?: "square" | "wide" | "badge";
  permissionGranted: boolean;
}
export const organizations: Organization[] = [
  { name: "MTX Group", logo: "/logos/mtx.svg", mark: "wide", permissionGranted: true },
  { name: "NASA", logo: "/logos/nasa.svg", mark: "square", permissionGranted: true },
  { name: "iCode", logo: "/logos/icode.png", mark: "wide", permissionGranted: true },
  { name: "Frisco Police Department", logo: "/logos/frisco-police.svg", mark: "badge", permissionGranted: true },
  { name: "Frisco Fire Department", logo: "/logos/frisco-fire.png", mark: "badge", permissionGranted: true },
  { name: "Zenergy", logo: "/logos/zenergy.png", mark: "wide", permissionGranted: true },
  { name: "Meridan Zerner Integrative Nutrition", logo: "/logos/mzin.png", mark: "square", permissionGranted: true },
  { name: "CONTI Capital", logo: "/logos/conti-capital.png", mark: "wide", permissionGranted: true },
  { name: "UBS", logo: "/logos/ubs.svg", mark: "wide", permissionGranted: true },
  { name: "McDonald's", logo: "/logos/mcdonalds.svg", mark: "square", permissionGranted: true },
  { name: "UT Austin", logo: "/logos/ut-austin.svg", mark: "wide", permissionGranted: true },
  { name: "AT&T Stadium", logo: "/logos/att-stadium.svg", mark: "square", permissionGranted: true },
  { name: "Microsoft", logo: "/logos/microsoft.svg", mark: "wide", permissionGranted: true },
];

/** CONTENT-NEEDED: real quotes with permission. Students: first name + grade only. */
export const testimonials: { id: string; quote: string; who: string; kind: "student" | "parent" | "speaker" }[] = [
  { id: "t1", kind: "parent", quote: "[QUOTE: parent, 1–2 sentences about a specific session]", who: "[Parent first name], parent of a [grade] grader" },
  { id: "t2", kind: "student", quote: "[QUOTE: student, what they remember from a speaker]", who: "[First name], grade [n]" },
  { id: "t3", kind: "speaker", quote: "[QUOTE: speaker, what the students asked them]", who: "[Speaker name], [title]" },
];

/** The "I am a…" role picker. */
export const roles = [
  { id: "parent", label: "Parent", line: "See the next session and how your child gets an invitation.", href: "/#upcoming", cta: "Next session" },
  { id: "student", label: "Student", line: "See who's coming to Frisco and what you'll get to ask them.", href: "/events", cta: "See events" },
  { id: "speaker", label: "Speaker", line: "Spend an afternoon answering questions from students.", href: "/speak", cta: "Speak with us" },
  { id: "partner", label: "Partner", line: "Host a field trip or a session at your office.", href: "/speak#partner", cta: "Partner with us" },
] as const;
