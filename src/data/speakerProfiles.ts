/**
 * The public bio and the students-only contact details for each speaker.
 *
 * PUBLIC: `glance`, `bio`, `links`. Only facts from public, official sources belong here.
 * STUDENTS ONLY: `contact`. Shown only to a signed-in Leapstar student who attended the
 * speaker's session AND whose contact request an admin has approved.
 * TODO(content): each speaker should approve their own entry, and say which contact
 * details (if any) Leapstar may pass on to approved students.
 */
export interface SpeakerLink {
  kind: "linkedin" | "website" | "org";
  label: string;
  url: string;
}
export interface SpeakerContact {
  email?: string;
  phone?: string;
  linkedin?: string;
  /** How the speaker prefers to be reached, in their words. */
  note?: string;
}
export interface SpeakerProfile {
  /** Quick-scan facts so a student can prepare questions in a minute. Label + one short line each. */
  glance?: { label: string; text: string }[];
  /** One paragraph per string. */
  bio?: string[];
  /** Public pages about the speaker (never a personal contact route). */
  links?: SpeakerLink[];
  /** Students only, after an approved contact request. */
  contact?: SpeakerContact;
  /** Logo of the speaker's organization, from /public/logos. Shown only when the speaker's permissionGranted is true. */
  logo?: { src: string; name: string };
}

export const speakerProfiles: Record<string, SpeakerProfile> = {
  "karthik-ravindran": {
    glance: [
      { label: "Now", text: "General Manager at Microsoft, working on enterprise data and AI." },
      { label: "Path", text: "More than two decades at Microsoft across product, operations, marketing and sales." },
      { label: "Led", text: "Microsoft's internal data and analytics transformation and its data governance products, including Microsoft Purview." },
    ],
    bio: [
      "Karthik Ravindran is a General Manager at Microsoft working on enterprise data and AI, based in the Redmond, Washington area.",
      "Over more than two decades at the company he has led Microsoft's internal data and analytics transformation and its data governance products, including work on Microsoft Purview.",
    ],
    contact: { linkedin: "https://www.linkedin.com/in/ravindrankarthik/" },
  },
};
