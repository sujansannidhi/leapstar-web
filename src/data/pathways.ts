import type { PathwayId } from "./types";

/**
 * The nine pathways. The NAMES are Leapstar's own, from the Speaker Program Overview
 * ("How we do it"). Keep all nine.
 *
 * TODO(content): every `line` below is filler written during the site build. Kieran to
 * replace each one with the real description. Do not treat these as approved copy.
 */
export const pathways: { id: PathwayId; name: string; line: string }[] = [
  { id: "coaching", name: "Real-time coaching from successful experts", line: "A professional answers your questions in the room, live." }, // TODO(content): filler
  { id: "one-on-one", name: "Personalized one-on-one mentorship", line: "One student, one mentor, one goal at a time." }, // TODO(content): filler
  { id: "discussions", name: "Engaging class discussions", line: "Small groups talk through what the speaker said and what it means for them." }, // TODO(content): filler
  { id: "book-club", name: "Book reading club", line: "Read a book together, then say what you think out loud." }, // TODO(content): filler
  { id: "family-projects", name: "Family-inclusive & individual projects", line: "Projects a student can build alone or with a parent at the kitchen table." }, // TODO(content): filler
  { id: "group-projects", name: "Collaborative group projects", line: "Plan, split the work, present it together." }, // TODO(content): filler
  { id: "networking", name: "Dynamic networking club", line: "Practice introducing yourself to peers and professionals." }, // TODO(content): filler
  { id: "field-trips", name: "Educational field trips", line: "Go where the work happens: a stadium, a bank, a kitchen, a campus." }, // TODO(content): filler
  { id: "speaking", name: "National speaking events", line: "Live sessions with the people who do the jobs." }, // TODO(content): filler
];
