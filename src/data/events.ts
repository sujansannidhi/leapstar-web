import type { LeapstarEvent } from "./types";

export const CADDO_SUITE = {
  name: "The Caddo Suite",
  address: "12800 Westridge Blvd, Frisco, TX",
};

export const MTX_OFFICE = {
  name: "MTX Office",
  address: "6303 Cowboys Way #400, Frisco, TX 75034",
};

/**
 * Upcoming and past sessions. Status (Enrolling now / Invitation only / Closed / Past)
 * is computed in src/lib/events.ts from the dates and `access`. Never set it here.
 *
 * Only the next session is listed. Past sessions were taken off the site in December 2026:
 * a session that names a speaker goes back only with that speaker's written permission.
 *
 * flyerCopy is what the coded flyer says: series / headline / subline. Keep the same
 * three-line format for every session so the archive reads as one set.
 */
export const events: LeapstarEvent[] = [
  {
    id: "future-with-ai-2026-12-12",
    title: "Building a future worth creating with AI",
    start: "2026-12-12T14:00",
    end: "2026-12-12T16:00",
    venue: MTX_OFFICE,
    grades: ["9-12", "college"],
    pathway: "speaking",
    access: "invitation",
    poster: { src: "/flyers/2026-12-12-future-with-ai.jpg", alt: "Building a Future with AI flyer" },
    flyer: {
      src: "/flyers/2026-12-12-future-with-ai.jpg",
      alt: "Flyer: Building a Future worth creating with AI, with Karthik Ravindran of Microsoft, Saturday December 12, 2026, 2 to 4 PM, MTX Office, 6303 Cowboys Way #400, Frisco. By invitation only.",
      width: 1023,
      height: 1537,
    },
    flyerCopy: { series: "For high school & undergrad", headline: "Building a Future worth creating with AI.", subline: "Our work of leadership" },
    description:
      "Karthik Ravindran has spent 27 years at Microsoft across product, operations, marketing and sales, and now leads the Global Field CDAIO function for Microsoft's Data and AI business. He will show students how to separate AI hype from reality, why human judgment and purpose matter more as AI gets more capable, and how global organizations are handling AI change in the real world.",
    speakerIds: ["karthik-ravindran"],
    signupUrl: "/events/future-with-ai-2026-12-12#signup",
    host: "Hosted by MTX Group",
  },
];
