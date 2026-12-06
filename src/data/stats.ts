/** The only numbers the site may show. Source: Leapstar deck. Confirm before launch. */
export const stats = {
  asOf: "November 2026",
  since: "December 2024",
  items: [
    { id: "students", value: 400, suffix: "+", label: "Students in the community" },
    { id: "sessions", value: 25, suffix: "+", label: "Mentorship sessions" },
    { id: "trips", value: 5, suffix: "+", label: "Field trips" },
  ],
} as const;
