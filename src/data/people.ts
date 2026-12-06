import type { Media } from "./types";

export interface Person {
  id: string;
  name: string;
  role: string;
  bio?: string;
  /** A @theleapstar.com address only. Never a personal email or phone, never for anyone under 18. */
  email?: string;
  headshot: Media;
  /** Set when something about this entry was questioned and must be checked before launch. Not shown on the site. */
  reviewNote?: string;
}

/**
 * The three people who run Leapstar.
 * TODO(content): a 2-3 sentence bio for each, new headshots (the current ones are old
 * and blur when enlarged), and each person's @theleapstar.com address from Zoho.
 */
export const team: Person[] = [
  {
    id: "kiran-dhanalakoti",
    name: "Kiran Dhanalakoti",
    role: "Founder and CEO",
    headshot: { src: "/photos/people/kiran-dhanalakoti.jpg", alt: "Headshot of Kiran Dhanalakoti" },
    reviewNote: "New photo requested in the Dec 2026 meeting. Email: confirm the exact @theleapstar.com address.",
  },
  {
    id: "sujan-sannidhi",
    name: "Sujan Sannidhi",
    role: "VP of Operations",
    headshot: { src: "/photos/people/sujan-sannidhi.jpg", alt: "Headshot of Sujan Sannidhi" },
    reviewNote: "The Speaker Program Overview says Chief of Operations; the site brief says VP of Operations.",
  },
  {
    id: "anisha-dhanalakoti",
    name: "Anisha Dhanalakoti",
    role: "VP of Marketing",
    headshot: { src: "/photos/people/anisha-dhanalakoti.jpg", alt: "Headshot of Anisha Dhanalakoti" },
  },
];

/** Kept under the old name so existing imports keep working. */
export const leadership = team;
